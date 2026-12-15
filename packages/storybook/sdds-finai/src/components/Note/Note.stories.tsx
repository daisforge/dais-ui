// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getNoteStories } from '@salutejs/plasma-sb-utils';

import { LinkButton } from '@ui-kit/components/LinkButton';

import { Note } from '@ui-kit/components/Note';
import { config } from '@sdds-finai-dist/components/Note/Note.config';

type NoteProps = ComponentProps<typeof Note>;

const { meta: META, Default } = getNoteStories({
    component: Note,
    componentConfig: config,
    additionalComponents: {
        LinkButton,
    },
});

const meta: Meta<NoteProps> = {
    ...(META as any),
    title: 'Data Display/Note',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters(((META as any)).parameters),
    decorators: sddsDecorators(((META as any)).decorators),
};

export default meta;

export { Default };
