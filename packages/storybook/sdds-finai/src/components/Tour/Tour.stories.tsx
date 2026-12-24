// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getTourStories } from '@salutejs/plasma-sb-utils';

import { Avatar } from '@ui-kit/components/Avatar';
import { Button } from '@ui-kit/components/Button';
import { Range } from '@ui-kit/components/Range';
import { Switch } from '@ui-kit/components/Switch';
import { TextField } from '@ui-kit/components/TextField';

import { config } from '@sdds-finai-dist/components/Tour/Tour.config';
import { Tour } from '@ui-kit/components/Tour';

type TourProps = ComponentProps<typeof Tour>;

const { meta: META, Default, CustomHighlight } = getTourStories({
    component: Tour,
    componentConfig: config,
    disablePropsList: ['view', 'size'],
    additionalComponents: { Avatar, Button, Range, Switch, TextField },
});

const meta: Meta<TourProps> = {
    ...META,
    title: 'Navigation/Tour',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default, CustomHighlight };
