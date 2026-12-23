import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Aa as a,ka as o}from"./@salutejs/sdds-finai-j9HPtmNA.js";import{n as s,t as c}from"./ModalDF-BqmrMIe8.js";import{Q4 as l}from"./@salutejs/plasma-icons-C_x79HGT.js";import{n as u}from"./icons-9WwuuhhJ.js";import{F as d,P as f,a as p,o as m}from"./TableGlide-CvaDlv3e.js";import{i as h,n as g,r as _,t as v}from"./TableCanvas-xfBZ30ZR.js";var y=n({Columns:()=>M,FullPreview:()=>L,Groups:()=>N,ModalPreview:()=>R,Rules:()=>P,Scroll:()=>F,__namedExportsOrder:()=>z,default:()=>w});function b({columns:e,hint:t,config:n,narrow:r}){let[i,a]=(0,S.useState)(0);return(0,C.jsxs)(`div`,{style:{maxWidth:r?740:1400,margin:`16px auto`,fontFamily:`SBSans, Arial, sans-serif`,fontSize:14},children:[(0,C.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:20,marginBottom:16},children:[(0,C.jsx)(`div`,{style:{flex:1,lineHeight:1.5},children:t}),(0,C.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>a(e=>e+1),children:`Исходный порядок`})]}),(0,C.jsx)(_,{rows:T,columnConfig:e,tableConfig:{headerDrag:n,resizableColumn:!0,containerStyle:{height:410}}},i)]})}function x({modal:e=!1}){let[t,n]=(0,S.useState)(!1),[r,i]=(0,S.useState)(!1),a=(0,C.jsx)(_,{rows:T,columnConfig:I,tableConfig:{headerDrag:{},fullScreenEnabled:{state:[r,i],showInControl:r},containerStyle:{height:350}}});return(0,C.jsxs)(`div`,{style:{maxWidth:570,margin:`16px auto`,fontFamily:`Arial, sans-serif`,lineHeight:1.5},children:[(0,C.jsx)(`p`,{children:`Потяните «Аудиторию» за шесть точек. В превью видны обе подгруппы и звезда рядом с «Оценкой» за правой границей таблицы.`}),e?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(o,{onClick:()=>n(!0),children:`Открыть таблицу в модальном окне`}),(0,C.jsx)(c,{opened:t,onClose:()=>n(!1),children:(0,C.jsxs)(c.Main,{children:[(0,C.jsx)(c.Header,{title:`Показатели аудитории`}),(0,C.jsx)(c.Content,{children:(0,C.jsxs)(`div`,{style:{width:`min(570px, 70vw)`},children:[(0,C.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>i(!0),children:`На весь экран`}),a]})})]})})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>i(!0),children:`На весь экран`}),a]})]})}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{a(),s(),g(),h(),d(),m(),u(),S=t(r(),1),C=i(),w={title:`Organisms/TableCanvas/HeaderDrag`,tags:[`!autodocs`]},T=[`Москва`,`Казань`,`Пермь`,`Самара`,`Уфа`,`Омск`,`Тула`,`Курск`].map((e,t)=>({city:e,team:[`Север`,`Юг`,`Запад`,`Восток`][t%4],salesPlan:125+8*t,salesFact:134+5*t,costPlan:80+3*t,costFact:69+7*t,score:91-t,clients:310+21*t,visits:1260+t*95})),E=[{key:`city`,name:`Город`,width:160,resizable:!0},{key:`team`,name:`Команда`,width:140,resizable:!0}],D=[{key:`salesPlan`,name:`План продаж`,width:154,resizable:!0},{key:`salesFact`,name:`Факт продаж`,width:154,resizable:!0}],O=[{key:`costPlan`,name:`План затрат`,width:154,resizable:!0},{key:`costFact`,name:`Факт затрат`,width:154,resizable:!0}],k=[{key:`clients`,name:`Клиенты`,width:136},{key:`visits`,name:`Визиты`,width:136},{key:`score`,name:`Оценка`,width:136}],A=[...E,...D,...O],j=[{key:`region`,name:`Подразделение`,children:E},{key:`money`,name:`Финансы`,children:[{key:`sales`,name:`Продажи`,children:D},{key:`costs`,name:`Затраты`,children:O}]},{key:`audience`,name:`Аудитория`,children:k}],M={name:`Отдельные колонки`,render:()=>(0,C.jsx)(b,{columns:A,config:{},hint:`Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены.`})},N={name:`Группы и уровни шапки`,args:{preview:`branch`,indicator:`level`,previewScale:.85,dimming:.6,startDelayMs:200},argTypes:{preview:{control:`radio`,options:[`branch`,`header`]},indicator:{control:`radio`,options:[`level`,`branch`,`header`]},previewScale:{control:{type:`range`,min:.25,max:1,step:.05}},dimming:{control:{type:`range`,min:0,max:1,step:.05}}},render:e=>(0,C.jsx)(b,{columns:j,config:e,hint:`Потяните «Оценку» за иконку и вставьте между планом и фактом затрат. Над ней останется «Аудитория». За иконку группы можно перенести весь блок.`})},P={name:`Разрешённые места`,render:()=>(0,C.jsx)(b,{columns:A,config:{disabledKeys:[`city`],rules:{team:{after:[`costFact`],before:[`salesPlan`]}}},hint:`У «Города» нет иконки переноса. Возьмите «Команду» за иконку и поставьте после «Факта затрат» или верните перед «Планом продаж».`})},F={name:`Прокрутка у края`,render:()=>(0,C.jsx)(b,{narrow:!0,columns:[...A,...k],config:{autoScroll:!0},hint:`Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно.`})},I=[{key:`audience`,name:(0,C.jsxs)(v.Container,{direction:`row`,alignItems:`center`,gap:6,children:[(0,C.jsx)(v.Icon,{icon:(0,C.jsx)(l,{}),size:16,color:p.accentColor,style:{flexShrink:0}}),(0,C.jsx)(v.Text,{font:f.bodyXSBold,overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:{placement:`top`},children:`Аудитория`})]}),children:[{key:`region`,name:`Команда`,children:E},{key:`activity`,name:`Активность`,children:[{key:`clients`,name:`Клиенты`,width:140},{key:`visits`,name:`Визиты`,width:140},{key:`score`,name:`Оценка`,width:160,renderHeaderCell:({theme:e})=>(0,C.jsxs)(v.Container,{direction:`row`,alignItems:`center`,gap:4,children:[(0,C.jsx)(v.Icon,{icon:(0,C.jsx)(l,{}),color:e.accentColor,size:16,style:{flexShrink:0}}),(0,C.jsx)(v.Text,{font:e.headerFontStyle,color:e.accentColor,overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:{placement:`top`},children:`Оценка`})]})}]}]},{key:`sales`,name:`Продажи`,children:D}],L={name:`Широкая группа и свой заголовок`,render:()=>(0,C.jsx)(x,{})},R={name:`Модальное окно и полный экран`,render:()=>(0,C.jsx)(x,{modal:!0})},z=[`Columns`,`Groups`,`Rules`,`Scroll`,`FullPreview`,`ModalPreview`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Отдельные колонки',
  render: () => <Demo columns={flat} config={{}} hint="Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены." />
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Прокрутка у края',
  render: () => <Demo narrow columns={[...flat, ...audience]} config={{
    autoScroll: true
  }} hint="Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно." />
}`,...F.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Широкая группа и свой заголовок',
  render: () => <PreviewDemo />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Модальное окно и полный экран',
  render: () => <PreviewDemo modal />
}`,...R.parameters?.docs?.source}}}})))()}export{B as n,y as t};