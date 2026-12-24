import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Aa as a,ka as o}from"./@salutejs/sdds-finai-j9HPtmNA.js";import{n as s,t as c}from"./ModalDF-BqmrMIe8.js";import{Q4 as l}from"./@salutejs/plasma-icons-C_x79HGT.js";import{n as ee}from"./icons-9WwuuhhJ.js";import{F as te,P as ne,a as re,o as ie}from"./TableGlide-5u-QzSxV.js";import{n as ae,t as u}from"./getFuncAsString-lTsHmeEE.js";import{n as d,t as oe}from"./storySourceDoc-CZAtbknf.js";import{i as se,n as ce,r as f,t as p}from"./TableCanvas-BMQyGVES.js";var le=n({Columns:()=>N,EmptyLevel:()=>$,ExternalDrop:()=>J,FullPreview:()=>V,Groups:()=>P,HorizontalLevels:()=>Z,LinkedColumns:()=>Y,ModalPreview:()=>U,PartialGroup:()=>G,Rules:()=>I,Scroll:()=>R,Sidebar:()=>W,__namedExportsOrder:()=>Ae,default:()=>b});function m({columns:e,hint:t,config:n,narrow:r,data:i=x}){let[a,s]=(0,h.useState)(0);return(0,g.jsxs)(`div`,{style:{maxWidth:r?740:1400,margin:`16px auto`,fontFamily:`SBSans, Arial, sans-serif`,fontSize:14},children:[(0,g.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:20,marginBottom:16},children:[(0,g.jsx)(`div`,{style:{flex:1,lineHeight:1.5},children:t}),(0,g.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>s(e=>e+1),children:`Исходный порядок`})]}),(0,g.jsx)(f,{rows:i,columnConfig:e,tableConfig:{headerDrag:n,resizableColumn:!0,containerStyle:{height:410}}},a)]})}function ue({modal:e=!1}){let[t,n]=(0,h.useState)(!1),[r,i]=(0,h.useState)(!1),a=(0,g.jsx)(f,{rows:x,columnConfig:z,tableConfig:{headerDrag:{},fullScreenEnabled:{state:[r,i],showInControl:r},containerStyle:{height:350}}});return(0,g.jsxs)(`div`,{style:{maxWidth:570,margin:`16px auto`,fontFamily:`Arial, sans-serif`,lineHeight:1.5},children:[(0,g.jsx)(`p`,{children:`Потяните «Аудиторию» за шесть точек. В превью видны обе подгруппы и звезда рядом с «Оценкой» за правой границей таблицы.`}),e?(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(o,{onClick:()=>n(!0),children:`Открыть таблицу в модальном окне`}),(0,g.jsx)(c,{opened:t,onClose:()=>n(!1),children:(0,g.jsxs)(c.Main,{children:[(0,g.jsx)(c.Header,{title:`Показатели аудитории`}),(0,g.jsx)(c.Content,{children:(0,g.jsxs)(`div`,{style:{width:`min(570px, 70vw)`},children:[(0,g.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>i(!0),children:`На весь экран`}),a]})})]})})]}):(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>i(!0),children:`На весь экран`}),a]})]})}function de({confirm:e=!1}){let[t,n]=(0,h.useState)(`Перенесите «План продаж» перед «Городом» и сравните порядок справа.`),[r,i]=(0,h.useState)(0);return(0,g.jsxs)(`div`,{style:{font:`14px Arial, sans-serif`,margin:16},children:[(0,g.jsx)(`p`,{children:`Меняйте порядок в шапке или в списке справа. «Город» нельзя взять. «Команда» может встать только после факта затрат или перед планом продаж.`}),(0,g.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>{n(`Восстановлен исходный порядок`),i(e=>e+1)},children:`Исходный порядок`}),(0,g.jsx)(`p`,{"aria-live":`polite`,children:t}),(0,g.jsx)(f,{rows:x,columnConfig:D,tableConfig:{containerStyle:{height:560},columnsControl:{enable:!0,applyMode:e?`confirm`:`instant`},sidebarConfig:{defaultOpen:!0,defaultTabs:[{id:`tableSettings`,showInSidebar:!1}]},headerDrag:{disabledKeys:[`city`],rules:{team:{before:[`salesPlan`],after:[`costFact`]}},onMove:({origin:e,nextOrder:t})=>n(`${e===`header`?`Шапка`:`Панель`} · ${t.join(` → `)}`)}}},r)]})}function fe(e){return[{key:`money`,name:`Финансы`,children:e===`money`?[K,q]:[q]},...e===`root`?[K]:[],{key:`audience`,name:`Аудитория`,children:[{key:`activity`,name:`Активность`,children:[...T,...e===`activity`?[K]:[]]}]}]}function pe({headerOnly:e}){let[t,n]=(0,h.useState)(`money`),[r,i]=(0,h.useState)(),a={money:`вернуть в «Финансы»`,root:`поднять в корень перед «Аудиторией»`,activity:`вложить в «Активность»`},s=h.useMemo(()=>fe(t),[t]);return(0,g.jsxs)(`div`,{style:{font:`14px Arial, sans-serif`,margin:16},children:[(0,g.jsx)(`p`,{children:`Тяните «Продажи» на «Аудиторию», чтобы поднять группу в корень, или внутрь «Активности», чтобы опустить на третий уровень. Для возврата наведите на «Финансы».`}),(0,g.jsx)(`p`,{children:e?`Берём только заголовок. После подтверждения приложение перенесёт уровень и заново привяжет его дочерние показатели.`:`Берём всю ветвь. Вертикальная линия — перед группой, горизонтальная — внутрь.`}),(0,g.jsx)(f,{rows:x,columnConfig:s,tableConfig:{containerStyle:{height:410},columnsControl:{enable:!0},sidebarConfig:{customTabs:[{id:`report`,label:`Отчёт`,title:`Отчёт`,icon:(0,g.jsx)(l,{}),showInSidebar:!0,content:(0,g.jsx)(`p`,{children:`Порядком управляет приложение. Вкладка «Столбцы» скрыта.`})}]},headerDrag:{enabled:!r,canDrag:e=>e===`sales`,resolveDrag:t=>e?`header`:t.leafKeys,resolveTarget:({hover:e})=>e?e.key===`audience`&&t!==`root`?{header:e,side:`before`,indicator:`branch`}:(e.key===`activity`||e.key===`money`)&&e.key!==t?{header:e,side:`inside`}:null:null,onDrop:({target:e})=>{if(e.kind===`custom`||e.kind===`outside`)return;let t=e.header.key;t===`audience`?i(`root`):(t===`activity`||t===`money`)&&i(t)}}}}),r&&(0,g.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`,marginTop:12},children:[(0,g.jsxs)(`span`,{children:[`«Продажи» — `,a[r],`?`]}),(0,g.jsx)(o,{size:`xs`,onClick:()=>{n(r),i(void 0)},children:`Применить`}),(0,g.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>i(void 0),children:`Отмена`})]})]})}function me(e){let t=e?`year`:`quarter`,n=e?`quarter`:`year`,r=[`upper0`,`upper1`],i=X.map((e,t)=>`lower${t}`);return{columns:[{key:t,name:e?`Год`:`Квартал`,children:[{key:n,name:e?`Квартал`:`Год`,children:[{key:`city`,name:`Город`,width:200}]}]},...Array.from(new Set(X.map(e=>e[t]))).map((e,r)=>({key:`upper${r}`,name:e,children:X.filter(n=>n[t]===e).map((e,t)=>({key:`lower${2*r+t}`,name:e[n],children:[{key:e.key,name:`Выручка`,width:170}]}))}))],levels:[{key:t,values:r},{key:n,values:i}]}}function he(){let[e,t]=(0,h.useState)(!0),{columns:n,levels:r}=h.useMemo(()=>me(e),[e]);return(0,g.jsxs)(`div`,{style:{margin:16,font:`14px Arial, sans-serif`},children:[(0,g.jsx)(`p`,{children:`Потяните «Год» под «Квартал» или нижний уровень над верхним. Наводить можно и на значения справа. Полоса приглушается целиком, в превью остаётся только подпись.`}),(0,g.jsx)(f,{rows:x,columnConfig:n,tableConfig:{containerStyle:{height:410},headerDrag:{canDrag:e=>r.some(t=>t.key===e),resolveDrag:e=>{let t=r.find(t=>t.key===e.key);return t?{preview:`header`,dimmed:[{from:e.key,to:t.values.at(-1)??e.key,scope:`level`}]}:null},resolveTarget:({hover:e,item:t,pointer:n})=>{if(!e)return null;let i=r.findIndex(t=>t.key===e.key||t.values.includes(e.key)),a=r[i];if(!a||a.key===t.source.key)return null;let o=n.yRatio<.5;return o===(i===0)?{kind:`custom`,action:o?`beforeLevel`:`afterLevel`,anchor:a.key,line:{edge:o?`top`:`bottom`,span:{from:a.values[0]??a.key,to:a.values.at(-1)??a.key}}}:null},onDrop:({target:e})=>{e.kind===`custom`&&t(e=>!e)}}}})]})}function ge(){let[e,t]=(0,h.useState)(!1);return(0,g.jsxs)(`div`,{style:{margin:16,font:`14px Arial, sans-serif`},children:[(0,g.jsx)(`p`,{children:e?`Чтобы вернуть «Год» в первый столбец, перетащите его к левому краю шапки.`:`Потяните «Год» к верхнему краю шапки. Новый уровень появится только после отпускания.`}),(0,g.jsx)(f,{rows:Oe,columnConfig:e?De:Ee,tableConfig:{containerStyle:{height:410},headerDrag:{canDrag:t=>t===(e?`year`:`score`),preview:`header`,resolveTarget:({hit:t})=>e&&t.edges.includes(`left`)?{kind:`custom`,action:`flatten`,line:{edge:`left`,span:`header`}}:!e&&t.edges.includes(`top`)?{kind:`custom`,action:`createLevel`,line:{edge:`top`,span:`table`}}:null,onDrop:({target:e})=>{e.kind===`custom`&&t(e.action===`createLevel`)}}}})]})}var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,_e,N,ve,P,F,I,L,R,z,B,V,H,U,ye,W,be,G,K,q,xe,J,Se,Ce,Y,X,we,Z,Te,Q,Ee,De,Oe,ke,$,Ae;function je(){return(je=e((()=>{ae(),oe(),a(),s(),ce(),se(),te(),ie(),ee(),h=t(r(),1),g=i(),{expect:_,fireEvent:v,waitFor:y}=__STORYBOOK_MODULE_TEST__,b={title:`Organisms/TableCanvas/HeaderDrag`,tags:[`!autodocs`]},x=[`Москва`,`Казань`,`Пермь`,`Самара`,`Уфа`,`Омск`,`Тула`,`Курск`].map((e,t)=>({city:e,team:[`Север`,`Юг`,`Запад`,`Восток`][t%4],salesPlan:125+8*t,salesFact:134+5*t,costPlan:80+3*t,costFact:69+7*t,score:91-t,clients:310+21*t,visits:1260+t*95})),S=[{key:`city`,name:`Город`,width:160,resizable:!0},{key:`team`,name:`Команда`,width:140,resizable:!0}],C=[{key:`salesPlan`,name:`План продаж`,width:154,resizable:!0},{key:`salesFact`,name:`Факт продаж`,width:154,resizable:!0}],w=[{key:`costPlan`,name:`План затрат`,width:154,resizable:!0},{key:`costFact`,name:`Факт затрат`,width:154,resizable:!0}],T=[{key:`clients`,name:`Клиенты`,width:136},{key:`visits`,name:`Визиты`,width:136},{key:`score`,name:`Оценка`,width:136}],E=[...S,...C,...w],D=[{key:`region`,name:`Подразделение`,children:S},{key:`money`,name:`Финансы`,children:[{key:`sales`,name:`Продажи`,children:C},{key:`costs`,name:`Затраты`,children:w}]},{key:`audience`,name:`Аудитория`,children:T}],O=`import { TableCanvas } from '@daisforge/ui';

const rows = [{ city: 'Москва', team: 'Север', salesPlan: 125, salesFact: 134,
  costPlan: 80, costFact: 69, clients: 310, visits: 1260, score: 91 }];`,k=`${O}
const dimensions = [{key:'city',name:'Город'}, {key:'team',name:'Команда'}];
const sales = [{key:'salesPlan',name:'План продаж'}, {key:'salesFact',name:'Факт продаж'}];
const costs = [{key:'costPlan',name:'План затрат'}, {key:'costFact',name:'Факт затрат'}];`,A=`${k}
const audience = [{key:'clients',name:'Клиенты'}, {key:'visits',name:'Визиты'}, {key:'score',name:'Оценка'}];
const groups = [
  {key:'region',name:'Подразделение',children:dimensions},
  {key:'money',name:'Финансы',children:[
    {key:'sales',name:'Продажи',children:sales},
    {key:'costs',name:'Затраты',children:costs},
  ]},
  {key:'audience',name:'Аудитория',children:audience},
];`,j=`import React, { useState } from 'react';
import type { ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
${O}
type Column = ColumnOrColumnGroupConfig<(typeof rows)[number]>;
const periods = [
  { year: '2024', quarter: 'I кв.', key: 'salesPlan' },
  { year: '2024', quarter: 'II кв.', key: 'salesFact' },
  { year: '2025', quarter: 'I кв.', key: 'costPlan' },
  { year: '2025', quarter: 'II кв.', key: 'costFact' },
];`,M=`import { Button, ModalDF } from '@daisforge/ui';
import { useState } from 'react';
import { Canvas, type ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
import { IconStar } from '@daisforge/ui/icons';
${k}
const customColumns: ColumnOrColumnGroupConfig<(typeof rows)[number]>[] = [
  { key: 'audience', name: 'Аудитория', children: [
      { key: 'region', name: 'Команда', children: dimensions },
      { key: 'activity', name: 'Активность', children: [
        {key:'clients',name:'Клиенты',width:165},
        {key:'visits',name:'Визиты',width:165},
        {key:'score',name:'Оценка',width:160,renderHeaderCell:({theme})=>(
          <Canvas.Container direction="row" alignItems="center" gap={4}>
            <Canvas.Icon icon={<IconStar />} color={theme.accentColor} size={16} />
            <Canvas.Text font={theme.headerFontStyle}>Оценка</Canvas.Text>
          </Canvas.Container>
        )},
      ]},
  ]},
  {key:'sales',name:'Продажи',children:sales},
];
${u(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`PreviewDemo`)}`,_e=`${k}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={[...dimensions, ...sales, ...costs]}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        headerDrag: {},
      }}
    />
  );
}`,N={...d({code:_e,previewSource:`hidden`}),name:`Отдельные колонки`,render:()=>(0,g.jsx)(m,{columns:E,config:{},hint:`Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены.`})},ve=`${A}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={groups}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        headerDrag: { preview: 'branch', dimming: 0.6 },
      }}
    />
  );
}`,P={...d({code:ve,previewSource:`hidden`}),name:`Группы и уровни шапки`,args:{preview:`branch`,previewScale:.85,dimming:.6,startDelayMs:200},argTypes:{preview:{control:`radio`,options:[`branch`,`header`]},indicator:{control:`radio`,options:[`level`,`branch`,`header`]},previewScale:{control:{type:`range`,min:.25,max:1,step:.05}},dimming:{control:{type:`range`,min:0,max:1,step:.05}}},render:e=>(0,g.jsx)(m,{columns:D,config:e,hint:`Потяните «Оценку» за иконку и вставьте между планом и фактом затрат. Над ней останется «Аудитория». За иконку группы можно перенести весь блок.`})},F=`${k}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={[...dimensions, ...sales, ...costs]}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        headerDrag: {
          disabledKeys: ['city'],
          rules: {team: {after: ['costFact'], before: ['salesPlan']}},
        },
      }}
    />
  );
}`,I={...d({code:F,previewSource:`hidden`}),name:`Разрешённые места`,render:()=>(0,g.jsx)(m,{columns:E,config:{disabledKeys:[`city`],rules:{team:{after:[`costFact`],before:[`salesPlan`]}}},hint:`У «Города» нет иконки переноса. Возьмите «Команду» за иконку и поставьте после «Факта затрат» или верните перед «Планом продаж».`})},L=`${k}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={[...dimensions, ...sales, ...costs].map(c => ({...c,width:160}))}
      tableConfig={{
        containerStyle: { height: 360, width: '480px' },
        headerDrag: { autoScroll: true },
      }}
    />
  );
}`,R={...d({code:L,previewSource:`hidden`}),name:`Прокрутка у края`,render:()=>(0,g.jsx)(m,{narrow:!0,columns:[...E,...T],config:{autoScroll:!0},hint:`Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно.`})},z=[{key:`audience`,name:(0,g.jsxs)(p.Container,{direction:`row`,alignItems:`center`,gap:6,children:[(0,g.jsx)(p.Icon,{icon:(0,g.jsx)(l,{}),size:16,color:re.accentColor,style:{flexShrink:0}}),(0,g.jsx)(p.Text,{font:ne.bodyXSBold,overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:{placement:`top`},children:`Аудитория`})]}),children:[{key:`region`,name:`Команда`,children:S},{key:`activity`,name:`Активность`,children:[{key:`clients`,name:`Клиенты`,width:140},{key:`visits`,name:`Визиты`,width:140},{key:`score`,name:`Оценка`,width:160,renderHeaderCell:({theme:e})=>(0,g.jsxs)(p.Container,{direction:`row`,alignItems:`center`,gap:4,children:[(0,g.jsx)(p.Icon,{icon:(0,g.jsx)(l,{}),color:e.accentColor,size:16,style:{flexShrink:0}}),(0,g.jsx)(p.Text,{font:e.headerFontStyle,color:e.accentColor,overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:{placement:`top`},children:`Оценка`})]})}]}]},{key:`sales`,name:`Продажи`,children:C}],B=`${M}
export function Example(){ return <PreviewDemo />; }`,V={...d({code:B,previewSource:`hidden`}),name:`Широкая группа и свой заголовок`,render:()=>(0,g.jsx)(ue,{})},H=`${M}
export function Example(){ return <PreviewDemo modal />; }`,U={...d({code:H,previewSource:`hidden`}),name:`Модальное окно и полный экран`,render:()=>(0,g.jsx)(ue,{modal:!0})},ye=`import { Button } from '@daisforge/ui';
import { useState } from 'react';
${A}
${u(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`SharedOrder`)}
export function Example(){ return <SharedOrder confirm />; }`,W={...d({code:ye,previewSource:`hidden`}),name:`Общий порядок с правой панелью`,args:{confirm:!1},render:e=>(0,g.jsx)(de,{confirm:e.confirm},String(e.confirm))},be=`${A}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={groups}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        headerDrag: {
          resolveDrag: source => source.key === 'sales'
            ? ['salesPlan'] : source.leafKeys,
          resolveTarget: ({item, candidate}) =>
            item.source.key === 'sales' && candidate?.header.key !== 'costs'
              ? null : candidate,
        },
      }}
    />
  );
}`,G={...d({code:be,previewSource:`hidden`}),name:`Часть группы и условная вставка`,args:{selection:`plan`},argTypes:{selection:{control:`radio`,options:[`plan`,`both`,`edges`]}},render:({selection:e})=>(0,g.jsx)(m,{columns:D,hint:`Возьмите «Продажи» и перенесите за «Затраты». В режиме plan уедет только план, в both — оба столбца. В edges возьмите «Аудиторию» и перенесите перед «Финансами» только «Клиентов» и «Оценку».`,config:{resolveDrag:t=>t.key===`sales`&&e===`plan`?[`salesPlan`]:t.key===`audience`&&e===`edges`?[`clients`,`score`]:t.leafKeys,resolveTarget:({item:e,candidate:t})=>!t||e.source.key===`sales`&&t.header.key!==`costs`?null:{...t,indicator:e.source.kind===`group`?`branch`:`level`}}},e)},K={key:`sales`,name:`Продажи`,children:C},q={key:`costs`,name:`Затраты`,children:w},xe=`import React, { useState } from 'react';
import { Button } from '@daisforge/ui';
import { IconStar } from '@daisforge/ui/icons';
import type { ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
${A}
type Column = ColumnOrColumnGroupConfig<(typeof rows)[number]>;
const salesBranch: Column = { key: 'sales', name: 'Продажи', children: sales };
const costBranch: Column = { key: 'costs', name: 'Затраты', children: costs };
type Destination = 'money' | 'root' | 'activity';
${u(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`reportColumns`)}
${u(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`ReportDemo`)}
export function Example(){ return <ReportDemo headerOnly={false} />; }`,J={...d({code:xe,previewSource:`hidden`}),name:`Смена уровня с подтверждением`,args:{headerOnly:!1},render:e=>(0,g.jsx)(pe,{headerOnly:e.headerOnly})},Se=x.map((e,t)=>({...e,city:`TRB-${t+1}`,team:e.city})),Ce=`${k}

const columns = [
  { key: 'tribe', name: 'Трайб', children: [
    { key: 'city', name: 'Ключ' },
    { key: 'team', name: 'Текст' },
  ] },
  ...sales, ...costs,
];

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={columns}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        headerDrag: {
          linkedColumns: [['city','team'], ['salesPlan','salesFact']],
        },
      }}
    />
  );
}`,Y={...d({code:Ce,previewSource:`hidden`}),name:`Связанные колонки`,render:()=>(0,g.jsx)(m,{data:Se,columns:[{key:`tribe`,name:`Трайб`,children:[{...S[0],key:`city`,name:`Ключ`},{...S[1],key:`team`,name:`Текст`}]},...C,...w],config:{linkedColumns:[[`city`,`team`],[`salesPlan`,`salesFact`]]},hint:`Возьмите «Ключ», «Текст» или «Трайб». Они переместятся вместе. «План продаж» и «Факт продаж» тоже связаны, хотя общего заголовка у них нет. Попробуйте вставить «План затрат» между ними.`})},X=[{year:`2024`,quarter:`I кв.`,key:`salesPlan`},{year:`2024`,quarter:`II кв.`,key:`salesFact`},{year:`2025`,quarter:`I кв.`,key:`costPlan`},{year:`2025`,quarter:`II кв.`,key:`costFact`}],we=`${j}
${u(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`periodColumns`)}
${u(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`LevelsDemo`)}
export default LevelsDemo;`,Z={...d({code:we,previewSource:`hidden`}),name:`Горизонтальные связи и смена уровней`,play:async({canvasElement:e,viewMode:t})=>{if(t!==`story`)return;let n=await y(()=>{let t=e.querySelector(`[data-testid="data-grid-canvas"]`);if(!t||t.getBoundingClientRect().width<1)throw Error(`Таблица не готова`);return t}),r=n.getBoundingClientRect(),i={pointerType:`mouse`,pointerId:1,button:0,buttons:1},a={...i,clientX:r.left+27,clientY:r.top+16},o={...i,clientX:r.left+110,clientY:r.top+59};await new Promise(e=>{requestAnimationFrame(()=>requestAnimationFrame(()=>e()))});try{v.pointerDown(n,a),v.pointerMove(n,o),await y(async()=>{let t=t=>e.querySelector(`[data-header-drag="${t}"]`)?.getBoundingClientRect();await _(t(`indicator`)?.height).toBe(2),await _(t(`source`)?.height).toBe(33),await _(t(`source`)?.width).toBeGreaterThan(200),await _(n.ownerDocument.querySelector(`[data-header-drag="preview"]`)?.getBoundingClientRect().width).toBe(170)})}finally{v.keyDown(n,{key:`Escape`}),v.pointerUp(n,{...o,buttons:0})}await _(e.querySelector(`[data-header-drag]`)).toBeNull()},render:()=>(0,g.jsx)(he,{})},Te={key:`score`,name:`Год`,width:160},Q=X.map(e=>({key:e.key,name:`${e.quarter} ${e.year}`,width:155})),Ee=[Te,...Q],De=[{key:`year`,name:`Год`,children:Q}],Oe=x.map((e,t)=>({...e,score:2024+t%2})),ke=`${j}
const revenue = periods.map(p => ({key:p.key,name:p.quarter + ' ' + p.year,width:155}));
const flatPeriods:Column[] = [{key:'score',name:'Год',width:160},...revenue];
const groupedPeriods:Column[] = [{key:'year',name:'Год',children:revenue}];
const annualRows = rows.map(row=>({...row,score:2024}));
${u(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`EdgeDemo`)}
export default EdgeDemo;`,$={...d({code:ke,previewSource:`hidden`}),name:`Первый уровень у верхнего края`,render:()=>(0,g.jsx)(ge,{})},Ae=[`Columns`,`Groups`,`Rules`,`Scroll`,`FullPreview`,`ModalPreview`,`Sidebar`,`PartialGroup`,`ExternalDrop`,`LinkedColumns`,`HorizontalLevels`,`EmptyLevel`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: columnsSource,
    previewSource: 'hidden'
  }),
  name: 'Отдельные колонки',
  render: () => <Demo columns={flat} config={{}} hint="Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены." />
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: groupsSource,
    previewSource: 'hidden'
  }),
  name: 'Группы и уровни шапки',
  args: {
    preview: 'branch',
    previewScale: 0.85,
    dimming: 0.6,
    startDelayMs: 200
  },
  argTypes: {
    preview: {
      control: 'radio',
      options: ['branch', 'header']
    },
    indicator: {
      control: 'radio',
      options: ['level', 'branch', 'header']
    },
    previewScale: {
      control: {
        type: 'range',
        min: 0.25,
        max: 1,
        step: 0.05
      }
    },
    dimming: {
      control: {
        type: 'range',
        min: 0,
        max: 1,
        step: 0.05
      }
    }
  },
  render: args => <Demo columns={groups} config={args} hint="Потяните «Оценку» за иконку и вставьте между планом и фактом затрат. Над ней останется «Аудитория». За иконку группы можно перенести весь блок." />
}`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: rulesSource,
    previewSource: 'hidden'
  }),
  name: 'Разрешённые места',
  render: () => <Demo columns={flat} config={{
    disabledKeys: ['city'],
    rules: {
      team: {
        after: ['costFact'],
        before: ['salesPlan']
      }
    }
  }} hint="У «Города» нет иконки переноса. Возьмите «Команду» за иконку и поставьте после «Факта затрат» или верните перед «Планом продаж»." />
}`,...I.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: scrollSource,
    previewSource: 'hidden'
  }),
  name: 'Прокрутка у края',
  render: () => <Demo narrow columns={[...flat, ...audience]} config={{
    autoScroll: true
  }} hint="Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно." />
}`,...R.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: fullPreviewSource,
    previewSource: 'hidden'
  }),
  name: 'Широкая группа и свой заголовок',
  render: () => <PreviewDemo />
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: modalPreviewSource,
    previewSource: 'hidden'
  }),
  name: 'Модальное окно и полный экран',
  render: () => <PreviewDemo modal />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: sidebarSource,
    previewSource: 'hidden'
  }),
  name: 'Общий порядок с правой панелью',
  args: {
    confirm: false
  },
  render: args => <SharedOrder key={String(args.confirm)} confirm={args.confirm} />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: partialGroupSource,
    previewSource: 'hidden'
  }),
  name: 'Часть группы и условная вставка',
  args: {
    selection: 'plan'
  },
  argTypes: {
    selection: {
      control: 'radio',
      options: ['plan', 'both', 'edges']
    }
  },
  render: ({
    selection
  }) => <Demo key={selection} columns={groups} hint="Возьмите «Продажи» и перенесите за «Затраты». В режиме plan уедет только план, в both — оба столбца. В edges возьмите «Аудиторию» и перенесите перед «Финансами» только «Клиентов» и «Оценку»." config={{
    resolveDrag: source => {
      if (source.key === 'sales' && selection === 'plan') return ['salesPlan'];
      if (source.key === 'audience' && selection === 'edges') return ['clients', 'score'];
      return source.leafKeys;
    },
    resolveTarget: ({
      item,
      candidate
    }) => {
      if (!candidate) return null;
      if (item.source.key === 'sales' && candidate.header.key !== 'costs') return null;
      return {
        ...candidate,
        indicator: item.source.kind === 'group' ? 'branch' : 'level'
      };
    }
  }} />
}`,...G.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: externalDropSource,
    previewSource: 'hidden'
  }),
  name: 'Смена уровня с подтверждением',
  args: {
    headerOnly: false
  },
  render: args => <ReportDemo headerOnly={args.headerOnly} />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: linkedColumnsSource,
    previewSource: 'hidden'
  }),
  name: 'Связанные колонки',
  render: () => <Demo data={tribeRows} columns={[{
    key: 'tribe',
    name: 'Трайб',
    children: [{
      ...dimensions[0],
      key: 'city',
      name: 'Ключ'
    }, {
      ...dimensions[1],
      key: 'team',
      name: 'Текст'
    }]
  }, ...sales, ...costs]} config={{
    linkedColumns: [['city', 'team'], ['salesPlan', 'salesFact']]
  }} hint="Возьмите «Ключ», «Текст» или «Трайб». Они переместятся вместе. «План продаж» и «Факт продаж» тоже связаны, хотя общего заголовка у них нет. Попробуйте вставить «План затрат» между ними." />
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: horizontalLevelsSource,
    previewSource: 'hidden'
  }),
  name: 'Горизонтальные связи и смена уровней',
  play: async ({
    canvasElement,
    viewMode
  }) => {
    if (viewMode !== 'story') return;
    const canvas = await waitFor(() => {
      const el = canvasElement.querySelector<HTMLCanvasElement>('[data-testid="data-grid-canvas"]');
      if (!el || el.getBoundingClientRect().width < 1) throw new Error('Таблица не готова');
      return el;
    });
    const box = canvas.getBoundingClientRect();
    const pointer = {
      pointerType: 'mouse',
      pointerId: 1,
      button: 0,
      buttons: 1
    };
    // Ручка верхнего ряда и нижняя половина второго ряда. На этом стенде
    // каждая строка шапки занимает 33 px, подпись уровня — 200 px.
    const from = {
      ...pointer,
      clientX: box.left + 27,
      clientY: box.top + 16
    };
    const to = {
      ...pointer,
      clientX: box.left + 110,
      clientY: box.top + 59
    };
    await new Promise<void>(resolve => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });
    try {
      fireEvent.pointerDown(canvas, from);
      fireEvent.pointerMove(canvas, to);
      await waitFor(async () => {
        const rect = (name: string) => canvasElement.querySelector(\`[data-header-drag="\${name}"]\`)?.getBoundingClientRect();
        await expect(rect('indicator')?.height).toBe(2);
        await expect(rect('source')?.height).toBe(33);
        await expect(rect('source')?.width).toBeGreaterThan(200);
        await expect(canvas.ownerDocument.querySelector('[data-header-drag="preview"]')?.getBoundingClientRect().width).toBe(170);
      });
    } finally {
      fireEvent.keyDown(canvas, {
        key: 'Escape'
      });
      fireEvent.pointerUp(canvas, {
        ...to,
        buttons: 0
      });
    }
    await expect(canvasElement.querySelector('[data-header-drag]')).toBeNull();
  },
  render: () => <LevelsDemo />
}`,...Z.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: emptyLevelSource,
    previewSource: 'hidden'
  }),
  name: 'Первый уровень у верхнего края',
  render: () => <EdgeDemo />
}`,...$.parameters?.docs?.source}}}})))()}export{je as n,le as t};