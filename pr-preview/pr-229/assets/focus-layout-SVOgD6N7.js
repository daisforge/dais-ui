import{j as n}from"./react-UEdzNlUe.js";import{e3 as o}from"./vendor-BV0gV1VS.js";import{M as t}from"./WithTooltip-KJL26V4Q-CtG95DRM.js";import{F as s}from"./FocusScreen.stories-DjhbmqIE.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CxzYahXk.js";import"./@tanstack/react-virtual-C8mYwpch.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Ccmmi3QR.js";import"./GridDND-CEuClC1E.js";import"./react-grid-layout-DYBhnlVG.js";import"./IconButton-J-dBm5Jp.js";import"./@salutejs/sdds-finai-CNBf-rgQ.js";import"./@sddsjs/sdds_finai-DP4jjeRt.js";import"./@salutejs/plasma-icons-B7bnhNbY.js";import"./utils-4p6Ab23D.js";import"./constants-21JrdrBx.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./Box-qMnpo-Hq.js";import"./AnalyticalWidget-C6fD5xAh.js";import"./Typography-DrFrIBqH.js";import"./Collapse-D0-RtPiC.js";import"./AreaPlanCard-D99AAtGS.js";import"./chartCardState-CHtmOade.js";import"./EmptyState-D3y-BAOy.js";import"./unidentified@3x-CnFfUH1M.js";import"./chartPeriodSelect-DCxKNPQ-.js";import"./Select-DD5BGlFI.js";import"./sharedUtilsInputs-g_sA5wGL.js";import"./chartUtils-DSf3bq4H.js";import"./chartColors-B3g9mDlh.js";import"./chartPresentation-BuuHZSek.js";import"./recharts-BNRtcEw3.js";import"./DonutCard-DrxvBfSm.js";import"./compositionChart-Bi7iGc-e.js";import"./KpiCard-DwB4MyLA.js";import"./PeriodPlanCard-D6EyEg-m.js";import"./BarChart-wLcfsvKo.js";import"./ShareBarsCard-Cjkw4CEg.js";import"./TreemapCard-vozmuPiA.js";import"./TrendCard-CtXjA5dO.js";import"./data-DwvHBSkY.js";import"./compositionData-DUcD_E1h.js";import"./showTemplateAction-hFPcrXnU.js";import"./data-BSK7nbLP.js";import"./demo-data-Cqsawe3F.js";import"./demo-data-hyzJAfJX.js";function i(r){const e={a:"a",code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...o(),...r.components};return n.jsxs(n.Fragment,{children:[n.jsx(t,{of:s,name:"Docs"}),`
`,n.jsx(e.h1,{id:"компоновка-аналитических-шаблонов",children:"Компоновка аналитических шаблонов"}),`
`,n.jsxs(e.p,{children:["Сначала подберите карточку для каждого вопроса к данным. Ключевой итог можно показать в KPI, сравнение с целью — в столбцах, структуру итога — в кольце или полосах долей. Правила выбора и требования к данным описаны в руководстве ",n.jsx(e.a,{href:"?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-docs--docs",children:"«Графики/Аналитические шаблоны/Docs»"}),"."]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.a,{href:"?path=/story/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5-%D1%88%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD%D1%8B-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0--focus",children:"Экран «В фокусе»"})," показывает, как уложить карточки в адаптивную сетку. Используйте ",n.jsx(e.code,{children:"GridDND"}),", если он принят в продукте. У каждой записи в ",n.jsx(e.code,{children:"items"})," есть стабильный ",n.jsx(e.code,{children:"id"})," и размер слота ",n.jsx(e.code,{children:"type"}),". Сетка размещает слоты, а приложение решает, какая карточка и какой набор данных соответствуют каждому ",n.jsx(e.code,{children:"id"}),"."]}),`
`,n.jsxs(e.p,{children:[`| Слот GridDND | Ячейки | Размер в «В фокусе» |
| ------------ | ------ | ------------------- |
| `,n.jsx(e.code,{children:"s"}),`          | 1 × 1  | 250 × 250 px        |
| `,n.jsx(e.code,{children:"m"}),`          | 2 × 1  | 510 × 250 px        |
| `,n.jsx(e.code,{children:"l"}),"          | 2 × 2  | 510 × 510 px        |"]}),`
`,n.jsxs(e.p,{children:["В «В фокусе» базовая ячейка равна 250 px, зазор — 10 px. Две KPI-карточки ",n.jsx(e.code,{children:"xs"})," высотой 120 px с зазором 10 px занимают один слот ",n.jsx(e.code,{children:"s"}),". Размер слота и размер карточки согласуйте с API шаблона."]}),`
`,n.jsx(e.h2,{id:"пример-на-три-колонки",children:"Пример на три колонки"}),`
`,n.jsxs(e.p,{children:["Две KPI-карточки занимают одну колонку, столбцы — две соседние. При смене периода селект обновляет данные столбцов, а стрелка вызывает действие приложения. Сетка использует ",n.jsx(e.code,{children:"isDraggable={false}"})," и ",n.jsx(e.code,{children:"isResizable={false}"}),". На узком экране минимальный пример прокручивается по горизонтали. В истории «В фокусе» сетка дополнительно переключается между двумя, тремя и четырьмя колонками."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import {
  GridDND,
  GridDNDClassNames,
  KpiCard,
  PeriodPlanCard,
  type GridDNDItems,
} from '@daisforge/ui';
import { useState } from 'react';
import styled from 'styled-components';

const ScrollableGrid = styled.div\`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  .\${GridDNDClassNames.gridItem} {
    background: transparent;
    box-shadow: none;
    overflow: visible;
  }
\`;

const items: GridDNDItems[] = [
  { id: 'summary', type: 's' },
  { id: 'periods', type: 'm' },
];
const periodOptions = [
  { value: 'current', label: 'Эта неделя' },
  { value: 'previous', label: 'Прошлая неделя' },
];
const report = [
  { id: 'mon', label: 'Пн', current: 46, previous: 38 },
  { id: 'tue', label: 'Вт', current: 58, previous: 51 },
  { id: 'wed', label: 'Ср', current: 52, previous: 47 },
];

export function AnalyticsGrid({ onDetails }: { onDetails: () => void }) {
  const [week, setWeek] = useState('current');
  const source = week === 'previous' ? 'previous' : 'current';
  const periods = report.map((day) => ({
    id: day.id,
    label: day.label,
    actual: day[source],
  }));
  const total = periods.reduce((sum, day) => sum + day.actual, 0);

  return (
    <ScrollableGrid>
      <GridDND
        items={items}
        containerStyle={{ width: 770 }}
        breakpoints={{ lg: 0 }}
        cols={{ lg: 3 }}
        rowHeights={{ lg: 250 }}
        margin={[10, 10]}
        containerPadding={[0, 0]}
        compactType={null}
        smartCompact={false}
        isDraggable={false}
        isResizable={false}
      >
        {({ id }) =>
          id === 'summary' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <KpiCard
                size="xs"
                title="Итого за период"
                value={total}
                unit="шт."
              />
              <KpiCard
                size="xs"
                title="Среднее за день"
                value={total / periods.length}
                unit="шт."
              />
            </div>
          ) : (
            <PeriodPlanCard
              size="m"
              data={{
                title: 'Показатель по дням',
                unit: 'шт.',
                targetPerPeriod: 50,
                currentPeriodId: 'wed',
                periods,
              }}
              headerSelect={{
                label: 'Период',
                value: week,
                options: periodOptions,
                onChange: setWeek,
              }}
              action={{ label: 'Подробнее', onClick: onDetails }}
            />
          )
        }
      </GridDND>
    </ScrollableGrid>
  );
}
`})})]})}function tn(r={}){const{wrapper:e}={...o(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(i,{...r})}):i(r)}export{tn as default};
