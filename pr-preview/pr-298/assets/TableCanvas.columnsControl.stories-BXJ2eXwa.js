import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as l,ka as u}from"./@salutejs/sdds-finai-BoTrrmK8.js";import{$y as ee,FV as d,Q4 as f,ZK as p,a1 as m,qP as h}from"./@salutejs/plasma-icons-BwmVxv9d.js";import{n as g}from"./icons-CmIAIhBl.js";import"./color-C4YDvKZV.js";import{n as _,t as v}from"./Box-qy_EO9uE.js";import{n as y,t as b}from"./storySourceDoc-CZAtbknf.js";import{n as x,t as S}from"./DocStoryTemplate-r8_qCZeF.js";import{i as C,n as te,r as w,t as T}from"./TableCanvas-_ivZxqtv.js";var ne=n({ColumnsControl:()=>L,ColumnsControlDynamicColumn:()=>U,ColumnsControlHiddenState:()=>H,ColumnsControlInstantApply:()=>R,ColumnsControlPersistedOrder:()=>z,ColumnsControlPinningMenu:()=>G,ColumnsControlWithServiceColumnsForTest:()=>K,HiddenColumnsIndicator:()=>q,HiddenColumnsIndicatorDisabled:()=>Y,HiddenColumnsIndicatorEdges:()=>J,HiddenColumnsIndicatorGrouped:()=>X,HiddenColumnsIndicatorSquashed:()=>Z,SimpleTableDynamicColumn:()=>W,__namedExportsOrder:()=>Q,default:()=>M}),E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{a(),x(),b(),_(),l(),te(),C(),g(),c(),E=t(r(),1),D=i(),{expect:O,userEvent:k,waitFor:A,within:j}=__STORYBOOK_MODULE_TEST__,M={title:`Organisms/TableCanvas/ColumnsControl`,tags:[`!autodocs`],parameters:{docs:{page:S}}},N=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,P=e=>j(e).queryAllByRole(`columnheader`,{hidden:!0}).map(e=>e.textContent?.trim()??``),F=async({canvasElement:e})=>{let t=j(e);await A(()=>O(P(e)).toContain(`Title`),{timeout:5e3}),await O(P(e)).not.toContain(`Developer`),await k.click(t.getByRole(`button`,{name:`Добавить колонку Developer`})),await A(()=>{let t=P(e);O(t).toContain(`Developer`),O(t.indexOf(`Developer`)).toBe(t.indexOf(`Title`)+1)},{timeout:5e3})},I=[{key:`id`,name:`ID`,width:140},{key:`task`,name:`Title`,width:160},{key:`priority`,name:`Priority`,width:140},{key:`issueType`,name:`Issue Type`,width:140},{key:`developer`,name:`Developer`,width:160},{key:`tr1`,name:`TR`,width:120},{key:`complete`,name:`% Complete`,width:140}],L={...y({preCode:N,previewSource:`shown`}),render:()=>{let[e]=(0,E.useState)(o),t=(0,E.useMemo)(()=>[{key:`id`,name:`ID`,renderCell(e){return(0,D.jsx)(T.Button,{id:`header-tooltip-drag`,portalHoverEnabled:!0,onClick:()=>{},children:`123`})}},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,D.jsx)(w,{tableConfig:{containerStyle:{height:700},columnsControl:{enable:!0,hiding:!0,disableHiding:[`id`],pinning:!0,disablePinning:[`developer`],reorderingAside:!0,reorderingHeader:!0,columnsLabel:{task:`Задачи`},orderDefault:[`id`,`issueType`,`task`],hiddenDefault:[`tr1`],pinnedDefault:[`complete`],onConfirm:({order:e,hidden:t,pinned:n},r)=>{alert(`
                                    order: ${e.join(`, `)}
                                    pinned: ${n.join(`, `)}
                                    hidden: ${t.join(`, `)}
                                `)}}},columnConfig:t,rows:e})}},R={...y({preCode:N,previewSource:`shown`}),render:()=>{let[e]=(0,E.useState)(o),[t,n]=(0,E.useState)([]),r=(0,E.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,D.jsxs)(v,{$css:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,D.jsx)(v,{"data-testid":`confirm-log`,$css:{height:`96px`,overflowY:`auto`,padding:`8px 12px`,borderRadius:`8px`,backgroundColor:s.surfaceTransparentPrimary,fontSize:`12px`,lineHeight:`18px`,fontFamily:`monospace`,whiteSpace:`pre`},children:t.length?t.join(`
`):`Вызовы onConfirm: откройте настройки колонок и измените что-нибудь`}),(0,D.jsx)(w,{tableConfig:{containerStyle:{height:600},columnsControl:{enable:!0,applyMode:`instant`,disableHiding:[`id`],disablePinning:[`developer`],hiddenDefault:[`tr1`],pinnedDefault:[`complete`],onConfirm:({order:e,hidden:t,pinned:r,changed:i})=>{n(n=>[[`#${n.length+1} изменилось: ${Object.keys(i).join(`, `)}`,`    order:  ${e.join(`, `)}`,`    pinned: ${r.join(`, `)}`,`    hidden: ${t.join(`, `)}`].join(`
`),...n])}}},columnConfig:r,rows:e})]})}},z={name:`Сохранённый порядок колонок`,...y({preCode:N,previewSource:`shown`}),render:()=>{let e=`storybook.tableCanvas.columnsControl.order.v1`,t=(0,E.useMemo)(()=>[{key:`id`,name:`ID`,width:80},{key:`version`,name:`Версия расчёта`,width:180},{key:`model`,name:`Модель`,width:200}],[]),[n]=(0,E.useState)([{id:1,model:`Прогноз спроса`,version:`Базовая`},{id:2,model:`План производства`,version:`Сценарий 2`}]),[r]=(0,E.useState)(()=>[`id`,`model`,`version`]),i=(0,E.useMemo)(()=>{try{let t=JSON.parse(localStorage.getItem(e)??`null`);if(Array.isArray(t)&&t.every(e=>typeof e==`string`))return t}catch{}},[]),a=t=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}};return(0,D.jsx)(w,{rows:n,columnConfig:t,tableConfig:{containerStyle:{height:400},columnsControl:{enable:!0,applyMode:`instant`,orderDefault:i,orderForReset:r,onConfirm:({order:e,changed:t})=>{t.order&&a(e)},onReorderingHeader:({newOrder:e})=>a(e.filter(e=>t.some(t=>t.key===e)))},sidebarConfig:{defaultOpen:!0,defaultActiveTabId:`tableSettings`,defaultTabs:[{id:`tableSettings`,showInSidebar:!1}]}}})}},B=[`tr`,`loremIpsum`],V=async({canvasElement:e})=>{let t=j(e);await A(()=>O(P(e)).toContain(`Title`),{timeout:5e3}),await O(P(e)).not.toContain(`TR`),await O(P(e)).not.toContain(`Comment`),await k.click(t.getByRole(`button`,{name:`Войти в редактирование`})),await A(()=>{let t=P(e);O(t).toContain(`TR`),O(t).toContain(`Comment`)},{timeout:5e3}),await k.click(t.getByRole(`button`,{name:`Выйти из редактирования`})),await A(()=>{let t=P(e);O(t).not.toContain(`TR`),O(t).not.toContain(`Comment`)},{timeout:5e3})},H={...y({preCode:N,previewSource:`shown`}),name:`ColumnsControl: управление скрытыми столбцами извне`,play:V,render:()=>{let[e,t]=(0,E.useState)(o),[n,r]=(0,E.useState)(!1),[i,a]=(0,E.useState)(B),s=()=>{r(!n),a(e=>n?[...new Set([...e,...B])]:e.filter(e=>!B.includes(e)))},c=(0,E.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`tr`,name:`TR`,editingCell:{component:`inputString`}},{key:`loremIpsum`,name:`Comment`,width:300,editingCell:{component:`inputString`}},{key:`complete`,name:`% Complete`}],[]);return(0,D.jsxs)(v,{$css:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,D.jsxs)(v,{$css:{display:`flex`,alignItems:`center`,gap:`16px`},children:[(0,D.jsx)(u,{onClick:s,children:n?`Выйти из редактирования`:`Войти в редактирование`}),(0,D.jsxs)(`span`,{children:[`Скрыто: `,i.length?i.join(`, `):`ничего`]})]}),(0,D.jsx)(w,{tableConfig:{containerStyle:{height:600},editing:{emptyCellPlaceholder:!0,enabled:n,onRowsChange:t,rowKeyGetter:e=>e.id},columnsControl:{enable:!0,applyMode:`instant`,hiddenState:[i,a]}},columnConfig:c,rows:e})]})}},U={...y({preCode:N,previewSource:`shown`}),name:`ColumnsControl: динамическое добавление колонки`,play:F,render:()=>{let[e]=(0,E.useState)(o),[t,n]=(0,E.useState)(!1),r=(0,E.useState)({id:``,task:``,priority:`All`,issueType:[],complete:``,date:``,globalFilter:``}),i=(0,E.useState)([]),a=(0,E.useCallback)(e=>e.hovered.rowHover?{bgCell:e.theme.bgHeader}:{},[]),s=(0,E.useMemo)(()=>[{key:`id`,name:`ID`,themeOverride:a},{key:`task`,name:`Title`,themeOverride:a,minWidth:200,width:250},...t?[{key:`developer`,name:`Developer`,themeOverride:a}]:[],{key:`priority`,name:`Priority`,sortingType:`stringSort`,themeOverride:a,filtering:{component:`select`,selectOptions:{type:`constant`,options:[{value:`All`,text:`All`},{value:`High`,text:`High`},{value:`Critical`,text:`Critical`},{value:`Medium`,text:`Medium`},{value:`Low`,text:`Low`}]},keyInFilterState:`priority`,valueInRow:e=>e.priority,filter:{typeOfValue:`single`,filteringType:(e,t)=>e===`All`||t===e}}},{key:`issueType`,name:`Issue Type`,themeOverride:a,filtering:{component:`input`,filter:`includes`,valueInRow:e=>`${e.task} ${e.id}`,keyInFilterState:`task`}},{key:`complete`,name:`% Complete`,themeOverride:a}],[t,a]);return(0,D.jsxs)(v,{$css:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,D.jsx)(v,{children:(0,D.jsx)(u,{size:`s`,view:`secondary`,onClick:()=>n(e=>!e),children:t?`Удалить колонку Developer`:`Добавить колонку Developer`})}),(0,D.jsx)(w,{tableConfig:{containerStyle:{height:`60vh`},highlightActiveType:`row`,columnsControl:{enable:!0,hiding:!0,pinning:!0,reorderingAside:!0,reorderingHeader:!0},filtering:{state:r,filtersInfo:{id:{label:`id`,clearedValue:``},task:{label:`task`,clearedValue:``},priority:{label:`Some Label`,clearedValue:`All`},issueType:{label:`issueType`,clearedValue:[]},complete:{label:`complete`,clearedValue:``},date:{label:`Дата`,clearedValue:``},globalFilter:{label:`Global filter`,clearedValue:``}}},sorting:{state:i}},columnConfig:s,rows:e})]})}},W={...y({preCode:N,previewSource:`shown`}),name:`SimpleTable: динамическое добавление колонки`,play:F,render:()=>{let[e]=(0,E.useState)(o),[t,n]=(0,E.useState)(!0),[r,i]=(0,E.useState)(!1),a=(0,E.useState)({id:``,task:``,priority:`All`,issueType:[],complete:``,date:``,globalFilter:``}),s=(0,E.useCallback)(e=>e.hovered.rowHover?{bgCell:e.theme.bgHeader}:{},[]),c=(0,E.useMemo)(()=>[{key:`id`,name:`id`,themeOverride:s,renderHeaderCell:({theme:e})=>(0,D.jsxs)(T.Container,{direction:`row`,alignItems:`center`,gap:8,padding:{left:e.cellHorizontalPadding,right:e.cellHorizontalPadding},children:[(0,D.jsxs)(T.Container,{position:`relative`,children:[(0,D.jsx)(T.Icon,{icon:(0,D.jsx)(d,{})}),(0,D.jsx)(T.Icon,{position:`absolute`,top:-5,right:-5,icon:(0,D.jsx)(p,{color:`#d70101`,size:`xs`})})]}),(0,D.jsxs)(T.Container,{position:`relative`,children:[(0,D.jsx)(T.Icon,{icon:(0,D.jsx)(m,{})}),(0,D.jsx)(T.Icon,{position:`absolute`,top:-5,right:-5,icon:(0,D.jsx)(p,{color:`#d70101`,size:`xs`})})]})]}),renderCell:({theme:e})=>(0,D.jsxs)(T.Container,{direction:`row`,alignItems:`center`,justifyContent:`space-between`,gap:8,padding:{left:e.cellHorizontalPadding,right:e.cellHorizontalPadding},children:[(0,D.jsxs)(T.Container,{position:`relative`,children:[(0,D.jsx)(T.Icon,{icon:(0,D.jsx)(d,{})}),(0,D.jsx)(T.Icon,{position:`absolute`,top:-5,right:-5,icon:(0,D.jsx)(p,{color:`#d70101`,size:`xs`})})]}),(0,D.jsxs)(T.Container,{position:`relative`,children:[(0,D.jsx)(T.Icon,{icon:(0,D.jsx)(m,{})}),(0,D.jsx)(T.Icon,{position:`absolute`,top:-5,right:-5,icon:(0,D.jsx)(p,{color:`#d70101`,size:`xs`})})]})]})},{key:`task`,name:`Title`,themeOverride:s,minWidth:200,width:250,renderCell:({row:e,theme:t})=>(0,D.jsxs)(T.Container,{direction:`row`,alignItems:`center`,justifyContent:`space-between`,gap:8,wrap:`wrap`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},style:{width:`100%`},children:[(0,D.jsxs)(T.Container,{direction:`column`,gap:2,children:[(0,D.jsx)(T.Text,{font:t.baseFontStyle,color:t.accentFg,style:{flexGrow:1},children:e.task??`—`}),(0,D.jsx)(T.Text,{font:t.baseFontStyle,color:t.textHeader,style:{flexGrow:1},children:e.priority??`—`})]}),(0,D.jsx)(T.Button,{portalHoverEnabled:!0,variant:`secondary`,onClick:()=>console.log(`Подробнее по сотруднику`,e.complete),children:`Подробнее`})]})},...r?[{key:`developer`,name:`Developer`,themeOverride:s}]:[],{key:`priority`,name:`Priority`,sortingType:`stringSort`,themeOverride:s,filtering:{component:`select`,selectOptions:{type:`constant`,options:[{value:`All`,text:`All`},{value:`High`,text:`High`},{value:`Critical`,text:`Critical`},{value:`Medium`,text:`Medium`},{value:`Low`,text:`Low`}]},keyInFilterState:`priority`,valueInRow:e=>e.priority,filter:{typeOfValue:`single`,filteringType:(e,t)=>e===`All`||t===e}}},{key:`issueType`,name:`Issue Type`,themeOverride:s,filtering:{component:`input`,filter:`includes`,valueInRow:e=>`${e.task} ${e.id}`,keyInFilterState:`task`}},{key:`complete`,name:`% Complete`,themeOverride:s}],[r,s]),l=(0,E.useState)([]);return(0,D.jsxs)(v,{$css:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,D.jsx)(v,{children:(0,D.jsx)(u,{size:`s`,view:`secondary`,onClick:()=>i(e=>!e),children:r?`Удалить колонку Developer`:`Добавить колонку Developer`})}),(0,D.jsx)(w,{tableConfig:{containerStyle:{height:`60vh`},rowSize:{default:`big`,showInControl:!0},highlightActiveType:`row`,fullScreenEnabled:!0,controlBlock:{customFeatures:[{value:`favorite`,label:`Удалить из избранного`,Icon:f,onClick:()=>{},mandatory:!0,details:{type:`switch`,label:`В избранном`,checked:t,onChange:e=>n(e.target.checked)}}]},filtering:{state:a,filtersInfo:{id:{label:`id`,clearedValue:``},task:{label:`task`,clearedValue:``},priority:{label:`Some Label`,clearedValue:`All`},issueType:{label:`issueType`,clearedValue:[]},complete:{label:`complete`,clearedValue:``},date:{label:`Дата`,clearedValue:``},globalFilter:{label:`Global filter`,clearedValue:``}}},sorting:{state:l}},columnConfig:c,rows:e})]})}},G={...y({preCode:N,previewSource:`shown`}),name:`ColumnsControl: доп. пункты меню закрепления`,render:()=>{let[e]=(0,E.useState)(o),[t,n]=(0,E.useState)(!0),[r,i]=(0,E.useState)(!1),a=(0,E.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`complete`,name:`% Complete`}],[]);return(0,D.jsx)(w,{tableConfig:{containerStyle:{height:700},unstickyHeader:!t,notifications:{onNotification:e=>{alert(e.message)}},columnsControl:{enable:!0,pinning:!0,disablePinning:[`developer`],pinnedDefault:[`complete`]},controlBlock:{pinningMenu:{items:[{value:`pin-rows`,label:`Закрепить строки`,order:300,dividerAfter:!0,icon:e=>(0,D.jsx)(ee,{size:e.rowSize===`small`?`xs`:`s`,color:r?s.textInfo:`inherit`}),onClick:()=>i(e=>!e)},{value:`pin-header`,label:`Закрепить шапку`,order:400,icon:e=>(0,D.jsx)(v,{$css:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,visibility:t?`visible`:`hidden`},children:(0,D.jsx)(h,{size:e.rowSize===`small`?`xs`:`s`,color:s.textInfo})}),onClick:()=>n(e=>!e)}]}}},columnConfig:a,rows:e})}},K={...y({preCode:N,previewSource:`shown`}),render:()=>{let[e]=(0,E.useState)(o),t=(0,E.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]),n=(0,E.useState)(()=>new Set);return(0,D.jsx)(w,{tableConfig:{selecting:{rowCheckboxDisabled:e=>e.id===2,rowShowCheckbox:e=>e.id!==3,state:n,rowKeyGetter:e=>e.id+e.issueType,showDefault:!1},containerStyle:{height:700},columnsControl:{enable:!0,hiding:!0,disableHiding:[`id`],pinning:!0,disablePinning:[`developer`],reorderingAside:!0,reorderingHeader:!0,columnsLabel:{task:`Задачи`},orderDefault:[`id`,`issueType`,`task`],hiddenDefault:[`tr1`],pinnedDefault:[`complete`],onConfirm:({order:e,hidden:t,pinned:n},r)=>{alert(`
                                    order: ${e.join(`, `)}
                                    pinned: ${n.join(`, `)}
                                    hidden: ${t.join(`, `)}
                                `)}}},columnConfig:t,rows:e})}},q={...y({preCode:N,previewSource:`shown`}),name:`ColumnsControl: индикатор скрытых столбцов`,render:()=>{let[e]=(0,E.useState)(o);return(0,D.jsx)(w,{tableConfig:{containerStyle:{height:420},rowMarkers:{startIndex:1},columnsControl:{enable:!0,hiding:!0,hiddenDefault:[`priority`,`developer`,`tr1`]}},columnConfig:I,rows:e})}},J={...y({preCode:N,previewSource:`shown`}),name:`ColumnsControl: индикатор скрытых столбцов по бокам`,render:()=>{let[e]=(0,E.useState)(o);return(0,D.jsx)(w,{tableConfig:{containerStyle:{height:420},rowMarkers:{startIndex:1},columnsControl:{enable:!0,hiding:!0,pinning:!0,pinnedDefault:[`task`],hiddenDefault:[`id`,`complete`]}},columnConfig:I,rows:e})}},Y={...y({preCode:N,previewSource:`shown`}),name:`ColumnsControl: индикатор скрытых столбцов выключен`,render:()=>{let[e]=(0,E.useState)(o);return(0,D.jsx)(w,{tableConfig:{containerStyle:{height:420},rowMarkers:{startIndex:1},columnsControl:{enable:!0,hiding:!0,hiddenColumnsIndicator:!1,hiddenDefault:[`priority`]}},columnConfig:I,rows:e})}},X={...y({preCode:N,previewSource:`shown`}),name:`ColumnsControl: индикатор скрытых столбцов в группе`,render:()=>{let[e]=(0,E.useState)(o);return(0,D.jsx)(w,{tableConfig:{containerStyle:{height:420},rowMarkers:{startIndex:1},columnsControl:{enable:!0,hiding:!0,hiddenDefault:[`priority`,`developer`]}},columnConfig:[{key:`id`,name:`ID`,width:120},{key:`metrics`,name:`Показатели`,children:[{key:`task`,name:`План`,width:130},{key:`priority`,name:`Факт`,width:130},{key:`issueType`,name:`Прогноз`,width:130}]},{key:`grade`,name:`Оценка`,children:[{key:`developer`,name:`Инд`,width:130},{key:`complete`,name:`Итог`,width:130}]}],rows:e})}},Z={...y({preCode:N,previewSource:`shown`}),name:`ColumnsControl: индикатор скрытых столбцов в скваш-колонках`,render:()=>{let[e]=(0,E.useState)(o);return(0,D.jsx)(w,{tableConfig:{containerStyle:{height:420},rowMarkers:{startIndex:1},columnsGrouping:{squashEmptyCells:!0},columnsControl:{enable:!0,hiding:!0,hiddenDefault:[`issueType`,`developer`]}},columnConfig:[{key:`id`,name:`ID`,width:100},{key:`deep`,name:`Глубокая`,children:[{key:`sub`,name:`Подгруппа`,children:[{key:`task`,name:`A`,width:110},{key:`priority`,name:`B`,width:110},{key:`issueType`,name:`B1`,width:110}]}]},{key:`developer`,name:`Ср`,width:130},{key:`shallow`,name:`Мелкая`,children:[{key:`complete`,name:`C`,width:160}]}],rows:e})}},Q=[`ColumnsControl`,`ColumnsControlInstantApply`,`ColumnsControlPersistedOrder`,`ColumnsControlHiddenState`,`ColumnsControlDynamicColumn`,`SimpleTableDynamicColumn`,`ColumnsControlPinningMenu`,`ColumnsControlWithServiceColumnsForTest`,`HiddenColumnsIndicator`,`HiddenColumnsIndicatorEdges`,`HiddenColumnsIndicatorDisabled`,`HiddenColumnsIndicatorGrouped`,`HiddenColumnsIndicatorSquashed`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      renderCell(cellInfo) {
        return <Canvas.Button id="header-tooltip-drag" portalHoverEnabled onClick={() => {}}>
                123
              </Canvas.Button>;
      }
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'developer',
      name: 'Developer'
    }, {
      key: 'tr1',
      name: 'TR'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 700
      },
      columnsControl: {
        enable: true,
        hiding: true,
        disableHiding: ['id'],
        pinning: true,
        disablePinning: ['developer'],
        reorderingAside: true,
        reorderingHeader: true,
        columnsLabel: {
          task: 'Задачи'
        },
        orderDefault: ['id', 'issueType', 'task'],
        hiddenDefault: ['tr1'],
        pinnedDefault: ['complete'],
        onConfirm: ({
          order,
          hidden,
          pinned
        }, _setters) => {
          // eslint-disable-next-line no-alert
          alert(\`
                                    order: \${order.join(', ')}
                                    pinned: \${pinned.join(', ')}
                                    hidden: \${hidden.join(', ')}
                                \`);
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const [confirmLog, setConfirmLog] = useState<string[]>([]);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'developer',
      name: 'Developer'
    }, {
      key: 'tr1',
      name: 'TR'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <Box $css={{
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }}>
        <Box data-testid="confirm-log" $css={{
        height: '96px',
        overflowY: 'auto',
        padding: '8px 12px',
        borderRadius: '8px',
        backgroundColor: surfaceTransparentPrimary,
        fontSize: '12px',
        lineHeight: '18px',
        fontFamily: 'monospace',
        whiteSpace: 'pre'
      }}>
          {confirmLog.length ? confirmLog.join('\\n') : 'Вызовы onConfirm: откройте настройки колонок и измените что-нибудь'}
        </Box>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: 600
        },
        columnsControl: {
          enable: true,
          applyMode: 'instant',
          disableHiding: ['id'],
          disablePinning: ['developer'],
          hiddenDefault: ['tr1'],
          pinnedDefault: ['complete'],
          onConfirm: ({
            order,
            hidden,
            pinned,
            changed
          }) => {
            setConfirmLog(prev => [[\`#\${prev.length + 1} изменилось: \${Object.keys(changed).join(', ')}\`, \`    order:  \${order.join(', ')}\`, \`    pinned: \${pinned.join(', ')}\`, \`    hidden: \${hidden.join(', ')}\`].join('\\n'), ...prev]);
          }
        }
      }} columnConfig={columnConfig} rows={rows} />
      </Box>;
  }
}`,...R.parameters?.docs?.source},description:{story:`### Мгновенное применение (applyMode: 'instant')

Кнопок «Отменить» и «Применить» в панели нет: каждое действие (свитч
видимости, пин, перенос, «открепить все», «сбросить порядок») сразу меняет
таблицу. \`onConfirm\` вызывается после каждого действия с тем же контрактом,
что и по кнопке «Применить». Журнал вызовов показан над таблицей.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Сохранённый порядок колонок',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    type ModelRow = {
      id: number;
      model: string;
      version: string;
    };
    const storageKey = 'storybook.tableCanvas.columnsControl.order.v1';
    const columnConfig = useMemo<readonly ColumnConfig<ModelRow>[]>(() => [{
      key: 'id',
      name: 'ID',
      width: 80
    }, {
      key: 'version',
      name: 'Версия расчёта',
      width: 180
    }, {
      key: 'model',
      name: 'Модель',
      width: 200
    }], []);
    const [rows] = useState<ModelRow[]>([{
      id: 1,
      model: 'Прогноз спроса',
      version: 'Базовая'
    }, {
      id: 2,
      model: 'План производства',
      version: 'Сценарий 2'
    }]);
    const [orderForReset] = useState(() => ['id', 'model', 'version']);
    const orderDefault = useMemo<string[] | undefined>(() => {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null');
        if (Array.isArray(saved) && saved.every(key => typeof key === 'string')) return saved;
      } catch {
        // При недоступном хранилище или старом формате используется orderForReset.
      }
      return undefined;
    }, []);
    const saveOrder = (order: string[]) => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(order));
      } catch {
        // При недоступном хранилище перестановка и сброс работают в текущей сессии.
      }
    };
    return <TableCanvas rows={rows} columnConfig={columnConfig} tableConfig={{
      containerStyle: {
        height: 400
      },
      columnsControl: {
        enable: true,
        applyMode: 'instant',
        orderDefault,
        orderForReset,
        onConfirm: ({
          order,
          changed
        }) => {
          if (changed.order) saveOrder(order);
        },
        onReorderingHeader: ({
          newOrder
        }) => saveOrder(newOrder.filter(key => columnConfig.some(column => column.key === key)))
      },
      sidebarConfig: {
        defaultOpen: true,
        defaultActiveTabId: 'tableSettings',
        defaultTabs: [{
          id: 'tableSettings',
          showInSidebar: false
        }]
      }
    }} />;
  }
}`,...z.parameters?.docs?.source},description:{story:`Сохранённый порядок можно сбросить первым действием после перезагрузки страницы.`,...z.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'ColumnsControl: управление скрытыми столбцами извне',
  play: playHiddenState,
  render: () => {
    const [rows, setRows] = useState(createRows);
    const [editOn, setEditOn] = useState(false);
    const [hidden, setHidden] = useState<string[]>(EDIT_ONLY_COLUMNS);
    const toggleEdit = () => {
      setEditOn(!editOn);
      setHidden(prev => editOn ? [...new Set([...prev, ...EDIT_ONLY_COLUMNS])] : prev.filter(key => !EDIT_ONLY_COLUMNS.includes(key)));
    };
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'tr',
      name: 'TR',
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'loremIpsum',
      name: 'Comment',
      width: 300,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <Box $css={{
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }}>
        <Box $css={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
      }}>
          <Button onClick={toggleEdit}>
            {editOn ? 'Выйти из редактирования' : 'Войти в редактирование'}
          </Button>
          <span>Скрыто: {hidden.length ? hidden.join(', ') : 'ничего'}</span>
        </Box>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: 600
        },
        editing: {
          emptyCellPlaceholder: true,
          // Режим включает только кнопка над таблицей: она же показывает столбцы.
          enabled: editOn,
          onRowsChange: setRows,
          rowKeyGetter: (row: Row) => row.id
        },
        columnsControl: {
          enable: true,
          applyMode: 'instant',
          hiddenState: [hidden, setHidden]
        }
      }} columnConfig={columnConfig} rows={rows} />
      </Box>;
  }
}`,...H.parameters?.docs?.source},description:{story:`### Управление скрытыми столбцами извне (hiddenState)

Список скрытых столбцов хранится у потребителя и передаётся в таблицу парой
\`columnsControl.hiddenState\`. Столбцы TR и Comment нужны только при
редактировании: кнопка над таблицей в одном обработчике включает режим
редактирования и показывает их, при выходе снова скрывает. Таблица не
пересоздаётся, прокрутка и выделение сохраняются.

Свитчи в настройках столбцов пишут в то же состояние: строка над таблицей
показывает, что скрыто сейчас. Столбцы, которые скрыл пользователь, при
входе и выходе из редактирования не трогаются.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'ColumnsControl: динамическое добавление колонки',
  play: playDynamicColumn,
  render: () => {
    const [rows] = useState(createRows);
    const [developerIsShown, setDeveloperIsShown] = useState(false);
    const filteringStateAndSetter = useState({
      id: '',
      task: '',
      priority: 'All',
      issueType: [],
      complete: '',
      date: '',
      globalFilter: ''
    });
    const sortingStateAndSetter = useState<readonly SortColumn[]>([]);
    const themeOverride = useCallback<NonNullable<ColumnConfig<Row>['themeOverride']>>(cellInfo => {
      if (cellInfo.hovered.rowHover) {
        return {
          bgCell: cellInfo.theme.bgHeader
        };
      }
      return {};
    }, []);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      themeOverride
    }, {
      key: 'task',
      name: 'Title',
      themeOverride,
      minWidth: 200,
      width: 250
    }, ...(developerIsShown ? [{
      key: 'developer',
      name: 'Developer',
      themeOverride
    } satisfies ColumnConfig<Row>] : []), {
      key: 'priority',
      name: 'Priority',
      sortingType: 'stringSort',
      themeOverride,
      filtering: {
        component: 'select',
        selectOptions: {
          type: 'constant',
          options: [{
            value: 'All',
            text: 'All'
          }, {
            value: 'High',
            text: 'High'
          }, {
            value: 'Critical',
            text: 'Critical'
          }, {
            value: 'Medium',
            text: 'Medium'
          }, {
            value: 'Low',
            text: 'Low'
          }]
        },
        keyInFilterState: 'priority',
        valueInRow: r => r.priority,
        filter: {
          typeOfValue: 'single',
          filteringType: (fv, rv) => fv !== 'All' ? rv === fv : true
        }
      }
    }, {
      key: 'issueType',
      name: 'Issue Type',
      themeOverride,
      filtering: {
        component: 'input',
        filter: 'includes',
        valueInRow: r => \`\${r.task} \${r.id}\`,
        keyInFilterState: 'task'
      }
    }, {
      key: 'complete',
      name: '% Complete',
      themeOverride
    }], [developerIsShown, themeOverride]);
    return <Box $css={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }}>
        <Box>
          <Button size="s" view="secondary" onClick={() => setDeveloperIsShown(prev => !prev)}>
            {developerIsShown ? 'Удалить колонку Developer' : 'Добавить колонку Developer'}
          </Button>
        </Box>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '60vh'
        },
        highlightActiveType: 'row',
        columnsControl: {
          enable: true,
          hiding: true,
          pinning: true,
          reorderingAside: true,
          reorderingHeader: true
        },
        filtering: {
          state: filteringStateAndSetter,
          filtersInfo: {
            id: {
              label: 'id',
              clearedValue: ''
            },
            task: {
              label: 'task',
              clearedValue: ''
            },
            priority: {
              label: 'Some Label',
              clearedValue: 'All'
            },
            issueType: {
              label: 'issueType',
              clearedValue: []
            },
            complete: {
              label: 'complete',
              clearedValue: ''
            },
            date: {
              label: 'Дата',
              clearedValue: ''
            },
            globalFilter: {
              label: 'Global filter',
              clearedValue: ''
            }
          }
        },
        sorting: {
          state: sortingStateAndSetter
        }
      }} columnConfig={columnConfig} rows={rows} />
      </Box>;
  }
}`,...U.parameters?.docs?.source},description:{story:`### Динамическое добавление колонки

Кнопка над таблицей добавляет колонку Developer в \`columnConfig\` между Title и
Priority, повторный клик удаляет её. Управление колонками включено
(\`columnsControl.enable\`), поэтому порядок колонок хранится внутри таблицы —
стори проверяет, что новая колонка встаёт на своё место в конфиге, а не в конец.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'SimpleTable: динамическое добавление колонки',
  play: playDynamicColumn,
  render: () => {
    const [rows] = useState(createRows);
    const [isFavorite, setIsFavorite] = useState(true);
    const [developerIsShown, setDeveloperIsShown] = useState(false);
    const filteringStateAndSetter = useState({
      id: '',
      task: '',
      priority: 'All',
      issueType: [],
      complete: '',
      date: '',
      globalFilter: ''
    });
    const themeOverride = useCallback<NonNullable<ColumnConfig<Row>['themeOverride']>>(cellInfo => {
      if (cellInfo.hovered.rowHover) {
        return {
          bgCell: cellInfo.theme.bgHeader
        };
      }
      return {};
    }, []);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'id',
      themeOverride,
      renderHeaderCell: ({
        theme
      }) => <Canvas.Container direction="row" alignItems="center" gap={8} padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }}>
              <Canvas.Container position="relative">
                <Canvas.Icon icon={<IconChevronCircleDownFill />} />
                <Canvas.Icon position="absolute" top={-5} right={-5} icon={<IconBrightness0Fill color="#d70101" size="xs" />} />
              </Canvas.Container>
              <Canvas.Container position="relative">
                <Canvas.Icon icon={<IconAddOutline />} />
                <Canvas.Icon position="absolute" top={-5} right={-5} icon={<IconBrightness0Fill color="#d70101" size="xs" />} />
              </Canvas.Container>
            </Canvas.Container>,
      renderCell: ({
        theme
      }) => <Canvas.Container direction="row" alignItems="center" justifyContent="space-between" gap={8} padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }}>
              <Canvas.Container position="relative">
                <Canvas.Icon icon={<IconChevronCircleDownFill />} />
                <Canvas.Icon position="absolute" top={-5} right={-5} icon={<IconBrightness0Fill color="#d70101" size="xs" />} />
              </Canvas.Container>
              <Canvas.Container position="relative">
                <Canvas.Icon icon={<IconAddOutline />} />
                <Canvas.Icon position="absolute" top={-5} right={-5} icon={<IconBrightness0Fill color="#d70101" size="xs" />} />
              </Canvas.Container>
            </Canvas.Container>
    }, {
      key: 'task',
      name: 'Title',
      themeOverride,
      minWidth: 200,
      width: 250,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container direction="row" alignItems="center" justifyContent="space-between" gap={8} wrap="wrap" padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }} style={{
        width: '100%'
      }}>
              <Canvas.Container direction="column" gap={2}>
                <Canvas.Text font={theme.baseFontStyle} color={theme.accentFg} style={{
            flexGrow: 1
          }}>
                  {row.task ?? '—'}
                </Canvas.Text>
                <Canvas.Text font={theme.baseFontStyle} color={theme.textHeader} style={{
            flexGrow: 1
          }}>
                  {row.priority ?? '—'}
                </Canvas.Text>
              </Canvas.Container>
              <Canvas.Button portalHoverEnabled variant="secondary" onClick={() =>
        // eslint-disable-next-line no-console
        console.log('Подробнее по сотруднику', row.complete)}>
                Подробнее
              </Canvas.Button>
            </Canvas.Container>
    }, ...(developerIsShown ? [{
      key: 'developer',
      name: 'Developer',
      themeOverride
    } satisfies ColumnConfig<Row>] : []), {
      key: 'priority',
      name: 'Priority',
      sortingType: 'stringSort',
      themeOverride,
      filtering: {
        component: 'select',
        selectOptions: {
          type: 'constant',
          options: [{
            value: 'All',
            text: 'All'
          }, {
            value: 'High',
            text: 'High'
          }, {
            value: 'Critical',
            text: 'Critical'
          }, {
            value: 'Medium',
            text: 'Medium'
          }, {
            value: 'Low',
            text: 'Low'
          }]
        },
        keyInFilterState: 'priority',
        valueInRow: r => r.priority,
        filter: {
          typeOfValue: 'single',
          filteringType: (fv, rv) => fv !== 'All' ? rv === fv : true
        }
      }
    }, {
      key: 'issueType',
      name: 'Issue Type',
      themeOverride,
      filtering: {
        component: 'input',
        filter: 'includes',
        valueInRow: r => \`\${r.task} \${r.id}\`,
        keyInFilterState: 'task'
      }
    }, {
      key: 'complete',
      name: '% Complete',
      themeOverride
    }], [developerIsShown, themeOverride]);
    const sortingStateAndSetter = useState<readonly SortColumn[]>([]);
    return <Box $css={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }}>
        <Box>
          <Button size="s" view="secondary" onClick={() => setDeveloperIsShown(prev => !prev)}>
            {developerIsShown ? 'Удалить колонку Developer' : 'Добавить колонку Developer'}
          </Button>
        </Box>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '60vh'
        },
        rowSize: {
          default: 'big',
          showInControl: true
        },
        highlightActiveType: 'row',
        fullScreenEnabled: true,
        controlBlock: {
          customFeatures: [
          // Обязательная кастомная фича
          {
            value: 'favorite',
            label: 'Удалить из избранного',
            Icon: IconStar,
            onClick: () => {},
            mandatory: true,
            details: {
              type: 'switch',
              label: 'В избранном',
              checked: isFavorite,
              onChange: e => setIsFavorite(e.target.checked)
            }
          }]
        },
        filtering: {
          state: filteringStateAndSetter,
          filtersInfo: {
            id: {
              label: 'id',
              clearedValue: ''
            },
            task: {
              label: 'task',
              clearedValue: ''
            },
            priority: {
              label: 'Some Label',
              clearedValue: 'All'
            },
            issueType: {
              label: 'issueType',
              clearedValue: []
            },
            complete: {
              label: 'complete',
              clearedValue: ''
            },
            date: {
              label: 'Дата',
              clearedValue: ''
            },
            globalFilter: {
              label: 'Global filter',
              clearedValue: ''
            }
          }
        },
        sorting: {
          state: sortingStateAndSetter
        }
      }} columnConfig={columnConfig} rows={rows} />
      </Box>;
  }
}`,...W.parameters?.docs?.source},description:{story:`### Динамическое добавление колонки (SimpleTable)

Рендер из стори SimpleTable без изменений конфига таблицы. Кнопка над таблицей
добавляет колонку Developer в \`columnConfig\` между Title и Priority, повторный
клик удаляет её.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'ColumnsControl: доп. пункты меню закрепления',
  render: () => {
    const [rows] = useState(createRows);
    // Шапка по умолчанию закреплена (unstickyHeader=false) → галочка есть.
    const [isHeaderPinned, setIsHeaderPinned] = useState(true);
    const [isRowsPinned, setIsRowsPinned] = useState(false);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'developer',
      name: 'Developer'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 700
      },
      // Реальное залипание шапки — «Закрепить шапку» переключает его.
      unstickyHeader: !isHeaderPinned,
      // Клик «Закрепить столбцы» без выделения → событие pin/no-selection.
      notifications: {
        onNotification: e => {
          // eslint-disable-next-line no-alert
          alert(e.message);
        }
      },
      columnsControl: {
        enable: true,
        pinning: true,
        disablePinning: ['developer'],
        pinnedDefault: ['complete']
      },
      controlBlock: {
        pinningMenu: {
          // Мёржатся с нативными (Открепить всё order=100, Закрепить
          // столбцы order=200). Итог: … → Закрепить строки → divider →
          // Закрепить шапку.
          items: [{
            value: 'pin-rows',
            label: 'Закрепить строки',
            order: 300,
            dividerAfter: true,
            icon: ctx => <IconPinListOutline size={ctx.rowSize === 'small' ? 'xs' : 's'} color={isRowsPinned ? textInfo : 'inherit'} />,
            onClick: () => setIsRowsPinned(prev => !prev)
          }, {
            value: 'pin-header',
            label: 'Закрепить шапку',
            order: 400,
            icon: ctx => <Box $css={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              visibility: isHeaderPinned ? 'visible' : 'hidden'
            }}>
                      <IconDone size={ctx.rowSize === 'small' ? 'xs' : 's'} color={textInfo} />
                    </Box>,
            onClick: () => setIsHeaderPinned(prev => !prev)
          }]
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...G.parameters?.docs?.source},description:{story:`### Доп. пункты меню закрепления (pinningMenu)

Та же таблица, что и выше, но продукт (напр. команда APE) расширяет меню
закрепления своими пунктами через \`controlBlock.pinningMenu.items\`: порядок
задаётся \`order\`, разделитель — \`dividerAfter\`, состояние/иконку контролирует
продукт. «Закрепить шапку» реально переключает залипание шапки через
\`tableConfig.unstickyHeader\` (по умолчанию закреплена — галочка есть; клик
откепляет, и при скролле шапка уезжает вверх). «Закрепить строки» — демо-пункт
без реального эффекта (иконка синеет по стейту), показывает, что пункт можно
добавить.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'developer',
      name: 'Developer'
    }, {
      key: 'tr1',
      name: 'TR'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    return <TableCanvas tableConfig={{
      selecting: {
        rowCheckboxDisabled: row => row.id === 2,
        rowShowCheckbox: row => row.id !== 3,
        state: selectingRowStateAndSetter,
        rowKeyGetter: r => r.id + r.issueType,
        showDefault: false
      },
      containerStyle: {
        height: 700
      },
      columnsControl: {
        enable: true,
        hiding: true,
        disableHiding: ['id'],
        pinning: true,
        disablePinning: ['developer'],
        reorderingAside: true,
        reorderingHeader: true,
        columnsLabel: {
          task: 'Задачи'
        },
        orderDefault: ['id', 'issueType', 'task'],
        hiddenDefault: ['tr1'],
        pinnedDefault: ['complete'],
        onConfirm: ({
          order,
          hidden,
          pinned
        }, _setters) => {
          // eslint-disable-next-line no-alert
          alert(\`
                                    order: \${order.join(', ')}
                                    pinned: \${pinned.join(', ')}
                                    hidden: \${hidden.join(', ')}
                                \`);
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'ColumnsControl: индикатор скрытых столбцов',
  render: () => {
    const [rows] = useState(createRows);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 420
      },
      rowMarkers: {
        startIndex: 1
      },
      columnsControl: {
        enable: true,
        hiding: true,
        hiddenDefault: ['priority', 'developer', 'tr1']
      }
    }} columnConfig={INDICATOR_COLS} rows={rows} />;
  }
}`,...q.parameters?.docs?.source},description:{story:`Индикатор скрытых столбцов: скрытые через настройку столбцов колонки подсвечиваются
в шапке синей полосатой линией на границе. Наведите курсор на линию, появится тултип;
двойной клик раскрывает весь скрытый промежуток. Ресайз соседней колонки за эту же
границу продолжает работать.

Здесь скрыты Priority (одна колонка) и Developer + TR (две подряд, линия одна на
весь промежуток).`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'ColumnsControl: индикатор скрытых столбцов по бокам',
  render: () => {
    const [rows] = useState(createRows);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 420
      },
      rowMarkers: {
        startIndex: 1
      },
      columnsControl: {
        enable: true,
        hiding: true,
        pinning: true,
        pinnedDefault: ['task'],
        hiddenDefault: ['id', 'complete']
      }
    }} columnConfig={INDICATOR_COLS} rows={rows} />;
  }
}`,...J.parameters?.docs?.source},description:{story:`Индикатор по бокам таблицы: скрыты первый (ID) и последний (% Complete) столбцы,
линия прижимается к левому и правому краю. Title закреплён и уезжает в начало
вместе со своей границей.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'ColumnsControl: индикатор скрытых столбцов выключен',
  render: () => {
    const [rows] = useState(createRows);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 420
      },
      rowMarkers: {
        startIndex: 1
      },
      columnsControl: {
        enable: true,
        hiding: true,
        hiddenColumnsIndicator: false,
        hiddenDefault: ['priority']
      }
    }} columnConfig={INDICATOR_COLS} rows={rows} />;
  }
}`,...Y.parameters?.docs?.source},description:{story:`Индикатор выключен: hiddenColumnsIndicator: false, столбцы скрываются как раньше,
без подсветки границ.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'ColumnsControl: индикатор скрытых столбцов в группе',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig: ColumnOrColumnGroupConfig<Row>[] = [{
      key: 'id',
      name: 'ID',
      width: 120
    }, {
      key: 'metrics',
      name: 'Показатели',
      children: [{
        key: 'task',
        name: 'План',
        width: 130
      }, {
        key: 'priority',
        name: 'Факт',
        width: 130
      }, {
        key: 'issueType',
        name: 'Прогноз',
        width: 130
      }]
    }, {
      key: 'grade',
      name: 'Оценка',
      children: [{
        key: 'developer',
        name: 'Инд',
        width: 130
      }, {
        key: 'complete',
        name: 'Итог',
        width: 130
      }]
    }];
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 420
      },
      rowMarkers: {
        startIndex: 1
      },
      columnsControl: {
        enable: true,
        hiding: true,
        hiddenDefault: ['priority', 'developer']
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...X.parameters?.docs?.source},description:{story:`Индикатор в сгруппированной шапке. Полоса живёт только в обычном (листовом) ряду
и не залезает на ячейки групп. Скрыты Факт (внутри группы «Показатели») и Инд
(внутри группы «Оценка»).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'ColumnsControl: индикатор скрытых столбцов в скваш-колонках',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig: ColumnOrColumnGroupConfig<Row>[] = [{
      key: 'id',
      name: 'ID',
      width: 100
    }, {
      key: 'deep',
      name: 'Глубокая',
      children: [{
        key: 'sub',
        name: 'Подгруппа',
        children: [{
          key: 'task',
          name: 'A',
          width: 110
        }, {
          key: 'priority',
          name: 'B',
          width: 110
        }, {
          key: 'issueType',
          name: 'B1',
          width: 110
        }]
      }]
    }, {
      key: 'developer',
      name: 'Ср',
      width: 130
    }, {
      key: 'shallow',
      name: 'Мелкая',
      children: [{
        key: 'complete',
        name: 'C',
        width: 160
      }]
    }];
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 420
      },
      rowMarkers: {
        startIndex: 1
      },
      columnsGrouping: {
        squashEmptyCells: true
      },
      columnsControl: {
        enable: true,
        hiding: true,
        hiddenDefault: ['issueType', 'developer']
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...Z.parameters?.docs?.source},description:{story:`Индикатор в скваш-колонках (высокая слитая шапка). Глубокая группа делает шапку
высокой, мелкая группа схлопывается в высокую ячейку. Подряд скрыты лист подгруппы
(B1) и большая колонка (Ср): в промежутке есть большая колонка, поэтому полоса одна
на весь промежуток и на всю высоту, тултип сверху, двойной клик раскрывает обе.`,...Z.parameters?.docs?.description}}}})))()}export{$ as n,ne as t};