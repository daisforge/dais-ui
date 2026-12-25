import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Ol as i,kl as a}from"./vendor-BNYgE0kf.js";import{a as o,o as s}from"./styled-components-DgylYlVj.js";import{C as c,w as l}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as u,Jr as d,Jt as f,Ut as p,Vt as ee,Xt as te,Yt as ne,di as re,fi as ie,ka as ae,qt as m,ui as oe}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{n as se,t as h}from"./ModalDF-BbhYpTy_.js";import{Li as ce,VL as le,aD as ue,aN as de,hP as fe,qP as pe}from"./@salutejs/plasma-icons-BFWXr-gD.js";import{n as me}from"./icons-CjvhK2Uf.js";import"./color-C4YDvKZV.js";import{n as he,t as ge}from"./EmptyState-8GMEc3cC.js";import{c as _e,o as ve}from"./@daisforge/glide-data-grid-BIBR_m_d.js";import{G as ye,H as be,i as xe,n as Se,r as g,t as Ce}from"./TableCanvas-CChXTye_.js";import{_,a as v,c as we,l as y,n as Te,o as Ee,t as De}from"./tableDemo-ChSgpYge.js";import{i as Oe,r as ke}from"./Notification-CDgNvfSD.js";import{n as Ae,t as je}from"./DocPair-t3rbUkPR.js";var Me=t({Disabled:()=>G,EditMode:()=>Q,Groups:()=>B,Icons:()=>U,Loading:()=>$,Overview:()=>I,PairColumn:()=>z,SingleChoice:()=>q,Submenu:()=>J,Tree:()=>Z,__namedExportsOrder:()=>rt,default:()=>Ne}),b,x,Ne,Pe,S,C,w,T,E,D,O,k,A,j,Fe,M,Ie,Le,Re,N,ze,P,F,I,Be,Ve,L,R,He,Ue,We,z,B,V,H,Ge,Ke,U,W,G,qe,K,q,J,Je,Ye,Y,X,Xe,Z,Ze,Qe,Q,$e,et,tt,nt,$,rt;function it(){return(it=e((()=>{u(),ie(),he(),se(),Oe(),a(),f(),p(),Se(),_e(),xe(),be(),te(),oe(),me(),l(),b=n(),o(),Ae(),Ee(),x=r(),Ne={title:`Organisms/TableCanvas/Для дизайнеров/Строки/Работа со строкой по ПКМ`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},Pe=41,S=`delete`,C=e=>e.map(([e,t])=>({...we.find(t=>t.key===e),width:t})),w=C([[`number`,96],[`supplier`,220],[`amount`,140],[`status`,180],[`dueDate`,130]]),T={value:`open`,label:`Открыть подробно`},E={value:`copy`,label:`Копировать номер`},D={value:S,label:`Удалить строку`,dividerBefore:!0},O={value:`export`,label:`Выгрузить`,items:[`CSV`,`XLSX`,`PDF`].map(e=>({value:`export-${e}`,label:e}))},k=e=>ke({view:`positive`,title:e},4e3),A=({number:e})=>{navigator.clipboard?.writeText(e).catch(()=>void 0),k(`Номер ${e} скопирован`)},j=(e,t)=>k(`Здесь начнётся выгрузка ${t} в ${e.replace(`export-`,``)}`),Fe=0,M=(e,t)=>{Fe+=1;let n=`row-menu-${Fe}`;ke({id:n,view:`positive`,layout:`horizontal`,title:e,actions:(0,x.jsx)(ae,{text:`Восстановить`,size:`xs`,view:`secondary`,onClick:()=>{t(),i(n)}})},8e3)},Ie=s.div`
  flex: 1;

  > * {
    display: block;
    width: 100%;
  }
`,Le=({hint:e,children:t})=>{let n=ye();return(0,x.jsx)(Ie,{children:(0,x.jsx)(ne,{text:e,placement:`right`,trigger:`hover`,usePortal:!0,hasArrow:!0,maxWidth:`260px`,zIndex:`1100`,frame:n,target:(0,x.jsx)(`div`,{children:t})})})},Re=e=>({value:t,label:n,contentLeft:r,disabled:i})=>{let a=i?e?.(t):void 0;return(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:8,color:t===S?c.textNegative:void 0},children:[r,a?(0,x.jsx)(Le,{hint:a,children:n}):n]})},N=Re(),ze=e=>e===void 0?``:`${e.toLocaleString(`ru-RU`)} ₽`,P=({row:e,onClose:t})=>(0,x.jsx)(h,{opened:e!==void 0,onClose:t,children:(0,x.jsxs)(h.Main,{children:[(0,x.jsx)(h.Header,{title:e?.number,subTitle:e?.supplier}),(0,x.jsx)(h.Content,{children:(0,x.jsx)(`div`,{style:{width:400,display:`grid`,gap:12},children:e&&[[`Подразделение`,e.department],[`Сумма`,ze(e.amount)],[`Срок`,e.dueDate],[`Комментарий`,Te(e)]].map(([e,t])=>(0,x.jsxs)(`div`,{children:[(0,x.jsx)(d,{style:{color:c.textSecondary},children:e}),(0,x.jsx)(d,{children:t})]},e))})})]})}),F=({data:e,visibleRows:t=e.length,getItems:n,hintOf:r})=>{let[i,a]=(0,b.useState)(e),[o,s]=(0,b.useState)(),[c,l]=(0,b.useState)([]),u=(0,b.useMemo)(()=>[...i.filter(({id:e})=>c.includes(e)),...i.filter(({id:e})=>!c.includes(e))],[i,c]),d=e=>{let t=i;a(t=>t.filter(({id:t})=>t!==e.id)),M(`Строка удалена`,()=>a(n=>t.flatMap(t=>t.id===e.id?[e]:n.filter(({id:e})=>e===t.id))))},f=({value:e,items:t},{row:n})=>{let r=String(e);t?.length||(r===`open`&&s(n),r===`copy`&&A(n),r===`pin`&&l(e=>e.includes(n.id)?e.filter(e=>e!==n.id):[...e,n.id]),r===S&&d(n),r.startsWith(`export`)&&j(r,n.number),De.includes(r)&&a(e=>e.map(e=>e.id===n.id?{...e,status:r}:e)))};return(0,x.jsxs)(m,{children:[(0,x.jsx)(g,{tableConfig:{..._,containerStyle:v(w,t),stickyRows:e=>c.includes(e.id),onCellContextMenuDropdown:{type:`dropdown`,getDropdownItems:({row:e})=>n(e,c.includes(e.id)),renderItem:Re(r),onItemSelect:f}},columnConfig:w,rows:u}),(0,x.jsx)(P,{row:o,onClose:()=>s(void 0)})]})},I={name:`Реестр заявок с меню строки по правой кнопке`,render:()=>(0,x.jsx)(F,{data:y,visibleRows:12,getItems:(e,t)=>[T,{...E,dividerBefore:!0},O,{value:`pin`,label:t?`Открепить строку`:`Закрепить строку`,dividerBefore:!0},D]})},Be=s.div`
  > :not([data-floating-ui-portal]) {
    display: none;
  }

  > [data-floating-ui-portal] > div {
    position: static !important;
    transform: none !important;
  }
`,Ve=({items:e,width:t=210})=>{let[n,r]=(0,b.useState)(null),i=(0,b.useMemo)(()=>({current:n}),[n]);return(0,x.jsx)(Be,{ref:r,style:{width:t},children:n&&(0,x.jsx)(re,{alwaysOpened:!0,size:`s`,items:e,listWidth:`${t}px`,portal:i,renderItem:N,children:(0,x.jsx)(`span`,{})})})},L=({items:e})=>(0,x.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:32,padding:8},children:e.map(({label:e,menu:t})=>(0,x.jsxs)(`div`,{children:[e&&(0,x.jsx)(d,{style:{marginBottom:8},children:e}),(0,x.jsx)(Ve,{items:t})]},e??`menu`))}),R=(e,t)=>({current:{cell:[e,t],range:{x:e,y:t,width:1,height:1},rangeStack:[]},columns:ve.empty(),rows:ve.empty()}),He=y.slice(0,9),Ue={key:`actions`,name:``,width:40,renderCell:({theme:e})=>(0,x.jsx)(Ce.Container,{justifyContent:`center`,alignItems:`center`,children:(0,x.jsx)(Ce.Icon,{icon:(0,x.jsx)(fe,{}),size:16,color:e.textDark})})},We=({columnConfig:e,selection:t=R(-1,-1)})=>(0,x.jsx)(g,{tableConfig:{..._,containerStyle:v(e,He.length),cellsSelection:{mode:`cell`,state:(0,b.useState)(t),focusOnStateChange:!1}},columnConfig:e,rows:He}),z={name:`Пара: меню по правой кнопке и старая колонка действий`,render:()=>(0,x.jsx)(je,{goodText:`Действия в меню по правой кнопке`,badText:`Отдельная колонка действий`,good:(0,x.jsxs)(`div`,{style:{position:`relative`,pointerEvents:`none`},children:[(0,x.jsx)(We,{columnConfig:C([[`number`,90],[`supplier`,170],[`amount`,110]]),selection:R(1,2)}),(0,x.jsx)(`div`,{style:{position:`absolute`,left:130,top:133},children:(0,x.jsx)(Ve,{width:180,items:[T,{...E,dividerBefore:!0},{value:`export`,label:`Выгрузить`},D]})})]}),bad:(0,x.jsx)(We,{columnConfig:[Ue,...C([[`number`,84],[`supplier`,160],[`amount`,96]])]})})},B={name:`Порядок групп в меню`,render:()=>(0,x.jsx)(L,{items:[{menu:[T,{value:`edit`,label:`Редактировать`,dividerBefore:!0},{value:`duplicate`,label:`Дублировать`},{value:`above`,label:`Добавить выше`},{value:`below`,label:`Добавить ниже`},{value:`link`,label:`Копировать ссылку`,dividerBefore:!0},{value:`export`,label:`Выгрузить`},{value:`pin`,label:`Закрепить строку`,dividerBefore:!0},D]}]})},V=(0,x.jsx)(`span`,{style:{width:16,flexShrink:0}}),H=e=>[E,{value:`link`,label:`Копировать ссылку`},{value:`export`,label:`Выгрузить`},D].map(t=>({...t,contentLeft:e[t.value]})),Ge=(0,x.jsx)(ce,{size:`xs`,color:`inherit`}),Ke=(0,x.jsx)(le,{size:`xs`,color:`inherit`}),U={name:`Иконки в пунктах меню, три варианта`,render:()=>(0,x.jsx)(L,{items:[{label:`Без иконок`,menu:H({})},{label:`Иконки у всех пунктов`,menu:H({copy:Ke,link:(0,x.jsx)(ue,{size:`xs`,color:`inherit`}),export:(0,x.jsx)(de,{size:`xs`,color:`inherit`}),[S]:Ge})},{label:`Иконки у главных пунктов`,menu:H({copy:Ke,link:V,export:V,[S]:Ge})}]})},W=y.slice(0,10),G={name:`Недоступный пункт с подсказкой`,render:()=>(0,x.jsx)(F,{data:W,hintOf:()=>`Выгрузить можно после согласования`,getItems:({status:e})=>[T,...e===`Согласована`?[]:[{value:`Согласована`,label:`Согласовать`,dividerBefore:!0}],{...E,dividerBefore:!0},e===`Согласована`?O:{value:`export`,label:`Выгрузить`,disabled:!0}]})},qe=(0,x.jsx)(`span`,{style:{display:`flex`,flexShrink:0},children:(0,x.jsx)(pe,{size:`xs`,color:c.textInfo})}),K=e=>De.map(t=>({value:t,label:t,contentLeft:t===e?qe:V})),q={name:`Выбор одного значения с галочкой`,render:()=>(0,x.jsx)(L,{items:[{label:`Значение выбрано`,menu:K(`На согласовании`)},{label:`Пока ничего не выбрано`,menu:K()}]})},J={name:`Подменю в меню строки`,render:()=>(0,x.jsx)(F,{data:W,getItems:({status:e})=>[T,{value:`status`,label:`Изменить статус`,dividerBefore:!0,items:K(e)},{...E,dividerBefore:!0},O,D]})},Je=e=>e.reduce((e,{amount:t})=>e+t,0),Ye=[`Управление делами`,`Маркетинг`,`Служба ИТ`,`Бухгалтерия`].map(e=>{let t=y.slice(0,12).filter(t=>t.department===e).map(e=>({id:e.id,title:e.supplier,number:e.number,amount:e.amount,source:e}));return{id:e,title:e,number:``,amount:Je(t),children:t}}),Y=[{key:`title`,name:`Подразделение / Контрагент`,width:400,subRow:{isColumnWithArrow:!0,keyOfColumnInSubRow:`title`}},{key:`number`,name:`Заявка`,width:160,subRow:{parentKeyAsDefault:!0}},{key:`amount`,name:`Сумма, ₽`,width:200,contentFormat:`number`,subRow:{keyOfColumnInSubRow:`amount`,contentFormat:`number`}}],X=e=>e.map(e=>({...e,amount:Je(e.children??[])})),Xe=()=>{let[e,t]=(0,b.useState)(Ye),[n,r]=(0,b.useState)(),i=(0,b.useState)(()=>new Set([`Управление делами`,`Служба ИТ`])),[a,o]=i,s=e=>o(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}),c=n=>{let r=e.find(({children:e})=>e?.some(({id:e})=>e===n.id))?.id,i=(e.find(({id:e})=>e===r)?.children??e).findIndex(({id:e})=>e===n.id),a=e=>[...e.slice(0,i),n,...e.slice(i)];t(e=>X(e.filter(({id:e})=>e!==n.id).map(e=>({...e,children:e.children?.filter(({id:e})=>e!==n.id)})))),M(n.children?`Строка и вложенные удалены`:`Строка удалена`,()=>t(e=>X(r?e.map(e=>e.id===r?{...e,children:a(e.children??[])}:e):a(e))))},l=(e,n)=>{t(t=>X(t.map(t=>{let r=(t.children??[]).filter(({id:t})=>t!==e.id);return{...t,children:t.id===n?[...r,e]:r}}))),o(e=>new Set([...e,n]))},u=e=>[{value:`toggle`,label:a.has(e.id)?`Свернуть ветку`:`Развернуть ветку`},{...D,label:`Удалить вместе с вложенными (${e.children?.length??0})`}],d=t=>[T,{value:`move`,label:`Переместить в`,dividerBefore:!0,items:e.filter(({children:e})=>!e?.some(({id:e})=>e===t.id)).map(({id:e})=>({value:`move-${e}`,label:e}))},{...E,dividerBefore:!0},D];return(0,x.jsxs)(m,{children:[(0,x.jsx)(g,{tableConfig:{..._,containerStyle:v(Y,10),subRows:{getSubRows:e=>e.children,rowKeyGetter:e=>e.id,expandedIdsState:i},onCellContextMenuDropdown:{type:`dropdown`,getDropdownItems:({row:e})=>e.children?u(e):d(e),renderItem:N,onItemSelect:({value:e},{row:t})=>{let n=String(e);n===`toggle`&&s(t.id),n===`open`&&r(t.source),n===`copy`&&A(t),n===S&&c(t),n.startsWith(`move-`)&&l(t,n.replace(`move-`,``))}}},columnConfig:Y,rows:e}),(0,x.jsx)(P,{row:n,onClose:()=>r(void 0)})]})},Z={name:`Меню родительской и дочерней строки`,render:()=>(0,x.jsx)(Xe,{})},Ze=w.map(e=>e.key===`supplier`?{...e,editingCell:{component:`inputString`}}:e.key===`amount`?{...e,editingCell:{component:`inputNumber`}}:e),Qe=()=>{let e=(0,b.useRef)(null),t=(0,b.useRef)(0),n=(0,b.useRef)(),[r,i]=(0,b.useState)(W),[a,o]=(0,b.useState)(W),[s,c]=(0,b.useState)(),l=(0,b.useState)(!1),[u]=l,d=(0,b.useState)(()=>R(-1,-1)),[,f]=d;(0,b.useEffect)(()=>{if(n.current===void 0)return;let t=n.current;n.current=void 0,f(R(1,t)),e.current?.scrollTo(0,t),e.current?.focus()},[r,f]);let p=(e,a,o)=>{t.current+=1;let s=r.findIndex(({id:t})=>t===e.id)+a,c={id:`new-${t.current}`,supplier:``,department:``,dueDate:``,...o,number:``,status:`Черновик`};i([...r.slice(0,s),c,...r.slice(s)]),n.current=s};return(0,x.jsxs)(m,{children:[(0,x.jsx)(g,{refTable:e,tableConfig:{..._,containerStyle:v(w,W.length,{extraHeight:Pe}),controlBlock:{massActionPanel:{buttons:[],show:!1}},cellsSelection:{mode:`cell`,state:d,focusOnStateChange:!1},editing:{enabled:l,rowKeyGetter:e=>e.id,onRowsChange:e=>i([...e]),onSave:e=>{let t=Math.max(...r.map(e=>Number(e.number.split(`-`)[1]??0))),n=r.filter(e=>e.number||e.supplier||e.amount).map(e=>e.number?e:(t+=1,{...e,number:`ЗК-${t}`}));i(n),o(n),e()},onCancel:e=>{i(a),e()}},onCellContextMenuDropdown:{type:`dropdown`,getDropdownItems:({row:e})=>u?[{value:`duplicate`,label:`Дублировать`},{value:`above`,label:`Добавить выше`},{value:`below`,label:`Добавить ниже`},D]:[T,{...E,disabled:!e.number,dividerBefore:!0},O],renderItem:N,onItemSelect:({value:e,items:t},{row:n})=>{let a=String(e);t?.length||(a===`open`&&c(n),a===`copy`&&A(n),a===`duplicate`&&p(n,1,n),a===`above`&&p(n,0,{}),a===`below`&&p(n,1,{}),a===S&&i(r.filter(({id:e})=>e!==n.id)),a.startsWith(`export`)&&j(a,n.number))}}},columnConfig:Ze,rows:r}),(0,x.jsx)(P,{row:s,onClose:()=>c(void 0)})]})},Q={name:`Меню строки в просмотре и в режиме редактирования`,render:()=>(0,x.jsx)(Qe,{})},$e=[0,1,2].map(e=>({value:`skeleton-${e}`,label:``})),et=()=>(0,x.jsx)(`div`,{style:{width:160},children:(0,x.jsx)(ee,{size:`bodyS`,view:`lighter`})}),tt=`2`,nt=()=>{let e=(0,b.useRef)(!1),t=(0,b.useRef)(0),[n,r]=(0,b.useState)({status:`ready`}),i=n=>{t.current+=1;let i=t.current,a=n.id===tt&&!e.current;a&&(e.current=!0),r({status:`loading`,row:n}),setTimeout(()=>{i===t.current&&r({status:a?`error`:`ready`,row:n})},1200)};return(0,x.jsx)(m,{children:(0,x.jsx)(g,{tableConfig:{..._,containerStyle:v(w,W.length),onCellContextMenuDropdown:{type:`dropdown`,listWidth:`240px`,closeOnSelect:n.status!==`loading`,onOpen:({row:e})=>i(e),getDropdownItems:()=>n.status===`loading`?$e:n.status===`error`?[]:[E,O],renderItem:n.status===`loading`?()=>(0,x.jsx)(et,{}):N,beforeList:n.status===`error`&&(0,x.jsx)(`div`,{style:{padding:8},children:(0,x.jsx)(ge,{size:`s`,variant:`no-content`,title:`Не удалось загрузить меню`,buttons:[{type:`button`,props:{text:`Обновить`,view:`secondary`,onClick:()=>n.row&&i(n.row)}}]})}),onItemSelect:({value:e,items:t},{row:r})=>{t?.length||n.status===`loading`||(e===`copy`?A(r):j(String(e),r.number))}}},columnConfig:w,rows:W})})},$={name:`Загрузка пунктов меню с сервера`,render:()=>(0,x.jsx)(nt,{})},rt=[`Overview`,`PairColumn`,`Groups`,`Icons`,`Disabled`,`SingleChoice`,`Submenu`,`Tree`,`EditMode`,`Loading`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с меню строки по правой кнопке',
  render: () => <MenuTable data={purchaseRows} visibleRows={12} getItems={(_, isPinned) => [openItem, {
    ...copyItem,
    dividerBefore: true
  }, exportItem, {
    value: 'pin',
    label: isPinned ? 'Открепить строку' : 'Закрепить строку',
    dividerBefore: true
  }, deleteItem]} />
}`,...I.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Пара: меню по правой кнопке и старая колонка действий',
  render: () => <DocPair goodText="Действия в меню по правой кнопке" badText="Отдельная колонка действий" good={<div style={{
    position: 'relative',
    pointerEvents: 'none'
  }}>
          <NarrowTable columnConfig={pick([['number', 90], ['supplier', 170], ['amount', 110]])} selection={selectCell(1, 2)} />
          <div style={{
      position: 'absolute',
      left: 130,
      top: 133
    }}>
            <OpenMenu width={180} items={[openItem, {
        ...copyItem,
        dividerBefore: true
      }, {
        value: 'export',
        label: 'Выгрузить'
      }, deleteItem]} />
          </div>
        </div>} bad={<NarrowTable columnConfig={[kebabColumn, ...pick([['number', 84], ['supplier', 160], ['amount', 96]])]} />} />
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Порядок групп в меню',
  render: () => <Menus items={[{
    menu: [openItem, {
      value: 'edit',
      label: 'Редактировать',
      dividerBefore: true
    }, {
      value: 'duplicate',
      label: 'Дублировать'
    }, {
      value: 'above',
      label: 'Добавить выше'
    }, {
      value: 'below',
      label: 'Добавить ниже'
    }, {
      value: 'link',
      label: 'Копировать ссылку',
      dividerBefore: true
    }, {
      value: 'export',
      label: 'Выгрузить'
    }, {
      value: 'pin',
      label: 'Закрепить строку',
      dividerBefore: true
    }, deleteItem]
  }]} />
}`,...B.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Иконки в пунктах меню, три варианта',
  render: () => <Menus items={[{
    label: 'Без иконок',
    menu: iconMenu({})
  }, {
    label: 'Иконки у всех пунктов',
    menu: iconMenu({
      copy: copyIcon,
      link: <IconLink size="xs" color="inherit" />,
      export: <IconExportOutline size="xs" color="inherit" />,
      [DELETE]: trashIcon
    })
  }, {
    label: 'Иконки у главных пунктов',
    menu: iconMenu({
      copy: copyIcon,
      link: emptyIcon,
      export: emptyIcon,
      [DELETE]: trashIcon
    })
  }]} />
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Недоступный пункт с подсказкой',
  render: () => <MenuTable data={shortRows} hintOf={() => 'Выгрузить можно после согласования'} getItems={({
    status
  }) => [openItem, ...(status === 'Согласована' ? [] : [{
    value: 'Согласована',
    label: 'Согласовать',
    dividerBefore: true
  }]), {
    ...copyItem,
    dividerBefore: true
  }, status === 'Согласована' ? exportItem : {
    value: 'export',
    label: 'Выгрузить',
    disabled: true
  }]} />
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Выбор одного значения с галочкой',
  render: () => <Menus items={[{
    label: 'Значение выбрано',
    menu: statusItems('На согласовании')
  }, {
    label: 'Пока ничего не выбрано',
    menu: statusItems()
  }]} />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Подменю в меню строки',
  render: () => <MenuTable data={shortRows} getItems={({
    status
  }) => [openItem, {
    value: 'status',
    label: 'Изменить статус',
    dividerBefore: true,
    items: statusItems(status)
  }, {
    ...copyItem,
    dividerBefore: true
  }, exportItem, deleteItem]} />
}`,...J.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Меню родительской и дочерней строки',
  render: () => <TreeTable />
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Меню строки в просмотре и в режиме редактирования',
  render: () => <EditTable />
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка пунктов меню с сервера',
  render: () => <LoadingTable />
}`,...$.parameters?.docs?.source}}}})))()}export{$ as a,Me as c,Z as d,it as f,U as i,q as l,Q as n,I as o,B as r,z as s,G as t,J as u};