import React, { useState } from 'react';

export const useDragAndDrop = ({
  columnsOrder,
  onColumnsReorder,
  canMove,
  setDroppedAsHovered,
}: {
  columnsOrder: string[];
  onColumnsReorder: (sourceKey: string, targetKey: string) => void;
  canMove?: (sourceKey: string, targetKey: string) => boolean;
  setDroppedAsHovered: (droppedId: string) => void;
}) => {
  const [draggingId, setDraggingId] = useState('');

  const [draggingOverId, setDraggingOverId] = useState('');
  const [borderPlacement, setBorderPlacement] = useState<'top' | 'bottom'>(
    'bottom',
  );

  const handleDragging = (draggingId: string) => setDraggingId(draggingId);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.dropEffect = 'move';
    setDraggingOverId('');
    handleDragging(e.currentTarget.id);
  };

  const handleDragEnd = () => handleDragging('');

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    const id =
      e.target instanceof Element
        ? e.target.closest('.drag-item')?.id
        : undefined;
    if (canMove && (!id || !draggingId || !canMove(draggingId, id))) {
      e.dataTransfer.dropEffect = 'none';
      setDraggingOverId('');
      return;
    }

    if (id && id !== draggingOverId) {
      setDraggingOverId(id ?? '');
    }

    if (draggingId && id) {
      const tmp = new Map(columnsOrder.map((key, ind) => [key, ind]));

      const borderPlacementX =
        (tmp.get(draggingId) ?? 0) < (tmp.get(id) ?? 0) ? 'bottom' : 'top';

      if (borderPlacementX && borderPlacementX !== borderPlacement) {
        setBorderPlacement(borderPlacementX);
      }
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    if (
      draggingId &&
      draggingOverId &&
      draggingId !== draggingOverId &&
      (!canMove || canMove(draggingId, draggingOverId))
    ) {
      onColumnsReorder(draggingId, draggingOverId);
    }

    // under clearing

    setDroppedAsHovered(draggingId);

    handleDragging('');
    setDraggingOverId('');
  };

  return {
    draggingId,

    draggingOverId,
    borderPlacement,
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDrop,
  };
};
