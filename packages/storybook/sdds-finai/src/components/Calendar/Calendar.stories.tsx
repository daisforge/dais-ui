// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import React, { ComponentProps } from 'react';
import type { Meta } from '@storybook/react';
import { getCalendarStories } from '@salutejs/plasma-sb-utils';

import { Tabs } from '@ui-kit/components/Tabs';
import { TabItem } from '@ui-kit/components/Tabs';
import { H3 } from '@ui-kit/components/Typography';

import { config } from '@sdds-finai-dist/components/Calendar/Calendar.config';
import { Calendar, CalendarBase, CalendarBaseRange, CalendarDouble, CalendarDoubleRange } from '@ui-kit/components/Calendar';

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
