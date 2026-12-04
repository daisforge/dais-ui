import{b as l}from"./react-UEdzNlUe.js";import{g as w}from"./getFuncAsString-CE1JH100.js";import{s as f}from"./storySourceDoc-DI6d-aYW.js";import{B as u}from"./BarChart-B2mxooKe.js";const v={title:"Графики/Базовые/BarChart",component:u,tags:["!autodocs"],argTypes:{height:{control:"number"},barRadius:{control:{type:"number",min:0}},barWidth:{control:{type:"number",min:1}},mutedOpacity:{control:{type:"range",min:0,max:1,step:.05}}}},B="import { BarChart } from '@daisforge/ui';",x={ariaLabel:"Продажи за полугодие, млн ₽",data:[{id:"jan",label:"янв",fullLabel:"Январь",values:{actual:38,plan:30}},{id:"feb",label:"фев",fullLabel:"Февраль",values:{actual:46,plan:32}},{id:"mar",label:"мар",fullLabel:"Март",values:{actual:42,plan:39}},{id:"apr",label:"апр",fullLabel:"Апрель",values:{actual:58,plan:36}},{id:"may",label:"май",fullLabel:"Май",values:{actual:54,plan:47}},{id:"jun",label:"июн",fullLabel:"Июнь",values:{actual:71,plan:50}}],series:[{key:"actual",label:"Факт",color:"var(--data-blue)"},{key:"plan",label:"План",color:"var(--data-yellow)"}],currentId:"jun",reference:{value:65,label:"Цель"},height:280,barWidth:28,barRadius:6,showGrid:!0,showYAxis:!0,showValueLabels:!0,showTooltip:!0,tooltipShowDelay:300,tooltipAnimated:!0};function s({tooltipShowDelay:e,tooltipAnimated:n,...C}){return{...C,tooltip:{showDelay:e,animated:n}}}function L(e){return`import { BarChart, type BarChartProps } from '@daisforge/ui/components/Charts/BaseCharts/BarChart';

const props: BarChartProps = ${JSON.stringify(e,null,2)};

export function SalesChart() {
  return <BarChart {...props} />;
}`}const t={ariaLabel:{name:"Доступное название",control:"text"},data:{name:"Категории и значения",control:"object"},series:{name:"Ряды и цвета",control:"object"},reference:{name:"Горизонтальный ориентир",control:"object"},currentId:{name:"Текущая категория",control:"text"},height:{name:"Высота графика, px",control:{type:"number",min:120}},barWidth:{name:"Ширина столбца, px",control:{type:"number",min:1}},barRadius:{name:"Скругление столбцов, px",control:{type:"number",min:0}},showGrid:{name:"Сетка",control:"boolean"},showYAxis:{name:"Ось Y",control:"boolean"},showValueLabels:{name:"Подписи значений",control:"boolean"},showTooltip:{name:"Подсказки",control:"boolean"},tooltipShowDelay:{name:"Задержка подсказки, мс",if:{arg:"showTooltip"},control:{type:"number",min:0,step:50}},tooltipAnimated:{name:"Плавное появление подсказки",if:{arg:"showTooltip"},control:"boolean"}},a={name:"Песочница",args:x,argTypes:t,parameters:{controls:{include:Object.values(t).map(({name:e})=>e)},docs:{source:{type:"dynamic",transform:(e,n)=>L(s(n.args))}}},render:e=>l.jsxDEV(u,{...s(e)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/BarChart/BarChart.stories.tsx",lineNumber:160,columnNumber:21},void 0)},r={name:"Базовый пример",...f({preCode:B,previewSource:"shown"}),render:()=>l.jsxDEV(u,{ariaLabel:"Продажи за квартал",series:[{key:"sales",label:"Продажи"}],data:[{id:"sep",label:"сен",fullLabel:"Сентябрь",values:{sales:76}},{id:"oct",label:"окт",fullLabel:"Октябрь",values:{sales:89}},{id:"nov",label:"ноя",fullLabel:"Ноябрь",values:{sales:84}}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/BarChart/BarChart.stories.tsx",lineNumber:167,columnNumber:5},void 0)};function S(e){return l.jsxDEV(u,{ariaLabel:"Отгрузки за четыре недели",series:[{key:"online",label:"Онлайн"},{key:"retail",label:"Розница"}],data:[{id:"1",label:"1 нед.",values:{online:64,retail:48}},{id:"2",label:"2 нед.",values:{online:78,retail:52}},{id:"3",label:"3 нед.",values:{online:70,retail:55}},{id:"4",label:"4 нед.",values:{online:83,retail:61}}],currentId:"4",defaultSelectedId:"4",reference:{value:75,label:"План"},height:280,barRadius:6,barWidth:24,mutedOpacity:.45,showValueLabels:!0,showGrid:!0,showYAxis:!0,showTooltip:!0,...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/BarChart/BarChart.stories.tsx",lineNumber:191,columnNumber:5},this)}const A=`import { BarChart, type BarChartProps } from '@daisforge/ui';

${w("packages/storybook/src/stories/BarChart/BarChart.stories.tsx","ConfigurableExample")}`,o={name:"Настройка диаграммы",...f({code:A,previewSource:"shown"}),args:{height:280,barRadius:6,barWidth:24,mutedOpacity:.45,showValueLabels:!0,showGrid:!0,showYAxis:!0,showTooltip:!0},render:S};var i,c,d;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Песочница',
  args: playgroundArgs,
  argTypes: playgroundArgTypes,
  parameters: {
    controls: {
      include: Object.values(playgroundArgTypes).map(({
        name
      }) => name)
    },
    docs: {
      source: {
        type: 'dynamic',
        transform: (_source: string, context: {
          args: PlaygroundArgs;
        }) => playgroundSource(getPlaygroundProps(context.args))
      }
    }
  },
  render: args => <BarChart {...getPlaygroundProps(args)} />
} satisfies StoryObj<PlaygroundArgs>`,...(d=(c=a.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var p,m,b;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Базовый пример',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => <BarChart ariaLabel="Продажи за квартал" series={[{
    key: 'sales',
    label: 'Продажи'
  }]} data={[{
    id: 'sep',
    label: 'сен',
    fullLabel: 'Сентябрь',
    values: {
      sales: 76
    }
  }, {
    id: 'oct',
    label: 'окт',
    fullLabel: 'Октябрь',
    values: {
      sales: 89
    }
  }, {
    id: 'nov',
    label: 'ноя',
    fullLabel: 'Ноябрь',
    values: {
      sales: 84
    }
  }]} />
}`,...(b=(m=r.parameters)==null?void 0:m.docs)==null?void 0:b.source}}};var h,g,y;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Настройка диаграммы',
  ...storySourceDoc({
    code: configurableCode,
    previewSource: 'shown'
  }),
  args: {
    height: 280,
    barRadius: 6,
    barWidth: 24,
    mutedOpacity: 0.45,
    showValueLabels: true,
    showGrid: true,
    showYAxis: true,
    showTooltip: true
  },
  render: ConfigurableExample
}`,...(y=(g=o.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};const k=["Playground","Basic","Configurable"],T=Object.freeze(Object.defineProperty({__proto__:null,Basic:r,Configurable:o,Playground:a,__namedExportsOrder:k,default:v},Symbol.toStringTag,{value:"Module"}));export{T as B,a as P};
