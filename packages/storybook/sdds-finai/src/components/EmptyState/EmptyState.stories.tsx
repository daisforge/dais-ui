// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { StoryObj, Meta } from '@storybook/react-vite';
import * as React from 'react';
import { InSpacingDecorator } from '@salutejs/plasma-sb-utils';
import { IconPlasma } from '@salutejs/plasma-icons';

import { EmptyState } from '@salutejs/sdds-finai';

const sizes = ['l', 'm', 's', 'xs'];

type StoryProps = ComponentProps<typeof EmptyState> & {
    enableIcon: boolean;
};

const meta: Meta<StoryProps> = {
    title: 'Data Entry/EmptyState',
    decorators: sddsDecorators([InSpacingDecorator]),
    component: EmptyState,
    args: {
        description: 'Описание',
        buttonText: 'Кнопка',
        size: 'l',
        enableIcon: true,
    },
    argTypes: {
        size: {
            options: sizes,
            control: {
                type: 'inline-radio',
            },
        },
    },
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters(),
};

export default meta;

const DefaultStory = (args: StoryProps) => {
    return <EmptyState {...args} icon={args.enableIcon ? <IconPlasma size="s" /> : undefined} />;
};

export const Default: StoryObj<StoryProps> = {
    render: (args) => <DefaultStory {...args} />,
};
