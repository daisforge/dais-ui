import { PageAlert } from '@ui-kit/components/PageAlert';
import { useBreakpoint } from '@ui-kit/utils';
import styled from 'styled-components';

import image1280 from './images/new-year-1280.webp';
import image1920 from './images/new-year-1920.webp';
import image2560 from './images/new-year-2560.webp';

/** Арт по брейкпоинтам: xxl (от 1921px) — 2560, xl (1281–1920) — 1920, ниже — 1280. */
const images = { xxl: image2560, xl: image1920 } as const;

const Banner = styled(PageAlert)`
  /* Заливка слоя фона: продолжает небо арта на экранах шире картинки. */
  .new-year-background {
    background-color: #d2ecff;
  }
`;

const Artwork = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  /* Картинка в своём размере по центру: уже арта — обрезаются края, шире —
     по бокам видна заливка. Арт не растягивается и не мылится. */
  object-fit: none;
  /* Под кнопкой закрытия края арта растворяются в заливке: внутри диапазона
     брейкпоинта обрезанная гирлянда иначе ложится под крестик. */
  mask-image: linear-gradient(to left, transparent 4.5rem, #000 9rem);
`;

function NewYearArtwork() {
  const { breakpoint } = useBreakpoint();
  const src =
    breakpoint === 'xxl' || breakpoint === 'xl'
      ? images[breakpoint]
      : image1280;

  // Файлы ×2: дескриптор 2x задаёт CSS-размер вдвое меньше пиксельного.
  return <Artwork src={src} srcSet={`${src} 2x`} alt="" />;
}

export function NewYearAlert({ onClose }: { onClose: () => void }) {
  return (
    <Banner
      view="custom"
      title="Команда FinAI поздравляет вас с Новым годом!"
      image={<NewYearArtwork />}
      imageClassName="new-year-background"
      onClose={onClose}
    />
  );
}
