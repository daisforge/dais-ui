import styled from 'styled-components';

/*
 * Стили LeftPanel — в LeftPanel.module.css. Эти две обёртки остаются на
 * styled-components только ради публичных типов: contentProps и
 * collapsedContentProps описаны через ComponentProps<typeof …> (в них входят
 * `as`, `forwardedAs`, `theme`), и тип не меняется до major-версии. Шаблоны
 * пустые: правил styled-components у обёрток нет.
 */
export const PanelContent = styled.div<{ $active?: boolean }>``;

export const PanelCollapsedContent = styled.div<{
  $isAdaptive1280?: boolean;
  showResizeable: boolean;
  $active?: boolean;
}>``;
