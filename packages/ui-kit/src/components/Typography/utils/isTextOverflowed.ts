// Порог переполнения для Range-детекта — в ДЕВАЙС-пикселях. При дробном зуме / системном
// масштабе (HiDPI) float-ширины текста (range) и контейнера (getBoundingClientRect)
// снапятся к девайс-сетке разными путями и расходятся на доли пикселя — текст считается
// «переполненным» без реального троеточия. Шум ограничен ~1 девайс-пикселем, но в CSS-px
// его размер зависит от масштаба: на zoom-out (dpr<1) один девайс-пиксель «стоит» больше
// CSS-px, поэтому фиксированный CSS-порог там не спасал. Порог в девайс-пикселях стабилен
// на любом зуме.
const OVERFLOW_THRESHOLD_DEVICE_PX = 1;

/**
 * Обрезан ли текст элемента многоточием. Общая проверка для
 * TypographyWithAutoTooltip и подсказок у текста карточек графиков.
 */
export function isTextOverflowed(
  el: HTMLElement,
  lines = 1,
  lineClamped = false,
) {
  if (lines > 1 || lineClamped) {
    return el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth;
  }

  /** Переполнение (для ellipsis) детектим по float-ширинам, а НЕ по целочисленным
  scrollWidth/clientWidth: последние округляются (scrollWidth вверх, clientWidth вниз)
  и на дробном зуме дают scrollWidth = clientWidth + 1 ЛОЖНО, когда бокс ужат по тексту
  (flex shrink-to-fit, короткий текст) — тултип выскакивал без троеточия, скачками по зуму.

  Range API даёт float: range — сколько текст хочет занять (без обрезки),
  getBoundingClientRect — сколько доступно. Разницу переводим в девайс-пиксели (× dpr)
  и сравниваем с порогом — шум замеров при дробном зуме/DPR (особенно zoom-out) не
  триггерит тултип. Range только читает DOM (в отличие от прежнего micro-scroll со
  scrollLeft, который мигал текстом) — визуальных артефактов нет. * */
  try {
    const range = document.createRange();
    // Выбираем всё содержимое элемента (полный текст)
    range.selectNodeContents(el);
    // float-ширина текста (сколько он хочет занять)
    const contentWidth = range.getBoundingClientRect().width;
    // float-ширина контейнера (сколько доступно)
    const containerWidth = el.getBoundingClientRect().width;
    range.detach();
    const dpr = window.devicePixelRatio || 1;
    return (contentWidth - containerWidth) * dpr > OVERFLOW_THRESHOLD_DEVICE_PX;
  } catch {
    return false;
  }
}
