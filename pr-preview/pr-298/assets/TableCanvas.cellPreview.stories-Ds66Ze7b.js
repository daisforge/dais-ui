import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{Jr as s,Yr as c,ii as l,ui as u}from"./@salutejs/sdds-finai-BoTrrmK8.js";import{n as d,t as f}from"./storySourceDoc-CZAtbknf.js";import{n as p,t as m}from"./DocStoryTemplate-r8_qCZeF.js";import{i as h,n as g,r as _,t as v}from"./TableCanvas-_ivZxqtv.js";var y=n({CellEditorAsPreview:()=>w,DisablePreview:()=>T,RenderCellPreview:()=>C,__namedExportsOrder:()=>E,default:()=>S}),b,x,S,C,w,T,E;function D(){return(D=e((()=>{a(),p(),f(),g(),h(),u(),b=t(r(),1),x=i(),S={title:`Organisms/TableCanvas/Cell Preview`,parameters:{docs:{page:m}},tags:[`!autodocs`]},C={name:`renderCellPreview`,...d({previewSource:`shown`}),render:()=>{let[e]=(0,b.useState)(()=>o(0,15)),t=(0,b.useMemo)(()=>[{key:`id`,name:`ID`,width:80},{key:`priority`,name:`Приоритет`,width:200,renderCell:({row:e,theme:t})=>(0,x.jsx)(v.Container,{padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},alignItems:`center`,children:(0,x.jsx)(v.Badge,{text:e.priority})}),renderCellPreview:({row:e,cellWidth:t,theme:n})=>(0,x.jsxs)(`div`,{style:{padding:n.cellHorizontalPadding,minWidth:Math.max(t,250),display:`flex`,flexDirection:`column`,gap:8},children:[(0,x.jsx)(l,{children:`Приоритет`}),(0,x.jsx)(s,{children:e.priority}),(0,x.jsxs)(c,{style:{opacity:.6},children:[`Задача: `,e.task]})]})},{key:`developer`,name:`Разработчик`,width:200,renderCell:({row:e,theme:t})=>(0,x.jsx)(v.Container,{padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},alignItems:`center`,children:(0,x.jsx)(v.Text,{children:e.developer})}),renderCellPreview:({row:e,cellWidth:t,theme:n})=>(0,x.jsxs)(`div`,{style:{padding:n.cellHorizontalPadding,minWidth:Math.max(t,200),display:`flex`,flexDirection:`column`,gap:4},children:[(0,x.jsx)(l,{children:`Разработчик`}),(0,x.jsx)(s,{children:e.developer}),(0,x.jsxs)(c,{style:{marginTop:4,opacity:.6},children:[`Задача: `,e.task]})]})},{key:`task`,name:`Задача (без preview)`,width:220},{key:`complete`,name:`Прогресс`,contentFormat:`number`,width:120}],[]);return(0,x.jsx)(_,{tableConfig:{containerStyle:{height:`500px`}},columnConfig:t,rows:e})}},w={name:`cellEditorAsPreview`,...d({previewSource:`shown`}),render:()=>{let[e,t]=(0,b.useState)(()=>o(0,15)),n=(0,b.useMemo)(()=>[{key:`id`,name:`ID`,width:80},{key:`priority`,name:`Приоритет (cellEditorAsPreview)`,width:250,renderCell:({row:e,theme:t})=>(0,x.jsx)(v.Container,{padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},alignItems:`center`,children:(0,x.jsx)(v.Badge,{text:e.priority})}),editingCell:{editable:!1,component:`inputString`},renderCellPreview:`cellEditorAsPreview`},{key:`task`,name:`Задача`,width:220},{key:`complete`,name:`Прогресс`,contentFormat:`number`,width:120}],[]);return(0,x.jsx)(_,{tableConfig:{editing:{emptyCellPlaceholder:!0,onRowsChange:t,rowKeyGetter:e=>e.id,defaultEnabled:!0},containerStyle:{height:`500px`}},columnConfig:n,rows:e})}},T={name:`renderCellPreview: 'none'`,...d({previewSource:`shown`}),render:()=>{let[e]=(0,b.useState)(()=>o(0,15)),t=(0,b.useMemo)(()=>[{key:`id`,name:`ID`,width:80},{key:`task`,name:`Задача (preview: 'none')`,width:250,renderCellPreview:`none`},{key:`developer`,name:`Разработчик (стандартный preview)`,width:250},{key:`complete`,name:`Прогресс`,contentFormat:`number`,width:120}],[]);return(0,x.jsx)(_,{tableConfig:{containerStyle:{height:`500px`}},columnConfig:t,rows:e})}},E=[`RenderCellPreview`,`CellEditorAsPreview`,`DisablePreview`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'renderCellPreview',
  ...storySourceDoc({
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState<Row[]>(() => createRows(0, 15));
    const columnConfig = useMemo((): ColumnConfig<Row>[] => [{
      key: 'id',
      name: 'ID',
      width: 80
    }, {
      key: 'priority',
      name: 'Приоритет',
      width: 200,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }} alignItems="center">
              <Canvas.Badge text={row.priority} />
            </Canvas.Container>,
      renderCellPreview: ({
        row,
        cellWidth,
        theme
      }) => <div style={{
        padding: theme.cellHorizontalPadding,
        minWidth: Math.max(cellWidth, 250),
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }}>
              <H5>Приоритет</H5>
              <BodyS>{row.priority}</BodyS>
              <BodyXS style={{
          opacity: 0.6
        }}>Задача: {row.task}</BodyXS>
            </div>
    }, {
      key: 'developer',
      name: 'Разработчик',
      width: 200,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }} alignItems="center">
              <Canvas.Text>{row.developer}</Canvas.Text>
            </Canvas.Container>,
      renderCellPreview: ({
        row,
        cellWidth,
        theme
      }) => <div style={{
        padding: theme.cellHorizontalPadding,
        minWidth: Math.max(cellWidth, 200),
        display: 'flex',
        flexDirection: 'column',
        gap: 4
      }}>
              <H5>Разработчик</H5>
              <BodyS>{row.developer}</BodyS>
              <BodyXS style={{
          marginTop: 4,
          opacity: 0.6
        }}>
                Задача: {row.task}
              </BodyXS>
            </div>
    }, {
      key: 'task',
      name: 'Задача (без preview)',
      width: 220
    }, {
      key: 'complete',
      name: 'Прогресс',
      contentFormat: 'number',
      width: 120
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '500px'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'cellEditorAsPreview',
  ...storySourceDoc({
    previewSource: 'shown'
  }),
  render: () => {
    const [rows, setRows] = useState<Row[]>(() => createRows(0, 15));
    const columnConfig = useMemo((): ColumnConfig<Row>[] => [{
      key: 'id',
      name: 'ID',
      width: 80
    }, {
      key: 'priority',
      name: 'Приоритет (cellEditorAsPreview)',
      width: 250,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }} alignItems="center">
              <Canvas.Badge text={row.priority} />
            </Canvas.Container>,
      editingCell: {
        editable: false,
        component: 'inputString'
      },
      renderCellPreview: 'cellEditorAsPreview'
    }, {
      key: 'task',
      name: 'Задача',
      width: 220
    }, {
      key: 'complete',
      name: 'Прогресс',
      contentFormat: 'number',
      width: 120
    }], []);
    return <TableCanvas tableConfig={{
      editing: {
        emptyCellPlaceholder: true,
        onRowsChange: setRows,
        rowKeyGetter: row => row.id,
        defaultEnabled: true
      },
      containerStyle: {
        height: '500px'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "renderCellPreview: 'none'",
  ...storySourceDoc({
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState<Row[]>(() => createRows(0, 15));
    const columnConfig = useMemo((): ColumnConfig<Row>[] => [{
      key: 'id',
      name: 'ID',
      width: 80
    }, {
      key: 'task',
      name: "Задача (preview: 'none')",
      width: 250,
      renderCellPreview: 'none'
    }, {
      key: 'developer',
      name: 'Разработчик (стандартный preview)',
      width: 250
    }, {
      key: 'complete',
      name: 'Прогресс',
      contentFormat: 'number',
      width: 120
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '500px'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...T.parameters?.docs?.source}}}})))()}export{D as n,y as t};