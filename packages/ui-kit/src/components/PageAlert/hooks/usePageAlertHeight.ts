import { PAGE_ALERT_HEIGHT_VAR } from '@ui-kit/constants/pageAlert';
import {
  type MutableRefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import {
  PAGE_ALERT_ANIMATION,
  PAGE_ALERT_CLOSED_HEIGHT,
  PAGE_ALERT_OPENED_HEIGHT,
} from '../constants';

const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

let propertyRegistered = false;

/**
 * Незарегистрированная переменная анимируется скачком посередине. Как
 * `<length>` она меняется плавно, и всё, что от неё зависит, движется вместе
 * с алертом.
 */
const registerHeightProperty = () => {
  if (
    propertyRegistered ||
    typeof CSS === 'undefined' ||
    typeof CSS.registerProperty !== 'function'
  )
    return;
  propertyRegistered = true;
  try {
    CSS.registerProperty({
      name: PAGE_ALERT_HEIGHT_VAR,
      syntax: '<length>',
      inherits: true,
      initialValue: PAGE_ALERT_CLOSED_HEIGHT,
    });
  } catch {
    // Уже зарегистрирована приложением или другой копией библиотеки.
  }
};

/**
 * Без регистрации переменная меняется скачком посередине: алерт исчезал бы
 * на 150 мс раньше конца анимации, а крестик оставался доступен с клавиатуры.
 * Такую смену показываем сразу, как при reduced motion.
 */
const canAnimate = (element: HTMLElement) =>
  typeof CSS !== 'undefined' &&
  typeof CSS.registerProperty === 'function' &&
  typeof element.animate === 'function' &&
  !(
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

/**
 * Отменяет анимацию. Ссылку очищаем до отмены: обработчики отменённой
 * анимации проверяют её и ничего не делают.
 */
const stopAnimation = (
  animationRef: MutableRefObject<Animation | undefined>,
) => {
  const animation = animationRef.current;
  animationRef.current = undefined;
  animation?.cancel();
};

/**
 * Отменяет анимацию и снимает переменную с `html`. Следующий показ с `opened`
 * снова будет первым, без анимации.
 */
const releaseHeight = (
  animationRef: MutableRefObject<Animation | undefined>,
  initializedRef: MutableRefObject<boolean>,
) => {
  stopAnimation(animationRef);
  if (!initializedRef.current) return;
  initializedRef.current = false;
  document.documentElement.style.removeProperty(PAGE_ALERT_HEIGHT_VAR);
};

/**
 * Управляет переменной `--global-page-alert-height` на `html` по `opened`:
 * 48px у открытого алерта, 0px у закрытого. Высота алерта фиксирована
 * стилем, поэтому переменная с ней совпадает при любом шрифте. Смена
 * анимируется, после закрытия алерт перестаёт рендериться. Без `opened`
 * переменную не задаёт, а заданную раньше снимает.
 *
 * Переменная стоит на `html`, а не на `body`: приложение может переписать
 * `style` у `body` целиком, и переменная пропадала при открытом алерте.
 * Если так же перепишут `style` у `html`, хук вернёт переменную.
 *
 * - `rendered` — рендерить ли алерт;
 * - `animating` — идёт анимация: высота алерта берётся из переменной.
 */
export const usePageAlertHeight = (opened: boolean | undefined) => {
  const [rendered, setRendered] = useState(opened !== false);
  const [animating, setAnimating] = useState(false);
  const animationRef = useRef<Animation | undefined>(undefined);
  const initializedRef = useRef(false);

  // Открытие показывает алерт в том же рендере, анимация начнётся с 0px.
  if (opened && !rendered) setRendered(true);

  useLayout(() => {
    if (opened === undefined) {
      // Без opened показом управляет приложение: переменную от прежнего
      // opened убираем, иначе отступ страницы останется.
      releaseHeight(animationRef, initializedRef);
      setAnimating(false);
      return;
    }
    registerHeightProperty();

    const root = document.documentElement;
    const to = opened ? PAGE_ALERT_OPENED_HEIGHT : PAGE_ALERT_CLOSED_HEIGHT;
    // Читаем до отмены: прерванная анимация продолжится с текущей высоты.
    const from = getComputedStyle(root)
      .getPropertyValue(PAGE_ALERT_HEIGHT_VAR)
      .trim();
    stopAnimation(animationRef);
    // Итоговое значение задаёт стиль: анимация идёт без fill поверх него.
    root.style.setProperty(PAGE_ALERT_HEIGHT_VAR, to);

    const firstRun = !initializedRef.current;
    initializedRef.current = true;
    if (firstRun || !from || from === to || !canAnimate(root)) {
      setAnimating(false);
      if (!opened) setRendered(false);
      return;
    }

    setAnimating(true);
    const animation = root.animate(
      [{ [PAGE_ALERT_HEIGHT_VAR]: from }, { [PAGE_ALERT_HEIGHT_VAR]: to }],
      PAGE_ALERT_ANIMATION,
    );
    animationRef.current = animation;
    const complete = () => {
      // Анимацию отменили мы сами: итог задаёт следующая или её уже нет.
      if (animationRef.current !== animation) return;
      animationRef.current = undefined;
      setAnimating(false);
      if (!opened) setRendered(false);
    };
    animation.onfinish = complete;
    // Приложение может отменить анимации на html: закрытие всё равно
    // завершается, иначе алерт останется в DOM с нулевой высотой.
    animation.oncancel = complete;
  }, [opened]);

  useLayout(() => {
    if (opened === undefined || typeof MutationObserver === 'undefined')
      return undefined;
    const root = document.documentElement;
    const height = opened ? PAGE_ALERT_OPENED_HEIGHT : PAGE_ALERT_CLOSED_HEIGHT;
    // Приложение может переписать style у html целиком: переменная пропала
    // бы при открытом алерте, а смены opened, чтобы задать её снова, нет.
    const observer = new MutationObserver(() => {
      if (root.style.getPropertyValue(PAGE_ALERT_HEIGHT_VAR) === height) return;
      root.style.setProperty(PAGE_ALERT_HEIGHT_VAR, height);
    });
    observer.observe(root, { attributes: true, attributeFilter: ['style'] });
    return () => observer.disconnect();
  }, [opened]);

  // StrictMode монтирует повторно: первый показ снова будет без анимации.
  useLayout(() => () => releaseHeight(animationRef, initializedRef), []);

  // Без opened алерт рендерится всегда, даже если раньше был закрыт.
  return { rendered: opened === undefined || rendered, animating };
};
