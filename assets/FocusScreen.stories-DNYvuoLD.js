import{r as a,j as r}from"./react-DYHuXpTF.js";import{s as le}from"./storySourceDoc-DI6d-aYW.js";import{G as O,a as E}from"./GridDND-kB-eybyO.js";import{F as be,db as ve,G as xe,w as ye,dR as Ce}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{c as we}from"./utils-0axC0rt4.js";import{q as d}from"./styled-components-ESRxc3qb.js";import{K as k}from"./KpiCard-DvYZY0qk.js";import{P as ce}from"./PeriodPlanCard-CzLv6arS.js";import{A as K}from"./AreaPlanCard-CxJxpbcv.js";import{D as De}from"./DonutCard-tB2NSiGI.js";import{S as ke}from"./ShareBarsCard-JysuHVT9.js";import{T as Se}from"./TreemapCard-DOwKR2Zo.js";import{T as _}from"./TrendCard-D_SfkOxL.js";import{c as je,b as Ge}from"./data-DwvHBSkY.js";import{u as Re,c as ze}from"./compositionData-C3amJPhH.js";import{r as We}from"./data-kLAnM7lt.js";import{f as Ne,b as Pe,d as de,t as Ie,c as _e,p as Fe}from"./demo-data-DnIbguGO.js";import{s as ue}from"./showTemplateAction-CsdmAz_s.js";import{g as $e}from"./demo-data-Dm50UcvP.js";import{n as Ae,I as Te,t as Oe}from"./@salutejs/sdds-finai-Iq9PsQYe.js";import{d as Ee}from"./@salutejs/plasma-icons-C_P_v-eY.js";const Be=d.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  .${E.gridItem} {
    background: transparent;
    box-shadow: none;
    overflow: visible;
  }
`,Le=[{id:"summary",type:"s"},{id:"periods",type:"m"}],He=[{value:"current",label:"Эта неделя"},{value:"previous",label:"Прошлая неделя"}],Ke=[{id:"mon",label:"Пн",current:46,previous:38},{id:"tue",label:"Вт",current:58,previous:51},{id:"wed",label:"Ср",current:52,previous:47}];function F({onDetails:e}){const[t,s]=a.useState("current"),n=t==="previous"?"previous":"current",i=Ke.map(c=>({id:c.id,label:c.label,actual:c[n]})),l=i.reduce((c,g)=>c+g.actual,0);return r.jsx(Be,{children:r.jsx(O,{items:Le,containerStyle:{width:770},breakpoints:{lg:0},cols:{lg:3},rowHeights:{lg:250},margin:[10,10],containerPadding:[0,0],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,children:({id:c})=>c==="summary"?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[r.jsx(k,{size:"xs",title:"Итого за период",value:l,unit:"шт."}),r.jsx(k,{size:"xs",title:"Среднее за день",value:l/i.length,unit:"шт."})]}):r.jsx(ce,{size:"m",data:{title:"Показатель по дням",unit:"шт.",targetPerPeriod:50,currentPeriodId:"wed",periods:i},headerSelect:{label:"Период",value:t,options:He,onChange:s},action:{label:"Подробнее",onClick:e}})})})}try{F.displayName="AnalyticsGrid",F.__docgenInfo={description:"",displayName:"AnalyticsGrid",props:{onDetails:{defaultValue:null,description:"",name:"onDetails",required:!0,type:{name:"() => void"}}}}}catch{}const Me=`import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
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
`,C=250,S=10,qe={lg:4,md:3,sm:2},z=e=>e*(C+S)-S,y={2:z(2),3:z(3),4:z(4)},Ve={lg:y[4]-1,md:y[3]-1,sm:0},Ye={lg:C,md:C,sm:C};function M(e){return e>=y[4]?4:e>=y[3]?3:2}const me={4:["l1","s1","s2","s3","s4","m1","m2"],3:["l1","s1","s2","s3","m1","s4","m2"],2:["l1","s1","s2","s3","s4","m1","m2"]},Je={l1:"l",m1:"m",m2:"m"},Qe=me[4].map(e=>({id:e,type:Je[e]??"s"})),Ue=d.div`
  max-width: 100%;
  margin-inline: auto;
`,Xe=d.div`
  overflow-x: auto;

  .${E.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }
`;function $({renderWidget:e}){const t=a.useRef(null),s=a.useRef(null),n=a.useRef(4),[i,l]=a.useState(4);a.useLayoutEffect(()=>{const u=t.current;if(!u)return;const o=()=>l(M(u.clientWidth));o();const p=new ResizeObserver(o);return p.observe(u),()=>p.disconnect()},[]);const c=a.useCallback(u=>{const o=M(u);n.current===o||!s.current||(n.current=o,s.current.api.setOrder(me[o]))},[]),g=y[i];return r.jsx("div",{ref:t,children:r.jsx(Ue,{style:{width:g},children:r.jsx(Xe,{children:r.jsx(O,{ref:s,items:Qe,containerStyle:{width:g},containerPadding:[0,0],breakpoints:Ve,cols:qe,rowHeights:Ye,margin:[S,S],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,onWidthChange:c,children:({id:u})=>r.jsx("div",{style:{height:"100%"},children:e(u)})})})})})}try{$.displayName="DashboardGrid",$.__docgenInfo={description:"",displayName:"DashboardGrid",props:{renderWidget:{defaultValue:null,description:"",name:"renderWidget",required:!0,type:{name:"(id: string) => React.ReactNode"}}}}}catch{}const Ze=`import {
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
`,j="млн ₽",er=["янв","фев","мар","апр","май","июн","июл","авг","сен","окт","ноя"],pe=e=>e.map((t,s)=>({label:er[s]??"",value:t})),rr=["I кв.","II кв.","III кв."],q=e=>e.map((t,s)=>({label:rr[s]??"",value:t})),W={title:"Численность",subtitle:"Ноябрь 2026",value:12115,unit:"чел.",compare:{base:12430,label:"к плану"},better:"up",series:pe([11980,12010,12040,12065,12080,12095,12070,12090,12105,12110,12115]),accent:"orchid"},V={title:"Расходы на ИТ",subtitle:"Ноябрь 2026",value:12,unit:j,compare:{base:13,label:"к октябрю"},better:"down",series:pe([14,13,15,14,15,14,13,14,14,13,12])},ge=57,A=$e("progress").original,N={title:"Исполнение бюджета",subtitle:"Январь–ноябрь 2026",value:675,unit:j,plan:744,expected:A.expected,accent:"blue"},tr={"kpi-people":{current:W,alternate:{...W,subtitle:"III квартал 2026",value:12105,compare:{...W.compare,base:12400},series:q([12040,12095,12105])}},"kpi-it":{current:V,alternate:{...V,subtitle:"III квартал 2026",value:41,compare:{base:43,label:"ко II кварталу"},series:q([42,43,41])}},"kpi-budget":{current:N,alternate:{...N,subtitle:"Ноябрь 2026",value:ge,plan:N.plan/12,expected:25/30}}},sr=[{title:"Бюджет на год",subtitle:"План 2026",value:744,unit:j,accent:"malachite"},{title:"Расходы, ноябрь",value:ge,unit:j,compare:{base:60,label:"к октябрю"},better:"down",accent:"malachite"}],nr=[{...A,subtitle:"Заявка, план 2026",periodLabel:void 0},{title:"Закрыто вакансий",subtitle:"Январь–ноябрь 2026",value:452,plan:520,expected:A.expected,accent:"electric-blue"}],m={label:"Подробнее",onClick:ue},ar=[{value:"2026",label:"2026"},{value:"2025",label:"2025"}];function fe(){const[e,t]=a.useState("2026");return{current:e==="2026",headerSelect:{label:"Год отчёта",value:e,options:ar,onChange:t}}}function Y({cards:e}){return r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:e.map(t=>a.createElement(k,{...t,key:t.title,size:"xs",action:m}))})}function ir({id:e}){const[t,s]=a.useState("current"),n=tr[e],i=t==="current"?n.current:n.alternate,l=e==="kpi-budget";return r.jsx(k,{...i,size:"s",action:m,headerSelect:{label:`Период для показателя «${i.title}»`,value:t,options:[{value:"current",label:l?"Год":"Месяц"},{value:"alternate",label:l?"Месяц":"Квартал"}],onChange:s}})}const w=We.sales,or=w.map(({label:e,value:t})=>({label:e,value:t}));function J({size:e}){const[t,s]=a.useState(w[0].value),n=w.find(({value:i})=>i===t)??w[0];return r.jsx(ce,{data:n.data,better:"up",periodLabel:n.label,size:e,headerSelect:{label:"Год продаж",value:n.value,options:or,onChange:s},action:m})}function P({size:e}){const{current:t,headerSelect:s}=fe(),n=t?je.ok:Ge.ok;return e==="s"?r.jsx(K,{variant:"gap",data:n.gap,size:e,headerSelect:s,action:m}):r.jsx(K,{variant:"pace",data:n.pace,size:e,wholeDeviation:!0,headerSelect:s,action:m})}const{balances:B}=_e,T=B.points.slice(0,16),lr={...B,points:T};var X;const cr=[{value:"full",label:Ie.balances},{value:"half",label:`По ${(X=T[T.length-1])==null?void 0:X.label}`}];function dr(){const[e,t]=a.useState("full");return r.jsx(_,{variant:"pair",data:e==="full"?B:lr,size:"m",headerSelect:{label:"Период остатков",value:e,options:cr,onChange:t},action:m})}const ur={...de.original,year:2025,months:Fe.original.map((e,t)=>({month:t+1,value:e}))};function Q({variant:e}){const{current:t,headerSelect:s}=fe();return e==="forecast"?r.jsx(_,{variant:e,data:t?Ne.original:Pe.original,size:"s",headerSelect:s,action:m}):r.jsx(_,{variant:e,data:t?de.original:ur,size:"s",headerSelect:s,action:m})}function f({size:e,variant:t}){const{data:s,periodLabel:n,headerSelect:i}=Re(ze.expenses),l={size:e,headerSelect:i,periodLabel:n,action:m};return t==="treemap"?r.jsx(Se,{data:s,headerSelect:i,action:m}):t==="shares"?r.jsx(ke,{...l,data:{...s,period:n}}):r.jsx(De,{...l,data:s,layout:t})}function G({id:e}){switch(e){case"kpi-pair":return r.jsx(Y,{cards:sr});case"kpi-dots":return r.jsx(Y,{cards:nr});case"kpi-people":case"kpi-it":case"kpi-budget":return r.jsx(ir,{id:e});case"focus-s":return r.jsx(J,{size:"s"});case"focus-m":return r.jsx(J,{size:"m"});case"area-s":return r.jsx(P,{size:"s"});case"area-m":return r.jsx(P,{size:"m"});case"area-l":return r.jsx(P,{size:"l"});case"line-m":return r.jsx(dr,{});case"line-s":return r.jsx(Q,{variant:"forecast"});case"line-s2":return r.jsx(Q,{variant:"change"});case"ring-s":return r.jsx(f,{size:"s",variant:"caps"});case"ring-m":return r.jsx(f,{size:"m",variant:"caps"});case"ring-m2":return r.jsx(f,{size:"m",variant:"list"});case"shares-s":return r.jsx(f,{size:"s",variant:"shares"});case"shares-m":return r.jsx(f,{size:"m",variant:"shares"});case"shares-m2":return r.jsx(f,{size:"m",variant:"treemap"});default:{const t=e;throw new Error(`Неизвестный виджет «${t}»`)}}}try{G.displayName="FocusWidget",G.__docgenInfo={description:"",displayName:"FocusWidget",props:{id:{defaultValue:null,description:"",name:"id",required:!0,type:{name:"enum",value:[{value:'"kpi-people"'},{value:'"kpi-it"'},{value:'"kpi-budget"'},{value:'"kpi-pair"'},{value:'"kpi-dots"'},{value:'"focus-m"'},{value:'"line-m"'},{value:'"area-m"'},{value:'"ring-m"'},{value:'"shares-m"'},{value:'"focus-s"'},{value:'"line-s"'},{value:'"area-s"'},{value:'"ring-s"'},{value:'"shares-s"'},{value:'"area-l"'},{value:'"shares-m2"'},{value:'"ring-m2"'},{value:'"line-s2"'}]}}}}}catch{}const D=250,R=10,mr={lg:4,md:3,sm:2},I=e=>e*(D+R)-R,h={2:I(2),3:I(3),4:I(4)},pr={lg:h[4]-1,md:h[3]-1,sm:0},gr={lg:D,md:D,sm:D};function U(e){return e>=h[4]?4:e>=h[3]?3:2}const he={2:[["kpi-pair","kpi-people"],["kpi-it","kpi-budget"],["kpi-dots","focus-s"],["focus-m"],["line-m"],["area-m"],["ring-m"],["shares-m"],["line-s","area-s"],["ring-s","shares-s"],["area-l"],["shares-m2"],["ring-m2"],["line-s2"]],3:[["kpi-pair","kpi-people","kpi-it"],["kpi-budget","kpi-dots","focus-s"],["focus-m","line-s"],["line-m","area-s"],["area-m","ring-s"],["ring-m","shares-s"],["shares-m","line-s2"],["area-l"],["shares-m2"],["ring-m2"]],4:[["kpi-pair","kpi-people","kpi-it","kpi-budget"],["kpi-dots","focus-m","focus-s"],["line-m","area-m"],["ring-m","shares-m"],["line-s","area-s","ring-s","shares-s"],["area-l","shares-m2"],["ring-m2"],["line-s2"]]},fr={"focus-m":"m","line-m":"m","area-m":"m","ring-m":"m","shares-m":"m","area-l":"l","shares-m2":"m","ring-m2":"m"},hr=he[4].flat().map(e=>({id:e,type:fr[e]??"s"})),br=d.section`
  min-width: 0;
  min-height: 100vh;
  padding: 24px clamp(12px, 3vw, 40px);
  color: ${be};
  background: color-mix(in srgb, ${ve} 76%, ${xe});
`,vr=d.div`
  max-width: 100%;
  margin-inline: auto;
`,xr=d.header`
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
`,yr=d.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-inline-start: auto;
`,Cr=d(Oe)`
  && {
    border-radius: 999px;
    padding-inline: 16px;
  }
`,wr=d(Te)`
  && {
    border-radius: 50%;
  }
`,Dr=d.span`
  width: 1px;
  height: 24px;
  background: ${ye};
`,kr=d.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  &:focus-visible {
    outline: 2px solid ${Ce};
    outline-offset: -2px;
  }

  .${E.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }

  [data-focus-widget] {
    height: 100%;
  }
`;function Sr(){const e=a.useRef(null),t=a.useRef(null),s=a.useRef(4),[n,i]=a.useState(4),[l,c]=a.useState(!1);a.useLayoutEffect(()=>{const o=e.current;if(!o)return;const p=()=>{const{clientWidth:H}=o;i(U(H)),c(H<h[2])};p();const L=we(p);return L.observe(o),()=>L.disconnect()},[]);const g=a.useCallback(o=>{const p=U(o);s.current===p||!t.current||(s.current=p,t.current.api.setOrder(he[p].flat()))},[]),u=h[n];return r.jsx(br,{"aria-label":"В фокусе",children:r.jsx("div",{ref:e,children:r.jsxs(vr,{style:{width:u},children:[r.jsxs(xr,{children:[r.jsx(Ae,{as:"h2",bold:!0,children:"В фокусе"}),r.jsxs(yr,{children:[r.jsx(wr,{size:"xs",view:"secondary",type:"button","aria-label":"Настроить",onClick:()=>window.alert("Нажата кнопка «Настроить»"),children:r.jsx(Ee,{size:"xs","aria-hidden":!0})}),r.jsx(Dr,{"aria-hidden":!0}),r.jsx(Cr,{size:"xs",view:"secondary",type:"button",onClick:()=>window.alert("Нажата кнопка «Добавить виджет»"),children:"Добавить виджет"})]})]}),r.jsx(kr,{"aria-label":l?"Сетка виджетов":void 0,role:l?"region":void 0,tabIndex:l?0:void 0,children:r.jsx(O,{ref:t,containerStyle:{width:u},containerPadding:[0,0],items:hr,breakpoints:pr,cols:mr,rowHeights:gr,margin:[R,R],compactType:null,smartCompact:!1,isDraggable:!1,isResizable:!1,onWidthChange:g,children:({id:o})=>r.jsx("div",{"data-focus-widget":o,children:r.jsx(G,{id:o})})})})]})})})}const jr={title:"Графики/Сетка дашборда",tags:["!autodocs"],parameters:{layout:"fullscreen"}},b={name:"В фокусе",render:()=>r.jsx(Sr,{})},Gr={l1:"area-l",s1:"kpi-pair",s2:"focus-s",s3:"line-s",s4:"shares-s",m1:"ring-m",m2:"line-m"},v={name:"Главный график в сетке",...le({code:Ze.replace("'@ui-kit/components/GridDND'","'@daisforge/ui'"),type:"code",previewSource:"hidden"}),render:()=>r.jsx($,{renderWidget:e=>{const t=Gr[e];return t&&r.jsx(G,{id:t})}})},x={name:"Три колонки",...le({code:Me.replace(/from '@ui-kit\/components\/[^']+'/g,"from '@daisforge/ui'"),type:"code",previewSource:"hidden"}),render:()=>r.jsx(F,{onDetails:ue})};var Z,ee,re;b.parameters={...b.parameters,docs:{...(Z=b.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'В фокусе',
  render: () => <FocusScreen />
}`,...(re=(ee=b.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var te,se,ne;v.parameters={...v.parameters,docs:{...(te=v.parameters)==null?void 0:te.docs,source:{originalSource:`{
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
}`,...(ne=(se=v.parameters)==null?void 0:se.docs)==null?void 0:ne.source}}};var ae,ie,oe;x.parameters={...x.parameters,docs:{...(ae=x.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'Три колонки',
  ...storySourceDoc({
    code: analyticsGridCode.replace(/from '@ui-kit\\/components\\/[^']+'/g, "from '@daisforge/ui'"),
    type: 'code',
    previewSource: 'hidden'
  }),
  render: () => <AnalyticsGrid onDetails={showTemplateAction} />
}`,...(oe=(ie=x.parameters)==null?void 0:ie.docs)==null?void 0:oe.source}}};const Rr=["Focus","MainChartLayout","ThreeColumns"],Qr=Object.freeze(Object.defineProperty({__proto__:null,Focus:b,MainChartLayout:v,ThreeColumns:x,__namedExportsOrder:Rr,default:jr},Symbol.toStringTag,{value:"Module"}));export{Qr as F,v as M,x as T};
