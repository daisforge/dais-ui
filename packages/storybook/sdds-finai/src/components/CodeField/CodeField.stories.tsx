// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getCodeFieldStories } from '@salutejs/plasma-sb-utils';

import { CodeField } from '@ui-kit/components/CodeField';
import { config } from '@sdds-finai-dist/components/CodeField/CodeField.config';

type CodeFieldProps = ComponentProps<typeof CodeField>;

const { meta: META, Default } = getCodeFieldStories({
    component: CodeField,
    componentConfig: config,
});

const meta: Meta<CodeFieldProps> = {
    ...META,
    title: 'Data Entry/CodeField',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
