import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Vd as a}from"./@salutejs/plasma-icons-CcDEUkZn.js";import{n as o}from"./icons-IoJWRzAw.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{i as l,n as u,r as d,t as f}from"./TableCanvas-Hs9rqanQ.js";var p=n({CustomColors:()=>S,Default:()=>C,IconOnly:()=>T,NarrowColumns:()=>E,__namedExportsOrder:()=>D,default:()=>y}),m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{c(),u(),l(),o(),m=t(r(),1),h=i(),g=[`default`,`accent`,`positive`,`warning`,`negative`,`dark`,`light`],_=[`xs`,`s`,`m`,`l`],v=g.map(e=>({id:e,view:e})),y={title:`Локальные компоненты/TableCanvas/CanvasElements/CanvasBadge`,tags:[`!autodocs`]},b=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

const columnConfig: ColumnConfig[] = [
  {
    key: 'status',
    name: 'Статус',
    width: 200,
    renderCell: ({ row, theme }) => (
      <Canvas.Container direction="row" alignItems="center" padding={{ left: theme.cellHorizontalPadding, right: theme.cellHorizontalPadding }}>
        <Canvas.Badge
          text={row.status}
          view="default"
          customColor="#FFFFFF"
          customBackgroundColor="#0B7ECB"
        />
      </Canvas.Container>
    ),
  },
];

<TableCanvas
  tableConfig={{
    containerStyle: { height: '300px' },
    rowSize: { showInControl: true },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>
`,x=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

const columnConfig: ColumnConfig[] = [
  {
    key: 'status',
    name: 'Статус',
    width: 120,
    renderCell: ({ row }) => (
      <Canvas.Container direction="row" alignItems="center" padding={8}>
        <Canvas.Badge text={row.status} view="accent" size="s" />
      </Canvas.Container>
    ),
  },
];

<TableCanvas
  tableConfig={{ containerStyle: { height: '400px' } }}
  columnConfig={columnConfig}
  rows={rows}
/>
`,S={name:`Custom Colors`,...s({code:b,previewSource:`shown`}),render:()=>{let e=[{id:`1`,label:`Info`,bg:`#0B7ECB`,text:`#FFFFFF`},{id:`2`,label:`Custom green`,bg:`#108E26`,text:`#FFFFFF`},{id:`3`,label:`Transparent custom`,bg:`rgba(11, 126, 203, 0.12)`,text:`#0B7ECB`},{id:`4`,label:`Orange`,bg:`#FA5F05`,text:`#FFFFFF`},{id:`5`,label:`Default view`,bg:``,text:``}],t=(0,m.useMemo)(()=>[{key:`id`,name:`ID`,width:60},{key:`solid`,name:`Solid`,width:200,renderCell:({row:e,theme:t})=>(0,h.jsx)(f.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,h.jsx)(f.Badge,{text:e.label,view:`default`,customColor:e.text||void 0,customBackgroundColor:e.bg||void 0})})},{key:`pilled`,name:`Pilled`,width:200,renderCell:({row:e,theme:t})=>(0,h.jsx)(f.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,h.jsx)(f.Badge,{text:e.label,view:`default`,pilled:!0,customColor:e.text||void 0,customBackgroundColor:e.bg||void 0})})},{key:`transparent`,name:`Transparent`,width:200,renderCell:({row:e,theme:t})=>(0,h.jsx)(f.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,h.jsx)(f.Badge,{text:e.label,view:`default`,transparent:!0,customColor:e.text||void 0,customBackgroundColor:e.bg||void 0})})}],[]);return(0,h.jsx)(d,{tableConfig:{containerStyle:{height:`300px`},rowSize:{showInControl:!0}},columnConfig:t,rows:e})}},C={...s({code:x,previewSource:`shown`}),args:{text:`Badge`,transparent:!1,clear:!1,pilled:!1},argTypes:{text:{control:`text`},transparent:{control:`boolean`},clear:{control:`boolean`},pilled:{control:`boolean`}},render:e=>{let{text:t,transparent:n,clear:r,pilled:i}=e,a=(0,m.useMemo)(()=>_.map(e=>({key:e,name:e,width:120,renderCell:({row:a})=>(0,h.jsx)(f.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,h.jsx)(f.Badge,{text:t,view:a.view,size:e,transparent:n,clear:r,pilled:i})})})),[t,n,r,i]);return(0,h.jsx)(d,{tableConfig:{containerStyle:{height:`400px`}},columnConfig:a,rows:v})}},w=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconSearch } from '@daisforge/ui/icons';

const icon = Canvas.icon(<IconSearch />);

const columnConfig: ColumnConfig[] = [
  {
    key: 'badge',
    name: 'Бейдж',
    width: 120,
    renderCell: ({ row }) => (
      <Canvas.Container direction="row" alignItems="center" padding={8}>
        <Canvas.Badge text="" leftIcon={icon} view={row.view} size="s" />
      </Canvas.Container>
    ),
  },
];

<TableCanvas
  tableConfig={{ containerStyle: { height: '400px' } }}
  columnConfig={columnConfig}
  rows={rows}
/>
`,T={name:`Only Icon`,...s({code:w,previewSource:`shown`}),render:()=>{let e=(0,m.useMemo)(()=>f.icon((0,h.jsx)(a,{})),[]),t=(0,m.useMemo)(()=>_.map(t=>({key:t,name:t,width:120,renderCell:({row:n})=>(0,h.jsx)(f.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,h.jsx)(f.Badge,{text:``,leftIcon:e,view:n.view,size:t})})})),[e]);return(0,h.jsx)(d,{tableConfig:{containerStyle:{height:`400px`}},columnConfig:t,rows:v})}},E={name:`Длинный текст в узких колонках`,render:()=>{let e=(0,m.useMemo)(()=>f.icon((0,h.jsx)(a,{})),[]),t=(0,m.useMemo)(()=>_.map(t=>({key:t,name:t,width:160,minWidth:40,renderCell:({row:n})=>(0,h.jsx)(f.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,h.jsx)(f.Badge,{text:`Очень длинный статус согласования`,view:n.view,size:t,leftIcon:n.view===`positive`?e:void 0,rightIcon:n.view===`warning`?e:void 0,transparent:n.view===`negative`,clear:n.view===`dark`,pilled:n.view===`light`})})})),[e]);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`p`,{children:`Сужайте и расширяйте колонки за границу заголовка: текст должен заканчиваться многоточием внутри бейджа.`}),(0,h.jsx)(d,{tableConfig:{containerStyle:{height:`400px`},resizableColumn:!0},columnConfig:t,rows:v})]})}},D=[`CustomColors`,`Default`,`IconOnly`,`NarrowColumns`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Custom Colors',
  ...storySourceDoc({
    code: customColorsCode,
    previewSource: 'shown'
  }),
  render: () => {
    type CustomRow = {
      id: string;
      label: string;
      bg: string;
      text: string;
    };
    const customRows: CustomRow[] = [{
      id: '1',
      label: 'Info',
      bg: '#0B7ECB',
      text: '#FFFFFF'
    }, {
      id: '2',
      label: 'Custom green',
      bg: '#108E26',
      text: '#FFFFFF'
    }, {
      id: '3',
      label: 'Transparent custom',
      bg: 'rgba(11, 126, 203, 0.12)',
      text: '#0B7ECB'
    }, {
      id: '4',
      label: 'Orange',
      bg: '#FA5F05',
      text: '#FFFFFF'
    }, {
      id: '5',
      label: 'Default view',
      bg: '',
      text: ''
    }];
    const columnConfig = useMemo<readonly ColumnConfig<CustomRow>[]>(() => [{
      key: 'id',
      name: 'ID',
      width: 60
    }, {
      key: 'solid',
      name: 'Solid',
      width: 200,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container direction="row" alignItems="center" padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }}>
              <Canvas.Badge text={row.label} view="default" customColor={row.text || undefined} customBackgroundColor={row.bg || undefined} />
            </Canvas.Container>
    }, {
      key: 'pilled',
      name: 'Pilled',
      width: 200,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container direction="row" alignItems="center" padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }}>
              <Canvas.Badge text={row.label} view="default" pilled customColor={row.text || undefined} customBackgroundColor={row.bg || undefined} />
            </Canvas.Container>
    }, {
      key: 'transparent',
      name: 'Transparent',
      width: 200,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container direction="row" alignItems="center" padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }}>
              <Canvas.Badge text={row.label} view="default" transparent customColor={row.text || undefined} customBackgroundColor={row.bg || undefined} />
            </Canvas.Container>
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '300px'
      },
      rowSize: {
        showInControl: true
      }
    }} columnConfig={columnConfig} rows={customRows} />;
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: defaultCode,
    previewSource: 'shown'
  }),
  args: {
    text: 'Badge',
    transparent: false,
    clear: false,
    pilled: false
  },
  argTypes: {
    text: {
      control: 'text'
    },
    transparent: {
      control: 'boolean'
    },
    clear: {
      control: 'boolean'
    },
    pilled: {
      control: 'boolean'
    }
  },
  render: args => {
    const {
      text,
      transparent,
      clear,
      pilled
    } = args as {
      text: string;
      transparent: boolean;
      clear: boolean;
      pilled: boolean;
    };
    const columnConfig = useMemo<readonly ColumnConfig<ViewRow>[]>(() => SIZES.map(size => ({
      key: size,
      name: size,
      width: 120,
      renderCell: ({
        row
      }) => <Canvas.Container direction="row" alignItems="center" padding={8}>
              <Canvas.Badge text={text} view={row.view} size={size} transparent={transparent} clear={clear} pilled={pilled} />
            </Canvas.Container>
    })), [text, transparent, clear, pilled]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '400px'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...C.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Only Icon',
  ...storySourceDoc({
    code: iconOnlyCode,
    previewSource: 'shown'
  }),
  render: () => {
    const icon = useMemo(() => Canvas.icon(<IconSearch />), []);
    const columnConfig = useMemo<readonly ColumnConfig<ViewRow>[]>(() => SIZES.map(size => ({
      key: size,
      name: size,
      width: 120,
      renderCell: ({
        row
      }) => <Canvas.Container direction="row" alignItems="center" padding={8}>
              <Canvas.Badge text="" leftIcon={icon} view={row.view} size={size} />
            </Canvas.Container>
    })), [icon]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '400px'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Длинный текст в узких колонках',
  render: () => {
    const icon = useMemo(() => Canvas.icon(<IconSearch />), []);
    const columnConfig = useMemo<readonly ColumnConfig<ViewRow>[]>(() => SIZES.map(size => ({
      key: size,
      name: size,
      width: 160,
      minWidth: 40,
      renderCell: ({
        row
      }) => <Canvas.Container direction="row" alignItems="center" padding={8}>
              <Canvas.Badge text="Очень длинный статус согласования" view={row.view} size={size} leftIcon={row.view === 'positive' ? icon : undefined} rightIcon={row.view === 'warning' ? icon : undefined} transparent={row.view === 'negative'} clear={row.view === 'dark'} pilled={row.view === 'light'} />
            </Canvas.Container>
    })), [icon]);
    return <>
        <p>
          Сужайте и расширяйте колонки за границу заголовка: текст должен
          заканчиваться многоточием внутри бейджа.
        </p>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '400px'
        },
        resizableColumn: true
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...E.parameters?.docs?.source}}}})))()}export{O as n,p as t};