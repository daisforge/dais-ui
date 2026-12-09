import{r as l,j as C}from"./react-DYHuXpTF.js";import ee from"./DocStoryTemplate-DIXML4e2.js";import{s as U}from"./storySourceDoc-DI6d-aYW.js";import{f as ne,w as b,e as o,u as i,a as F}from"./index-Cg_e92qv.js";import{T as $}from"./TableCanvas-ieY8SubE.js";import{s as oe}from"./visual-helpers-C-Pr_G9t.js";import{a as re}from"./tableData-DKA5H0bF.js";import{aB as te}from"./@salutejs/plasma-icons-C_P_v-eY.js";const ue=re(42);function y(u){const{min:r=0,max:c=100}=u??{};return Math.floor(ue()*(c-r+1))+r}const x=["Swimming","Gymnastics","Speed Skating","Cross Country Skiing","Short-Track Speed Skating","Diving","Cycling","Biathlon","Alpine Skiing","Ski Jumping","Nordic Combined","Athletics","Table Tennis","Tennis","Synchronized Swimming","Shooting","Rowing","Fencing","Equestrian","Canoeing","Bobsleigh","Badminton","Archery","Wrestling","Weightlifting","Waterpolo","Wrestling","Weightlifting"],D=["United States","Russian Federation","United Kingdom","France","Belgium","Germany","China","Japan","Korean"],L=x.map(u=>["Mr. ","Ms. "][y({max:1})]+u);function X(){const u=[];for(let r=1;r<10001;r++)u.push({id:r,year:2015+y({max:3}),country:D[y({max:D.length-1})],sport:x[y({max:x.length-1})],athlete:L[y({max:L.length-1})],gold:y({max:5}),silver:y({max:5}),bronze:y({max:5})});return u.sort((r,c)=>c.country.localeCompare(r.country))}const ae={title:"Локальные компоненты/TableCanvas/RowsGrouping",tags:["!autodocs"],parameters:{docs:{page:ee,source:{type:"code"}}}},Q=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconRefresh } from '@daisforge/ui/icons';

`,S={decorators:[(u,{args:r})=>C.jsx(u,{},String(r.manyColumns))],args:{manyColumns:!1,narrowPanel:!1,confirm:!1},argTypes:{manyColumns:{name:"24 дополнительных столбца",control:"boolean"},confirm:{name:"Применение по кнопке",control:"boolean"},menuWidth:{name:"Ширина подменю, px",control:"number"},narrowPanel:{name:"Узкая панель",control:"boolean"}},...U({preCode:Q,previewSource:"shown"}),name:"Простая группировка",render:({manyColumns:u,narrowPanel:r,menuWidth:c,confirm:p,onApply:m})=>{const[t]=l.useState(X),s=l.useMemo(()=>u?Array.from({length:24},(n,a)=>2e3+a):[],[u]),g=l.useMemo(()=>t.map(n=>({...n,...Object.fromEntries(s.map(a=>[String(a),n.year===a?n.gold:0]))})),[t,s]),[e,d]=l.useState([]),f=l.useMemo(()=>[{key:"athlete",name:"Athlete",rowsGrouping:{columnGroupLabel:"Athlete"}},{key:"sport",name:"Sport",rowsGrouping:{columnGroupLabel:"Sport"}},{key:"country",name:"Country",rowsGrouping:{columnGroupLabel:"Country"}},{key:"year",name:"Year",rowsGrouping:{columnGroupLabel:"Year"}},{key:"gold",name:"Gold",rowsGrouping:{groupByColumn:!1,columnGroupLabel:"Gold",renderGroupCell({childRows:n}){return n.reduce((a,{gold:w})=>a+w,0).toString()}}},...s.map(n=>({key:String(n),name:String(n),rowsGrouping:{columnGroupLabel:`Золотые медали за ${n} год`}}))],[s]);return C.jsx($,{tableConfig:{containerStyle:{height:700,maxWidth:r?168:void 0},fullScreenEnabled:r,controlBlock:r?{rightSideDropdownProps:{listWidth:c},rightSideInner:[{text:"Сбросить группировку",contentLeft:C.jsx(te,{}),"aria-label":"Сбросить группировку",title:"Сбросить группировку",onClick:()=>d([])}]}:void 0,columnsControl:{enable:!0},rowsGrouping:{rowKeyGetter:n=>n.id,groupByState:[e,n=>{const a=typeof n=="function"?n(e):n;m==null||m(a),d(a)}],groupButton:{applyMode:p?"confirm":"instant",defaultCustomItems:[{value:"gold",label:"Gold as custom option"}]},groupedColumnProps:{width:350,renderCell:n=>n.parentGroupKey==="Russian Federation"?"Russia last lvl":n.parentGroupKey??"",rowsGrouping:{renderGroupCell(n){return n.groupKey==="Russian Federation"?"Russia":n.groupKey}}}}},columnConfig:f,rows:g})}},h={...U({preCode:Q,previewSource:"shown"}),name:"Комбинация с другими фичами",render:()=>{const[u]=l.useState(X),[r,c]=l.useState([]),p=l.useMemo(()=>[{key:"athlete",name:"Athlete",sortingType:"stringSort",rowsGrouping:{columnGroupLabel:"Athlete"},filtering:{component:"input",filter:"includes",valueInRow:e=>e.athlete,keyInFilterState:"athlete"}},{key:"sport",name:"Sport",sortingType:"stringSort",rowsGrouping:{columnGroupLabel:"Sport"},filtering:{component:"input",filter:"includes",valueInRow:e=>e.sport,keyInFilterState:"sport"}},{key:"country",name:"Country",sortingType:"stringSort",rowsGrouping:{columnGroupLabel:"Country"},filtering:{component:"input",filter:"startWith",valueInRow:e=>e.country,keyInFilterState:"country"}},{key:"year",name:"Year",sortingType:"numberSort",rowsGrouping:{columnGroupLabel:"Year"},filtering:{component:"input",filter:"startWith",valueInRow:e=>e.year,keyInFilterState:"year"}},{key:"gold",name:"Gold",sortingType:"numberSort",rowsGrouping:{columnGroupLabel:"Gold",renderGroupCell({childRows:e}){return String(e.reduce((d,{gold:f})=>d+f,0))}}}],[]),m=l.useState([]),t=l.useState({athlete:"",sport:"",gold:"",country:"",year:""}),s=l.useState(()=>new Set),g=e=>e.id===1;return C.jsx($,{tableConfig:{rowMarkers:{startIndex:1},columnsControl:{enable:!0},containerStyle:{height:700},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[r,c],groupedColumnProps:{name:C.jsx(C.Fragment,{children:"моя группировка"})}},resizableColumn:!0,sorting:{state:m},filtering:{state:t,clearedValue:{athlete:"",sport:"",gold:"",country:"",year:""}},selecting:{state:s,rowKeyGetter:e=>e.id,showDefault:!0,rowCheckboxDisabled:g}},columnConfig:p,rows:u})}};function A(u,r,c){const p=ne();return{...S,name:u,args:{...S.args,narrowPanel:r,menuWidth:c,confirm:!0,onApply:p},parameters:{screenshot:{keepState:!0,capture:"page"}},play:async({canvasElement:m})=>{var E,T;p.mockClear();const t=b(m.ownerDocument.body),s=()=>r?t.getByLabelText("Дополнительные действия"):t.getByRole("combobox",{name:/Группировать/}),g=async()=>{await i.click(s()),r&&await i.click(await t.findByRole("option",{name:"Группировать"})),await t.findByText("Сбросить все")},e=Z=>t.getByRole("option",{name:new RegExp(Z)});await oe(),await g();const d=t.getByRole("button",{name:"Отменить"}),f=t.getByRole("button",{name:"Применить"}),n=d.getBoundingClientRect(),a=f.getBoundingClientRect();o(Math.abs(n.width-a.width)).toBeLessThan(1);const w=e("Сбросить все");w.scrollIntoView({block:"nearest"}),await i.hover(w);const v=(T=(E=d.parentElement)==null?void 0:E.parentElement)==null?void 0:T.firstElementChild;if(!v)throw new Error("В меню группировки отсутствует разделитель");const R=v.getBoundingClientRect();o(R.top-w.getBoundingClientRect().bottom).toBeGreaterThan(0),o(R.top-w.getBoundingClientRect().bottom).toBeCloseTo(d.getBoundingClientRect().top-R.bottom,0),await i.unhover(w),c?(o(a.top).toBeGreaterThan(n.bottom),o(a.left).toBeCloseTo(n.left)):o(a.top).toBeCloseTo(n.top),await i.click(e("Sport")),await i.click(e("Country")),o(p).not.toHaveBeenCalled(),o(m.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0,cancelable:!0}))).toBe(!0),f.focus(),await i.keyboard("{Enter}"),o(p).toHaveBeenCalledTimes(1),o(p).toHaveBeenLastCalledWith(["sport","country"]),await F(()=>o(t.queryByText("Сбросить все")).toBeNull()),o(s()).toHaveFocus(),r||o(s()).toHaveAccessibleName("Группировать 2"),await g(),await i.click(e("Сбросить все")),o(b(e("Country")).getByRole("checkbox")).not.toBeChecked(),s().focus(),await i.tab(),o(t.getByRole("button",{name:"Отменить"})).toHaveFocus(),await i.keyboard("{Enter}"),await F(()=>o(t.queryByText("Сбросить все")).toBeNull()),o(s()).toHaveFocus(),await g(),o(b(e("Country")).getByRole("checkbox")).toBeChecked(),await i.click(e("Sport")),t.getByRole("button",{name:"Отменить"}).focus(),await i.keyboard("{Escape}"),await F(()=>o(t.queryByText("Сбросить все")).toBeNull()),o(s()).toHaveFocus(),await g(),o(b(e("Sport")).getByRole("checkbox")).toBeChecked(),o(b(e("Country")).getByRole("checkbox")).toBeChecked(),o(p).toHaveBeenCalledTimes(1)}}}const G=A("Применение из списка",!1),B=A("Применение из подменю",!0),k=A("Группировка в подменю 160 px",!0,160);var I,M,W;S.parameters={...S.parameters,docs:{...(I=S.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(W=(M=S.parameters)==null?void 0:M.docs)==null?void 0:W.source}}};var K,j,N;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(N=(j=h.parameters)==null?void 0:j.docs)==null?void 0:N.source}}};var P,H,Y;G.parameters={...G.parameters,docs:{...(P=G.parameters)==null?void 0:P.docs,source:{originalSource:"confirmGrouping('Применение из списка', false)",...(Y=(H=G.parameters)==null?void 0:H.docs)==null?void 0:Y.source}}};var _,z,O;B.parameters={...B.parameters,docs:{...(_=B.parameters)==null?void 0:_.docs,source:{originalSource:"confirmGrouping('Применение из подменю', true)",...(O=(z=B.parameters)==null?void 0:z.docs)==null?void 0:O.source}}};var q,V,J;k.parameters={...k.parameters,docs:{...(q=k.parameters)==null?void 0:q.docs,source:{originalSource:"confirmGrouping('Группировка в подменю 160 px', true, 160)",...(J=(V=k.parameters)==null?void 0:V.docs)==null?void 0:J.source}}};const se=["SimpleTable","MultipleFeaturesTable","ConfirmWide","ConfirmNarrow","ConfirmNarrowStacked"],we=Object.freeze(Object.defineProperty({__proto__:null,ConfirmNarrow:B,ConfirmNarrowStacked:k,ConfirmWide:G,MultipleFeaturesTable:h,SimpleTable:S,__namedExportsOrder:se,default:ae},Symbol.toStringTag,{value:"Module"}));export{we as T};
