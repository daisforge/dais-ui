import * as React from 'react';

/*
 * Замена createGlobalStyle из styled-components для глобальных стилей
 * библиотеки: компонент вставляет готовую строку CSS в <head> при монтировании
 * и убирает при размонтировании.
 *
 * Порядок правил повторяет styled-components: каждое определение получает
 * место при первом монтировании и сохраняет его при повторных. Поэтому, как и
 * раньше, из двух одновременно смонтированных тем побеждает та, что впервые
 * появилась на странице позже, а не та, что смонтирована последней.
 *
 * Строки CSS должны быть плоскими: без вложенных правил и `&`. Их раньше
 * раскрывал stylis внутри styled-components, а браузер читает текст как есть.
 */

type Slot = { order: number; element: HTMLStyleElement };

/*
 * Свои <style> модуль хранит по ссылкам, а не ищет по атрибуту: на странице
 * микрофронтов может быть несколько копий библиотеки, и каждая управляет
 * только своими элементами.
 */
const mounted: Slot[] = [];
let nextOrder = 0;

const insert = (slot: Slot) => {
  const index = mounted.findIndex(({ order }) => order > slot.order);
  const before = index === -1 ? undefined : mounted[index];
  const last = mounted[mounted.length - 1];

  if (before) before.element.before(slot.element);
  else if (last) last.element.after(slot.element);
  else document.head.append(slot.element);

  mounted.splice(index === -1 ? mounted.length : index, 0, slot);
};

const remove = (slot: Slot) => {
  const index = mounted.indexOf(slot);
  if (index !== -1) mounted.splice(index, 1);
  slot.element.remove();
};

/*
 * useInsertionEffect вставляет стили до layout-эффектов, как styled-components.
 * Его нет в React 17 (peerDependencies: react >= 17) — там useLayoutEffect.
 * Имя собрано из частей, чтобы бандлер потребителя на React 17 не
 * предупреждал об отсутствующем экспорте (так же делает emotion). На сервере
 * стили не вставляются.
 */
const useInsertionEffectOrFallback: typeof React.useLayoutEffect =
  React[`useInsertion${'Effect'}` as 'useInsertionEffect'] ??
  (typeof document === 'undefined' ? () => undefined : React.useLayoutEffect);

/**
 * Создаёт компонент, который держит в документе глобальный CSS, пока
 * смонтирован. CSS — плоская строка или функция пропсов.
 */
export const createGlobalCss = <P extends object = Record<string, never>>(
  getCss: string | ((props: P) => string),
  displayName: string,
) => {
  let order: number | undefined;

  const GlobalCss = (props: P) => {
    const css = typeof getCss === 'string' ? getCss : getCss(props);

    useInsertionEffectOrFallback(() => {
      if (!css) return undefined;
      order ??= nextOrder++;
      const element = document.createElement('style');
      element.setAttribute('data-dais-ui-global', displayName);
      element.textContent = css;
      const slot = { order, element };
      insert(slot);
      return () => remove(slot);
    }, [css]);

    return null;
  };
  GlobalCss.displayName = displayName;

  return GlobalCss;
};
