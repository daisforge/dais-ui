import styled from 'styled-components';

export const Target = styled.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);

  /* Временная форма из макета. Заменить переменные публичным API атомарного Select,
     когда команда SDDS добавит настройку капсулы и её внутренних отступов. */
  [role='combobox'] {
    --plasma-select-border-radius: 999px;
    --plasma-select-button-padding: 10px;
    --plasma-select-target-height: calc(
      var(--plasma-select-font-line-height, 16px) + 8px
    );
  }
`;
