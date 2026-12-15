// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getProgressStories } from '@salutejs/plasma-sb-utils';

import { config } from '@sdds-finai-dist/components/Progress/Progress.config';

import { Progress } from '@ui-kit/components/Progress';

type ProgressProps = ComponentProps<typeof Progress>;

const { meta: META, Default } = getProgressStories({
    component: Progress,
    componentConfig: config,
});

const meta: Meta<ProgressProps> = {
    ...(META as Meta<ProgressProps>),
    title: 'Overlay/Progress',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters(((META as Meta<ProgressProps>)).parameters),
    decorators: sddsDecorators(((META as Meta<ProgressProps>)).decorators),
};

export default meta;

export { Default };
