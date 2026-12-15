// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import React from 'react';
import type { ComponentProps } from 'react';
import { InSpacingDecorator, getConfigVariations } from '@salutejs/plasma-sb-utils';
import type { StoryObj, Meta } from '@storybook/react-vite';
import { IconEdit } from '@salutejs/plasma-icons';

import { Button } from '@ui-kit/components/Button';

import { Toolbar, ToolbarDivider } from '@ui-kit/components/Toolbar';
import { config } from '@sdds-finai-dist/components/Toolbar/Toolbar.config';

const orientations: Array<string> = ['vertical', 'horizontal'];

const { sizes } = getConfigVariations(config);

const ToolbarWrapper = (props: ComponentProps<typeof Toolbar>) => {
    return (
        <Toolbar {...props}>
            <Button square size={props.size} view="clear" contentLeft={<IconEdit />} />
            <Button square size={props.size} view="clear" contentLeft={<IconEdit />} />
            <Button square size={props.size} view="clear" contentLeft={<IconEdit />} />
            <ToolbarDivider />
            <Button square size={props.size} view="clear" contentLeft={<IconEdit />} />
            <Button square size={props.size} view="clear" contentLeft={<IconEdit />} />
        </Toolbar>
    );
};

const meta: Meta<typeof Toolbar> = {
    title: 'Overlay/Toolbar',
    component: ToolbarWrapper,
    decorators: sddsDecorators([InSpacingDecorator]),
    argTypes: {
        orientation: {
            options: orientations,
            control: {
                type: 'select',
            },
        },
        hasShadow: {
            control: {
                type: 'boolean',
            },
        },
        size: {
            options: sizes,
            control: {
                type: 'select',
            },
        },
    },
    args: {
        orientation: 'vertical',
        hasShadow: true,
        size: 's',
    },
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters(),
};

export default meta;

type Story = StoryObj<typeof Toolbar>;

export const Default: Story = {
    args: {},
};
