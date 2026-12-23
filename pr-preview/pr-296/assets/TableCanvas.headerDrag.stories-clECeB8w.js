import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Aa as a,ka as o}from"./@salutejs/sdds-finai-j9HPtmNA.js";import{n as s,t as c}from"./ModalDF-BqmrMIe8.js";import{Q4 as l}from"./@salutejs/plasma-icons-C_x79HGT.js";import{n as u}from"./icons-9WwuuhhJ.js";import{F as d,P as f,a as p,o as m}from"./TableGlide-UndFuord.js";import{i as h,n as g,r as _,t as v}from"./TableCanvas-_CgS_6gq.js";var y=n({Columns:()=>F,ExternalDrop:()=>K,FullPreview:()=>B,Groups:()=>I,ModalPreview:()=>V,PartialGroup:()=>U,Rules:()=>L,Scroll:()=>R,Sidebar:()=>H,__namedExportsOrder:()=>q,default:()=>D});function b({columns:e,hint:t,config:n,narrow:r}){let[i,a]=(0,T.useState)(0);return(0,E.jsxs)(`div`,{style:{maxWidth:r?740:1400,margin:`16px auto`,fontFamily:`SBSans, Arial, sans-serif`,fontSize:14},children:[(0,E.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:20,marginBottom:16},children:[(0,E.jsx)(`div`,{style:{flex:1,lineHeight:1.5},children:t}),(0,E.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>a(e=>e+1),children:`Исходный порядок`})]}),(0,E.jsx)(_,{rows:O,columnConfig:e,tableConfig:{headerDrag:n,resizableColumn:!0,containerStyle:{height:410}}},i)]})}function x({modal:e=!1}){let[t,n]=(0,T.useState)(!1),[r,i]=(0,T.useState)(!1),a=(0,E.jsx)(_,{rows:O,columnConfig:z,tableConfig:{headerDrag:{},fullScreenEnabled:{state:[r,i],showInControl:r},containerStyle:{height:350}}});return(0,E.jsxs)(`div`,{style:{maxWidth:570,margin:`16px auto`,fontFamily:`Arial, sans-serif`,lineHeight:1.5},children:[(0,E.jsx)(`p`,{children:`Потяните «Аудиторию» за шесть точек. В превью видны обе подгруппы и звезда рядом с «Оценкой» за правой границей таблицы.`}),e?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(o,{onClick:()=>n(!0),children:`Открыть таблицу в модальном окне`}),(0,E.jsx)(c,{opened:t,onClose:()=>n(!1),children:(0,E.jsxs)(c.Main,{children:[(0,E.jsx)(c.Header,{title:`Показатели аудитории`}),(0,E.jsx)(c.Content,{children:(0,E.jsxs)(`div`,{style:{width:`min(570px, 70vw)`},children:[(0,E.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>i(!0),children:`На весь экран`}),a]})})]})})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>i(!0),children:`На весь экран`}),a]})]})}function S({confirm:e=!1}){let[t,n]=(0,T.useState)(`Перенесите «План продаж» перед «Городом» и сравните порядок справа.`),[r,i]=(0,T.useState)(0);return(0,E.jsxs)(`div`,{style:{font:`14px Arial, sans-serif`,margin:16},children:[(0,E.jsx)(`p`,{children:`Меняйте порядок в шапке или в списке справа. «Город» нельзя взять. «Команда» может встать только после факта затрат или перед планом продаж.`}),(0,E.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>{n(`Восстановлен исходный порядок`),i(e=>e+1)},children:`Исходный порядок`}),(0,E.jsx)(`p`,{"aria-live":`polite`,children:t}),(0,E.jsx)(_,{rows:O,columnConfig:P,tableConfig:{containerStyle:{height:560},columnsControl:{enable:!0,applyMode:e?`confirm`:`instant`},sidebarConfig:{defaultOpen:!0,defaultTabs:[{id:`tableSettings`,showInSidebar:!1}]},headerDrag:{disabledKeys:[`city`],rules:{team:{before:[`salesPlan`],after:[`costFact`]}},onMove:({origin:e,nextOrder:t})=>n(`${e===`header`?`Шапка`:`Панель`} · ${t.join(` → `)}`)}}},r)]})}function C(e){return[{key:`money`,name:`Финансы`,children:e===`money`?[W,G]:[G]},...e===`root`?[W]:[],{key:`audience`,name:`Аудитория`,children:[{key:`activity`,name:`Активность`,children:[...M,...e===`activity`?[W]:[]]}]}]}function w({headerOnly:e}){let[t,n]=(0,T.useState)(`money`),[r,i]=(0,T.useState)(),a={money:`вернуть в «Финансы»`,root:`поднять в корень перед «Аудиторией»`,activity:`вложить в «Активность»`},s=T.useMemo(()=>C(t),[t]);return(0,E.jsxs)(`div`,{style:{font:`14px Arial, sans-serif`,margin:16},children:[(0,E.jsx)(`p`,{children:`Тяните «Продажи» на «Аудиторию», чтобы поднять группу в корень, или внутрь «Активности», чтобы опустить на третий уровень. Для возврата наведите на «Финансы».`}),(0,E.jsx)(`p`,{children:e?`Берём только заголовок. После подтверждения приложение перенесёт уровень и заново привяжет его дочерние показатели.`:`Берём всю ветвь. Линия означает вставку перед группой, рамка — внутрь.`}),(0,E.jsx)(_,{rows:O,columnConfig:s,tableConfig:{containerStyle:{height:410},columnsControl:{enable:!0},sidebarConfig:{customTabs:[{id:`report`,label:`Отчёт`,title:`Отчёт`,icon:(0,E.jsx)(l,{}),showInSidebar:!0,content:(0,E.jsx)(`p`,{children:`Порядком управляет приложение. Вкладка «Столбцы» скрыта.`})}]},headerDrag:{enabled:!r,canDrag:e=>e===`sales`,resolveDrag:t=>e?`header`:t.leafKeys,resolveTarget:({hover:e})=>e.key===`audience`&&t!==`root`?{header:e,side:`before`,indicator:`branch`}:(e.key===`activity`||e.key===`money`)&&e.key!==t?{header:e,side:`inside`}:null,onDrop:({target:e})=>{let t=e.header.key;t===`audience`?i(`root`):(t===`activity`||t===`money`)&&i(t)}}}}),r&&(0,E.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`,marginTop:12},children:[(0,E.jsxs)(`span`,{children:[`«Продажи» — `,a[r],`?`]}),(0,E.jsx)(o,{size:`xs`,onClick:()=>{n(r),i(void 0)},children:`Применить`}),(0,E.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>i(void 0),children:`Отмена`})]})]})}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{a(),s(),g(),h(),d(),m(),u(),T=t(r(),1),E=i(),D={title:`Organisms/TableCanvas/HeaderDrag`,tags:[`!autodocs`]},O=[`Москва`,`Казань`,`Пермь`,`Самара`,`Уфа`,`Омск`,`Тула`,`Курск`].map((e,t)=>({city:e,team:[`Север`,`Юг`,`Запад`,`Восток`][t%4],salesPlan:125+8*t,salesFact:134+5*t,costPlan:80+3*t,costFact:69+7*t,score:91-t,clients:310+21*t,visits:1260+t*95})),k=[{key:`city`,name:`Город`,width:160,resizable:!0},{key:`team`,name:`Команда`,width:140,resizable:!0}],A=[{key:`salesPlan`,name:`План продаж`,width:154,resizable:!0},{key:`salesFact`,name:`Факт продаж`,width:154,resizable:!0}],j=[{key:`costPlan`,name:`План затрат`,width:154,resizable:!0},{key:`costFact`,name:`Факт затрат`,width:154,resizable:!0}],M=[{key:`clients`,name:`Клиенты`,width:136},{key:`visits`,name:`Визиты`,width:136},{key:`score`,name:`Оценка`,width:136}],N=[...k,...A,...j],P=[{key:`region`,name:`Подразделение`,children:k},{key:`money`,name:`Финансы`,children:[{key:`sales`,name:`Продажи`,children:A},{key:`costs`,name:`Затраты`,children:j}]},{key:`audience`,name:`Аудитория`,children:M}],F={name:`Отдельные колонки`,render:()=>(0,E.jsx)(b,{columns:N,config:{},hint:`Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены.`})},I={name:`Группы и уровни шапки`,args:{preview:`branch`,indicator:`level`,previewScale:.85,dimming:.6,startDelayMs:200},argTypes:{preview:{control:`radio`,options:[`branch`,`header`]},indicator:{control:`radio`,options:[`level`,`branch`,`header`]},previewScale:{control:{type:`range`,min:.25,max:1,step:.05}},dimming:{control:{type:`range`,min:0,max:1,step:.05}}},render:e=>(0,E.jsx)(b,{columns:P,config:e,hint:`Потяните «Оценку» за иконку и вставьте между планом и фактом затрат. Над ней останется «Аудитория». За иконку группы можно перенести весь блок.`})},L={name:`Разрешённые места`,render:()=>(0,E.jsx)(b,{columns:N,config:{disabledKeys:[`city`],rules:{team:{after:[`costFact`],before:[`salesPlan`]}}},hint:`У «Города» нет иконки переноса. Возьмите «Команду» за иконку и поставьте после «Факта затрат» или верните перед «Планом продаж».`})},R={name:`Прокрутка у края`,render:()=>(0,E.jsx)(b,{narrow:!0,columns:[...N,...M],config:{autoScroll:!0},hint:`Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно.`})},z=[{key:`audience`,name:(0,E.jsxs)(v.Container,{direction:`row`,alignItems:`center`,gap:6,children:[(0,E.jsx)(v.Icon,{icon:(0,E.jsx)(l,{}),size:16,color:p.accentColor,style:{flexShrink:0}}),(0,E.jsx)(v.Text,{font:f.bodyXSBold,overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:{placement:`top`},children:`Аудитория`})]}),children:[{key:`region`,name:`Команда`,children:k},{key:`activity`,name:`Активность`,children:[{key:`clients`,name:`Клиенты`,width:140},{key:`visits`,name:`Визиты`,width:140},{key:`score`,name:`Оценка`,width:160,renderHeaderCell:({theme:e})=>(0,E.jsxs)(v.Container,{direction:`row`,alignItems:`center`,gap:4,children:[(0,E.jsx)(v.Icon,{icon:(0,E.jsx)(l,{}),color:e.accentColor,size:16,style:{flexShrink:0}}),(0,E.jsx)(v.Text,{font:e.headerFontStyle,color:e.accentColor,overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:{placement:`top`},children:`Оценка`})]})}]}]},{key:`sales`,name:`Продажи`,children:A}],B={name:`Широкая группа и свой заголовок`,render:()=>(0,E.jsx)(x,{})},V={name:`Модальное окно и полный экран`,render:()=>(0,E.jsx)(x,{modal:!0})},H={name:`Общий порядок с правой панелью`,args:{confirm:!1},render:e=>(0,E.jsx)(S,{confirm:e.confirm},String(e.confirm))},U={name:`Часть группы и условная вставка`,args:{selection:`plan`},argTypes:{selection:{control:`radio`,options:[`plan`,`both`,`edges`]}},render:({selection:e})=>(0,E.jsx)(b,{columns:P,hint:`Возьмите «Продажи» и перенесите за «Затраты». В режиме plan уедет только план, в both — оба столбца. В edges возьмите «Аудиторию» и перенесите перед «Финансами» только «Клиентов» и «Оценку».`,config:{resolveDrag:t=>t.key===`sales`&&e===`plan`?[`salesPlan`]:t.key===`audience`&&e===`edges`?[`clients`,`score`]:t.leafKeys,resolveTarget:({item:e,candidate:t})=>!t||e.source.key===`sales`&&t.header.key!==`costs`?null:{...t,indicator:e.source.kind===`group`?`branch`:`level`}}},e)},W={key:`sales`,name:`Продажи`,children:A},G={key:`costs`,name:`Затраты`,children:j},K={name:`Смена уровня с подтверждением`,args:{headerOnly:!1},render:e=>(0,E.jsx)(w,{headerOnly:e.headerOnly})},q=[`Columns`,`Groups`,`Rules`,`Scroll`,`FullPreview`,`ModalPreview`,`Sidebar`,`PartialGroup`,`ExternalDrop`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Отдельные колонки',
  render: () => <Demo columns={flat} config={{}} hint="Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены." />
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Прокрутка у края',
  render: () => <Demo narrow columns={[...flat, ...audience]} config={{
    autoScroll: true
  }} hint="Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно." />
}`,...R.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Широкая группа и свой заголовок',
  render: () => <PreviewDemo />
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Модальное окно и полный экран',
  render: () => <PreviewDemo modal />
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Общий порядок с правой панелью',
  args: {
    confirm: false
  },
  render: args => <SharedOrder key={String(args.confirm)} confirm={args.confirm} />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Смена уровня с подтверждением',
  args: {
    headerOnly: false
  },
  render: args => <ReportDemo headerOnly={args.headerOnly} />
}`,...K.parameters?.docs?.source}}}})))()}export{J as n,y as t};