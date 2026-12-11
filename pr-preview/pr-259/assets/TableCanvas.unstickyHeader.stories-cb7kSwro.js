import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,l as o,o as s}from"./tableData-DMob1pHF.js";import{n as c,t as l}from"./storySourceDoc-CZAtbknf.js";import{n as u,t as d}from"./DocStoryTemplate-BSEAzqSf.js";import{i as f,r as p}from"./TableCanvas-CIvwYjdC.js";var m=n({SimpleUnstickyHeader:()=>y,StickyVsUnstickyComparison:()=>S,WithColumnGroups:()=>b,WithMultiLevelGroups:()=>x,__namedExportsOrder:()=>C,default:()=>_}),h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{a(),u(),l(),f(),h=t(r(),1),g=i(),_={title:`Локальные компоненты/TableCanvas/UnstickyHeader`,tags:[`!autodocs`],parameters:{docs:{page:d}}},v=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,y={...c({preCode:v,previewSource:`shown`}),name:`Simple (без группировки)`,render:()=>{let[e]=(0,h.useState)(s),t=(0,h.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,g.jsx)(p,{tableConfig:{unstickyHeader:!0,containerStyle:{height:`70vh`}},columnConfig:t,rows:e})}},b={...c({preCode:v,previewSource:`shown`}),name:`С группировкой колонок`,render:()=>{let[e]=(0,h.useState)(s),t=(0,h.useMemo)(()=>[{key:`group-main`,name:`Основные`,children:[{key:`id`,name:`ID`},{key:`task`,name:`Title`}]},{key:`group-details`,name:`Детали`,children:[{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}]}],[]);return(0,g.jsx)(p,{tableConfig:{unstickyHeader:!0,containerStyle:{height:`70vh`}},columnConfig:t,rows:e})}},x={...c({preCode:v,previewSource:`shown`}),name:`Многоуровневая группировка`,args:{headerTreeLvl:`lvl3`},argTypes:{headerTreeLvl:{description:`Уровни вложенности шапки таблицы`,control:{type:`radio`},options:Object.keys(o)}},render:({headerTreeLvl:e})=>{let[t]=(0,h.useState)(s),n=(0,h.useMemo)(()=>[...o[e]??[]],[e]);return(0,g.jsx)(p,{tableConfig:{unstickyHeader:!0,containerStyle:{height:`70vh`}},columnConfig:n,rows:t},e)}},S={...c({preCode:v,previewSource:`shown`}),name:`Сравнение sticky vs unsticky`,render:()=>{let[e]=(0,h.useState)(s),t=(0,h.useMemo)(()=>[{key:`group-main`,name:`Основные`,children:[{key:`id`,name:`ID`},{key:`task`,name:`Title`}]},{key:`group-details`,name:`Детали`,children:[{key:`priority`,name:`Priority`},{key:`complete`,name:`% Complete`}]}],[]);return(0,g.jsxs)(`div`,{style:{display:`flex`,gap:24},children:[(0,g.jsxs)(`div`,{style:{flex:1},children:[(0,g.jsx)(`h3`,{style:{marginBottom:8},children:`Sticky (по умолчанию)`}),(0,g.jsx)(p,{tableConfig:{containerStyle:{height:`60vh`}},columnConfig:t,rows:e})]}),(0,g.jsxs)(`div`,{style:{flex:1},children:[(0,g.jsx)(`h3`,{style:{marginBottom:8},children:`Unsticky`}),(0,g.jsx)(p,{tableConfig:{unstickyHeader:!0,containerStyle:{height:`60vh`}},columnConfig:t,rows:e})]})]})}},C=[`SimpleUnstickyHeader`,`WithColumnGroups`,`WithMultiLevelGroups`,`StickyVsUnstickyComparison`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Simple (без группировки)',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <TableCanvas tableConfig={{
      unstickyHeader: true,
      containerStyle: {
        height: '70vh'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'С группировкой колонок',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnOrColumnGroupConfig<Row>[]>(() => [{
      key: 'group-main',
      name: 'Основные',
      children: [{
        key: 'id',
        name: 'ID'
      }, {
        key: 'task',
        name: 'Title'
      }]
    }, {
      key: 'group-details',
      name: 'Детали',
      children: [{
        key: 'priority',
        name: 'Priority'
      }, {
        key: 'issueType',
        name: 'Issue Type'
      }, {
        key: 'complete',
        name: '% Complete'
      }]
    }], []);
    return <TableCanvas tableConfig={{
      unstickyHeader: true,
      containerStyle: {
        height: '70vh'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Многоуровневая группировка',
  args: {
    headerTreeLvl: 'lvl3'
  },
  argTypes: {
    headerTreeLvl: {
      description: 'Уровни вложенности шапки таблицы',
      control: {
        type: 'radio'
      },
      options: Object.keys(dataObj)
    }
  },
  render: ({
    headerTreeLvl
  }) => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnOrColumnGroupConfig<Row>[]>(() => [...(dataObj[headerTreeLvl] ?? [])], [headerTreeLvl]);
    return <TableCanvas key={headerTreeLvl} tableConfig={{
      unstickyHeader: true,
      containerStyle: {
        height: '70vh'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Сравнение sticky vs unsticky',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnOrColumnGroupConfig<Row>[]>(() => [{
      key: 'group-main',
      name: 'Основные',
      children: [{
        key: 'id',
        name: 'ID'
      }, {
        key: 'task',
        name: 'Title'
      }]
    }, {
      key: 'group-details',
      name: 'Детали',
      children: [{
        key: 'priority',
        name: 'Priority'
      }, {
        key: 'complete',
        name: '% Complete'
      }]
    }], []);
    return <div style={{
      display: 'flex',
      gap: 24
    }}>
        <div style={{
        flex: 1
      }}>
          <h3 style={{
          marginBottom: 8
        }}>Sticky (по умолчанию)</h3>
          <TableCanvas tableConfig={{
          containerStyle: {
            height: '60vh'
          }
        }} columnConfig={columnConfig} rows={rows} />
        </div>
        <div style={{
        flex: 1
      }}>
          <h3 style={{
          marginBottom: 8
        }}>Unsticky</h3>
          <TableCanvas tableConfig={{
          unstickyHeader: true,
          containerStyle: {
            height: '60vh'
          }
        }} columnConfig={columnConfig} rows={rows} />
        </div>
      </div>;
  }
}`,...S.parameters?.docs?.source}}}})))()}export{w as n,m as t};