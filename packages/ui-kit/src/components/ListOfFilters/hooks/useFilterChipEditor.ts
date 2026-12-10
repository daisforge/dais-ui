import {
  ReactNode,
  RefObject,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { isGroup, ItemOrGroup } from '../types';

export type FilterChipEditorAdapter = {
  openedKey: string | null;
  hasEditor: (key: string) => boolean;
  openEditor: (key: string) => void;
  closeEditor: () => void;
  renderEditor: (key: string) => ReactNode;
  keepEditorOpenOnEmpty: (key: string) => boolean;
  portal?: RefObject<HTMLElement>;
};

type Key = string | number;
type Session = {
  key: Key;
  entry: ItemOrGroup;
  index: number;
  trigger: HTMLButtonElement | null;
};

const getKey = (entry: ItemOrGroup) =>
  isGroup(entry) ? entry.groupId : entry.id;

export function useFilterChipEditor({
  items,
  listRef,
  compact,
  opened,
  adapter,
}: {
  items: ItemOrGroup[];
  listRef: RefObject<HTMLDivElement>;
  compact: boolean;
  opened: boolean;
  adapter?: FilterChipEditorAdapter;
}) {
  const [session, setSession] = useState<Session | null>(null);
  const sessionKey = useRef<Key | null>(null);
  const [focusRequest, setFocusRequest] = useState<{
    trigger: HTMLElement;
    onlyIfRemoved: boolean;
  } | null>(null);
  const activeChip =
    session && items.find((item) => getKey(item) === session.key)?.chip;
  const externalKey = adapter?.openedKey;
  const sessionIsExternal = !!adapter;
  const renderActiveEditor = activeChip?.disableEditor
    ? undefined
    : (activeChip?.renderEditor ??
      (!activeChip ? session?.entry.chip?.renderEmptyEditor : undefined));
  const validSession =
    compact &&
    (sessionIsExternal
      ? externalKey === String(session?.key)
      : !!renderActiveEditor && (opened || !activeChip));

  const missingSession =
    session &&
    validSession &&
    !activeChip &&
    (!sessionIsExternal || adapter?.keepEditorOpenOnEmpty(String(session.key)))
      ? session
      : null;

  const restoreFocus = useCallback(
    (trigger: HTMLElement, onlyIfRemoved = false) => {
      setFocusRequest({ trigger, onlyIfRemoved });
    },
    [],
  );

  useLayoutEffect(() => {
    if (!focusRequest) return;
    const { trigger, onlyIfRemoved } = focusRequest;
    const { isConnected, ownerDocument } = trigger;
    if (
      (!onlyIfRemoved || !isConnected) &&
      ownerDocument.activeElement === ownerDocument.body
    ) {
      const target = isConnected ? trigger : listRef.current;
      target?.focus({ preventScroll: true });
    }
    setFocusRequest(null);
  }, [focusRequest, listRef]);

  useLayoutEffect(() => {
    if (session && !validSession) {
      sessionKey.current = null;
      if (session.trigger) restoreFocus(session.trigger, true);
      setSession(null);
    }
  }, [session, validSession, restoreFocus]);

  const editorFor = (entry: ItemOrGroup, index: number) => {
    const { chip } = entry;
    if (!chip || chip.disableEditor) return undefined;
    const key = getKey(entry);
    const external = !!adapter;
    if (adapter ? !adapter.hasEditor(String(key)) : !chip.renderEditor)
      return undefined;

    const close = () => {
      // Закрытие предыдущего поповера может прийти после открытия следующего.
      if (sessionKey.current !== key) return;
      sessionKey.current = null;
      if (external) adapter?.closeEditor();
      if (session?.trigger) restoreFocus(session.trigger, true);
      setSession(null);
    };

    return {
      external,
      opened: external ? externalKey === String(key) : session?.key === key,
      render: () =>
        external
          ? adapter?.renderEditor(String(key))
          : renderActiveEditor?.(close),
      onToggle: (next: boolean, trigger: HTMLButtonElement | null) => {
        if (next) {
          sessionKey.current = key;
          setSession({ key, index, entry, trigger });
          if (external) adapter?.openEditor(String(key));
        } else {
          close();
        }
      },
    };
  };

  return {
    entries: missingSession
      ? [
          ...items.slice(0, missingSession.index),
          missingSession.entry,
          ...items.slice(missingSession.index),
        ]
      : items,
    hiddenEntry: missingSession?.entry,
    editorFor,
    restoreFocus,
  };
}
