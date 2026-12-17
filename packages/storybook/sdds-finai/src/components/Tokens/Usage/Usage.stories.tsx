// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../../src/utils/sddsFinaiStories';
import type { Meta } from '@storybook/react-vite';
import { sdds_finai_default__light } from '@sddsjs/sdds_finai';
import { createToastNotify, getTokenUsageStories } from '@salutejs/plasma-sb-utils';

import { Accordion, AccordionItem } from '@ui-kit/components/Accordion';
import { TextField } from '@ui-kit/components/TextField';
import { ToastProvider, useToast } from '@ui-kit/components/Toast';

const { meta: META, Default } = getTokenUsageStories({
    configModules: import.meta.glob('../../**/*.config.{ts,tsx}', { eager: true }),
    theme: sdds_finai_default__light[0],
    accordion: Accordion,
    accordionItem: AccordionItem,
    textField: TextField,
    provider: ToastProvider,
    useNotify: createToastNotify(useToast),
});

const meta: Meta = {
    ...META,
    title: 'Tokens/Usage',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters((META).parameters),
    decorators: sddsDecorators((META).decorators),
};

export default meta;

export { Default };
