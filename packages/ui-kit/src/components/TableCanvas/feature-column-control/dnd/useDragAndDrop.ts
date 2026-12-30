import React, { useState } from 'react';

import { sameOrder } from '../../feature-reorder-columns/sameOrder';

function targetId(e: React.DragEvent<HTMLDivElement>) {
  const row =
    e.target instanceof Element ? e.target.closest('.drag-item') : null;
  return row && e.currentTarget.contains(row) ? row.id : undefined;
}

export const useDragAndDrop = ({
  columnsOrder,
  dragRevision,
  onColumnsReorder,
  canMove,
  setDroppedAsHovered,
}: {
  columnsOrder: string[];
  dragRevision?: string | false;
  onColumnsReorder: (sourceKey: string, targetKey: string) => void;
  canMove?: (sourceKey: string, targetKey: string) => boolean;
  setDroppedAsHovered: (droppedId: string) => void;
}) => {
  const [drag, setDrag] = useState<{
    id: string;
    over: string;
    order: string[];
    revision?: string | false;
  }>();
  const strict = canMove !== undefined || dragRevision !== undefined;
  const draggingId = drag?.id ?? '';

  const draggingOverId = drag?.over ?? '';
  const borderPlacement: 'top' | 'bottom' =
    draggingOverId &&
    columnsOrder.indexOf(draggingId) > columnsOrder.indexOf(draggingOverId)
      ? 'top'
      : 'bottom';

  // За время жеста одиночная колонка могла стать частью связки.
  // Сравниваем и локальный порядок, который в confirm ещё не виден таблице.
  if (
    strict &&
    drag &&
    (drag.revision !== dragRevision || !sameOrder(drag.order, columnsOrder))
  )
    setDrag(undefined);

  const handleDragEnd = () => setDrag(undefined);
  const setTarget = (over: string) => {
    if (drag && drag.over !== over) setDrag({ ...drag, over });
  };

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.dropEffect = 'move';
    setDrag({
      over: '',
      id: e.currentTarget.id,
      order: columnsOrder,
      revision: dragRevision,
    });
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    if (
      strict &&
      !(
        e.relatedTarget instanceof Node &&
        e.currentTarget.contains(e.relatedTarget)
      )
    )
      setTarget('');
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    const id = targetId(e);
    if (!id && !strict) return;
    if (!id || !draggingId || (canMove && !canMove(draggingId, id))) {
      e.dataTransfer.dropEffect = 'none';
      setTarget('');
      return;
    }

    setTarget(id);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    handleDragEnd();

    if (
      draggingId &&
      draggingOverId &&
      (!strict || targetId(e) === draggingOverId) &&
      draggingId !== draggingOverId &&
      (!canMove || canMove(draggingId, draggingOverId))
    ) {
      onColumnsReorder(draggingId, draggingOverId);
      setDroppedAsHovered(draggingId);
    }
  };

  return {
    // При строгой проверке сдвиг строки может оставить указатель в зазоре и отменить drop.
    animateInsertion: !strict,
    draggingId,
    draggingOverId,
    borderPlacement,
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  };
};
