// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getCodeInputStories } from '@salutejs/plasma-sb-utils';

import { config } from '@sdds-finai-dist/components/CodeInput/CodeInput.config';

import { CodeInput } from '@ui-kit/components/CodeInput';

type CodeInputProps = ComponentProps<typeof CodeInput>;

const { meta: META, Default } = getCodeInputStories({
    component: CodeInput,
    componentConfig: config,
    disablePropsList: ['view'],
});

const meta: Meta<CodeInputProps> = {
    ...META,
    title: 'Data Entry/CodeInput',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
