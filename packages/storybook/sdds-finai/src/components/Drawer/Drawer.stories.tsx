// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getDrawerStories } from '@salutejs/plasma-sb-utils';

import { Button } from '@salutejs/sdds-finai';
import { SSRProvider } from '@salutejs/sdds-finai';
import { H2, H3 } from '@salutejs/sdds-finai';
import { PopupProvider } from '@salutejs/sdds-finai';

import { config } from '@sdds-finai-dist/components/Drawer/Drawer.config';

import { Drawer, DrawerContent, DrawerFooter, DrawerHeader } from '@salutejs/sdds-finai';

type DrawerProps = ComponentProps<typeof Drawer>;

const { meta: META, Default } = getDrawerStories({
    component: Drawer,
    componentConfig: config,
    additionalComponents: {
        Button,
        DrawerContent,
        DrawerFooter,
        DrawerHeader,
        H2,
        H3,
        PopupProvider,
        SSRProvider,
    },
    defaultArgs: {
        width: '25vw',
    },
    disablePropsList: ['view', 'size'],
});

const meta: Meta<DrawerProps> = {
    ...META,
    title: 'Overlay/Drawer',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
