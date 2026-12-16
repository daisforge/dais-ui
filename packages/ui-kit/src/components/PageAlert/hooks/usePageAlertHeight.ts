import { PAGE_ALERT_HEIGHT_VAR } from '@ui-kit/constants/pageAlert';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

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

const canAnimate = (element: HTMLElement) =>
  typeof element.animate === 'function' &&
  !(
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

/**
 * Управляет переменной `--global-page-alert-height` на `body` по `opened`:
 * 48px у открытого алерта, 0px у закрытого. Смена анимируется, после
 * закрытия алерт перестаёт рендериться. Без `opened` переменную не трогает.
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
    if (opened === undefined) return;
    registerHeightProperty();

    const { body } = document;
    const to = opened ? PAGE_ALERT_OPENED_HEIGHT : PAGE_ALERT_CLOSED_HEIGHT;
    // Читаем до отмены: прерванная анимация продолжится с текущей высоты.
    const from = getComputedStyle(body)
      .getPropertyValue(PAGE_ALERT_HEIGHT_VAR)
      .trim();
    animationRef.current?.cancel();
    animationRef.current = undefined;
    // Итоговое значение задаёт стиль: анимация идёт без fill поверх него.
    body.style.setProperty(PAGE_ALERT_HEIGHT_VAR, to);

    const firstRun = !initializedRef.current;
    initializedRef.current = true;
    if (firstRun || !from || from === to || !canAnimate(body)) {
      setAnimating(false);
      if (!opened) setRendered(false);
      return;
    }

    setAnimating(true);
    const animation = body.animate(
      [{ [PAGE_ALERT_HEIGHT_VAR]: from }, { [PAGE_ALERT_HEIGHT_VAR]: to }],
      PAGE_ALERT_ANIMATION,
    );
    animationRef.current = animation;
    animation.onfinish = () => {
      animationRef.current = undefined;
      setAnimating(false);
      if (!opened) setRendered(false);
    };
  }, [opened]);

  useLayout(
    () => () => {
      animationRef.current?.cancel();
      animationRef.current = undefined;
      if (!initializedRef.current) return;
      // StrictMode монтирует повторно: первый показ снова будет без анимации.
      initializedRef.current = false;
      document.body.style.removeProperty(PAGE_ALERT_HEIGHT_VAR);
    },
    [],
  );

  return { rendered, animating };
};
