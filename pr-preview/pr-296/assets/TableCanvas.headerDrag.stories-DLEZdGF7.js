import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Aa as a,ka as o}from"./@salutejs/sdds-finai-j9HPtmNA.js";import{i as s,r as c}from"./TableCanvas-DZq99dIM.js";var l=n({Columns:()=>x,Groups:()=>S,Rules:()=>C,Scroll:()=>w,__namedExportsOrder:()=>T,default:()=>p});function u({columns:e,hint:t,config:n,narrow:r}){let[i,a]=(0,d.useState)(0);return(0,f.jsxs)(`div`,{style:{maxWidth:r?740:1400,margin:`16px auto`,fontFamily:`SBSans, Arial, sans-serif`,fontSize:14},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:20,marginBottom:16},children:[(0,f.jsx)(`div`,{style:{flex:1,lineHeight:1.5},children:t}),(0,f.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>a(e=>e+1),children:`Исходный порядок`})]}),(0,f.jsx)(c,{rows:m,columnConfig:e,tableConfig:{headerDrag:n,resizableColumn:!0,containerStyle:{height:410}}},i)]})}var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{a(),s(),d=t(r(),1),f=i(),p={title:`Organisms/TableCanvas/HeaderDrag`,tags:[`!autodocs`]},m=[`Москва`,`Казань`,`Пермь`,`Самара`,`Уфа`,`Омск`,`Тула`,`Курск`].map((e,t)=>({city:e,team:[`Север`,`Юг`,`Запад`,`Восток`][t%4],salesPlan:125+8*t,salesFact:134+5*t,costPlan:80+3*t,costFact:69+7*t,score:91-t,clients:310+21*t,visits:1260+t*95})),h=[{key:`city`,name:`Город`,width:160,resizable:!0},{key:`team`,name:`Команда`,width:140,resizable:!0}],g=[{key:`salesPlan`,name:`План продаж`,width:154,resizable:!0},{key:`salesFact`,name:`Факт продаж`,width:154,resizable:!0}],_=[{key:`costPlan`,name:`План затрат`,width:154,resizable:!0},{key:`costFact`,name:`Факт затрат`,width:154,resizable:!0}],v=[{key:`clients`,name:`Клиенты`,width:136},{key:`visits`,name:`Визиты`,width:136},{key:`score`,name:`Оценка`,width:136}],y=[...h,...g,..._],b=[{key:`region`,name:`Подразделение`,children:h},{key:`money`,name:`Финансы`,children:[{key:`sales`,name:`Продажи`,children:g},{key:`costs`,name:`Затраты`,children:_}]},{key:`audience`,name:`Аудитория`,children:v}],x={name:`Отдельные колонки`,render:()=>(0,f.jsx)(u,{columns:y,config:{},hint:`Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены.`})},S={name:`Группы и уровни шапки`,args:{preview:`branch`,indicator:`level`,previewScale:.85,dimming:.6,startDelayMs:200},argTypes:{preview:{control:`radio`,options:[`branch`,`header`]},indicator:{control:`radio`,options:[`level`,`branch`,`header`]},previewScale:{control:{type:`range`,min:.25,max:1,step:.05}},dimming:{control:{type:`range`,min:0,max:1,step:.05}}},render:e=>(0,f.jsx)(u,{columns:b,config:e,hint:`Потяните «Оценку» за иконку и вставьте между планом и фактом затрат. Над ней останется «Аудитория». За иконку группы можно перенести весь блок.`})},C={name:`Разрешённые места`,render:()=>(0,f.jsx)(u,{columns:y,config:{disabledKeys:[`city`],rules:{team:{after:[`costFact`],before:[`salesPlan`]}}},hint:`У «Города» нет иконки переноса. Возьмите «Команду» за иконку и поставьте после «Факта затрат» или верните перед «Планом продаж».`})},w={name:`Прокрутка у края`,render:()=>(0,f.jsx)(u,{narrow:!0,columns:[...y,...v],config:{autoScroll:!0},hint:`Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно.`})},T=[`Columns`,`Groups`,`Rules`,`Scroll`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Отдельные колонки',
  render: () => <Demo columns={flat} config={{}} hint="Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены." />
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Прокрутка у края',
  render: () => <Demo narrow columns={[...flat, ...audience]} config={{
    autoScroll: true
  }} hint="Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно." />
}`,...w.parameters?.docs?.source}}}})))()}export{E as n,l as t};