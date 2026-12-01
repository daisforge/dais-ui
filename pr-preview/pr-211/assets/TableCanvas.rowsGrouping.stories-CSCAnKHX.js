import{r as c,b as C}from"./react-UEdzNlUe.js";import Z from"./DocStoryTemplate-D34zP8Zj.js";import{s as J}from"./storySourceDoc-tVKyHcEN.js";import{b as ee,w as b,e as t,u as s,a as v}from"./index-Dgmteq0e.js";import{T as U}from"./TableCanvas-B3uBbCiy.js";import{s as ne}from"./visual-helpers-CpY530oS.js";import{a as oe}from"./tableData-DKA5H0bF.js";import{aA as re}from"./@salutejs/plasma-icons-CxEpFZ4_.js";const te=oe(42);function d(u){const{min:o=0,max:p=100}=u??{};return Math.floor(te()*(p-o+1))+o}const T=["Swimming","Gymnastics","Speed Skating","Cross Country Skiing","Short-Track Speed Skating","Diving","Cycling","Biathlon","Alpine Skiing","Ski Jumping","Nordic Combined","Athletics","Table Tennis","Tennis","Synchronized Swimming","Shooting","Rowing","Fencing","Equestrian","Canoeing","Bobsleigh","Badminton","Archery","Wrestling","Weightlifting","Waterpolo","Wrestling","Weightlifting"],E=["United States","Russian Federation","United Kingdom","France","Belgium","Germany","China","Japan","Korean"],D=T.map(u=>["Mr. ","Ms. "][d({max:1})]+u);function $(){const u=[];for(let o=1;o<10001;o++)u.push({id:o,year:2015+d({max:3}),country:E[d({max:E.length-1})],sport:T[d({max:T.length-1})],athlete:D[d({max:D.length-1})],gold:d({max:5}),silver:d({max:5}),bronze:d({max:5})});return u.sort((o,p)=>p.country.localeCompare(o.country))}const ue={title:"Локальные компоненты/TableCanvas/RowsGrouping",tags:["!autodocs"],parameters:{docs:{page:Z,source:{type:"code"}}}},X=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconRefresh } from '@daisforge/ui/icons';

`,w={decorators:[(u,{args:o})=>C.jsxDEV(u,{},String(o.manyColumns),!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:43,columnNumber:37},void 0)],args:{manyColumns:!1,narrowPanel:!1,confirm:!1},argTypes:{manyColumns:{name:"24 дополнительных столбца",control:"boolean"},confirm:{name:"Применение по кнопке",control:"boolean"},menuWidth:{name:"Ширина подменю, px",control:"number"},narrowPanel:{name:"Узкая панель",control:"boolean"}},...J({preCode:X,previewSource:"shown"}),name:"Простая группировка",render:({manyColumns:u,narrowPanel:o,menuWidth:p,confirm:m,onApply:y})=>{const[r]=c.useState($),l=c.useMemo(()=>u?Array.from({length:24},(e,a)=>2e3+a):[],[u]),i=c.useMemo(()=>r.map(e=>({...e,...Object.fromEntries(l.map(a=>[String(a),e.year===a?e.gold:0]))})),[r,l]),[n,f]=c.useState([]),g=c.useMemo(()=>[{key:"athlete",name:"Athlete",rowsGrouping:{columnGroupLabel:"Athlete"}},{key:"sport",name:"Sport",rowsGrouping:{columnGroupLabel:"Sport"}},{key:"country",name:"Country",rowsGrouping:{columnGroupLabel:"Country"}},{key:"year",name:"Year",rowsGrouping:{columnGroupLabel:"Year"}},{key:"gold",name:"Gold",rowsGrouping:{groupByColumn:!1,columnGroupLabel:"Gold",renderGroupCell({childRows:e}){return e.reduce((a,{gold:B})=>a+B,0).toString()}}},...l.map(e=>({key:String(e),name:String(e),rowsGrouping:{columnGroupLabel:`Золотые медали за ${e} год`}}))],[l]);return C.jsxDEV(U,{tableConfig:{containerStyle:{height:700,maxWidth:o?168:void 0},fullScreenEnabled:o,controlBlock:o?{rightSideDropdownProps:{listWidth:p},rightSideInner:[{text:"Сбросить группировку",contentLeft:C.jsxDEV(re,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:148,columnNumber:34},void 0),"aria-label":"Сбросить группировку",title:"Сбросить группировку",onClick:()=>f([])}]}:void 0,columnsControl:{enable:!0},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[n,e=>{const a=typeof e=="function"?e(n):e;y==null||y(a),f(a)}],groupButton:{applyMode:m?"confirm":"instant",defaultCustomItems:[{value:"gold",label:"Gold as custom option"}]},groupedColumnProps:{width:350,renderCell:e=>e.parentGroupKey==="Russian Federation"?"Russia last lvl":e.parentGroupKey??"",rowsGrouping:{renderGroupCell(e){return e.groupKey==="Russian Federation"?"Russia":e.groupKey}}}}},columnConfig:g,rows:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:135,columnNumber:7},void 0)}},S={...J({preCode:X,previewSource:"shown"}),name:"Комбинация с другими фичами",render:()=>{const[u]=c.useState($),[o,p]=c.useState([]),m=c.useMemo(()=>[{key:"athlete",name:"Athlete",sortingType:"stringSort",rowsGrouping:{columnGroupLabel:"Athlete"},filtering:{component:"input",filter:"includes",valueInRow:n=>n.athlete,keyInFilterState:"athlete"}},{key:"sport",name:"Sport",sortingType:"stringSort",rowsGrouping:{columnGroupLabel:"Sport"},filtering:{component:"input",filter:"includes",valueInRow:n=>n.sport,keyInFilterState:"sport"}},{key:"country",name:"Country",sortingType:"stringSort",rowsGrouping:{columnGroupLabel:"Country"},filtering:{component:"input",filter:"startWith",valueInRow:n=>n.country,keyInFilterState:"country"}},{key:"year",name:"Year",sortingType:"numberSort",rowsGrouping:{columnGroupLabel:"Year"},filtering:{component:"input",filter:"startWith",valueInRow:n=>n.year,keyInFilterState:"year"}},{key:"gold",name:"Gold",sortingType:"numberSort",rowsGrouping:{columnGroupLabel:"Gold",renderGroupCell({childRows:n}){return String(n.reduce((f,{gold:g})=>f+g,0))}}}],[]),y=c.useState([]),r=c.useState({athlete:"",sport:"",gold:"",country:"",year:""}),l=c.useState(()=>new Set),i=n=>n.id===1;return C.jsxDEV(U,{tableConfig:{rowMarkers:{startIndex:1},columnsControl:{enable:!0},containerStyle:{height:700},rowsGrouping:{rowKeyGetter:n=>n.id,groupByState:[o,p],groupedColumnProps:{name:C.jsxDEV(C.Fragment,{children:"моя группировка"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:318,columnNumber:21},void 0)}},resizableColumn:!0,sorting:{state:y},filtering:{state:r,clearedValue:{athlete:"",sport:"",gold:"",country:"",year:""}},selecting:{state:l,rowKeyGetter:n=>n.id,showDefault:!0,rowCheckboxDisabled:i}},columnConfig:m,rows:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:305,columnNumber:7},void 0)}};function x(u,o,p){const m=ee();return{...w,name:u,args:{...w.args,narrowPanel:o,menuWidth:p,confirm:!0,onApply:m},parameters:{screenshot:{keepState:!0,capture:"page"}},play:async({canvasElement:y})=>{var F,A;m.mockClear();const r=b(y.ownerDocument.body),l=async()=>{o?(await s.click(await r.findByLabelText("Дополнительные действия")),await s.click(await r.findByRole("option",{name:"Группировать"}))):await s.click(await r.findByRole("combobox",{name:/Группировать/})),await r.findByText("Сбросить все")},i=Q=>r.getByRole("option",{name:new RegExp(Q)});await ne(),await l();const n=r.getByRole("button",{name:"Отменить"}),f=r.getByRole("button",{name:"Применить"}),g=n.getBoundingClientRect(),e=f.getBoundingClientRect();t(Math.abs(g.width-e.width)).toBeLessThan(1);const a=i("Сбросить все");a.scrollIntoView({block:"nearest"}),await s.hover(a);const B=(A=(F=n.parentElement)==null?void 0:F.parentElement)==null?void 0:A.firstElementChild;if(!B)throw new Error("В меню группировки отсутствует разделитель");const R=B.getBoundingClientRect();t(R.top-a.getBoundingClientRect().bottom).toBeGreaterThan(0),t(R.top-a.getBoundingClientRect().bottom).toBeCloseTo(n.getBoundingClientRect().top-R.bottom,0),await s.unhover(a),p?(t(e.top).toBeGreaterThan(g.bottom),t(e.left).toBeCloseTo(g.left)):t(e.top).toBeCloseTo(g.top),await s.click(i("Sport")),await s.click(i("Country")),t(m).not.toHaveBeenCalled(),await s.click(r.getByRole("button",{name:"Применить"})),t(m).toHaveBeenCalledTimes(1),t(m).toHaveBeenLastCalledWith(["sport","country"]),await v(()=>t(r.queryByText("Сбросить все")).toBeNull()),await l(),await s.click(i("Сбросить все")),t(b(i("Country")).getByRole("checkbox")).not.toBeChecked(),o?(r.getByLabelText("Дополнительные действия").focus(),await s.tab(),t(r.getByRole("button",{name:"Отменить"})).toHaveFocus(),await s.keyboard("{Enter}")):await s.click(r.getByRole("button",{name:"Отменить"})),await v(()=>t(r.queryByText("Сбросить все")).toBeNull()),await l(),t(b(i("Country")).getByRole("checkbox")).toBeChecked(),await s.click(i("Sport")),await s.keyboard("{Escape}"),await v(()=>t(r.queryByText("Сбросить все")).toBeNull()),await l(),t(b(i("Sport")).getByRole("checkbox")).toBeChecked(),t(b(i("Country")).getByRole("checkbox")).toBeChecked(),t(m).toHaveBeenCalledTimes(1)}}}const G=x("Применение из списка",!1),h=x("Применение из подменю",!0),k=x("Группировка в подменю 160 px",!0,160);var L,I,N;w.parameters={...w.parameters,docs:{...(L=w.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
    menuWidth: {
      name: 'Ширина подменю, px',
      control: 'number'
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
    menuWidth,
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
        rightSideDropdownProps: {
          listWidth: menuWidth
        },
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
}`,...(N=(I=w.parameters)==null?void 0:I.docs)==null?void 0:N.source}}};var M,W,K;S.parameters={...S.parameters,docs:{...(M=S.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(K=(W=S.parameters)==null?void 0:W.docs)==null?void 0:K.source}}};var P,j,V;G.parameters={...G.parameters,docs:{...(P=G.parameters)==null?void 0:P.docs,source:{originalSource:"confirmGrouping('Применение из списка', false)",...(V=(j=G.parameters)==null?void 0:j.docs)==null?void 0:V.source}}};var Y,_,z;h.parameters={...h.parameters,docs:{...(Y=h.parameters)==null?void 0:Y.docs,source:{originalSource:"confirmGrouping('Применение из подменю', true)",...(z=(_=h.parameters)==null?void 0:_.docs)==null?void 0:z.source}}};var H,O,q;k.parameters={...k.parameters,docs:{...(H=k.parameters)==null?void 0:H.docs,source:{originalSource:"confirmGrouping('Группировка в подменю 160 px', true, 160)",...(q=(O=k.parameters)==null?void 0:O.docs)==null?void 0:q.source}}};const ae=["SimpleTable","MultipleFeaturesTable","ConfirmWide","ConfirmNarrow","ConfirmNarrowStacked"],ye=Object.freeze(Object.defineProperty({__proto__:null,ConfirmNarrow:h,ConfirmNarrowStacked:k,ConfirmWide:G,MultipleFeaturesTable:S,SimpleTable:w,__namedExportsOrder:ae,default:ue},Symbol.toStringTag,{value:"Module"}));export{ye as T};
