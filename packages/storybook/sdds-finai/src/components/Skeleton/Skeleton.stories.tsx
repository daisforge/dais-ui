// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { Meta } from '@storybook/react-vite';
import { getSkeletonStories } from '@salutejs/plasma-sb-utils';
import { lineSkeletonConfig, radiuses, mergeConfig, withSkeleton } from '@salutejs/plasma-new-hope/styled-components';

import { Button as BasicButton } from '@ui-kit/components/Button';

import { config as lineSkeletonCustomConfig } from '@sdds-finai-dist/components/Skeleton/LineSkeleton.config';
import { LineSkeleton, TextSkeleton, RectSkeleton } from '@ui-kit/components/Skeleton';

const mergedLineSkeletonConfig = mergeConfig(lineSkeletonConfig, lineSkeletonCustomConfig);

const { meta: META, Line, Text, Rect, Button } = getSkeletonStories({
    components: {
        LineSkeleton,
        TextSkeleton,
        RectSkeleton,
        withSkeleton,
        Button: BasicButton,
    },
    lineSkeletonConfig: mergedLineSkeletonConfig,
    radiuses,
});

const meta: Meta = {
    ...META,
    title: 'Data Display/Skeleton',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Line, Text, Rect, Button };
