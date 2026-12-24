// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getDropdownStories } from '@salutejs/plasma-sb-utils';

import { Button } from '@ui-kit/components/Button';

import { Dropdown } from '@ui-kit/components/Dropdown';
import { config } from '@sdds-finai-dist/components/Dropdown/Dropdown.config';

type SelectProps = ComponentProps<typeof Dropdown>;

const { meta: META, Default } = getDropdownStories({
    component: Dropdown,
    componentConfig: config,
    additionalComponents: {
        Button,
    },
    defaultArgs: {
        triggerSize: 'xs',
    },
    disablePropsList: ['triggerSize'],
});

const meta: Meta<SelectProps> = {
    ...META,
    title: 'Data Entry/Dropdown',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
