import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{c as a,f as o}from"./tableData-DMob1pHF.js";import{Yg as s}from"./@salutejs/plasma-icons-D6nxApOR.js";import{n as c}from"./icons-gKnaiuke.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-CdYuVrGN.js";import{i as p,r as m}from"./TableCanvas-eQDqj-TB.js";function h(){let e=a(42),t=t=>{let{min:n=0,max:r=100}=t??{};return Math.floor(e()*(r-n+1))+n},n=g.map(e=>[`Mr. `,`Ms. `][t({max:1})]+e),r=[];for(let e=1;e<10001;e++)r.push({id:e,year:2015+t({max:3}),country:_[t({max:_.length-1})],sport:g[t({max:g.length-1})],athlete:n[t({max:n.length-1})],gold:t({max:5}),silver:t({max:5}),bronze:t({max:5})});return r.sort((e,t)=>t.country.localeCompare(e.country))}var g,_;function v(){return(v=e((()=>{o(),g=`Swimming.Gymnastics.Speed Skating.Cross Country Skiing.Short-Track Speed Skating.Diving.Cycling.Biathlon.Alpine Skiing.Ski Jumping.Nordic Combined.Athletics.Table Tennis.Tennis.Synchronized Swimming.Shooting.Rowing.Fencing.Equestrian.Canoeing.Bobsleigh.Badminton.Archery.Wrestling.Weightlifting.Waterpolo.Wrestling.Weightlifting`.split(`.`),_=[`United States`,`Russian Federation`,`United Kingdom`,`France`,`Belgium`,`Germany`,`China`,`Japan`,`Korean`]})))()}var y=n({MultipleFeaturesTable:()=>T,SimpleTable:()=>w,__namedExportsOrder:()=>E,default:()=>S}),b,x,S,C,w,T,E;function D(){return(D=e((()=>{d(),u(),p(),c(),b=t(r(),1),v(),x=i(),S={title:`Локальные компоненты/TableCanvas/RowsGrouping`,tags:[`!autodocs`],parameters:{docs:{page:f}}},C=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconRefresh } from '@daisforge/ui/icons';

`,w={decorators:[(e,{args:t})=>(0,x.jsx)(e,{},String(t.manyColumns))],args:{manyColumns:!1,narrowPanel:!1},argTypes:{manyColumns:{name:`24 дополнительных столбца`,control:`boolean`},narrowPanel:{name:`Узкая панель`,control:`boolean`}},...l({preCode:C,previewSource:`shown`}),name:`Простая группировка`,render:({manyColumns:e,narrowPanel:t})=>{let[n]=(0,b.useState)(h),r=(0,b.useMemo)(()=>e?Array.from({length:24},(e,t)=>2e3+t):[],[e]),i=(0,b.useMemo)(()=>n.map(e=>({...e,...Object.fromEntries(r.map(t=>[String(t),e.year===t?e.gold:0]))})),[n,r]),[a,o]=(0,b.useState)([]),c=(0,b.useMemo)(()=>[{key:`athlete`,name:`Athlete`,rowsGrouping:{columnGroupLabel:`Athlete`}},{key:`sport`,name:`Sport`,rowsGrouping:{columnGroupLabel:`Sport`}},{key:`country`,name:`Country`,rowsGrouping:{columnGroupLabel:`Country`}},{key:`year`,name:`Year`,rowsGrouping:{columnGroupLabel:`Year`}},{key:`gold`,name:`Gold`,rowsGrouping:{groupByColumn:!1,columnGroupLabel:`Gold`,renderGroupCell({childRows:e}){return e.reduce((e,{gold:t})=>e+t,0).toString()}}},...r.map(e=>({key:String(e),name:String(e),rowsGrouping:{columnGroupLabel:`Золотые медали за ${e} год`}}))],[r]);return(0,x.jsx)(m,{tableConfig:{containerStyle:{height:700,maxWidth:t?168:void 0},fullScreenEnabled:t,controlBlock:t?{rightSideInner:[{text:`Сбросить группировку`,contentLeft:(0,x.jsx)(s,{}),"aria-label":`Сбросить группировку`,title:`Сбросить группировку`,onClick:()=>o([])}]}:void 0,columnsControl:{enable:!0},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[a,o],groupButton:{defaultCustomItems:[{value:`gold`,label:`Gold as custom option`}]},groupedColumnProps:{width:350,renderCell:e=>e.parentGroupKey===`Russian Federation`?`Russia last lvl`:e.parentGroupKey??``,rowsGrouping:{renderGroupCell(e){return e.groupKey===`Russian Federation`?`Russia`:e.groupKey}}}}},columnConfig:c,rows:i})}},T={...l({preCode:C,previewSource:`shown`}),name:`Комбинация с другими фичами`,render:()=>{let[e]=(0,b.useState)(h),[t,n]=(0,b.useState)([]),r=(0,b.useMemo)(()=>[{key:`athlete`,name:`Athlete`,sortingType:`stringSort`,rowsGrouping:{columnGroupLabel:`Athlete`},filtering:{component:`input`,filter:`includes`,valueInRow:e=>e.athlete,keyInFilterState:`athlete`}},{key:`sport`,name:`Sport`,sortingType:`stringSort`,rowsGrouping:{columnGroupLabel:`Sport`},filtering:{component:`input`,filter:`includes`,valueInRow:e=>e.sport,keyInFilterState:`sport`}},{key:`country`,name:`Country`,sortingType:`stringSort`,rowsGrouping:{columnGroupLabel:`Country`},filtering:{component:`input`,filter:`startWith`,valueInRow:e=>e.country,keyInFilterState:`country`}},{key:`year`,name:`Year`,sortingType:`numberSort`,rowsGrouping:{columnGroupLabel:`Year`},filtering:{component:`input`,filter:`startWith`,valueInRow:e=>e.year,keyInFilterState:`year`}},{key:`gold`,name:`Gold`,sortingType:`numberSort`,rowsGrouping:{columnGroupLabel:`Gold`,renderGroupCell({childRows:e}){return String(e.reduce((e,{gold:t})=>e+t,0))}}}],[]),i=(0,b.useState)([]),a=(0,b.useState)({athlete:``,sport:``,gold:``,country:``,year:``}),o=(0,b.useState)(()=>new Set);return(0,x.jsx)(m,{tableConfig:{rowMarkers:{startIndex:1},columnsControl:{enable:!0},containerStyle:{height:700},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[t,n],groupedColumnProps:{name:(0,x.jsx)(x.Fragment,{children:`моя группировка`})}},resizableColumn:!0,sorting:{state:i},filtering:{state:a,clearedValue:{athlete:``,sport:``,gold:``,country:``,year:``}},selecting:{state:o,rowKeyGetter:e=>e.id,showDefault:!0,rowCheckboxDisabled:e=>e.id===1}},columnConfig:r,rows:e})}},E=[`SimpleTable`,`MultipleFeaturesTable`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  decorators: [(Story, {
    args
  }) => <Story key={String(args.manyColumns)} />],
  args: {
    manyColumns: false,
    narrowPanel: false
  },
  argTypes: {
    manyColumns: {
      name: '24 дополнительных столбца',
      control: 'boolean'
    },
    narrowPanel: {
      name: 'Узкая панель',
      control: 'boolean'
    }
  },
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Простая группировка',
  render: ({
    manyColumns,
    narrowPanel
  }) => {
    const [sourceRows] = useState(createRowsForGrouping);
    const years = useMemo(() => manyColumns ? Array.from({
      length: 24
    }, (_, i) => 2000 + i) : [], [manyColumns]);
    const rows = useMemo(() => sourceRows.map(row => ({
      ...row,
      ...Object.fromEntries(years.map(year => [String(year), row.year === year ? row.gold : 0]))
    })), [sourceRows, years]);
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
    }, ...years.map(year => ({
      key: String(year),
      name: String(year),
      rowsGrouping: {
        columnGroupLabel: \`Золотые медали за \${year} год\`
      }
    }))], [years]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 700,
        maxWidth: narrowPanel ? 168 : undefined
      },
      fullScreenEnabled: narrowPanel,
      controlBlock: narrowPanel ? {
        rightSideInner: [{
          text: 'Сбросить группировку',
          contentLeft: <IconRefresh />,
          'aria-label': 'Сбросить группировку',
          title: 'Сбросить группировку',
          onClick: () => setGroupByArr([])
        }]
      } : undefined,
      columnsControl: {
        enable: true
      },
      rowsGrouping: {
        rowKeyGetter: r => r.id,
        groupByState: [groupByArr, setGroupByArr],
        groupButton: {
          defaultCustomItems: [{
            value: 'gold',
            label: 'Gold as custom option'
          }]
        },
        groupedColumnProps: {
          width: 350,
          renderCell: props => {
            if (props.parentGroupKey === 'Russian Federation') {
              return 'Russia last lvl';
            }
            return props.parentGroupKey ?? '';
          },
          rowsGrouping: {
            renderGroupCell(props) {
              if (props.groupKey === 'Russian Federation') {
                return 'Russia';
              }
              return props.groupKey;
            }
          }
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Комбинация с другими фичами',
  render: () => {
    const [rows] = useState(createRowsForGrouping);
    const [groupByArr, setGroupByArr] = useState<string[]>([]);
    const columnConfig = useMemo<readonly ColumnConfig<RowForGrouping>[]>(() => [{
      key: 'athlete',
      name: 'Athlete',
      sortingType: 'stringSort',
      rowsGrouping: {
        columnGroupLabel: 'Athlete'
      },
      filtering: {
        component: 'input',
        filter: 'includes',
        valueInRow: r => r.athlete,
        keyInFilterState: 'athlete'
      }
    }, {
      key: 'sport',
      name: 'Sport',
      sortingType: 'stringSort',
      rowsGrouping: {
        columnGroupLabel: 'Sport'
      },
      filtering: {
        component: 'input',
        filter: 'includes',
        valueInRow: r => r.sport,
        keyInFilterState: 'sport'
      }
    }, {
      key: 'country',
      name: 'Country',
      sortingType: 'stringSort',
      rowsGrouping: {
        columnGroupLabel: 'Country'
      },
      filtering: {
        component: 'input',
        filter: 'startWith',
        valueInRow: r => r.country,
        keyInFilterState: 'country'
      }
    }, {
      key: 'year',
      name: 'Year',
      sortingType: 'numberSort',
      rowsGrouping: {
        columnGroupLabel: 'Year'
      },
      filtering: {
        component: 'input',
        filter: 'startWith',
        valueInRow: r => r.year,
        keyInFilterState: 'year'
      }
    }, {
      key: 'gold',
      name: 'Gold',
      sortingType: 'numberSort',
      rowsGrouping: {
        columnGroupLabel: 'Gold',
        renderGroupCell({
          childRows
        }) {
          return String(childRows.reduce((prev, {
            gold
          }) => prev + gold, 0));
        }
      }
    }], []);
    const sortingStateAndSetter = useState<readonly SortColumn[]>([]);
    const filteringStateAndSetter = useState({
      athlete: '',
      sport: '',
      gold: '',
      country: '',
      year: ''
    });
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const rowCheckboxDisabled = (r: RowForGrouping) => r.id === 1;
    return <TableCanvas tableConfig={{
      rowMarkers: {
        startIndex: 1
      },
      columnsControl: {
        enable: true
      },
      containerStyle: {
        height: 700
      },
      rowsGrouping: {
        rowKeyGetter: r => r.id,
        groupByState: [groupByArr, setGroupByArr],
        groupedColumnProps: {
          name: <>моя группировка</>
        }
      },
      resizableColumn: true,
      sorting: {
        state: sortingStateAndSetter
      },
      filtering: {
        state: filteringStateAndSetter,
        clearedValue: {
          athlete: '',
          sport: '',
          gold: '',
          country: '',
          year: ''
        }
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: r => r.id,
        showDefault: true,
        rowCheckboxDisabled
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...T.parameters?.docs?.source}}}})))()}export{D as n,y as t};