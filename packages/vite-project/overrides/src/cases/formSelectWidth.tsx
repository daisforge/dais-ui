import { FormSelect } from '@daisforge/ui';
import { FormProvider, useForm } from 'react-hook-form';
import styled from 'styled-components';

import { type OverrideCase, selectorOf } from '../kit';

const NarrowSelect = styled(FormSelect)`
  width: 240px;
`;

const items = [
  { value: 'a', label: 'Первый' },
  { value: 'b', label: 'Второй' },
];

export default {
  title: '`styled(FormSelect)` с `width: 240px`',
  finding: 'S1',
  View: () => {
    const methods = useForm({ defaultValues: { choice: 'a' } });
    return (
      <FormProvider {...methods}>
        <div style={{ width: 600 }}>
          <NarrowSelect name="choice" items={items} />
        </div>
      </FormProvider>
    );
  },
  checks: [
    {
      name: 'width селекта',
      target: selectorOf(NarrowSelect),
      property: 'width',
      expected: '240px',
    },
  ],
} satisfies OverrideCase;
