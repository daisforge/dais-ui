/** Опциональная запись диагностики иконок ячеек в память страницы. */
export interface TableIconDebugConfig {
  /** Начать наблюдение с первого draw этой таблицы. */
  icons: true;
  /** Подпись экземпляра в window.tableCanvasDebug.list(). */
  label?: string;
}

type Fields = Record<string, unknown>;
type PixelRef = number | string;
type Box = readonly [number, number, number, number];
type Resource = {
  id: number;
  key: string;
  generation: number;
  input: string;
  source: string;
  first: PixelRef;
  creator?: string;
  lastRead?: PixelRef;
  firstChangedRead?: { pixels: number; ms: number };
};

const MAX_EVENTS = 2048;
const MAX_RESOURCES = 256;
const MAX_BYTES = 4 * 1024 * 1024;
const MAX_SIDE = 128;
const MAX_VISIBLE = 128;
const MAX_SOURCE = 65536;
const objectIds = new WeakMap<object, number>();
const active = new Set<IconTrace>();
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
  private live = new Map<
    string,
    {
      ctx: CanvasRenderingContext2D;
      box: Box;
      id: number;
      width: number;
      height: number;
    }
  >();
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
      if (!this.milestones.has(key) && stage !== 'at-freeze')
        this.milestones.set(key, event);
    }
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
    if (original && typeof original.first === 'number') {
      const owner = Array.from(active).find(
        (s) => s.resources.get(id) === original,
      );
      const blob = owner?.blobs[original.first];
      if (blob) {
        resource.first = this.intern(blob.width, blob.height, blob.rgba);
        resource.creator = owner?.id;
      }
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

  private pixels(ctx: CanvasRenderingContext2D | null, box: Box): PixelRef {
    const [x, y, w, h] = box;
    if (!ctx || w < 1 || h < 1 || w > MAX_SIDE || h > MAX_SIDE)
      return 'unavailable-size-or-context';
    try {
      if ('isContextLost' in ctx && typeof ctx.isContextLost === 'function' && ctx.isContextLost()) {
        return 'context-lost';
      }
      const pixels = ctx.getImageData(x, y, w, h).data;
      let binary = '';
      for (let offset = 0; offset < pixels.length; offset += 4096) {
        binary += String.fromCharCode(
          ...pixels.subarray(offset, offset + 4096),
        );
      }
      return this.intern(w, h, btoa(binary));
    } catch (error) {
      return error instanceof Error ? error.name : 'read-failed';
    }
  }

  raster(stage: 'first' | 'cache-hit', id: number, canvas: HTMLCanvasElement) {
    if (this.frozen) return;
    const r = this.resources.get(id);
    if (!r) return;
    const pixels = this.pixels(canvas.getContext('2d'), [
      0,
      0,
      canvas.width,
      canvas.height,
    ]);
    if (stage === 'first') {
      r.first = pixels;
      r.creator = this.id;
    } else {
      r.lastRead = pixels;
      if (
        typeof pixels === 'number' &&
        typeof r.first === 'number' &&
        pixels !== r.first &&
        !r.firstChangedRead
      ) {
        r.firstChangedRead = { pixels, ms: performance.now() };
      }
    }
    this.event(stage, id, { pixels, dpr: window.devicePixelRatio });
  }

  painted(
    ctx: CanvasRenderingContext2D,
    image: CanvasImageSource,
    dest: Box,
    cell: readonly number[],
    frame?: number,
    hover?: boolean,
  ) {
    if (this.frozen) return;
    const id = objectIds.get(image);
    if (id === undefined || !this.resources.has(id)) return;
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
    const addr = [cell[0], cell[1], left, top].join('/');
    this.live.delete(addr);
    if (this.live.size >= MAX_VISIBLE)
      this.live.delete(this.live.keys().next().value as string);
    this.live.set(addr, {
      ctx,
      box,
      id,
      width: ctx.canvas.width,
      height: ctx.canvas.height,
    });
    const rect = ctx.canvas.getBoundingClientRect();
    this.event('cell-draw', id, {
      canvasRect: [rect.x, rect.y, rect.width, rect.height],
      client: [ctx.canvas.clientWidth, ctx.canvas.clientHeight],
      cell,
      frame,
      hover,
      dest,
      box,
      pixels: this.pixels(ctx, box),
      transform: [m.a, m.b, m.c, m.d, m.e, m.f],
      backing: [ctx.canvas.width, ctx.canvas.height],
      ...environment(),
    });
  }

  freeze() {
    if (!this.frozen) {
      this.live.forEach(({ ctx, box, id, width, height }, address) => {
        this.event('at-freeze', id, {
          address,
          box,
          connected: ctx.canvas.isConnected,
          backing: [ctx.canvas.width, ctx.canvas.height],
          pixels:
            width === ctx.canvas.width && height === ctx.canvas.height
              ? this.pixels(ctx, box)
              : 'geometry-changed',
        });
      });
      this.frozenEnvironment = environment();
      this.frozen = true;
      this.live.clear();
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
    this.live.clear();
    // React StrictMode может повторно подключить тот же экземпляр сразу после cleanup.
    // После размонтирования дерево ячейки может оставаться во внешнем кэше.
    queueMicrotask(() => {
      if (active.has(this)) return;
      this.resources.clear();
      this.blobs = [];
      this.strings.clear();
      this.events = [];
      this.milestones.clear();
    });
  }

  open() {
    this.frozen = false;
  }

  report(): Fields {
    const start = this.count > MAX_EVENTS ? this.count % MAX_EVENTS : 0;
    return {
      schemaVersion: 1,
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
        recentDraws: MAX_VISIBLE,
      },
      dropped: {
        events: Math.max(0, this.count - MAX_EVENTS),
        resources: this.discardedResources,
        pixels: this.discardedPixels,
      },
      milestones: Array.from(this.milestones.values()),
      resources: Array.from(this.resources.values()),
      pixels: this.blobs,
      events: this.events.slice(start).concat(this.events.slice(0, start)),
    };
  }
}

type Registry = {
  next: number;
  tables: Map<string, IconTrace>;
};
const registryKey = Symbol.for('dais.tableCanvas.iconDebug.v1');
type DebugWindow = Window & {
  [registryKey]?: Registry;
  tableCanvasDebug?: {
    list(): { id: string; label: string }[];
    freeze(id: string): void;
    export(id: string): string;
    download(id: string): void;
  };
};

export function attachIconTrace(trace: IconTrace) {
  const host = window as DebugWindow;
  const registry = host[registryKey] ?? {
    next: 0,
    tables: new Map<string, IconTrace>(),
  };
  host[registryKey] = registry;
  if (!host.tableCanvasDebug) {
    const get = (id: string) => {
      const table = registry.tables.get(id);
      if (!table) throw new Error('Unknown TableCanvas debug id: ' + id);
      return table;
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
      download: (id) => {
        const t = get(id);
        t.freeze();
        const url = URL.createObjectURL(
          new Blob([JSON.stringify(t.report())], { type: 'application/json' }),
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
