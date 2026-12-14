// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import React from 'react';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getTextAreaStories } from '@salutejs/plasma-sb-utils';
import { IconLockOutline, IconBellFill } from '@salutejs/plasma-icons';

import { TextArea } from '@ui-kit/components/TextArea';
import { config } from '@sdds-finai-dist/components/TextArea/TextArea.config';

type TextAreaProps = ComponentProps<typeof TextArea>;

const { meta: META, Default } = getTextAreaStories({
    component: TextArea,
    componentConfig: config,
    disablePropsList: ['hasDivider', 'enableHeader'],
    additionalArgTypes: {
        appearance: {
            options: ['default', 'viewMode'],
            control: { type: 'select' },
        },
    },
    customIcon: (size: string, _type?: 'left' | 'right', disabled?: boolean) => {
        const iconSize = size === 'xs' ? 'xs' : 's';
        if (disabled) {
            return <IconLockOutline size={iconSize} color="inherit" />;
        }
        return <IconBellFill size={iconSize} color="inherit" />;
    },
});

const meta: Meta<TextAreaProps> = {
    ...META,
    title: 'Data Entry/TextArea',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
