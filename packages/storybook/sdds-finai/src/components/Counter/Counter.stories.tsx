// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import { disableProps, getConfigVariations, InSpacingDecorator } from '@salutejs/plasma-sb-utils';
import type { StoryObj, Meta } from '@storybook/react-vite';

import { Counter } from '@ui-kit/components/Counter';
import { config } from '@sdds-finai-dist/components/Counter/Counter.config';

const { views, sizes } = getConfigVariations(config);

const meta: Meta<typeof Counter> = {
    title: 'Data Display/Counter',
    component: Counter,
    decorators: sddsDecorators([InSpacingDecorator]),
    argTypes: {
        size: {
            options: sizes,
            control: {
                type: 'select',
            },
        },
        view: {
            options: views,
            control: {
                type: 'select',
            },
        },
        ...disableProps(['contentLeft', 'contentRight']),
    },
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters(),
};

export default meta;

type Story = StoryObj<typeof Counter>;

export const Default: Story = {
    args: {
        count: 123,
        maxCount: 200,
        view: 'default',
        size: 'xs',
    },
};
