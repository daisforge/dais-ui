import { Button } from '@ui-kit/components/Button';
import { Combobox } from '@ui-kit/components/Combobox';
import { useId, useLayoutEffect, useMemo, useRef, useState } from 'react';

import { COLUMN_GROUPS_SYMBOL } from '../feature-columns-grouping/columnGroupSymbol';
import styles from './HeaderMoveDialog.module.css';
import {
  keyboardDecision,
  type KeyboardHeader,
  keyboardHeaders,
  type Position,
} from './keyboard';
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

function options(headers: readonly KeyboardHeader[]) {
  return headers.map((header, i) => ({
    label: header.title,
    value: String(i),
  }));
}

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
  const sources = useMemo(
    () => entries.filter((h) => drag.canDrag(h.key)),
    [entries, drag],
  );
  const sourceItems = useMemo(() => options(sources), [sources]);
  const targetItems = useMemo(() => options(entries), [entries]);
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
  function resetDecision() {
    setMessage('');
    setOutside(undefined);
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
    // Нативный dialog попадает в верхний слой браузера и поверх ModalDF.
    // Списки остаются внутри того же фокусного контура через portal.
    <dialog
      className={styles['dialog']}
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
        <div className={styles['fields']}>
          <Combobox
            size="s"
            label="Что переместить"
            aria-label="Что переместить"
            items={sourceItems}
            portal={ref}
            virtual={sources.length > 100}
            value={String(source ? sources.indexOf(source) : -1)}
            onChange={(value: string) => {
              if (value) {
                resetDecision();
                setSource(sources[Number(value)]);
              }
            }}
          />
          <Combobox
            size="s"
            label="Куда"
            aria-label="Куда"
            items={targetItems}
            portal={ref}
            virtual={entries.length > 100}
            disabled={position === 'outside'}
            value={String(
              entries.findIndex(
                (h) => h.key === target?.key && h.leafKey === target?.leafKey,
              ),
            )}
            onChange={(value: string) => {
              if (value) {
                resetDecision();
                setTarget(entries[Number(value)]);
              }
            }}
          />
          <Combobox
            size="s"
            label="Позиция"
            aria-label="Позиция"
            items={choices.map((p) => ({ value: p.id, label: p.label }))}
            portal={ref}
            value={position}
            onChange={(value: string) => {
              const choice = choices.find((p) => p.id === value);
              if (choice) {
                resetDecision();
                setPosition(choice.id);
              }
            }}
          />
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
    </dialog>
  );
}
