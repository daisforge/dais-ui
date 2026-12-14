// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import React from 'react';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { IconBellFill, IconLockOutline } from '@salutejs/plasma-icons';
import { getNumberFormatStories } from '@salutejs/plasma-sb-utils';

import { config } from '@sdds-finai-dist/components/TextField/TextField.config';

import { NumberFormat } from '@ui-kit/components/NumberFormat';

type NumberFormatProps = ComponentProps<typeof NumberFormat>;

const { meta: META, Default } = getNumberFormatStories({
    component: NumberFormat,
    componentConfig: config,
    defaultArgs: {
        size: 's',
    },
    customIcon: (size: string, disabled?: boolean) => {
        const iconSize = size === 'xs' ? 'xs' : 's';

        return disabled ? (
            <IconLockOutline size={iconSize} color="inherit" />
        ) : (
            <IconBellFill size={iconSize} color="inherit" />
        );
    },
});

const meta: Meta<NumberFormatProps> = {
    ...META,
    title: 'Data Entry/NumberFormat',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
