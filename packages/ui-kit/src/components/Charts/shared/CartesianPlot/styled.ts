import { br, s } from '@ui-kit/constants';
import {
  inverseSurfaceSolidCardBrightness,
  inverseTextPrimary,
  shadowDownSoftM,
  textPrimary,
  textS,
  textXS,
  textXSMedium,
} from '@ui-kit/tokens';
import styled from 'styled-components';

export const StyledLegend = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: ${s.x4} ${s.x12};
  box-sizing: border-box;
  margin: 0;
  padding: ${s.x4} ${s.x8};
  list-style: none;
  color: ${textPrimary};
  ${textXS}
`;

export const StyledSeriesItem = styled.li`
  display: flex;
  align-items: center;
  gap: ${s.x4};
  min-width: 0;
  overflow-wrap: anywhere;

  svg {
    flex-shrink: 0;
  }
`;

export const StyledTooltip = styled.div`
  box-sizing: border-box;
  max-width: min(280px, 75vw);
  padding: ${s.x8} ${s.x12};
  border-radius: ${br.s};
  background-color: ${inverseSurfaceSolidCardBrightness};
  box-shadow: ${shadowDownSoftM};
  color: ${inverseTextPrimary};
  overflow-wrap: anywhere;
  ${textS}
`;

export const StyledTooltipTitle = styled.div`
  ${textXSMedium}
`;

export const StyledTooltipSeries = styled.ul`
  display: grid;
  gap: ${s.x2};
  margin: ${s.x4} 0 0;
  padding: 0;
  list-style: none;
`;

export const StyledTooltipValue = styled.span`
  margin-inline-start: auto;
  padding-inline-start: ${s.x4};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  ${textXSMedium}
`;
