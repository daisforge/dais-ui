// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { StoryObj, Meta } from '@storybook/react-vite';

import { Indicator } from '@ui-kit/components/Indicator';

const meta: Meta<typeof Indicator> = {
    title: 'Data Display/Indicator',
    component: Indicator,
    argTypes: {
        view: {
            options: ['default', 'accent', 'inactive', 'positive', 'warning', 'negative', 'black', 'white'],
            control: {
                type: 'select',
            },
        },
        size: {
            options: ['l', 'm', 's', 'xs'],
            control: {
                type: 'select',
            },
        },
    },
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters(),
    decorators: sddsDecorators(),
};

export default meta;

type Story = StoryObj<ComponentProps<typeof Indicator>>;

export const Default: Story = {
    args: {
        size: 's',
        view: 'default',
    },
};
