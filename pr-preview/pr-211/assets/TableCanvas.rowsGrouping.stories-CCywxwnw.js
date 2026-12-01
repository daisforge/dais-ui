import{r as s,b as w}from"./react-UEdzNlUe.js";import z from"./DocStoryTemplate-D34zP8Zj.js";import{s as W}from"./storySourceDoc-tVKyHcEN.js";import{b as O,w as f,u as i,e as a,a as h}from"./index-Dgmteq0e.js";import{T as j}from"./TableCanvas-CKY0F9y5.js";import{s as q}from"./visual-helpers-CpY530oS.js";import{a as H}from"./tableData-DKA5H0bF.js";import{aA as J}from"./@salutejs/plasma-icons-CxEpFZ4_.js";const U=H(42);function m(r){const{min:n=0,max:l=100}=r??{};return Math.floor(U()*(l-n+1))+n}const k=["Swimming","Gymnastics","Speed Skating","Cross Country Skiing","Short-Track Speed Skating","Diving","Cycling","Biathlon","Alpine Skiing","Ski Jumping","Nordic Combined","Athletics","Table Tennis","Tennis","Synchronized Swimming","Shooting","Rowing","Fencing","Equestrian","Canoeing","Bobsleigh","Badminton","Archery","Wrestling","Weightlifting","Waterpolo","Wrestling","Weightlifting"],B=["United States","Russian Federation","United Kingdom","France","Belgium","Germany","China","Japan","Korean"],R=k.map(r=>["Mr. ","Ms. "][m({max:1})]+r);function P(){const r=[];for(let n=1;n<10001;n++)r.push({id:n,year:2015+m({max:3}),country:B[m({max:B.length-1})],sport:k[m({max:k.length-1})],athlete:R[m({max:R.length-1})],gold:m({max:5}),silver:m({max:5}),bronze:m({max:5})});return r.sort((n,l)=>l.country.localeCompare(n.country))}const $={title:"Локальные компоненты/TableCanvas/RowsGrouping",tags:["!autodocs"],parameters:{docs:{page:z}}},Y=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconRefresh } from '@daisforge/ui/icons';

`,y={decorators:[(r,{args:n})=>w.jsxDEV(r,{},String(n.manyColumns),!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:40,columnNumber:37},void 0)],args:{manyColumns:!1,narrowPanel:!1,confirm:!1},argTypes:{manyColumns:{name:"24 дополнительных столбца",control:"boolean"},confirm:{name:"Применение по кнопке",control:"boolean"},narrowPanel:{name:"Узкая панель",control:"boolean"}},...W({preCode:Y,previewSource:"shown"}),name:"Простая группировка",render:({manyColumns:r,narrowPanel:n,confirm:l,onApply:t})=>{const[c]=s.useState(P),u=s.useMemo(()=>r?Array.from({length:24},(e,p)=>2e3+p):[],[r]),g=s.useMemo(()=>c.map(e=>({...e,...Object.fromEntries(u.map(p=>[String(p),e.year===p?e.gold:0]))})),[c,u]),[d,o]=s.useState([]),G=s.useMemo(()=>[{key:"athlete",name:"Athlete",rowsGrouping:{columnGroupLabel:"Athlete"}},{key:"sport",name:"Sport",rowsGrouping:{columnGroupLabel:"Sport"}},{key:"country",name:"Country",rowsGrouping:{columnGroupLabel:"Country"}},{key:"year",name:"Year",rowsGrouping:{columnGroupLabel:"Year"}},{key:"gold",name:"Gold",rowsGrouping:{groupByColumn:!1,columnGroupLabel:"Gold",renderGroupCell({childRows:e}){return e.reduce((p,{gold:V})=>p+V,0).toString()}}},...u.map(e=>({key:String(e),name:String(e),rowsGrouping:{columnGroupLabel:`Золотые медали за ${e} год`}}))],[u]);return w.jsxDEV(j,{tableConfig:{containerStyle:{height:700,maxWidth:n?168:void 0},fullScreenEnabled:n,controlBlock:n?{rightSideInner:[{text:"Сбросить группировку",contentLeft:w.jsxDEV(J,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:143,columnNumber:34},void 0),"aria-label":"Сбросить группировку",title:"Сбросить группировку",onClick:()=>o([])}]}:void 0,columnsControl:{enable:!0},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[d,e=>{const p=typeof e=="function"?e(d):e;t==null||t(p),o(p)}],groupButton:{applyMode:l?"confirm":"instant",defaultCustomItems:[{value:"gold",label:"Gold as custom option"}]},groupedColumnProps:{width:350,renderCell:e=>e.parentGroupKey==="Russian Federation"?"Russia last lvl":e.parentGroupKey??"",rowsGrouping:{renderGroupCell(e){return e.groupKey==="Russian Federation"?"Russia":e.groupKey}}}}},columnConfig:G,rows:g},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:131,columnNumber:7},void 0)}},C={...W({preCode:Y,previewSource:"shown"}),name:"Комбинация с другими фичами",render:()=>{const[r]=s.useState(P),[n,l]=s.useState([]),t=s.useMemo(()=>[{key:"athlete",name:"Athlete",sortingType:"stringSort",rowsGrouping:{columnGroupLabel:"Athlete"},filtering:{component:"input",filter:"includes",valueInRow:o=>o.athlete,keyInFilterState:"athlete"}},{key:"sport",name:"Sport",sortingType:"stringSort",rowsGrouping:{columnGroupLabel:"Sport"},filtering:{component:"input",filter:"includes",valueInRow:o=>o.sport,keyInFilterState:"sport"}},{key:"country",name:"Country",sortingType:"stringSort",rowsGrouping:{columnGroupLabel:"Country"},filtering:{component:"input",filter:"startWith",valueInRow:o=>o.country,keyInFilterState:"country"}},{key:"year",name:"Year",sortingType:"numberSort",rowsGrouping:{columnGroupLabel:"Year"},filtering:{component:"input",filter:"startWith",valueInRow:o=>o.year,keyInFilterState:"year"}},{key:"gold",name:"Gold",sortingType:"numberSort",rowsGrouping:{columnGroupLabel:"Gold",renderGroupCell({childRows:o}){return String(o.reduce((G,{gold:e})=>G+e,0))}}}],[]),c=s.useState([]),u=s.useState({athlete:"",sport:"",gold:"",country:"",year:""}),g=s.useState(()=>new Set),d=o=>o.id===1;return w.jsxDEV(j,{tableConfig:{rowMarkers:{startIndex:1},columnsControl:{enable:!0},containerStyle:{height:700},rowsGrouping:{rowKeyGetter:o=>o.id,groupByState:[n,l],groupedColumnProps:{name:w.jsxDEV(w.Fragment,{children:"моя группировка"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:313,columnNumber:21},void 0)}},resizableColumn:!0,sorting:{state:c},filtering:{state:u,clearedValue:{athlete:"",sport:"",gold:"",country:"",year:""}},selecting:{state:g,rowKeyGetter:o=>o.id,showDefault:!0,rowCheckboxDisabled:d}},columnConfig:t,rows:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:300,columnNumber:7},void 0)}};function _(r){const n=O();return{...y,name:r?"Применение из подменю":"Применение из списка",args:{...y.args,narrowPanel:r,confirm:!0,onApply:n},parameters:{screenshot:{keepState:!0,capture:"page"}},play:async({canvasElement:l})=>{n.mockClear();const t=f(l.ownerDocument.body),c=async()=>{r?(await i.click(await t.findByLabelText("Дополнительные действия")),await i.click(await t.findByRole("option",{name:"Группировать"}))):await i.click(await t.findByRole("combobox",{name:/Группировать/})),await t.findByText("Сбросить все")},u=d=>t.getByRole("option",{name:new RegExp(d)}),g=r?"option":"button";await q(),await c(),await i.click(u("Sport")),await i.click(u("Country")),a(n).not.toHaveBeenCalled(),await i.click(t.getByRole(g,{name:"Применить"})),a(n).toHaveBeenCalledTimes(1),a(n).toHaveBeenLastCalledWith(["sport","country"]),await h(()=>a(t.queryByText("Сбросить все")).toBeNull()),await c(),await i.click(t.getByRole(g,{name:"Сбросить все"})),a(f(u("Country")).getByRole("checkbox")).not.toBeChecked(),await i.click(t.getByRole(g,{name:"Отменить"})),await h(()=>a(t.queryByText("Сбросить все")).toBeNull()),await c(),a(f(u("Country")).getByRole("checkbox")).toBeChecked(),await i.click(u("Sport")),await i.keyboard("{Escape}"),await h(()=>a(t.queryByText("Сбросить все")).toBeNull()),await c(),a(f(u("Sport")).getByRole("checkbox")).toBeChecked(),a(f(u("Country")).getByRole("checkbox")).toBeChecked(),a(n).toHaveBeenCalledTimes(1)}}}const S=_(!1),b=_(!0);var v,T,x;y.parameters={...y.parameters,docs:{...(v=y.parameters)==null?void 0:v.docs,source:{originalSource:`{
  decorators: [(Story, {
    args
  }) => <Story key={String(args.manyColumns)} />],
  args: {
    manyColumns: false,
    narrowPanel: false,
    confirm: false
  },
  argTypes: {
    manyColumns: {
      name: '24 дополнительных столбца',
      control: 'boolean'
    },
    confirm: {
      name: 'Применение по кнопке',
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
    narrowPanel,
    confirm,
    onApply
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
        groupByState: [groupByArr, update => {
          const next = typeof update === 'function' ? update(groupByArr) : update;
          onApply?.(next);
          setGroupByArr(next);
        }],
        groupButton: {
          applyMode: confirm ? 'confirm' : 'instant',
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
}`,...(x=(T=y.parameters)==null?void 0:T.docs)==null?void 0:x.source}}};var A,F,E;C.parameters={...C.parameters,docs:{...(A=C.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(E=(F=C.parameters)==null?void 0:F.docs)==null?void 0:E.source}}};var L,I,D;S.parameters={...S.parameters,docs:{...(L=S.parameters)==null?void 0:L.docs,source:{originalSource:"confirmGrouping(false)",...(D=(I=S.parameters)==null?void 0:I.docs)==null?void 0:D.source}}};var N,M,K;b.parameters={...b.parameters,docs:{...(N=b.parameters)==null?void 0:N.docs,source:{originalSource:"confirmGrouping(true)",...(K=(M=b.parameters)==null?void 0:M.docs)==null?void 0:K.source}}};const X=["SimpleTable","MultipleFeaturesTable","ConfirmWide","ConfirmNarrow"],ae=Object.freeze(Object.defineProperty({__proto__:null,ConfirmNarrow:b,ConfirmWide:S,MultipleFeaturesTable:C,SimpleTable:y,__namedExportsOrder:X,default:$},Symbol.toStringTag,{value:"Module"}));export{ae as T};
