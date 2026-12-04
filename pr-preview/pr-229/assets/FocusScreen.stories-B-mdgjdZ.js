import{r as a,b as s}from"./react-UEdzNlUe.js";import{s as ue}from"./storySourceDoc-DI6d-aYW.js";import{G as A,a as T}from"./GridDND-D8nQ2kaD.js";import{F as ge,db as ke,G as Ne,w as ve,dC as Ce}from"./@sddsjs/sdds_finai-InENm507.js";import{c as xe}from"./utils-CB21QyCd.js";import{q as l}from"./styled-components-CxzYahXk.js";import{K as D}from"./KpiCard-D1KUgZAW.js";import{P as ce}from"./PeriodPlanCard-CBmrUSRC.js";import{A as H}from"./AreaPlanCard-D45hvsyw.js";import{D as ye}from"./DonutCard-C9TBdGir.js";import{S as De}from"./ShareBarsCard-CVur-sfr.js";import{T as we}from"./TreemapCard-DSKdbfhn.js";import{T as z}from"./TrendCard-BKDUPjua.js";import{c as Se,b as Fe}from"./data-DwvHBSkY.js";import{u as Ee,c as We}from"./compositionData-v-SG2j4L.js";import{r as Ve}from"./data-BSK7nbLP.js";import{f as je,b as Ge,d as le,t as Re,c as ze,p as Pe}from"./demo-data-DnIbguGO.js";import{s as de}from"./showTemplateAction-BCHVaACs.js";import{g as Ie}from"./demo-data-hyzJAfJX.js";import{n as _e,I as $e,t as Ae}from"./@salutejs/sdds-finai-C1wcwZ11.js";import{d as Te}from"./@salutejs/plasma-icons-B7bnhNbY.js";const Oe=l.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  .${T.gridItem} {
    background: transparent;
    box-shadow: none;
    overflow: visible;
  }
`,Be=[{id:"summary",type:"s"},{id:"periods",type:"m"}],Le=[{value:"current",label:"Эта неделя"},{value:"previous",label:"Прошлая неделя"}],He=[{id:"mon",label:"Пн",current:46,previous:38},{id:"tue",label:"Вт",current:58,previous:51},{id:"wed",label:"Ср",current:52,previous:47}];function P({onDetails:e}){const[r,i]=a.useState("current"),o=r==="previous"?"previous":"current",t=He.map(c=>({id:c.id,label:c.label,actual:c[o]})),u=t.reduce((c,h)=>c+h.actual,0);return s.jsxDEV(Oe,{children:s.jsxDEV(A,{items:Be,containerStyle:{width:770},breakpoints:{lg:0},cols:{lg:3},rowHeights:{lg:250},margin:[10,10],containerPadding:[0,0],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,children:({id:c})=>c==="summary"?s.jsxDEV("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[s.jsxDEV(D,{size:"xs",title:"Итого за период",value:u,unit:"шт."},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/AnalyticsGrid.tsx",lineNumber:65,columnNumber:15},this),s.jsxDEV(D,{size:"xs",title:"Среднее за день",value:u/t.length,unit:"шт."},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/AnalyticsGrid.tsx",lineNumber:71,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/AnalyticsGrid.tsx",lineNumber:64,columnNumber:13},this):s.jsxDEV(ce,{size:"m",data:{title:"Показатель по дням",unit:"шт.",targetPerPeriod:50,currentPeriodId:"wed",periods:t},headerSelect:{label:"Период",value:r,options:Le,onChange:i},action:{label:"Подробнее",onClick:e}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/AnalyticsGrid.tsx",lineNumber:79,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/AnalyticsGrid.tsx",lineNumber:49,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/AnalyticsGrid.tsx",lineNumber:48,columnNumber:5},this)}try{P.displayName="AnalyticsGrid",P.__docgenInfo={description:"",displayName:"AnalyticsGrid",props:{onDetails:{defaultValue:null,description:"",name:"onDetails",required:!0,type:{name:"() => void"}}}}}catch{}const Ke=`import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { PeriodPlanCard } from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
import {
  GridDND,
  GridDNDClassNames,
  type GridDNDItems,
} from '@ui-kit/components/GridDND';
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
`,C=250,w=10,Me={lg:4,md:3,sm:2},W=e=>e*(C+w)-w,v={2:W(2),3:W(3),4:W(4)},qe={lg:v[4]-1,md:v[3]-1,sm:0},Ye={lg:C,md:C,sm:C};function K(e){return e>=v[4]?4:e>=v[3]?3:2}const me={4:["l1","s1","s2","s3","s4","m1","m2"],3:["l1","s1","s2","s3","m1","s4","m2"],2:["l1","s1","s2","s3","s4","m1","m2"]},Je={l1:"l",m1:"m",m2:"m"},Qe=me[4].map(e=>({id:e,type:Je[e]??"s"})),Ue=l.div`
  max-width: 100%;
  margin-inline: auto;
`,Xe=l.div`
  overflow-x: auto;

  .${T.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }
`;function I({renderWidget:e}){const r=a.useRef(null),i=a.useRef(null),o=a.useRef(4),[t,u]=a.useState(4);a.useLayoutEffect(()=>{const d=r.current;if(!d)return;const n=()=>u(K(d.clientWidth));n();const p=new ResizeObserver(n);return p.observe(d),()=>p.disconnect()},[]);const c=a.useCallback(d=>{const n=K(d);o.current===n||!i.current||(o.current=n,i.current.api.setOrder(me[n]))},[]),h=v[t];return s.jsxDEV("div",{ref:r,children:s.jsxDEV(Ue,{style:{width:h},children:s.jsxDEV(Xe,{children:s.jsxDEV(A,{ref:i,items:Qe,containerStyle:{width:h},containerPadding:[0,0],breakpoints:qe,cols:Me,rowHeights:Ye,margin:[w,w],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,onWidthChange:c,children:({id:d})=>s.jsxDEV("div",{style:{height:"100%"},children:e(d)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/DashboardGrid.tsx",lineNumber:115,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/DashboardGrid.tsx",lineNumber:99,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/DashboardGrid.tsx",lineNumber:98,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/DashboardGrid.tsx",lineNumber:97,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/DashboardGrid.tsx",lineNumber:96,columnNumber:5},this)}try{I.displayName="DashboardGrid",I.__docgenInfo={description:"",displayName:"DashboardGrid",props:{renderWidget:{defaultValue:null,description:"",name:"renderWidget",required:!0,type:{name:"(id: string) => React.ReactNode"}}}}}catch{}const Ze=`import {
  GridDND,
  GridDNDClassNames,
  type GridDNDItems,
  type GridDNDRef,
} from '@ui-kit/components/GridDND';
import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const cellSize = 250;
const gap = 10;
const gridColumns = { lg: 4, md: 3, sm: 2 } as const;
const gridWidthFor = (columns: number) => columns * (cellSize + gap) - gap;
const gridWidths = {
  2: gridWidthFor(2),
  3: gridWidthFor(3),
  4: gridWidthFor(4),
}; // 510, 770, 1030
// Сетка включает брейкпоинт, когда её ширина строго больше порога
const breakpoints = { lg: gridWidths[4] - 1, md: gridWidths[3] - 1, sm: 0 };
const rowHeights = { lg: cellSize, md: cellSize, sm: cellSize };

function getColumnCount(width: number): 2 | 3 | 4 {
  if (width >= gridWidths[4]) return 4;
  if (width >= gridWidths[3]) return 3;
  return 2;
}

// Порядки раскладки «Главный график». id виджетов задаёт экран
const orders: Record<2 | 3 | 4, string[]> = {
  4: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
  3: ['l1', 's1', 's2', 's3', 'm1', 's4', 'm2'],
  2: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
};
const sizes: Partial<Record<string, GridDNDItems['type']>> = {
  l1: 'l',
  m1: 'm',
  m2: 'm',
}; // остальные s
// Начальный порядок для 4 колонок
const items: GridDNDItems[] = orders[4].map((id) => ({
  id,
  type: sizes[id] ?? 's',
}));

const Frame = styled.div\`
  max-width: 100%;
  margin-inline: auto;
\`;

// Прокрутка вбок, когда места меньше 510 px. Стили ячейки сброшены: фон и скругление у карточки
const GridScroll = styled.div\`
  overflow-x: auto;

  .\${GridDNDClassNames.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }
\`;

export function DashboardGrid({
  renderWidget,
}: {
  renderWidget: (id: string) => React.ReactNode;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<GridDNDRef>(null);
  const activeColumns = useRef<2 | 3 | 4>(4);
  const [columns, setColumns] = useState<2 | 3 | 4>(4);

  // Колонки считаются по ширине внешнего контейнера, а не самой сетки
  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content) return undefined;
    const measure = () => setColumns(getColumnCount(content.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  // Сетка сообщает новую ширину, экран передаёт порядок для нового числа колонок
  const updateOrder = useCallback((width: number) => {
    const next = getColumnCount(width);
    if (activeColumns.current === next || !gridRef.current) return;
    activeColumns.current = next;
    gridRef.current.api.setOrder(orders[next]);
  }, []);

  const gridWidth = gridWidths[columns];

  return (
    <div ref={contentRef}>
      <Frame style={{ width: gridWidth }}>
        <GridScroll>
          <GridDND
            ref={gridRef}
            items={items}
            containerStyle={{ width: gridWidth }}
            containerPadding={[0, 0]}
            breakpoints={breakpoints}
            cols={gridColumns}
            rowHeights={rowHeights}
            margin={[gap, gap]}
            compactType={null}
            smartCompact={false}
            isDraggable={false}
            isResizable={false}
            onWidthChange={updateOrder}
          >
            {({ id }) => (
              <div style={{ height: '100%' }}>{renderWidget(id)}</div>
            )}
          </GridDND>
        </GridScroll>
      </Frame>
    </div>
  );
}
`,S="млн ₽",es=["янв","фев","мар","апр","май","июн","июл","авг","сен","окт","ноя"],pe=e=>e.map((r,i)=>({label:es[i]??"",value:r})),ss=["I кв.","II кв.","III кв."],M=e=>e.map((r,i)=>({label:ss[i]??"",value:r})),V={title:"Численность",subtitle:"Ноябрь 2026",value:12115,unit:"чел.",compare:{base:12430,label:"к плану"},better:"up",series:pe([11980,12010,12040,12065,12080,12095,12070,12090,12105,12110,12115]),accent:"orchid"},q={title:"Расходы на ИТ",subtitle:"Ноябрь 2026",value:12,unit:S,compare:{base:13,label:"к октябрю"},better:"down",series:pe([14,13,15,14,15,14,13,14,14,13,12]),accent:"green"},he=57,_=Ie("progress").original,j={title:"Исполнение бюджета",subtitle:"Январь–ноябрь 2026",value:675,unit:S,plan:744,expected:_.expected,accent:"blue"},rs={"kpi-people":{current:V,alternate:{...V,subtitle:"III квартал 2026",value:12105,compare:{...V.compare,base:12400},series:M([12040,12095,12105])}},"kpi-it":{current:q,alternate:{...q,subtitle:"III квартал 2026",value:41,compare:{base:43,label:"ко II кварталу"},series:M([42,43,41])}},"kpi-budget":{current:j,alternate:{...j,subtitle:"Ноябрь 2026",value:he,plan:j.plan/12,expected:25/30}}},is=[{title:"Бюджет на год",subtitle:"План 2026",value:744,unit:S,accent:"malachite"},{title:"Расходы, ноябрь",value:he,unit:S,compare:{base:60,label:"к октябрю"},better:"down",accent:"malachite"}],os=[{..._,subtitle:"Заявка, план 2026",periodLabel:void 0},{title:"Закрыто вакансий",subtitle:"Январь–ноябрь 2026",value:452,plan:520,expected:_.expected,accent:"electric-blue"}],m={label:"Подробнее",onClick:de},as=[{value:"2026",label:"2026"},{value:"2025",label:"2025"}];function be(){const[e,r]=a.useState("2026");return{current:e==="2026",headerSelect:{label:"Год отчёта",value:e,options:as,onChange:r}}}function Y({cards:e}){return s.jsxDEV("div",{style:{display:"flex",flexDirection:"column",gap:10},children:e.map(r=>a.createElement(D,{...r,key:r.title,size:"xs",action:m}))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:75,columnNumber:5},this)}function ts({id:e}){const[r,i]=a.useState("current"),o=rs[e],t=r==="current"?o.current:o.alternate,u=e==="kpi-budget";return s.jsxDEV(D,{...t,size:"s",action:m,headerSelect:{label:`Период для показателя «${t.title}»`,value:r,options:[{value:"current",label:u?"Год":"Месяц"},{value:"alternate",label:u?"Месяц":"Квартал"}],onChange:i}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:89,columnNumber:5},this)}const x=Ve.sales,ns=x.map(({label:e,value:r})=>({label:e,value:r}));function J({size:e}){const[r,i]=a.useState(x[0].value),o=x.find(({value:t})=>t===r)??x[0];return s.jsxDEV(ce,{data:o.data,periodLabel:o.label,size:e,headerSelect:{label:"Год продаж",value:o.value,options:ns,onChange:i},action:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:114,columnNumber:5},this)}function G({size:e}){const{current:r,headerSelect:i}=be(),o=r?Se.ok:Fe.ok;return e==="s"?s.jsxDEV(H,{variant:"gap",data:o.gap,size:e,headerSelect:i,action:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:133,columnNumber:5},this):s.jsxDEV(H,{variant:"pace",data:o.pace,size:e,wholeDeviation:!0,headerSelect:i,action:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:141,columnNumber:5},this)}const{balances:O}=ze,$=O.points.slice(0,16),us={...O,points:$};var X;const cs=[{value:"full",label:Re.balances},{value:"half",label:`По ${(X=$[$.length-1])==null?void 0:X.label}`}];function ls(){const[e,r]=a.useState("full");return s.jsxDEV(z,{variant:"pair",data:e==="full"?O:us,size:"m",headerSelect:{label:"Период остатков",value:e,options:cs,onChange:r},action:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:163,columnNumber:5},this)}const ds={...le.original,year:2025,months:Pe.original.map((e,r)=>({month:r+1,value:e}))};function Q({variant:e}){const{current:r,headerSelect:i}=be();return e==="forecast"?s.jsxDEV(z,{variant:e,data:r?je.original:Ge.original,size:"s",headerSelect:i,action:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:190,columnNumber:5},this):s.jsxDEV(z,{variant:e,data:r?le.original:ds,size:"s",headerSelect:i,action:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:200,columnNumber:5},this)}function b({size:e,variant:r}){const{data:i,periodLabel:o,headerSelect:t}=Ee(We.expenses),u={size:e,headerSelect:t,periodLabel:o,action:m};return r==="treemap"?s.jsxDEV(we,{data:i,headerSelect:t,action:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:223,columnNumber:7},this):r==="shares"?s.jsxDEV(De,{...u,data:{...i,period:o}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:227,columnNumber:5},this):s.jsxDEV(ye,{...u,data:i,layout:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:229,columnNumber:5},this)}function F({id:e}){switch(e){case"kpi-pair":return s.jsxDEV(Y,{cards:is},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:236,columnNumber:14},this);case"kpi-dots":return s.jsxDEV(Y,{cards:os},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:238,columnNumber:14},this);case"kpi-people":case"kpi-it":case"kpi-budget":return s.jsxDEV(ts,{id:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:242,columnNumber:14},this);case"focus-s":return s.jsxDEV(J,{size:"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:244,columnNumber:14},this);case"focus-m":return s.jsxDEV(J,{size:"m"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:246,columnNumber:14},this);case"area-s":return s.jsxDEV(G,{size:"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:248,columnNumber:14},this);case"area-m":return s.jsxDEV(G,{size:"m"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:250,columnNumber:14},this);case"area-l":return s.jsxDEV(G,{size:"l"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:252,columnNumber:14},this);case"line-m":return s.jsxDEV(ls,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:254,columnNumber:14},this);case"line-s":return s.jsxDEV(Q,{variant:"forecast"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:256,columnNumber:14},this);case"line-s2":return s.jsxDEV(Q,{variant:"change"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:258,columnNumber:14},this);case"ring-s":return s.jsxDEV(b,{size:"s",variant:"caps"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:260,columnNumber:14},this);case"ring-m":return s.jsxDEV(b,{size:"m",variant:"caps"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:262,columnNumber:14},this);case"ring-m2":return s.jsxDEV(b,{size:"m",variant:"list"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:264,columnNumber:14},this);case"shares-s":return s.jsxDEV(b,{size:"s",variant:"shares"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:266,columnNumber:14},this);case"shares-m":return s.jsxDEV(b,{size:"m",variant:"shares"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:268,columnNumber:14},this);case"shares-m2":return s.jsxDEV(b,{size:"m",variant:"treemap"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx",lineNumber:270,columnNumber:14},this);default:{const r=e;throw new Error(`Неизвестный виджет «${r}»`)}}}try{F.displayName="FocusWidget",F.__docgenInfo={description:"",displayName:"FocusWidget",props:{id:{defaultValue:null,description:"",name:"id",required:!0,type:{name:"enum",value:[{value:'"kpi-people"'},{value:'"kpi-it"'},{value:'"kpi-budget"'},{value:'"kpi-pair"'},{value:'"kpi-dots"'},{value:'"focus-m"'},{value:'"line-m"'},{value:'"area-m"'},{value:'"ring-m"'},{value:'"shares-m"'},{value:'"focus-s"'},{value:'"line-s"'},{value:'"area-s"'},{value:'"ring-s"'},{value:'"shares-s"'},{value:'"area-l"'},{value:'"shares-m2"'},{value:'"ring-m2"'},{value:'"line-s2"'}]}}}}}catch{}const y=250,E=10,ms={lg:4,md:3,sm:2},R=e=>e*(y+E)-E,f={2:R(2),3:R(3),4:R(4)},ps={lg:f[4]-1,md:f[3]-1,sm:0},hs={lg:y,md:y,sm:y};function U(e){return e>=f[4]?4:e>=f[3]?3:2}const fe={2:[["kpi-pair","kpi-people"],["kpi-it","kpi-budget"],["kpi-dots","focus-s"],["focus-m"],["line-m"],["area-m"],["ring-m"],["shares-m"],["line-s","area-s"],["ring-s","shares-s"],["area-l"],["shares-m2"],["ring-m2"],["line-s2"]],3:[["kpi-pair","kpi-people","kpi-it"],["kpi-budget","kpi-dots","focus-s"],["focus-m","line-s"],["line-m","area-s"],["area-m","ring-s"],["ring-m","shares-s"],["shares-m","line-s2"],["area-l"],["shares-m2"],["ring-m2"]],4:[["kpi-pair","kpi-people","kpi-it","kpi-budget"],["kpi-dots","focus-m","focus-s"],["line-m","area-m"],["ring-m","shares-m"],["line-s","area-s","ring-s","shares-s"],["area-l","shares-m2"],["ring-m2"],["line-s2"]]},bs={"focus-m":"m","line-m":"m","area-m":"m","ring-m":"m","shares-m":"m","area-l":"l","shares-m2":"m","ring-m2":"m"},fs=fe[4].flat().map(e=>({id:e,type:bs[e]??"s"})),gs=l.section`
  min-width: 0;
  min-height: 100vh;
  padding: 24px clamp(12px, 3vw, 40px);
  color: ${ge};
  background: color-mix(in srgb, ${ke} 76%, ${Ne});
`,ks=l.div`
  max-width: 100%;
  margin-inline: auto;
`,Ns=l.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 16px;
  min-height: 40px;
  margin-bottom: 12px;

  h2 {
    margin: 0;
    line-height: 26px;
  }
`,vs=l.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-inline-start: auto;
`,Cs=l(Ae)`
  && {
    border-radius: 999px;
    padding-inline: 16px;
  }
`,xs=l($e)`
  && {
    border-radius: 50%;
  }
`,ys=l.span`
  width: 1px;
  height: 24px;
  background: ${ve};
`,Ds=l.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  &:focus-visible {
    outline: 2px solid ${Ce};
    outline-offset: -2px;
  }

  .${T.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }

  [data-focus-widget] {
    height: 100%;
  }
`;function ws(){const e=a.useRef(null),r=a.useRef(null),i=a.useRef(4),[o,t]=a.useState(4),[u,c]=a.useState(!1);a.useLayoutEffect(()=>{const n=e.current;if(!n)return;const p=()=>{const{clientWidth:L}=n;t(U(L)),c(L<f[2])};p();const B=xe(p);return B.observe(n),()=>B.disconnect()},[]);const h=a.useCallback(n=>{const p=U(n);i.current===p||!r.current||(i.current=p,r.current.api.setOrder(fe[p].flat()))},[]),d=f[o];return s.jsxDEV(gs,{"aria-label":"В фокусе",children:s.jsxDEV("div",{ref:e,children:s.jsxDEV(ks,{style:{width:d},children:[s.jsxDEV(Ns,{children:[s.jsxDEV(_e,{as:"h2",bold:!0,children:"В фокусе"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:224,columnNumber:13},this),s.jsxDEV(vs,{children:[s.jsxDEV(xs,{size:"xs",view:"secondary",type:"button","aria-label":"Настроить",onClick:()=>window.alert("Нажата кнопка «Настроить»"),children:s.jsxDEV(Te,{size:"xs","aria-hidden":!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:235,columnNumber:17},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:228,columnNumber:15},this),s.jsxDEV(ys,{"aria-hidden":!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:237,columnNumber:15},this),s.jsxDEV(Cs,{size:"xs",view:"secondary",type:"button",onClick:()=>window.alert("Нажата кнопка «Добавить виджет»"),children:"Добавить виджет"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:238,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:227,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:223,columnNumber:11},this),s.jsxDEV(Ds,{"aria-label":u?"Сетка виджетов":void 0,role:u?"region":void 0,tabIndex:u?0:void 0,children:s.jsxDEV(A,{ref:r,containerStyle:{width:d},containerPadding:[0,0],items:fs,breakpoints:ps,cols:ms,rowHeights:hs,margin:[E,E],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,onWidthChange:h,children:({id:n})=>s.jsxDEV("div",{"data-focus-widget":n,children:s.jsxDEV(F,{id:n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:270,columnNumber:19},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:269,columnNumber:17},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:253,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:248,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:222,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:221,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:220,columnNumber:5},this)}const Ss={title:"Графики/Аналитические шаблоны/Компоновка",tags:["!autodocs"],parameters:{layout:"fullscreen"}},g={name:"В фокусе",render:()=>s.jsxDEV(ws,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:291,columnNumber:17},void 0)},Fs={l1:"area-l",s1:"kpi-pair",s2:"focus-s",s3:"line-s",s4:"shares-s",m1:"ring-m",m2:"line-m"},k={name:"Главный график в сетке",...ue({code:Ze.replace("'@ui-kit/components/GridDND'","'@daisforge/ui'"),type:"code",previewSource:"hidden"}),render:()=>s.jsxDEV(I,{renderWidget:e=>{const r=Fs[e];return r&&s.jsxDEV(F,{id:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:318,columnNumber:26},void 0)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:315,columnNumber:5},void 0)},N={name:"Три колонки",...ue({code:Ke.replace(/from '@ui-kit\/components\/[^']+'/g,"from '@daisforge/ui'"),type:"code",previewSource:"hidden"}),render:()=>s.jsxDEV(P,{onDetails:de},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ChartCards/FocusScreen.stories.tsx",lineNumber:334,columnNumber:17},void 0)};var Z,ee,se;g.parameters={...g.parameters,docs:{...(Z=g.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'В фокусе',
  render: () => <FocusScreen />
}`,...(se=(ee=g.parameters)==null?void 0:ee.docs)==null?void 0:se.source}}};var re,ie,oe;k.parameters={...k.parameters,docs:{...(re=k.parameters)==null?void 0:re.docs,source:{originalSource:`{
  name: 'Главный график в сетке',
  ...storySourceDoc({
    code: dashboardGridSource.replace("'@ui-kit/components/GridDND'", "'@daisforge/ui'"),
    type: 'code',
    previewSource: 'hidden'
  }),
  render: () => <DashboardGrid renderWidget={id => {
    const widget = mainChartWidgets[id];
    return widget && <FocusWidget id={widget} />;
  }} />
}`,...(oe=(ie=k.parameters)==null?void 0:ie.docs)==null?void 0:oe.source}}};var ae,te,ne;N.parameters={...N.parameters,docs:{...(ae=N.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'Три колонки',
  ...storySourceDoc({
    code: analyticsGridCode.replace(/from '@ui-kit\\/components\\/[^']+'/g, "from '@daisforge/ui'"),
    type: 'code',
    previewSource: 'hidden'
  }),
  render: () => <AnalyticsGrid onDetails={showTemplateAction} />
}`,...(ne=(te=N.parameters)==null?void 0:te.docs)==null?void 0:ne.source}}};const Es=["Focus","MainChartLayout","ThreeColumns"],Qs=Object.freeze(Object.defineProperty({__proto__:null,Focus:g,MainChartLayout:k,ThreeColumns:N,__namedExportsOrder:Es,default:Ss},Symbol.toStringTag,{value:"Module"}));export{Qs as F,k as M,N as T};
