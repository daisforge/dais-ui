import { Button } from '@ui-kit/components/Button';
import { useId, useLayoutEffect, useMemo, useRef, useState } from 'react';

import { COLUMN_GROUPS_SYMBOL } from '../feature-columns-grouping/columnGroupSymbol';
import { keyboardDecision, keyboardHeaders, type Position } from './keyboard';
import { MoveDialog } from './styled';
import type { HeaderKeyboardDrag, HeaderKeyboardInput } from './useHeaderDrag';

const positions: { id: Position; label: string }[] = [
  { id: 'before', label: 'Перед заголовком' },
  { id: 'after', label: 'После заголовка' },
  { id: 'above', label: 'Верхняя половина уровня' },
  { id: 'below', label: 'Нижняя половина уровня' },
  { id: 'center', label: 'Центр заголовка' },
  { id: 'top', label: 'Верхний край шапки' },
  { id: 'bottom', label: 'Нижний край шапки' },
  { id: 'left', label: 'Левый край шапки' },
  { id: 'right', label: 'Правый край шапки' },
  { id: 'outside', label: 'За пределами таблицы' },
];

export function HeaderMoveDialog({
  input,
  drag,
  columns,
  groups,
  close,
  announce,
  custom,
}: {
  input: HeaderKeyboardInput;
  drag: HeaderKeyboardDrag;
  columns: readonly {
    key: string;
    name?: unknown;
    [COLUMN_GROUPS_SYMBOL]?: readonly string[];
  }[];
  groups: ReadonlyMap<string, { name?: unknown }>;
  close: () => void;
  announce: (name: string) => void;
  custom: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const entries = useMemo(
    () =>
      keyboardHeaders(
        input,
        columns.map((c) => ({
          key: c.key,
          name: c.name,
          path: c[COLUMN_GROUPS_SYMBOL] ?? [],
        })),
        groups,
      ),
    [input, columns, groups],
  );
  const sources = entries.filter((h) => drag.canDrag(h.key));
  const initial = sources.find((h) => h.key === input.current) ?? sources[0];
  const [selectedSource, setSource] = useState(initial);
  const source =
    sources.find(
      (h) =>
        h.key === selectedSource?.key && h.leafKey === selectedSource?.leafKey,
    ) ?? initial;
  const [target, setTarget] = useState(
    entries.find((h) => h.key !== initial?.key) ?? entries[0],
  );
  const [position, setPosition] = useState<Position>(
    initial === entries[0] ? 'after' : 'before',
  );
  const [outside, setOutside] = useState<string>();
  const [message, setMessage] = useState('');
  useLayoutEffect(() => {
    const el = ref.current;
    el?.showModal();
    return () => el?.close();
  }, []);
  const choices = custom ? positions : positions.slice(0, 2);
  // Список разрешённых ручек может измениться при открытом окне.
  // Новому источнику нельзя передавать подтверждение предыдущего.
  if (
    source?.key !== selectedSource?.key ||
    source?.leafKey !== selectedSource?.leafKey
  ) {
    setSource(source);
    setOutside(undefined);
    setMessage('');
  }
  if (!choices.some((p) => p.id === position)) {
    setPosition('before');
    setOutside(undefined);
    setMessage('');
  }
  function submit() {
    if (!source || !target) return;
    const decision = keyboardDecision(drag, input, source, target, position);
    if (!decision) {
      setOutside(undefined);
      setMessage('Сюда перенести нельзя. Выберите другое место.');
      return;
    }
    if (decision.rejected) {
      setOutside(undefined);
      setMessage(decision.reason ?? 'Перенос недоступен');
      decision.drop();
      return;
    }
    if (
      decision.outside &&
      decision.confirmationKey !== undefined &&
      outside !== decision.confirmationKey
    ) {
      setOutside(decision.confirmationKey);
      setMessage(decision.label ?? 'За пределами таблицы');
      return;
    }
    ref.current?.close();
    close();
    decision.drop();
    announce(source.title);
  }
  return (
    <MoveDialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={close}
      onKeyDown={(e) => {
        e.stopPropagation();
        // При смене подписи фокус остаётся на той же кнопке.
        if (e.key === 'Enter' && e.repeat) e.preventDefault();
      }}
    >
      <h2 id={titleId}>Переместить колонку</h2>
      {sources.length > 0 ? (
        <div
          onChange={() => {
            setMessage('');
            setOutside(undefined);
          }}
        >
          <label>
            Что переместить
            <select
              value={sources.findIndex(
                (h) => h.key === source?.key && h.leafKey === source?.leafKey,
              )}
              onChange={(e) =>
                setSource(sources[e.currentTarget.selectedIndex])
              }
            >
              {sources.map((h, i) => (
                <option key={JSON.stringify([h.key, h.leafKey])} value={i}>
                  {h.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Куда
            <select
              disabled={position === 'outside'}
              value={entries.findIndex(
                (h) => h.key === target?.key && h.leafKey === target?.leafKey,
              )}
              onChange={(e) =>
                setTarget(entries[e.currentTarget.selectedIndex])
              }
            >
              {entries.map((h, i) => (
                <option key={JSON.stringify([h.key, h.leafKey])} value={i}>
                  {h.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Позиция
            <select
              value={position}
              onChange={(e) =>
                setPosition(
                  choices[e.currentTarget.selectedIndex]?.id ?? 'before',
                )
              }
            >
              {choices.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
          <div role="status">{message}</div>
          <footer>
            <Button size="s" type="button" view="secondary" onClick={close}>
              Отмена
            </Button>
            <Button size="s" type="button" onClick={submit}>
              {position === 'outside' && outside
                ? 'Подтвердить'
                : 'Переместить'}
            </Button>
          </footer>
        </div>
      ) : (
        <>
          <p>Нет доступных заголовков.</p>
          <Button type="button" onClick={close}>
            Закрыть
          </Button>
        </>
      )}
    </MoveDialog>
  );
}
