import { ModalDF } from '@daisforge/ui';

import type { OverrideCase } from '../kit';

const close = () => undefined;

export default {
  title: "`contentContainerProps={{ css: { maxWidth: '500px' } }}` у ModalDF",
  finding: 'S1',
  View: () => (
    <ModalDF
      opened
      onClose={close}
      contentContainerProps={{ css: { maxWidth: '500px' } }}
    >
      <ModalDF.Main>
        <ModalDF.Header title="Заголовок" />
        <ModalDF.Content>Содержимое</ModalDF.Content>
      </ModalDF.Main>
    </ModalDF>
  ),
  checks: [
    {
      name: 'max-width окна',
      target: '.modalDF_root',
      property: 'max-width',
      expected: '500px',
    },
  ],
} satisfies OverrideCase;
