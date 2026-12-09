import { PageAlert, pageAlertClassNames } from '@ui-kit/components/PageAlert';
import { breakPoints } from '@ui-kit/constants';
import { BreakpointProvider, useBreakpoint } from '@ui-kit/utils';
import styled from 'styled-components';

import image1280 from './images/new-year-1280.webp';
import image1920 from './images/new-year-1920.webp';
import image2560 from './images/new-year-2560.webp';

// Для сверхшироких экранов нужен тот же макет, что и для xxl.
const bannerBreakpoints = { ...breakPoints, xxl: 100_000 };

const Banner = styled(PageAlert)`
  --winter-sky: #d2ecff;

  .winter-background {
    background-color: var(--winter-sky);
  }

  /* На нижней границе диапазона декор может оказаться прямо под текстом. */
  .${pageAlertClassNames.title} {
    position: relative;
    isolation: isolate;
  }

  .${pageAlertClassNames.title}::before {
    content: '';
    position: absolute;
    inset: -3rem 0;
    z-index: -1;
    background-color: var(--winter-sky);
    box-shadow: 0 0 10px 6px var(--winter-sky);
  }
`;

const Artwork = styled.img`
  display: block;
  height: 100%;
  width: auto;
  max-width: 100%;
  margin: 0 auto;
  object-fit: cover;
  object-position: right center;
`;

function NewYearBackground() {
  const { breakpoint } = useBreakpoint();
  const images = { xl: image1920, xxl: image2560 };
  const src =
    breakpoint === 'xl' || breakpoint === 'xxl'
      ? images[breakpoint]
      : image1280;

  return <Artwork src={src} alt="" />;
}

export function NewYearAlert({ onClose }: { onClose: () => void }) {
  return (
    <BreakpointProvider breakpointConfig={bannerBreakpoints}>
      <Banner
        view="custom"
        title="Команда FinAI поздравляет вас с Новым годом!"
        image={<NewYearBackground />}
        imageClassName="winter-background"
        onClose={onClose}
      />
    </BreakpointProvider>
  );
}
