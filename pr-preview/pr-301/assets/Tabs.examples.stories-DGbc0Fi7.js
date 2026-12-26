import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Ic as ee,Lc as i,el as a,tl as o}from"./vendor-BNYgE0kf.js";import{C as s,w as te}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as ne,Jr as c,Kn as re,Wn as ie,bi as ae,ka as oe,ni as se,qn as ce,ui as le,xi as ue}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{CN as de,NM as fe,UP as pe,ZB as me}from"./@salutejs/plasma-icons-BFWXr-gD.js";import{n as he}from"./icons-CjvhK2Uf.js";import"./color-C4YDvKZV.js";import{n as ge,t as l}from"./TableTabs-UdG87DRt.js";import{i as _e,r as ve}from"./TableCanvas-Iz66_hBx.js";import{_ as ye,a as be,c as xe,l as Se,o as Ce}from"./tableDemo-DnxfOPB0.js";import{n as we,t as u}from"./DocPair-t3rbUkPR.js";var Te=t({Anatomy:()=>V,Counters:()=>Z,EmptyTab:()=>J,Loading:()=>q,Overview:()=>M,PairCount:()=>G,PairDuplicate:()=>$,PairNarrow:()=>Q,PairSlot:()=>R,Placement:()=>I,Sizes:()=>U,Switching:()=>X,__namedExportsOrder:()=>Fe,default:()=>Ee}),d,f,Ee,p,m,h,g,_,v,y,b,x,S,C,w,T,E,De,D,O,Oe,k,A,j,M,N,P,ke,F,I,L,R,z,B,V,H,U,W,G,K,q,Ae,J,Y,je,Me,X,Ne,Pe,Z,Q,$,Fe;function Ie(){return(Ie=e((()=>{ne(),ue(),ce(),o(),i(),_e(),ge(),le(),he(),te(),d=n(),we(),Ce(),f=r(),Ee={title:`Organisms/TableCanvas/Для дизайнеров/Таблица/Табы над таблицей`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},p={id:`all`,label:`Все`},m={id:`draft`,label:`Черновики`,statuses:[`Черновик`]},h={id:`review`,label:`На согласовании`,statuses:[`На согласовании`]},g={id:`approved`,label:`Согласованные`,statuses:[`Согласована`]},_={id:`rejected`,label:`Отклонённые`,statuses:[`Отклонена`]},v=[p,m,h,g,_],y=[p,{id:`active`,label:`В работе`,statuses:[`Черновик`,`На согласовании`]},{id:`closed`,label:`Закрытые`,statuses:[`Согласована`,`Отклонена`]}],b=({statuses:e},t=Se)=>e?t.filter(({status:t})=>e.includes(t)):t,x=e=>`Сумма: ${e.reduce((e,{amount:t})=>e+t,0).toLocaleString(`ru-RU`)} ₽`,S=(...e)=>xe.filter(({key:t})=>e.includes(t)),C=e=>e.map(e=>e.key===`supplier`?{...e,width:void 0}:e),w=({statuses:e})=>S(`number`,`supplier`,e?.length===1?`department`:`status`,`amount`,`dueDate`),T=e=>C(w(e)),E=(e,t=`accent`)=>(0,f.jsx)(ae,{size:`xs`,view:t,count:e,maxCount:99}),De=41,{height:D}=be([],9),O={containerStyle:{height:D+De},controlBlock:{massActionPanel:{buttons:[],show:!1}},searching:{enabled:!0},rowSize:{showInControl:!0,default:`medium`}},Oe=({rows:e,columns:t,config:n})=>(0,f.jsx)(ve,{tableConfig:{...ye,containerStyle:{height:D},...n},columnConfig:t,rows:e}),k=({sections:e,active:t=e[0]?.id??``,columns:n,config:r,rows:ee=b,right:i,tab:a,keepTables:o=!1})=>{let[s,te]=(0,d.useState)(t),ne=e.find(({id:e})=>e===s);return(0,f.jsx)(l,{activeTabIdState:[s,te],rightSlot:ne&&i?.(ne),tabs:e.map(e=>({tabId:e.id,label:e.label,...a?.(ee(e),e)})),children:e.map(e=>(0,f.jsx)(l.TabPanel,{tabId:e.id,unmountOnClose:!o,children:(0,f.jsx)(Oe,{rows:ee(e),columns:typeof n==`function`?n(e):n,config:typeof r==`function`?r(e):r})},e.id))})},A=({max:e,children:t})=>(0,f.jsx)(`div`,{style:{maxWidth:e},children:t}),j=e=>({contentRight:E(e.length)}),M={name:`Реестр заявок с табами по статусу`,render:()=>(0,f.jsx)(A,{max:860,children:(0,f.jsx)(k,{sections:v,columns:T,config:O,tab:j})})},N=C(S(`number`,`supplier`,`amount`)),P=C(S(`number`,`supplier`,`status`)),ke={padding:16,borderRadius:12,border:`1px solid ${s.outlineSolidPrimary}`,backgroundColor:s.surfaceSolidCard},F={display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(340px, 1fr))`,gap:16},I={name:`Табы под заголовком и вместо заголовка`,render:()=>(0,f.jsxs)(`div`,{style:F,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(c,{style:{marginBottom:8},children:`Под заголовком`}),(0,f.jsxs)(`div`,{style:ke,children:[(0,f.jsx)(se,{style:{marginBottom:12},children:`Заявки на закупку`}),(0,f.jsx)(k,{sections:y,columns:P,config:O})]})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(c,{style:{marginBottom:8},children:`Вместо заголовка`}),(0,f.jsx)(`div`,{style:ke,children:(0,f.jsx)(k,{sections:y,columns:P,config:O})})]})]})},L=[m,_],R={name:`Пара: место справа от табов`,render:()=>(0,f.jsx)(u,{goodText:`Справа число по табу`,badText:`Справа главная кнопка`,good:(0,f.jsx)(k,{sections:L,columns:N,right:e=>(0,f.jsx)(c,{children:x(b(e))})}),bad:(0,f.jsx)(k,{sections:L,columns:N,right:()=>(0,f.jsx)(oe,{size:`xs`,view:`accent`,text:`Добавить`})})})},z=({size:e,tabs:t})=>{let[n,r]=(0,d.useState)(t[0]?.tabId??``);return(0,f.jsx)(`div`,{style:{borderBottom:`1px solid ${s.outlineSolidPrimary}`},children:(0,f.jsx)(l,{size:e,tabs:t,activeTabIdState:[n,r]})})},B=({text:e,children:t})=>(0,f.jsxs)(`div`,{children:[(0,f.jsx)(c,{style:{marginBottom:8},children:e}),t]}),V={name:`Из чего состоит таб`,render:()=>(0,f.jsx)(A,{max:640,children:(0,f.jsxs)(`div`,{style:{display:`grid`,gap:24},children:[(0,f.jsx)(B,{text:`Только текст`,children:(0,f.jsx)(z,{tabs:[{tabId:`in`,label:`Входящие`},{tabId:`out`,label:`Исходящие`}]})}),(0,f.jsx)(B,{text:`Текст и счётчик`,children:(0,f.jsx)(z,{tabs:[{tabId:`all`,label:`Все`,contentRight:E(245)},{tabId:`active`,label:`Активные`,contentRight:E(189)},{tabId:`archive`,label:`Архив`,contentRight:E(56)}]})}),(0,f.jsx)(B,{text:`Иконка, текст и счётчик`,children:(0,f.jsx)(z,{tabs:[{tabId:`all`,label:`Все`,contentLeft:(0,f.jsx)(fe,{size:`s`,color:`inherit`}),contentRight:E(24)},{tabId:`draft`,label:`Черновики`,contentLeft:(0,f.jsx)(de,{size:`s`,color:`inherit`}),contentRight:E(6)},{tabId:`review`,label:`На согласовании`,contentLeft:(0,f.jsx)(me,{size:`s`,color:`inherit`}),contentRight:E(6)},{tabId:`approved`,label:`Согласованные`,contentLeft:(0,f.jsx)(pe,{size:`s`,color:`inherit`}),contentRight:E(10)}]})}),(0,f.jsx)(B,{text:`Красный счётчик`,children:(0,f.jsx)(z,{tabs:[{tabId:`all`,label:`Все`,contentRight:E(245)},{tabId:`intime`,label:`В срок`,contentRight:E(237)},{tabId:`late`,label:`Просроченные`,contentRight:E(8,`negative`)}]})}),(0,f.jsx)(B,{text:`Недоступный таб`,children:(0,f.jsx)(z,{tabs:[{tabId:`plan`,label:`План`},{tabId:`fact`,label:`Факт`,disabled:!0}]})})]})})},H=y.map(e=>({tabId:e.id,label:e.label,...j(b(e))})),U={name:`Размеры табов`,render:()=>(0,f.jsxs)(`div`,{style:F,children:[(0,f.jsx)(B,{text:`S`,children:(0,f.jsx)(z,{tabs:H})}),(0,f.jsx)(B,{text:`XS`,children:(0,f.jsx)(z,{size:`xs`,tabs:H})})]})},W=(...e)=>e.map(e=>({tabId:e,label:e})),G={name:`Пара: сколько табов`,render:()=>(0,f.jsx)(u,{goodText:`Несколько крупных разделов`,badText:`Много мелких разделов`,good:(0,f.jsx)(z,{tabs:W(`Все`,`В работе`,`Закрытые`)}),bad:(0,f.jsx)(z,{tabs:W(`Все`,`Черновики`,`На проверке`,`На согласовании`,`На доработке`,`Согласованные`,`Отклонённые`,`Архив`)})})},K=[p,h,g],q={name:`Таб загружается`,render:()=>(0,f.jsx)(A,{max:780,children:(0,f.jsx)(k,{sections:K,active:g.id,columns:T,config:e=>({...O,isLoading:{boolean:e===g,skeletonRowsCount:6}})})})},Ae={id:`archive`,label:`Архив`,statuses:[]},J={name:`Пустой таб`,render:()=>(0,f.jsx)(A,{max:780,children:(0,f.jsx)(k,{sections:[...y,Ae],active:Ae.id,columns:T,config:{...O,emptyState:{enabled:!0,size:`m`,variant:`no-content`,title:`Нет архивных заявок`,subtitle:`Здесь появятся заявки, закрытые больше года назад`}},tab:j})})},Y=`reset`,je=`keep`,Me=()=>{let[e,t]=(0,d.useState)(Y);return(0,f.jsxs)(A,{max:780,children:[(0,f.jsx)(a,{defaultSelected:[Y],children:(0,f.jsx)(ie,{hasBackground:!0,size:`s`,style:{marginBottom:16},children:[{value:Y,label:`Таблица открывается заново`},{value:je,label:`Таблица сохраняется`}].map(({value:e,label:n})=>(0,f.jsx)(re,{view:`secondary`,size:`s`,value:e,label:n,customHandleSelect:()=>t(e)},e))})}),(0,f.jsx)(k,{sections:[p,g],columns:w,config:{...O,columnsControl:{enable:!0}},keepTables:e===je},e)]})},X={name:`Что остаётся после смены таба`,render:()=>(0,f.jsx)(Me,{})},Ne=1500,Pe=()=>{let[e,t]=(0,d.useState)(Se),[n,r]=(0,d.useState)(!1),i=(0,d.useState)(()=>new Set([`3`,`8`])),[a,o]=i,s=(0,d.useRef)();(0,d.useEffect)(()=>()=>clearTimeout(s.current),[]);let te=()=>{r(!0),s.current=setTimeout(()=>{t(e=>e.map(e=>a.has(e.id)?{...e,status:`На согласовании`}:e)),o(new Set),r(!1)},Ne)};return(0,f.jsx)(A,{max:780,children:(0,f.jsx)(k,{sections:[p,m,h],active:m.id,columns:T,rows:t=>b(t,e),config:e=>({controlBlock:{show:!1,massActionPanel:{buttons:e===m?[{type:`button`,text:`На согласование`,view:`secondary`,onClick:te}]:[],...e!==m&&{show:!1}}},...e===m&&{selecting:{state:i,rowKeyGetter:e=>e.id}}}),tab:(e,t)=>n&&t!==p?{contentRight:(0,f.jsx)(ee,{width:20,height:16,roundness:250})}:j(e)})})},Z={name:`Счётчики после массового действия`,render:()=>(0,f.jsx)(Pe,{})},Q={name:`Пара: табы на узком экране`,render:()=>(0,f.jsx)(u,{goodText:`Только табы, есть стрелки`,badText:`Показатели обрезают табы`,good:(0,f.jsx)(k,{sections:v,active:h.id,columns:N,tab:j}),bad:(0,f.jsx)(k,{sections:v,active:h.id,columns:N,tab:j,right:e=>(0,f.jsx)(c,{children:x(b(e))})})})},$={name:`Пара: табы и колонка «Статус»`,render:()=>(0,f.jsx)(u,{goodText:`Статус виден в табе`,badText:`Колонка повторяет таб`,good:(0,f.jsx)(k,{sections:K,active:g.id,columns:e=>e===p?P:N}),bad:(0,f.jsx)(k,{sections:K,active:g.id,columns:C(S(`number`,`supplier`,`status`))})})},Fe=[`Overview`,`Placement`,`PairSlot`,`Anatomy`,`Sizes`,`PairCount`,`Loading`,`EmptyTab`,`Switching`,`Counters`,`PairNarrow`,`PairDuplicate`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с табами по статусу',
  render: () => <Width max={860}>
      <Sections sections={BY_STATUS} columns={stretchColumns} config={toolsConfig} tab={withCount} />
    </Width>
}`,...M.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Табы под заголовком и вместо заголовка',
  render: () => <div style={grid}>
      <div>
        <BodyS style={{
        marginBottom: 8
      }}>Под заголовком</BodyS>
        <div style={card}>
          <H3 style={{
          marginBottom: 12
        }}>Заявки на закупку</H3>
          <Sections sections={BY_STAGE} columns={stageColumns} config={toolsConfig} />
        </div>
      </div>
      <div>
        <BodyS style={{
        marginBottom: 8
      }}>Вместо заголовка</BodyS>
        <div style={card}>
          <Sections sections={BY_STAGE} columns={stageColumns} config={toolsConfig} />
        </div>
      </div>
    </div>
}`,...I.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Пара: место справа от табов',
  render: () => <DocPair goodText="Справа число по табу" badText="Справа главная кнопка" good={<Sections sections={TWO_SECTIONS} columns={shortColumns} right={section => <BodyS>{sumOf(rowsOf(section))}</BodyS>} />} bad={<Sections sections={TWO_SECTIONS} columns={shortColumns} right={() => <Button size="xs" view="accent" text="Добавить" />} />} />
}`,...R.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Из чего состоит таб',
  render: () => <Width max={640}>
      <div style={{
      display: 'grid',
      gap: 24
    }}>
        <Labeled text="Только текст">
          <Strip tabs={[{
          tabId: 'in',
          label: 'Входящие'
        }, {
          tabId: 'out',
          label: 'Исходящие'
        }]} />
        </Labeled>
        <Labeled text="Текст и счётчик">
          <Strip tabs={[{
          tabId: 'all',
          label: 'Все',
          contentRight: count(245)
        }, {
          tabId: 'active',
          label: 'Активные',
          contentRight: count(189)
        }, {
          tabId: 'archive',
          label: 'Архив',
          contentRight: count(56)
        }]} />
        </Labeled>
        <Labeled text="Иконка, текст и счётчик">
          <Strip tabs={[{
          tabId: 'all',
          label: 'Все',
          contentLeft: <IconFileStackOutline size="s" color="inherit" />,
          contentRight: count(24)
        }, {
          tabId: 'draft',
          label: 'Черновики',
          contentLeft: <IconEditOutline size="s" color="inherit" />,
          contentRight: count(6)
        }, {
          tabId: 'review',
          label: 'На согласовании',
          contentLeft: <IconClockCircleOutline size="s" color="inherit" />,
          contentRight: count(6)
        }, {
          tabId: 'approved',
          label: 'Согласованные',
          contentLeft: <IconDoneCircleOutline size="s" color="inherit" />,
          contentRight: count(10)
        }]} />
        </Labeled>
        <Labeled text="Красный счётчик">
          <Strip tabs={[{
          tabId: 'all',
          label: 'Все',
          contentRight: count(245)
        }, {
          tabId: 'intime',
          label: 'В срок',
          contentRight: count(237)
        }, {
          tabId: 'late',
          label: 'Просроченные',
          contentRight: count(8, 'negative')
        }]} />
        </Labeled>
        <Labeled text="Недоступный таб">
          <Strip tabs={[{
          tabId: 'plan',
          label: 'План'
        }, {
          tabId: 'fact',
          label: 'Факт',
          disabled: true
        }]} />
        </Labeled>
      </div>
    </Width>
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Размеры табов',
  render: () => <div style={grid}>
      <Labeled text="S">
        <Strip tabs={sizeTabs} />
      </Labeled>
      <Labeled text="XS">
        <Strip size="xs" tabs={sizeTabs} />
      </Labeled>
    </div>
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Пара: сколько табов',
  render: () => <DocPair goodText="Несколько крупных разделов" badText="Много мелких разделов" good={<Strip tabs={textTabs('Все', 'В работе', 'Закрытые')} />} bad={<Strip tabs={textTabs('Все', 'Черновики', 'На проверке', 'На согласовании', 'На доработке', 'Согласованные', 'Отклонённые', 'Архив')} />} />
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Таб загружается',
  render: () => <Width max={780}>
      <Sections sections={threeTabs} active={APPROVED.id} columns={stretchColumns} config={section => ({
      ...toolsConfig,
      isLoading: {
        boolean: section === APPROVED,
        skeletonRowsCount: 6
      }
    })} />
    </Width>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Пустой таб',
  render: () => <Width max={780}>
      <Sections sections={[...BY_STAGE, ARCHIVE]} active={ARCHIVE.id} columns={stretchColumns} config={{
      ...toolsConfig,
      emptyState: {
        enabled: true,
        size: 'm',
        variant: 'no-content',
        title: 'Нет архивных заявок',
        subtitle: 'Здесь появятся заявки, закрытые больше года назад'
      }
    }} tab={withCount} />
    </Width>
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Что остаётся после смены таба',
  render: () => <SwitchingTable />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Счётчики после массового действия',
  render: () => <CountersTable />
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Пара: табы на узком экране',
  render: () => <DocPair goodText="Только табы, есть стрелки" badText="Показатели обрезают табы" good={<Sections sections={BY_STATUS} active={REVIEW.id} columns={shortColumns} tab={withCount} />} bad={<Sections sections={BY_STATUS} active={REVIEW.id} columns={shortColumns} tab={withCount} right={section => <BodyS>{sumOf(rowsOf(section))}</BodyS>} />} />
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Пара: табы и колонка «Статус»',
  render: () => <DocPair goodText="Статус виден в табе" badText="Колонка повторяет таб" good={<Sections sections={threeTabs} active={APPROVED.id} columns={section => section === ALL ? stageColumns : shortColumns} />} bad={<Sections sections={threeTabs} active={APPROVED.id} columns={stretch(columnsOf('number', 'supplier', 'status'))} />} />
}`,...$.parameters?.docs?.source}}}})))()}export{M as a,Q as c,U as d,X as f,q as i,R as l,Ie as m,Z as n,G as o,Te as p,J as r,$ as s,V as t,I as u};