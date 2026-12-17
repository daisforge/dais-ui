export type IconRendering = 'sprite' | 'sprite-cpu' | 'decoded-svg';
let iconRendering: IconRendering | undefined;

/** Один режим для таблиц этой загрузки страницы и общего кэша спрайтов. */
export function getIconRendering(): IconRendering {
  if (typeof window === 'undefined') return 'sprite';
  if (iconRendering === undefined) {
    try {
      const requested = window.localStorage.getItem(
        'tableCanvas.iconRendering',
      );
      iconRendering =
        requested === 'decoded-svg' || requested === 'sprite-cpu'
          ? requested
          : 'sprite';
    } catch {
      // Изолированный iframe может запрещать даже доступ к localStorage.
      iconRendering = 'sprite';
    }
  }
  return iconRendering;
}
