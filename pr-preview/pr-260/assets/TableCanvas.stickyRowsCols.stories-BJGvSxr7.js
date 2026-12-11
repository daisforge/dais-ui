import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{c as a,f as ee}from"./tableData-DMob1pHF.js";import{Gn as te,Kn as ne,_r as re,gr as ie}from"./@salutejs/sdds-finai-CnHR6-r1.js";import{J4 as ae,Q4 as oe,f3 as se}from"./@salutejs/plasma-icons-lhXM957L.js";import{n as ce}from"./icons-KmSC5PKE.js";import{i as le,r as ue}from"./TextField-BK5Xf78u.js";import{n as de,t as fe}from"./storySourceDoc-CZAtbknf.js";import{n as pe,t as me}from"./DocStoryTemplate-Dj8NMSo9.js";import{i as he,n as ge,r as o,t as s}from"./TableCanvas-BT8zRLNW.js";import{n as _e,t as c}from"./StoryHint-DH_h-Xvr.js";var ve=n({ChunkLoading:()=>Q,LargeData:()=>K,MillionRowsByIndexes:()=>X,Playground:()=>$,RowsAndColumns:()=>F,StickyColumns:()=>M,StickyColumnsByPredicate:()=>N,StickyMergedColumn:()=>G,StickyRows:()=>P,VariableRowHeight:()=>B,WithColumnGroups:()=>R,WithMergedCells:()=>W,WithPinnedColumns:()=>I,WithSorting:()=>z,WithSummaryRows:()=>V,__namedExportsOrder:()=>Be,default:()=>ye});function l(e=40){let t=a(7),n=h.map(n=>{let r=Array.from({length:e},(e,r)=>({kind:`item`,region:n,manager:`Менеджер ${r+1}`,product:g[r%g.length]??``,months:m.map(()=>Math.round(t()*900+100))}));return{subtotal:{kind:`subtotal`,region:n,manager:`—`,product:`Итого: ${n}`,months:v(r)},items:r}});return[{kind:`total`,region:`Все регионы`,manager:`—`,product:`Итого по банку`,months:v(n.map(({subtotal:e})=>e))},...n.flatMap(({subtotal:e,items:t})=>[e,...t])].map((e,t)=>({...e,id:t+1,total:_(e.months)}))}function u({sortable:e=!1}={}){let t=e?`numberSort`:void 0;return[{key:`id`,name:`№`,width:64,sortingType:t},{key:`region`,name:`Регион`,width:180,sortingType:e?`stringSort`:void 0,renderCell:Ce},{key:`manager`,name:`Менеджер`,width:150,renderCell:we},{key:`product`,name:`Продукт`,width:240,renderCell:Te},...m.map((e,t)=>({key:`m${t+1}`,name:e,width:130,renderCell:Ee(t)})),{key:`total`,name:`Год`,width:200,sortingType:t,renderCell:T},{key:`checked`,name:`Сверено`,width:110,renderCell:E},{key:`actions`,name:`Действия`,width:220,renderCell:D}].map(e=>({...e,themeOverride:be}))}var d,f,ye,p,m,h,g,_,v,y,b,be,xe,Se,x,S,C,Ce,we,Te,Ee,w,T,E,D,O,k,A,j,M,De,N,P,F,I,L,R,Oe,ke,z,Ae,B,je,Me,Ne,V,H,U,W,G,K,q,Pe,Fe,J,Y,Ie,Le,X,Z,Q,Re,ze,$,Be;function Ve(){return(Ve=e((()=>{ee(),pe(),_e(),fe(),re(),ne(),ge(),he(),le(),ce(),d=t(r(),1),f=i(),ye={title:`Локальные компоненты/TableCanvas/StickyRowsCols`,tags:[`!autodocs`],parameters:{docs:{page:me}}},p=de({preCode:`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,previewSource:`shown`}),m=[`Янв`,`Фев`,`Мар`,`Апр`,`Май`,`Июн`,`Июл`,`Авг`,`Сен`,`Окт`,`Ноя`,`Дек`],h=[`Москва`,`Санкт-Петербург`,`Казань`,`Новосибирск`,`Екатеринбург`],g=[`Кредиты`,`Депозиты`,`Карты`,`Ипотека`,`Страхование`],_=e=>e.reduce((e,t)=>e+t,0),v=e=>m.map((t,n)=>_(e.map(e=>e.months[n]??0))),y=e=>e.toLocaleString(`ru-RU`),b={total:`rgba(46, 170, 220, 0.2)`,subtotal:`rgba(46, 170, 220, 0.08)`},be=({row:e})=>{let t=b[e.kind];return t?{bgCell:t}:void 0},xe={Москва:`accent`,"Санкт-Петербург":`positive`,Казань:`warning`,Новосибирск:`dark`,Екатеринбург:`negative`},Se=48,x=1e3,S=e=>({direction:`row`,alignItems:`center`,columnGap:8,padding:{left:e.cellHorizontalPadding,right:e.cellHorizontalPadding},style:{width:`100%`}}),C=e=>e.baseFontStyle.replace(/^\d+/,`600`),Ce=({row:e,theme:t})=>(0,f.jsx)(s.Container,{...S(t),children:(0,f.jsx)(s.Badge,{text:e.region,view:e.kind===`total`?`dark`:xe[e.region]??`default`,size:e.kind===`item`?`s`:`m`,pilled:!0})}),we=({row:e,theme:t})=>(0,f.jsx)(s.Container,{...S(t),children:e.kind===`item`?(0,f.jsx)(s.Link,{onClick:()=>console.log(`Открыть менеджера`,e.manager),children:e.manager}):(0,f.jsx)(s.Text,{font:t.baseFontStyle,children:e.manager})}),Te=({row:e,theme:t})=>(0,f.jsxs)(s.Container,{...S(t),children:[(0,f.jsx)(s.Icon,{icon:e.kind===`item`?(0,f.jsx)(se,{}):(0,f.jsx)(oe,{}),size:16,color:e.kind===`item`?t.tokens.textAccent:t.tokens.textWarning}),(0,f.jsx)(s.Text,{font:e.kind===`item`?t.baseFontStyle:C(t),children:e.product})]}),Ee=e=>({row:t,theme:n})=>{let r=t.months[e]??0,i=Math.max(2,Math.round(Math.min(r,x)/x*Se));return(0,f.jsxs)(s.Container,{...S(n),children:[t.kind===`item`&&(0,f.jsx)(s.Rect,{color:n.tokens.textAccent,style:{width:i,height:6}}),(0,f.jsx)(s.Text,{font:t.kind===`item`?n.baseFontStyle:C(n),children:y(r)})]})},w=_(l().filter(e=>e.kind===`item`).map(e=>e.total))/(h.length*40),T=({row:e,theme:t})=>(0,f.jsxs)(s.Container,{...S(t),children:[(0,f.jsx)(s.Text,{font:e.kind===`item`?t.baseFontStyle:C(t),children:y(e.total)}),e.kind!==`item`&&(0,f.jsx)(s.Badge,{text:`Итог`,view:`accent`,size:`xs`,transparent:!0}),e.kind===`item`&&(0,f.jsx)(s.Badge,{text:e.total>=w?`Выше плана`:`Ниже плана`,view:e.total>=w?`positive`:`negative`,size:`xs`,transparent:!0})]}),E=({row:e,theme:t})=>(0,f.jsx)(s.Container,{...S(t),children:e.kind===`item`&&(0,f.jsx)(s.Checkbox,{checked:e.id%3==0,size:16})}),D=({row:e,theme:t,hovered:n})=>{let r=e.kind===`item`&&n.rowHover;return(0,f.jsxs)(s.Container,{...S(t),children:[e.kind!==`item`&&(0,f.jsx)(s.Button,{view:`accent`,size:`xs`,onClick:()=>console.log(`Детали`,e.region),children:`Детали`}),r&&(0,f.jsx)(s.Button,{view:`secondary`,size:`xs`,onClick:()=>console.log(`Открыть`,e.id),children:`Открыть`}),r&&(0,f.jsx)(s.IconButton,{icon:(0,f.jsx)(ae,{color:`#1d1d1f`,size:`xs`}),view:`clear`,buttonSize:`xs`,tooltip:`Просмотр`}),r&&(0,f.jsx)(s.IconButton,{icon:(0,f.jsx)(oe,{color:`#1d1d1f`,size:`xs`}),view:`clear`,buttonSize:`xs`,tooltip:`В избранное`})]})},O=l(),k=u(),A={height:`600px`},j=e=>e.kind!==`item`,M={...p,name:`Липкие колонки`,render:()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(c,{children:[`Прокрутите вправо: колонка `,(0,f.jsx)(`b`,{children:`Регион`}),` прилипает к левому краю, а`,` `,(0,f.jsx)(`b`,{children:`Год`}),` встаёт рядом с ней, когда доедет.`]}),(0,f.jsx)(o,{tableConfig:{containerStyle:A,stickyColumns:[`region`,`total`]},columnConfig:k,rows:O})]})},De=new Set([`m1`,`m4`,`m7`,`m10`]),N={...p,name:`Липкие колонки по условию`,render:()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(c,{children:[`Колонки заданы функцией: липкими становятся первые месяцы кварталов. Прокрутите вправо — `,(0,f.jsx)(`b`,{children:`Янв`}),`, `,(0,f.jsx)(`b`,{children:`Апр`}),`, `,(0,f.jsx)(`b`,{children:`Июл`}),`, `,(0,f.jsx)(`b`,{children:`Окт`}),` по очереди встают у левого края.`]}),(0,f.jsx)(o,{tableConfig:{containerStyle:{height:`600px`,width:`760px`},stickyColumns:e=>De.has(e.key)},columnConfig:k,rows:O})]})},P={...p,name:`Липкие строки`,render:()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(c,{children:`Прокрутите вниз: итоги собираются под шапкой — сначала общий, затем итог каждого региона, до которого вы доскроллили.`}),(0,f.jsx)(o,{tableConfig:{containerStyle:A,stickyRows:j},columnConfig:k,rows:O})]})},F={...p,name:`Строки и колонки вместе`,render:()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(c,{children:[`Липкие колонки `,(0,f.jsx)(`b`,{children:`Продукт`}),` и `,(0,f.jsx)(`b`,{children:`Год`}),`, липкие строки — общий итог и итог по Казани. Нумерация строк остаётся слева.`]}),(0,f.jsx)(o,{tableConfig:{containerStyle:A,rowMarkers:{startIndex:1},stickyColumns:[`product`,`total`],stickyRows:e=>e.kind===`total`||e.kind===`subtotal`&&e.region===`Казань`},columnConfig:k,rows:O})]})},I={...p,name:`Вместе с закреплёнными колонками`,render:()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(c,{children:[`Колонка `,(0,f.jsx)(`b`,{children:`№`}),` закреплена всегда (`,(0,f.jsx)(`code`,{children:`columnsControl.pinnedDefault`}),`), а `,(0,f.jsx)(`b`,{children:`Продукт`}),` и`,` `,(0,f.jsx)(`b`,{children:`Июн`}),` прилипают правее неё. Закрепление можно менять в меню колонок.`]}),(0,f.jsx)(o,{tableConfig:{containerStyle:A,columnsControl:{enable:!0,pinning:!0,pinnedDefault:[`id`]},stickyColumns:[`product`,`m6`],stickyRows:e=>e.kind===`total`},columnConfig:k,rows:O})]})},L=[{key:`group-info`,name:`Подразделение`,children:k.slice(0,4)},{key:`group-h1`,name:`1 полугодие`,children:k.slice(4,10)},{key:`group-h2`,name:`2 полугодие`,children:k.slice(10,16)},...k.slice(16)],R={...p,name:`С группировкой колонок`,render:()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(c,{children:[`Группа в шапке разрывается на границе липкой зоны: `,(0,f.jsx)(`b`,{children:`Регион`}),` `,`остаётся под «Подразделением», а `,(0,f.jsx)(`b`,{children:`Июл`}),` прилипает вместе с подписью своей группы.`]}),(0,f.jsx)(o,{tableConfig:{containerStyle:A,stickyColumns:[`region`,`m7`],stickyRows:j},columnConfig:L,rows:O})]})},Oe=u({sortable:!0}),ke=l(15),z={...p,name:`С сортировкой`,render:()=>{let e=(0,d.useState)([]);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(c,{children:[`Отсортируйте по `,(0,f.jsx)(`b`,{children:`Году`}),`: итоги переедут на новые места, но останутся липкими — строки задаются условием, а не номером.`]}),(0,f.jsx)(o,{tableConfig:{containerStyle:A,sorting:{state:e},stickyColumns:[`region`],stickyRows:j},columnConfig:Oe,rows:ke})]})}},Ae={total:64,subtotal:48},B={...p,name:`Разная высота строк`,render:()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(c,{children:`Общий итог высотой 64 px, итоги регионов — 48 px. Полоса прилипших строк растёт ступенями, строки под ней уходят без зазоров.`}),(0,f.jsx)(o,{tableConfig:{containerStyle:A,rowHeight:(e,t)=>Ae[e.kind]??t.rowSizeValue,stickyColumns:[`product`],stickyRows:j},columnConfig:k,rows:O})]})},je=[{label:`Сумма по строкам`,total:_(O.filter(e=>e.kind===`item`).map(e=>e.total))}],Me=e=>({row:t})=>e===`product`?t.label:e===`total`?y(t.total):``,Ne=u().map(e=>({...e,renderSummaryCell:Me(e.key)})),V={...p,name:`С итоговой строкой снизу`,render:()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(c,{children:[`Итоги регионов прилипают сверху, а итоговая строка (`,(0,f.jsx)(`code`,{children:`bottomSummaryRows`}),`) всегда закреплена снизу.`]}),(0,f.jsx)(o,{tableConfig:{containerStyle:A,summaryRows:{showDefault:!0,showInControl:!0},stickyColumns:[`product`,`total`],stickyRows:e=>e.kind===`subtotal`},columnConfig:Ne,rows:O,bottomSummaryRows:je})]})},H=l(12),U=k.map(e=>e.key===`region`?{...e,themeOverride:void 0,renderCell:void 0}:e),W={...p,name:`Со слитыми ячейками`,render:()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(c,{children:`Регионы слиты в одну ячейку. Когда итог по Санкт-Петербургу прилипает, название региона переезжает в прилипшую строку, а остаток блока прокручивается под ней.`}),(0,f.jsx)(o,{tableConfig:{containerStyle:A,mergeCells:{mergeByCellValues:[`region`]},stickyColumns:[`product`],stickyRows:e=>e.kind===`subtotal`&&e.region===`Санкт-Петербург`},columnConfig:U,rows:H})]})},G={...p,name:`Липкая колонка со слитыми ячейками`,render:()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(c,{children:[`Колонка `,(0,f.jsx)(`b`,{children:`Регион`}),` слита по значениям и при этом липкая. Прокрутите вправо — слитые блоки регионов прилипают к левому краю целиком; прокрутите вниз — итоги регионов прилипают под шапкой, и название региона переезжает в прилипшую строку.`]}),(0,f.jsx)(o,{tableConfig:{containerStyle:A,mergeCells:{mergeByCellValues:[`region`]},stickyColumns:[`region`],stickyRows:e=>e.kind===`subtotal`},columnConfig:U,rows:H})]})},K={...p,name:`20 000 строк`,render:()=>{let[e]=(0,d.useState)(()=>l(4e3));return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(c,{children:`20 000 строк и 17 колонок: позиции считаются только по видимым строкам, поэтому прокрутка остаётся плавной.`}),(0,f.jsx)(o,{tableConfig:{containerStyle:A,rowMarkers:{startIndex:1},stickyColumns:[`region`,`total`],stickyRows:j},columnConfig:k,rows:e})]})}},q=5e4,Pe=(e,t)=>(e*7+t*13)%89*10+100,Fe=e=>{let t=`Регион ${Math.floor(e/q)+1}`;return e===0?{id:1,kind:`total`,region:`Все регионы`,product:`Итого`}:e%q===0?{id:e+1,kind:`subtotal`,region:t,product:`Итого: ${t}`}:{id:e+1,kind:`item`,region:t,product:g[e%g.length]??``}},J=(e,t)=>Array.from({length:t},(t,n)=>Fe(e+n)),Y=[{key:`id`,name:`№`,width:100},{key:`region`,name:`Регион`,width:160},{key:`product`,name:`Продукт`,width:180},...m.map((e,t)=>({key:`m${t+1}`,name:e,width:110,renderCell:({row:e})=>y(Pe(e.id,t))}))].map(e=>({...e,themeOverride:({row:e})=>{let t=b[e.kind];return t?{bgCell:t}:void 0}})),Ie=1e6,Le=[0,25e4,5e5,75e4],X={...p,name:`1 000 000 строк, липкие по индексам`,render:()=>{let[e]=(0,d.useState)(()=>J(0,Ie));return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(c,{children:[`Миллион строк. Липкие строки переданы индексами (`,(0,f.jsx)(`code`,{children:`stickyRows: [0, 250000, …]`}),`) — таблица не проходит по строкам вообще. Перетащите ползунок прокрутки вниз.`]}),(0,f.jsx)(o,{tableConfig:{containerStyle:A,stickyColumns:[`region`],stickyRows:Le},columnConfig:Y,rows:e})]})}},Z=q,Q={...p,name:`Подгрузка чанками`,render:()=>{let[e,t]=(0,d.useState)(()=>J(0,Z)),n=(0,d.useRef)(0),[r,i]=(0,d.useState)(0),a=(0,d.useCallback)(e=>(n.current+=1,e.kind!==`item`),[]);return(0,d.useEffect)(()=>i(n.current),[e]),(0,f.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,f.jsxs)(c,{children:[`Строки подгружаются чанками по `,y(Z),`. Липкие строки заданы предикатом; его результаты кешируются, поэтому после подгрузки он вызывается только для новых строк — счётчик растёт на размер чанка, а не на всю таблицу.`]}),(0,f.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`center`},children:[(0,f.jsxs)(ie,{size:`s`,view:`secondary`,onClick:()=>t(e=>[...e,...J(e.length,Z)]),children:[`Загрузить ещё `,y(Z)]}),(0,f.jsxs)(`span`,{children:[`Строк: `,(0,f.jsx)(`b`,{children:y(e.length)}),` · вызовов предиката:`,` `,(0,f.jsx)(`b`,{children:y(r)})]})]}),(0,f.jsx)(o,{tableConfig:{containerStyle:{height:`540px`},stickyColumns:[`region`],stickyRows:a},columnConfig:Y,rows:e})]})}},Re=l(20),ze=e=>new Set(e.split(/[,\s]+/).map(Number).filter(Number.isInteger)),$={...de({previewSource:`hidden`}),name:`Песочница`,render:()=>{let[e,t]=(0,d.useState)([`region`,`total`]),[n,r]=(0,d.useState)(`1, 2, 23`),i=(0,d.useMemo)(()=>{let e=ze(n);return t=>e.has(t.id)},[n]),a=(e,n)=>t(t=>n?[...t,e]:t.filter(t=>t!==e));return(0,f.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16},children:[(0,f.jsxs)(c,{children:[`Укажите номера липких строк (колонка `,(0,f.jsx)(`b`,{children:`№`}),`) и отметьте липкие колонки — таблица обновится сразу.`]}),(0,f.jsx)(`div`,{style:{width:320},children:(0,f.jsx)(ue,{size:`s`,label:`Липкие строки`,labelPlacement:`outer`,placeholder:`Например: 1, 2, 23`,value:n,onChange:e=>r(e.target.value)})}),(0,f.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`8px 20px`},children:k.map(({key:t,name:n})=>(0,f.jsx)(te,{size:`s`,label:typeof n==`string`?n:t,checked:e.includes(t),onChange:e=>a(t,e.target.checked)},t))}),(0,f.jsx)(o,{tableConfig:{containerStyle:{height:`520px`},rowMarkers:{startIndex:1},stickyColumns:e,stickyRows:i},columnConfig:k,rows:Re})]})}},Be=[`StickyColumns`,`StickyColumnsByPredicate`,`StickyRows`,`RowsAndColumns`,`WithPinnedColumns`,`WithColumnGroups`,`WithSorting`,`VariableRowHeight`,`WithSummaryRows`,`WithMergedCells`,`StickyMergedColumn`,`LargeData`,`MillionRowsByIndexes`,`ChunkLoading`,`Playground`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...source,
  name: 'Липкие колонки',
  render: () => <>
      <StoryHint>
        Прокрутите вправо: колонка <b>Регион</b> прилипает к левому краю, а{' '}
        <b>Год</b> встаёт рядом с ней, когда доедет.
      </StoryHint>
      <TableCanvas tableConfig={{
      containerStyle: CONTAINER_STYLE,
      stickyColumns: ['region', 'total']
    }} columnConfig={COLUMNS} rows={REPORT_ROWS} />
    </>
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...source,
  name: 'Липкие колонки по условию',
  render: () => <>
      <StoryHint>
        Колонки заданы функцией: липкими становятся первые месяцы кварталов.
        Прокрутите вправо — <b>Янв</b>, <b>Апр</b>, <b>Июл</b>, <b>Окт</b> по
        очереди встают у левого края.
      </StoryHint>
      <TableCanvas tableConfig={{
      containerStyle: {
        height: '600px',
        width: '760px'
      },
      stickyColumns: column => QUARTER_START_MONTHS.has(column.key)
    }} columnConfig={COLUMNS} rows={REPORT_ROWS} />
    </>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...source,
  name: 'Липкие строки',
  render: () => <>
      <StoryHint>
        Прокрутите вниз: итоги собираются под шапкой — сначала общий, затем итог
        каждого региона, до которого вы доскроллили.
      </StoryHint>
      <TableCanvas tableConfig={{
      containerStyle: CONTAINER_STYLE,
      stickyRows: isSubtotalOrTotal
    }} columnConfig={COLUMNS} rows={REPORT_ROWS} />
    </>
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...source,
  name: 'Строки и колонки вместе',
  render: () => <>
      <StoryHint>
        Липкие колонки <b>Продукт</b> и <b>Год</b>, липкие строки — общий итог и
        итог по Казани. Нумерация строк остаётся слева.
      </StoryHint>
      <TableCanvas tableConfig={{
      containerStyle: CONTAINER_STYLE,
      rowMarkers: {
        startIndex: 1
      },
      stickyColumns: ['product', 'total'],
      stickyRows: row => row.kind === 'total' || row.kind === 'subtotal' && row.region === 'Казань'
    }} columnConfig={COLUMNS} rows={REPORT_ROWS} />
    </>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...source,
  name: 'Вместе с закреплёнными колонками',
  render: () => <>
      <StoryHint>
        Колонка <b>№</b> закреплена всегда (
        <code>columnsControl.pinnedDefault</code>), а <b>Продукт</b> и{' '}
        <b>Июн</b> прилипают правее неё. Закрепление можно менять в меню
        колонок.
      </StoryHint>
      <TableCanvas tableConfig={{
      containerStyle: CONTAINER_STYLE,
      columnsControl: {
        enable: true,
        pinning: true,
        pinnedDefault: ['id']
      },
      stickyColumns: ['product', 'm6'],
      stickyRows: row => row.kind === 'total'
    }} columnConfig={COLUMNS} rows={REPORT_ROWS} />
    </>
}`,...I.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...source,
  name: 'С группировкой колонок',
  render: () => <>
      <StoryHint>
        Группа в шапке разрывается на границе липкой зоны: <b>Регион</b>{' '}
        остаётся под «Подразделением», а <b>Июл</b> прилипает вместе с подписью
        своей группы.
      </StoryHint>
      <TableCanvas tableConfig={{
      containerStyle: CONTAINER_STYLE,
      stickyColumns: ['region', 'm7'],
      stickyRows: isSubtotalOrTotal
    }} columnConfig={GROUPED_COLUMNS} rows={REPORT_ROWS} />
    </>
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  ...source,
  name: 'С сортировкой',
  render: () => {
    const sortingState = useState<readonly SortColumn[]>([]);
    return <>
        <StoryHint>
          Отсортируйте по <b>Году</b>: итоги переедут на новые места, но
          останутся липкими — строки задаются условием, а не номером.
        </StoryHint>
        <TableCanvas tableConfig={{
        containerStyle: CONTAINER_STYLE,
        sorting: {
          state: sortingState
        },
        stickyColumns: ['region'],
        stickyRows: isSubtotalOrTotal
      }} columnConfig={SORTABLE_COLUMNS} rows={SHORT_REPORT_ROWS} />
      </>;
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...source,
  name: 'Разная высота строк',
  render: () => <>
      <StoryHint>
        Общий итог высотой 64 px, итоги регионов — 48 px. Полоса прилипших строк
        растёт ступенями, строки под ней уходят без зазоров.
      </StoryHint>
      <TableCanvas tableConfig={{
      containerStyle: CONTAINER_STYLE,
      rowHeight: (row, size) => ROW_HEIGHT_BY_KIND[row.kind] ?? size.rowSizeValue,
      stickyColumns: ['product'],
      stickyRows: isSubtotalOrTotal
    }} columnConfig={COLUMNS} rows={REPORT_ROWS} />
    </>
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...source,
  name: 'С итоговой строкой снизу',
  render: () => <>
      <StoryHint>
        Итоги регионов прилипают сверху, а итоговая строка (
        <code>bottomSummaryRows</code>) всегда закреплена снизу.
      </StoryHint>
      <TableCanvas tableConfig={{
      containerStyle: CONTAINER_STYLE,
      summaryRows: {
        showDefault: true,
        showInControl: true
      },
      stickyColumns: ['product', 'total'],
      stickyRows: row => row.kind === 'subtotal'
    }} columnConfig={COLUMNS_WITH_SUMMARY} rows={REPORT_ROWS} bottomSummaryRows={SUMMARY_ROWS} />
    </>
}`,...V.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...source,
  name: 'Со слитыми ячейками',
  render: () => <>
      <StoryHint>
        Регионы слиты в одну ячейку. Когда итог по Санкт-Петербургу прилипает,
        название региона переезжает в прилипшую строку, а остаток блока
        прокручивается под ней.
      </StoryHint>
      <TableCanvas tableConfig={{
      containerStyle: CONTAINER_STYLE,
      mergeCells: {
        mergeByCellValues: ['region']
      },
      stickyColumns: ['product'],
      stickyRows: row => row.kind === 'subtotal' && row.region === 'Санкт-Петербург'
    }} columnConfig={MERGE_COLUMNS} rows={MERGE_REPORT_ROWS} />
    </>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...source,
  name: 'Липкая колонка со слитыми ячейками',
  render: () => <>
      <StoryHint>
        Колонка <b>Регион</b> слита по значениям и при этом липкая. Прокрутите
        вправо — слитые блоки регионов прилипают к левому краю целиком;
        прокрутите вниз — итоги регионов прилипают под шапкой, и название
        региона переезжает в прилипшую строку.
      </StoryHint>
      <TableCanvas tableConfig={{
      containerStyle: CONTAINER_STYLE,
      mergeCells: {
        mergeByCellValues: ['region']
      },
      stickyColumns: ['region'],
      stickyRows: row => row.kind === 'subtotal'
    }} columnConfig={MERGE_COLUMNS} rows={MERGE_REPORT_ROWS} />
    </>
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...source,
  name: '20 000 строк',
  render: () => {
    const [rows] = useState(() => createReportRows(4000));
    return <>
        <StoryHint>
          20 000 строк и 17 колонок: позиции считаются только по видимым
          строкам, поэтому прокрутка остаётся плавной.
        </StoryHint>
        <TableCanvas tableConfig={{
        containerStyle: CONTAINER_STYLE,
        rowMarkers: {
          startIndex: 1
        },
        stickyColumns: ['region', 'total'],
        stickyRows: isSubtotalOrTotal
      }} columnConfig={COLUMNS} rows={rows} />
      </>;
  }
}`,...K.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  ...source,
  name: '1 000 000 строк, липкие по индексам',
  render: () => {
    const [rows] = useState(() => createBigRows(0, MILLION));
    return <>
        <StoryHint>
          Миллион строк. Липкие строки переданы индексами (
          <code>stickyRows: [0, 250000, …]</code>) — таблица не проходит по
          строкам вообще. Перетащите ползунок прокрутки вниз.
        </StoryHint>
        <TableCanvas tableConfig={{
        containerStyle: CONTAINER_STYLE,
        stickyColumns: ['region'],
        stickyRows: MILLION_STICKY_ROWS
      }} columnConfig={BIG_COLUMNS} rows={rows} />
      </>;
  }
}`,...X.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  ...source,
  name: 'Подгрузка чанками',
  render: () => {
    const [rows, setRows] = useState(() => createBigRows(0, CHUNK_SIZE));
    const predicateCalls = useRef(0);
    const [callsShown, setCallsShown] = useState(0);
    const isSticky = useCallback((row: BigRow) => {
      predicateCalls.current += 1;
      return row.kind !== 'item';
    }, []);
    useEffect(() => setCallsShown(predicateCalls.current), [rows]);
    const loadChunk = () => setRows(current => [...current, ...createBigRows(current.length, CHUNK_SIZE)]);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }}>
        <StoryHint>
          Строки подгружаются чанками по {formatNumber(CHUNK_SIZE)}. Липкие
          строки заданы предикатом; его результаты кешируются, поэтому после
          подгрузки он вызывается только для новых строк — счётчик растёт на
          размер чанка, а не на всю таблицу.
        </StoryHint>
        <div style={{
        display: 'flex',
        gap: 16,
        alignItems: 'center'
      }}>
          <Button size="s" view="secondary" onClick={loadChunk}>
            Загрузить ещё {formatNumber(CHUNK_SIZE)}
          </Button>
          <span>
            Строк: <b>{formatNumber(rows.length)}</b> · вызовов предиката:{' '}
            <b>{formatNumber(callsShown)}</b>
          </span>
        </div>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '540px'
        },
        stickyColumns: ['region'],
        stickyRows: isSticky
      }} columnConfig={BIG_COLUMNS} rows={rows} />
      </div>;
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    previewSource: 'hidden'
  }),
  name: 'Песочница',
  render: () => {
    const [stickyColumns, setStickyColumns] = useState(['region', 'total']);
    const [stickyIdsText, setStickyIdsText] = useState('1, 2, 23');
    const stickyRows = useMemo(() => {
      const ids = parseIds(stickyIdsText);
      return (row: ReportRow) => ids.has(row.id);
    }, [stickyIdsText]);
    const toggleColumn = (key: string, checked: boolean) => setStickyColumns(current => checked ? [...current, key] : current.filter(item => item !== key));
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }}>
        <StoryHint>
          Укажите номера липких строк (колонка <b>№</b>) и отметьте липкие
          колонки — таблица обновится сразу.
        </StoryHint>
        <div style={{
        width: 320
      }}>
          <TextField size="s" label="Липкие строки" labelPlacement="outer" placeholder="Например: 1, 2, 23" value={stickyIdsText} onChange={event => setStickyIdsText(event.target.value)} />
        </div>
        <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px 20px'
      }}>
          {COLUMNS.map(({
          key,
          name
        }) => <Checkbox key={key} size="s" label={typeof name === 'string' ? name : key} checked={stickyColumns.includes(key)} onChange={event => toggleColumn(key, event.target.checked)} />)}
        </div>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '520px'
        },
        rowMarkers: {
          startIndex: 1
        },
        stickyColumns,
        stickyRows
      }} columnConfig={COLUMNS} rows={PLAYGROUND_ROWS} />
      </div>;
  }
}`,...$.parameters?.docs?.source}}}})))()}export{Ve as n,ve as t};