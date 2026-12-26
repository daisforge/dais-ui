import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{i as a,n as o,r as s,t as c}from"./TableCanvas-Iz66_hBx.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";var d=n({Default:()=>y,__namedExportsOrder:()=>b,default:()=>_}),f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{u(),o(),a(),f=t(r(),1),p=i(),m=[`default`,`primary`,`accent`,`secondary`,`clear`,`success`,`warning`,`critical`,`dark`,`black`,`white`],h=[`xs`,`s`,`m`,`l`],g=m.map(e=>({id:e,view:e})),_={title:`Organisms/TableCanvas/CanvasElements/CanvasButton`,tags:[`!autodocs`]},v=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

const columnConfig: ColumnConfig[] = [
  {
    key: 'action',
    name: 'Действие',
    width: 160,
    renderCell: ({ row }) => (
      <Canvas.Container direction="row" alignItems="center" padding={8}>
        <Canvas.Button view="accent" size="m" onClick={() => console.log(row)}>
          Click me
        </Canvas.Button>
      </Canvas.Container>
    ),
  },
];

<TableCanvas
  tableConfig={{ containerStyle: { height: '700px' } }}
  columnConfig={columnConfig}
  rows={rows}
/>
`,y={...l({code:v,previewSource:`shown`}),args:{text:`Click me`,disabled:!1},argTypes:{text:{control:`text`},disabled:{control:`boolean`}},render:e=>{let{text:t,disabled:n}=e,r=(0,f.useMemo)(()=>h.map(e=>({key:e,name:e,width:160,renderCell:({row:r})=>(0,p.jsx)(c.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,p.jsx)(c.Button,{view:r.view,size:e,disabled:n,children:t})})})),[t,n]);return(0,p.jsx)(s,{tableConfig:{containerStyle:{height:`700px`}},columnConfig:r,rows:g})}},b=[`Default`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code,
    previewSource: 'shown'
  }),
  args: {
    text: 'Click me',
    disabled: false
  },
  argTypes: {
    text: {
      control: 'text'
    },
    disabled: {
      control: 'boolean'
    }
  },
  render: args => {
    const {
      text,
      disabled
    } = args as {
      text: string;
      disabled: boolean;
    };
    const columnConfig = useMemo<readonly ColumnConfig<ViewRow>[]>(() => SIZES.map(size => ({
      key: size,
      name: size,
      width: 160,
      renderCell: ({
        row
      }) => <Canvas.Container direction="row" alignItems="center" padding={8}>
              <Canvas.Button view={row.view} size={size} disabled={disabled}>
                {text}
              </Canvas.Button>
            </Canvas.Container>
    })), [text, disabled]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '700px'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...y.parameters?.docs?.source}}}})))()}export{x as n,d as t};