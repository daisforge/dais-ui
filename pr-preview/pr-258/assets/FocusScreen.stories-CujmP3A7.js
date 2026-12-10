import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{a,o}from"./styled-components-B1KDv3hP.js";import{C as s,w as ee}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{_r as te,dn as ne,fn as re,gr as ie,kn as ae,un as oe}from"./@salutejs/sdds-finai-C5aTA-cg.js";import{dd as se}from"./@salutejs/plasma-icons-CjefqR72.js";import{n as ce}from"./icons-zTruDqKO.js";import"./color-C4YDvKZV.js";import{c as le,gt as ue}from"./utils-DxOtIAe6.js";import{n as de,t as fe}from"./storySourceDoc-CZAtbknf.js";import{n as pe,t as me}from"./showTemplateAction-DCPBnqTb.js";import{i as he,r as ge}from"./AreaPlanCard-BlWhsCOC.js";import{i as _e,n as ve,t as ye}from"./data-DtfdTbZl.js";import{a as c,n as l,o as u,t as d}from"./GridDND-DYWLnLpg.js";import{n as be,t as f}from"./KpiCard-Ruwe9KGI.js";import{n as xe,t as Se}from"./PeriodPlanCard-BTjZQf6h.js";import{n as Ce,t as we}from"./DonutCard-ftMLZukr.js";import{n as Te,t as Ee}from"./ShareBarsCard-DlgrhcGt.js";import{n as De,t as Oe}from"./TreemapCard-DP5KbHAA.js";import{i as ke,r as p}from"./TrendCard-BpAKcmHb.js";import{a as Ae,i as je,n as Me}from"./compositionData-Bk80iaSD.js";import{n as Ne,t as Pe}from"./data-B0HfmpDX.js";import{a as Fe,i as Ie,l as Le,o as Re,r as ze,t as m,u as Be}from"./demo-data-CQqJ9jTK.js";import{n as Ve,t as He}from"./demo-data-DfrPZ-OO.js";function Ue({onDetails:e}){let[t,n]=(0,h.useState)(`current`),r=t===`previous`?`previous`:`current`,i=b.map(e=>({id:e.id,label:e.label,actual:e[r]})),a=i.reduce((e,t)=>e+t.actual,0);return(0,g.jsx)(_,{children:(0,g.jsx)(d,{items:v,containerStyle:{width:770},breakpoints:{lg:0},cols:{lg:3},rowHeights:{lg:250},margin:[10,10],containerPadding:[0,0],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,children:({id:r})=>r===`summary`?(0,g.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:10},children:[(0,g.jsx)(f,{size:`xs`,title:`Итого за период`,value:a,unit:`шт.`}),(0,g.jsx)(f,{size:`xs`,title:`Среднее за день`,value:a/i.length,unit:`шт.`})]}):(0,g.jsx)(Se,{size:`m`,data:{title:`Показатель по дням`,unit:`шт.`,targetPerPeriod:50,currentPeriodId:`wed`,periods:i},headerSelect:{label:`Период`,value:t,options:y,onChange:n},action:{label:`Подробнее`,onClick:e}})})})}var h,g,_,v,y,b;function x(){return(x=e((()=>{be(),xe(),l(),u(),h=r(),a(),g=i(),_=o.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  .${c.gridItem} {
    background: transparent;
    box-shadow: none;
    overflow: visible;
  }
`,v=[{id:`summary`,type:`s`},{id:`periods`,type:`m`}],y=[{value:`current`,label:`Эта неделя`},{value:`previous`,label:`Прошлая неделя`}],b=[{id:`mon`,label:`Пн`,current:46,previous:38},{id:`tue`,label:`Вт`,current:58,previous:51},{id:`wed`,label:`Ср`,current:52,previous:47}]})))()}var S;function We(){return(We=e((()=>{S=`import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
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
`})))()}function Ge(e){return e>=D(6)?6:e>=D(5)?5:e>=D(4)?4:e>=D(3)?3:2}function Ke({renderWidget:e}){let t=(0,C.useRef)(null),n=(0,C.useRef)(6),r=(0,C.useCallback)(e=>{let r=Ge(e);n.current!==r&&t.current&&(n.current=r,t.current.api.setOrder(O[r]))},[]);return(0,w.jsx)($e,{children:(0,w.jsx)(d,{ref:t,items:Qe,containerStyle:{minWidth:D(2),maxWidth:qe,marginInline:`auto`},containerPadding:[0,0],breakpoints:Je,cols:Ye,rowHeights:Xe,margin:[T,T],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,onWidthChange:r,children:({id:t})=>(0,w.jsx)(`div`,{style:{height:`100%`},children:e(t)})})})}var C,w,T,E,D,qe,Je,Ye,Xe,O,Ze,Qe,$e;function et(){return(et=e((()=>{l(),u(),C=t(r(),1),a(),w=i(),T=10,E=280,D=e=>e*260-T,qe=1850,Je={lg:D(6)-1,md:D(5)-1,sm:D(4)-1,xs:D(3)-1,xxs:0},Ye={lg:6,md:5,sm:4,xs:3,xxs:2},Xe={lg:E,md:E,sm:E,xs:E,xxs:E},O={6:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`],5:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`],4:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`],3:[`l1`,`s1`,`s2`,`s3`,`m1`,`s4`,`m2`],2:[`l1`,`s1`,`s2`,`s3`,`s4`,`m1`,`m2`]},Ze={l1:`l`,m1:`m`,m2:`m`},Qe=O[6].map(e=>({id:e,type:Ze[e]??`s`})),$e=o.div`
  overflow-x: auto;

  .${c.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }
`})))()}var tt;function nt(){return(nt=e((()=>{tt=`import {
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
`})))()}var k,rt,A,it,j,M,N,P,at,F,ot,st,ct;function lt(){return(lt=e((()=>{Ve(),k=`млн ₽`,rt=[`янв`,`фев`,`мар`,`апр`,`май`,`июн`,`июл`,`авг`,`сен`,`окт`,`ноя`],A=e=>e.map((e,t)=>({label:rt[t]??``,value:e})),it=[`I кв.`,`II кв.`,`III кв.`],j=e=>e.map((e,t)=>({label:it[t]??``,value:e})),M={title:`Численность`,subtitle:`Ноябрь 2026`,value:12115,unit:`ПШЕ`,compare:{base:12430,label:`к плану`},better:`up`,series:A([11980,12010,12040,12065,12080,12095,12070,12090,12105,12110,12115]),accent:`orchid`},N={title:`Расходы на ИТ`,subtitle:`Ноябрь 2026`,value:12,unit:k,compare:{base:13,label:`к октябрю`},better:`down`,series:A([14,13,15,14,15,14,13,14,14,13,12])},P=57,at=He(`progress`).original,F={title:`Исполнение бюджета`,subtitle:`Январь – ноябрь 2026`,value:675,unit:k,plan:744,accent:`blue`},ot={"kpi-people":{current:M,alternate:{...M,subtitle:`III квартал 2026`,value:12105,compare:{...M.compare,base:12400},series:j([12040,12095,12105])}},"kpi-it":{current:N,alternate:{...N,subtitle:`III квартал 2026`,value:41,compare:{base:43,label:`ко II кварталу`},series:j([42,43,41])}},"kpi-budget":{current:F,alternate:{...F,subtitle:`Ноябрь 2026`,value:P,plan:F.plan/12}}},st=[{title:`Бюджет на год`,subtitle:`План 2026`,value:744,unit:k,accent:`malachite`},{title:`Расходы, ноябрь`,value:P,unit:k,compare:{base:60,label:`к октябрю`},better:`down`,accent:`malachite`}],ct=[{...at,subtitle:`Заявка, план 2026`,periodLabel:void 0},{title:`Закрыто вакансий`,subtitle:`Январь – ноябрь 2026`,value:452,plan:520,accent:`electric-blue`}]})))()}function ut(){let[e,t]=(0,R.useState)(`2026`);return{current:e===`2026`,headerSelect:{label:`Год отчёта`,value:e,options:_t,onChange:t}}}function dt({cards:e}){return(0,z.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:10,height:`100%`},children:e.map(e=>(0,z.jsx)(f,{...e,size:`xs`,action:B,stretch:!0},e.title))})}function ft({id:e}){let[t,n]=(0,R.useState)(`current`),r=ot[e],i=t===`current`?r.current:r.alternate,a=e===`kpi-budget`;return(0,z.jsx)(f,{...i,size:`s`,action:B,stretch:!0,headerSelect:{label:`Период для показателя «${i.title}»`,value:t,options:[{value:`current`,label:a?`Год`:`Месяц`},{value:`alternate`,label:a?`Месяц`:`Квартал`}],onChange:n}})}function pt({size:e}){let[t,n]=(0,R.useState)(V[0].value),r=V.find(({value:e})=>e===t)??V[0];return(0,z.jsx)(Se,{data:r.data,better:`up`,periodLabel:r.label,size:e,stretch:!0,headerSelect:{label:`Год продаж`,value:r.value,options:vt,onChange:n},action:B})}function I({size:e}){let{current:t,headerSelect:n}=ut(),r=t?ye.ok:ve.ok;return e===`s`?(0,z.jsx)(ge,{variant:`gap`,data:r.gap,size:e,stretch:!0,headerSelect:n,action:B}):(0,z.jsx)(ge,{variant:`pace`,data:r.pace,size:e,stretch:!0,wholeDeviation:!0,headerSelect:n,action:B})}function mt(){let[e,t]=(0,R.useState)(`full`);return(0,z.jsx)(p,{variant:`pair`,data:e===`full`?H:yt,size:`m`,stretch:!0,headerSelect:{label:`Период остатков`,value:e,options:bt,onChange:t},action:B})}function ht({variant:e}){let{current:t,headerSelect:n}=ut();return e===`forecast`?(0,z.jsx)(p,{variant:e,data:t?ze.original:Re.original,size:`s`,stretch:!0,headerSelect:n,action:B}):(0,z.jsx)(p,{variant:e,data:t?m.original:xt,size:`s`,stretch:!0,headerSelect:n,action:B})}function L({size:e,variant:t}){let{data:n,periodLabel:r,headerSelect:i}=Ae(Me.expenses),a={size:e,headerSelect:i,periodLabel:r,action:B,stretch:!0};return t===`treemap`?(0,z.jsx)(Oe,{data:n,headerSelect:i,action:B,stretch:!0}):t===`shares`?(0,z.jsx)(Ee,{...a,data:{...n,period:r}}):(0,z.jsx)(we,{...a,data:n,layout:t})}function gt({id:e}){switch(e){case`kpi-pair`:return(0,z.jsx)(dt,{cards:st});case`kpi-dots`:return(0,z.jsx)(dt,{cards:ct});case`kpi-people`:case`kpi-it`:case`kpi-budget`:return(0,z.jsx)(ft,{id:e});case`focus-s`:return(0,z.jsx)(pt,{size:`s`});case`focus-m`:return(0,z.jsx)(pt,{size:`m`});case`area-s`:return(0,z.jsx)(I,{size:`s`});case`area-m`:return(0,z.jsx)(I,{size:`m`});case`area-l`:return(0,z.jsx)(I,{size:`l`});case`line-m`:return(0,z.jsx)(mt,{});case`line-s`:return(0,z.jsx)(ht,{variant:`forecast`});case`line-s2`:return(0,z.jsx)(ht,{variant:`change`});case`ring-s`:return(0,z.jsx)(L,{size:`s`,variant:`caps`});case`ring-m`:return(0,z.jsx)(L,{size:`m`,variant:`caps`});case`ring-m2`:return(0,z.jsx)(L,{size:`m`,variant:`list`});case`shares-s`:return(0,z.jsx)(L,{size:`s`,variant:`shares`});case`shares-m`:return(0,z.jsx)(L,{size:`m`,variant:`shares`});case`shares-m2`:return(0,z.jsx)(L,{size:`m`,variant:`treemap`});default:throw Error(`Неизвестный виджет «${e}»`)}}var R,z,B,_t,V,vt,H,U,yt,bt,xt;function St(){return(St=e((()=>{he(),Ce(),be(),xe(),Te(),De(),ke(),R=r(),_e(),je(),Pe(),Ie(),me(),lt(),z=i(),B={label:`Подробнее`,onClick:pe},_t=[{value:`2026`,label:`2026`},{value:`2025`,label:`2025`}],V=Ne.sales,vt=V.map(({label:e,value:t})=>({label:e,value:t})),{balances:H}=Be,U=H.points.slice(0,16),yt={...H,points:U},bt=[{value:`full`,label:Le.balances},{value:`half`,label:`По ${U[U.length-1]?.label}`}],xt={...m.original,year:2025,months:Fe.original.map((e,t)=>({month:t+1,value:e}))}})))()}var Ct=n({Focus:()=>Z,MainChartLayout:()=>Q,ThreeColumns:()=>$,__namedExportsOrder:()=>Vt,default:()=>zt});function wt(e){return e>=J(6)?6:e>=J(5)?5:e>=J(4)?4:e>=J(3)?3:2}function Tt(){let e=(0,W.useRef)(null),t=(0,W.useRef)(null),n=(0,W.useRef)(6),[r,i]=(0,W.useState)(!1);(0,W.useLayoutEffect)(()=>{let t=e.current;if(!t)return;let n=()=>{i(t.clientWidth<J(2))};n();let r=ue(n);return r.observe(t),()=>r.disconnect()},[]);let a=(0,W.useCallback)(e=>{let r=wt(e);n.current!==r&&t.current&&(n.current=r,t.current.api.setOrder(Y[r].flat()))},[]);return(0,G.jsx)(Mt,{"aria-label":`В фокусе`,children:(0,G.jsx)(`div`,{ref:e,children:(0,G.jsxs)(Nt,{children:[(0,G.jsxs)(Pt,{children:[(0,G.jsx)(re,{as:`h2`,bold:!0,children:`В фокусе`}),(0,G.jsxs)(Ft,{children:[(0,G.jsx)(It,{size:`xs`,view:`secondary`,type:`button`,"aria-label":`Настроить`,onClick:()=>window.alert(`Нажата кнопка «Настроить»`),children:(0,G.jsx)(se,{size:`xs`,"aria-hidden":!0})}),(0,G.jsx)(Lt,{"aria-hidden":!0}),(0,G.jsx)(X,{size:`xs`,view:`secondary`,type:`button`,onClick:()=>window.alert(`Нажата кнопка «Добавить виджет»`),children:`Добавить виджет`})]})]}),(0,G.jsx)(Rt,{"aria-label":r?`Сетка виджетов`:void 0,role:r?`region`:void 0,tabIndex:r?0:void 0,children:(0,G.jsx)(d,{ref:t,containerStyle:{minWidth:J(2)},containerPadding:[0,0],items:jt,breakpoints:Dt,cols:Ot,rowHeights:kt,margin:[K,K],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,onWidthChange:a,children:({id:e})=>(0,G.jsx)(`div`,{"data-focus-widget":e,children:(0,G.jsx)(gt,{id:e})})})})]})})})}var W,G,K,q,J,Et,Dt,Ot,kt,Y,At,jt,Mt,Nt,Pt,Ft,X,It,Lt,Rt,zt,Z,Bt,Q,$,Vt;function Ht(){return(Ht=e((()=>{fe(),te(),l(),u(),ne(),ae(),ce(),ee(),le(),W=t(r(),1),a(),x(),We(),et(),nt(),St(),me(),G=i(),K=10,q=280,J=e=>e*260-K,Et=1850,Dt={lg:J(6)-1,md:J(5)-1,sm:J(4)-1,xs:J(3)-1,xxs:0},Ot={lg:6,md:5,sm:4,xs:3,xxs:2},kt={lg:q,md:q,sm:q,xs:q,xxs:q},Y={2:[[`kpi-pair`,`kpi-people`],[`kpi-it`,`kpi-budget`],[`kpi-dots`,`focus-s`],[`focus-m`],[`line-m`],[`area-m`],[`ring-m`],[`shares-m`],[`line-s`,`area-s`],[`ring-s`,`shares-s`],[`area-l`],[`shares-m2`],[`ring-m2`],[`line-s2`]],3:[[`kpi-pair`,`kpi-people`,`kpi-it`],[`kpi-budget`,`kpi-dots`,`focus-s`],[`focus-m`,`line-s`],[`line-m`,`area-s`],[`area-m`,`ring-s`],[`ring-m`,`shares-s`],[`shares-m`,`line-s2`],[`area-l`],[`shares-m2`],[`ring-m2`]],4:[[`kpi-pair`,`kpi-people`,`kpi-it`,`kpi-budget`],[`kpi-dots`,`focus-m`,`focus-s`],[`line-m`,`area-m`],[`ring-m`,`shares-m`],[`line-s`,`area-s`,`ring-s`,`shares-s`],[`area-l`,`shares-m2`],[`ring-m2`],[`line-s2`]],5:[[`kpi-pair`,`kpi-people`,`kpi-it`,`kpi-budget`,`kpi-dots`],[`focus-m`,`focus-s`,`line-m`],[`area-m`,`line-s`,`ring-m`],[`shares-m`,`area-s`,`ring-s`,`shares-s`],[`area-l`,`shares-m2`,`line-s2`],[`ring-m2`]],6:[[`kpi-pair`,`kpi-people`,`kpi-it`,`kpi-budget`,`kpi-dots`,`focus-s`],[`focus-m`,`line-m`,`area-m`],[`ring-m`,`shares-m`,`line-s`,`area-s`],[`area-l`,`ring-s`,`shares-s`,`shares-m2`],[`ring-m2`,`line-s2`]]},At={"focus-m":`m`,"line-m":`m`,"area-m":`m`,"ring-m":`m`,"shares-m":`m`,"area-l":`l`,"shares-m2":`m`,"ring-m2":`m`},jt=Y[6].flat().map(e=>({id:e,type:At[e]??`s`})),Mt=o.section`
  min-width: 0;
  min-height: 100vh;
  padding: 24px 35px;
  color: ${s.textPrimary};
  background: color-mix(in srgb, ${s.backgroundPrimary} 76%, ${s.surfaceSolidCard});
`,Nt=o.div`
  max-width: ${Et}px;
  margin-inline: auto;
`,Pt=o.header`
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
`,Ft=o.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-inline-start: auto;
`,X=o(ie)`
  && {
    border-radius: 999px;
    padding-inline: 16px;
  }
`,It=o(oe)`
  && {
    border-radius: 50%;
  }
`,Lt=o.span`
  width: 1px;
  height: 24px;
  background: ${s.outlineSolidPrimary};
`,Rt=o.div`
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
`,zt={title:`Графики/Сетка дашборда`,tags:[`!autodocs`],parameters:{layout:`fullscreen`}},Z={name:`В фокусе`,render:()=>(0,G.jsx)(Tt,{}),parameters:{screenshot:{reducedMotion:!0}}},Bt={l1:`area-l`,s1:`kpi-pair`,s2:`focus-s`,s3:`line-s`,s4:`shares-s`,m1:`ring-m`,m2:`line-m`},Q={name:`Главный график в сетке`,...de({code:tt.replace(`'@ui-kit/components/GridDND'`,`'@daisforge/ui'`),type:`code`,previewSource:`hidden`}),render:()=>(0,G.jsx)(Ke,{renderWidget:e=>{let t=Bt[e];return t&&(0,G.jsx)(gt,{id:t})}})},$={name:`Три колонки`,...de({code:S.replace(/from '@ui-kit\/components\/[^']+'/g,`from '@daisforge/ui'`),type:`code`,previewSource:`hidden`}),render:()=>(0,G.jsx)(Ue,{onDetails:pe})},Vt=[`Focus`,`MainChartLayout`,`ThreeColumns`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}export{Ht as i,Q as n,$ as r,Ct as t};