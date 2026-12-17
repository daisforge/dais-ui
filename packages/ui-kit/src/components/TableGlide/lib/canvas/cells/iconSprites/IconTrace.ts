import { decodeControlSvg, pixelDifference } from './rasterControls';
import { getIconRendering } from './iconRendering';

type Fields = Record<string, unknown>;
type PixelRef = number | string;
type Box = readonly [number, number, number, number];
type ControlSample = {
  pixels: PixelRef;
  ms: number;
  differenceFromFirst?: ReturnType<typeof pixelDifference>;
};
type Resource = {
  controls?: { sameImage: ControlSample; freshDecode: ControlSample };
  id: number;
  key: string;
  generation: number;
  input: string;
  source: string;
  first: PixelRef;
  creator?: string;
  alphaMismatch?: {
    stage: string;
    pixels: number;
    reference: number;
    significantAlpha: number;
    ms: number;
    environment: ReturnType<typeof environment>;
  };
  willReadFrequently?: boolean | null;
  firstCacheSample?: PixelRef;
  lastRead?: PixelRef;
  firstChangedRead?: { pixels: number; ms: number };
};

const MAX_EVENTS = 2048;
const MAX_RESOURCES = 256;
const MAX_BYTES = 4 * 1024 * 1024;
const MAX_SIDE = 128;
const MAX_SOURCE = 65536;
const objectIds = new WeakMap<object, number>();
const active = new Set<IconTrace>();
// У снятой с экрана таблицы может ещё выполняться экспорт общего спрайта.
const exporting = new Set<IconTrace>();
let sequence = 0;

export function nextResourceId() {
  sequence += 1;
  return sequence;
}

export function identifyIcon(source: object, id: number) {
  objectIds.set(source, id);
}

function safeInput(value: string) {
  if (value.trimStart().startsWith('<svg')) return value;
  return '[external or named source]';
}

function svgFromUrl(url: string) {
  if (url.length > MAX_SOURCE * 6) return '[source too large]';
  if (!url.startsWith('data:image/svg+xml')) return '[external source]';
  const comma = url.indexOf(',');
  try {
    const data = url.slice(comma + 1);
    return url.slice(0, comma).endsWith(';base64')
      ? atob(data)
      : decodeURIComponent(data);
  } catch {
    return '[unreadable SVG]';
  }
}

function environment() {
  return {
    dpr: window.devicePixelRatio,
    rootZoom: getComputedStyle(document.documentElement).getPropertyValue(
      'zoom',
    ),
    viewport: [window.innerWidth, window.innerHeight],
    fonts: document.fonts?.status,
  };
}

// Сборка без поддержки sprite-cpu тоже может получить этот флаг из localStorage.
function reportedRendering(readFrequently: boolean | null) {
  const requested = getIconRendering();
  return requested === 'sprite-cpu' && !readFrequently ? 'sprite' : requested;
}

function boundedText(value: string) {
  return value.length <= MAX_SOURCE ? value : '[source too large]';
}

export class IconTrace {
  readonly resources = new Map<number, Resource>();

  private events: Fields[] = [];

  private milestones = new Map<string, Fields>();
  private firstEnvironment?: ReturnType<typeof environment>;
  private frozenEnvironment?: ReturnType<typeof environment>;
  private started = '';
  private count = 0;
  private strings = new Map<string, number>();
  private blobs: { width: number; height: number; rgba: string }[] = [];
  private bytes = 0;
  private discardedResources = 0;
  private discardedPixels = 0;
  private scratch?: CanvasRenderingContext2D;
  private firstDraws = new Map<
    number,
    { original?: HTMLImageElement; drawSize: number }
  >();
  private sampleQueue = new Map<number, HTMLCanvasElement>();
  private sampleFrame?: number;
  private pendingControls = new Map<number, Promise<void>>();
  private exportJob?: Promise<Fields>;
  private frozen = false;
  private sawSkeleton = false;
  id = '';

  constructor(readonly label = '') {}

  event(stage: string, id: number, fields?: Fields) {
    if (this.frozen) return;
    if (!this.firstEnvironment) {
      this.firstEnvironment = environment();
      this.started = new Date().toISOString();
    }
    const seq = this.count;
    this.count += 1;
    const event = {
      seq,
      ms: performance.now(),
      stage,
      id,
      ...fields,
    };
    this.events[seq % MAX_EVENTS] = event;
    // Начало загрузки и первый draw должны пережить длительное наведение и скролл.
    if (this.resources.has(id) || stage === 'first-skeleton') {
      const key = id + '/' + stage;
      if (!this.milestones.has(key)) this.milestones.set(key, event);
    }
    return seq;
  }

  resource(
    id: number,
    key: string,
    generation: number,
    input: string,
    url: string,
  ) {
    if (this.frozen) return;
    const existing = this.resources.get(id);
    if (existing) {
      const expected = boundedText(safeInput(input));
      if (
        existing.input !== expected &&
        existing.input !== '[budget exceeded]'
      ) {
        this.event('input-changed-for-resource', id, { length: input.length });
      }
      return;
    }
    if (this.resources.size >= MAX_RESOURCES) {
      this.discardedResources += 1;
      return;
    }
    const original = Array.from(active, (session) =>
      session.resources.get(id),
    ).find((r) => r && typeof r.first === 'number');
    const resource: Resource = {
      id,
      generation,
      key: /^([rs]):/.test(key) ? boundedText(key) : '[external source]',
      input: boundedText(safeInput(input)),
      source: boundedText(svgFromUrl(url)),
      first:
        key === 'decoded-svg'
          ? 'direct-image-no-sprite'
          : 'creation-not-observed',
    };
    const cost =
      2 *
      (resource.input.length + resource.source.length + resource.key.length);
    if (this.bytes + cost > MAX_BYTES) {
      resource.input = '[budget exceeded]';
      resource.source = '[budget exceeded]';
      resource.key = '[budget exceeded]';
    } else {
      this.bytes += cost;
    }
    this.resources.set(id, resource);
    if (original) {
      const owner = Array.from(active).find(
        (s) => s.resources.get(id) === original,
      );
      if (owner) this.copyFirst(owner, resource);
    }
  }

  private copyFirst(owner: IconTrace, resource: Resource) {
    const original = owner.resources.get(resource.id);
    if (!original || typeof original.first !== 'number') return;
    const copy = (ref: PixelRef) => {
      const blob = typeof ref === 'number' && owner.blobs[ref];
      return blob ? this.intern(blob.width, blob.height, blob.rgba) : ref;
    };
    resource.first = copy(original.first);
    resource.creator = original.creator ?? owner.id;
    if (original.controls) {
      const { sameImage, freshDecode } = original.controls;
      resource.controls = {
        sameImage: { ...sameImage, pixels: copy(sameImage.pixels) },
        freshDecode: { ...freshDecode, pixels: copy(freshDecode.pixels) },
      };
      this.compareControl(
        resource,
        'same-image',
        resource.first,
        resource.controls.sameImage.pixels,
      );
      const job = owner.pendingControls.get(resource.id);
      if (job) this.pendingControls.set(resource.id, job);
      else
        this.compareControl(
          resource,
          'fresh-decode',
          resource.first,
          resource.controls.freshDecode.pixels,
        );
    }
  }

  private intern(width: number, height: number, rgba: string): PixelRef {
    const key = width + '/' + height + '/' + rgba;
    const previous = this.strings.get(key);
    if (previous !== undefined) return previous;
    if (this.bytes + key.length * 4 > MAX_BYTES) {
      this.discardedPixels += 1;
      return 'budget-exceeded';
    }
    const index = this.blobs.length;
    this.bytes += key.length * 4;
    this.strings.set(key, index);
    this.blobs.push({ width, height, rgba });
    return index;
  }

  private getScratch() {
    if (!this.scratch) {
      const tile = document.createElement('canvas');
      tile.width = MAX_SIDE;
      tile.height = MAX_SIDE;
      this.scratch =
        tile.getContext('2d', { willReadFrequently: true }) ?? undefined;
    }
    return this.scratch;
  }

  private readScratch(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
  ) {
    const pixels = ctx.getImageData(0, 0, width, height).data;
    let binary = '';
    for (let offset = 0; offset < pixels.length; offset += 4096) {
      binary += String.fromCharCode(...pixels.subarray(offset, offset + 4096));
    }
    return this.intern(width, height, btoa(binary));
  }

  private pixels(ctx: CanvasRenderingContext2D | null, box: Box): PixelRef {
    const [x, y, w, h] = box;
    if (!ctx || w < 1 || h < 1 || w > MAX_SIDE || h > MAX_SIDE)
      return 'unavailable-size-or-context';
    try {
      if (
        'isContextLost' in ctx &&
        typeof ctx.isContextLost === 'function' &&
        ctx.isContextLost()
      ) {
        return 'context-lost';
      }
      const scratch = this.getScratch();
      if (!scratch) return 'no-2d-context';
      scratch.clearRect(0, 0, w, h);
      scratch.drawImage(ctx.canvas, x, y, w, h, 0, 0, w, h);
      return this.readScratch(scratch, w, h);
    } catch (error) {
      // Сброс bitmap снимает ограничение чтения после копии cross-origin изображения.
      if (this.scratch) this.scratch.canvas.width = MAX_SIDE;
      return error instanceof Error ? error.name : 'read-failed';
    }
  }

  private compareControl(
    resource: Resource,
    stage: string,
    pixels: PixelRef,
    reference: PixelRef,
  ) {
    if (
      resource.alphaMismatch ||
      typeof pixels !== 'number' ||
      typeof reference !== 'number' ||
      pixels === reference
    )
      return;
    const actual = this.blobs[pixels],
      control = this.blobs[reference];
    if (
      !actual ||
      !control ||
      actual.width !== control.width ||
      actual.height !== control.height
    )
      return;
    const { significantAlpha } = pixelDifference(
      actual.rgba,
      control.rgba,
      actual.width,
    );
    // Небольшие расхождения сглаживания и одиночные пиксели сохраняются в отчёте без предупреждения.
    if (significantAlpha < 3) return;
    resource.alphaMismatch = {
      stage,
      pixels,
      reference,
      significantAlpha,
      ms: performance.now(),
      environment: environment(),
    };
    this.event('alpha-mismatch', resource.id, resource.alphaMismatch);
    console.warn(
      'TableCanvas: icon alpha mismatch',
      this.id,
      resource.id,
      stage,
      significantAlpha,
    );
  }

  private controlSample(
    image: HTMLImageElement,
    width: number,
    height: number,
    drawSize: number,
    first: PixelRef,
  ): ControlSample {
    const ms = performance.now();
    try {
      const ctx = this.getScratch();
      if (!ctx) return { pixels: 'no-2d-context', ms };
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(image, 0, 0, drawSize, drawSize);
      const pixels = this.readScratch(ctx, width, height);
      const reference = typeof pixels === 'number' && this.blobs[pixels];
      const initial = typeof first === 'number' && this.blobs[first];
      const differenceFromFirst =
        initial && reference
          ? pixelDifference(initial.rgba, reference.rgba, width)
          : undefined;
      return { pixels, ms, differenceFromFirst };
    } catch (error) {
      return {
        pixels: error instanceof Error ? error.name : 'control-draw-error',
        ms,
      };
    }
  }

  private startControls(
    resource: Resource,
    original: HTMLImageElement | undefined,
    width: number,
    height: number,
    drawSize: number,
  ) {
    const status = (pixels: string): ControlSample => ({
      pixels,
      ms: performance.now(),
    });
    const baseline = resource.firstCacheSample ?? resource.first;
    if (
      typeof baseline !== 'number' ||
      !resource.source.trimStart().startsWith('<svg')
    ) {
      resource.controls = {
        sameImage: status('first-or-svg-unavailable'),
        freshDecode: status('first-or-svg-unavailable'),
      };
      return;
    }
    const { id } = resource;
    const url =
      original?.src ??
      'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(resource.source);
    const sameImage = original
      ? this.controlSample(original, width, height, drawSize, baseline)
      : status('creation-not-observed');
    resource.controls = { sameImage, freshDecode: status('pending') };
    this.compareControl(
      resource,
      'same-image',
      resource.first,
      sameImage.pixels,
    );
    this.event('control-same-image', id, sameImage);
    this.event('control-decode-start', id);
    const complete = (image: HTMLImageElement | string): void => {
      // Копии вкладки могут делить объект спрайта. Индекс пикселей локален каждой таблице.
      const observers = Array.from(
        new Set([this, ...active, ...exporting]),
      ).filter(
        (t) =>
          t.pendingControls.get(id) === task && t.resources.get(id)?.controls,
      );
      const owner = observers[0];
      if (!owner) return;
      const ownerResource = owner.resources.get(id)!;
      const first = ownerResource.firstCacheSample ?? ownerResource.first;
      const sample =
        typeof image === 'string'
          ? status(image)
          : owner.controlSample(image, width, height, drawSize, first);
      const blob =
        typeof sample.pixels === 'number' && owner.blobs[sample.pixels];
      for (const table of observers) {
        const pixels =
          blob && table !== owner
            ? table.intern(blob.width, blob.height, blob.rgba)
            : sample.pixels;
        const result = { ...sample, pixels };
        const observed = table.resources.get(id)!;
        observed.controls!.freshDecode = result;
        table.compareControl(
          observed,
          'fresh-decode',
          observed.firstCacheSample ?? observed.first,
          pixels,
        );
        if (observed.firstChangedRead)
          table.compareControl(
            observed,
            'cache-sample',
            observed.firstChangedRead.pixels,
            pixels,
          );
        table.pendingControls.delete(id);
        table.event('control-fresh-decode', id, result);
      }
    };
    const task = decodeControlSvg(url, id).then(complete, (error) =>
      complete(
        error instanceof Error
          ? error.message === 'decode-timeout'
            ? error.message
            : error.name
          : 'control-decode-error',
      ),
    );
    this.pendingControls.set(id, task);
  }

  readyReport() {
    this.freeze();
    if (!this.exportJob) {
      exporting.add(this);
      this.exportJob = Promise.all(this.pendingControls.values())
        .then(() => this.report())
        .finally(() => {
          exporting.delete(this);
          this.exportJob = undefined;
        });
    }
    return this.exportJob;
  }

  raster(
    stage: 'first' | 'cache-hit',
    id: number,
    canvas: HTMLCanvasElement,
    original?: HTMLImageElement,
    drawSize = canvas.width,
  ) {
    if (this.frozen) return;
    const r = this.resources.get(id);
    if (!r) return;
    // При прогретом кэше у этой таблицы может не быть события создания спрайта.
    if (r.willReadFrequently === undefined) {
      const ctx = canvas.getContext('2d');
      r.willReadFrequently =
        ctx?.getContextAttributes?.()?.willReadFrequently ?? null;
    }
    if (stage === 'first') {
      this.firstDraws.set(id, { original, drawSize });
      r.first = 'awaiting-table-draw';
      this.event('sprite-drawn', id, {
        dpr: window.devicePixelRatio,
        requestedIconRendering: getIconRendering(),
        iconRendering: reportedRendering(r.willReadFrequently),
        willReadFrequently: r.willReadFrequently,
      });
    } else {
      this.event('cache-hit', id, { dpr: window.devicePixelRatio });
    }
  }

  private observeSprite(id: number, canvas: HTMLCanvasElement) {
    const resource = this.resources.get(id);
    if (!resource) return;
    if (typeof resource.first !== 'number' && !this.firstDraws.has(id)) {
      const owner = Array.from(active).find(
        (t) => t !== this && t.firstDraws.has(id),
      );
      if (owner && !owner.frozen) owner.observeSprite(id, canvas);
      const recorded = Array.from(active).find(
        (t) => t !== this && typeof t.resources.get(id)?.first === 'number',
      );
      if (recorded) this.copyFirst(recorded, resource);
    }
    const pixels = this.pixels(canvas.getContext('2d'), [
      0,
      0,
      canvas.width,
      canvas.height,
    ]);
    const creation = this.firstDraws.get(id);
    if (creation) {
      this.firstDraws.delete(id);
      resource.first = pixels;
      resource.creator = this.id;
      this.event('first', id, {
        pixels,
        timing: 'after-table-draw',
        dpr: window.devicePixelRatio,
      });
      if (creation.original)
        this.startControls(
          resource,
          creation.original,
          canvas.width,
          canvas.height,
          creation.drawSize,
        );
    }
    if (
      resource.first === 'creation-not-observed' &&
      resource.lastRead === undefined &&
      !resource.controls
    ) {
      resource.firstCacheSample = pixels;
      // Ключ хранит дробный размер отрисовки, canvas.width округлён вниз.
      const drawSize = Number(
        resource.key.slice(resource.key.lastIndexOf('@') + 1),
      );
      if (drawSize > 0 && Math.trunc(drawSize) === canvas.width) {
        this.startControls(
          resource,
          undefined,
          canvas.width,
          canvas.height,
          drawSize,
        );
      }
    }
    resource.lastRead = pixels;
    const baseline = resource.firstCacheSample ?? resource.first;
    if (
      typeof pixels === 'number' &&
      typeof baseline === 'number' &&
      pixels !== baseline &&
      !resource.firstChangedRead
    ) {
      resource.firstChangedRead = { pixels, ms: performance.now() };
    }
    const reference = resource.controls?.freshDecode.pixels;
    if (typeof reference === 'number')
      this.compareControl(resource, 'cache-sample', pixels, reference);
    this.event('cache-sample', id, {
      pixels,
      timing: 'after-table-draw',
      dpr: window.devicePixelRatio,
    });
  }

  private flushSampling() {
    if (this.sampleFrame !== undefined) cancelAnimationFrame(this.sampleFrame);
    this.sampleFrame = undefined;
    this.sampleQueue.forEach((canvas, id) => this.observeSprite(id, canvas));
    this.sampleQueue.clear();
  }

  private releaseSampling() {
    if (this.sampleFrame !== undefined) cancelAnimationFrame(this.sampleFrame);
    this.sampleFrame = undefined;
    this.sampleQueue.clear();
    this.firstDraws.clear();
    this.scratch = undefined;
  }

  painted(
    ctx: CanvasRenderingContext2D,
    image: CanvasImageSource,
    dest: Box,
    cell: readonly number[],
    frame?: number,
    hover?: boolean,
    command?: Fields,
  ) {
    if (this.frozen) return;
    const id = objectIds.get(image);
    if (id === undefined || !this.resources.has(id)) return;
    const resource = this.resources.get(id)!;
    const mayReadCell =
      resource.lastRead !== undefined ||
      resource.first === 'direct-image-no-sprite';
    if (image instanceof HTMLCanvasElement) {
      this.sampleQueue.set(id, image);
      if (this.sampleFrame === undefined) {
        this.sampleFrame = requestAnimationFrame(() => this.flushSampling());
      }
    }
    const m = ctx.getTransform();
    const [x, y, w, h] = dest;
    const xs = [x, x + w, x, x + w].map(
      (px, i) => m.a * px + m.c * (i < 2 ? y : y + h) + m.e,
    );
    const ys = [x, x + w, x, x + w].map(
      (px, i) => m.b * px + m.d * (i < 2 ? y : y + h) + m.f,
    );
    const left = Math.floor(Math.min(...xs)),
      top = Math.floor(Math.min(...ys));
    const box: Box = [
      left,
      top,
      Math.ceil(Math.max(...xs)) - left,
      Math.ceil(Math.max(...ys)) - top,
    ];
    const rect = ctx.canvas.getBoundingClientRect();
    let previous = mayReadCell
      ? this.pixels(ctx, box)
      : 'deferred-until-after-table-draw';
    this.event('cell-draw', id, {
      ...command,
      alpha: ctx.globalAlpha,
      composite: ctx.globalCompositeOperation,
      smoothing: ctx.imageSmoothingEnabled,
      canvasRect: [rect.x, rect.y, rect.width, rect.height],
      client: [ctx.canvas.clientWidth, ctx.canvas.clientHeight],
      cell,
      frame,
      hover,
      dest,
      box,
      pixels: previous,
      transform: [m.a, m.b, m.c, m.d, m.e, m.f],
      backing: [ctx.canvas.width, ctx.canvas.height],
      ...environment(),
    });
    return (stage: 'after-command' | 'batch-end', details: Fields) => {
      if (this.frozen) return;
      const pixels = mayReadCell
        ? this.pixels(ctx, box)
        : 'deferred-until-after-table-draw';
      if (stage === 'batch-end' || previous !== pixels) {
        this.event(stage, id, {
          cell,
          frame,
          box,
          previous,
          pixels,
          ...details,
        });
      }
      previous = pixels;
    };
  }

  freeze() {
    if (!this.frozen) {
      // После скролла Glide может переместить содержимое без вызова painted.
      // Адрес ячейки достоверен только внутри записанного draw/batch.
      this.flushSampling();
      this.frozenEnvironment = environment();
      this.frozen = true;
    }
  }

  skeleton(col: number, row: number) {
    if (!this.sawSkeleton) {
      this.sawSkeleton = true;
      this.event('first-skeleton', 0, { cell: [col, row] });
    }
  }

  close() {
    this.frozen = true;
    const release = () => {
      if (active.has(this)) return;
      this.releaseSampling();
      this.resources.clear();
      this.pendingControls.clear();
      this.blobs = [];
      this.strings.clear();
      this.events = [];
      this.milestones.clear();
    };
    // StrictMode может сразу подключить тот же экземпляр. Начатый экспорт
    // должен получить пиксели и завершённые контроли до освобождения буферов.
    queueMicrotask(() => {
      if (this.exportJob) void this.exportJob.then(release, release);
      else release();
    });
  }

  open() {
    this.frozen = false;
  }

  report(): Fields {
    const start = this.count > MAX_EVENTS ? this.count % MAX_EVENTS : 0;
    const resources = Array.from(this.resources.values());
    const sprites = resources.filter((r) => r.willReadFrequently !== undefined);
    return {
      schemaVersion: 3,
      requestedIconRendering: getIconRendering(),
      iconRendering: reportedRendering(
        sprites.length > 0 &&
          sprites.every((r) => r.willReadFrequently === true),
      ),
      table: this.id,
      label: this.label,
      frozen: this.frozen,
      started: this.started,
      firstEnvironment: this.firstEnvironment,
      userAgent: navigator.userAgent,
      environment: this.frozenEnvironment ?? environment(),
      limits: {
        events: MAX_EVENTS,
        resources: MAX_RESOURCES,
        bytes: MAX_BYTES,
        maxSide: MAX_SIDE,
      },
      dropped: {
        events: Math.max(0, this.count - MAX_EVENTS),
        resources: this.discardedResources,
        pixels: this.discardedPixels,
      },
      milestones: Array.from(this.milestones.values()),
      resources,
      pixels: this.blobs,
      events: this.events.slice(start).concat(this.events.slice(0, start)),
    };
  }
}

type Registry = {
  next: number;
  tables: Map<string, IconTrace>;
};
const registryKey = Symbol.for('tableCanvas.iconDebug.v1');
type DebugWindow = Window & {
  [registryKey]?: Registry;
  tableCanvasDebug?: {
    list(): { id: string; label: string }[];
    freeze(id: string): void;
    export(id: string): string;
    exportReady(id: string): Promise<string>;
    download(id: string): Promise<void>;
  };
};

export function attachIconTrace(trace: IconTrace) {
  const host = window as DebugWindow;
  const registry = host[registryKey] ?? {
    next: 0,
    tables: new Map<string, IconTrace>(),
  };
  host[registryKey] = registry;
  if (!host.tableCanvasDebug?.exportReady) {
    const get = (id: string) => {
      const table = registry.tables.get(id);
      if (!table) throw new Error('Unknown TableCanvas debug id: ' + id);
      return table;
    };
    const ready = async (id: string) => {
      const table = get(id);
      if (typeof table.readyReport === 'function') return table.readyReport();
      // На странице может быть другая версия библиотеки с прежней схемой отчёта.
      table.freeze();
      return table.report();
    };
    host.tableCanvasDebug = {
      list: () =>
        Array.from(registry.tables, ([id, t]) => ({ id, label: t.label })),
      freeze: (id) => get(id).freeze(),
      export: (id) => {
        const t = get(id);
        t.freeze();
        return JSON.stringify(t.report());
      },
      exportReady: async (id) => JSON.stringify(await ready(id)),
      download: async (id) => {
        const report = await ready(id);
        const url = URL.createObjectURL(
          new Blob([JSON.stringify(report)], { type: 'application/json' }),
        );
        const link = document.createElement('a');
        link.href = url;
        link.download = 'tablecanvas-' + id + '-' + Date.now() + '.json';
        try {
          link.click();
        } finally {
          window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
      },
    };
  }
  registry.next += 1;
  trace.id = 'table-' + registry.next;
  trace.open();
  registry.tables.set(trace.id, trace);
  active.add(trace);
  return () => {
    registry.tables.delete(trace.id);
    active.delete(trace);
    trace.close();
    if (!registry.tables.size) {
      delete host.tableCanvasDebug;
      delete host[registryKey];
    }
  };
}

export function iconObjectId(object: object) {
  const known = objectIds.get(object);
  if (known !== undefined) return known;
  const id = nextResourceId();
  identifyIcon(object, id);
  return id;
}
