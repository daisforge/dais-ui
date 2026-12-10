import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{c as i,f as a}from"./tableData-DMob1pHF.js";import{n as o,t as s}from"./storySourceDoc-CZAtbknf.js";import{n as c,t as l}from"./DocStoryTemplate-CvJ-Enyb.js";import{i as u,r as d}from"./TableCanvas-Cy-YQGlK.js";function f(){let e=i(42),t=t=>{let{min:n=0,max:r=100}=t??{};return Math.floor(e()*(r-n+1))+n},n=p.map(e=>[`Mr. `,`Ms. `][t({max:1})]+e),r=[];for(let e=1;e<10001;e++)r.push({id:e,year:2015+t({max:3}),country:m[t({max:m.length-1})],sport:p[t({max:p.length-1})],athlete:n[t({max:n.length-1})],gold:t({max:5}),silver:t({max:5}),bronze:t({max:5})});return r.sort((e,t)=>t.country.localeCompare(e.country))}var p,m;function h(){return(h=e((()=>{a(),p=`Swimming.Gymnastics.Speed Skating.Cross Country Skiing.Short-Track Speed Skating.Diving.Cycling.Biathlon.Alpine Skiing.Ski Jumping.Nordic Combined.Athletics.Table Tennis.Tennis.Synchronized Swimming.Shooting.Rowing.Fencing.Equestrian.Canoeing.Bobsleigh.Badminton.Archery.Wrestling.Weightlifting.Waterpolo.Wrestling.Weightlifting`.split(`.`),m=[`United States`,`Russian Federation`,`United Kingdom`,`France`,`Belgium`,`Germany`,`China`,`Japan`,`Korean`]})))()}var g=t({SelectingRow:()=>x,__namedExportsOrder:()=>S,default:()=>y}),_,v,y,b,x,S;function C(){return(C=e((()=>{c(),s(),u(),_=n(),h(),v=r(),y={title:`Локальные компоненты/TableCanvas/SelectingRow/Пример кастомного выбора строк в группированной таблице`,tags:[`!autodocs`],parameters:{docs:{page:l}}},b=`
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
`,x={name:`Пример кастомного выбора строк в группированной таблице`,tags:[`!autodocs`],...o({preCode:b,previewSource:`shown`}),render:()=>{let[e]=(0,_.useState)(f),[t,n]=(0,_.useState)([]),r=(0,_.useMemo)(()=>[{key:`athlete`,name:`Athlete`,rowsGrouping:{columnGroupLabel:`Athlete`}},{key:`sport`,name:`Sport`,rowsGrouping:{columnGroupLabel:`Sport`}},{key:`country`,name:`Country`,rowsGrouping:{columnGroupLabel:`Country`}},{key:`year`,name:`Year`,rowsGrouping:{columnGroupLabel:`Year`}},{key:`gold`,name:`Gold`,rowsGrouping:{groupByColumn:!1,columnGroupLabel:`Gold`,renderGroupCell({childRows:e}){return e.reduce((e,{gold:t})=>e+t,0).toString()}}}],[]),i=(0,_.useState)(()=>new Set);return(0,v.jsx)(d,{tableConfig:{containerStyle:{height:700},selecting:{state:i,rowKeyGetter:e=>e.id,groupedRow:{getStates({row:e,selectedRows:t}){return e.groupByKey===`country`?{checked:t.has(e.groupKey),indeterminate:!1}:null},onChange({checked:e,row:t,setSelectedRows:n,defaultSetter:r}){let i=(t,r)=>{let a=t.childGroups;a&&a?.length&&(a[0]?.groupByKey===`country`?n(t=>{let n=new Set(t);return a.forEach(t=>n[e?`delete`:`add`](t.groupKey)),n}):a.forEach(e=>{e.childGroups&&a?.length&&i(e,r)}))};t.groupByKey===`country`?n(n=>{let r=new Set(n);return r[e?`delete`:`add`](t.groupKey),r}):(i(t,`country`),r())}}},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[t,n],expandAllBtn:{expandedAll({allRowsIds:e,shownRows:t}){return e?.size===t.length}}}},columnConfig:r,rows:e})}},S=[`SelectingRow`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Пример кастомного выбора строк в группированной таблице',
  tags: ['!autodocs'],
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
          }) => prev + gold, 0).toString();
        }
      }
    }], []);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    return <TableCanvas tableConfig={{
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
}`,...x.parameters?.docs?.source}}}})))()}export{C as n,g as t};