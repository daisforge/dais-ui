import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Vd as a,_V as o,xy as s}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as c}from"./icons-D_w98XEK.js";import{i as l,n as u,r as d,t as f}from"./TableCanvas-I028nAWf.js";import{n as p,t as m}from"./storySourceDoc-CZAtbknf.js";var h=n({Default:()=>C,__namedExportsOrder:()=>w,default:()=>x}),g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{m(),u(),l(),c(),g=t(r(),1),_=i(),v={search:f.icon((0,_.jsx)(a,{})),plasma:f.icon((0,_.jsx)(s,{})),chevron:f.icon((0,_.jsx)(o,{}))},y=Object.keys(v),b=[{id:1},{id:2},{id:3}],x={title:`Organisms/TableCanvas/CanvasElements/CanvasIcon`,tags:[`!autodocs`]},S=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconSearch } from '@daisforge/ui/icons';

const icon = Canvas.icon(<IconSearch />);

const columnConfig: ColumnConfig[] = [
  {
    key: 'icon',
    name: 'Иконка',
    width: 80,
    renderCell: () => (
      <Canvas.Container direction="row" alignItems="center" padding={8}>
        <Canvas.Icon icon={icon} size={20} color="#0B7ECB" />
      </Canvas.Container>
    ),
  },
];

<TableCanvas
  tableConfig={{ containerStyle: { height: '200px' } }}
  columnConfig={columnConfig}
  rows={rows}
/>
`,C={...p({code:S,previewSource:`shown`}),args:{icon:`search`,size:20,color:`#0B7ECB`},argTypes:{icon:{control:`select`,options:y},size:{control:{type:`range`,min:12,max:40,step:2}},color:{control:`color`}},render:e=>{let{icon:t,size:n,color:r}=e,i=(0,g.useMemo)(()=>[{key:`icon`,name:`Icon`,width:300,renderCell:()=>(0,_.jsx)(f.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,_.jsx)(f.Icon,{icon:v[t],size:n,color:r})})}],[t,n,r]);return(0,_.jsx)(d,{tableConfig:{containerStyle:{height:`200px`}},columnConfig:i,rows:b})}},w=[`Default`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code,
    previewSource: 'shown'
  }),
  args: {
    icon: 'search',
    size: 20,
    color: '#0B7ECB'
  },
  argTypes: {
    icon: {
      control: 'select',
      options: ICON_NAMES
    },
    size: {
      control: {
        type: 'range',
        min: 12,
        max: 40,
        step: 2
      }
    },
    color: {
      control: 'color'
    }
  },
  render: args => {
    const {
      icon,
      size,
      color
    } = args as {
      icon: string;
      size: number;
      color: string;
    };
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'icon',
      name: 'Icon',
      width: 300,
      renderCell: () => <Canvas.Container direction="row" alignItems="center" padding={8}>
              <Canvas.Icon icon={ICON_MAP[icon]} size={size} color={color} />
            </Canvas.Container>
    }], [icon, size, color]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '200px'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...C.parameters?.docs?.source}}}})))()}export{T as n,h as t};