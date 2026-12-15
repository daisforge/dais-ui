// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getAccordionStories } from '@salutejs/plasma-sb-utils';

import { IconButton } from '@ui-kit/components/IconButton';

import { Accordion, AccordionItem } from '@ui-kit/components/Accordion';
import { config } from '@sdds-finai-dist/components/Accordion/Accordion.config';

type AccordionProps = ComponentProps<typeof Accordion>;

const { meta: META, Default, Controlled } = getAccordionStories({
    component: Accordion,
    accordionItem: AccordionItem,
    iconButton: IconButton,
    componentConfig: config,
});

const meta: Meta<AccordionProps> = {
    ...META,
    title: 'Data Display/Accordion',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default, Controlled };
