import {
  Caption,
  Columns,
  Note,
  rowsWidth,
  Totals,
  Value,
} from '@ui-kit/components/ShareBarsCard/styled';
import {
  dataArctic,
  dataBlue,
  dataOrchid,
  dataYellow,
  onDarkTextPrimary,
  onLightTextPrimary,
  textPrimary,
} from '@ui-kit/tokens';
import {
  formatNumber,
  formatSigned,
  withUnit,
} from '@ui-kit/utils/chartNumberFormat';
import {
  CompositionCardFrame,
  partInteractions,
} from '@ui-kit/utils/compositionChart/CompositionCardFrame';
import {
  formatShare,
  mutedPartColor,
  partLabel,
  prepareParts,
} from '@ui-kit/utils/compositionChart/model';
import {
  chartBodyHeight,
  CompositionArrow,
  ellipsis,
  partButton,
} from '@ui-kit/utils/compositionChart/styled';
import { useCompositionSelection } from '@ui-kit/utils/compositionChart/useCompositionSelection';
import { useMemo } from 'react';
import { Treemap, type TreemapNode } from 'recharts';
import styled from 'styled-components';

import {
  compositionScenarios,
  useCompositionPeriod,
} from '../../DonutCard/compositionData';
import { showTemplateAction } from '../showTemplateAction';

const palette = [dataBlue, dataOrchid, dataArctic, dataYellow];
const tileGap = 3;

const TileButton = styled.button`
  ${partButton}
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 12px;
  line-height: 18px;
  transition: background-color 160ms ease-out;

  span {
    ${ellipsis}
  }

  b {
    font-size: 14px;
    font-weight: 600;
  }
`;

export function FocusExpenseMosaic() {
  const { data, periodLabel, headerSelect } = useCompositionPeriod(
    compositionScenarios.expenses,
  );
  const parts = useMemo(
    () => prepareParts(data.items, palette, 5, 0).map((part) => ({ ...part })),
    [data.items],
  );
  const selection = useCompositionSelection(parts);
  const { active, pinnedKey } = selection;
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  const { unit = '', previousTotal, comparisonLabel } = data;

  const tile = ({ depth, index, x, y, width, height }: TreemapNode) => {
    const part = parts[index];
    if (depth !== 1 || !part) return <g />;
    const tileWidth = width - tileGap;
    const tileHeight = height - tileGap;
    const dimmed = active && active.key !== part.key;
    const lightTile = part.color === dataArctic || part.color === dataYellow;
    const foreground = lightTile ? onLightTextPrimary : onDarkTextPrimary;
    return (
      <foreignObject
        x={x + tileGap / 2}
        y={y + tileGap / 2}
        width={tileWidth}
        height={tileHeight}
      >
        <TileButton
          type="button"
          aria-label={partLabel(part, 0, unit)}
          aria-pressed={pinnedKey === part.key}
          style={{
            background: dimmed ? mutedPartColor(part.color) : part.color,
            color: dimmed ? textPrimary : foreground,
          }}
          {...partInteractions(selection, part.key)}
        >
          {tileWidth >= 48 && tileHeight >= 42 && <span>{part.name}</span>}
          {tileWidth >= 38 && tileHeight >= 22 && (
            <b>{formatShare(part.share, 0)}</b>
          )}
        </TileButton>
      </foreignObject>
    );
  };

  return (
    <CompositionCardFrame
      className="focus-expense-mosaic"
      title={data.title}
      size="m"
      headerSelect={headerSelect}
    >
      <Columns>
        <Treemap
          width={rowsWidth}
          height={chartBodyHeight}
          data={parts}
          dataKey="value"
          aspectRatio={1.2}
          content={tile}
          isAnimationActive={false}
        />
        <Totals>
          <Caption>{active?.name ?? `Всего ${periodLabel}`}</Caption>
          <Value $wide $percent={false}>
            {formatNumber(active?.value ?? total)}
            <small>{unit}</small>
          </Value>
          {active ? (
            <>
              <Caption>
                <b>{formatShare(active.share, 0)}</b> всех расходов
              </Caption>
              <Note>из {withUnit(formatNumber(total), unit)}</Note>
            </>
          ) : (
            previousTotal !== undefined && (
              <Caption>
                {withUnit(formatSigned(total - previousTotal), unit)}{' '}
                {comparisonLabel}
              </Caption>
            )
          )}
        </Totals>
      </Columns>
      <CompositionArrow
        action={{ label: 'Подробнее', onClick: showTemplateAction }}
      />
    </CompositionCardFrame>
  );
}
