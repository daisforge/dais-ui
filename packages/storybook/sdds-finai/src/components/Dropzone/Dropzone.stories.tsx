// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getDropzoneStories } from '@salutejs/plasma-sb-utils';

import { Dropzone } from '@ui-kit/components/Dropzone';
import { config } from '@sdds-finai-dist/components/Dropzone/Dropzone.config';

type DropzoneProps = ComponentProps<typeof Dropzone>;

const { meta: META, Default } = getDropzoneStories({
    component: Dropzone,
    componentConfig: config,
    disablePropsList: ['view', 'size'],
});

const meta: Meta<DropzoneProps> = {
    ...META,
    title: 'Data Entry/Dropzone',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
