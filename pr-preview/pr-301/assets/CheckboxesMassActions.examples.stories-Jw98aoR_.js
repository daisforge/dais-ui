import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{C as i,w as a}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Jr as o,Jt as s,qt as c,ui as l}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{GP as u,VL as d,aN as f,kY as p,lG as ee,qP as te}from"./@salutejs/plasma-icons-BFWXr-gD.js";import{n as ne}from"./icons-CjvhK2Uf.js";import"./color-C4YDvKZV.js";import{i as re,r as ie}from"./TableCanvas-CChXTye_.js";import{_ as ae,a as oe,c as se,l as m,o as ce,u as h}from"./tableDemo-ChSgpYge.js";import{i as le,r as ue}from"./Notification-CDgNvfSD.js";import{n as de,t as fe}from"./DocPair-t3rbUkPR.js";var pe=t({DisabledAction:()=>Y,DisabledRows:()=>z,HeaderCheckbox:()=>L,MoreActions:()=>K,NarrowTable:()=>q,Overview:()=>N,PairAccent:()=>U,SizeXS:()=>Z,WithSidebar:()=>X,__namedExportsOrder:()=>Q,default:()=>v}),g,_,v,me,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{le(),s(),re(),l(),ne(),a(),g=n(),de(),ce(),_=r(),v={title:`Organisms/TableCanvas/Для дизайнеров/Управление и инструменты/Чекбоксы и массовые действия`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},me=32,y=32,b=()=>void 0,x=(...e)=>e.map(([e,t])=>({...se.find(t=>t.key===e),width:t})),S=x([`number`,96],[`supplier`,220],[`amount`,140],[`status`,180],[`dueDate`,130]),C=x([`number`,84],[`supplier`,156]),w={type:`button`,text:`Согласовать`,view:`accent`,contentLeft:(0,_.jsx)(te,{size:`s`,color:`inherit`}),onClick:b},T={type:`button`,text:`Выгрузить`,view:`secondary`,contentLeft:(0,_.jsx)(f,{size:`s`,color:`inherit`}),onClick:b},E={type:`button`,text:`Напомнить`,view:`secondary`,contentLeft:(0,_.jsx)(p,{size:`s`,color:`inherit`}),onClick:b},D={type:`button`,text:`Сменить срок`,view:`secondary`,contentLeft:(0,_.jsx)(ee,{size:`s`,color:`inherit`}),onClick:b},O={type:`button`,text:`Создать копии`,view:`secondary`,contentLeft:(0,_.jsx)(d,{size:`s`,color:`inherit`}),onClick:b},k={showInControl:!1,default:`small`},A=({rows:e=m,columns:t=S,checked:n=[],visibleRows:r=10,extraWidth:i=0,maxWidth:a,actions:o,panel:s,selecting:c,config:l})=>{let u=(0,g.useState)(()=>new Set(n)),[d,f]=u,p=oe(t,r,{extraWidth:me+i});return(0,_.jsx)(ie,{tableConfig:{...ae,containerStyle:{...p,...a&&{maxWidth:a}},selecting:{state:u,rowKeyGetter:e=>e.id,...c},controlBlock:{show:!1,massActionPanel:o?{buttons:o(d,f),...s}:{buttons:[],show:!1}},...l},columnConfig:t,rows:e})},j=e=>ue({view:`positive`,layout:`horizontal`,icon:(0,_.jsx)(u,{size:`s`,color:i.textPositive}),title:e},4e3),M=()=>{let[e,t]=(0,g.useState)(m);return(0,_.jsx)(A,{rows:e,checked:[`1`,`6`,`9`],visibleRows:12,extraWidth:y,config:{rowMarkers:{startIndex:1}},actions:(e,n)=>[{...T,onClick:()=>j(`Выгружено заявок: ${e.size}`)},{...w,onClick:()=>{t(t=>t.map(t=>e.has(t.id)?{...t,status:`Согласована`}:t)),n(new Set),j(`Согласовано заявок: ${e.size}`)}}]})},N={name:`Реестр заявок с чекбоксами и панелью массовых действий`,render:()=>(0,_.jsx)(c,{children:(0,_.jsx)(M,{})})},P=({items:e,min:t=240})=>(0,_.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(${t}px, 1fr))`,gap:16},children:e.map(({label:e,table:t})=>(0,_.jsxs)(`div`,{style:{minWidth:0},children:[(0,_.jsx)(o,{style:{marginBottom:8},children:e}),t]},e))}),F=m.slice(0,9),I=e=>e.map(({id:e})=>e),L={name:`Три состояния чекбокса в шапке`,render:()=>(0,_.jsx)(P,{items:[{label:`Ничего не выбрано`,checked:[]},{label:`Выбрана часть строк`,checked:[`2`,`3`,`5`]},{label:`Выбраны все строки`,checked:I(F)}].map(({label:e,checked:t})=>({label:e,table:(0,_.jsx)(A,{rows:F,columns:C,checked:t,visibleRows:9})}))})},R=({status:e})=>e===`Отклонена`,z={name:`Строки, которые нельзя выбрать`,render:()=>(0,_.jsx)(A,{rows:m.slice(0,10),checked:[`1`],actions:()=>[E],selecting:{rowCheckboxDisabled:R,summaryChecked:{checked:({getAllRowsInfo:e})=>e().notDisabledAndNotHiddenAreSelected,indeterminate:({checkedAll:e,selectedRowsIds:t})=>!e&&t.size>0,getCountOfChecked:({selectedRowsIds:e})=>e.size,onChange:({checkedAll:e,clearButtonClicked:t,getAllRowsInfo:n,setSelectedRowsIds:r})=>r(new Set(e||t?[]:n().notDisabledAndNotHidden))}}})},B=e=>({...e,contentLeft:void 0}),V=x([`number`,80],[`supplier`,160],[`amount`,110]),H=({actions:e})=>(0,_.jsx)(A,{rows:m,columns:V,checked:[`1`,`2`],actions:()=>e,panel:{size:`xs`},config:{rowSize:k,containerStyle:{height:320,maxWidth:376}}}),U={name:`Пара: одна акцентная кнопка и две`,render:()=>(0,_.jsx)(fe,{goodText:`Одна акцентная кнопка`,badText:`Две акцентные кнопки`,good:(0,_.jsx)(H,{actions:[T,w].map(B)}),bad:(0,_.jsx)(H,{actions:[{...B(T),view:`accent`},B(w)]})})},W={type:`button`,text:`Ещё`,view:`secondary`,dropdown:{placement:`top`,closeOnSelect:!0,items:[{value:`copy`,label:`Создать копии`},{value:`print`,label:`Напечатать`}]}},G=x([`number`,100],[`supplier`,230],[`amount`,160],[`status`,190],[`dueDate`,150]),K={name:`Больше четырёх действий, кнопка «Ещё»`,render:()=>(0,_.jsx)(A,{columns:G,checked:[`1`,`2`,`3`],actions:()=>[B(T),{...B(D),text:`Отложить`},{...B(E),text:`Вернуть`},W,B(w)]})},q={name:`Кнопки, которые не поместились`,render:()=>(0,_.jsx)(A,{checked:[`1`,`2`,`3`],maxWidth:680,actions:()=>[T,E,D,w]})},J=({status:e})=>e===`Черновик`,Y={name:`Недоступная кнопка с подсказкой`,render:()=>(0,_.jsx)(A,{checked:[`1`,`3`],actions:e=>{let t=m.some(t=>e.has(t.id)&&J(t));return[T,{...w,disabled:t,disabledTooltipProps:{text:`Среди выбранных есть черновики`,placement:`top`}}]}})},X={name:`Свёрнутая панель при открытом сайдбаре`,render:()=>(0,_.jsx)(A,{checked:[`1`,`2`,`3`],maxWidth:875,actions:()=>[T,w],config:{rightSidebarConfig:{enabled:!0,width:330,defaultOpen:!0,defaultTabs:[{id:`tableSettings`,showInSidebar:!1},{id:`filtering`,showInSidebar:!1}]},columnsControl:{enable:!0}}})},Z={name:`Панель для строк размера XS`,render:()=>(0,_.jsx)(A,{rows:h,checked:I(h),actions:()=>[T,E,{...O,text:`Копировать`},w],panel:{size:`xs`},selecting:{summaryCounterMaxCount:99},config:{rowSize:k}})},Q=[`Overview`,`HeaderCheckbox`,`DisabledRows`,`PairAccent`,`MoreActions`,`NarrowTable`,`DisabledAction`,`WithSidebar`,`SizeXS`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с чекбоксами и панелью массовых действий',
  render: () => <NotificationsProvider>
      <RegistryTable />
    </NotificationsProvider>
}`,...N.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Три состояния чекбокса в шапке',
  render: () => <Variants items={[{
    label: 'Ничего не выбрано',
    checked: []
  }, {
    label: 'Выбрана часть строк',
    checked: ['2', '3', '5']
  }, {
    label: 'Выбраны все строки',
    checked: idsOf(nineRows)
  }].map(({
    label,
    checked
  }) => ({
    label,
    table: <ActionTable rows={nineRows} columns={shortColumns} checked={checked} visibleRows={9} />
  }))} />
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Строки, которые нельзя выбрать',
  render: () => <ActionTable rows={purchaseRows.slice(0, 10)} checked={['1']} actions={() => [remind]} selecting={{
    rowCheckboxDisabled: isRejected,
    // По умолчанию чекбокс в шапке отмечает и недоступные строки
    summaryChecked: {
      checked: ({
        getAllRowsInfo
      }) => getAllRowsInfo().notDisabledAndNotHiddenAreSelected,
      indeterminate: ({
        checkedAll,
        selectedRowsIds
      }) => !checkedAll && selectedRowsIds.size > 0,
      getCountOfChecked: ({
        selectedRowsIds
      }) => selectedRowsIds.size,
      onChange: ({
        checkedAll,
        clearButtonClicked,
        getAllRowsInfo,
        setSelectedRowsIds
      }) => setSelectedRowsIds(new Set(checkedAll || clearButtonClicked ? [] : getAllRowsInfo().notDisabledAndNotHidden))
    }
  }} />
}`,...z.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Пара: одна акцентная кнопка и две',
  render: () => <DocPair goodText="Одна акцентная кнопка" badText="Две акцентные кнопки" good={<PairTable actions={[exportRows, approve].map(textOnly)} />} bad={<PairTable actions={[{
    ...textOnly(exportRows),
    view: 'accent'
  } as Action, textOnly(approve)]} />} />
}`,...U.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Больше четырёх действий, кнопка «Ещё»',
  render: () => <ActionTable columns={wideColumns} checked={['1', '2', '3']} actions={() => [textOnly(exportRows), {
    ...textOnly(changeDate),
    text: 'Отложить'
  } as Action, {
    ...textOnly(remind),
    text: 'Вернуть'
  } as Action, more, textOnly(approve)]} />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Кнопки, которые не поместились',
  render: () => <ActionTable checked={['1', '2', '3']} maxWidth={680} actions={() => [exportRows, remind, changeDate, approve]} />
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Недоступная кнопка с подсказкой',
  render: () => <ActionTable checked={['1', '3']} actions={selected => {
    const hasDraft = purchaseRows.some(row => selected.has(row.id) && isDraft(row));
    return [exportRows, {
      ...approve,
      disabled: hasDraft,
      disabledTooltipProps: {
        text: 'Среди выбранных есть черновики',
        placement: 'top'
      }
    }];
  }} />
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Свёрнутая панель при открытом сайдбаре',
  render: () => <ActionTable checked={['1', '2', '3']} maxWidth={875} actions={() => [exportRows, approve]} config={{
    rightSidebarConfig: {
      enabled: true,
      width: 330,
      defaultOpen: true,
      defaultTabs: [{
        id: 'tableSettings',
        showInSidebar: false
      }, {
        id: 'filtering',
        showInSidebar: false
      }]
    },
    columnsControl: {
      enable: true
    }
  }} />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Панель для строк размера XS',
  render: () => <ActionTable rows={purchaseRowsLong} checked={idsOf(purchaseRowsLong)} actions={() => [exportRows, remind, {
    ...copyRows,
    text: 'Копировать'
  }, approve]} panel={{
    size: 'xs'
  }}
  // Без ограничения счётчик показал бы 300
  selecting={{
    summaryCounterMaxCount: 99
  }} config={{
    rowSize: smallRows
  }} />
}`,...Z.parameters?.docs?.source}}}})))()}export{K as a,U as c,$ as d,L as i,Z as l,Y as n,q as o,z as r,N as s,pe as t,X as u};