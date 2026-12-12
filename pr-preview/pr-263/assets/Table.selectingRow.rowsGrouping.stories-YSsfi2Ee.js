import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{n as a,t as o}from"./Table-S2lioxtn.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{n as l,t as u}from"./DocStoryTemplate-BI8KhQtl.js";import{n as d,t as f}from"./dataRowGrouping-C9AJYkwU.js";var p=n({SelectingRow:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=e((()=>{l(),c(),a(),m=t(r(),1),d(),h=i(),g={title:`Локальные компоненты/Table/SelectingRow/Пример кастомного выбора строк в группированной таблице`,tags:[`!autodocs`],parameters:{docs:{page:u}}},_=`
interface RowForGrouping {
  id: number;
  country: string;
  year: number;
  sport: string;
  athlete: string;
  gold: number;
  silver: number;
  bronze: number;
}
`,v={name:`Пример кастомного выбора строк в группированной таблице`,...s({preCode:_,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(f),[t,n]=(0,m.useState)([]),r=(0,m.useMemo)(()=>[{key:`athlete`,name:`Athlete`,rowsGrouping:{columnGroupLabel:`Athlete`}},{key:`sport`,name:`Sport`,rowsGrouping:{columnGroupLabel:`Sport`}},{key:`country`,name:`Country`,rowsGrouping:{columnGroupLabel:`Country`}},{key:`year`,name:`Year`,rowsGrouping:{columnGroupLabel:`Year`}},{key:`gold`,name:`Gold`,rowsGrouping:{groupByColumn:!1,columnGroupLabel:`Gold`,renderGroupCell({childRows:e}){return e.reduce((e,{gold:t})=>e+t,0)}}}],[]),i=(0,m.useState)(()=>new Set);return(0,h.jsx)(o,{tableConfig:{containerStyle:{height:700},selecting:{state:i,rowKeyGetter:e=>e.id,groupedRow:{getStates({row:e,selectedRows:t}){return e.groupByKey===`country`?{checked:t.has(e.groupKey),indeterminate:!1}:null},onChange({checked:e,row:t,setSelectedRows:n,defaultSetter:r}){let i=(t,r)=>{let a=t.childGroups;a&&a?.length&&(a[0]?.groupByKey===`country`?n(t=>{let n=new Set(t);return a.forEach(t=>n[e?`delete`:`add`](t.groupKey)),n}):a.forEach(e=>{e.childGroups&&a?.length&&i(e,r)}))};t.groupByKey===`country`?n(n=>{let r=new Set(n);return r[e?`delete`:`add`](t.groupKey),r}):(i(t,`country`),r())}}},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[t,n],expandAllBtn:{expandedAll({allRowsIds:e,shownRows:t}){return e?.size===t.length}}}},columnConfig:r,rows:e})}},y=[`SelectingRow`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Пример кастомного выбора строк в группированной таблице',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRowsForGrouping);
    const [groupByArr, setGroupByArr] = useState<string[]>([]);
    const columnConfig = useMemo<readonly ColumnConfig<RowForGrouping>[]>(() => [{
      key: 'athlete',
      name: 'Athlete',
      rowsGrouping: {
        columnGroupLabel: 'Athlete'
      }
    }, {
      key: 'sport',
      name: 'Sport',
      rowsGrouping: {
        columnGroupLabel: 'Sport'
      }
    }, {
      key: 'country',
      name: 'Country',
      rowsGrouping: {
        columnGroupLabel: 'Country'
      }
    }, {
      key: 'year',
      name: 'Year',
      rowsGrouping: {
        columnGroupLabel: 'Year'
      }
    }, {
      key: 'gold',
      name: 'Gold',
      rowsGrouping: {
        groupByColumn: false,
        columnGroupLabel: 'Gold',
        renderGroupCell({
          childRows
        }) {
          return childRows.reduce((prev, {
            gold
          }) => prev + gold, 0);
        }
      }
    }], []);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: r => r.id,
        groupedRow: {
          getStates({
            row,
            selectedRows
          }) {
            if (row.groupByKey === 'country') {
              return {
                checked: selectedRows.has(row.groupKey),
                indeterminate: false
              };
            }
            return null;
          },
          onChange({
            checked,
            row,
            setSelectedRows,
            defaultSetter
          }) {
            const recursive = (rowX: typeof row, groupByKeyX: string) => {
              const childGroupsX = rowX.childGroups as (typeof row)[];
              if (!childGroupsX || !childGroupsX?.length) {
                return;
              }
              if (childGroupsX[0]?.groupByKey === 'country') {
                setSelectedRows(prev => {
                  const copy = new Set(prev);
                  childGroupsX.forEach(groupRow => copy[checked ? 'delete' : 'add'](groupRow.groupKey));
                  return copy;
                });
                return;
              }
              childGroupsX.forEach(groupX => {
                const newChildGroupsX = groupX.childGroups as (typeof row)[];
                if (!newChildGroupsX || !childGroupsX?.length) {
                  return;
                }
                recursive(groupX, groupByKeyX);
              });
            };
            if (row.groupByKey === 'country') {
              setSelectedRows(prev => {
                const copy = new Set(prev);
                copy[checked ? 'delete' : 'add'](row.groupKey);
                return copy;
              });
              return;
            }
            recursive(row, 'country');
            defaultSetter();
          }
        }
      },
      rowsGrouping: {
        rowKeyGetter: r => r.id,
        groupByState: [groupByArr, setGroupByArr],
        expandAllBtn: {
          expandedAll({
            allRowsIds,
            shownRows
          }) {
            return allRowsIds?.size === shownRows.length;
          }
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,p as t};