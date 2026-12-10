import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{n as a,t as o}from"./storySourceDoc-CZAtbknf.js";import{i as s,n as c,r as l,t as u}from"./TableCanvas-CHQf6fOW.js";var d=n({Default:()=>_,Multiline:()=>v,__namedExportsOrder:()=>y,default:()=>h}),f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{o(),c(),s(),f=t(r(),1),p=i(),m=[`default`,`accent`,`secondary`,`tertiary`,`paragraph`,`positive`,`warning`,`negative`,`clear`].map(e=>({id:e,view:e})),h={title:`Локальные компоненты/TableCanvas/CanvasElements/CanvasLink`,tags:[`!autodocs`]},g=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

const columnConfig: ColumnConfig[] = [
  {
    key: 'name',
    name: 'Название',
    width: 200,
    renderCell: ({ row }) => (
      <Canvas.Container direction="row" alignItems="center" padding={8}>
        <Canvas.Link view="accent" href={'/details/' + row.id} target="_blank">
          {row.name}
        </Canvas.Link>
      </Canvas.Container>
    ),
  },
];

<TableCanvas
  tableConfig={{ containerStyle: { height: '600px' } }}
  columnConfig={columnConfig}
  rows={rows}
/>
`,_={...a({code:g,previewSource:`shown`}),args:{text:`Link text`,href:`https://example.com`,disabled:!1},argTypes:{text:{control:`text`},href:{control:`text`},disabled:{control:`boolean`}},render:e=>{let{text:t,href:n,disabled:r}=e,i=(0,f.useMemo)(()=>[{key:`view`,name:`View`,width:100,renderCell:({row:e})=>(0,p.jsx)(u.Container,{padding:8,alignItems:`center`,children:(0,p.jsx)(u.Text,{children:e.view})})},{key:`link`,name:`Link`,width:200,renderCell:({row:e})=>(0,p.jsx)(u.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,p.jsx)(u.Link,{view:e.view,href:n,target:`_blank`,disabled:r,children:t})})}],[t,n,r]);return(0,p.jsx)(l,{tableConfig:{containerStyle:{height:`600px`}},columnConfig:i,rows:m})}},v={args:{text:`Длинное название документа с переносом на несколько строк и многоточием в конце`,width:220,maxLines:2,lineHeight:1.4,disabled:!1},argTypes:{text:{control:`text`},width:{control:{type:`range`,min:80,max:480,step:10}},maxLines:{control:{type:`range`,min:1,max:3,step:1}},lineHeight:{control:{type:`range`,min:1,max:2,step:.1}},disabled:{control:`boolean`}},render:e=>{let{text:t,width:n,maxLines:r,lineHeight:i,disabled:a}=e,o=(0,f.useMemo)(()=>[{key:`view`,name:`View`,width:100,renderCell:({row:e})=>(0,p.jsx)(u.Container,{padding:8,alignItems:`center`,children:(0,p.jsx)(u.Text,{children:e.view})})},{key:`link`,name:`Multiline link`,width:n,renderCell:({row:e})=>(0,p.jsx)(u.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,p.jsx)(u.Link,{view:e.view,href:`https://example.com`,target:`_blank`,disabled:a,wordWrap:!0,maxLines:r,lineHeight:i,overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:!0,style:{flexGrow:1},children:t})})}],[t,n,r,i,a]);return(0,p.jsx)(l,{tableConfig:{rowHeight:112,containerStyle:{height:`600px`}},columnConfig:o,rows:m})}},y=[`Default`,`Multiline`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code,
    previewSource: 'shown'
  }),
  args: {
    text: 'Link text',
    href: 'https://example.com',
    disabled: false
  },
  argTypes: {
    text: {
      control: 'text'
    },
    href: {
      control: 'text'
    },
    disabled: {
      control: 'boolean'
    }
  },
  render: args => {
    const {
      text,
      href,
      disabled
    } = args as {
      text: string;
      href: string;
      disabled: boolean;
    };
    const columnConfig = useMemo<readonly ColumnConfig<ViewRow>[]>(() => [{
      key: 'view',
      name: 'View',
      width: 100,
      renderCell: ({
        row
      }) => <Canvas.Container padding={8} alignItems="center">
              <Canvas.Text>{row.view}</Canvas.Text>
            </Canvas.Container>
    }, {
      key: 'link',
      name: 'Link',
      width: 200,
      renderCell: ({
        row
      }) => <Canvas.Container direction="row" alignItems="center" padding={8}>
              <Canvas.Link view={row.view} href={href} target="_blank" disabled={disabled}>
                {text}
              </Canvas.Link>
            </Canvas.Container>
    }], [text, href, disabled]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '600px'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Длинное название документа с переносом на несколько строк и многоточием в конце',
    width: 220,
    maxLines: 2,
    lineHeight: 1.4,
    disabled: false
  },
  argTypes: {
    text: {
      control: 'text'
    },
    width: {
      control: {
        type: 'range',
        min: 80,
        max: 480,
        step: 10
      }
    },
    maxLines: {
      control: {
        type: 'range',
        min: 1,
        max: 3,
        step: 1
      }
    },
    lineHeight: {
      control: {
        type: 'range',
        min: 1,
        max: 2,
        step: 0.1
      }
    },
    disabled: {
      control: 'boolean'
    }
  },
  render: args => {
    const {
      text,
      width,
      maxLines,
      lineHeight,
      disabled
    } = args as {
      text: string;
      width: number;
      maxLines: number;
      lineHeight: number;
      disabled: boolean;
    };
    const columnConfig = useMemo<readonly ColumnConfig<ViewRow>[]>(() => [{
      key: 'view',
      name: 'View',
      width: 100,
      renderCell: ({
        row
      }) => <Canvas.Container padding={8} alignItems="center">
              <Canvas.Text>{row.view}</Canvas.Text>
            </Canvas.Container>
    }, {
      key: 'link',
      name: 'Multiline link',
      width,
      renderCell: ({
        row
      }) => <Canvas.Container direction="row" alignItems="center" padding={8}>
              <Canvas.Link view={row.view} href="https://example.com" target="_blank" disabled={disabled} wordWrap maxLines={maxLines} lineHeight={lineHeight} overflow="hidden" textOverflow="ellipsis" autoTooltip style={{
          flexGrow: 1
        }}>
                {text}
              </Canvas.Link>
            </Canvas.Container>
    }], [text, width, maxLines, lineHeight, disabled]);
    return <TableCanvas tableConfig={{
      rowHeight: 112,
      containerStyle: {
        height: '600px'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,d as t};