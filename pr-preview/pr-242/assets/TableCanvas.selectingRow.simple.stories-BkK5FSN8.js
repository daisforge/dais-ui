import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{n as l,t as u}from"./DocStoryTemplate-DtBX4fe7.js";import{i as d,r as f}from"./TableCanvas-BFtBXYpl.js";var p=n({SelectingRow:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=e((()=>{a(),l(),c(),d(),m=t(r(),1),h=i(),g={title:`Локальные компоненты/TableCanvas/SelectingRow/Simple`,tags:[`!autodocs`],parameters:{docs:{page:u}}},_=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,v={...s({preCode:_,previewSource:`shown`}),name:`Простой пример`,render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`issueType`,name:`issue`},{key:`developer`,name:`Developer`}],[]),n=(0,m.useState)(()=>new Set);return(0,h.jsx)(`div`,{children:(0,h.jsx)(f,{tableConfig:{containerStyle:{height:`700px`},selecting:{rowCheckboxDisabled:e=>e.id===2,rowShowCheckbox:e=>e.id!==3,state:n,rowKeyGetter:e=>e.id+e.issueType}},columnConfig:t,rows:e})})}},y=[`SelectingRow`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Простой пример',
  render: () => {
    const [rows] = useState(createRows);
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'issueType',
      name: 'issue'
    }, {
      key: 'developer',
      name: 'Developer'
    }], []);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    return <div>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '700px'
        },
        selecting: {
          rowCheckboxDisabled: row => row.id === 2,
          rowShowCheckbox: row => row.id !== 3,
          state: selectingRowStateAndSetter,
          rowKeyGetter: r => r.id + r.issueType
        }
      }} columnConfig={columns} rows={rows} />
      </div>;
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,p as t};