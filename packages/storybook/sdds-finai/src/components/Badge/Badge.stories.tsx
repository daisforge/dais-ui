// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getBadgeStories } from '@salutejs/plasma-sb-utils';

import { Badge } from '@ui-kit/components/Badge';
import { config } from '@sdds-finai-dist/components/Badge/Badge.config';

type BadgeProps = ComponentProps<typeof Badge>;

const { meta: META, Default } = getBadgeStories({
    component: Badge,
    componentConfig: config,
});

const meta: Meta<BadgeProps> = {
    ...META,
    title: 'Data Display/Badge',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
