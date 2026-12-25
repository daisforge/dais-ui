import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{i as s,r as c}from"./TableCanvas-I028nAWf.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-DnBnOxAW.js";var p=n({SelectingRow:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=e((()=>{a(),d(),u(),s(),m=t(r(),1),h=i(),g={title:`Organisms/TableCanvas/SelectingRow/WithSubRows`,tags:[`!autodocs`],parameters:{docs:{page:f}}},_=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,v={...l({preCode:_,previewSource:`shown`}),name:`Многоуровневая таблица`,render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID`,subRow:{keyOfColumnInSubRow:`id`,isColumnWithArrow:!0},resizable:!0},{key:`issueType`,name:`issue`,subRow:{keyOfColumnInSubRow:`issueType`}},{key:`developer`,name:`Developer`}],[]),n=(0,m.useState)(()=>new Set);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:`700px`},resizableColumn:!0,subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},selecting:{state:n,rowKeyGetter:e=>e.id+e.issueType,showDefault:!0,selectingRules:{levels:`all`},rowCheckboxDisabled:e=>e.id===1,rowShowCheckbox:e=>e.id!==2}},columnConfig:t,rows:e})}},y=[`SelectingRow`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Многоуровневая таблица',
  render: () => {
    const [rows] = useState(createRows);
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      subRow: {
        keyOfColumnInSubRow: 'id',
        isColumnWithArrow: true
      },
      resizable: true
    }, {
      key: 'issueType',
      name: 'issue',
      subRow: {
        keyOfColumnInSubRow: 'issueType'
      }
    }, {
      key: 'developer',
      name: 'Developer'
    }], []);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const rowShowCheckbox = (r: Row) => r.id !== 2;
    const rowCheckboxDisabled = (r: Row) => r.id === 1;
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '700px'
      },
      resizableColumn: true,
      subRows: {
        getSubRows: row => row?.subRows,
        rowKeyGetter: row => row.id
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: r => r.id + r.issueType,
        showDefault: true,
        selectingRules: {
          levels: 'all'
        },
        rowCheckboxDisabled,
        rowShowCheckbox
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,p as t};