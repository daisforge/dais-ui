import{b as i}from"./react-UEdzNlUe.js";import{g as d}from"./getFuncAsString-CE1JH100.js";import{s as c}from"./storySourceDoc-DI6d-aYW.js";import{A as r}from"./AreaChart-D0hSBuNE.js";const m={title:"Графики/Базовые/AreaChart",component:r,tags:["!autodocs"],argTypes:{data:{control:"object"},series:{control:"object"},size:{control:"inline-radio",options:["s","m","l"]},height:{control:{type:"number",min:100}},curve:{control:"select",options:["linear","monotone","step","natural"]},strokeWidth:{control:{type:"number",min:0}},showDots:{control:"boolean"},connectNulls:{control:"boolean"},showGrid:{control:"boolean"},showXAxis:{control:"boolean"},showYAxis:{control:"boolean"},showTooltip:{control:"boolean"},showLegend:{control:"boolean"},motion:{control:"boolean"},gridDirection:{control:"select",options:["soft","horizontal","vertical","both"]},yAxisSide:{control:"inline-radio",options:["left","right"]},legendPosition:{control:"inline-radio",options:["top","bottom"]},animationDuration:{control:{type:"number",min:0}},fillOpacity:{control:{type:"range",min:0,max:1,step:.05}}}},p="import { AreaChart } from '@daisforge/ui/components/Charts/BaseCharts/AreaChart';",e={name:"Базовый пример",...c({preCode:p,previewSource:"shown"}),render:()=>i.jsxDEV(r,{ariaLabel:"Объём поставок",series:[{key:"sales",label:"Поставки"}],data:[{id:"jan",label:"янв",fullLabel:"Январь",values:{sales:25}},{id:"feb",label:"фев",fullLabel:"Февраль",values:{sales:30}},{id:"mar",label:"мар",fullLabel:"Март",values:{sales:42}},{id:"apr",label:"апр",fullLabel:"Апрель",values:{sales:38}},{id:"may",label:"май",fullLabel:"Май",values:{sales:52}},{id:"jun",label:"июн",fullLabel:"Июнь",values:{sales:56}}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AreaChart/AreaChart.stories.tsx",lineNumber:52,columnNumber:5},void 0)};function f(){return{ariaLabel:"Объём поставок по месяцам",size:"m",curve:"monotone",strokeWidth:3,showDots:!1,connectNulls:!1,showGrid:!0,gridDirection:"soft",showXAxis:!0,showYAxis:!0,yAxisSide:"left",showTooltip:!0,showLegend:!0,legendPosition:"bottom",motion:!0,animationDuration:450,fillOpacity:.2,series:[{key:"direct",label:"Прямые поставки"},{key:"partners",label:"Через партнёров",dash:"3 4",fillOpacity:.12}],data:[{id:"jan",label:"янв",fullLabel:"Январь",values:{direct:60,partners:34}},{id:"feb",label:"фев",fullLabel:"Февраль",values:{direct:70,partners:28}},{id:"mar",label:"мар",fullLabel:"Март",values:{direct:64,partners:36}},{id:"apr",label:"апр",fullLabel:"Апрель",values:{direct:78,partners:null}},{id:"may",label:"май",fullLabel:"Май",values:{direct:75,partners:41}},{id:"jun",label:"июн",fullLabel:"Июнь",values:{direct:90,partners:45}}]}}const h=`import { AreaChart, type AreaChartProps } from '@daisforge/ui/components/Charts/BaseCharts/AreaChart';

${d("packages/storybook/src/stories/AreaChart/AreaChart.stories.tsx","getConfigurableArgs")}

export const Example = () => <AreaChart {...getConfigurableArgs()} />;`,a={name:"Песочница",...c({code:h,previewSource:"shown"}),args:f(),render:b=>i.jsxDEV(r,{...b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AreaChart/AreaChart.stories.tsx",lineNumber:156,columnNumber:21},void 0)};var o,l,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'Базовый пример',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => <AreaChart ariaLabel="Объём поставок" series={[{
    key: 'sales',
    label: 'Поставки'
  }]} data={[{
    id: 'jan',
    label: 'янв',
    fullLabel: 'Январь',
    values: {
      sales: 25
    }
  }, {
    id: 'feb',
    label: 'фев',
    fullLabel: 'Февраль',
    values: {
      sales: 30
    }
  }, {
    id: 'mar',
    label: 'мар',
    fullLabel: 'Март',
    values: {
      sales: 42
    }
  }, {
    id: 'apr',
    label: 'апр',
    fullLabel: 'Апрель',
    values: {
      sales: 38
    }
  }, {
    id: 'may',
    label: 'май',
    fullLabel: 'Май',
    values: {
      sales: 52
    }
  }, {
    id: 'jun',
    label: 'июн',
    fullLabel: 'Июнь',
    values: {
      sales: 56
    }
  }]} />
}`,...(n=(l=e.parameters)==null?void 0:l.docs)==null?void 0:n.source}}};var s,u,t;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Песочница',
  ...storySourceDoc({
    code: configurableCode,
    previewSource: 'shown'
  }),
  args: getConfigurableArgs(),
  render: args => <AreaChart {...args} />
}`,...(t=(u=a.parameters)==null?void 0:u.docs)==null?void 0:t.source}}};const g=["Basic","Configurable"],L=Object.freeze(Object.defineProperty({__proto__:null,Basic:e,Configurable:a,__namedExportsOrder:g,default:m},Symbol.toStringTag,{value:"Module"}));export{L as A};
