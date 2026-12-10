import {
  PageAlert,
  pageAlertClassNames,
  type PageAlertImageSource,
} from '@ui-kit/components/PageAlert';
import image1280 from '@ui-kit/images/page-alert/new-year-1280.webp';
import image1920 from '@ui-kit/images/page-alert/new-year-1920.webp';
import styled from 'styled-components';

// Картинки экспортированы в ×2: дескриптор 2x задаёт CSS-размер вдвое меньше.
const art1920 = `${image1920} 2x`;
const art1280 = `${image1280} 2x`;

/** Вариант 1: с 1281px — картинка 1920, на узких экранах её края обрезаются. */
export const largerArt: PageAlertImageSource[] = [
  { media: '(min-width: 1281px)', srcSet: art1920 },
  { srcSet: art1280 },
];

/** Вариант 2: картинка 1920 — только с 1920px, ниже — 1280 и заливка по бокам. */
export const smallerArt: PageAlertImageSource[] = [
  { media: '(min-width: 1920px)', srcSet: art1920 },
  { srcSet: art1280 },
];

/** Вариант 3: переключение посередине, на 1600px. Так работает view="newYear". */
export const nearestArt: PageAlertImageSource[] = [
  { media: '(min-width: 1600px)', srcSet: art1920 },
  { srcSet: art1280 },
];

const Banner = styled(PageAlert)`
  /* Цвет неба иллюстрации: заливка продолжает её края. */
  background-color: #d2edff;

  /* Картинка в своём размере в сетке PageLayout (до 1920px), края
     растворяются в заливке и не ложатся под крестик. */
  .${pageAlertClassNames.image} img {
    max-width: 1920px;
    margin-inline: auto;
    object-fit: none;
    mask-image: linear-gradient(
      to right,
      transparent 3.5rem,
      #000 8rem,
      #000 calc(100% - 8rem),
      transparent calc(100% - 3.5rem)
    );
  }
`;

export function NewYearBanner({ image }: { image: PageAlertImageSource[] }) {
  return (
    <Banner
      view="custom"
      title="Команда FinAI поздравляет вас с Новым годом!"
      image={image}
      onClose={() => {}}
    />
  );
}
