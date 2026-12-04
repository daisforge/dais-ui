import{b as l}from"./react-UEdzNlUe.js";import{g as m}from"./getFuncAsString-CE1JH100.js";import{s as c}from"./storySourceDoc-DI6d-aYW.js";import{P as a}from"./PieChart-Cful8E_F.js";const h={title:"Графики/Базовые/PieChart",component:a,tags:["!autodocs"],argTypes:{height:{control:"number"},hole:{control:{type:"range",min:0,max:.95,step:.05}},gap:{control:{type:"range",min:0,max:12,step:1}},cornerRadius:{control:{type:"range",min:0,max:20,step:1}},labels:{control:"select",options:["none","category","value","percent"]}}},g="import { PieChart } from '@daisforge/ui/components/Charts/BaseCharts/PieChart';",e={name:"Базовый пример",...c({preCode:g,previewSource:"shown"}),render:()=>l.jsxDEV(a,{ariaLabel:"Распределение обращений по каналам",data:[{id:"chat",label:"Чат",value:590},{id:"call",label:"Телефон",value:250},{id:"mail",label:"Почта",value:160}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PieChart/PieChart.stories.tsx",lineNumber:35,columnNumber:5},void 0)};function b(d){return l.jsxDEV(a,{ariaLabel:"Распределение операционных расходов",data:[{id:"staff",label:"Команда",value:34.6},{id:"rent",label:"Аренда",value:22.8},{id:"software",label:"Лицензии",value:14.2},{id:"services",label:"Услуги",value:10.1},{id:"delivery",label:"Логистика",value:0}],height:300,hole:.57,gap:4,cornerRadius:7,labels:"percent",showLegend:!0,showTooltip:!0,formatValue:p=>`${p.toLocaleString("ru-RU")} млн ₽`,...d},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PieChart/PieChart.stories.tsx",lineNumber:48,columnNumber:5},this)}const C=`import { PieChart, type PieChartProps } from '@daisforge/ui/components/Charts/BaseCharts/PieChart';

${m("packages/storybook/src/stories/PieChart/PieChart.stories.tsx","PlaygroundExample")}`,r={name:"Песочница",...c({code:C,previewSource:"shown"}),args:{height:300,hole:.57,gap:4,cornerRadius:7,labels:"percent",showLegend:!0,showTooltip:!0,motion:!1},render:b};var o,u,t;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'Базовый пример',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => <PieChart ariaLabel="Распределение обращений по каналам" data={[{
    id: 'chat',
    label: 'Чат',
    value: 590
  }, {
    id: 'call',
    label: 'Телефон',
    value: 250
  }, {
    id: 'mail',
    label: 'Почта',
    value: 160
  }]} />
}`,...(t=(u=e.parameters)==null?void 0:u.docs)==null?void 0:t.source}}};var n,s,i;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Песочница',
  ...storySourceDoc({
    code: playgroundCode,
    previewSource: 'shown'
  }),
  args: {
    height: 300,
    hole: 0.57,
    gap: 4,
    cornerRadius: 7,
    labels: 'percent',
    showLegend: true,
    showTooltip: true,
    motion: false
  },
  render: PlaygroundExample
}`,...(i=(s=r.parameters)==null?void 0:s.docs)==null?void 0:i.source}}};const P=["Basic","Playground"],x=Object.freeze(Object.defineProperty({__proto__:null,Basic:e,Playground:r,__namedExportsOrder:P,default:h},Symbol.toStringTag,{value:"Module"}));export{x as P};
