// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getSliderStories } from '@salutejs/plasma-sb-utils';

import { Slider } from '@ui-kit/components/Slider';
import { config } from '@sdds-finai-dist/components/Slider/Slider.config';

type SliderProps = ComponentProps<typeof Slider>;

const { meta: META, Default, MultipleValues } = getSliderStories({
    component: Slider,
    componentConfig: config,
});

const meta: Meta<SliderProps> = {
    ...META,
    title: 'Data Entry/Slider',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default, MultipleValues };
