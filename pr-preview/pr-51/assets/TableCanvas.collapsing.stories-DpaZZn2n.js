import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{_r as s,gr as c}from"./@salutejs/sdds-finai-CsU_hjAo.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-DZIAo6M2.js";import{i as p,r as m}from"./TableCanvas-so1PzLEN.js";var h=n({ExternalStateCollapsing:()=>x,InternalStateCollapsing:()=>b,__namedExportsOrder:()=>S,default:()=>v}),g,_,v,y,b,x,S;function C(){return(C=e((()=>{a(),d(),u(),s(),p(),g=t(r(),1),_=i(),v={title:`Локальные компоненты/TableCanvas/Collapsing`,tags:[`!autodocs`],parameters:{docs:{page:f}}},y=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,b={name:`Collapse тела таблицы (внутреннее состояние)`,...l({preCode:y,previewSource:`shown`}),render:()=>{let[e]=(0,g.useState)(o),t=(0,g.useMemo)(()=>[{key:`id`,name:`ID`,minWidth:200,width:300,maxWidth:500},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,_.jsx)(m,{tableConfig:{containerStyle:{height:`400px`},collapsing:{enableCollapse:!0,defaultCollapsed:!0,expandText:`Развернуть информацию`,collapseText:`Свернуть информацию`}},columnConfig:t,rows:e})}},x={name:`Collapse тела таблицы (внешнее состояние)`,...l({preCode:y,previewSource:`shown`}),render:()=>{let[e]=(0,g.useState)(o),[t,n]=(0,g.useState)(!0),r=(0,g.useMemo)(()=>[{key:`id`,name:`ID`,minWidth:200,width:300,maxWidth:500},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,_.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,_.jsx)(c,{onClick:()=>n(!t),children:t?`Развернуть таблицу`:`Свернуть таблицу`}),(0,_.jsx)(m,{tableConfig:{containerStyle:{height:`300px`},collapsing:{enableCollapse:!0,collapsedState:[t,n],domMetadata:{className:`testClassNameForCollapsing`,dataAttributes:{"data-test-collapsing":`test-collapsing`}},onToggleCollapse:e=>console.debug(`Table collapsed:`,e)}},columnConfig:r,rows:e})]})}},S=[`InternalStateCollapsing`,`ExternalStateCollapsing`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Collapse тела таблицы (внутреннее состояние)',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      minWidth: 200,
      width: 300,
      maxWidth: 500
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '400px'
      },
      collapsing: {
        enableCollapse: true,
        defaultCollapsed: true,
        expandText: 'Развернуть информацию',
        collapseText: 'Свернуть информацию'
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Collapse тела таблицы (внешнее состояние)',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const [externalCollapsed, setExternalCollapsed] = useState(true);
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      minWidth: 200,
      width: 300,
      maxWidth: 500
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }], []);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }}>
        <Button onClick={() => setExternalCollapsed(!externalCollapsed)}>
          {externalCollapsed ? 'Развернуть таблицу' : 'Свернуть таблицу'}
        </Button>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '300px'
        },
        collapsing: {
          enableCollapse: true,
          collapsedState: [externalCollapsed, setExternalCollapsed],
          domMetadata: {
            className: 'testClassNameForCollapsing',
            dataAttributes: {
              'data-test-collapsing': 'test-collapsing'
            }
          },
          onToggleCollapse: collapsed =>
          // eslint-disable-next-line no-console
          console.debug('Table collapsed:', collapsed)
        }
      }} columnConfig={columns} rows={rows} />
      </div>;
  }
}`,...x.parameters?.docs?.source}}}})))()}export{C as n,h as t};