import{b as m}from"./react-UEdzNlUe.js";import{g as y}from"./getFuncAsString-CE1JH100.js";import{s as h}from"./storySourceDoc-DI6d-aYW.js";import{S as t}from"./ScatterChart-CRjVW8Bp.js";const d={title:"Графики/Базовые/ScatterChart",component:t,tags:["!autodocs"],argTypes:{height:{control:"number"},shape:{control:"select",options:["circle","cross","diamond","square","star","triangle"]},color:{control:"color"},opacity:{control:{type:"range",min:0,max:1,step:.05}},minPointArea:{control:{type:"number",min:1}},maxPointArea:{control:{type:"number",min:1}}}},p="import { ScatterChart } from '@daisforge/ui/components/Charts/BaseCharts/ScatterChart';",r={name:"Базовый пример",...h({preCode:p,previewSource:"shown"}),render:()=>m.jsxDEV(t,{ariaLabel:"Связь времени доставки и доли отказов",data:[{x:1,y:1},{x:2,y:0},{x:3,y:3},{x:4,y:2},{x:5,y:5},{x:6,y:4}],xAxis:{label:"Дни до доставки"},yAxis:{label:"Доля отказов",formatValue:o=>`${o}%`}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ScatterChart/ScatterChart.stories.tsx",lineNumber:36,columnNumber:5},void 0)};function x(o){return m.jsxDEV(t,{ariaLabel:"Число заявок, скорость ответа и доля решения по регионам",data:[{x:6,y:45,z:24,seriesKey:"center"},{x:9,y:72,z:48,seriesKey:"center"},{x:12,y:80,z:56,seriesKey:"center"},{x:18,y:88,z:95,seriesKey:"center"},{x:5,y:61,z:14,seriesKey:"east"},{x:13,y:70,z:35,seriesKey:"east"},{x:16,y:91,z:61,seriesKey:"east"},{x:20,y:85,z:75},{x:7,y:84,z:0}],series:[{key:"center",label:"Центр"},{key:"east",label:"Восток"}],xAxis:{label:"Ответ за",formatValue:e=>`${e} мин`},yAxis:{label:"Решено",formatValue:e=>`${e}%`},zAxis:{label:"Заявки",formatValue:e=>`${e} шт.`},height:300,color:"var(--data-orchid)",shape:"circle",opacity:.8,minPointArea:25,maxPointArea:320,showGrid:!0,showXAxis:!0,showYAxis:!0,showValueLabels:!1,showLegend:!0,showTooltip:!0,...o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ScatterChart/ScatterChart.stories.tsx",lineNumber:54,columnNumber:5},this)}const g=`import { ScatterChart, type ScatterChartProps } from '@daisforge/ui/components/Charts/BaseCharts/ScatterChart';

${y("packages/storybook/src/stories/ScatterChart/ScatterChart.stories.tsx","PlaygroundExample")}`,a={name:"Песочница",...h({code:g,previewSource:"shown"}),args:{height:300,color:"var(--data-orchid)",shape:"circle",opacity:.8,minPointArea:25,maxPointArea:320,showGrid:!0,showXAxis:!0,showYAxis:!0,showValueLabels:!1,showLegend:!0,showTooltip:!0,motion:!1},render:x};var s,u,n;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Базовый пример',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => <ScatterChart ariaLabel="Связь времени доставки и доли отказов" data={[{
    x: 1,
    y: 1
  }, {
    x: 2,
    y: 0
  }, {
    x: 3,
    y: 3
  }, {
    x: 4,
    y: 2
  }, {
    x: 5,
    y: 5
  }, {
    x: 6,
    y: 4
  }]} xAxis={{
    label: 'Дни до доставки'
  }} yAxis={{
    label: 'Доля отказов',
    formatValue: value => \`\${value}%\`
  }} />
}`,...(n=(u=r.parameters)==null?void 0:u.docs)==null?void 0:n.source}}};var i,c,l;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Песочница',
  ...storySourceDoc({
    code: playgroundCode,
    previewSource: 'shown'
  }),
  args: {
    height: 300,
    color: 'var(--data-orchid)',
    shape: 'circle',
    opacity: 0.8,
    minPointArea: 25,
    maxPointArea: 320,
    showGrid: true,
    showXAxis: true,
    showYAxis: true,
    showValueLabels: false,
    showLegend: true,
    showTooltip: true,
    motion: false
  },
  render: PlaygroundExample
}`,...(l=(c=a.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};const S=["Basic","Playground"],C=Object.freeze(Object.defineProperty({__proto__:null,Basic:r,Playground:a,__namedExportsOrder:S,default:d},Symbol.toStringTag,{value:"Module"}));export{C as S};
