// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getPopoverStories } from '@salutejs/plasma-sb-utils';

import { Button } from '@ui-kit/components/Button';

import { Popover } from '@ui-kit/components/Popover';
import { config } from '@sdds-finai-dist/components/Popover/Popover.config';

type PopoverProps = ComponentProps<typeof Popover>;

const { meta: META, Default, Resizable } = getPopoverStories({
    component: Popover,
    componentConfig: config,
    additionalComponents: { Button },
    disablePropsList: ['view'],
});

const meta: Meta<PopoverProps> = {
    ...META,
    title: 'Overlay/Popover',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default, Resizable };
