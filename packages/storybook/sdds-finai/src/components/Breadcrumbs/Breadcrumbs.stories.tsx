// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getBreadcrumbsStories } from '@salutejs/plasma-sb-utils';

import { Dropdown } from '@salutejs/sdds-finai';

import { config } from '@sdds-finai-dist/components/Breadcrumbs/Breadcrumbs.config';

import { Breadcrumbs } from '@salutejs/sdds-finai';

type BreadcrumbsProps = ComponentProps<typeof Breadcrumbs>;

const { meta: META, Default, CustomShorter } = getBreadcrumbsStories({
    component: Breadcrumbs,
    componentConfig: config,
    additionalComponents: { Dropdown },
    disablePropsList: ['view'],
});

const meta: Meta<BreadcrumbsProps> = {
    ...META,
    title: 'Navigation/Breadcrumbs',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default, CustomShorter };
