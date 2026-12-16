// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react';
import { getInformationWrapperStories } from '@salutejs/plasma-sb-utils';

import { InformationWrapper } from '@ui-kit/components/InformationWrapper';
import { config } from '@sdds-finai-dist/components/InformationWrapper/InformationWrapper.config';

type InformationWrapperProps = ComponentProps<typeof InformationWrapper>;

const { meta: META, Default } = getInformationWrapperStories({
    component: InformationWrapper,
    componentConfig: config,
    defaultArgs: {
        size: 's',
    },
});

const meta: Meta<InformationWrapperProps> = {
    ...META,
    title: 'Data Display/InformationWrapper',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
