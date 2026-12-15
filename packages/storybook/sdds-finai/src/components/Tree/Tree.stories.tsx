// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getTreeStories } from '@salutejs/plasma-sb-utils';

import { Tree } from '@ui-kit/components/Tree';
import { config } from '@sdds-finai-dist/components/Tree/Tree.config';

type StoryProps = ComponentProps<typeof Tree>;

const { meta: META, Default, DragAndDrop, AsyncLoading } = getTreeStories({
    component: Tree,
    componentConfig: config,
});

const meta: Meta<StoryProps> = {
    ...META,
    title: 'Data Entry/Tree',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default, DragAndDrop, AsyncLoading };
