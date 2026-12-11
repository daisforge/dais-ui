import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o,s}from"./tableData-DMob1pHF.js";import{n as c,t as l}from"./storySourceDoc-CZAtbknf.js";import{n as u,t as d}from"./DocStoryTemplate-V-GKNqjS.js";import{i as f,r as p}from"./TableCanvas-iZ1C8MYX.js";var m=n({CustomGetRowMarkerRootDash:()=>T,CustomStartIndex:()=>C,HierarchicalNumberingRich:()=>j,SimpleRowMarkers:()=>S,StableIndexWithCollapsed:()=>E,TwoLevelNumbering:()=>A,UnstableFlatIndex:()=>D,WithCheckboxes:()=>O,WithSubRows:()=>w,__namedExportsOrder:()=>M,default:()=>y});function h(){return(0,_.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Task`},{key:`priority`,name:`Priority`},{key:`complete`,name:`% Complete`}],[])}function g(){return(0,_.useMemo)(()=>[{key:`block`,name:`Блок / Трайб / Продукт`,subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return`block`;case 1:return`tribe`;case 2:return`product`;default:return`block`}},isColumnWithArrow:!0}},{key:`blockActivity`,name:`Активность блока`}],[])}var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{a(),u(),l(),f(),_=t(r(),1),v=i(),y={title:`Локальные компоненты/TableCanvas/RowMarkers`,tags:[`!autodocs`],parameters:{docs:{page:d}}},b={getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},x=`
const TREE_SUB_ROWS_CONFIG = {
  getSubRows: (row: TreeRow) => row?.subRows,
  rowKeyGetter: (row: TreeRow) => row.id,
};

function useFlatColumns(): readonly ColumnConfig<Row>[] {
  return useMemo(
    () => [
      { key: 'id', name: 'ID' },
      { key: 'task', name: 'Task' },
      { key: 'priority', name: 'Priority' },
      { key: 'complete', name: '% Complete' },
    ],
    []
  );
}

function useTreeColumns(): readonly ColumnConfig<TreeRow>[] {
  return useMemo(
    () => [
      {
        key: 'block',
        name: 'Блок / Трайб / Продукт',
        subRow: {
          keyOfColumnInSubRow: (lvl) => {
            switch (lvl) {
              case 0: return 'block';
              case 1: return 'tribe';
              case 2: return 'product';
              default: return 'block';
            }
          },
          isColumnWithArrow: true,
        },
      },
      { key: 'blockActivity', name: 'Активность блока' },
    ],
    []
  );
}
`,S={name:`Простая нумерация`,...c({preCode:x}),render:()=>{let[e]=(0,_.useState)(o),t=h();return(0,v.jsx)(p,{tableConfig:{containerStyle:{height:`60vh`},rowMarkers:{startIndex:1}},columnConfig:t,rows:e})}},C={name:`Стартовый индекс 100`,...c({preCode:x}),render:()=>{let[e]=(0,_.useState)(o),t=(0,_.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Task`},{key:`priority`,name:`Priority`}],[]);return(0,v.jsx)(p,{tableConfig:{containerStyle:{height:`60vh`},rowMarkers:{startIndex:100,width:60}},columnConfig:t,rows:e})}},w={name:`С subRows (root-only по умолчанию)`,...c({preCode:x}),render:()=>{let[e]=(0,_.useState)(()=>s()),t=g();return(0,v.jsx)(p,{tableConfig:{containerStyle:{height:`60vh`},rowMarkers:{startIndex:1},subRows:b},columnConfig:t,rows:e})}},T={name:`getRowMarker: корневые — номер, subRows — прочерк`,...c({preCode:x}),render:()=>{let[e]=(0,_.useState)(()=>s()),t=g();return(0,v.jsx)(p,{tableConfig:{containerStyle:{height:`60vh`},rowMarkers:{startIndex:1,getRowMarker:({isSubRow:e,flatIndex:t})=>e?`—`:t+1},subRows:b},columnConfig:t,rows:e})}},E={name:`Стабильная нумерация (учёт скрытых строк)`,...c({preCode:x}),render:()=>{let[e]=(0,_.useState)(()=>s()),t=g();return(0,v.jsx)(p,{tableConfig:{containerStyle:{height:`60vh`},rowMarkers:{startIndex:1,getRowMarker:({flatIndex:e})=>e+1},subRows:b},columnConfig:t,rows:e})}},D={name:`getRowMarker: нестабильная нумерация (rowIndex)`,...c({preCode:x}),render:()=>{let[e]=(0,_.useState)(()=>s()),t=g();return(0,v.jsx)(p,{tableConfig:{containerStyle:{height:`60vh`},rowMarkers:{startIndex:1,getRowMarker:({rowIndex:e})=>e+1},subRows:b},columnConfig:t,rows:e})}},O={name:`Нумерация + чекбоксы`,...c({preCode:x}),render:()=>{let[e]=(0,_.useState)(o),t=h(),n=(0,_.useState)(()=>new Set);return(0,v.jsx)(p,{tableConfig:{containerStyle:{height:`60vh`},rowMarkers:{startIndex:1},selecting:{state:n,rowKeyGetter:e=>e.id}},columnConfig:t,rows:e})}},k=[{id:`b1`,block:`Реклама`,blockActivity:`В стоп-листе`,tribe:``,tribeZone:``,product:``,q1:0,q2:0,q3:0,q4:0,subRows:[{id:`t1`,block:``,blockActivity:``,tribe:`Digital`,tribeZone:``,product:``,q1:0,q2:0,q3:0,q4:0,subRows:[{id:`p1`,block:``,blockActivity:``,tribe:``,tribeZone:``,product:`Портал планирования`,q1:10,q2:20,q3:30,q4:40},{id:`p2`,block:``,blockActivity:``,tribe:``,tribeZone:``,product:`Баннерная система`,q1:5,q2:15,q3:25,q4:35}]},{id:`t2`,block:``,blockActivity:``,tribe:`Офлайн`,tribeZone:``,product:``,q1:0,q2:0,q3:0,q4:0,subRows:[{id:`p3`,block:``,blockActivity:``,tribe:``,tribeZone:``,product:`Листовки`,q1:1,q2:2,q3:3,q4:4}]}]},{id:`b2`,block:`Технологии`,blockActivity:`Активный`,tribe:``,tribeZone:``,product:``,q1:0,q2:0,q3:0,q4:0,subRows:[{id:`t3`,block:``,blockActivity:``,tribe:`Backend`,tribeZone:``,product:``,q1:0,q2:0,q3:0,q4:0,subRows:[{id:`p4`,block:``,blockActivity:``,tribe:``,tribeZone:``,product:`API Gateway`,q1:100,q2:200,q3:300,q4:400},{id:`p5`,block:``,blockActivity:``,tribe:``,tribeZone:``,product:`База данных`,q1:50,q2:60,q3:70,q4:80}]},{id:`t4`,block:``,blockActivity:``,tribe:`Frontend`,tribeZone:``,product:``,q1:0,q2:0,q3:0,q4:0,subRows:[{id:`p6`,block:``,blockActivity:``,tribe:``,tribeZone:``,product:`React UI`,q1:11,q2:22,q3:33,q4:44},{id:`p7`,block:``,blockActivity:``,tribe:``,tribeZone:``,product:`Vue Dashboard`,q1:12,q2:23,q3:34,q4:45}]}]},{id:`b3`,block:`Маркетинг`,blockActivity:`Планирование`,tribe:``,tribeZone:``,product:``,q1:0,q2:0,q3:0,q4:0}],A={name:`Двухуровневая нумерация (1, 1.1, 1.2, 2)`,...c({preCode:x}),render:()=>{let[e]=(0,_.useState)(()=>s()),t=g();return(0,v.jsx)(p,{tableConfig:{containerStyle:{height:`60vh`},rowMarkers:{startIndex:1,size:`m`,getRowMarker:({siblingPath:e})=>e.map(e=>e+1).join(`.`)},subRows:b},columnConfig:t,rows:e})}},j={name:`Иерархическая нумерация (богатые данные)`,...c({preCode:x}),render:()=>{let[e]=(0,_.useState)(()=>k),t=g();return(0,v.jsx)(p,{tableConfig:{containerStyle:{height:`60vh`},rowMarkers:{startIndex:1,size:`m`,getRowMarker:({siblingPath:e})=>e.map(e=>e+1).join(`.`)},subRows:b},columnConfig:t,rows:e})}},M=[`SimpleRowMarkers`,`CustomStartIndex`,`WithSubRows`,`CustomGetRowMarkerRootDash`,`StableIndexWithCollapsed`,`UnstableFlatIndex`,`WithCheckboxes`,`TwoLevelNumbering`,`HierarchicalNumberingRich`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Простая нумерация',
  ...storySourceDoc({
    preCode
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useFlatColumns();
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      rowMarkers: {
        startIndex: 1
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Стартовый индекс 100',
  ...storySourceDoc({
    preCode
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
      name: 'Priority'
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      rowMarkers: {
        startIndex: 100,
        width: 60
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'С subRows (root-only по умолчанию)',
  ...storySourceDoc({
    preCode
  }),
  render: () => {
    const [rows] = useState(() => createRowsTree());
    const columnConfig = useTreeColumns();
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      rowMarkers: {
        startIndex: 1
      },
      subRows: TREE_SUB_ROWS_CONFIG
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'getRowMarker: корневые — номер, subRows — прочерк',
  ...storySourceDoc({
    preCode
  }),
  render: () => {
    const [rows] = useState(() => createRowsTree());
    const columnConfig = useTreeColumns();
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      rowMarkers: {
        startIndex: 1,
        getRowMarker: ({
          isSubRow,
          flatIndex
        }) => {
          if (isSubRow) {
            return '—';
          }
          return flatIndex + 1;
        }
      },
      subRows: TREE_SUB_ROWS_CONFIG
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Стабильная нумерация (учёт скрытых строк)',
  ...storySourceDoc({
    preCode
  }),
  render: () => {
    const [rows] = useState(() => createRowsTree());
    const columnConfig = useTreeColumns();
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      rowMarkers: {
        startIndex: 1,
        getRowMarker: ({
          flatIndex
        }) => flatIndex + 1
      },
      subRows: TREE_SUB_ROWS_CONFIG
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'getRowMarker: нестабильная нумерация (rowIndex)',
  ...storySourceDoc({
    preCode
  }),
  render: () => {
    const [rows] = useState(() => createRowsTree());
    const columnConfig = useTreeColumns();
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      rowMarkers: {
        startIndex: 1,
        getRowMarker: ({
          rowIndex
        }) => rowIndex + 1
      },
      subRows: TREE_SUB_ROWS_CONFIG
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Нумерация + чекбоксы',
  ...storySourceDoc({
    preCode
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useFlatColumns();
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      rowMarkers: {
        startIndex: 1
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: r => r.id
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...O.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Двухуровневая нумерация (1, 1.1, 1.2, 2)',
  ...storySourceDoc({
    preCode
  }),
  render: () => {
    const [rows] = useState(() => createRowsTree());
    const columnConfig = useTreeColumns();
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      rowMarkers: {
        startIndex: 1,
        size: 'm',
        getRowMarker: ({
          siblingPath
        }) => siblingPath.map(i => i + 1).join('.')
      },
      subRows: TREE_SUB_ROWS_CONFIG
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Иерархическая нумерация (богатые данные)',
  ...storySourceDoc({
    preCode
  }),
  render: () => {
    const [rows] = useState<TreeRow[]>(() => RICH_TREE_ROWS);
    const columnConfig = useTreeColumns();
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      rowMarkers: {
        startIndex: 1,
        size: 'm',
        getRowMarker: ({
          siblingPath
        }) => siblingPath.map(i => i + 1).join('.')
      },
      subRows: TREE_SUB_ROWS_CONFIG
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...j.parameters?.docs?.source}}}})))()}export{N as n,m as t};