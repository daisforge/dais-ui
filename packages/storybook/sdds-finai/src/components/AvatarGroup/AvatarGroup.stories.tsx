// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { StoryObj, Meta } from '@storybook/react-vite';
import * as React from 'react';

import { Avatar } from '@ui-kit/components/Avatar';

import { AvatarGroup } from '@ui-kit/components/AvatarGroup';

type Story = StoryObj<ComponentProps<typeof AvatarGroup>>;

const meta: Meta<typeof AvatarGroup> = {
    title: 'Data Display/AvatarGroup',
    component: AvatarGroup,
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters(),
    decorators: sddsDecorators(),
};

export default meta;

export const Default: Story = {
    render: (args: ComponentProps<typeof AvatarGroup>) => {
        return (
            <AvatarGroup {...args}>
                {Array(5)
                    .fill(true)
                    .map(() => (
                        <Avatar size="xxl" url="https://avatars.githubusercontent.com/u/1813468?v=4" />
                    ))}
            </AvatarGroup>
        );
    },
};

export const DynamicSize: Story = {
    args: { totalCount: 10, visibleCount: 3 },
    render: (args: ComponentProps<typeof AvatarGroup>) => {
        const itemLength = args.totalCount;

        return (
            <AvatarGroup {...args}>
                {Array(args.visibleCount)
                    .fill(true)
                    .map((_, index) => (
                        <Avatar size="xxl" customText={index + 1} />
                    ))}

                {itemLength > args.visibleCount && (
                    <Avatar size="xxl" customText={`+${itemLength - args.visibleCount}`} />
                )}
            </AvatarGroup>
        );
    },
};

export const Accessibility: Story = {
    render: (args: ComponentProps<typeof AvatarGroup>) => {
        return (
            <AvatarGroup {...args}>
                {Array(5)
                    .fill(true)
                    .map(() => (
                        <Avatar
                            role="button"
                            tabIndex={0}
                            focused
                            size="xxl"
                            url="https://avatars.githubusercontent.com/u/1813468?v=4"
                        />
                    ))}
            </AvatarGroup>
        );
    },
};
