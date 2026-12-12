// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import React, { ComponentProps } from 'react';
import type { Meta } from '@storybook/react';
import { getCalendarStories } from '@salutejs/plasma-sb-utils';

import { Tabs } from '@salutejs/sdds-finai';
import { TabItem } from '@salutejs/sdds-finai';
import { H3 } from '@salutejs/sdds-finai';

import { config } from '@sdds-finai-dist/components/Calendar/Calendar.config';
import { Calendar, CalendarBase, CalendarBaseRange, CalendarDouble, CalendarDoubleRange } from '@salutejs/sdds-finai';

type ButtonProps = ComponentProps<typeof Calendar>;

const { meta: META, Default, Range } = getCalendarStories({
    component: Calendar,
    componentConfig: config,
    additionalComponents: {
        Tabs,
        TabItem,
        Heading: H3,
        CalendarBase,
        CalendarBaseRange,
        CalendarDouble,
        CalendarDoubleRange,
    },
});

const meta: Meta<ButtonProps> = {
    ...META,
    title: 'Data Entry/Calendar',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default, Range };
