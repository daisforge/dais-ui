import { Button } from '@ui-kit/components/Button';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { Select } from '@ui-kit/components/Select';
import { type ComponentType, useState } from 'react';

const previews = [
  { loadState: 'ready', label: 'Показать данные' },
  { loadState: 'loading', label: 'Показать загрузку' },
  { loadState: 'error', label: 'Показать ошибку' },
] as const;

type PreviewControl<Options extends object> = {
  label: string;
  options: readonly { label: string; props: Partial<Options> }[];
};

export function previewSizes<const Size extends string>(
  sizes: readonly Size[],
) {
  return {
    label: 'Размер карточки',
    options: sizes.map((size) => ({
      label: size.toUpperCase(),
      props: { size },
    })),
  };
}

export function LoadStatePreviews<Options extends object>({
  example: Example,
  controls,
}: {
  example: ComponentType<
    Partial<Options> & { initialLoadState: ChartCardLoadState }
  >;
  controls: readonly PreviewControl<Options>[];
}) {
  const [{ loadState, revision }, setPreview] = useState<{
    loadState: ChartCardLoadState;
    revision: number;
  }>({ loadState: 'loading', revision: 0 });
  const [selectedIndices, setSelectedIndices] = useState<
    Record<string, number>
  >({});
  const exampleProps = controls.reduce<Partial<Options>>(
    (props, control) => ({
      ...props,
      ...control.options[selectedIndices[control.label] ?? 0]?.props,
    }),
    {},
  );

  return (
    <>
      <div
        role="group"
        aria-label="Компоновка карточки"
        style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 8 }}
      >
        {controls.map(({ label, options }) => (
          <div
            key={label}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <span>{label}</span>
            <Select
              label={label}
              target="button-like"
              size="xs"
              view="secondary"
              mode="radio"
              items={options.map((option, index) => ({
                label: option.label,
                value: String(index),
              }))}
              value={String(selectedIndices[label] ?? 0)}
              onChange={(value: string) => {
                setSelectedIndices((selected) => ({
                  ...selected,
                  [label]: Number(value),
                }));
              }}
              placement="bottom"
              listWidth="max-content"
              flip
              shift
            />
          </div>
        ))}
      </div>
      <div
        role="group"
        aria-label="Сценарии запроса"
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}
      >
        {previews.map(({ loadState: state, label }) => (
          <Button
            key={state}
            type="button"
            size="xs"
            view="secondary"
            onClick={() =>
              setPreview((preview) => ({
                loadState: state,
                revision: preview.revision + 1,
              }))
            }
          >
            {label}
          </Button>
        ))}
      </div>
      <Example key={revision} {...exampleProps} initialLoadState={loadState} />
    </>
  );
}
