import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Aa as a,ka as o}from"./@salutejs/sdds-finai-j9HPtmNA.js";import{n as s,t as c}from"./ModalDF-BqmrMIe8.js";import{Q4 as l}from"./@salutejs/plasma-icons-C_x79HGT.js";import{n as u}from"./icons-9WwuuhhJ.js";import{R as d,a as f,o as p,z as ee}from"./TableGlide-BvArAxl2.js";import{n as te,t as m}from"./getFuncAsString-D84Osr4F.js";import{n as h,t as ne}from"./storySourceDoc-CZAtbknf.js";import{i as re,n as ie,r as g,t as _}from"./TableCanvas-Cosusk6k.js";function ae(){let[e,t]=(0,v.useState)(!0),[n,r]=(0,v.useState)(!1),[i,a]=(0,v.useState)(!1),[s,c]=(0,v.useState)(),[l,u]=(0,v.useState)(``),d=v.useMemo(()=>Array.from({length:40},(e,t)=>({org:`Офис ${t+1}`,region:t%2?`Север`:`Юг`,tribe:`T-${t+1}`,text:t%2?`Сервис`:`Развитие`,measure:`План`,y25q1:String(100+t),y25q2:String(200+t),y26q1:String(300+t),y26q2:String(400+t)})),[]),{columns:f,levels:p}=v.useMemo(()=>{let t=(e,t,n)=>t.reduceRight((t,n,r)=>[{key:e+r,name:n,children:t}],n),r={key:`region`,name:`Регион`,width:125},a={key:`org`,name:`Офис`,width:125},o=t(`orgLevel`,[`Организация`],i?[a]:[a,r]),s=t(`pair`,[``],[{key:`tribe`,name:`Трайб`,width:130},{key:`text`,name:``,width:125}]),c=n?[...s,...o]:[...o,...s];i&&c.push(...t(`attribute`,[``],[r]));let l=e?[`Год`,`Квартал`]:[`Квартал`,`Год`],u=l.map((e,t)=>({key:`label${t}`,name:e,values:new Set})),d=[...t(`empty`,[``,``,``,``],c),...t(`label`,[...l,`Активно`,`Синонимы`,`Описание`],[{key:`measure`,name:`Показатель`,width:180}])],f=[`2025`,`2026`],p=[`Q1`,`Q2`];for(let n of e?f:p){let r=`axis${n}`;u[0]?.values.add(r);let i=[];for(let r of e?p:f){let a=e?n:r,o=e?r:n,s=`y${a.slice(-2)}${o.toLowerCase()}`;u[1]?.values.add(`${s}level0`),i.push(...t(`${s}level`,[r,`✓`,``,``],[{key:s,name:`Значение`,width:145}]))}d.push({key:r,name:n,children:i})}return{columns:d,levels:u}},[e,n,i]);return(0,y.jsxs)(`div`,{style:{margin:16,font:`14px Arial, sans-serif`},children:[(0,y.jsx)(`p`,{children:`Потяните «Трайб» к «Организации», «Регион» к «Показателю» или верхний уровень оси под нижний. Чтобы вернуть «Регион», перенесите его на «Организацию». Доступен и Alt + M.`}),(0,y.jsx)(g,{rows:d,columnConfig:f,tableConfig:{rowMarkers:{startIndex:1},containerStyle:{height:480},columnsControl:{enable:!0,hiding:!1,pinning:!1,reorderingAside:!1,reorderingHeader:{enable:!s,linkedColumns:[[`tribe`,`text`]],canDrag:e=>e===`tribe`||e===`region`||p.some(t=>t.key===e),resolveDrag:e=>{let t=p.find(t=>t.key===e.key);return t?{preview:`header`,dimmed:[{from:t.key,to:Array.from(t.values).at(-1)??t.key,scope:`level`}]}:{}},resolveTarget:({item:e,hit:{header:t},pointer:r})=>{if(!t)return null;let a=e.source.key;if(a===`tribe`)return t.key!==`orgLevel0`&&t.key!==`org`?null:{kind:`custom`,action:`pair`,anchor:`orgLevel0`,line:{edge:n?`right`:`left`,span:`branch`}};if(a===`region`)return i&&t.key===`orgLevel0`?{kind:`header`,header:t,side:`inside`}:!i&&t.key===`measure`?{kind:`custom`,action:`detach`,anchor:t.key,line:{edge:`left`,span:`cell`}}:null;let o=p.findIndex(e=>e.key===t.key||e.values.has(t.key)),s=p[o];return!s||a===s.key||r.yRatio<.5!=(o===0)?null:{kind:`custom`,action:`axes`,anchor:s.key,line:{edge:o===0?`top`:`bottom`,span:{from:s.key,to:Array.from(s.values).at(-1)??s.key}}}},onDrop:({item:o})=>{u(``),o.source.key===`tribe`?c({description:`Переместить «Трайб» вместе с текстом`,apply:()=>r(!n)}):o.source.key===`region`?c({description:i?`Вернуть «Регион» в «Организацию»`:`Отделить «Регион»`,apply:()=>a(!i)}):c({description:`Поменять местами год и квартал`,apply:()=>t(!e)})}}}}}),(0,y.jsx)(`div`,{role:`status`,style:{display:`flex`,alignItems:`center`,gap:12,marginTop:12},children:s?(0,y.jsxs)(y.Fragment,{children:[s.description,`?`,(0,y.jsx)(o,{size:`xs`,onClick:()=>{s.apply(),u(`Изменения применены.`),c(void 0)},children:`Применить`}),(0,y.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>{u(`Перенос отменён.`),c(void 0)},children:`Отмена`})]}):l})]})}var v,y;function oe(){return(oe=e((()=>{a(),re(),v=t(r(),1),y=i()})))()}var se=n({Attribute:()=>Z,Columns:()=>L,EmptyLevel:()=>X,ExternalDrop:()=>K,FullPreview:()=>V,Groups:()=>R,HorizontalLevels:()=>Y,LinkedColumns:()=>q,ModalPreview:()=>H,PartialGroup:()=>W,PivotReport:()=>Q,Rules:()=>z,Scroll:()=>B,Sidebar:()=>U,Stress:()=>$,__namedExportsOrder:()=>He,default:()=>_e});function b({columns:e,hint:t,config:n,narrow:r,data:i=E}){let[a,s]=(0,x.useState)(0);return(0,S.jsxs)(`div`,{style:{maxWidth:r?740:1400,margin:`16px auto`,fontFamily:`SBSans, Arial, sans-serif`,fontSize:14},children:[(0,S.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:20,marginBottom:16},children:[(0,S.jsx)(`div`,{style:{flex:1,lineHeight:1.5},children:t}),(0,S.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>s(e=>e+1),children:`Исходный порядок`})]}),(0,S.jsx)(g,{rows:i,columnConfig:e,tableConfig:{columnsControl:{enable:!0,hiding:!1,pinning:!1,reorderingAside:!1,reorderingHeader:n},resizableColumn:!0,containerStyle:{height:410}}},a)]})}function ce({modal:e=!1}){let[t,n]=(0,x.useState)(!1),r=e=>(0,S.jsx)(g,{rows:E,columnConfig:Ce,tableConfig:{columnsControl:{enable:!0,hiding:!1,pinning:!1,reorderingAside:!1,reorderingHeader:{enable:!0}},fullScreenEnabled:!0,controlBlock:e?{rightSideInner:[{text:`Открыть в модальном окне`,onClick:()=>n(!0)}]}:void 0,containerStyle:{height:350}}});return(0,S.jsxs)(`div`,{style:{maxWidth:570,margin:`16px auto`,fontFamily:`Arial, sans-serif`,lineHeight:1.5},children:[(0,S.jsx)(`p`,{children:`Потяните «Аудиторию» за шесть точек. В превью видны обе подгруппы и звезда рядом с «Оценкой» за правой границей таблицы.`}),r(e),e&&(0,S.jsx)(c,{opened:t,onClose:()=>n(!1),children:(0,S.jsxs)(c.Main,{children:[(0,S.jsx)(c.Header,{title:`Показатели аудитории`}),(0,S.jsx)(c.Content,{children:(0,S.jsx)(`div`,{style:{width:`min(570px, 70vw)`},children:r(!1)})})]})})]})}function le({confirm:e=!1}){let[t,n]=(0,x.useState)(`Перенесите «План продаж» перед «Городом» и сравните порядок справа.`),[r,i]=(0,x.useState)(0);return(0,S.jsxs)(`div`,{style:{font:`14px Arial, sans-serif`,margin:16},children:[(0,S.jsx)(`p`,{children:`Меняйте порядок в шапке или в списке справа. «Город» нельзя взять. «Команда» может встать только после факта затрат или перед планом продаж.`}),(0,S.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>{n(`Восстановлен исходный порядок`),i(e=>e+1)},children:`Исходный порядок`}),(0,S.jsx)(`p`,{"aria-live":`polite`,children:t}),(0,S.jsx)(g,{rows:E,columnConfig:M,tableConfig:{containerStyle:{height:560},sidebarConfig:{defaultOpen:!0,defaultTabs:[{id:`tableSettings`,showInSidebar:!1}]},columnsControl:{enable:!0,applyMode:e?`confirm`:`instant`,reorderingHeader:{disabledKeys:[`city`],rules:{team:{before:[`salesPlan`],after:[`costFact`]}},onMove:({origin:e,nextOrder:t})=>n(`${e===`header`?`Шапка`:`Панель`} · ${t.join(` → `)}`)}}}},r)]})}function ue(e){return[{key:`money`,name:`Финансы`,children:e===`money`?[G,Oe]:[Oe]},...e===`root`?[G]:[],{key:`audience`,name:`Аудитория`,children:[{key:`activity`,name:`Активность`,children:[...A,...e===`activity`?[G]:[]]}]}]}function de({headerOnly:e}){let[t,n]=(0,x.useState)(`money`),[r,i]=(0,x.useState)(),a={money:`вернуть в «Финансы»`,root:`поднять в корень перед «Аудиторией»`,activity:`вложить в «Активность»`},s=x.useMemo(()=>ue(t),[t]);return(0,S.jsxs)(`div`,{style:{font:`14px Arial, sans-serif`,margin:16},children:[(0,S.jsx)(`p`,{children:`Тяните «Продажи» на «Аудиторию», чтобы поднять группу в корень, или внутрь «Активности», чтобы опустить на третий уровень. Для возврата наведите на «Финансы».`}),(0,S.jsx)(`p`,{children:e?`Берём только заголовок. После подтверждения приложение перенесёт уровень и заново привяжет его дочерние показатели.`:`Берём всю ветвь. Вертикальная линия — перед группой, горизонтальная — внутрь.`}),(0,S.jsx)(g,{rows:E,columnConfig:s,tableConfig:{containerStyle:{height:410},sidebarConfig:{customTabs:[{id:`report`,label:`Отчёт`,title:`Отчёт`,icon:(0,S.jsx)(l,{}),showInSidebar:!0,content:(0,S.jsx)(`p`,{children:`Порядком управляет приложение. Вкладка «Столбцы» скрыта.`})}]},columnsControl:{enable:!0,reorderingHeader:{enable:!r,canDrag:e=>e===`sales`,resolveDrag:t=>e?`header`:{leafKeys:t.leafKeys},resolveTarget:({hit:{header:e}})=>e?e.key===`audience`&&t!==`root`?{kind:`custom`,action:`liftToRoot`,anchor:e.key,line:{edge:`left`,span:`branch`}}:(e.key===`activity`||e.key===`money`)&&e.key!==t?{kind:`header`,header:e,side:`inside`}:null:null,onDrop:({target:e})=>{if(e.kind===`custom`){e.action===`liftToRoot`&&i(`root`);return}if(e.kind===`outside`)return;let t=e.header.key;(t===`activity`||t===`money`)&&i(t)}}}}}),r&&(0,S.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`,marginTop:12},children:[(0,S.jsxs)(`span`,{children:[`«Продажи» — `,a[r],`?`]}),(0,S.jsx)(o,{size:`xs`,onClick:()=>{n(r),i(void 0)},children:`Применить`}),(0,S.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>i(void 0),children:`Отмена`})]})]})}function fe(e){let t=e?`year`:`quarter`,n=e?`quarter`:`year`,r=[`upper0`,`upper1`],i=J.map((e,t)=>`lower${t}`);return{columns:[{key:t,name:e?`Год`:`Квартал`,children:[{key:n,name:e?`Квартал`:`Год`,children:[{key:`city`,name:`Город`,width:200}]}]},...Array.from(new Set(J.map(e=>e[t]))).map((e,r)=>({key:`upper${r}`,name:e,children:J.filter(n=>n[t]===e).map((e,t)=>({key:`lower${2*r+t}`,name:e[n],children:[{key:e.key,name:`Выручка`,width:170}]}))}))],levels:[{key:t,values:r},{key:n,values:i}]}}function pe(){let[e,t]=(0,x.useState)(!0),{columns:n,levels:r}=x.useMemo(()=>fe(e),[e]);return(0,S.jsxs)(`div`,{style:{margin:16,font:`14px Arial, sans-serif`},children:[(0,S.jsx)(`p`,{children:`Потяните «Год» под «Квартал» или нижний уровень над верхним. Наводить можно и на значения справа. Полоса приглушается целиком, в превью остаётся только подпись.`}),(0,S.jsx)(g,{rows:E,columnConfig:n,tableConfig:{containerStyle:{height:410},columnsControl:{enable:!0,hiding:!1,pinning:!1,reorderingAside:!1,reorderingHeader:{canDrag:e=>r.some(t=>t.key===e),resolveDrag:e=>{let t=r.find(t=>t.key===e.key);return t?{preview:`header`,dimmed:[{from:e.key,to:t.values.at(-1)??e.key,scope:`level`}]}:null},resolveTarget:({hit:{header:e},item:t,pointer:n})=>{if(!e)return null;let i=r.findIndex(t=>t.key===e.key||t.values.includes(e.key)),a=r[i];if(!a||a.key===t.source.key)return null;let o=n.yRatio<.5;return o===(i===0)?{kind:`custom`,action:o?`beforeLevel`:`afterLevel`,anchor:a.key,line:{edge:o?`top`:`bottom`,span:{from:a.values[0]??a.key,to:a.values.at(-1)??a.key}}}:null},onDrop:({target:e})=>{e.kind===`custom`&&t(e=>!e)}}}}})]})}function me(){let[e,t]=(0,x.useState)(!1);return(0,S.jsxs)(`div`,{style:{margin:16,font:`14px Arial, sans-serif`},children:[(0,S.jsx)(`p`,{children:e?`Чтобы вернуть «Год» в первый столбец, перетащите его к левому краю шапки.`:`Потяните «Год» к верхнему краю шапки. Новый уровень появится только после отпускания.`}),(0,S.jsx)(g,{rows:Le,columnConfig:e?Ie:Fe,tableConfig:{containerStyle:{height:410},columnsControl:{enable:!0,hiding:!1,pinning:!1,reorderingAside:!1,reorderingHeader:{canDrag:t=>t===(e?`year`:`score`),preview:`header`,resolveTarget:({hit:t})=>e&&t.edges.includes(`left`)?{kind:`custom`,action:`flatten`,anchor:`salesPlan`,line:{edge:`left`,span:`cell`}}:!e&&t.edges.includes(`top`)?{kind:`custom`,action:`createLevel`,line:{edge:`top`,span:`table`}}:null,onDrop:({target:e})=>{e.kind===`custom`&&t(e.action===`createLevel`)}}}}})]})}function he({hideGroup:e=!1}={}){let[t,n]=(0,x.useState)(`inside`),[r,i]=(0,x.useState)(`Возьмите «Команду» и перенесите её к «Плану». Для возврата наведите на «Регион».`),a=x.useMemo(()=>{let n={key:`city`,name:`Город`,width:180},r={key:`team`,name:`Команда`,width:180};return e&&t===`hidden`?[{key:`salesPlan`,name:`План`,width:200},{key:`score`,name:`Оценка`,width:200}]:[{key:`region`,name:`Регион`,children:t===`inside`?[n,r]:[n]},{key:`salesPlan`,name:`План`,width:200},...t===`after`?[r]:[],{key:`score`,name:`Оценка`,width:200}]},[t,e]);return(0,S.jsxs)(`div`,{style:{margin:16,font:`14px Arial, sans-serif`},children:[e?(0,S.jsx)(`p`,{children:`Вынесите «Регион» за границу таблицы. В превью появятся глаз и счётчик двух колонок.`}):(0,S.jsx)(`p`,{children:`Над «Оценкой» перенос запрещён. Потяните «Команду» за пределы таблицы, чтобы скрыть её. Для управления с клавиатуры нажмите Alt + M в таблице.`}),(0,S.jsx)(`p`,{role:`status`,children:e&&t===`inside`?`Ведите группу за ручку в верхнем ряду.`:r}),t===`hidden`&&(0,S.jsx)(o,{size:`s`,onClick:()=>{n(`inside`),i(e?`«Регион» возвращён.`:`«Команда» возвращена в «Регион».`)},children:e?`Вернуть группу`:`Вернуть колонку`}),(0,S.jsx)(g,{rows:E,columnConfig:a,tableConfig:{containerStyle:{height:410},columnsControl:{enable:!0,hiding:!1,pinning:!1,reorderingAside:!1,reorderingHeader:{canDrag:t=>t===(e?`region`:`team`),resolveTarget:({hit:n})=>{let r=n.header;return n.kind===`outside`?{kind:`outside`,action:`hide`,label:e?`Скрыть «Регион»`:`Скрыть «Команду»`}:e?null:r?.key===`score`?{kind:`reject`,reason:`К «Оценке» нельзя присоединять атрибуты.`}:t===`inside`&&r?.key===`salesPlan`?{kind:`custom`,action:`detach`,anchor:r.key,line:{edge:`right`,span:`cell`}}:t===`after`&&r?.key===`region`?{kind:`header`,header:r,side:`inside`}:null},onReject:({reason:e})=>i(e),onDrop:({target:t})=>{t.kind===`outside`?(n(`hidden`),i(e?`«Регион» скрыт.`:`«Команда» скрыта.`)):t.kind===`custom`?(n(`after`),i(`«Команда» теперь самостоятельная колонка. Перенесите её на «Регион».`)):(n(`inside`),i(`«Команда» возвращена в «Регион».`))}}}}})]})}function ge({count:e,enabled:t,singleGroup:n=!1}){let r=Math.max(16,Math.min(1e4,Math.floor(e))),i=x.useMemo(()=>{let e=[],t={};for(let i=0;i<r;i++){let r=`c${i}`;t[r]=i+1;let a={key:r,name:`Значение ${i+1}`,width:145};if(n){e.push({...a,width:150});continue}let o=i%3==0?[{key:`nested${i}`,name:`Детали ${i+1}`,children:[a]}]:[a];e.push({key:`group${i}`,name:`Группа ${i+1}`,children:o})}return{columns:n?[{key:`all`,name:`Показатели`,children:e}]:e,rows:Array.from({length:40},(e,n)=>({...t,id:n}))}},[r,n]);return(0,S.jsxs)(`div`,{style:{margin:16,font:`14px Arial, sans-serif`},children:[(0,S.jsxs)(`p`,{"data-benchmark-size":r,"data-benchmark-enabled":String(t),"data-benchmark-single":String(n),children:[`Колонок — `,r,`. Перенос `,t?`включён`:`выключен`,`. Задайте число колонок в Controls.`,` `,n&&`Все колонки входят в группу «Показатели».`]}),(0,S.jsx)(g,{rows:i.rows,columnConfig:i.columns,tableConfig:{containerStyle:{height:500},columnsControl:t?{enable:!0,hiding:!1,pinning:!1,reorderingAside:!1,reorderingHeader:{enable:!0}}:void 0}})]})}var x,S,C,w,T,_e,E,D,O,k,A,j,M,N,P,F,I,ve,ye,L,be,R,xe,z,Se,B,Ce,we,V,Te,H,Ee,U,De,W,G,Oe,ke,K,Ae,je,q,J,Me,Y,Ne,Pe,Fe,Ie,Le,Re,X,ze,Z,Be,Q,Ve,$,He;function Ue(){return(Ue=e((()=>{te(),ne(),a(),s(),ie(),re(),ee(),p(),u(),x=t(r(),1),oe(),S=i(),{expect:C,fireEvent:w,waitFor:T}=__STORYBOOK_MODULE_TEST__,_e={title:`Organisms/TableCanvas/HeaderDrag`,tags:[`!autodocs`]},E=[`Москва`,`Казань`,`Пермь`,`Самара`,`Уфа`,`Омск`,`Тула`,`Курск`].map((e,t)=>({city:e,team:[`Север`,`Юг`,`Запад`,`Восток`][t%4],salesPlan:125+8*t,salesFact:134+5*t,costPlan:80+3*t,costFact:69+7*t,score:91-t,clients:310+21*t,visits:1260+t*95})),D=[{key:`city`,name:`Город`,width:160,resizable:!0},{key:`team`,name:`Команда`,width:140,resizable:!0}],O=[{key:`salesPlan`,name:`План продаж`,width:154,resizable:!0},{key:`salesFact`,name:`Факт продаж`,width:154,resizable:!0}],k=[{key:`costPlan`,name:`План затрат`,width:154,resizable:!0},{key:`costFact`,name:`Факт затрат`,width:154,resizable:!0}],A=[{key:`clients`,name:`Клиенты`,width:136},{key:`visits`,name:`Визиты`,width:136},{key:`score`,name:`Оценка`,width:136}],j=[...D,...O,...k],M=[{key:`region`,name:`Подразделение`,children:D},{key:`money`,name:`Финансы`,children:[{key:`sales`,name:`Продажи`,children:O},{key:`costs`,name:`Затраты`,children:k}]},{key:`audience`,name:`Аудитория`,children:A}],N=`import { TableCanvas } from '@daisforge/ui';

const rows = [{ city: 'Москва', team: 'Север', salesPlan: 125, salesFact: 134,
  costPlan: 80, costFact: 69, clients: 310, visits: 1260, score: 91 }];`,P=`${N}
const dimensions = [{key:'city',name:'Город'}, {key:'team',name:'Команда'}];
const sales = [{key:'salesPlan',name:'План продаж'}, {key:'salesFact',name:'Факт продаж'}];
const costs = [{key:'costPlan',name:'План затрат'}, {key:'costFact',name:'Факт затрат'}];`,F=`${P}
const audience = [{key:'clients',name:'Клиенты'}, {key:'visits',name:'Визиты'}, {key:'score',name:'Оценка'}];
const groups = [
  {key:'region',name:'Подразделение',children:dimensions},
  {key:'money',name:'Финансы',children:[
    {key:'sales',name:'Продажи',children:sales},
    {key:'costs',name:'Затраты',children:costs},
  ]},
  {key:'audience',name:'Аудитория',children:audience},
];`,I=`import React, { useState } from 'react';
import type { ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
${N}
type Column = ColumnOrColumnGroupConfig<(typeof rows)[number]>;
const periods = [
  { year: '2024', quarter: 'I кв.', key: 'salesPlan' },
  { year: '2024', quarter: 'II кв.', key: 'salesFact' },
  { year: '2025', quarter: 'I кв.', key: 'costPlan' },
  { year: '2025', quarter: 'II кв.', key: 'costFact' },
];`,ve=`import { ModalDF } from '@daisforge/ui';
import { useState } from 'react';
import { Canvas, type ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
import { IconStar } from '@daisforge/ui/icons';
${P}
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
${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`PreviewDemo`)}`,ye=`${P}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={[...dimensions, ...sales, ...costs]}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        columnsControl: { enable: true, reorderingHeader: { enable: true } },
      }}
    />
  );
}`,L={...h({code:ye,previewSource:`hidden`}),name:`Отдельные колонки`,render:()=>(0,S.jsx)(b,{columns:j,config:{enable:!0},hint:`Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены.`})},be=`${F}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={groups}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        columnsControl: {
          enable: true,
          reorderingHeader: { preview: 'branch', dimming: 0.6 },
        },
      }}
    />
  );
}`,R={...h({code:be,previewSource:`hidden`}),name:`Группы и уровни шапки`,args:{preview:`branch`,previewScale:.85,dimming:.6,startDelayMs:200},argTypes:{preview:{control:`radio`,options:[`branch`,`header`]},indicator:{control:`radio`,options:[`level`,`branch`,`header`]},previewScale:{control:{type:`range`,min:.25,max:1,step:.05}},dimming:{control:{type:`range`,min:0,max:1,step:.05}}},render:e=>(0,S.jsx)(b,{columns:M,config:e,hint:`Потяните «Оценку» за иконку и вставьте между планом и фактом затрат. Над ней останется «Аудитория». За иконку группы можно перенести весь блок.`})},xe=`${P}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={[...dimensions, ...sales, ...costs]}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        columnsControl: {
          enable: true,
          reorderingHeader: {
            disabledKeys: ['city'],
            rules: {team: {after: ['costFact'], before: ['salesPlan']}},
          },
        },
      }}
    />
  );
}`,z={...h({code:xe,previewSource:`hidden`}),name:`Разрешённые места`,render:()=>(0,S.jsx)(b,{columns:j,config:{disabledKeys:[`city`],rules:{team:{after:[`costFact`],before:[`salesPlan`]}}},hint:`У «Города» нет иконки переноса. Возьмите «Команду» за иконку и поставьте после «Факта затрат» или верните перед «Планом продаж».`})},Se=`${P}
const audience = [{ key: 'clients', name: 'Клиенты' }, { key: 'visits', name: 'Визиты' }, { key: 'score', name: 'Оценка' }];

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={[...dimensions, ...sales, ...costs, ...audience].map(c => ({ ...c, width: 160 }))}
      tableConfig={{
        containerStyle: { height: 360, width: '480px' },
        columnsControl: {
          enable: true,
          reorderingHeader: { autoScroll: true },
        },
      }}
    />
  );
}`,B={...h({code:Se,previewSource:`hidden`}),name:`Прокрутка у края`,render:()=>(0,S.jsx)(b,{narrow:!0,columns:[...j,...A],config:{autoScroll:!0},hint:`Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно.`})},Ce=[{key:`audience`,name:(0,S.jsxs)(_.Container,{direction:`row`,alignItems:`center`,gap:6,children:[(0,S.jsx)(_.Icon,{icon:(0,S.jsx)(l,{}),size:16,color:f.accentColor,style:{flexShrink:0}}),(0,S.jsx)(_.Text,{font:d.bodyXSBold,overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:{placement:`top`},children:`Аудитория`})]}),children:[{key:`region`,name:`Команда`,children:D},{key:`activity`,name:`Активность`,children:[{key:`clients`,name:`Клиенты`,width:140},{key:`visits`,name:`Визиты`,width:140},{key:`score`,name:`Оценка`,width:160,renderHeaderCell:({theme:e})=>(0,S.jsxs)(_.Container,{direction:`row`,alignItems:`center`,gap:4,children:[(0,S.jsx)(_.Icon,{icon:(0,S.jsx)(l,{}),color:e.accentColor,size:16,style:{flexShrink:0}}),(0,S.jsx)(_.Text,{font:e.headerFontStyle,color:e.accentColor,overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:{placement:`top`},children:`Оценка`})]})}]}]},{key:`sales`,name:`Продажи`,children:O}],we=`${ve}
export function Example(){ return <PreviewDemo />; }`,V={...h({code:we,previewSource:`hidden`}),name:`Широкая группа и свой заголовок`,render:()=>(0,S.jsx)(ce,{})},Te=`${ve}
export function Example(){ return <PreviewDemo modal />; }`,H={...h({code:Te,previewSource:`hidden`}),name:`Модальное окно и полный экран`,render:()=>(0,S.jsx)(ce,{modal:!0})},Ee=`import { Button } from '@daisforge/ui';
import { useState } from 'react';
${F}
${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`SharedOrder`)}
export function Example(){ return <SharedOrder />; }`,U={...h({code:Ee,previewSource:`hidden`}),name:`Общий порядок с правой панелью`,args:{confirm:!1},play:async({canvasElement:e,viewMode:t})=>{if(t!==`story`)return;let[n,r]=await T(()=>{let t=e.querySelectorAll(`.drag-item`);if(!t[0]||!t[2])throw Error(`Список столбцов не готов`);return[t[0],t[2]]}),i=new DataTransfer,a=n.getBoundingClientRect().top;try{w.dragStart(r,{dataTransfer:i}),await new Promise(e=>{requestAnimationFrame(()=>e())}),w.dragOver(n,{dataTransfer:i}),await T(async()=>{let e=getComputedStyle(n,`::after`);await C(e.height).toBe(`2px`),await C(parseFloat(e.top)).toBeGreaterThanOrEqual(0),await C(n.getBoundingClientRect().top).toBe(a)})}finally{w.dragEnd(r,{dataTransfer:i})}},render:e=>(0,S.jsx)(le,{confirm:e.confirm},String(e.confirm))},De=`${F}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={groups}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        columnsControl: {
          enable: true,
          reorderingHeader: {
            resolveDrag: source => source.key === 'sales'
              ? {leafKeys:['salesPlan']} : {},
            resolveTarget: ({item, candidate}) =>
              item.source.key === 'sales' && candidate?.header.key !== 'costs'
                ? null : candidate,
          },
        },
      }}
    />
  );
}`,W={...h({code:De,previewSource:`hidden`}),name:`Часть группы и условная вставка`,args:{selection:`plan`},argTypes:{selection:{control:`radio`,options:[`plan`,`both`,`edges`]}},render:({selection:e})=>(0,S.jsx)(b,{columns:M,hint:`Возьмите «Продажи» и перенесите за «Затраты». В режиме plan уедет только план, в both — оба столбца. В edges возьмите «Аудиторию» и перенесите перед «Финансами» только «Клиентов» и «Оценку».`,config:{resolveDrag:t=>t.key===`sales`&&e===`plan`?{leafKeys:[`salesPlan`]}:t.key===`audience`&&e===`edges`?{leafKeys:[`clients`,`score`]}:{leafKeys:t.leafKeys},resolveTarget:({item:e,candidate:t})=>!t||e.source.key===`sales`&&t.header.key!==`costs`?null:{...t,indicator:e.source.kind===`group`?`branch`:`level`}}},e)},G={key:`sales`,name:`Продажи`,children:O},Oe={key:`costs`,name:`Затраты`,children:k},ke=`import React, { useState } from 'react';
import { Button } from '@daisforge/ui';
import { IconStar } from '@daisforge/ui/icons';
import type { ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
${F}
type Column = ColumnOrColumnGroupConfig<(typeof rows)[number]>;
const salesBranch: Column = { key: 'sales', name: 'Продажи', children: sales };
const costBranch: Column = { key: 'costs', name: 'Затраты', children: costs };
type Destination = 'money' | 'root' | 'activity';
${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`reportColumns`)}
${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`ReportDemo`)}
export function Example(){ return <ReportDemo headerOnly={false} />; }`,K={...h({code:ke,previewSource:`hidden`}),name:`Смена уровня с подтверждением`,args:{headerOnly:!1},render:e=>(0,S.jsx)(de,{headerOnly:e.headerOnly})},Ae=E.map((e,t)=>({...e,city:`TRB-${t+1}`,team:e.city})),je=`${P}
const tribeRows = rows.map(row => ({ ...row, city: 'TRB-1', team: row.city }));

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
      rows={tribeRows}
      columnConfig={columns}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        columnsControl: {
          enable: true,
          reorderingHeader: {
            linkedColumns: [['city','team'], ['salesPlan','salesFact']],
          },
        },
      }}
    />
  );
}`,q={...h({code:je,previewSource:`hidden`}),name:`Связанные колонки`,render:()=>(0,S.jsx)(b,{data:Ae,columns:[{key:`tribe`,name:`Трайб`,children:[{...D[0],key:`city`,name:`Ключ`},{...D[1],key:`team`,name:`Текст`}]},...O,...k],config:{linkedColumns:[[`city`,`team`],[`salesPlan`,`salesFact`]]},hint:`Возьмите «Ключ», «Текст» или «Трайб». Они переместятся вместе. «План продаж» и «Факт продаж» тоже связаны, хотя общего заголовка у них нет. Попробуйте вставить «План затрат» между ними.`})},J=[{year:`2024`,quarter:`I кв.`,key:`salesPlan`},{year:`2024`,quarter:`II кв.`,key:`salesFact`},{year:`2025`,quarter:`I кв.`,key:`costPlan`},{year:`2025`,quarter:`II кв.`,key:`costFact`}],Me=`${I}
${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`periodColumns`)}
${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`LevelsDemo`)}
export default LevelsDemo;`,Y={...h({code:Me,previewSource:`hidden`}),name:`Горизонтальные связи и смена уровней`,play:async({canvasElement:e,viewMode:t})=>{if(t!==`story`)return;let n=await T(()=>{let t=e.querySelector(`[data-testid="data-grid-canvas"]`);if(!t||t.getBoundingClientRect().width<1)throw Error(`Таблица не готова`);return t}),r=n.getBoundingClientRect(),i={pointerType:`mouse`,pointerId:1,button:0,buttons:1},a={...i,clientX:r.left+27,clientY:r.top+16},o={...i,clientX:r.left+110,clientY:r.top+59};await new Promise(e=>{requestAnimationFrame(()=>requestAnimationFrame(()=>e()))});try{w.pointerDown(n,a),w.pointerMove(n,o),await T(async()=>{let t=t=>e.querySelector(`[data-header-drag="${t}"]`)?.getBoundingClientRect();await C(t(`indicator`)?.height).toBe(2),await C(t(`source`)?.height).toBe(33),await C(t(`source`)?.width).toBeGreaterThan(200),await C(n.ownerDocument.querySelector(`[data-header-drag="preview"]`)?.getBoundingClientRect().width).toBe(170)})}finally{w.keyDown(n,{key:`Escape`}),w.pointerUp(n,{...o,buttons:0})}await C(e.querySelector(`[data-header-drag]`)).toBeNull()},render:()=>(0,S.jsx)(pe,{})},Ne={key:`score`,name:`Год`,width:160},Pe=J.map(e=>({key:e.key,name:`${e.quarter} ${e.year}`,width:155})),Fe=[Ne,...Pe],Ie=[{key:`year`,name:`Год`,children:Pe}],Le=E.map((e,t)=>({...e,score:2024+t%2})),Re=`${I}
const revenue = periods.map(p => ({key:p.key,name:p.quarter + ' ' + p.year,width:155}));
const flatPeriods:Column[] = [{key:'score',name:'Год',width:160},...revenue];
const groupedPeriods:Column[] = [{key:'year',name:'Год',children:revenue}];
const annualRows = rows.map(row=>({...row,score:2024}));
${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`EdgeDemo`)}
export default EdgeDemo;`,X={...h({code:Re,previewSource:`hidden`}),name:`Первый уровень у верхнего края`,render:()=>(0,S.jsx)(me,{})},ze=`import React, { useState } from 'react';
import { Button } from '@daisforge/ui';
import type { ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
${N}
type Column = ColumnOrColumnGroupConfig<(typeof rows)[number]>;
${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`AttributeDemo`)}
export default AttributeDemo;`,Z={args:{hideGroup:!1},argTypes:{hideGroup:{name:`Скрывать группу`,control:`boolean`}},...h({code:ze,previewSource:`hidden`}),name:`Отделение, отказ и скрытие за краем`,render:({hideGroup:e})=>(0,S.jsx)(he,{hideGroup:e},String(e))},Be=`import React, { useState } from 'react';
import { Button } from '@daisforge/ui';
import { TableCanvas, type ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/PivotDemo.tsx`,`PivotDemo`)}
export function Example(){return <PivotDemo />;}`,Q={...h({code:Be,previewSource:`hidden`}),name:`Сводный отчёт с шестью рядами шапки`,render:()=>(0,S.jsx)(ae,{})},Ve=`import React from 'react';
import { TableCanvas, type ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx`,`StressDemo`)}
export function Example(){return <StressDemo count={100} enabled />;}`,$={...h({code:Ve,previewSource:`hidden`}),name:`Широкая таблица и нагрузка`,args:{count:100,enabled:!0,singleGroup:!1},argTypes:{singleGroup:{name:`Одна широкая группа`,control:`boolean`},count:{control:{type:`number`,min:16,max:1e4,step:100}}},render:e=>(0,S.jsx)(ge,{...e})},He=[`Columns`,`Groups`,`Rules`,`Scroll`,`FullPreview`,`ModalPreview`,`Sidebar`,`PartialGroup`,`ExternalDrop`,`LinkedColumns`,`HorizontalLevels`,`EmptyLevel`,`Attribute`,`PivotReport`,`Stress`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: columnsSource,
    previewSource: 'hidden'
  }),
  name: 'Отдельные колонки',
  render: () => <Demo columns={flat} config={{
    enable: true
  }} hint="Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены." />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: scrollSource,
    previewSource: 'hidden'
  }),
  name: 'Прокрутка у края',
  render: () => <Demo narrow columns={[...flat, ...audience]} config={{
    autoScroll: true
  }} hint="Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно." />
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: fullPreviewSource,
    previewSource: 'hidden'
  }),
  name: 'Широкая группа и свой заголовок',
  render: () => <PreviewDemo />
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: modalPreviewSource,
    previewSource: 'hidden'
  }),
  name: 'Модальное окно и полный экран',
  render: () => <PreviewDemo modal />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: sidebarSource,
    previewSource: 'hidden'
  }),
  name: 'Общий порядок с правой панелью',
  args: {
    confirm: false
  },
  play: async ({
    canvasElement,
    viewMode
  }) => {
    if (viewMode !== 'story') return;
    const [target, source] = await waitFor(() => {
      const rows = canvasElement.querySelectorAll<HTMLElement>('.drag-item');
      if (!rows[0] || !rows[2]) throw new Error('Список столбцов не готов');
      return [rows[0], rows[2]] as const;
    });
    const dataTransfer = new DataTransfer();
    const top = target.getBoundingClientRect().top;
    try {
      fireEvent.dragStart(source, {
        dataTransfer
      });
      await new Promise<void>(resolve => {
        requestAnimationFrame(() => resolve());
      });
      fireEvent.dragOver(target, {
        dataTransfer
      });
      await waitFor(async () => {
        const line = getComputedStyle(target, '::after');
        await expect(line.height).toBe('2px');
        // Первая строка вплотную к краю скролла. Отрицательный top обрежет линию.
        await expect(parseFloat(line.top)).toBeGreaterThanOrEqual(0);
        await expect(target.getBoundingClientRect().top).toBe(top);
      });
    } finally {
      fireEvent.dragEnd(source, {
        dataTransfer
      });
    }
  },
  render: args => <SharedOrder key={String(args.confirm)} confirm={args.confirm} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
      if (source.key === 'sales' && selection === 'plan') return {
        leafKeys: ['salesPlan']
      };
      if (source.key === 'audience' && selection === 'edges') return {
        leafKeys: ['clients', 'score']
      };
      return {
        leafKeys: source.leafKeys
      };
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
}`,...W.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: externalDropSource,
    previewSource: 'hidden'
  }),
  name: 'Смена уровня с подтверждением',
  args: {
    headerOnly: false
  },
  render: args => <ReportDemo headerOnly={args.headerOnly} />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: emptyLevelSource,
    previewSource: 'hidden'
  }),
  name: 'Первый уровень у верхнего края',
  render: () => <EdgeDemo />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    hideGroup: false
  },
  argTypes: {
    hideGroup: {
      name: 'Скрывать группу',
      control: 'boolean'
    }
  },
  ...storySourceDoc({
    code: attributeCode,
    previewSource: 'hidden'
  }),
  name: 'Отделение, отказ и скрытие за краем',
  render: ({
    hideGroup
  }) => <AttributeDemo key={String(hideGroup)} hideGroup={hideGroup} />
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: pivotCode,
    previewSource: 'hidden'
  }),
  name: 'Сводный отчёт с шестью рядами шапки',
  render: () => <PivotDemo />
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: stressCode,
    previewSource: 'hidden'
  }),
  name: 'Широкая таблица и нагрузка',
  args: {
    count: 100,
    enabled: true,
    singleGroup: false
  },
  argTypes: {
    singleGroup: {
      name: 'Одна широкая группа',
      control: 'boolean'
    },
    count: {
      control: {
        type: 'number',
        min: 16,
        max: 10000,
        step: 100
      }
    }
  },
  render: args => <StressDemo {...args} />
}`,...$.parameters?.docs?.source}}}})))()}export{Ue as n,se as t};