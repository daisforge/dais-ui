import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{a,o}from"./styled-components-CKLGds2-.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{_r as ee,dn as te,fn as ne,gr as re,kn as ie,un as ae}from"./@salutejs/sdds-finai-PdMQDohg.js";import{dd as oe}from"./@salutejs/plasma-icons-BMyQK8AE.js";import{n as se}from"./icons-kGvE2K6A.js";import"./color-C4YDvKZV.js";import{c as ce,gt as le}from"./utils-Dc_wR8zD.js";import{n as ue,t as de}from"./storySourceDoc-CZAtbknf.js";import{n as fe,t as pe}from"./showTemplateAction-DCPBnqTb.js";import{i as me,r as he}from"./AreaPlanCard-ADOBTICV.js";import{i as ge,n as _e,t as ve}from"./data-DtfdTbZl.js";import{a as l,n as u,o as d,t as f}from"./GridDND-ChVykRgk.js";import{n as ye,t as p}from"./KpiCard-CQj8ECKI.js";import{n as be,t as xe}from"./PeriodPlanCard-BCl_8coX.js";import{n as Se,t as Ce}from"./DonutCard-z2Q1c05C.js";import{n as we,t as Te}from"./ShareBarsCard-BMVDXh_M.js";import{n as Ee,t as De}from"./TreemapCard-BclVghOQ.js";import{i as Oe,r as m}from"./TrendCard-BvVz84bp.js";import{a as ke,i as Ae,n as je}from"./compositionData-Bk80iaSD.js";import{n as Me,t as Ne}from"./data-B0HfmpDX.js";import{a as Pe,i as Fe,l as Ie,o as Le,r as Re,t as h,u as ze}from"./demo-data-DvlFin5J.js";import{n as Be,t as Ve}from"./demo-data-qduJl0Va.js";function He({onDetails:e}){let[t,n]=(0,g.useState)(`current`),r=t===`previous`?`previous`:`current`,i=We.map(e=>({id:e.id,label:e.label,actual:e[r]})),a=i.reduce((e,t)=>e+t.actual,0);return(0,_.jsx)(v,{children:(0,_.jsx)(f,{items:y,containerStyle:{width:770},breakpoints:{lg:0},cols:{lg:3},rowHeights:{lg:250},margin:[10,10],containerPadding:[0,0],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,children:({id:r})=>r===`summary`?(0,_.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:10},children:[(0,_.jsx)(p,{size:`xs`,title:`Итого за период`,value:a,unit:`шт.`}),(0,_.jsx)(p,{size:`xs`,title:`Среднее за день`,value:a/i.length,unit:`шт.`})]}):(0,_.jsx)(xe,{size:`m`,data:{title:`Показатель по дням`,unit:`шт.`,targetPerPeriod:50,currentPeriodId:`wed`,periods:i},headerSelect:{label:`Период`,value:t,options:Ue,onChange:n},action:{label:`Подробнее`,onClick:e}})})})}var g,_,v,y,Ue,We;function Ge(){return(Ge=e((()=>{ye(),be(),u(),d(),g=r(),a(),_=i(),v=o.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  .${l.gridItem} {
    background: transparent;
    box-shadow: none;
    overflow: visible;
  }
`,y=[{id:`summary`,type:`s`},{id:`periods`,type:`m`}],Ue=[{value:`current`,label:`Эта неделя`},{value:`previous`,label:`Прошлая неделя`}],We=[{id:`mon`,label:`Пн`,current:46,previous:38},{id:`tue`,label:`Вт`,current:58,previous:51},{id:`wed`,label:`Ср`,current:52,previous:47}]})))()}var Ke;function qe(){return(qe=e((()=>{Ke=`import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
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
`})))()}function Je(e){return e>=T[4]?4:e>=T[3]?3:2}function Ye({renderWidget:e}){let t=(0,b.useRef)(null),n=(0,b.useRef)(null),r=(0,b.useRef)(4),[i,a]=(0,b.useState)(4);(0,b.useLayoutEffect)(()=>{let e=t.current;if(!e)return;let n=()=>a(Je(e.clientWidth));n();let r=new ResizeObserver(n);return r.observe(e),()=>r.disconnect()},[]);let o=(0,b.useCallback)(e=>{let t=Je(e);r.current!==t&&n.current&&(r.current=t,n.current.api.setOrder(E[t]))},[]),s=T[i];return(0,x.jsx)(`div`,{ref:t,children:(0,x.jsx)(tt,{style:{width:s},children:(0,x.jsx)(nt,{children:(0,x.jsx)(f,{ref:n,items:et,containerStyle:{width:s},containerPadding:[0,0],breakpoints:Ze,cols:Xe,rowHeights:Qe,margin:[C,C],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,onWidthChange:o,children:({id:t})=>(0,x.jsx)(`div`,{style:{height:`100%`},children:e(t)})})})})})}var b,x,S,C,Xe,w,T,Ze,Qe,E,$e,et,tt,nt;function rt(){return(rt=e((()=>{u(),d(),b=t(r(),1),a(),x=i(),S=250,C=10,Xe={lg:4,md:3,sm:2},w=e=>e*260-C,T={2:w(2),3:w(3),4:w(4)},Ze={lg:T[4]-1,md:T[3]-1,sm:0},Qe={lg:S,md:S,sm:S},E={4:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`],3:[`l1`,`s1`,`s2`,`s3`,`m1`,`s4`,`m2`],2:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`]},$e={l1:`l`,m1:`m`,m2:`m`},et=E[4].map(e=>({id:e,type:$e[e]??`s`})),tt=o.div`
  max-width: 100%;
  margin-inline: auto;
`,nt=o.div`
  overflow-x: auto;

  .${l.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }
`})))()}var it;function at(){return(at=e((()=>{it=`import {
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
`})))()}var D,ot,O,st,k,A,j,M,N,P,ct,lt,ut;function dt(){return(dt=e((()=>{Be(),D=`млн ₽`,ot=[`янв`,`фев`,`мар`,`апр`,`май`,`июн`,`июл`,`авг`,`сен`,`окт`,`ноя`],O=e=>e.map((e,t)=>({label:ot[t]??``,value:e})),st=[`I кв.`,`II кв.`,`III кв.`],k=e=>e.map((e,t)=>({label:st[t]??``,value:e})),A={title:`Численность`,subtitle:`Ноябрь 2026`,value:12115,unit:`чел.`,compare:{base:12430,label:`к плану`},better:`up`,series:O([11980,12010,12040,12065,12080,12095,12070,12090,12105,12110,12115]),accent:`orchid`},j={title:`Расходы на ИТ`,subtitle:`Ноябрь 2026`,value:12,unit:D,compare:{base:13,label:`к октябрю`},better:`down`,series:O([14,13,15,14,15,14,13,14,14,13,12])},M=57,N=Ve(`progress`).original,P={title:`Исполнение бюджета`,subtitle:`Январь–ноябрь 2026`,value:675,unit:D,plan:744,expected:N.expected,accent:`blue`},ct={"kpi-people":{current:A,alternate:{...A,subtitle:`III квартал 2026`,value:12105,compare:{...A.compare,base:12400},series:k([12040,12095,12105])}},"kpi-it":{current:j,alternate:{...j,subtitle:`III квартал 2026`,value:41,compare:{base:43,label:`ко II кварталу`},series:k([42,43,41])}},"kpi-budget":{current:P,alternate:{...P,subtitle:`Ноябрь 2026`,value:M,plan:P.plan/12,expected:25/30}}},lt=[{title:`Бюджет на год`,subtitle:`План 2026`,value:744,unit:D,accent:`malachite`},{title:`Расходы, ноябрь`,value:M,unit:D,compare:{base:60,label:`к октябрю`},better:`down`,accent:`malachite`}],ut=[{...N,subtitle:`Заявка, план 2026`,periodLabel:void 0},{title:`Закрыто вакансий`,subtitle:`Январь–ноябрь 2026`,value:452,plan:520,expected:N.expected,accent:`electric-blue`}]})))()}function ft(){let[e,t]=(0,L.useState)(`2026`);return{current:e===`2026`,headerSelect:{label:`Год отчёта`,value:e,options:yt,onChange:t}}}function pt({cards:e}){return(0,R.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:10},children:e.map(e=>(0,R.jsx)(p,{...e,size:`xs`,action:z},e.title))})}function mt({id:e}){let[t,n]=(0,L.useState)(`current`),r=ct[e],i=t===`current`?r.current:r.alternate,a=e===`kpi-budget`;return(0,R.jsx)(p,{...i,size:`s`,action:z,headerSelect:{label:`Период для показателя «${i.title}»`,value:t,options:[{value:`current`,label:a?`Год`:`Месяц`},{value:`alternate`,label:a?`Месяц`:`Квартал`}],onChange:n}})}function ht({size:e}){let[t,n]=(0,L.useState)(B[0].value),r=B.find(({value:e})=>e===t)??B[0];return(0,R.jsx)(xe,{data:r.data,better:`up`,periodLabel:r.label,size:e,headerSelect:{label:`Год продаж`,value:r.value,options:bt,onChange:n},action:z})}function F({size:e}){let{current:t,headerSelect:n}=ft(),r=t?ve.ok:_e.ok;return e===`s`?(0,R.jsx)(he,{variant:`gap`,data:r.gap,size:e,headerSelect:n,action:z}):(0,R.jsx)(he,{variant:`pace`,data:r.pace,size:e,wholeDeviation:!0,headerSelect:n,action:z})}function gt(){let[e,t]=(0,L.useState)(`full`);return(0,R.jsx)(m,{variant:`pair`,data:e===`full`?V:xt,size:`m`,headerSelect:{label:`Период остатков`,value:e,options:St,onChange:t},action:z})}function _t({variant:e}){let{current:t,headerSelect:n}=ft();return e===`forecast`?(0,R.jsx)(m,{variant:e,data:t?Re.original:Le.original,size:`s`,headerSelect:n,action:z}):(0,R.jsx)(m,{variant:e,data:t?h.original:Ct,size:`s`,headerSelect:n,action:z})}function I({size:e,variant:t}){let{data:n,periodLabel:r,headerSelect:i}=ke(je.expenses),a={size:e,headerSelect:i,periodLabel:r,action:z};return t===`treemap`?(0,R.jsx)(De,{data:n,headerSelect:i,action:z}):t===`shares`?(0,R.jsx)(Te,{...a,data:{...n,period:r}}):(0,R.jsx)(Ce,{...a,data:n,layout:t})}function vt({id:e}){switch(e){case`kpi-pair`:return(0,R.jsx)(pt,{cards:lt});case`kpi-dots`:return(0,R.jsx)(pt,{cards:ut});case`kpi-people`:case`kpi-it`:case`kpi-budget`:return(0,R.jsx)(mt,{id:e});case`focus-s`:return(0,R.jsx)(ht,{size:`s`});case`focus-m`:return(0,R.jsx)(ht,{size:`m`});case`area-s`:return(0,R.jsx)(F,{size:`s`});case`area-m`:return(0,R.jsx)(F,{size:`m`});case`area-l`:return(0,R.jsx)(F,{size:`l`});case`line-m`:return(0,R.jsx)(gt,{});case`line-s`:return(0,R.jsx)(_t,{variant:`forecast`});case`line-s2`:return(0,R.jsx)(_t,{variant:`change`});case`ring-s`:return(0,R.jsx)(I,{size:`s`,variant:`caps`});case`ring-m`:return(0,R.jsx)(I,{size:`m`,variant:`caps`});case`ring-m2`:return(0,R.jsx)(I,{size:`m`,variant:`list`});case`shares-s`:return(0,R.jsx)(I,{size:`s`,variant:`shares`});case`shares-m`:return(0,R.jsx)(I,{size:`m`,variant:`shares`});case`shares-m2`:return(0,R.jsx)(I,{size:`m`,variant:`treemap`});default:throw Error(`Неизвестный виджет «${e}»`)}}var L,R,z,yt,B,bt,V,H,xt,St,Ct;function wt(){return(wt=e((()=>{me(),Se(),ye(),be(),we(),Ee(),Oe(),L=r(),ge(),Ae(),Ne(),Fe(),pe(),dt(),R=i(),z={label:`Подробнее`,onClick:fe},yt=[{value:`2026`,label:`2026`},{value:`2025`,label:`2025`}],B=Me.sales,bt=B.map(({label:e,value:t})=>({label:e,value:t})),{balances:V}=ze,H=V.points.slice(0,16),xt={...V,points:H},St=[{value:`full`,label:Ie.balances},{value:`half`,label:`По ${H[H.length-1]?.label}`}],Ct={...h.original,year:2025,months:Pe.original.map((e,t)=>({month:t+1,value:e}))}})))()}var Tt=n({Focus:()=>Z,MainChartLayout:()=>Q,ThreeColumns:()=>$,__namedExportsOrder:()=>Ht,default:()=>Bt});function Et(e){return e>=J[4]?4:e>=J[3]?3:2}function Dt(){let e=(0,U.useRef)(null),t=(0,U.useRef)(null),n=(0,U.useRef)(4),[r,i]=(0,U.useState)(4),[a,o]=(0,U.useState)(!1);(0,U.useLayoutEffect)(()=>{let t=e.current;if(!t)return;let n=()=>{let{clientWidth:e}=t;i(Et(e)),o(e<J[2])};n();let r=le(n);return r.observe(t),()=>r.disconnect()},[]);let s=(0,U.useCallback)(e=>{let r=Et(e);n.current!==r&&t.current&&(n.current=r,t.current.api.setOrder(Y[r].flat()))},[]),c=J[r];return(0,W.jsx)(Nt,{"aria-label":`В фокусе`,children:(0,W.jsx)(`div`,{ref:e,children:(0,W.jsxs)(Pt,{style:{width:c},children:[(0,W.jsxs)(Ft,{children:[(0,W.jsx)(ne,{as:`h2`,bold:!0,children:`В фокусе`}),(0,W.jsxs)(It,{children:[(0,W.jsx)(Lt,{size:`xs`,view:`secondary`,type:`button`,"aria-label":`Настроить`,onClick:()=>window.alert(`Нажата кнопка «Настроить»`),children:(0,W.jsx)(oe,{size:`xs`,"aria-hidden":!0})}),(0,W.jsx)(Rt,{"aria-hidden":!0}),(0,W.jsx)(X,{size:`xs`,view:`secondary`,type:`button`,onClick:()=>window.alert(`Нажата кнопка «Добавить виджет»`),children:`Добавить виджет`})]})]}),(0,W.jsx)(zt,{"aria-label":a?`Сетка виджетов`:void 0,role:a?`region`:void 0,tabIndex:a?0:void 0,children:(0,W.jsx)(f,{ref:t,containerStyle:{width:c},containerPadding:[0,0],items:Mt,breakpoints:kt,cols:Ot,rowHeights:At,margin:[K,K],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,onWidthChange:s,children:({id:e})=>(0,W.jsx)(`div`,{"data-focus-widget":e,children:(0,W.jsx)(vt,{id:e})})})})]})})})}var U,W,G,K,Ot,q,J,kt,At,Y,jt,Mt,Nt,Pt,Ft,It,X,Lt,Rt,zt,Bt,Z,Vt,Q,$,Ht;function Ut(){return(Ut=e((()=>{de(),ee(),u(),d(),te(),ie(),se(),c(),ce(),U=t(r(),1),a(),Ge(),qe(),rt(),at(),wt(),pe(),W=i(),G=250,K=10,Ot={lg:4,md:3,sm:2},q=e=>e*260-K,J={2:q(2),3:q(3),4:q(4)},kt={lg:J[4]-1,md:J[3]-1,sm:0},At={lg:G,md:G,sm:G},Y={2:[[`kpi-pair`,`kpi-people`],[`kpi-it`,`kpi-budget`],[`kpi-dots`,`focus-s`],[`focus-m`],[`line-m`],[`area-m`],[`ring-m`],[`shares-m`],[`line-s`,`area-s`],[`ring-s`,`shares-s`],[`area-l`],[`shares-m2`],[`ring-m2`],[`line-s2`]],3:[[`kpi-pair`,`kpi-people`,`kpi-it`],[`kpi-budget`,`kpi-dots`,`focus-s`],[`focus-m`,`line-s`],[`line-m`,`area-s`],[`area-m`,`ring-s`],[`ring-m`,`shares-s`],[`shares-m`,`line-s2`],[`area-l`],[`shares-m2`],[`ring-m2`]],4:[[`kpi-pair`,`kpi-people`,`kpi-it`,`kpi-budget`],[`kpi-dots`,`focus-m`,`focus-s`],[`line-m`,`area-m`],[`ring-m`,`shares-m`],[`line-s`,`area-s`,`ring-s`,`shares-s`],[`area-l`,`shares-m2`],[`ring-m2`],[`line-s2`]]},jt={"focus-m":`m`,"line-m":`m`,"area-m":`m`,"ring-m":`m`,"shares-m":`m`,"area-l":`l`,"shares-m2":`m`,"ring-m2":`m`},Mt=Y[4].flat().map(e=>({id:e,type:jt[e]??`s`})),Nt=o.section`
  min-width: 0;
  min-height: 100vh;
  padding: 24px clamp(12px, 3vw, 40px);
  color: ${s.textPrimary};
  background: color-mix(in srgb, ${s.backgroundPrimary} 76%, ${s.surfaceSolidCard});
`,Pt=o.div`
  max-width: 100%;
  margin-inline: auto;
`,Ft=o.header`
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
`,It=o.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-inline-start: auto;
`,X=o(re)`
  && {
    border-radius: 999px;
    padding-inline: 16px;
  }
`,Lt=o(ae)`
  && {
    border-radius: 50%;
  }
`,Rt=o.span`
  width: 1px;
  height: 24px;
  background: ${s.outlineSolidPrimary};
`,zt=o.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  &:focus-visible {
    outline: 2px solid ${s.outlineAccent};
    outline-offset: -2px;
  }

  .${l.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }

  [data-focus-widget] {
    height: 100%;
  }
`,Bt={title:`Графики/Сетка дашборда`,tags:[`!autodocs`],parameters:{layout:`fullscreen`}},Z={name:`В фокусе`,render:()=>(0,W.jsx)(Dt,{}),parameters:{screenshot:{reducedMotion:!0}}},Vt={l1:`area-l`,s1:`kpi-pair`,s2:`focus-s`,s3:`line-s`,s4:`shares-s`,m1:`ring-m`,m2:`line-m`},Q={name:`Главный график в сетке`,...ue({code:it.replace(`'@ui-kit/components/GridDND'`,`'@daisforge/ui'`),type:`code`,previewSource:`hidden`}),render:()=>(0,W.jsx)(Ye,{renderWidget:e=>{let t=Vt[e];return t&&(0,W.jsx)(vt,{id:t})}})},$={name:`Три колонки`,...ue({code:Ke.replace(/from '@ui-kit\/components\/[^']+'/g,`from '@daisforge/ui'`),type:`code`,previewSource:`hidden`}),render:()=>(0,W.jsx)(He,{onDetails:fe})},Ht=[`Focus`,`MainChartLayout`,`ThreeColumns`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
  ...storySourceDoc({
    code: dashboardGridSource.replace("'@ui-kit/components/GridDND'", "'@daisforge/ui'"),
    type: 'code',
    previewSource: 'hidden'
  }),
  render: () => <DashboardGrid renderWidget={id => {
    const widget = mainChartWidgets[id];
    return widget && <FocusWidget id={widget} />;
  }} />
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Три колонки',
  ...storySourceDoc({
    code: analyticsGridCode.replace(/from '@ui-kit\\/components\\/[^']+'/g, "from '@daisforge/ui'"),
    type: 'code',
    previewSource: 'hidden'
  }),
  render: () => <AnalyticsGrid onDetails={showTemplateAction} />
}`,...$.parameters?.docs?.source}}}})))()}export{Ut as i,Q as n,$ as r,Tt as t};