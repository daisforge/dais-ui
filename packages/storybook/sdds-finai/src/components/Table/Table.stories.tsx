// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getTableStories } from '@salutejs/plasma-sb-utils';

import { Dropdown } from '@salutejs/sdds-finai';
import { IconButton } from '@salutejs/sdds-finai';
import { ButtonGroup } from '@salutejs/sdds-finai';
import { Button } from '@salutejs/sdds-finai';
import { Pagination as PaginationComponent } from '@salutejs/sdds-finai';
import { LineSkeleton } from '@salutejs/sdds-finai';

import { Table } from '@salutejs/sdds-finai';
import { config } from '@sdds-finai-dist/components/Table/Table.config';

type StoryProps = ComponentProps<typeof Table>;

const { meta: META, Default, Complex, Pagination, InfiniteLoading } = getTableStories({
    component: Table,
    componentConfig: config,
    additionalComponents: {
        Dropdown,
        IconButton,
        ButtonGroup,
        Button,
        Pagination: PaginationComponent,
        LineSkeleton,
    },
});

const meta: Meta<StoryProps> = {
    ...META,
    title: 'Data Display/Table',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default, Complex, Pagination, InfiniteLoading };
