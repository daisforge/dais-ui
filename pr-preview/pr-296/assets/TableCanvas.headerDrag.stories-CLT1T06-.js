import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Aa as a,ka as o}from"./@salutejs/sdds-finai-j9HPtmNA.js";import{n as s,t as c}from"./ModalDF-BqmrMIe8.js";import{Q4 as l}from"./@salutejs/plasma-icons-C_x79HGT.js";import{n as ee}from"./icons-9WwuuhhJ.js";import{F as u,P as d,a as f,o as p}from"./TableGlide-DS_cFdpv.js";import{i as te,n as m,r as h,t as g}from"./TableCanvas-E7MErZsX.js";var _=n({Columns:()=>A,EmptyLevel:()=>Z,ExternalDrop:()=>V,FullPreview:()=>F,Groups:()=>j,HorizontalLevels:()=>G,LinkedColumns:()=>U,ModalPreview:()=>I,PartialGroup:()=>R,Rules:()=>M,Scroll:()=>N,Sidebar:()=>L,__namedExportsOrder:()=>Q,default:()=>S});function v({columns:e,hint:t,config:n,narrow:r,data:i=C}){let[a,s]=(0,b.useState)(0);return(0,x.jsxs)(`div`,{style:{maxWidth:r?740:1400,margin:`16px auto`,fontFamily:`SBSans, Arial, sans-serif`,fontSize:14},children:[(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:20,marginBottom:16},children:[(0,x.jsx)(`div`,{style:{flex:1,lineHeight:1.5},children:t}),(0,x.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>s(e=>e+1),children:`Исходный порядок`})]}),(0,x.jsx)(h,{rows:i,columnConfig:e,tableConfig:{headerDrag:n,resizableColumn:!0,containerStyle:{height:410}}},a)]})}function y({modal:e=!1}){let[t,n]=(0,b.useState)(!1),[r,i]=(0,b.useState)(!1),a=(0,x.jsx)(h,{rows:C,columnConfig:P,tableConfig:{headerDrag:{},fullScreenEnabled:{state:[r,i],showInControl:r},containerStyle:{height:350}}});return(0,x.jsxs)(`div`,{style:{maxWidth:570,margin:`16px auto`,fontFamily:`Arial, sans-serif`,lineHeight:1.5},children:[(0,x.jsx)(`p`,{children:`Потяните «Аудиторию» за шесть точек. В превью видны обе подгруппы и звезда рядом с «Оценкой» за правой границей таблицы.`}),e?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(o,{onClick:()=>n(!0),children:`Открыть таблицу в модальном окне`}),(0,x.jsx)(c,{opened:t,onClose:()=>n(!1),children:(0,x.jsxs)(c.Main,{children:[(0,x.jsx)(c.Header,{title:`Показатели аудитории`}),(0,x.jsx)(c.Content,{children:(0,x.jsxs)(`div`,{style:{width:`min(570px, 70vw)`},children:[(0,x.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>i(!0),children:`На весь экран`}),a]})})]})})]}):(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>i(!0),children:`На весь экран`}),a]})]})}function ne({confirm:e=!1}){let[t,n]=(0,b.useState)(`Перенесите «План продаж» перед «Городом» и сравните порядок справа.`),[r,i]=(0,b.useState)(0);return(0,x.jsxs)(`div`,{style:{font:`14px Arial, sans-serif`,margin:16},children:[(0,x.jsx)(`p`,{children:`Меняйте порядок в шапке или в списке справа. «Город» нельзя взять. «Команда» может встать только после факта затрат или перед планом продаж.`}),(0,x.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>{n(`Восстановлен исходный порядок`),i(e=>e+1)},children:`Исходный порядок`}),(0,x.jsx)(`p`,{"aria-live":`polite`,children:t}),(0,x.jsx)(h,{rows:C,columnConfig:k,tableConfig:{containerStyle:{height:560},columnsControl:{enable:!0,applyMode:e?`confirm`:`instant`},sidebarConfig:{defaultOpen:!0,defaultTabs:[{id:`tableSettings`,showInSidebar:!1}]},headerDrag:{disabledKeys:[`city`],rules:{team:{before:[`salesPlan`],after:[`costFact`]}},onMove:({origin:e,nextOrder:t})=>n(`${e===`header`?`Шапка`:`Панель`} · ${t.join(` → `)}`)}}},r)]})}function re(e){return[{key:`money`,name:`Финансы`,children:e===`money`?[z,B]:[B]},...e===`root`?[z]:[],{key:`audience`,name:`Аудитория`,children:[{key:`activity`,name:`Активность`,children:[...D,...e===`activity`?[z]:[]]}]}]}function ie({headerOnly:e}){let[t,n]=(0,b.useState)(`money`),[r,i]=(0,b.useState)(),a={money:`вернуть в «Финансы»`,root:`поднять в корень перед «Аудиторией»`,activity:`вложить в «Активность»`},s=b.useMemo(()=>re(t),[t]);return(0,x.jsxs)(`div`,{style:{font:`14px Arial, sans-serif`,margin:16},children:[(0,x.jsx)(`p`,{children:`Тяните «Продажи» на «Аудиторию», чтобы поднять группу в корень, или внутрь «Активности», чтобы опустить на третий уровень. Для возврата наведите на «Финансы».`}),(0,x.jsx)(`p`,{children:e?`Берём только заголовок. После подтверждения приложение перенесёт уровень и заново привяжет его дочерние показатели.`:`Берём всю ветвь. Вертикальная линия — перед группой, горизонтальная — внутрь.`}),(0,x.jsx)(h,{rows:C,columnConfig:s,tableConfig:{containerStyle:{height:410},columnsControl:{enable:!0},sidebarConfig:{customTabs:[{id:`report`,label:`Отчёт`,title:`Отчёт`,icon:(0,x.jsx)(l,{}),showInSidebar:!0,content:(0,x.jsx)(`p`,{children:`Порядком управляет приложение. Вкладка «Столбцы» скрыта.`})}]},headerDrag:{enabled:!r,canDrag:e=>e===`sales`,resolveDrag:t=>e?`header`:t.leafKeys,resolveTarget:({hover:e})=>e?e.key===`audience`&&t!==`root`?{header:e,side:`before`,indicator:`branch`}:(e.key===`activity`||e.key===`money`)&&e.key!==t?{header:e,side:`inside`}:null:null,onDrop:({target:e})=>{if(e.kind===`custom`||e.kind===`outside`)return;let t=e.header.key;t===`audience`?i(`root`):(t===`activity`||t===`money`)&&i(t)}}}}),r&&(0,x.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`,marginTop:12},children:[(0,x.jsxs)(`span`,{children:[`«Продажи» — `,a[r],`?`]}),(0,x.jsx)(o,{size:`xs`,onClick:()=>{n(r),i(void 0)},children:`Применить`}),(0,x.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>i(void 0),children:`Отмена`})]})]})}function ae(e){let t=e?`year`:`quarter`,n=e?`quarter`:`year`,r=[`upper0`,`upper1`],i=W.map((e,t)=>`lower${t}`);return{columns:[{key:t,name:e?`Год`:`Квартал`,children:[{key:n,name:e?`Квартал`:`Год`,children:[{key:`city`,name:`Город`,width:200}]}]},...Array.from(new Set(W.map(e=>e[t]))).map((e,r)=>({key:`upper${r}`,name:e,children:W.filter(n=>n[t]===e).map((e,t)=>({key:`lower${2*r+t}`,name:e[n],children:[{key:e.key,name:`Выручка`,width:170}]}))}))],levels:[{key:t,values:r},{key:n,values:i}]}}function oe(){let[e,t]=(0,b.useState)(!0),{columns:n,levels:r}=b.useMemo(()=>ae(e),[e]);return(0,x.jsxs)(`div`,{style:{margin:16,font:`14px Arial, sans-serif`},children:[(0,x.jsx)(`p`,{children:`Потяните «Год» под «Квартал» или нижний уровень над верхним. Наводить можно и на значения справа. Полоса приглушается целиком, в превью остаётся только подпись.`}),(0,x.jsx)(h,{rows:C,columnConfig:n,tableConfig:{containerStyle:{height:410},headerDrag:{canDrag:e=>r.some(t=>t.key===e),resolveDrag:e=>{let t=r.find(t=>t.key===e.key);return t?{preview:`header`,dimmed:[{from:e.key,to:t.values.at(-1)??e.key,scope:`level`}]}:null},resolveTarget:({hover:e,item:t,pointer:n})=>{if(!e)return null;let i=r.findIndex(t=>t.key===e.key||t.values.includes(e.key)),a=r[i];if(!a||a.key===t.source.key)return null;let o=n.yRatio<.5;return o===(i===0)?{kind:`custom`,action:o?`beforeLevel`:`afterLevel`,anchor:a.key,line:{edge:o?`top`:`bottom`,span:{from:a.values[0]??a.key,to:a.values.at(-1)??a.key}}}:null},onDrop:({target:e})=>{e.kind===`custom`&&t(e=>!e)}}}})]})}function se(){let[e,t]=(0,b.useState)(!1);return(0,x.jsxs)(`div`,{style:{margin:16,font:`14px Arial, sans-serif`},children:[(0,x.jsx)(`p`,{children:e?`Чтобы вернуть «Год» в первый столбец, перетащите его к левому краю шапки.`:`Потяните «Год» к верхнему краю шапки. Новый уровень появится только после отпускания.`}),(0,x.jsx)(h,{rows:X,columnConfig:e?Y:J,tableConfig:{containerStyle:{height:410},headerDrag:{canDrag:t=>t===(e?`year`:`score`),preview:`header`,resolveTarget:({hit:t})=>e&&t.edges.includes(`left`)?{kind:`custom`,action:`flatten`,line:{edge:`left`,span:`header`}}:!e&&t.edges.includes(`top`)?{kind:`custom`,action:`createLevel`,line:{edge:`top`,span:`table`}}:null,onDrop:({target:e})=>{e.kind===`custom`&&t(e.action===`createLevel`)}}}})]})}var b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{a(),s(),m(),te(),u(),p(),ee(),b=t(r(),1),x=i(),S={title:`Organisms/TableCanvas/HeaderDrag`,tags:[`!autodocs`]},C=[`Москва`,`Казань`,`Пермь`,`Самара`,`Уфа`,`Омск`,`Тула`,`Курск`].map((e,t)=>({city:e,team:[`Север`,`Юг`,`Запад`,`Восток`][t%4],salesPlan:125+8*t,salesFact:134+5*t,costPlan:80+3*t,costFact:69+7*t,score:91-t,clients:310+21*t,visits:1260+t*95})),w=[{key:`city`,name:`Город`,width:160,resizable:!0},{key:`team`,name:`Команда`,width:140,resizable:!0}],T=[{key:`salesPlan`,name:`План продаж`,width:154,resizable:!0},{key:`salesFact`,name:`Факт продаж`,width:154,resizable:!0}],E=[{key:`costPlan`,name:`План затрат`,width:154,resizable:!0},{key:`costFact`,name:`Факт затрат`,width:154,resizable:!0}],D=[{key:`clients`,name:`Клиенты`,width:136},{key:`visits`,name:`Визиты`,width:136},{key:`score`,name:`Оценка`,width:136}],O=[...w,...T,...E],k=[{key:`region`,name:`Подразделение`,children:w},{key:`money`,name:`Финансы`,children:[{key:`sales`,name:`Продажи`,children:T},{key:`costs`,name:`Затраты`,children:E}]},{key:`audience`,name:`Аудитория`,children:D}],A={name:`Отдельные колонки`,render:()=>(0,x.jsx)(v,{columns:O,config:{},hint:`Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены.`})},j={name:`Группы и уровни шапки`,args:{preview:`branch`,indicator:`level`,previewScale:.85,dimming:.6,startDelayMs:200},argTypes:{preview:{control:`radio`,options:[`branch`,`header`]},indicator:{control:`radio`,options:[`level`,`branch`,`header`]},previewScale:{control:{type:`range`,min:.25,max:1,step:.05}},dimming:{control:{type:`range`,min:0,max:1,step:.05}}},render:e=>(0,x.jsx)(v,{columns:k,config:e,hint:`Потяните «Оценку» за иконку и вставьте между планом и фактом затрат. Над ней останется «Аудитория». За иконку группы можно перенести весь блок.`})},M={name:`Разрешённые места`,render:()=>(0,x.jsx)(v,{columns:O,config:{disabledKeys:[`city`],rules:{team:{after:[`costFact`],before:[`salesPlan`]}}},hint:`У «Города» нет иконки переноса. Возьмите «Команду» за иконку и поставьте после «Факта затрат» или верните перед «Планом продаж».`})},N={name:`Прокрутка у края`,render:()=>(0,x.jsx)(v,{narrow:!0,columns:[...O,...D],config:{autoScroll:!0},hint:`Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно.`})},P=[{key:`audience`,name:(0,x.jsxs)(g.Container,{direction:`row`,alignItems:`center`,gap:6,children:[(0,x.jsx)(g.Icon,{icon:(0,x.jsx)(l,{}),size:16,color:f.accentColor,style:{flexShrink:0}}),(0,x.jsx)(g.Text,{font:d.bodyXSBold,overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:{placement:`top`},children:`Аудитория`})]}),children:[{key:`region`,name:`Команда`,children:w},{key:`activity`,name:`Активность`,children:[{key:`clients`,name:`Клиенты`,width:140},{key:`visits`,name:`Визиты`,width:140},{key:`score`,name:`Оценка`,width:160,renderHeaderCell:({theme:e})=>(0,x.jsxs)(g.Container,{direction:`row`,alignItems:`center`,gap:4,children:[(0,x.jsx)(g.Icon,{icon:(0,x.jsx)(l,{}),color:e.accentColor,size:16,style:{flexShrink:0}}),(0,x.jsx)(g.Text,{font:e.headerFontStyle,color:e.accentColor,overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:{placement:`top`},children:`Оценка`})]})}]}]},{key:`sales`,name:`Продажи`,children:T}],F={name:`Широкая группа и свой заголовок`,render:()=>(0,x.jsx)(y,{})},I={name:`Модальное окно и полный экран`,render:()=>(0,x.jsx)(y,{modal:!0})},L={name:`Общий порядок с правой панелью`,args:{confirm:!1},render:e=>(0,x.jsx)(ne,{confirm:e.confirm},String(e.confirm))},R={name:`Часть группы и условная вставка`,args:{selection:`plan`},argTypes:{selection:{control:`radio`,options:[`plan`,`both`,`edges`]}},render:({selection:e})=>(0,x.jsx)(v,{columns:k,hint:`Возьмите «Продажи» и перенесите за «Затраты». В режиме plan уедет только план, в both — оба столбца. В edges возьмите «Аудиторию» и перенесите перед «Финансами» только «Клиентов» и «Оценку».`,config:{resolveDrag:t=>t.key===`sales`&&e===`plan`?[`salesPlan`]:t.key===`audience`&&e===`edges`?[`clients`,`score`]:t.leafKeys,resolveTarget:({item:e,candidate:t})=>!t||e.source.key===`sales`&&t.header.key!==`costs`?null:{...t,indicator:e.source.kind===`group`?`branch`:`level`}}},e)},z={key:`sales`,name:`Продажи`,children:T},B={key:`costs`,name:`Затраты`,children:E},V={name:`Смена уровня с подтверждением`,args:{headerOnly:!1},render:e=>(0,x.jsx)(ie,{headerOnly:e.headerOnly})},H=C.map((e,t)=>({...e,city:`TRB-${t+1}`,team:e.city})),U={name:`Связанные колонки`,render:()=>(0,x.jsx)(v,{data:H,columns:[{key:`tribe`,name:`Трайб`,children:[{...w[0],key:`city`,name:`Ключ`},{...w[1],key:`team`,name:`Текст`}]},...T,...E],config:{linkedColumns:[[`city`,`team`],[`salesPlan`,`salesFact`]]},hint:`Возьмите «Ключ», «Текст» или «Трайб». Они переместятся вместе. «План продаж» и «Факт продаж» тоже связаны, хотя общего заголовка у них нет. Попробуйте вставить «План затрат» между ними.`})},W=[{year:`2024`,quarter:`I кв.`,key:`salesPlan`},{year:`2024`,quarter:`II кв.`,key:`salesFact`},{year:`2025`,quarter:`I кв.`,key:`costPlan`},{year:`2025`,quarter:`II кв.`,key:`costFact`}],G={name:`Горизонтальные связи и смена уровней`,render:()=>(0,x.jsx)(oe,{})},K={key:`score`,name:`Год`,width:160},q=W.map(e=>({key:e.key,name:`${e.quarter} ${e.year}`,width:155})),J=[K,...q],Y=[{key:`year`,name:`Год`,children:q}],X=C.map((e,t)=>({...e,score:2024+t%2})),Z={name:`Первый уровень у верхнего края`,render:()=>(0,x.jsx)(se,{})},Q=[`Columns`,`Groups`,`Rules`,`Scroll`,`FullPreview`,`ModalPreview`,`Sidebar`,`PartialGroup`,`ExternalDrop`,`LinkedColumns`,`HorizontalLevels`,`EmptyLevel`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Отдельные колонки',
  render: () => <Demo columns={flat} config={{}} hint="Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены." />
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Группы и уровни шапки',
  args: {
    preview: 'branch',
    indicator: 'level',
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
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Прокрутка у края',
  render: () => <Demo narrow columns={[...flat, ...audience]} config={{
    autoScroll: true
  }} hint="Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно." />
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Широкая группа и свой заголовок',
  render: () => <PreviewDemo />
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Модальное окно и полный экран',
  render: () => <PreviewDemo modal />
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Общий порядок с правой панелью',
  args: {
    confirm: false
  },
  render: args => <SharedOrder key={String(args.confirm)} confirm={args.confirm} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Смена уровня с подтверждением',
  args: {
    headerOnly: false
  },
  render: args => <ReportDemo headerOnly={args.headerOnly} />
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Горизонтальные связи и смена уровней',
  render: () => <LevelsDemo />
}`,...G.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Первый уровень у верхнего края',
  render: () => <EdgeDemo />
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,_ as t};