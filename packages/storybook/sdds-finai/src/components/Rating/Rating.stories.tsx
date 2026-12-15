// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getRatingStories } from '@salutejs/plasma-sb-utils';

import { Rating } from '@ui-kit/components/Rating';
import { config } from '@sdds-finai-dist/components/Rating/Rating.config';

type RatingProps = ComponentProps<typeof Rating>;

const { meta: META, Default, CustomIcons } = getRatingStories({
    component: Rating,
    componentConfig: config,
});

const meta: Meta<RatingProps> = {
    ...META,
    title: 'Data Display/Rating',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default, CustomIcons };
