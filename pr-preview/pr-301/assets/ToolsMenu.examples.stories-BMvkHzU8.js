import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Js as i,Ys as a,el as o,tl as s}from"./vendor-BNYgE0kf.js";import{a as c,o as l}from"./styled-components-DgylYlVj.js";import{C as ee,w as u}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Jr as d,Kn as te,Wn as ne,in as re,qn as ie,rn as ae,ui as oe}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{DL as se,Lh as ce,Ur as f,YQ as le,Yg as ue,Zy as de,aP as p,d$ as m,ds as fe,ji as pe,kc as me,pj as he,qD as ge,qP as _e,zo as ve}from"./@salutejs/plasma-icons-BFWXr-gD.js";import{n as ye}from"./icons-CjvhK2Uf.js";import"./color-C4YDvKZV.js";import{n as be,t as xe}from"./TableTabs-UdG87DRt.js";import{I as Se,L as Ce,i as we,r as h}from"./TableCanvas-CChXTye_.js";import{_ as g,a as Te,c as Ee,l as _,o as De}from"./tableDemo-ChSgpYge.js";import{n as Oe,t as ke}from"./DocPair-t3rbUkPR.js";var Ae=t({Collapsing:()=>Z,Editing:()=>U,HideOnEdit:()=>q,Narrow:()=>$,Order:()=>W,Overview:()=>V,PairExtra:()=>G,Sizes:()=>Q,Titles:()=>J,__namedExportsOrder:()=>qe,default:()=>je}),v,y,je,b,x,S,C,w,T,E,D,O,k,A,j,M,Me,N,Ne,Pe,P,F,Fe,I,Ie,L,Le,Re,R,z,B,ze,Be,V,Ve,H,U,He,W,G,K,q,J,Y,Ue,X,We,Ge,Z,Q,Ke,$,qe;function Je(){return(Je=e((()=>{ie(),s(),Ce(),we(),be(),re(),i(),oe(),ye(),u(),v=n(),c(),Oe(),De(),y=r(),je={title:`Organisms/TableCanvas/Для дизайнеров/Управление и инструменты/Тулз-меню`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},b=`Заявки на закупку`,x=41,S=(e,t)=>Te([],e,{extraHeight:t}).height,C=()=>void 0,w=e=>e.id,T=`Всего ${_.reduce((e,{amount:t})=>e+t,0).toLocaleString(`ru-RU`)} ₽`,E=Ee.filter(({key:e})=>e!==`department`).map(e=>({...e,...e.key===`supplier`&&{width:void 0},...e.key===`amount`&&{editingCell:{component:`inputNumber`}}})),D={massActionPanel:{buttons:[],show:!1}},O={showInControl:!0,default:`medium`},k={text:`Загрузить`,tooltipText:`Загрузить`,contentLeft:(0,y.jsx)(f,{color:`inherit`}),dropdownIconRender:()=>(0,y.jsx)(f,{size:`xs`,color:`inherit`})},A={text:`Выгрузить`,tooltipText:`Выгрузить`,contentLeft:(0,y.jsx)(p,{color:`inherit`}),dropdownIconRender:()=>(0,y.jsx)(p,{size:`xs`,color:`inherit`})},j={value:`own`,label:`Своя кнопка продукта`,Icon:me,onClick:C},M={value:`refresh`,label:`Обновить`,Icon:ue,onClick:C},Me={value:`add-column`,label:`Добавить столбец`,Icon:fe,onClick:C,dividerLeft:!0},N={value:`add-row`,label:`Добавить строку`,Icon:ve,onClick:C},Ne=e=>(0,y.jsx)(`span`,{style:{display:`inline-flex`,visibility:e?`visible`:`hidden`},children:(0,y.jsx)(_e,{size:`s`,color:ee.textInfo})}),Pe=({hint:e,ButtonIcon:t,modes:n,isSmall:r})=>{let[i,a]=(0,v.useState)(n[0]);return(0,y.jsx)(Se,{icon:(0,y.jsx)(t,{size:r?`xs`:`s`,color:`inherit`}),iconTooltip:e,size:r?`s`:`m`,onIconClick:()=>a(e=>e===n[0]?n[1]:n[0]),items:n.map(e=>({value:e,label:e,contentLeft:Ne(e===i)})),onItemSelect:({value:e})=>a(String(e))})},P=(e,{hint:t,ButtonIcon:n,...r})=>({value:e,CustomIconRender:()=>(0,y.jsx)(Pe,{hint:t,ButtonIcon:n,...r}),details:{type:`select`,label:t,icon:(0,y.jsx)(n,{size:`s`,color:`inherit`}),value:r.modes[0],options:r.modes.map(e=>({value:e,label:e})),onChange:C}}),F=e=>P(`wrap`,{hint:`Перенос текста в ячейках`,ButtonIcon:m,modes:[`Обрезать текст`,`Переносить по словам`],isSmall:e}),Fe=e=>P(`tree`,{hint:`Тип иерархии`,ButtonIcon:pe,modes:[`Древовидная иерархия`,`Табличная иерархия`],isSmall:e}),I=F(!1),Ie=F(!0),L=Fe(!0),Le=Ee.map(e=>({...e,...[`department`,`status`].includes(e.key)&&{rowsGrouping:{columnGroupLabel:String(e.name)}}})),Re=l.div`
  > * {
    min-height: 0 !important;
    overflow: visible !important;
  }

  .rdg-table-sidebar-layout {
    height: 0 !important;
    min-height: 0 !important;
    overflow: visible !important;
  }

  /* Подсказки кнопок рисуются внутри области таблицы, поэтому прячем только саму сетку */
  .gdg-table {
    display: none !important;
  }

  [role='button'][aria-expanded] {
    cursor: default !important;
  }
`,R=({size:e=`m`,width:t,buttons:n=[],icons:r=[],keyText:i=!1,grouping:a=!1,search:o=!1,pin:s=!1,system:c=!0,config:l={}})=>{let ee=(0,v.useState)([]),u=(0,v.useState)(!1);return(0,y.jsx)(Re,{style:{maxWidth:t},children:(0,y.jsx)(h,{tableConfig:{...g,rowSize:c?O:g.rowSize,fullScreenEnabled:c&&{state:u},containerStyle:{height:`auto`},searching:{enabled:o},columnsControl:{enable:s},...i&&{keyText:{showInControl:!0,controlBlock:{},sidebar:{}}},...a&&{rowsGrouping:{rowKeyGetter:w,groupByState:ee}},controlBlock:{...D,size:e,rightSideInner:n,customFeatures:[...r].reverse()},...l,collapsing:{collapsedState:[!u[0],C],...l.collapsing}},columnConfig:Le,rows:_})})},z=({text:e,children:t})=>(0,y.jsxs)(`div`,{children:[(0,y.jsx)(d,{style:{marginBottom:8},children:e}),t]}),B=({children:e})=>(0,y.jsx)(`div`,{style:{display:`grid`,gap:20,gridTemplateColumns:`100%`},children:e}),ze=()=>{let e=(0,v.useState)(!1),[t,n]=(0,v.useState)(_),[r,i]=(0,v.useState)(_);return{rows:t,editing:{enabled:e,rowKeyGetter:w,onRowsChange:e=>n(t=>t.map(t=>e.find(({id:e})=>e===t.id)??t)),onSave:e=>{i(t),e()},onCancel:e=>{n(r),e()}},isEditing:e[0]}},Be=()=>{let{rows:e,editing:t,isEditing:n}=ze(),[r,i]=(0,v.useState)(!1),{showToast:o}=a(),s=()=>{i(!0),setTimeout(()=>i(!1),1200)};return(0,y.jsx)(h,{tableConfig:{...g,containerStyle:{height:S(10,x)},rowSize:O,fullScreenEnabled:!0,searching:{enabled:!0},columnsControl:{enable:!0,reorderingHeader:!1},isLoading:r,editing:t,controlBlock:{...D,rightSideInner:n?[]:[{...A,onClick:()=>o({text:`Файл с заявками готовится`,position:`top`,timeout:3e3,fade:!1})}],customFeatures:n?[]:[{...M,onClick:s}]}},columnConfig:E,rows:e})},V={name:`Реестр заявок с тулз-меню`,render:()=>(0,y.jsx)(ae,{children:(0,y.jsx)(`div`,{style:{maxWidth:860},children:(0,y.jsx)(Be,{})})})},Ve=()=>(0,y.jsx)(`div`,{style:{display:`flex`},children:[{hint:`Отменить действие`,HintIcon:m},{hint:`Вернуть действие`,HintIcon:le}].map(({hint:e,HintIcon:t})=>(0,y.jsx)(Se,{icon:(0,y.jsx)(t,{size:`xs`,color:`inherit`}),iconTooltip:e,size:`s`,onIconClick:C,items:[{value:`last`,label:`Изменение суммы, ЗК-1003`}],onItemSelect:C},e))}),H=({isOn:e,isPivot:t=!1})=>{let n=(0,v.useState)(e);return(0,y.jsx)(R,{size:t?`xs`:`m`,search:!0,config:{editing:{enabled:n,rowKeyGetter:w,onRowsChange:C,...t&&{editModeLeftSlot:(0,y.jsx)(Ve,{})}}}})},U={name:`Левая часть: просмотр и редактирование`,render:()=>(0,y.jsxs)(B,{children:[(0,y.jsx)(z,{text:`Плоская таблица, просмотр`,children:(0,y.jsx)(H,{isOn:!1})}),(0,y.jsx)(z,{text:`Плоская таблица, редактирование`,children:(0,y.jsx)(H,{isOn:!0})}),(0,y.jsx)(z,{text:`Сводная таблица, редактирование`,children:(0,y.jsx)(H,{isOn:!0,isPivot:!0})})]})},He=[{title:`С подписью`,items:[[f,`Загрузить`],[p,`Выгрузить`],[ge,`Ключ-текст`],[se,`Группировать`]]},{title:`Данные`,items:[[me,`Своя кнопка`],[ue,`Обновить`],[m,`Перенос текста`]]},{title:`Строки и столбцы`,items:[[fe,`Добавить столбец`],[ve,`Добавить строку`],[pe,`Тип иерархии`],[de,`Закрепить`]]},{title:`Вид`,items:[[ce,`Размер строки`],[he,`На весь экран`]]}],W={name:`Порядок кнопок справа и их названия`,render:()=>(0,y.jsxs)(B,{children:[(0,y.jsx)(z,{text:`Плоская таблица`,children:(0,y.jsx)(R,{buttons:[k,A],keyText:!0,grouping:!0,icons:[j,M,I,{...N,dividerLeft:!0}],pin:!0})}),(0,y.jsx)(z,{text:`Сводная таблица`,children:(0,y.jsx)(R,{size:`xs`,buttons:[k,A],keyText:!0,grouping:!0,icons:[j,Ie,Me,N,L],pin:!0})}),(0,y.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(180px, 1fr))`,gap:20},children:He.map(({title:e,items:t})=>(0,y.jsxs)(`div`,{style:{display:`grid`,gap:10,alignContent:`start`},children:[(0,y.jsx)(d,{bold:!0,children:e}),t.map(([e,t])=>(0,y.jsxs)(`div`,{style:{display:`flex`,gap:10,alignItems:`center`},children:[(0,y.jsx)(e,{size:`s`,color:`inherit`}),(0,y.jsx)(d,{children:t})]},t))]},e))})]})},G={name:`Пара: только нужные кнопки`,render:()=>(0,y.jsx)(ke,{goodText:`Подписи видны`,badText:`Подписям не хватило места`,good:(0,y.jsx)(R,{buttons:[A],grouping:!0,icons:[M]}),bad:(0,y.jsx)(R,{buttons:[k,A],keyText:!0,grouping:!0,icons:[j,M,I]})})},K=({startsEditing:e})=>{let t=(0,v.useState)(e),[n]=t;return(0,y.jsx)(R,{buttons:n?[]:[k,A],icons:n?[N]:[M],keyText:!0,grouping:!n,pin:!n,config:{editing:{enabled:t,rowKeyGetter:w,onRowsChange:C}}})},q={name:`Кнопки в просмотре и в редактировании`,render:()=>(0,y.jsxs)(B,{children:[(0,y.jsx)(z,{text:`Просмотр`,children:(0,y.jsx)(K,{startsEditing:!1})}),(0,y.jsx)(z,{text:`Редактирование`,children:(0,y.jsx)(K,{startsEditing:!0})})]})},J={name:`Где стоит заголовок таблицы`,render:()=>(0,y.jsxs)(B,{children:[(0,y.jsx)(z,{text:`Над тулз-меню`,children:(0,y.jsx)(R,{search:!0,buttons:[A],config:{collapsing:{titleText:b,collapseButtonPlacement:`above`,collapseButtonAboveRightSlot:(0,y.jsx)(d,{children:T})}}})}),(0,y.jsx)(z,{text:`Внутри тулз-меню`,children:(0,y.jsx)(R,{search:!0,buttons:[A],config:{collapsing:{titleText:b}}})})]})},Y=`above`,Ue=[{value:`above`,label:`Над тулз-меню`},{value:`tabs`,label:`Над табами`},{value:`inside`,label:`Внутри тулз-меню`}],X=[{tabId:`all`,label:`Все`},{tabId:`Черновик`,label:`Черновики`},{tabId:`Согласована`,label:`Согласованные`}],We=({place:e})=>{let t=(0,v.useState)(!1),[n,r]=(0,v.useState)(`all`),[i]=t,a=(0,y.jsx)(h,{tableConfig:{...g,containerStyle:{height:S(9,e===`above`?82:x)},rowSize:O,searching:{enabled:!0},controlBlock:{...D,rightSideInner:[A],show:e!==`above`||!i},...e!==`tabs`&&{collapsing:{enableCollapse:!0,collapsedState:t,collapseText:b,expandText:b,collapseButtonPlacement:e,collapseButtonAboveRightSlot:(0,y.jsx)(d,{children:T})}}},columnConfig:E,rows:_.filter(({status:e})=>n===`all`||e===n)});return e===`tabs`?(0,y.jsx)(xe,{tabs:X,activeTabIdState:[n,r],collapsing:{enabled:!0,collapsedState:t,collapseText:b,expandText:b,rightSlot:(0,y.jsx)(d,{children:T})},children:X.map(e=>(0,y.jsx)(xe.TabPanel,{tabId:e.tabId,children:a},e.tabId))}):a},Ge=()=>{let[e,t]=(0,v.useState)(Y);return(0,y.jsxs)(`div`,{style:{maxWidth:860},children:[(0,y.jsx)(o,{defaultSelected:[Y],children:(0,y.jsx)(ne,{hasBackground:!0,size:`s`,style:{marginBottom:16},children:Ue.map(({value:e,label:n})=>(0,y.jsx)(te,{view:`secondary`,size:`s`,value:e,label:n,customHandleSelect:()=>t(e)},e))})}),(0,y.jsx)(We,{place:e},e)]})},Z={name:`Сворачивание таблицы`,render:()=>(0,y.jsx)(Ge,{})},Q={name:`Размеры S и XS`,render:()=>(0,y.jsxs)(B,{children:[(0,y.jsx)(z,{text:`Плоская таблица, S`,children:(0,y.jsx)(R,{search:!0,buttons:[A],icons:[M],pin:!0})}),(0,y.jsx)(z,{text:`Сводная таблица, XS`,children:(0,y.jsx)(R,{size:`xs`,search:!0,buttons:[A],icons:[L],pin:!0})})]})},Ke=[[`Всё помещается`,760],[`Подписей нет, остались иконки`,600],[`Лишнее в списке под тремя точками`,400]],$={name:`Тулз-меню на узком экране`,render:()=>(0,y.jsx)(B,{children:Ke.map(([e,t])=>(0,y.jsx)(z,{text:e,children:(0,y.jsx)(R,{width:t,search:!0,buttons:[A],keyText:!0,icons:[M],pin:!0})},e))})},qe=[`Overview`,`Editing`,`Order`,`PairExtra`,`HideOnEdit`,`Titles`,`Collapsing`,`Sizes`,`Narrow`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с тулз-меню',
  render: () => <ToastProvider>
      <div style={{
      maxWidth: 860
    }}>
        <RegistryTable />
      </div>
    </ToastProvider>
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Левая часть: просмотр и редактирование',
  render: () => <Stack>
      <Captioned text="Плоская таблица, просмотр">
        <EditStrip isOn={false} />
      </Captioned>
      <Captioned text="Плоская таблица, редактирование">
        <EditStrip isOn />
      </Captioned>
      <Captioned text="Сводная таблица, редактирование">
        <EditStrip isOn isPivot />
      </Captioned>
    </Stack>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Порядок кнопок справа и их названия',
  render: () => <Stack>
      <Captioned text="Плоская таблица">
        <Strip buttons={[upload, download]} keyText grouping icons={[own, refresh, wrap, {
        ...addRow,
        dividerLeft: true
      }]} pin />
      </Captioned>
      <Captioned text="Сводная таблица">
        <Strip size="xs" buttons={[upload, download]} keyText grouping icons={[own, wrapSmall, addColumn, addRow, treeSmall]} pin />
      </Captioned>
      <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
      gap: 20
    }}>
        {LEGEND.map(({
        title,
        items
      }) => <div key={title} style={{
        display: 'grid',
        gap: 10,
        alignContent: 'start'
      }}>
            <BodyS bold>{title}</BodyS>
            {items.map(([ItemIcon, name]) => <div key={name} style={{
          display: 'flex',
          gap: 10,
          alignItems: 'center'
        }}>
                <ItemIcon size="s" color="inherit" />
                <BodyS>{name}</BodyS>
              </div>)}
          </div>)}
      </div>
    </Stack>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Пара: только нужные кнопки',
  render: () => <DocPair goodText="Подписи видны" badText="Подписям не хватило места" good={<Strip buttons={[download]} grouping icons={[refresh]} />} bad={<Strip buttons={[upload, download]} keyText grouping icons={[own, refresh, wrap]} />} />
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Кнопки в просмотре и в редактировании',
  render: () => <Stack>
      <Captioned text="Просмотр">
        <HideStrip startsEditing={false} />
      </Captioned>
      <Captioned text="Редактирование">
        <HideStrip startsEditing />
      </Captioned>
    </Stack>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Где стоит заголовок таблицы',
  render: () => <Stack>
      <Captioned text="Над тулз-меню">
        <Strip search buttons={[download]} config={{
        collapsing: {
          titleText: TITLE,
          collapseButtonPlacement: 'above',
          collapseButtonAboveRightSlot: <BodyS>{total}</BodyS>
        }
      }} />
      </Captioned>
      <Captioned text="Внутри тулз-меню">
        <Strip search buttons={[download]} config={{
        collapsing: {
          titleText: TITLE
        }
      }} />
      </Captioned>
    </Stack>
}`,...J.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Сворачивание таблицы',
  render: () => <CollapsingSwitch />
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Размеры S и XS',
  render: () => <Stack>
      <Captioned text="Плоская таблица, S">
        <Strip search buttons={[download]} icons={[refresh]} pin />
      </Captioned>
      <Captioned text="Сводная таблица, XS">
        <Strip size="xs" search buttons={[download]} icons={[treeSmall]} pin />
      </Captioned>
    </Stack>
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Тулз-меню на узком экране',
  render: () => <Stack>
      {WIDTHS.map(([text, width]) => <Captioned key={text} text={text}>
          <Strip width={width} search buttons={[download]} keyText icons={[refresh]} pin />
        </Captioned>)}
    </Stack>
}`,...$.parameters?.docs?.source}}}})))()}export{W as a,Q as c,Je as d,$ as i,J as l,U as n,V as o,q as r,G as s,Z as t,Ae as u};