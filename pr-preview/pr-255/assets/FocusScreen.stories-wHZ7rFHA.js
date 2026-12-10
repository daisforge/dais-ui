import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{a,o}from"./styled-components-COPvLerv.js";import{C as s,w as ee}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{_r as te,dn as ne,fn as re,gr as ie,kn as ae,un as oe}from"./@salutejs/sdds-finai-BUIUzlRP.js";import{dd as se}from"./@salutejs/plasma-icons-D0bUz09f.js";import{n as ce}from"./icons-4xYq98Jx.js";import"./color-C4YDvKZV.js";import{c as le,gt as ue}from"./utils-CXUo-ZhG.js";import{n as de,t as fe}from"./storySourceDoc-CZAtbknf.js";import{n as pe,t as me}from"./showTemplateAction-DCPBnqTb.js";import{i as he,r as ge}from"./AreaPlanCard-DU4YpWMH.js";import{i as _e,n as ve,t as ye}from"./data-DtfdTbZl.js";import{a as c,n as l,o as u,t as d}from"./GridDND-C0BT6jEZ.js";import{n as be,t as f}from"./KpiCard-C6wo8V-i.js";import{n as xe,t as Se}from"./PeriodPlanCard-CbSqfG8W.js";import{n as Ce,t as we}from"./DonutCard-BRNa5zsp.js";import{n as Te,t as Ee}from"./ShareBarsCard-BMzjC4VQ.js";import{n as De,t as Oe}from"./TreemapCard-BiQCkedV.js";import{i as ke,r as p}from"./TrendCard-bCyliWDe.js";import{a as Ae,i as je,n as Me}from"./compositionData-Bk80iaSD.js";import{n as Ne,t as Pe}from"./data-B0HfmpDX.js";import{a as Fe,i as Ie,l as Le,o as Re,r as ze,t as m,u as Be}from"./demo-data-CQqJ9jTK.js";import{n as Ve,t as He}from"./demo-data-DfrPZ-OO.js";function Ue({onDetails:e}){let[t,n]=(0,h.useState)(`current`),r=t===`previous`?`previous`:`current`,i=We.map(e=>({id:e.id,label:e.label,actual:e[r]})),a=i.reduce((e,t)=>e+t.actual,0);return(0,g.jsx)(_,{children:(0,g.jsx)(d,{items:b,containerStyle:{width:770},breakpoints:{lg:0},cols:{lg:3},rowHeights:{lg:y},margin:[v,v],containerPadding:[0,0],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,children:({id:r})=>r===`summary`?(0,g.jsxs)(`div`,{style:{display:`grid`,gridTemplateRows:`repeat(2, minmax(0, 1fr))`,gap:v,height:`100%`},children:[(0,g.jsx)(f,{size:`xs`,stretch:!0,title:`Итого за период`,value:a,unit:`шт.`}),(0,g.jsx)(f,{size:`xs`,stretch:!0,title:`Среднее за день`,value:a/i.length,unit:`шт.`})]}):(0,g.jsx)(Se,{size:`m`,stretch:!0,data:{title:`Показатель по дням`,unit:`шт.`,targetPerPeriod:50,currentPeriodId:`wed`,periods:i},headerSelect:{label:`Период`,value:t,options:x,onChange:n},action:{label:`Подробнее`,onClick:e}})})})}var h,g,_,v,y,b,x,We;function Ge(){return(Ge=e((()=>{be(),xe(),l(),u(),h=r(),a(),g=i(),_=o.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  .${c.gridItem} {
    background: transparent;
    box-shadow: none;
    overflow: visible;
  }
`,v=10,y=280,b=[{id:`summary`,type:`s`},{id:`periods`,type:`m`}],x=[{value:`current`,label:`Эта неделя`},{value:`previous`,label:`Прошлая неделя`}],We=[{id:`mon`,label:`Пн`,current:46,previous:38},{id:`tue`,label:`Вт`,current:58,previous:51},{id:`wed`,label:`Ср`,current:52,previous:47}]})))()}var Ke;function qe(){return(qe=e((()=>{Ke=`import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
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

const gap = 10;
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
        containerStyle={{ width: 770 }}
        breakpoints={{ lg: 0 }}
        cols={{ lg: 3 }}
        rowHeights={{ lg: rowHeight }}
        margin={[gap, gap]}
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
                gap,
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
`})))()}function Je(e){return e>=E(6)?6:e>=E(5)?5:e>=E(4)?4:e>=E(3)?3:2}function Ye({renderWidget:e}){let t=(0,S.useRef)(null),n=(0,S.useRef)(6),r=(0,S.useCallback)(e=>{let r=Je(e);n.current!==r&&t.current&&(n.current=r,t.current.api.setOrder(D[r]))},[]);return(0,C.jsx)(nt,{children:(0,C.jsx)(d,{ref:t,items:tt,containerStyle:{minWidth:E(2),maxWidth:Xe,marginInline:`auto`},containerPadding:[0,0],breakpoints:Ze,cols:Qe,rowHeights:$e,margin:[w,w],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,onWidthChange:r,children:({id:t})=>(0,C.jsx)(`div`,{style:{height:`100%`},children:e(t)})})})}var S,C,w,T,E,Xe,Ze,Qe,$e,D,et,tt,nt;function rt(){return(rt=e((()=>{l(),u(),S=t(r(),1),a(),C=i(),w=10,T=280,E=e=>e*260-w,Xe=1850,Ze={lg:E(6)-1,md:E(5)-1,sm:E(4)-1,xs:E(3)-1,xxs:0},Qe={lg:6,md:5,sm:4,xs:3,xxs:2},$e={lg:T,md:T,sm:T,xs:T,xxs:T},D={6:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`],5:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`],4:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`],3:[`l1`,`s1`,`s2`,`s3`,`m1`,`s4`,`m2`],2:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`]},et={l1:`l`,m1:`m`,m2:`m`},tt=D[6].map(e=>({id:e,type:et[e]??`s`})),nt=o.div`
  overflow-x: auto;

  .${c.gridItem} {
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
const cols = { lg: 6, md: 5, sm: 4, xs: 3, xxs: 2 };
const rowHeights = {
  lg: rowHeight,
  md: rowHeight,
  sm: rowHeight,
  xs: rowHeight,
  xxs: rowHeight,
};

function getColumnCount(width: number): Columns {
  if (width >= minWidthFor(6)) return 6;
  if (width >= minWidthFor(5)) return 5;
  if (width >= minWidthFor(4)) return 4;
  if (width >= minWidthFor(3)) return 3;
  return 2;
}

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
`})))()}var O,ot,k,st,A,j,M,N,ct,P,lt,ut,dt;function ft(){return(ft=e((()=>{Ve(),O=`млн ₽`,ot=[`янв`,`фев`,`мар`,`апр`,`май`,`июн`,`июл`,`авг`,`сен`,`окт`,`ноя`],k=e=>e.map((e,t)=>({label:ot[t]??``,value:e})),st=[`I кв.`,`II кв.`,`III кв.`],A=e=>e.map((e,t)=>({label:st[t]??``,value:e})),j={title:`Численность`,subtitle:`Ноябрь 2026`,value:12115,unit:`ПШЕ`,compare:{base:12430,label:`к плану`},better:`up`,series:k([11980,12010,12040,12065,12080,12095,12070,12090,12105,12110,12115]),accent:`orchid`},M={title:`Расходы на ИТ`,subtitle:`Ноябрь 2026`,value:12,unit:O,compare:{base:13,label:`к октябрю`},better:`down`,series:k([14,13,15,14,15,14,13,14,14,13,12])},N=57,ct=He(`progress`).original,P={title:`Исполнение бюджета`,subtitle:`Январь – ноябрь 2026`,value:675,unit:O,plan:744,accent:`blue`},lt={"kpi-people":{current:j,alternate:{...j,subtitle:`III квартал 2026`,value:12105,compare:{...j.compare,base:12400},series:A([12040,12095,12105])}},"kpi-it":{current:M,alternate:{...M,subtitle:`III квартал 2026`,value:41,compare:{base:43,label:`ко II кварталу`},series:A([42,43,41])}},"kpi-budget":{current:P,alternate:{...P,subtitle:`Ноябрь 2026`,value:N,plan:P.plan/12}}},ut=[{title:`Бюджет на год`,subtitle:`План 2026`,value:744,unit:O,accent:`malachite`},{title:`Расходы, ноябрь`,value:N,unit:O,compare:{base:60,label:`к октябрю`},better:`down`,accent:`malachite`}],dt=[{...ct,subtitle:`Заявка, план 2026`,periodLabel:void 0},{title:`Закрыто вакансий`,subtitle:`Январь – ноябрь 2026`,value:452,plan:520,accent:`electric-blue`}]})))()}function pt(){let[e,t]=(0,L.useState)(`2026`);return{current:e===`2026`,headerSelect:{label:`Год отчёта`,value:e,options:bt,onChange:t}}}function mt({cards:e}){return(0,R.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:10,height:`100%`},children:e.map(e=>(0,R.jsx)(f,{...e,size:`xs`,action:z,stretch:!0},e.title))})}function ht({id:e}){let[t,n]=(0,L.useState)(`current`),r=lt[e],i=t===`current`?r.current:r.alternate,a=e===`kpi-budget`;return(0,R.jsx)(f,{...i,size:`s`,action:z,stretch:!0,headerSelect:{label:`Период для показателя «${i.title}»`,value:t,options:[{value:`current`,label:a?`Год`:`Месяц`},{value:`alternate`,label:a?`Месяц`:`Квартал`}],onChange:n}})}function gt({size:e}){let[t,n]=(0,L.useState)(B[0].value),r=B.find(({value:e})=>e===t)??B[0];return(0,R.jsx)(Se,{data:r.data,better:`up`,periodLabel:r.label,size:e,stretch:!0,headerSelect:{label:`Год продаж`,value:r.value,options:xt,onChange:n},action:z})}function F({size:e}){let{current:t,headerSelect:n}=pt(),r=t?ye.ok:ve.ok;return e===`s`?(0,R.jsx)(ge,{variant:`gap`,data:r.gap,size:e,stretch:!0,headerSelect:n,action:z}):(0,R.jsx)(ge,{variant:`pace`,data:r.pace,size:e,stretch:!0,wholeDeviation:!0,headerSelect:n,action:z})}function _t(){let[e,t]=(0,L.useState)(`full`);return(0,R.jsx)(p,{variant:`pair`,data:e===`full`?V:St,size:`m`,stretch:!0,headerSelect:{label:`Период остатков`,value:e,options:Ct,onChange:t},action:z})}function vt({variant:e}){let{current:t,headerSelect:n}=pt();return e===`forecast`?(0,R.jsx)(p,{variant:e,data:t?ze.original:Re.original,size:`s`,stretch:!0,headerSelect:n,action:z}):(0,R.jsx)(p,{variant:e,data:t?m.original:wt,size:`s`,stretch:!0,headerSelect:n,action:z})}function I({size:e,variant:t}){let{data:n,periodLabel:r,headerSelect:i}=Ae(Me.expenses),a={size:e,headerSelect:i,periodLabel:r,action:z,stretch:!0};return t===`treemap`?(0,R.jsx)(Oe,{data:n,headerSelect:i,action:z,stretch:!0}):t===`shares`?(0,R.jsx)(Ee,{...a,data:{...n,period:r}}):(0,R.jsx)(we,{...a,data:n,layout:t})}function yt({id:e}){switch(e){case`kpi-pair`:return(0,R.jsx)(mt,{cards:ut});case`kpi-dots`:return(0,R.jsx)(mt,{cards:dt});case`kpi-people`:case`kpi-it`:case`kpi-budget`:return(0,R.jsx)(ht,{id:e});case`focus-s`:return(0,R.jsx)(gt,{size:`s`});case`focus-m`:return(0,R.jsx)(gt,{size:`m`});case`area-s`:return(0,R.jsx)(F,{size:`s`});case`area-m`:return(0,R.jsx)(F,{size:`m`});case`area-l`:return(0,R.jsx)(F,{size:`l`});case`line-m`:return(0,R.jsx)(_t,{});case`line-s`:return(0,R.jsx)(vt,{variant:`forecast`});case`line-s2`:return(0,R.jsx)(vt,{variant:`change`});case`ring-s`:return(0,R.jsx)(I,{size:`s`,variant:`caps`});case`ring-m`:return(0,R.jsx)(I,{size:`m`,variant:`caps`});case`ring-m2`:return(0,R.jsx)(I,{size:`m`,variant:`list`});case`shares-s`:return(0,R.jsx)(I,{size:`s`,variant:`shares`});case`shares-m`:return(0,R.jsx)(I,{size:`m`,variant:`shares`});case`shares-m2`:return(0,R.jsx)(I,{size:`m`,variant:`treemap`});default:throw Error(`Неизвестный виджет «${e}»`)}}var L,R,z,bt,B,xt,V,H,St,Ct,wt;function Tt(){return(Tt=e((()=>{he(),Ce(),be(),xe(),Te(),De(),ke(),L=r(),_e(),je(),Pe(),Ie(),me(),ft(),R=i(),z={label:`Подробнее`,onClick:pe},bt=[{value:`2026`,label:`2026`},{value:`2025`,label:`2025`}],B=Ne.sales,xt=B.map(({label:e,value:t})=>({label:e,value:t})),{balances:V}=Be,H=V.points.slice(0,16),St={...V,points:H},Ct=[{value:`full`,label:Le.balances},{value:`half`,label:`По ${H[H.length-1]?.label}`}],wt={...m.original,year:2025,months:Fe.original.map((e,t)=>({month:t+1,value:e}))}})))()}var Et=n({Focus:()=>X,MainChartLayout:()=>Z,ThreeColumns:()=>Q,__namedExportsOrder:()=>Wt,default:()=>Ht});function Dt(e){return e>=q(6)?6:e>=q(5)?5:e>=q(4)?4:e>=q(3)?3:2}function Ot(){let e=(0,U.useRef)(null),t=(0,U.useRef)(null),n=(0,U.useRef)(6),[r,i]=(0,U.useState)(!1);(0,U.useLayoutEffect)(()=>{let t=e.current;if(!t)return;let n=()=>{i(t.clientWidth<q(2))};n();let r=ue(n);return r.observe(t),()=>r.disconnect()},[]);let a=(0,U.useCallback)(e=>{let r=Dt(e);n.current!==r&&t.current&&(n.current=r,t.current.api.setOrder(J[r].flat()))},[]);return(0,W.jsx)(Ft,{"aria-label":`В фокусе`,children:(0,W.jsx)(`div`,{ref:e,children:(0,W.jsxs)(It,{children:[(0,W.jsxs)(Lt,{children:[(0,W.jsx)(re,{as:`h2`,bold:!0,children:`В фокусе`}),(0,W.jsxs)(Y,{children:[(0,W.jsx)(zt,{size:`xs`,view:`secondary`,type:`button`,"aria-label":`Настроить`,onClick:()=>window.alert(`Нажата кнопка «Настроить»`),children:(0,W.jsx)(se,{size:`xs`,"aria-hidden":!0})}),(0,W.jsx)(Bt,{"aria-hidden":!0}),(0,W.jsx)(Rt,{size:`xs`,view:`secondary`,type:`button`,onClick:()=>window.alert(`Нажата кнопка «Добавить виджет»`),children:`Добавить виджет`})]})]}),(0,W.jsx)(Vt,{"aria-label":r?`Сетка виджетов`:void 0,role:r?`region`:void 0,tabIndex:r?0:void 0,children:(0,W.jsx)(d,{ref:t,containerStyle:{minWidth:q(2)},containerPadding:[0,0],items:Pt,breakpoints:At,cols:jt,rowHeights:Mt,margin:[G,G],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,onWidthChange:a,children:({id:e})=>(0,W.jsx)(`div`,{"data-focus-widget":e,children:(0,W.jsx)(yt,{id:e})})})})]})})})}var U,W,G,K,q,kt,At,jt,Mt,J,Nt,Pt,Ft,It,Lt,Y,Rt,zt,Bt,Vt,Ht,X,Ut,Z,Q,Wt;function $(){return($=e((()=>{fe(),te(),l(),u(),ne(),ae(),ce(),ee(),le(),U=t(r(),1),a(),Ge(),qe(),rt(),at(),Tt(),me(),W=i(),G=10,K=280,q=e=>e*260-G,kt=1850,At={lg:q(6)-1,md:q(5)-1,sm:q(4)-1,xs:q(3)-1,xxs:0},jt={lg:6,md:5,sm:4,xs:3,xxs:2},Mt={lg:K,md:K,sm:K,xs:K,xxs:K},J={2:[[`kpi-pair`,`kpi-people`],[`kpi-it`,`kpi-budget`],[`kpi-dots`,`focus-s`],[`focus-m`],[`line-m`],[`area-m`],[`ring-m`],[`shares-m`],[`line-s`,`area-s`],[`ring-s`,`shares-s`],[`area-l`],[`shares-m2`],[`ring-m2`],[`line-s2`]],3:[[`kpi-pair`,`kpi-people`,`kpi-it`],[`kpi-budget`,`kpi-dots`,`focus-s`],[`focus-m`,`line-s`],[`line-m`,`area-s`],[`area-m`,`ring-s`],[`ring-m`,`shares-s`],[`shares-m`,`line-s2`],[`area-l`],[`shares-m2`],[`ring-m2`]],4:[[`kpi-pair`,`kpi-people`,`kpi-it`,`kpi-budget`],[`kpi-dots`,`focus-m`,`focus-s`],[`line-m`,`area-m`],[`ring-m`,`shares-m`],[`line-s`,`area-s`,`ring-s`,`shares-s`],[`area-l`,`shares-m2`],[`ring-m2`],[`line-s2`]],5:[[`kpi-pair`,`kpi-people`,`kpi-it`,`kpi-budget`,`kpi-dots`],[`focus-m`,`focus-s`,`line-m`],[`area-m`,`line-s`,`ring-m`],[`shares-m`,`area-s`,`ring-s`,`shares-s`],[`area-l`,`shares-m2`,`line-s2`],[`ring-m2`]],6:[[`kpi-pair`,`kpi-people`,`kpi-it`,`kpi-budget`,`kpi-dots`,`focus-s`],[`focus-m`,`line-m`,`area-m`],[`ring-m`,`shares-m`,`line-s`,`area-s`],[`area-l`,`ring-s`,`shares-s`,`shares-m2`],[`ring-m2`,`line-s2`]]},Nt={"focus-m":`m`,"line-m":`m`,"area-m":`m`,"ring-m":`m`,"shares-m":`m`,"area-l":`l`,"shares-m2":`m`,"ring-m2":`m`},Pt=J[6].flat().map(e=>({id:e,type:Nt[e]??`s`})),Ft=o.section`
  min-width: 0;
  min-height: 100vh;
  padding: 24px 35px;
  color: ${s.textPrimary};
  background: color-mix(in srgb, ${s.backgroundPrimary} 76%, ${s.surfaceSolidCard});
`,It=o.div`
  max-width: ${kt}px;
  margin-inline: auto;
`,Lt=o.header`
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
`,Y=o.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-inline-start: auto;
`,Rt=o(ie)`
  && {
    border-radius: 999px;
    padding-inline: 16px;
  }
`,zt=o(oe)`
  && {
    border-radius: 50%;
  }
`,Bt=o.span`
  width: 1px;
  height: 24px;
  background: ${s.outlineSolidPrimary};
`,Vt=o.div`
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
`,Ht={title:`Графики/Сетка дашборда`,tags:[`!autodocs`],parameters:{layout:`fullscreen`}},X={name:`В фокусе`,render:()=>(0,W.jsx)(Ot,{}),parameters:{screenshot:{reducedMotion:!0}}},Ut={l1:`area-l`,s1:`kpi-pair`,s2:`focus-s`,s3:`line-s`,s4:`shares-s`,m1:`ring-m`,m2:`line-m`},Z={name:`Главный график в сетке`,...de({code:it.replace(`'@ui-kit/components/GridDND'`,`'@daisforge/ui'`),type:`code`,previewSource:`hidden`}),render:()=>(0,W.jsx)(Ye,{renderWidget:e=>{let t=Ut[e];return t&&(0,W.jsx)(yt,{id:t})}})},Q={name:`Три колонки`,...de({code:Ke.replace(/from '@ui-kit\/components\/[^']+'/g,`from '@daisforge/ui'`),type:`code`,previewSource:`hidden`}),render:()=>(0,W.jsx)(Ue,{onDetails:pe})},Wt=[`Focus`,`MainChartLayout`,`ThreeColumns`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'В фокусе',
  render: () => <FocusScreen />,
  parameters: {
    // У полного дашборда Recharts запускает несколько JS-анимаций одновременно,
    // захват их не завершает: снимаем в режиме уменьшенного движения.
    screenshot: {
      reducedMotion: true
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Три колонки',
  ...storySourceDoc({
    code: analyticsGridCode.replace(/from '@ui-kit\\/components\\/[^']+'/g, "from '@daisforge/ui'"),
    type: 'code',
    previewSource: 'hidden'
  }),
  render: () => <AnalyticsGrid onDetails={showTemplateAction} />
}`,...Q.parameters?.docs?.source}}}})))()}export{$ as i,Z as n,Q as r,Et as t};