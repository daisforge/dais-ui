import {
  Component,
  type ReactNode,
  useEffect,
  useState,
} from 'react';
import { createRoot } from 'react-dom/client';
import { FormProvider, useForm } from 'react-hook-form';

import { PopupProvider } from '@daisforge/ui';

/**
 * Проверка собранного @daisforge/ui глазами потребителя.
 *
 * 1. Загружает каждую точку входа пакета (все index.mjs, как их собрал Vite
 *    приложения). Ловит ошибки, которые вносит сборщик библиотеки: модуль
 *    выполняется раньше, чем объявлено то, что он использует («X is not a
 *    constructor»), или экспорт оказался undefined.
 * 2. Рендерит по одному все компоненты из индекса MCP-сервера по их
 *    minimalUsage — JSX с заглушками обязательных пропсов (файл
 *    src/generated/mcpUsages.tsx, его пишет npm run vite-project:generate-usages).
 *    Часть компонентов с заглушками падает — это записано в снимке
 *    browser-check.snapshot.json; регрессия — компонент, который раньше
 *    рендерился, а теперь падает.
 *
 * Результат лежит в window.__DF_ENTRY_CHECK__, его читает
 * scripts/test-project-browser-check.js.
 */

type Status = { ok: true } | { ok: false; error: string };

export type EntryCheckResult = {
  done: boolean;
  entries: Record<string, Status & { exports?: number }>;
  components: Record<string, Status>;
  /** Проверка оборвалась целиком, например не загрузились примеры из MCP */
  fatal?: string;
};

declare global {
  interface Window {
    __DF_ENTRY_CHECK__?: EntryCheckResult;
  }
}

// Все точки входа пакета: index.mjs вне каталога chunks
const entryLoaders = import.meta.glob<Record<string, unknown>>(
  [
    '/node_modules/@daisforge/ui/**/index.mjs',
    '!/node_modules/@daisforge/ui/chunks/**',
  ],
  { exhaustive: true },
);

// Рендеры компонентов из MCP; файла нет, пока не запущен генератор
const usageLoaders = import.meta.glob<{
  mcpUsages: { name: string; render: () => ReactNode }[];
}>('../generated/mcpUsages.tsx');

const PACKAGE_PREFIX = '/node_modules/@daisforge/ui/';

const toEntryName = (path: string) =>
  path.slice(PACKAGE_PREFIX.length).replace(/\/?index\.mjs$/, '') || 'index';

const message = (error: unknown) =>
  (error instanceof Error ? error.message : String(error)).split('\n')[0] ?? '';

class Boundary extends Component<
  { onError: (error: unknown) => void; children?: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    this.props.onError(error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Провайдеры, которые приложение ставит в корень: без PopupProvider падают
 * Modal, Popup, Drawer, без FormProvider — компоненты Form*
 */
const AppProviders = ({ children }: { children: ReactNode }) => {
  const methods = useForm();
  return (
    <FormProvider {...methods}>
      <PopupProvider>{children}</PopupProvider>
    </FormProvider>
  );
};

const nextFrame = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => setTimeout(resolve, 0));
  });

/** Рендерит пример в отдельный контейнер и снимает его */
const renderAlone = async (render: () => ReactNode): Promise<Status> => {
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.left = '-10000px';
  container.style.width = '800px';
  document.body.appendChild(container);
  let failure: unknown;
  const onWindowError = (event: ErrorEvent) => {
    failure ??= event.error ?? event.message;
  };
  window.addEventListener('error', onWindowError);
  const root = createRoot(container);
  try {
    // Пример — компонент-обёртка: ошибка рендера попадёт в Boundary
    const Usage = () => render();
    root.render(
      <Boundary
        onError={(error) => {
          failure ??= error;
        }}
      >
        <AppProviders>
          <Usage />
        </AppProviders>
      </Boundary>,
    );
    await nextFrame();
    await nextFrame();
  } catch (error) {
    failure ??= error;
  } finally {
    try {
      root.unmount();
    } catch (error) {
      failure ??= error;
    }
    container.remove();
    window.removeEventListener('error', onWindowError);
  }
  return failure === undefined
    ? { ok: true }
    : { ok: false, error: message(failure) };
};

const runCheck = async (
  onProgress: (result: EntryCheckResult) => void,
): Promise<EntryCheckResult> => {
  const result: EntryCheckResult = { done: false, entries: {}, components: {} };
  window.__DF_ENTRY_CHECK__ = result;

  const paths = Object.keys(entryLoaders).sort();
  for (const path of paths) {
    const name = toEntryName(path);
    const load = entryLoaders[path];
    if (!load) continue;
    try {
      const module = await load();
      const names = Object.keys(module);
      const missing = names.filter((key) => module[key] === undefined);
      result.entries[name] = missing.length
        ? { ok: false, error: `undefined: ${missing.join(', ')}` }
        : { ok: true, exports: names.length };
    } catch (error) {
      result.entries[name] = { ok: false, error: message(error) };
    }
    onProgress({ ...result });
  }

  try {
    const loadUsages = Object.values(usageLoaders)[0];
    const usages = loadUsages ? (await loadUsages()).mcpUsages : [];
    for (const { name, render } of usages) {
      result.components[name] = await renderAlone(render).catch(
        (error: unknown): Status => ({ ok: false, error: message(error) }),
      );
      onProgress({ ...result });
    }
  } catch (error) {
    // Файл примеров импортирует корневую точку входа: если она не
    // загружается, не рендерится ни один компонент
    result.fatal = `Примеры из MCP не загрузились: ${message(error)}`;
  }

  result.done = true;
  onProgress({ ...result });
  return result;
};

const failures = (items: Record<string, Status>) =>
  Object.entries(items).filter(
    (item): item is [string, { ok: false; error: string }] => !item[1].ok,
  );

export const EntryPointsCheck = () => {
  const [result, setResult] = useState<EntryCheckResult>();

  useEffect(() => {
    void runCheck(setResult);
  }, []);

  if (!result) return <p>Загрузка точек входа…</p>;

  const entryFailures = failures(result.entries);
  const componentFailures = failures(result.components);

  return (
    <div className="entry-check" data-done={result.done}>
      <h2>Точки входа @daisforge/ui</h2>
      <p>
        {result.done ? 'Готово' : 'Идёт проверка'}: точек входа{' '}
        {Object.keys(result.entries).length}, с ошибкой {entryFailures.length};
        компонентов отрендерено {Object.keys(result.components).length}, с
        ошибкой {componentFailures.length}.
      </p>
      {result.fatal && <p>{result.fatal}</p>}
      {entryFailures.length > 0 && (
        <>
          <h3>Точки входа с ошибкой</h3>
          <ul>
            {entryFailures.map(([name, { error }]) => (
              <li key={name}>
                <code>{name}</code>: {error}
              </li>
            ))}
          </ul>
        </>
      )}
      {Object.keys(result.components).length === 0 && (
        <p>
          Нет рендеров компонентов: выполните npm run
          vite-project:generate-usages.
        </p>
      )}
      <h3>Компоненты, которые не рендерятся по minimalUsage из MCP</h3>
      <ul>
        {componentFailures.map(([name, { error }]) => (
          <li key={name}>
            <code>{name}</code>: {error}
          </li>
        ))}
      </ul>
    </div>
  );
};
