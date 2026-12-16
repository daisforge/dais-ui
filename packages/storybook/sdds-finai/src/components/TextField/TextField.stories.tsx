// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import React from 'react';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getTextFieldStories } from '@salutejs/plasma-sb-utils';
import { IconLockOutline, IconBellFill } from '@salutejs/plasma-icons';

import { TextField } from '@ui-kit/components/TextField';
import { config } from '@sdds-finai-dist/components/TextField/TextField.config';

type TextFieldProps = ComponentProps<typeof TextField>;

const { meta: META, Default, Chips } = getTextFieldStories({
    component: TextField,
    componentConfig: config,
    defaultArgs: config.defaults,
    additionalArgTypes: {
        appearance: {
            options: ['default', 'clear', 'viewMode'],
            control: { type: 'select' },
        },
    },
    customIcon: (size: string, type: 'left' | 'right', disabled?: boolean, readOnly?: boolean) => {
        const iconSize = size === 'xs' ? 'xs' : 's';
        if (type === 'left') {
            return <IconBellFill size={iconSize} />;
        }
        if (disabled) {
            return <IconLockOutline size={iconSize} />;
        }
        if (readOnly) {
            return <IconBellFill size={iconSize} />;
        }
        return <IconBellFill size={iconSize} />;
    },
});

const meta: Meta<TextFieldProps> = {
    ...META,
    title: 'Data Entry/TextField',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default, Chips };
