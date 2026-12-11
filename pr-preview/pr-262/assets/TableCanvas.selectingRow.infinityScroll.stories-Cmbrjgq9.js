import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{n as l,t as u}from"./DocStoryTemplate-Bj1_QENN.js";import{i as d,n as f,r as p,t as m}from"./TableCanvas-Dresk5aN.js";var h=n({SelectingWithInfinityScroll:()=>x,__namedExportsOrder:()=>S,default:()=>y});function g(e){let{indexForStart:t=0,countOfNewRows:n=30,timeout:r=1e3}=e??{};return new Promise(e=>{let i=o(t,n);setTimeout(()=>e(i),r)})}var _,v,y,b,x,S;function C(){return(C=e((()=>{a(),l(),c(),f(),d(),_=t(r(),1),v=i(),y={title:`Локальные компоненты/TableCanvas/SelectingRow/WithSubRowsAndInfinityScroll`,tags:[`!autodocs`],parameters:{docs:{page:u}}},b=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,x={...s({preCode:b,previewSource:`shown`}),name:`SubRows + InfinityScroll + Selecting`,render:()=>{let[e,t]=(0,_.useState)(()=>o(0,30)),[n,r]=(0,_.useState)(!1),i=e.length<200,a=(0,_.useCallback)(async e=>{if(n)return;r(!0);let i=await g({indexForStart:e.length,countOfNewRows:30,timeout:1500});t(e=>[...e,...i]),r(!1)},[n]),s=(0,_.useMemo)(()=>[{key:`id`,name:`ID`,subRow:{keyOfColumnInSubRow:`id`,isColumnWithArrow:!0},resizable:!0},{key:`task`,name:`Task`,subRow:{keyOfColumnInSubRow:`task`},renderCell:({row:e})=>(0,v.jsx)(m.Text,{children:e.task})},{key:`priority`,name:`Priority`,renderCell:({row:e})=>(0,v.jsx)(m.Text,{children:e.priority??`—`})},{key:`issueType`,name:`Issue Type`,renderCell:({row:e})=>(0,v.jsx)(m.Text,{children:e.issueType??`—`})}],[]),c=(0,_.useState)(()=>new Set);return(0,v.jsx)(p,{tableConfig:{containerStyle:{height:`700px`},resizableColumn:!0,subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},selecting:{state:c,rowKeyGetter:e=>e.id,showDefault:!0,selectingRules:{levels:`all`}},controlBlock:{show:!0,massActionPanel:{buttons:[{type:`button`,text:`Действие`,view:`secondary`}]}},infinityScroll:{rowThreshold:5,onTrigger:a,isLoading:n,hasMore:i}},columnConfig:s,rows:e})}},S=[`SelectingWithInfinityScroll`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'SubRows + InfinityScroll + Selecting',
  render: () => {
    const [rows, setRows] = useState(() => createRows(0, 30));
    const [isLoading, setIsLoading] = useState(false);
    const hasMore = rows.length < 200;
    const onTrigger = useCallback(async (currentRows: Row[]) => {
      if (isLoading) return;
      setIsLoading(true);
      const newData = await loadMoreRows({
        indexForStart: currentRows.length,
        countOfNewRows: 30,
        timeout: 1500
      });
      setRows(prev => [...prev, ...newData]);
      setIsLoading(false);
    }, [isLoading]);
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      subRow: {
        keyOfColumnInSubRow: 'id',
        isColumnWithArrow: true
      },
      resizable: true
    }, {
      key: 'task',
      name: 'Task',
      subRow: {
        keyOfColumnInSubRow: 'task'
      },
      renderCell: ({
        row
      }) => <Canvas.Text>{row.task}</Canvas.Text>
    }, {
      key: 'priority',
      name: 'Priority',
      renderCell: ({
        row
      }) => <Canvas.Text>{row.priority ?? '—'}</Canvas.Text>
    }, {
      key: 'issueType',
      name: 'Issue Type',
      renderCell: ({
        row
      }) => <Canvas.Text>{row.issueType ?? '—'}</Canvas.Text>
    }], []);
    const selectingState = useState((): ReadonlySet<string | number> => new Set());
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
        state: selectingState,
        rowKeyGetter: r => r.id,
        showDefault: true,
        selectingRules: {
          levels: 'all'
        }
      },
      controlBlock: {
        show: true,
        massActionPanel: {
          buttons: [{
            type: 'button' as const,
            text: 'Действие',
            view: 'secondary' as const
          }]
        }
      },
      infinityScroll: {
        rowThreshold: 5,
        onTrigger,
        isLoading,
        hasMore
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...x.parameters?.docs?.source}}}})))()}export{C as n,h as t};