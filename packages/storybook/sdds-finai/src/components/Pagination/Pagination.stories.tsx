// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getPaginationStories } from '@salutejs/plasma-sb-utils';

import { IconButton } from '@ui-kit/components/IconButton';

import { Pagination } from '@ui-kit/components/Pagination';
import { config } from '@sdds-finai-dist/components/Pagination/Pagination.config';

type PaginationProps = ComponentProps<typeof Pagination>;

const { meta: META, Default } = getPaginationStories({
    component: Pagination,
    componentConfig: config,
    additionalComponents: { IconButton },
});

const meta: Meta<PaginationProps> = {
    ...META,
    title: 'Navigation/Pagination',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
