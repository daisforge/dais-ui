import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{n as a,t as o}from"./storySourceDoc-CZAtbknf.js";import{i as s,n as c,r as l,t as u}from"./TableCanvas-CKGf_Vz9.js";var d=n({Default:()=>_,__namedExportsOrder:()=>v,default:()=>h}),f,p,m,h,g,_,v;function y(){return(y=e((()=>{o(),c(),s(),f=t(r(),1),p=i(),m=[{id:1},{id:2},{id:3}],h={title:`Локальные компоненты/TableCanvas/CanvasElements/CanvasSkeleton`,tags:[`!autodocs`],parameters:{screenshot:{skip:!0,skipReason:`Анимация Canvas-скелетона управляется requestAnimationFrame; фиксированный кадр пока не задан`}}},g=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

const columnConfig: ColumnConfig[] = [
  {
    key: 'name',
    name: 'Название',
    width: 200,
    renderCell: () => (
      <Canvas.Container direction="row" alignItems="center" padding={8}>
        <Canvas.Skeleton width={120} height={16} roundness={8} animated />
      </Canvas.Container>
    ),
  },
];

<TableCanvas
  tableConfig={{ containerStyle: { height: '300px' } }}
  columnConfig={columnConfig}
  rows={rows}
/>
`,_={...a({code:g,previewSource:`shown`}),args:{width:120,height:16,roundness:8,lighter:!1,animated:!0},argTypes:{width:{control:{type:`range`,min:40,max:300,step:10}},height:{control:{type:`range`,min:8,max:40,step:2}},roundness:{control:`select`,options:[0,8,12,14,16,18,20,24,28,32,250]},lighter:{control:`boolean`},animated:{control:`boolean`}},render:e=>{let{width:t,height:n,roundness:r,lighter:i,animated:a}=e,o=(0,f.useMemo)(()=>[{key:`skeleton`,name:`Skeleton`,width:300,renderCell:()=>(0,p.jsx)(u.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,p.jsx)(u.Skeleton,{width:t,height:n,roundness:r,lighter:i,animated:a})})}],[t,n,r,i,a]);return(0,p.jsx)(l,{tableConfig:{containerStyle:{height:`300px`}},columnConfig:o,rows:m})}},v=[`Default`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code,
    previewSource: 'shown'
  }),
  args: {
    width: 120,
    height: 16,
    roundness: 8,
    lighter: false,
    animated: true
  },
  argTypes: {
    width: {
      control: {
        type: 'range',
        min: 40,
        max: 300,
        step: 10
      }
    },
    height: {
      control: {
        type: 'range',
        min: 8,
        max: 40,
        step: 2
      }
    },
    roundness: {
      control: 'select',
      options: [0, 8, 12, 14, 16, 18, 20, 24, 28, 32, 250]
    },
    lighter: {
      control: 'boolean'
    },
    animated: {
      control: 'boolean'
    }
  },
  render: args => {
    const {
      width,
      height,
      roundness,
      lighter,
      animated
    } = args as {
      width: number;
      height: number;
      roundness: number;
      lighter: boolean;
      animated: boolean;
    };
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'skeleton',
      name: 'Skeleton',
      width: 300,
      renderCell: () => <Canvas.Container direction="row" alignItems="center" padding={8}>
              <Canvas.Skeleton width={width} height={height} roundness={roundness} lighter={lighter} animated={animated} />
            </Canvas.Container>
    }], [width, height, roundness, lighter, animated]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '300px'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,..._.parameters?.docs?.source}}}})))()}export{y as n,d as t};