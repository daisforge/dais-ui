// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getNumberInputStories } from '@salutejs/plasma-sb-utils';

import { NumberInput } from '@ui-kit/components/NumberInput';
import { config } from '@sdds-finai-dist/components/NumberInput/NumberInput.config';

type NumberInputProps = ComponentProps<typeof NumberInput>;

const { meta: META, Default, DisplayWithoutValue } = getNumberInputStories({
    component: NumberInput,
    componentConfig: config,
    defaultArgs: config.defaults,
});

const meta: Meta<NumberInputProps> = {
    ...META,
    title: 'Data Entry/NumberInput',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default, DisplayWithoutValue };
