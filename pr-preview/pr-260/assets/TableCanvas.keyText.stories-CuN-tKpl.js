import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{n as l,t as u}from"./DocStoryTemplate-Dj8NMSo9.js";import{i as d,r as f}from"./TableCanvas-BT8zRLNW.js";var p=n({KeyTextTable:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=e((()=>{a(),l(),c(),d(),m=t(r(),1),h=i(),g={title:`Локальные компоненты/TableCanvas/KeyText`,tags:[`!autodocs`],parameters:{docs:{page:u}}},_=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,v={...s({preCode:_,previewSource:`shown`}),name:`Ключ текст`,render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`task`,name:`Title`,keyText:{key:`kek`,name:`Ключ - Title`,renderCell:({row:e})=>String(e.id)}},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:700},keyText:!0},columnConfig:t,rows:e})}},y=[`KeyTextTable`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Ключ текст',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'task',
      name: 'Title',
      keyText: {
        key: 'kek',
        name: 'Ключ - Title',
        renderCell: ({
          row
        }) => String(row.id)
      }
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
      containerStyle: {
        height: 700
      },
      keyText: true
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,p as t};