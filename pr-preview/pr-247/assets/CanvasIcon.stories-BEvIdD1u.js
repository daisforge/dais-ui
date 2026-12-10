import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Vd as a,_V as o,xy as s}from"./@salutejs/plasma-icons-BIC8r9jc.js";import{n as c}from"./icons-Dtx8oAa2.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{i as d,n as f,r as p,t as m}from"./TableCanvas-CKGf_Vz9.js";var h=n({Default:()=>C,__namedExportsOrder:()=>w,default:()=>x}),g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{u(),f(),d(),c(),g=t(r(),1),_=i(),v={search:m.icon((0,_.jsx)(a,{})),plasma:m.icon((0,_.jsx)(s,{})),chevron:m.icon((0,_.jsx)(o,{}))},y=Object.keys(v),b=[{id:1},{id:2},{id:3}],x={title:`Локальные компоненты/TableCanvas/CanvasElements/CanvasIcon`,tags:[`!autodocs`]},S=`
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
`,C={...l({code:S,previewSource:`shown`}),args:{icon:`search`,size:20,color:`#0B7ECB`},argTypes:{icon:{control:`select`,options:y},size:{control:{type:`range`,min:12,max:40,step:2}},color:{control:`color`}},render:e=>{let{icon:t,size:n,color:r}=e,i=(0,g.useMemo)(()=>[{key:`icon`,name:`Icon`,width:300,renderCell:()=>(0,_.jsx)(m.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,_.jsx)(m.Icon,{icon:v[t],size:n,color:r})})}],[t,n,r]);return(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`200px`}},columnConfig:i,rows:b})}},w=[`Default`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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