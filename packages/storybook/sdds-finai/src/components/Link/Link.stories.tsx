// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getLinkStories } from '@salutejs/plasma-sb-utils';

import { config } from '@sdds-finai-dist/components/Link/Link.config';

import { Link } from '@ui-kit/components/Link';

type LinkProps = ComponentProps<typeof Link>;

const { meta: META, Default } = getLinkStories({
    component: Link,
    componentConfig: config,
});

const meta: Meta<LinkProps> = {
    ...(META as Meta<LinkProps>),
    title: 'Navigation/Link',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters(((META as Meta<LinkProps>)).parameters),
    decorators: sddsDecorators(((META as Meta<LinkProps>)).decorators),
};

export default meta;

export { Default };
