import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{n as a,t as o}from"./storySourceDoc-CZAtbknf.js";import{i as s,n as c,r as l,t as u}from"./TableCanvas-B9a5M1il.js";var d=n({Default:()=>_,__namedExportsOrder:()=>v,default:()=>h}),f,p,m,h,g,_,v;function y(){return(y=e((()=>{o(),c(),s(),f=t(r(),1),p=i(),m=[{id:1},{id:2},{id:3}],h={title:`Локальные компоненты/TableCanvas/CanvasElements/CanvasCheckbox`,tags:[`!autodocs`]},g=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

const columnConfig: ColumnConfig[] = [
  {
    key: 'select',
    name: '',
    width: 50,
    renderCell: ({ row }) => (
      <Canvas.Container direction="row" alignItems="center" padding={8}>
        <Canvas.Checkbox checked={row.selected} />
      </Canvas.Container>
    ),
  },
];

<TableCanvas
  tableConfig={{ containerStyle: { height: '200px' } }}
  columnConfig={columnConfig}
  rows={rows}
/>
`,_={...a({code:g,previewSource:`shown`}),args:{checked:!1,indeterminate:!1,disabled:!1},argTypes:{checked:{control:`boolean`},indeterminate:{control:`boolean`},disabled:{control:`boolean`}},render:e=>{let{checked:t,indeterminate:n,disabled:r}=e,i=(0,f.useMemo)(()=>[{key:`checkbox`,name:`Checkbox`,width:300,renderCell:()=>(0,p.jsx)(u.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,p.jsx)(u.Checkbox,{checked:t,indeterminate:n,disabled:r})})}],[t,n,r]);return(0,p.jsx)(l,{tableConfig:{containerStyle:{height:`200px`}},columnConfig:i,rows:m})}},v=[`Default`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code,
    previewSource: 'shown'
  }),
  args: {
    checked: false,
    indeterminate: false,
    disabled: false
  },
  argTypes: {
    checked: {
      control: 'boolean'
    },
    indeterminate: {
      control: 'boolean'
    },
    disabled: {
      control: 'boolean'
    }
  },
  render: args => {
    const {
      checked,
      indeterminate,
      disabled
    } = args as {
      checked: boolean;
      indeterminate: boolean;
      disabled: boolean;
    };
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'checkbox',
      name: 'Checkbox',
      width: 300,
      renderCell: () => <Canvas.Container direction="row" alignItems="center" padding={8}>
              <Canvas.Checkbox checked={checked} indeterminate={indeterminate} disabled={disabled} />
            </Canvas.Container>
    }], [checked, indeterminate, disabled]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '200px'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,..._.parameters?.docs?.source}}}})))()}export{y as n,d as t};