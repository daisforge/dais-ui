import{b as s}from"./react-UEdzNlUe.js";import{g as b}from"./getFuncAsString-CE1JH100.js";import{s as c}from"./storySourceDoc-DI6d-aYW.js";import{L as o}from"./LineChart-BTwWCkmP.js";const d={title:"Графики/Базовые/LineChart",component:o,tags:["!autodocs"],argTypes:{data:{control:"object"},series:{control:"object"},size:{control:"inline-radio",options:["s","m","l"]},height:{control:{type:"number",min:100}},curve:{control:"select",options:["linear","monotone","step","natural"]},strokeWidth:{control:{type:"number",min:0}},showDots:{control:"boolean"},connectNulls:{control:"boolean"},showGrid:{control:"boolean"},showXAxis:{control:"boolean"},showYAxis:{control:"boolean"},showTooltip:{control:"boolean"},showLegend:{control:"boolean"},motion:{control:"boolean"},gridDirection:{control:"select",options:["soft","horizontal","vertical","both"]},yAxisSide:{control:"inline-radio",options:["left","right"]},legendPosition:{control:"inline-radio",options:["top","bottom"]},animationDuration:{control:{type:"number",min:0}}}},m="import { LineChart } from '@daisforge/ui/components/Charts/BaseCharts/LineChart';",e={name:"Базовый пример",...c({preCode:m,previewSource:"shown"}),render:()=>s.jsxDEV(o,{ariaLabel:"Динамика заявок",series:[{key:"applications",label:"Заявки"}],data:[{id:"jan",label:"янв",fullLabel:"Январь",values:{applications:26}},{id:"feb",label:"фев",fullLabel:"Февраль",values:{applications:34}},{id:"mar",label:"мар",fullLabel:"Март",values:{applications:30}},{id:"apr",label:"апр",fullLabel:"Апрель",values:{applications:52}},{id:"may",label:"май",fullLabel:"Май",values:{applications:48}},{id:"jun",label:"июн",fullLabel:"Июнь",values:{applications:62}}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/LineChart/LineChart.stories.tsx",lineNumber:51,columnNumber:5},void 0)};function f(){return{ariaLabel:"Динамика заявок по месяцам",size:"m",curve:"monotone",strokeWidth:3,showDots:!1,connectNulls:!1,showGrid:!0,gridDirection:"soft",showXAxis:!0,showYAxis:!0,yAxisSide:"left",showTooltip:!0,showLegend:!0,legendPosition:"bottom",motion:!0,animationDuration:450,series:[{key:"actual",label:"Факт",showDots:!0},{key:"plan",label:"План",dash:"4 4",curve:"linear"}],data:[{id:"jan",label:"янв",fullLabel:"Январь",values:{actual:28,plan:30}},{id:"feb",label:"фев",fullLabel:"Февраль",values:{actual:39,plan:38}},{id:"mar",label:"мар",fullLabel:"Март",values:{actual:null,plan:43}},{id:"apr",label:"апр",fullLabel:"Апрель",values:{actual:49,plan:46}},{id:"may",label:"май",fullLabel:"Май",values:{actual:46,plan:52}},{id:"jun",label:"июн",fullLabel:"Июнь",values:{actual:60,plan:54}}]}}const h=`import { LineChart, type LineChartProps } from '@daisforge/ui/components/Charts/BaseCharts/LineChart';

${b("packages/storybook/src/stories/LineChart/LineChart.stories.tsx","getConfigurableArgs")}

export const Example = () => <LineChart {...getConfigurableArgs()} />;`,a={name:"Песочница",...c({code:h,previewSource:"shown"}),args:f(),render:p=>s.jsxDEV(o,{...p},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/LineChart/LineChart.stories.tsx",lineNumber:174,columnNumber:21},void 0)};var n,l,r;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Базовый пример',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => <LineChart ariaLabel="Динамика заявок" series={[{
    key: 'applications',
    label: 'Заявки'
  }]} data={[{
    id: 'jan',
    label: 'янв',
    fullLabel: 'Январь',
    values: {
      applications: 26
    }
  }, {
    id: 'feb',
    label: 'фев',
    fullLabel: 'Февраль',
    values: {
      applications: 34
    }
  }, {
    id: 'mar',
    label: 'мар',
    fullLabel: 'Март',
    values: {
      applications: 30
    }
  }, {
    id: 'apr',
    label: 'апр',
    fullLabel: 'Апрель',
    values: {
      applications: 52
    }
  }, {
    id: 'may',
    label: 'май',
    fullLabel: 'Май',
    values: {
      applications: 48
    }
  }, {
    id: 'jun',
    label: 'июн',
    fullLabel: 'Июнь',
    values: {
      applications: 62
    }
  }]} />
}`,...(r=(l=e.parameters)==null?void 0:l.docs)==null?void 0:r.source}}};var u,t,i;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Песочница',
  ...storySourceDoc({
    code: configurableCode,
    previewSource: 'shown'
  }),
  args: getConfigurableArgs(),
  render: args => <LineChart {...args} />
}`,...(i=(t=a.parameters)==null?void 0:t.docs)==null?void 0:i.source}}};const g=["Basic","Configurable"],y=Object.freeze(Object.defineProperty({__proto__:null,Basic:e,Configurable:a,__namedExportsOrder:g,default:d},Symbol.toStringTag,{value:"Module"}));export{y as L};
