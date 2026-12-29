import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{n as l,t as u}from"./DocStoryTemplate-Bmxgs1-k.js";import{i as d,r as f}from"./TableCanvas-PKWcLR0S.js";var p=n({AutoSizeColumnScope:()=>v,ManualResizeBypassesMaxAutoWidth:()=>S,MaxAutoWidthBasic:()=>y,MaxAutoWidthGlobal:()=>x,MaxAutoWidthVsMaxWidth:()=>b,MinMaxWidth:()=>_,__namedExportsOrder:()=>C,default:()=>g}),m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{a(),l(),c(),d(),m=t(r(),1),h=i(),g={title:`Organisms/TableCanvas/Column Resize`,tags:[`!autodocs`],parameters:{docs:{page:u}}},_={name:`minWidth / maxWidth`,...s({previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID`,width:80},{key:`task`,name:`Title (min 150, max 400)`,width:250,minWidth:150,maxWidth:400},{key:`priority`,name:`Priority (min 120, max 300)`,width:200,minWidth:120,maxWidth:300},{key:`loremIpsum`,name:`Issue Type (max 200)`,width:150,maxWidth:200},{key:`complete`,name:`% Complete`,width:150}],[]);return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:`60vh`}},columnConfig:t,rows:e})}},v={name:`Автоподбор по видимым или всем строкам`,args:{autoSizeColumnScope:`visible`,autoSizeColumnSelection:!1},argTypes:{autoSizeColumnScope:{description:`Какие строки учитывать при автоподборе ширины`,control:{type:`radio`},options:[`visible`,`all`]},autoSizeColumnSelection:{description:`Подбирать ширину всех выбранных изменяемых столбцов`,control:{type:`boolean`}}},...s({previewSource:`shown`,type:`code`}),render:({autoSizeColumnScope:e,autoSizeColumnSelection:t})=>{let n=(0,m.useMemo)(()=>Array.from({length:12},(e,t)=>({id:t+1,task:t===11?`Длинная строка за пределами видимой области таблицы`:`Короткая строка ${t+1}`,marker:t===11?`Длинное значение в последней строке справа`:`Справа ${t+1}`})),[]),r=(0,m.useMemo)(()=>[{key:`id`,name:`ID`,width:90},{key:`task`,name:`Текст (двойной клик по границе)`,width:190,minWidth:100,maxWidth:900},{key:`marker`,name:`Соседняя колонка`,width:100}],[]);return(0,h.jsx)(f,{tableConfig:{autoSizeColumnScope:e,autoSizeColumnSelection:t,containerStyle:{height:200},maxColumnWidth:900,resizableColumn:!0},columnConfig:r,rows:n})}},y={name:`maxAutoWidth — базовый`,...s({previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID (maxAutoWidth: 120)`,maxAutoWidth:120},{key:`task`,name:`Task (maxAutoWidth: 400)`,maxAutoWidth:400},{key:`priority`,name:`Priority (без ограничений)`},{key:`loremIpsum`,name:`Issue Type (maxAutoWidth: 200)`,maxAutoWidth:200},{key:`complete`,name:`% Complete (фикс 130px)`,width:130}],[]);return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:`60vh`},resizableColumn:!0},columnConfig:t,rows:e})}},b={name:`maxAutoWidth + maxWidth (комбинация)`,...s({previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID (maxAutoWidth: 150, maxWidth: 200)`,maxAutoWidth:150,maxWidth:200},{key:`task`,name:`Task (maxAutoWidth: 400)`,maxAutoWidth:400},{key:`priority`,name:`Priority (maxAutoWidth: 180, maxWidth: 180)`,maxAutoWidth:180,maxWidth:180},{key:`loremIpsum`,name:`Issue (без ограничений)`},{key:`complete`,name:`% Complete (фикс 130px)`,width:130}],[]);return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:`60vh`},resizableColumn:!0},columnConfig:t,rows:e})}},x={name:`maxColumnAutoWidth (глобальный)`,...s({previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Task`},{key:`priority`,name:`Priority (maxAutoWidth: 250 — перебивает глобальный)`,maxAutoWidth:250},{key:`loremIpsum`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:`60vh`},resizableColumn:!0,maxColumnAutoWidth:300},columnConfig:t,rows:e})}},S={name:`maxAutoWidth не ограничивает ручной ресайз`,...s({previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID (maxAutoWidth: 100)`,maxAutoWidth:100},{key:`task`,name:`Task (maxAutoWidth: 250, maxWidth: 500)`,maxAutoWidth:250,maxWidth:500},{key:`priority`,name:`Priority (maxAutoWidth: 200)`,maxAutoWidth:200},{key:`loremIpsum`,name:`Issue Type`},{key:`complete`,name:`% Complete (фикс 150px)`,width:150}],[]);return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:`60vh`},resizableColumn:!0},columnConfig:t,rows:e})}},C=[`MinMaxWidth`,`AutoSizeColumnScope`,`MaxAutoWidthBasic`,`MaxAutoWidthVsMaxWidth`,`MaxAutoWidthGlobal`,`ManualResizeBypassesMaxAutoWidth`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'minWidth / maxWidth',
  ...storySourceDoc({
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      width: 80
    }, {
      key: 'task',
      name: 'Title (min 150, max 400)',
      width: 250,
      minWidth: 150,
      maxWidth: 400
    }, {
      key: 'priority',
      name: 'Priority (min 120, max 300)',
      width: 200,
      minWidth: 120,
      maxWidth: 300
    }, {
      key: 'loremIpsum',
      name: 'Issue Type (max 200)',
      width: 150,
      maxWidth: 200
    }, {
      key: 'complete',
      name: '% Complete',
      width: 150
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Автоподбор по видимым или всем строкам',
  args: {
    autoSizeColumnScope: 'visible',
    autoSizeColumnSelection: false
  },
  argTypes: {
    autoSizeColumnScope: {
      description: 'Какие строки учитывать при автоподборе ширины',
      control: {
        type: 'radio'
      },
      options: ['visible', 'all']
    },
    autoSizeColumnSelection: {
      description: 'Подбирать ширину всех выбранных изменяемых столбцов',
      control: {
        type: 'boolean'
      }
    }
  },
  ...storySourceDoc({
    previewSource: 'shown',
    type: 'code'
  }),
  render: ({
    autoSizeColumnScope,
    autoSizeColumnSelection
  }) => {
    const rows = useMemo(() => Array.from({
      length: 12
    }, (_, index) => ({
      id: index + 1,
      task: index === 11 ? 'Длинная строка за пределами видимой области таблицы' : \`Короткая строка \${index + 1}\`,
      marker: index === 11 ? 'Длинное значение в последней строке справа' : \`Справа \${index + 1}\`
    })), []);
    const columnConfig = useMemo<readonly ColumnConfig<AutoSizeRow>[]>(() => [{
      key: 'id',
      name: 'ID',
      width: 90
    }, {
      key: 'task',
      name: 'Текст (двойной клик по границе)',
      width: 190,
      minWidth: 100,
      maxWidth: 900
    }, {
      key: 'marker',
      name: 'Соседняя колонка',
      width: 100
    }], []);
    return <TableCanvas tableConfig={{
      autoSizeColumnScope,
      autoSizeColumnSelection,
      containerStyle: {
        height: 200
      },
      maxColumnWidth: 900,
      resizableColumn: true
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'maxAutoWidth — базовый',
  ...storySourceDoc({
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID (maxAutoWidth: 120)',
      maxAutoWidth: 120
    }, {
      key: 'task',
      name: 'Task (maxAutoWidth: 400)',
      maxAutoWidth: 400
    }, {
      key: 'priority',
      name: 'Priority (без ограничений)'
    }, {
      key: 'loremIpsum',
      name: 'Issue Type (maxAutoWidth: 200)',
      maxAutoWidth: 200
    }, {
      key: 'complete',
      name: '% Complete (фикс 130px)',
      width: 130
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      resizableColumn: true
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'maxAutoWidth + maxWidth (комбинация)',
  ...storySourceDoc({
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID (maxAutoWidth: 150, maxWidth: 200)',
      maxAutoWidth: 150,
      maxWidth: 200
    }, {
      key: 'task',
      name: 'Task (maxAutoWidth: 400)',
      maxAutoWidth: 400
    }, {
      key: 'priority',
      name: 'Priority (maxAutoWidth: 180, maxWidth: 180)',
      maxAutoWidth: 180,
      maxWidth: 180
    }, {
      key: 'loremIpsum',
      name: 'Issue (без ограничений)'
    }, {
      key: 'complete',
      name: '% Complete (фикс 130px)',
      width: 130
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      resizableColumn: true
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'maxColumnAutoWidth (глобальный)',
  ...storySourceDoc({
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Task'
    }, {
      key: 'priority',
      name: 'Priority (maxAutoWidth: 250 — перебивает глобальный)',
      maxAutoWidth: 250
    }, {
      key: 'loremIpsum',
      name: 'Issue Type'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      resizableColumn: true,
      maxColumnAutoWidth: 300
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'maxAutoWidth не ограничивает ручной ресайз',
  ...storySourceDoc({
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID (maxAutoWidth: 100)',
      maxAutoWidth: 100
    }, {
      key: 'task',
      name: 'Task (maxAutoWidth: 250, maxWidth: 500)',
      maxAutoWidth: 250,
      maxWidth: 500
    }, {
      key: 'priority',
      name: 'Priority (maxAutoWidth: 200)',
      maxAutoWidth: 200
    }, {
      key: 'loremIpsum',
      name: 'Issue Type'
    }, {
      key: 'complete',
      name: '% Complete (фикс 150px)',
      width: 150
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      resizableColumn: true
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...S.parameters?.docs?.source}}}})))()}export{w as n,p as t};