// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getDrawerStories } from '@salutejs/plasma-sb-utils';

import { Button } from '@ui-kit/components/Button';
import { SSRProvider } from '@ui-kit/components/SSRProvider';
import { H2, H3 } from '@ui-kit/components/Typography';
import { PopupProvider } from '@ui-kit/components/Popup';

import { config } from '@sdds-finai-dist/components/Drawer/Drawer.config';

import { Drawer, DrawerContent, DrawerFooter, DrawerHeader } from '@ui-kit/components/Drawer';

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
