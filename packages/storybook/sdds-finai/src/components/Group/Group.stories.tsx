// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { IconClose } from '@salutejs/plasma-icons';
import { getGroupStories } from '@salutejs/plasma-sb-utils';

import { Button } from '@ui-kit/components/Button';
import { Chip } from '@ui-kit/components/Chip';
import { IconButton } from '@ui-kit/components/IconButton';

import { Group } from '@salutejs/sdds-finai';
import { config } from '@sdds-finai-dist/components/Group/Group.config';

type GroupProps = ComponentProps<typeof Group>;

const { meta: META, Default } = getGroupStories({
    component: Group,
    componentConfig: config,
    defaultArgs: {
        shape: 'segmented',
    },
    additionalComponents: {
        Button,
        IconButton,
        Chip,
        Icon: IconClose,
    },
});

const meta: Meta<GroupProps> = {
    ...META,
    title: 'Layout/Group',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
