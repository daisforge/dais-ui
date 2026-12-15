// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getCarouselStories } from '@salutejs/plasma-sb-utils';

import { Carousel } from '@ui-kit/components/Carousel';
import { config } from '@sdds-finai-dist/components/Carousel/Carousel.config';

type CarouselProps = ComponentProps<typeof Carousel>;

const { meta: META, Default } = getCarouselStories({
    component: Carousel,
    componentConfig: config,
});

const meta: Meta<CarouselProps> = {
    ...META,
    title: 'Navigation/Carousel',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
