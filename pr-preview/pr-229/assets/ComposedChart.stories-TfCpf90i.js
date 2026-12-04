import{b as i}from"./react-UEdzNlUe.js";import{g as p}from"./getFuncAsString-CE1JH100.js";import{s as d}from"./storySourceDoc-DI6d-aYW.js";import{C as a}from"./ComposedChart-nRmwagy3.js";const b={title:"Графики/Базовые/ComposedChart",component:a,tags:["!autodocs"],argTypes:{data:{control:"object"},series:{control:"object"},size:{control:"inline-radio",options:["s","m","l"]},height:{control:{type:"number",min:100}},curve:{control:"select",options:["linear","monotone","step","natural"]},strokeWidth:{control:{type:"number",min:0}},showDots:{control:"boolean"},connectNulls:{control:"boolean"},showGrid:{control:"boolean"},showXAxis:{control:"boolean"},showYAxis:{control:"boolean"},showTooltip:{control:"boolean"},showLegend:{control:"boolean"},motion:{control:"boolean"},gridDirection:{control:"select",options:["soft","horizontal","vertical","both"]},yAxisSide:{control:"inline-radio",options:["left","right"]},legendPosition:{control:"inline-radio",options:["top","bottom"]},animationDuration:{control:{type:"number",min:0}},fillOpacity:{control:{type:"range",min:0,max:1,step:.05}},barWidth:{control:{type:"number",min:1}},barRadius:{control:{type:"number",min:0}}}},m="import { ComposedChart } from '@daisforge/ui/components/Charts/BaseCharts/ComposedChart';",e={name:"Базовый пример",...d({preCode:m,previewSource:"shown"}),render:()=>i.jsxDEV(a,{ariaLabel:"Продажи и план",series:[{key:"sales",label:"Продажи",kind:"bar"},{key:"plan",label:"План",kind:"line",dash:"4 4"}],data:[{id:"jan",label:"янв",fullLabel:"Январь",values:{sales:38,plan:43}},{id:"feb",label:"фев",fullLabel:"Февраль",values:{sales:42,plan:45}},{id:"mar",label:"мар",fullLabel:"Март",values:{sales:52,plan:50}},{id:"apr",label:"апр",fullLabel:"Апрель",values:{sales:47,plan:53}},{id:"may",label:"май",fullLabel:"Май",values:{sales:60,plan:60}},{id:"jun",label:"июн",fullLabel:"Июнь",values:{sales:75,plan:67}}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ComposedChart/ComposedChart.stories.tsx",lineNumber:54,columnNumber:5},void 0)};function f(){return{ariaLabel:"Продажи и план по месяцам",size:"m",curve:"monotone",strokeWidth:3,showDots:!1,connectNulls:!1,showGrid:!0,gridDirection:"soft",showXAxis:!0,showYAxis:!0,yAxisSide:"left",showTooltip:!0,showLegend:!0,legendPosition:"bottom",motion:!0,animationDuration:450,fillOpacity:.2,barWidth:18,barRadius:4,series:[{key:"sales",label:"Продажи",kind:"bar"},{key:"forecast",label:"Прогноз",kind:"area"},{key:"plan",label:"План",kind:"line",dash:"5 4",showDots:!0}],data:[{id:"jan",label:"янв",fullLabel:"Январь",values:{sales:40,forecast:43,plan:48}},{id:"feb",label:"фев",fullLabel:"Февраль",values:{sales:46,forecast:51,plan:48}},{id:"mar",label:"мар",fullLabel:"Март",values:{sales:54,forecast:57,plan:54}},{id:"apr",label:"апр",fullLabel:"Апрель",values:{sales:58,forecast:62,plan:60}},{id:"may",label:"май",fullLabel:"Май",values:{sales:null,forecast:65,plan:63}},{id:"jun",label:"июн",fullLabel:"Июнь",values:{sales:null,forecast:75,plan:68}}]}}const C=`import { ComposedChart, type ComposedChartProps } from '@daisforge/ui/components/Charts/BaseCharts/ComposedChart';

${p("packages/storybook/src/stories/ComposedChart/ComposedChart.stories.tsx","getConfigurableArgs")}

export const Example = () => <ComposedChart {...getConfigurableArgs()} />;`,o={name:"Песочница",...d({code:C,previewSource:"shown"}),args:f(),render:c=>i.jsxDEV(a,{...c},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ComposedChart/ComposedChart.stories.tsx",lineNumber:184,columnNumber:21},void 0)};var l,n,s;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Базовый пример',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => <ComposedChart ariaLabel="Продажи и план" series={[{
    key: 'sales',
    label: 'Продажи',
    kind: 'bar'
  }, {
    key: 'plan',
    label: 'План',
    kind: 'line',
    dash: '4 4'
  }]} data={[{
    id: 'jan',
    label: 'янв',
    fullLabel: 'Январь',
    values: {
      sales: 38,
      plan: 43
    }
  }, {
    id: 'feb',
    label: 'фев',
    fullLabel: 'Февраль',
    values: {
      sales: 42,
      plan: 45
    }
  }, {
    id: 'mar',
    label: 'мар',
    fullLabel: 'Март',
    values: {
      sales: 52,
      plan: 50
    }
  }, {
    id: 'apr',
    label: 'апр',
    fullLabel: 'Апрель',
    values: {
      sales: 47,
      plan: 53
    }
  }, {
    id: 'may',
    label: 'май',
    fullLabel: 'Май',
    values: {
      sales: 60,
      plan: 60
    }
  }, {
    id: 'jun',
    label: 'июн',
    fullLabel: 'Июнь',
    values: {
      sales: 75,
      plan: 67
    }
  }]} />
}`,...(s=(n=e.parameters)==null?void 0:n.docs)==null?void 0:s.source}}};var r,u,t;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
  name: 'Песочница',
  ...storySourceDoc({
    code: configurableCode,
    previewSource: 'shown'
  }),
  args: getConfigurableArgs(),
  render: args => <ComposedChart {...args} />
}`,...(t=(u=o.parameters)==null?void 0:u.docs)==null?void 0:t.source}}};const h=["Basic","Configurable"],w=Object.freeze(Object.defineProperty({__proto__:null,Basic:e,Configurable:o,__namedExportsOrder:h,default:b},Symbol.toStringTag,{value:"Module"}));export{w as C};
