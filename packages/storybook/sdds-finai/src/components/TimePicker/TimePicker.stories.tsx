// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import React from 'react';
import { getTimePickerStories } from '@salutejs/plasma-sb-utils';
import { IconClockCircleOutline, IconLockOutline } from '@salutejs/plasma-icons';

import { TimePicker } from '@ui-kit/components/TimePicker';
import { config } from '@sdds-finai-dist/components/TimePicker/TimePicker.config';

const { meta: META, Default } = getTimePickerStories({
    component: TimePicker,
    componentConfig: config,
    defaultArgs: { ...config.defaults, enableContentLeft: false, valueEdited: false },
    additionalArgTypes: {
        valueEdited: { control: { type: 'boolean' } },
        appearance: {
            options: ['default', 'clear', 'viewMode'],
            control: { type: 'select' },
        },
    },
    disablePropsList: ['enableContentLeft'],
    customIcon: (size: string, _type?: 'left' | 'right', disabled?: boolean) => {
        const iconSize = size === 'xs' ? 'xs' : 's';
        if (disabled) {
            return <IconLockOutline size={iconSize} color="inherit" />;
        }
        return <IconClockCircleOutline size={iconSize} color="inherit" />;
    },
});

const meta = {
    ...META,
    title: 'Data Entry/TimePicker',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
