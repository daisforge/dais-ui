import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{a,o}from"./styled-components-CA__n7K-.js";import{C as s,w as ee}from"./@sddsjs/sdds_finai-fVx-tUR3.js";import{Aa as te,Br as ne,Kr as re,Vr as ie,ka as ae,ui as oe}from"./@salutejs/sdds-finai-CG5qVxYs.js";import{jd as se}from"./@salutejs/plasma-icons-JE_7-9JT.js";import{n as ce}from"./icons-DwHiaRoV.js";import"./color-C4YDvKZV.js";import{p as le,xt as ue}from"./utils-At5qMWQe.js";import{n as de,t as fe}from"./storySourceDoc-CZAtbknf.js";import{n as pe,t as me}from"./showTemplateAction-DHzp_p7u.js";import{i as he,r as ge}from"./AreaPlanCard-R_YV3UQq.js";import{i as _e,n as ve,t as ye}from"./data-DtfdTbZl.js";import{a as c,n as l,o as u,t as d}from"./GridDND-BhDw30Mi.js";import{n as be,t as f}from"./KpiCard-Bu-cffFf.js";import{n as xe,t as Se}from"./PeriodPlanCard-BjsEgLjD.js";import{n as Ce,t as we}from"./DonutCard-g5uYnHpp.js";import{n as Te,t as Ee}from"./ShareBarsCard-BX-2MIIu.js";import{n as De,t as Oe}from"./TreemapCard-D86hPyPh.js";import{i as ke,r as p}from"./TrendCard-BKcSUxpa.js";import{a as Ae,i as je,n as Me}from"./compositionData-D3xfwFtL.js";import{n as Ne,t as Pe}from"./data-B0HfmpDX.js";import{a as Fe,i as Ie,l as Le,o as Re,r as ze,t as Be,u as Ve}from"./demo-data-CQqJ9jTK.js";import{n as He,t as Ue}from"./demo-data-DfrPZ-OO.js";function m({onDetails:e}){let[t,n]=(0,We.useState)(`current`),r=t===`previous`?`previous`:`current`,i=Ze.map(e=>({id:e.id,label:e.label,actual:e[r]})),a=i.reduce((e,t)=>e+t.actual,0);return(0,h.jsx)(Ge,{children:(0,h.jsx)(d,{items:Ye,containerStyle:{minWidth:qe,maxWidth:Je,marginInline:`auto`},breakpoints:{lg:769,xxs:0},cols:{lg:3,xxs:2},rowHeights:{lg:_,xxs:_},margin:[g,g],containerPadding:[0,0],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,children:({id:r})=>r===`summary`?(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateRows:`repeat(2, minmax(0, 1fr))`,gap:Ke,height:`100%`},children:[(0,h.jsx)(f,{size:`xs`,stretch:!0,title:`Итого за период`,value:a,unit:`шт.`}),(0,h.jsx)(f,{size:`xs`,stretch:!0,title:`Среднее за день`,value:a/i.length,unit:`шт.`})]}):(0,h.jsx)(Se,{size:`m`,stretch:!0,data:{title:`Показатель по дням`,unit:`шт.`,targetPerPeriod:50,currentPeriodId:`wed`,periods:i},headerSelect:{label:`Период`,value:t,options:Xe,onChange:n},action:{label:`Подробнее`,onClick:e}})})})}var We,h,Ge,g,Ke,qe,Je,_,Ye,Xe,Ze;function Qe(){return(Qe=e((()=>{be(),xe(),l(),u(),We=r(),a(),h=i(),Ge=o.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  .${c.gridItem} {
    background: transparent;
    box-shadow: none;
    overflow: visible;
  }
`,g=10,Ke=10,qe=510,Je=920,_=280,Ye=[{id:`summary`,type:`s`},{id:`periods`,type:`m`}],Xe=[{value:`current`,label:`Эта неделя`},{value:`previous`,label:`Прошлая неделя`}],Ze=[{id:`mon`,label:`Пн`,current:46,previous:38},{id:`tue`,label:`Вт`,current:58,previous:51},{id:`wed`,label:`Ср`,current:52,previous:47}];try{m.displayName=`AnalyticsGrid`,m.__docgenInfo={description:``,displayName:`AnalyticsGrid`,filePath:`packages/storybook/src/stories/ChartCards/focus/AnalyticsGrid.tsx`,methods:[],props:{onDetails:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/ChartCards/focus/AnalyticsGrid.tsx`,name:`TypeLiteral`}],description:``,name:`onDetails`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}var $e;function et(){return(et=e((()=>{$e=`import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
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

const slotGap = 10;
const pairGap = 10;
const minColumnWidth = 250;
const minGridWidth = 2 * minColumnWidth + slotGap;
const threeColumnWidth = 3 * minColumnWidth + 2 * slotGap;
const maxGridWidth = 3 * 300 + 2 * slotGap;
const rowHeight = 280;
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
        containerStyle={{
          minWidth: minGridWidth,
          maxWidth: maxGridWidth,
          marginInline: 'auto',
        }}
        breakpoints={{ lg: threeColumnWidth - 1, xxs: 0 }}
        cols={{ lg: 3, xxs: 2 }}
        rowHeights={{ lg: rowHeight, xxs: rowHeight }}
        margin={[slotGap, slotGap]}
        containerPadding={[0, 0]}
        compactType={null}
        smartCompact={false}
        isDraggable={false}
        isResizable={false}
      >
        {({ id }) =>
          id === 'summary' ? (
            <div
              style={{
                display: 'grid',
                gridTemplateRows: 'repeat(2, minmax(0, 1fr))',
                gap: pairGap,
                height: '100%',
              }}
            >
              <KpiCard
                size="xs"
                stretch
                title="Итого за период"
                value={total}
                unit="шт."
              />
              <KpiCard
                size="xs"
                stretch
                title="Среднее за день"
                value={total / periods.length}
                unit="шт."
              />
            </div>
          ) : (
            <PeriodPlanCard
              size="m"
              stretch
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
`;try{AnalyticsGrid.displayName=`AnalyticsGrid`,AnalyticsGrid.__docgenInfo={description:``,displayName:`AnalyticsGrid`,filePath:`packages/storybook/src/stories/ChartCards/focus/AnalyticsGrid.tsx`,methods:[],props:{onDetails:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/ChartCards/focus/AnalyticsGrid.tsx`,name:`TypeLiteral`}],description:``,name:`onDetails`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}function tt(e){return e>T.lg?E.lg:e>T.md?E.md:e>T.sm?E.sm:e>T.xs?E.xs:E.xxs}function v({renderWidget:e}){let t=(0,y.useRef)(null),n=(0,y.useRef)(6),r=(0,y.useCallback)(e=>{let r=tt(e);n.current!==r&&t.current&&(n.current=r,t.current.api.setOrder(O[r]))},[]);return(0,b.jsx)(at,{children:(0,b.jsx)(d,{ref:t,items:it,containerStyle:{minWidth:C(2),maxWidth:w,marginInline:`auto`},containerPadding:[0,0],breakpoints:T,cols:E,rowHeights:D,margin:[x,x],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,onWidthChange:r,children:({id:t})=>(0,b.jsx)(`div`,{style:{height:`100%`},children:e(t)})})})}var y,b,x,S,C,w,T,E,D,nt,O,rt,it,at;function ot(){return(ot=e((()=>{l(),u(),y=t(r(),1),a(),b=i(),x=10,S=280,C=e=>e*260-x,w=1850,T={lg:C(6)-1,md:C(5)-1,sm:C(4)-1,xs:C(3)-1,xxs:0},E={lg:6,md:5,sm:4,xs:3,xxs:2},D={lg:S,md:S,sm:S,xs:S,xxs:S},nt={breakpoints:T,cols:E,gap:x,getColumnCount:tt,maxGridWidth:w,minWidthFor:C,rowHeights:D},O={6:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`],5:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`],4:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`],3:[`l1`,`s1`,`s2`,`s3`,`m1`,`s4`,`m2`],2:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`]},rt={l1:`l`,m1:`m`,m2:`m`},it=O[6].map(e=>({id:e,type:rt[e]??`s`})),at=o.div`
  overflow-x: auto;

  .${c.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }
`;try{v.displayName=`DashboardGrid`,v.__docgenInfo={description:`Сетка тянется по ширине области: колонки шире 250 px, ряд 280 px.
Карточки в renderWidget передают stretch, чтобы они заполняли ячейку.`,displayName:`DashboardGrid`,filePath:`packages/storybook/src/stories/ChartCards/focus/DashboardGrid.tsx`,methods:[],props:{renderWidget:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/ChartCards/focus/DashboardGrid.tsx`,name:`TypeLiteral`}],description:``,name:`renderWidget`,required:!0,tags:{},type:{name:`(id: string) => ReactNode`}}},tags:{}}}catch{}})))()}var k;function st(){return(st=e((()=>{k=`import {
  GridDND,
  GridDNDClassNames,
  type GridDNDItems,
  type GridDNDRef,
} from '@ui-kit/components/GridDND';
import React, { useCallback, useRef } from 'react';
import styled from 'styled-components';

const minColumn = 250;
const gap = 10;
const rowHeight = 280;
type Columns = 2 | 3 | 4 | 5 | 6;
// Ширина, с которой помещается столько колонок по 250 px: 510, 770, 1030, 1290, 1550
const minWidthFor = (columns: Columns) => columns * (minColumn + gap) - gap;
// Шесть колонок по 300 px: на экране 1920 сетка 1850 px и поля по 35 px. Шире сетка стоит по центру
const maxGridWidth = 6 * 300 + 5 * gap;
// Сетка включает брейкпоинт, когда её ширина строго больше порога
const breakpoints = {
  lg: minWidthFor(6) - 1,
  md: minWidthFor(5) - 1,
  sm: minWidthFor(4) - 1,
  xs: minWidthFor(3) - 1,
  xxs: 0,
};
const cols = { lg: 6, md: 5, sm: 4, xs: 3, xxs: 2 } as const;
const rowHeights = {
  lg: rowHeight,
  md: rowHeight,
  sm: rowHeight,
  xs: rowHeight,
  xxs: rowHeight,
};

function getColumnCount(width: number): Columns {
  if (width > breakpoints.lg) return cols.lg;
  if (width > breakpoints.md) return cols.md;
  if (width > breakpoints.sm) return cols.sm;
  if (width > breakpoints.xs) return cols.xs;
  return cols.xxs;
}

export const dashboardGridConfig = {
  breakpoints,
  cols,
  gap,
  getColumnCount,
  maxGridWidth,
  minWidthFor,
  rowHeights,
};

// Порядки раскладки «Главный график». id виджетов задаёт экран
const orders: Record<Columns, string[]> = {
  6: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
  5: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
  4: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
  3: ['l1', 's1', 's2', 's3', 'm1', 's4', 'm2'],
  2: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
};
const sizes: Partial<Record<string, GridDNDItems['type']>> = {
  l1: 'l',
  m1: 'm',
  m2: 'm',
}; // остальные s
// Начальный порядок для 6 колонок
const items: GridDNDItems[] = orders[6].map((id) => ({
  id,
  type: sizes[id] ?? 's',
}));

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

/**
 * Сетка тянется по ширине области: колонки шире 250 px, ряд 280 px.
 * Карточки в renderWidget передают stretch, чтобы они заполняли ячейку.
 */
export function DashboardGrid({
  renderWidget,
}: {
  renderWidget: (id: string) => React.ReactNode;
}) {
  const gridRef = useRef<GridDNDRef>(null);
  const activeColumns = useRef<Columns>(6);

  // Сетка сообщает новую ширину, экран передаёт порядок для нового числа колонок
  const updateOrder = useCallback((width: number) => {
    const next = getColumnCount(width);
    if (activeColumns.current === next || !gridRef.current) return;
    activeColumns.current = next;
    gridRef.current.api.setOrder(orders[next]);
  }, []);

  return (
    <GridScroll>
      <GridDND
        ref={gridRef}
        items={items}
        containerStyle={{
          minWidth: minWidthFor(2),
          maxWidth: maxGridWidth,
          marginInline: 'auto',
        }}
        containerPadding={[0, 0]}
        breakpoints={breakpoints}
        cols={cols}
        rowHeights={rowHeights}
        margin={[gap, gap]}
        compactType={null}
        smartCompact={false}
        isDraggable={false}
        isResizable={false}
        onWidthChange={updateOrder}
      >
        {({ id }) => <div style={{ height: '100%' }}>{renderWidget(id)}</div>}
      </GridDND>
    </GridScroll>
  );
}
`;try{DashboardGrid.displayName=`DashboardGrid`,DashboardGrid.__docgenInfo={description:`Сетка тянется по ширине области: колонки шире 250 px, ряд 280 px.
Карточки в renderWidget передают stretch, чтобы они заполняли ячейку.`,displayName:`DashboardGrid`,filePath:`packages/storybook/src/stories/ChartCards/focus/DashboardGrid.tsx`,methods:[],props:{renderWidget:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/ChartCards/focus/DashboardGrid.tsx`,name:`TypeLiteral`}],description:``,name:`renderWidget`,required:!0,tags:{},type:{name:`(id: string) => ReactNode`}}},tags:{}}}catch{}})))()}var A,ct,j,lt,M,N,P,F,ut,I,dt,ft,pt;function mt(){return(mt=e((()=>{He(),A=`млн ₽`,ct=[`янв`,`фев`,`мар`,`апр`,`май`,`июн`,`июл`,`авг`,`сен`,`окт`,`ноя`],j=e=>e.map((e,t)=>({label:ct[t]??``,value:e})),lt=[`I кв.`,`II кв.`,`III кв.`],M=e=>e.map((e,t)=>({label:lt[t]??``,value:e})),N={title:`Численность`,subtitle:`Ноябрь 2026`,value:12115,unit:`ПШЕ`,compare:{base:12430,label:`к плану`},better:`up`,series:j([11980,12010,12040,12065,12080,12095,12070,12090,12105,12110,12115]),accent:`orchid`},P={title:`Расходы на ИТ`,subtitle:`Ноябрь 2026`,value:12,unit:A,compare:{base:13,label:`к октябрю`},better:`down`,series:j([14,13,15,14,15,14,13,14,14,13,12])},F=57,ut=Ue(`progress`).original,I={title:`Исполнение бюджета`,subtitle:`Январь – ноябрь 2026`,value:675,unit:A,plan:744,accent:`blue`},dt={"kpi-people":{current:N,alternate:{...N,subtitle:`III квартал 2026`,value:12105,compare:{...N.compare,base:12400},series:M([12040,12095,12105])}},"kpi-it":{current:P,alternate:{...P,subtitle:`III квартал 2026`,value:41,compare:{base:43,label:`ко II кварталу`},series:M([42,43,41])}},"kpi-budget":{current:I,alternate:{...I,subtitle:`Ноябрь 2026`,value:F,plan:I.plan/12}}},ft=[{title:`Бюджет на год`,subtitle:`План 2026`,value:744,unit:A,accent:`malachite`},{title:`Расходы, ноябрь`,value:F,unit:A,compare:{base:60,label:`к октябрю`},better:`down`,accent:`malachite`}],pt=[{...ut,subtitle:`Заявка, план 2026`,periodLabel:void 0},{title:`Закрыто вакансий`,subtitle:`Январь – ноябрь 2026`,value:452,plan:520,accent:`electric-blue`}]})))()}function ht(){let[e,t]=(0,B.useState)(`2026`);return{current:e===`2026`,headerSelect:{label:`Год отчёта`,value:e,options:xt,onChange:t}}}function gt({cards:e}){return(0,V.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:10,height:`100%`},children:e.map(e=>(0,V.jsx)(f,{...e,size:`xs`,action:H,stretch:!0},e.title))})}function _t({id:e}){let[t,n]=(0,B.useState)(`current`),r=dt[e],i=t===`current`?r.current:r.alternate,a=e===`kpi-budget`;return(0,V.jsx)(f,{...i,size:`s`,action:H,stretch:!0,headerSelect:{label:`Период для показателя «${i.title}»`,value:t,options:[{value:`current`,label:a?`Год`:`Месяц`},{value:`alternate`,label:a?`Месяц`:`Квартал`}],onChange:n}})}function vt({size:e}){let[t,n]=(0,B.useState)(U[0].value),r=U.find(({value:e})=>e===t)??U[0];return(0,V.jsx)(Se,{data:r.data,better:`up`,periodLabel:r.label,size:e,stretch:!0,headerSelect:{label:`Год продаж`,value:r.value,options:St,onChange:n},action:H})}function L({size:e}){let{current:t,headerSelect:n}=ht(),r=t?ye.ok:ve.ok;return e===`s`?(0,V.jsx)(ge,{variant:`gap`,data:r.gap,size:e,stretch:!0,headerSelect:n,action:H}):(0,V.jsx)(ge,{variant:`pace`,data:r.pace,size:e,stretch:!0,wholeDeviation:!0,headerSelect:n,action:H})}function yt(){let[e,t]=(0,B.useState)(`full`);return(0,V.jsx)(p,{variant:`pair`,data:e===`full`?W:Ct,size:`m`,stretch:!0,headerSelect:{label:`Период остатков`,value:e,options:wt,onChange:t},action:H})}function bt({variant:e}){let{current:t,headerSelect:n}=ht();return e===`forecast`?(0,V.jsx)(p,{variant:e,data:t?ze.original:Re.original,size:`s`,stretch:!0,headerSelect:n,action:H}):(0,V.jsx)(p,{variant:e,data:t?Be.original:Tt,size:`s`,stretch:!0,headerSelect:n,action:H})}function R({size:e,variant:t}){let{data:n,periodLabel:r,headerSelect:i}=Ae(Me.expenses),a={size:e,headerSelect:i,periodLabel:r,action:H,stretch:!0};return t===`treemap`?(0,V.jsx)(Oe,{data:n,headerSelect:i,action:H,stretch:!0}):t===`shares`?(0,V.jsx)(Ee,{...a,data:{...n,period:r}}):(0,V.jsx)(we,{...a,data:n,layout:t})}function z({id:e}){switch(e){case`kpi-pair`:return(0,V.jsx)(gt,{cards:ft});case`kpi-dots`:return(0,V.jsx)(gt,{cards:pt});case`kpi-people`:case`kpi-it`:case`kpi-budget`:return(0,V.jsx)(_t,{id:e});case`focus-s`:return(0,V.jsx)(vt,{size:`s`});case`focus-m`:return(0,V.jsx)(vt,{size:`m`});case`area-s`:return(0,V.jsx)(L,{size:`s`});case`area-m`:return(0,V.jsx)(L,{size:`m`});case`area-l`:return(0,V.jsx)(L,{size:`l`});case`line-m`:return(0,V.jsx)(yt,{});case`line-s`:return(0,V.jsx)(bt,{variant:`forecast`});case`line-s2`:return(0,V.jsx)(bt,{variant:`change`});case`ring-s`:return(0,V.jsx)(R,{size:`s`,variant:`caps`});case`ring-m`:return(0,V.jsx)(R,{size:`m`,variant:`caps`});case`ring-m2`:return(0,V.jsx)(R,{size:`m`,variant:`list`});case`shares-s`:return(0,V.jsx)(R,{size:`s`,variant:`shares`});case`shares-m`:return(0,V.jsx)(R,{size:`m`,variant:`shares`});case`shares-m2`:return(0,V.jsx)(R,{size:`m`,variant:`treemap`});default:throw Error(`Неизвестный виджет «${e}»`)}}var B,V,H,xt,U,St,W,G,Ct,wt,Tt;function Et(){return(Et=e((()=>{he(),Ce(),be(),xe(),Te(),De(),ke(),B=r(),_e(),je(),Pe(),Ie(),me(),mt(),V=i(),H={label:`Подробнее`,onClick:pe},xt=[{value:`2026`,label:`2026`},{value:`2025`,label:`2025`}],U=Ne.sales,St=U.map(({label:e,value:t})=>({label:e,value:t})),{balances:W}=Ve,G=W.points.slice(0,16),Ct={...W,points:G},wt=[{value:`full`,label:Le.balances},{value:`half`,label:`По ${G[G.length-1]?.label}`}],Tt={...Be.original,year:2025,months:Fe.original.map((e,t)=>({month:t+1,value:e}))};try{z.displayName=`FocusWidget`,z.__docgenInfo={description:``,displayName:`FocusWidget`,filePath:`packages/storybook/src/stories/ChartCards/focus/FocusWidget.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/ChartCards/focus/FocusWidget.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!0,tags:{},type:{name:`FocusWidgetId`}}},tags:{}}}catch{}})))()}var Dt=n({Focus:()=>Z,MainChartLayout:()=>Q,ThreeColumns:()=>$,__namedExportsOrder:()=>Kt,default:()=>Wt});function Ot(){let e=(0,K.useRef)(null),t=(0,K.useRef)(null),n=(0,K.useRef)(6),[r,i]=(0,K.useState)(!1);(0,K.useLayoutEffect)(()=>{let t=e.current;if(!t)return;let n=()=>{i(t.clientWidth<Y(2))};n();let r=ue(n);return r.observe(t),()=>r.disconnect()},[]);let a=(0,K.useCallback)(e=>{let r=jt(e);n.current!==r&&t.current&&(n.current=r,t.current.api.setOrder(X[r].flat()))},[]);return(0,q.jsx)(It,{"aria-label":`В фокусе`,children:(0,q.jsx)(`div`,{ref:e,children:(0,q.jsxs)(Lt,{children:[(0,q.jsxs)(Rt,{children:[(0,q.jsx)(re,{as:`h2`,bold:!0,children:`В фокусе`}),(0,q.jsxs)(zt,{children:[(0,q.jsx)(Vt,{size:`xs`,view:`secondary`,type:`button`,"aria-label":`Настроить`,onClick:()=>window.alert(`Нажата кнопка «Настроить»`),children:(0,q.jsx)(se,{size:`xs`,"aria-hidden":!0})}),(0,q.jsx)(Ht,{"aria-hidden":!0}),(0,q.jsx)(Bt,{size:`xs`,view:`secondary`,type:`button`,onClick:()=>window.alert(`Нажата кнопка «Добавить виджет»`),children:`Добавить виджет`})]})]}),(0,q.jsx)(Ut,{"aria-label":r?`Сетка виджетов`:void 0,role:r?`region`:void 0,tabIndex:r?0:void 0,children:(0,q.jsx)(d,{ref:t,containerStyle:{minWidth:Y(2)},containerPadding:[0,0],items:Ft,breakpoints:kt,cols:At,rowHeights:Nt,margin:[J,J],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,onWidthChange:a,children:({id:e})=>(0,q.jsx)(`div`,{"data-focus-widget":e,children:(0,q.jsx)(z,{id:e})})})})]})})})}var K,q,kt,At,J,jt,Mt,Y,Nt,X,Pt,Ft,It,Lt,Rt,zt,Bt,Vt,Ht,Ut,Wt,Z,Gt,Q,$,Kt;function qt(){return(qt=e((()=>{fe(),te(),l(),u(),ie(),oe(),ce(),ee(),le(),K=t(r(),1),a(),Qe(),et(),ot(),st(),Et(),me(),q=i(),{breakpoints:kt,cols:At,gap:J,getColumnCount:jt,maxGridWidth:Mt,minWidthFor:Y,rowHeights:Nt}=nt,X={2:[[`kpi-pair`,`kpi-people`],[`kpi-it`,`kpi-budget`],[`kpi-dots`,`focus-s`],[`focus-m`],[`line-m`],[`area-m`],[`ring-m`],[`shares-m`],[`line-s`,`area-s`],[`ring-s`,`shares-s`],[`area-l`],[`shares-m2`],[`ring-m2`],[`line-s2`]],3:[[`kpi-pair`,`kpi-people`,`kpi-it`],[`kpi-budget`,`kpi-dots`,`focus-s`],[`focus-m`,`line-s`],[`line-m`,`area-s`],[`area-m`,`ring-s`],[`ring-m`,`shares-s`],[`shares-m`,`line-s2`],[`area-l`],[`shares-m2`],[`ring-m2`]],4:[[`kpi-pair`,`kpi-people`,`kpi-it`,`kpi-budget`],[`kpi-dots`,`focus-m`,`focus-s`],[`line-m`,`area-m`],[`ring-m`,`shares-m`],[`line-s`,`area-s`,`ring-s`,`shares-s`],[`area-l`,`shares-m2`],[`ring-m2`],[`line-s2`]],5:[[`kpi-pair`,`kpi-people`,`kpi-it`,`kpi-budget`,`kpi-dots`],[`focus-m`,`focus-s`,`line-m`],[`area-m`,`line-s`,`ring-m`],[`shares-m`,`area-s`,`ring-s`,`shares-s`],[`area-l`,`shares-m2`,`line-s2`],[`ring-m2`]],6:[[`kpi-pair`,`kpi-people`,`kpi-it`,`kpi-budget`,`kpi-dots`,`focus-s`],[`focus-m`,`line-m`,`area-m`],[`ring-m`,`shares-m`,`line-s`,`area-s`],[`area-l`,`ring-s`,`shares-s`,`shares-m2`],[`ring-m2`,`line-s2`]]},Pt={"focus-m":`m`,"line-m":`m`,"area-m":`m`,"ring-m":`m`,"shares-m":`m`,"area-l":`l`,"shares-m2":`m`,"ring-m2":`m`},Ft=X[6].flat().map(e=>({id:e,type:Pt[e]??`s`})),It=o.section`
  min-width: 0;
  min-height: 100vh;
  padding: 24px 35px;
  color: ${s.textPrimary};
  background: color-mix(in srgb, ${s.backgroundPrimary} 76%, ${s.surfaceSolidCard});
`,Lt=o.div`
  max-width: ${Mt}px;
  margin-inline: auto;
`,Rt=o.header`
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
`,zt=o.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-inline-start: auto;
`,Bt=o(ae)`
  && {
    border-radius: 999px;
    padding-inline: 16px;
  }
`,Vt=o(ne)`
  && {
    border-radius: 50%;
  }
`,Ht=o.span`
  width: 1px;
  height: 24px;
  background: ${s.outlineSolidPrimary};
`,Ut=o.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  &:focus-visible {
    outline: 2px solid ${s.outlineAccent};
    outline-offset: -2px;
  }

  .${c.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }

  [data-focus-widget] {
    height: 100%;
  }
`,Wt={title:`Графики/Сетка дашборда`,tags:[`!autodocs`],parameters:{layout:`fullscreen`}},Z={name:`В фокусе`,render:()=>(0,q.jsx)(Ot,{}),parameters:{screenshot:{reducedMotion:!0}}},Gt={l1:`area-l`,s1:`kpi-pair`,s2:`focus-s`,s3:`line-s`,s4:`shares-s`,m1:`ring-m`,m2:`line-m`},Q={name:`Главный график в сетке`,parameters:{docs:{source:de({code:k.replace(`'@ui-kit/components/GridDND'`,`'@daisforge/ui'`),type:`code`},`lastLevel`),canvas:{sourceState:`hidden`}},screenshot:{reducedMotion:!0}},render:()=>(0,q.jsx)(v,{renderWidget:e=>{let t=Gt[e];return t&&(0,q.jsx)(z,{id:t})}})},$={name:`Общий фильтр`,...de({code:$e.replace(/from '@ui-kit\/components\/[^']+'/g,`from '@daisforge/ui'`),type:`code`,previewSource:`hidden`}),render:()=>(0,q.jsx)(m,{onDetails:pe})},Kt=[`Focus`,`MainChartLayout`,`ThreeColumns`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'В фокусе',
  render: () => <FocusScreen />,
  parameters: {
    // У полного дашборда Recharts запускает несколько JS-анимаций одновременно,
    // захват их не завершает: снимаем в режиме уменьшенного движения.
    screenshot: {
      reducedMotion: true
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Главный график в сетке',
  parameters: {
    docs: {
      source: storySourceDoc({
        code: dashboardGridSource.replace("'@ui-kit/components/GridDND'", "'@daisforge/ui'"),
        type: 'code'
      }, 'lastLevel'),
      canvas: {
        sourceState: 'hidden'
      }
    },
    // Семь графиков Recharts анимируются одновременно. Программный рендерер
    // стенда не успевает отрисовывать кадры JS-анимации, и захват ждёт их
    // секундами, а на медленном раннере — дольше бюджета в 10 с.
    screenshot: {
      reducedMotion: true
    }
  },
  render: () => <DashboardGrid renderWidget={id => {
    const widget = mainChartWidgets[id];
    return widget && <FocusWidget id={widget} />;
  }} />
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Общий фильтр',
  ...storySourceDoc({
    code: analyticsGridCode.replace(/from '@ui-kit\\/components\\/[^']+'/g, "from '@daisforge/ui'"),
    type: 'code',
    previewSource: 'hidden'
  }),
  render: () => <AnalyticsGrid onDetails={showTemplateAction} />
}`,...$.parameters?.docs?.source}}}})))()}export{qt as i,Q as n,$ as r,Dt as t};