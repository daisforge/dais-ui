import{r as l,b}from"./react-UEdzNlUe.js";import ee from"./DocStoryTemplate-CzjjSaGI.js";import{s as U}from"./storySourceDoc-DI6d-aYW.js";import{b as ne,w as S,e as o,u as i,a as v}from"./index-Dgmteq0e.js";import{T as $}from"./TableCanvas-ohd4pqze.js";import{s as oe}from"./visual-helpers-CpY530oS.js";import{a as re}from"./tableData-DKA5H0bF.js";import{aC as te}from"./@salutejs/plasma-icons-CnF5H68z.js";const ue=re(42);function y(u){const{min:r=0,max:c=100}=u??{};return Math.floor(ue()*(c-r+1))+r}const T=["Swimming","Gymnastics","Speed Skating","Cross Country Skiing","Short-Track Speed Skating","Diving","Cycling","Biathlon","Alpine Skiing","Ski Jumping","Nordic Combined","Athletics","Table Tennis","Tennis","Synchronized Swimming","Shooting","Rowing","Fencing","Equestrian","Canoeing","Bobsleigh","Badminton","Archery","Wrestling","Weightlifting","Waterpolo","Wrestling","Weightlifting"],D=["United States","Russian Federation","United Kingdom","France","Belgium","Germany","China","Japan","Korean"],L=T.map(u=>["Mr. ","Ms. "][y({max:1})]+u);function X(){const u=[];for(let r=1;r<10001;r++)u.push({id:r,year:2015+y({max:3}),country:D[y({max:D.length-1})],sport:T[y({max:T.length-1})],athlete:L[y({max:L.length-1})],gold:y({max:5}),silver:y({max:5}),bronze:y({max:5})});return u.sort((r,c)=>c.country.localeCompare(r.country))}const ae={title:"Локальные компоненты/TableCanvas/RowsGrouping",tags:["!autodocs"],parameters:{docs:{page:ee,source:{type:"code"}}}},Q=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconRefresh } from '@daisforge/ui/icons';

`,f={decorators:[(u,{args:r})=>b.jsxDEV(u,{},String(r.manyColumns),!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:43,columnNumber:37},void 0)],args:{manyColumns:!1,narrowPanel:!1,confirm:!1},argTypes:{manyColumns:{name:"24 дополнительных столбца",control:"boolean"},confirm:{name:"Применение по кнопке",control:"boolean"},menuWidth:{name:"Ширина подменю, px",control:"number"},narrowPanel:{name:"Узкая панель",control:"boolean"}},...U({preCode:Q,previewSource:"shown"}),name:"Простая группировка",render:({manyColumns:u,narrowPanel:r,menuWidth:c,confirm:p,onApply:m})=>{const[t]=l.useState(X),s=l.useMemo(()=>u?Array.from({length:24},(n,a)=>2e3+a):[],[u]),g=l.useMemo(()=>t.map(n=>({...n,...Object.fromEntries(s.map(a=>[String(a),n.year===a?n.gold:0]))})),[t,s]),[e,d]=l.useState([]),C=l.useMemo(()=>[{key:"athlete",name:"Athlete",rowsGrouping:{columnGroupLabel:"Athlete"}},{key:"sport",name:"Sport",rowsGrouping:{columnGroupLabel:"Sport"}},{key:"country",name:"Country",rowsGrouping:{columnGroupLabel:"Country"}},{key:"year",name:"Year",rowsGrouping:{columnGroupLabel:"Year"}},{key:"gold",name:"Gold",rowsGrouping:{groupByColumn:!1,columnGroupLabel:"Gold",renderGroupCell({childRows:n}){return n.reduce((a,{gold:w})=>a+w,0).toString()}}},...s.map(n=>({key:String(n),name:String(n),rowsGrouping:{columnGroupLabel:`Золотые медали за ${n} год`}}))],[s]);return b.jsxDEV($,{tableConfig:{containerStyle:{height:700,maxWidth:r?168:void 0},fullScreenEnabled:r,controlBlock:r?{rightSideDropdownProps:{listWidth:c},rightSideInner:[{text:"Сбросить группировку",contentLeft:b.jsxDEV(te,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:148,columnNumber:34},void 0),"aria-label":"Сбросить группировку",title:"Сбросить группировку",onClick:()=>d([])}]}:void 0,columnsControl:{enable:!0},rowsGrouping:{rowKeyGetter:n=>n.id,groupByState:[e,n=>{const a=typeof n=="function"?n(e):n;m==null||m(a),d(a)}],groupButton:{applyMode:p?"confirm":"instant",defaultCustomItems:[{value:"gold",label:"Gold as custom option"}]},groupedColumnProps:{width:350,renderCell:n=>n.parentGroupKey==="Russian Federation"?"Russia last lvl":n.parentGroupKey??"",rowsGrouping:{renderGroupCell(n){return n.groupKey==="Russian Federation"?"Russia":n.groupKey}}}}},columnConfig:C,rows:g},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:135,columnNumber:7},void 0)}},G={...U({preCode:Q,previewSource:"shown"}),name:"Комбинация с другими фичами",render:()=>{const[u]=l.useState(X),[r,c]=l.useState([]),p=l.useMemo(()=>[{key:"athlete",name:"Athlete",sortingType:"stringSort",rowsGrouping:{columnGroupLabel:"Athlete"},filtering:{component:"input",filter:"includes",valueInRow:e=>e.athlete,keyInFilterState:"athlete"}},{key:"sport",name:"Sport",sortingType:"stringSort",rowsGrouping:{columnGroupLabel:"Sport"},filtering:{component:"input",filter:"includes",valueInRow:e=>e.sport,keyInFilterState:"sport"}},{key:"country",name:"Country",sortingType:"stringSort",rowsGrouping:{columnGroupLabel:"Country"},filtering:{component:"input",filter:"startWith",valueInRow:e=>e.country,keyInFilterState:"country"}},{key:"year",name:"Year",sortingType:"numberSort",rowsGrouping:{columnGroupLabel:"Year"},filtering:{component:"input",filter:"startWith",valueInRow:e=>e.year,keyInFilterState:"year"}},{key:"gold",name:"Gold",sortingType:"numberSort",rowsGrouping:{columnGroupLabel:"Gold",renderGroupCell({childRows:e}){return String(e.reduce((d,{gold:C})=>d+C,0))}}}],[]),m=l.useState([]),t=l.useState({athlete:"",sport:"",gold:"",country:"",year:""}),s=l.useState(()=>new Set),g=e=>e.id===1;return b.jsxDEV($,{tableConfig:{rowMarkers:{startIndex:1},columnsControl:{enable:!0},containerStyle:{height:700},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[r,c],groupedColumnProps:{name:b.jsxDEV(b.Fragment,{children:"моя группировка"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:318,columnNumber:21},void 0)}},resizableColumn:!0,sorting:{state:m},filtering:{state:t,clearedValue:{athlete:"",sport:"",gold:"",country:"",year:""}},selecting:{state:s,rowKeyGetter:e=>e.id,showDefault:!0,rowCheckboxDisabled:g}},columnConfig:p,rows:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx",lineNumber:305,columnNumber:7},void 0)}};function F(u,r,c){const p=ne();return{...f,name:u,args:{...f.args,narrowPanel:r,menuWidth:c,confirm:!0,onApply:p},parameters:{screenshot:{keepState:!0,capture:"page"}},play:async({canvasElement:m})=>{var E,A;p.mockClear();const t=S(m.ownerDocument.body),s=()=>r?t.getByLabelText("Дополнительные действия"):t.getByRole("combobox",{name:/Группировать/}),g=async()=>{await i.click(s()),r&&await i.click(await t.findByRole("option",{name:"Группировать"})),await t.findByText("Сбросить все")},e=Z=>t.getByRole("option",{name:new RegExp(Z)});await oe(),await g();const d=t.getByRole("button",{name:"Отменить"}),C=t.getByRole("button",{name:"Применить"}),n=d.getBoundingClientRect(),a=C.getBoundingClientRect();o(Math.abs(n.width-a.width)).toBeLessThan(1);const w=e("Сбросить все");w.scrollIntoView({block:"nearest"}),await i.hover(w);const x=(A=(E=d.parentElement)==null?void 0:E.parentElement)==null?void 0:A.firstElementChild;if(!x)throw new Error("В меню группировки отсутствует разделитель");const R=x.getBoundingClientRect();o(R.top-w.getBoundingClientRect().bottom).toBeGreaterThan(0),o(R.top-w.getBoundingClientRect().bottom).toBeCloseTo(d.getBoundingClientRect().top-R.bottom,0),await i.unhover(w),c?(o(a.top).toBeGreaterThan(n.bottom),o(a.left).toBeCloseTo(n.left)):o(a.top).toBeCloseTo(n.top),await i.click(e("Sport")),await i.click(e("Country")),o(p).not.toHaveBeenCalled(),o(m.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0,cancelable:!0}))).toBe(!0),C.focus(),await i.keyboard("{Enter}"),o(p).toHaveBeenCalledTimes(1),o(p).toHaveBeenLastCalledWith(["sport","country"]),await v(()=>o(t.queryByText("Сбросить все")).toBeNull()),o(s()).toHaveFocus(),r||o(s()).toHaveAccessibleName("Группировать 2"),await g(),await i.click(e("Сбросить все")),o(S(e("Country")).getByRole("checkbox")).not.toBeChecked(),s().focus(),await i.tab(),o(t.getByRole("button",{name:"Отменить"})).toHaveFocus(),await i.keyboard("{Enter}"),await v(()=>o(t.queryByText("Сбросить все")).toBeNull()),o(s()).toHaveFocus(),await g(),o(S(e("Country")).getByRole("checkbox")).toBeChecked(),await i.click(e("Sport")),t.getByRole("button",{name:"Отменить"}).focus(),await i.keyboard("{Escape}"),await v(()=>o(t.queryByText("Сбросить все")).toBeNull()),o(s()).toHaveFocus(),await g(),o(S(e("Sport")).getByRole("checkbox")).toBeChecked(),o(S(e("Country")).getByRole("checkbox")).toBeChecked(),o(p).toHaveBeenCalledTimes(1)}}}const h=F("Применение из списка",!1),k=F("Применение из подменю",!0),B=F("Группировка в подменю 160 px",!0,160);var I,N,M;f.parameters={...f.parameters,docs:{...(I=f.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(M=(N=f.parameters)==null?void 0:N.docs)==null?void 0:M.source}}};var W,K,j;G.parameters={...G.parameters,docs:{...(W=G.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
}`,...(j=(K=G.parameters)==null?void 0:K.docs)==null?void 0:j.source}}};var P,H,V;h.parameters={...h.parameters,docs:{...(P=h.parameters)==null?void 0:P.docs,source:{originalSource:"confirmGrouping('Применение из списка', false)",...(V=(H=h.parameters)==null?void 0:H.docs)==null?void 0:V.source}}};var Y,_,z;k.parameters={...k.parameters,docs:{...(Y=k.parameters)==null?void 0:Y.docs,source:{originalSource:"confirmGrouping('Применение из подменю', true)",...(z=(_=k.parameters)==null?void 0:_.docs)==null?void 0:z.source}}};var O,q,J;B.parameters={...B.parameters,docs:{...(O=B.parameters)==null?void 0:O.docs,source:{originalSource:"confirmGrouping('Группировка в подменю 160 px', true, 160)",...(J=(q=B.parameters)==null?void 0:q.docs)==null?void 0:J.source}}};const se=["SimpleTable","MultipleFeaturesTable","ConfirmWide","ConfirmNarrow","ConfirmNarrowStacked"],we=Object.freeze(Object.defineProperty({__proto__:null,ConfirmNarrow:k,ConfirmNarrowStacked:B,ConfirmWide:h,MultipleFeaturesTable:G,SimpleTable:f,__namedExportsOrder:se,default:ae},Symbol.toStringTag,{value:"Module"}));export{we as T};
