// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getStepsStories } from '@salutejs/plasma-sb-utils';

import { config as stepItemConfig } from '@sdds-finai-dist/components/Steps/StepItem.config';
import { config } from '@sdds-finai-dist/components/Steps/Steps.config';
import { Steps } from '@ui-kit/components/Steps';

type StepsProps = ComponentProps<typeof Steps>;

const { meta: META, Default } = getStepsStories({
    component: Steps,
    componentConfig: { stepsConfig: config, stepItemConfig },
});

const meta: Meta<StepsProps> = {
    ...(META as Meta<StepsProps>),
    title: 'Navigation/Steps',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters(((META as Meta<StepsProps>)).parameters),
    decorators: sddsDecorators(((META as Meta<StepsProps>)).decorators),
};

export default meta;

export { Default };
