// Каркас страницы дашборда: место под шапку платформы, затем одной колонкой по центру
// PageTitle, FiltersActions и сетка. Ширина колонки равна ширине сетки: 4, 3 или 2 колонки по 250 px.
// Отступы: шапка → заголовок 16 px (Layout), заголовок → фильтры и фильтры → сетка 24 px
// на экране шире 1280 px и 16 px до 1280 px, как в документации PageTitle и FiltersActions.
import { Badge } from '@ui-kit/components/Badge';
import { PageTitle } from '@ui-kit/components/PageTitle';
import { BodyS } from '@ui-kit/components/Typography';
import { FiltersActions } from '@ui-kit/layouts/FiltersActions';
import { Layout } from '@ui-kit/layouts/Layout';
import { PageLayout } from '@ui-kit/layouts/PageLayout';
import { surfaceSolidCard, textSecondary } from '@ui-kit/tokens';
import { media } from '@ui-kit/utils';
import React, { type ReactNode } from 'react';
import styled from 'styled-components';

import {
  DashboardGrid,
  type DashboardGridProps,
  gridWidthOf,
  useGridColumns,
} from './Grid';

const HEADER_HEIGHT = 72;

// Шапку даёт платформа, агент её не собирает. Здесь только место под неё, как в истории PageLayout
const HeaderPlace = styled.div`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  --global-header-height: ${HEADER_HEIGHT}px;
  background: ${surfaceSolidCard};
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
`;

const HeaderLabel = styled.div`
  display: flex;
  align-items: center;
  height: ${HEADER_HEIGHT}px;
  color: ${textSecondary};
`;

// Колонка по центру области контента шириной с сетку
const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 100%;
  margin-inline: auto;
  ${media.up('l')`
    gap: 24px;
  `}
`;

export interface DashboardPageProps {
  title: string;
  /** Статус рядом с заголовком. */
  status?: string;
  /** Поля фильтров в левом блоке FiltersActions. */
  filters: ReactNode;
  grid: DashboardGridProps;
}

export function DashboardPage({
  title,
  status,
  filters,
  grid,
}: DashboardPageProps) {
  const { ref, columns, isNarrow } = useGridColumns();
  return (
    <>
      <HeaderPlace>
        <PageLayout paddingTop={0} paddingBottom={0} minHeight={0}>
          <HeaderLabel>
            <BodyS>Шапка платформы</BodyS>
          </HeaderLabel>
        </PageLayout>
      </HeaderPlace>
      <PageLayout>
        <Layout
          variant="V1_1"
          marginBottom="0"
          mainSlot={
            <div ref={ref}>
              <Column style={{ width: gridWidthOf(columns) }}>
                <PageTitle
                  title={title}
                  titleSlot={
                    status ? (
                      <Badge size="m" view="accent" text={status} />
                    ) : undefined
                  }
                />
                <FiltersActions mainBlock={filters} />
                <DashboardGrid
                  {...grid}
                  columns={columns}
                  isNarrow={isNarrow}
                />
              </Column>
            </div>
          }
        />
      </PageLayout>
    </>
  );
}
