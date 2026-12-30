import { Box } from '@ui-kit/components/Box';
import { DEFAULT_TABLE_TRANSITION_DELAY } from '@ui-kit/constants/tableVisuals';
import { outlineAccent, surfaceTransparentPrimary } from '@ui-kit/tokens';
import styled from 'styled-components';

export const StyledDragContainer = styled(Box)<{
  $hasScroll?: boolean;
  $isEmptySearch?: boolean;
}>((props) => ({
  overflowY: 'auto',
  marginBottom: '16px',
  paddingRight: props.$hasScroll ? '8px' : '0',
  flexGrow: 1,
  minHeight: '40px',
  // Виртуализация меняет отступы-спейсеры при сдвиге окна, а якорение скролла
  // в ответ подравнивает scrollTop, и получается петля дрожания. Выключаем.
  overflowAnchor: 'none',

  '& .drag-button': {
    cursor: 'grabbing',
  },

  '.drag-item': {
    marginTop: '8px',
    '&:first-of-type': {
      marginTop: '0px',
    },
  },

  ...(props.$isEmptySearch
    ? {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }
    : {}),
}));
export const StyledDragItem = styled(Box)<{
  $animateInsertion: boolean;
  $isOvered?: boolean;
  $borderPlacement?: 'bottom' | 'top';
}>(({ $animateInsertion, $isOvered, $borderPlacement, draggable }) => ({
  display: 'flex',
  alignItems: 'center',
  paddingInline: '12px',
  paddingBlock: '8px',
  height: '40px',
  borderRadius: '8px',
  backgroundColor: surfaceTransparentPrimary,
  ...($animateInsertion && {
    transition: `margin ${DEFAULT_TABLE_TRANSITION_DELAY} ease-in-out`,
  }),

  ...(draggable && {
    cursor: 'grab',
    '&:active': {
      cursor: 'grabbing',
    },
  }),
  // Недоступную для захвата строку можно оставить целью вставки.
  ...((draggable || $isOvered) && { position: 'relative' }),
  ...($isOvered && {
    '&&': {
      // В прежнем режиме строка освобождает место для линии. Без сдвига
      // линию на краю списка нужно рисовать внутри, иначе её обрежет скролл.
      ...($animateInsertion &&
        ($borderPlacement === 'top'
          ? { marginTop: '10px !important' }
          : { marginBottom: '6px' })),
      ...(!$animateInsertion &&
        ($borderPlacement === 'top'
          ? { '&:first-child::after': { top: '0px' } }
          : { '&:last-child::after': { bottom: '0px' } })),
      '&::after': {
        content: "''",
        position: 'absolute',
        ...($borderPlacement === 'top' ? { top: '-6px' } : { bottom: '-4px' }),
        left: '0px',
        width: '100%',
        backgroundColor: outlineAccent,
        height: '2px',
        borderRadius: '12px 12px 2px 2px',
      },
    },
  }),
}));
