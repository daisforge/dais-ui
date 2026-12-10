import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{c as a,f as o}from"./tableData-DMob1pHF.js";import{Yg as s}from"./@salutejs/plasma-icons-BIC8r9jc.js";import{n as c}from"./icons-Dtx8oAa2.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-nSBAJr5N.js";import{i as p,r as m}from"./TableCanvas-KeckStVW.js";import{n as h,t as g}from"./visual-helpers-DNC6ew7i.js";function _(){let e=a(42),t=t=>{let{min:n=0,max:r=100}=t??{};return Math.floor(e()*(r-n+1))+n},n=v.map(e=>[`Mr. `,`Ms. `][t({max:1})]+e),r=[];for(let e=1;e<10001;e++)r.push({id:e,year:2015+t({max:3}),country:y[t({max:y.length-1})],sport:v[t({max:v.length-1})],athlete:n[t({max:n.length-1})],gold:t({max:5}),silver:t({max:5}),bronze:t({max:5})});return r.sort((e,t)=>t.country.localeCompare(e.country))}var v,y;function b(){return(b=e((()=>{o(),v=`Swimming.Gymnastics.Speed Skating.Cross Country Skiing.Short-Track Speed Skating.Diving.Cycling.Biathlon.Alpine Skiing.Ski Jumping.Nordic Combined.Athletics.Table Tennis.Tennis.Synchronized Swimming.Shooting.Rowing.Fencing.Equestrian.Canoeing.Bobsleigh.Badminton.Archery.Wrestling.Weightlifting.Waterpolo.Wrestling.Weightlifting`.split(`.`),y=[`United States`,`Russian Federation`,`United Kingdom`,`France`,`Belgium`,`Germany`,`China`,`Japan`,`Korean`]})))()}var x=n({ConfirmNarrow:()=>F,ConfirmNarrowStacked:()=>I,ConfirmWide:()=>P,MultipleFeaturesTable:()=>N,SimpleTable:()=>M,__namedExportsOrder:()=>L,default:()=>A});function S(e,t,n){let r=E();return{...M,name:e,args:{...M.args,narrowPanel:t,menuWidth:n,confirm:!0,onApply:r},parameters:{screenshot:{keepState:!0,capture:`page`}},play:async({canvasElement:e})=>{r.mockClear();let i=k(e.ownerDocument.body),a=()=>t?i.getByLabelText(`Дополнительные действия`):i.getByRole(`combobox`,{name:/Группировать/}),o=async()=>{await D.click(a()),t&&await D.click(await i.findByRole(`option`,{name:`Группировать`})),await i.findByText(`Сбросить все`)},s=e=>i.getByRole(`option`,{name:new RegExp(e)});await h(),await o();let c=i.getByRole(`button`,{name:`Отменить`}),l=i.getByRole(`button`,{name:`Применить`}),u=c.getBoundingClientRect(),d=l.getBoundingClientRect();T(Math.abs(u.width-d.width)).toBeLessThan(1);let f=s(`Сбросить все`);f.scrollIntoView({block:`nearest`}),await D.hover(f);let p=c.parentElement?.parentElement?.firstElementChild;if(!p)throw Error(`В меню группировки отсутствует разделитель`);let m=p.getBoundingClientRect();T(m.top-f.getBoundingClientRect().bottom).toBeGreaterThan(0),T(m.top-f.getBoundingClientRect().bottom).toBeCloseTo(c.getBoundingClientRect().top-m.bottom,0),await D.unhover(f),n?(T(d.top).toBeGreaterThan(u.bottom),T(d.left).toBeCloseTo(u.left)):T(d.top).toBeCloseTo(u.top),await D.click(s(`Sport`)),await D.click(s(`Country`)),T(r).not.toHaveBeenCalled(),T(e.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,bubbles:!0,cancelable:!0}))).toBe(!0),l.focus(),await D.keyboard(`{Enter}`),T(r).toHaveBeenCalledTimes(1),T(r).toHaveBeenLastCalledWith([`sport`,`country`]),await O(()=>T(i.queryByText(`Сбросить все`)).toBeNull()),T(a()).toHaveFocus(),t||T(a()).toHaveAccessibleName(`Группировать 2`),await o(),await D.click(s(`Сбросить все`)),T(k(s(`Country`)).getByRole(`checkbox`)).not.toBeChecked(),a().focus(),await D.tab(),T(i.getByRole(`button`,{name:`Отменить`})).toHaveFocus(),await D.keyboard(`{Enter}`),await O(()=>T(i.queryByText(`Сбросить все`)).toBeNull()),T(a()).toHaveFocus(),await o(),T(k(s(`Country`)).getByRole(`checkbox`)).toBeChecked(),await D.click(s(`Sport`)),i.getByRole(`button`,{name:`Отменить`}).focus(),await D.keyboard(`{Escape}`),await O(()=>T(i.queryByText(`Сбросить все`)).toBeNull()),T(a()).toHaveFocus(),await o(),T(k(s(`Sport`)).getByRole(`checkbox`)).toBeChecked(),T(k(s(`Country`)).getByRole(`checkbox`)).toBeChecked(),T(r).toHaveBeenCalledTimes(1)}}}var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{d(),u(),p(),c(),C=t(r(),1),g(),b(),w=i(),{expect:T,fn:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={title:`Локальные компоненты/TableCanvas/RowsGrouping`,tags:[`!autodocs`],parameters:{docs:{page:f,source:{type:`code`}}}},j=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconRefresh } from '@daisforge/ui/icons';

`,M={decorators:[(e,{args:t})=>(0,w.jsx)(e,{},String(t.manyColumns))],args:{manyColumns:!1,narrowPanel:!1,confirm:!1},argTypes:{manyColumns:{name:`24 дополнительных столбца`,control:`boolean`},confirm:{name:`Применение по кнопке`,control:`boolean`},menuWidth:{name:`Ширина подменю, px`,control:`number`},narrowPanel:{name:`Узкая панель`,control:`boolean`}},...l({preCode:j,previewSource:`shown`}),name:`Простая группировка`,render:({manyColumns:e,narrowPanel:t,menuWidth:n,confirm:r,onApply:i})=>{let[a]=(0,C.useState)(_),o=(0,C.useMemo)(()=>e?Array.from({length:24},(e,t)=>2e3+t):[],[e]),c=(0,C.useMemo)(()=>a.map(e=>({...e,...Object.fromEntries(o.map(t=>[String(t),e.year===t?e.gold:0]))})),[a,o]),[l,u]=(0,C.useState)([]),d=(0,C.useMemo)(()=>[{key:`athlete`,name:`Athlete`,rowsGrouping:{columnGroupLabel:`Athlete`}},{key:`sport`,name:`Sport`,rowsGrouping:{columnGroupLabel:`Sport`}},{key:`country`,name:`Country`,rowsGrouping:{columnGroupLabel:`Country`}},{key:`year`,name:`Year`,rowsGrouping:{columnGroupLabel:`Year`}},{key:`gold`,name:`Gold`,rowsGrouping:{groupByColumn:!1,columnGroupLabel:`Gold`,renderGroupCell({childRows:e}){return e.reduce((e,{gold:t})=>e+t,0).toString()}}},...o.map(e=>({key:String(e),name:String(e),rowsGrouping:{columnGroupLabel:`Золотые медали за ${e} год`}}))],[o]);return(0,w.jsx)(m,{tableConfig:{containerStyle:{height:700,maxWidth:t?168:void 0},fullScreenEnabled:t,controlBlock:t?{rightSideDropdownProps:{listWidth:n},rightSideInner:[{text:`Сбросить группировку`,contentLeft:(0,w.jsx)(s,{}),"aria-label":`Сбросить группировку`,title:`Сбросить группировку`,onClick:()=>u([])}]}:void 0,columnsControl:{enable:!0},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[l,e=>{let t=typeof e==`function`?e(l):e;i?.(t),u(t)}],groupButton:{applyMode:r?`confirm`:`instant`,defaultCustomItems:[{value:`gold`,label:`Gold as custom option`}]},groupedColumnProps:{width:350,renderCell:e=>e.parentGroupKey===`Russian Federation`?`Russia last lvl`:e.parentGroupKey??``,rowsGrouping:{renderGroupCell(e){return e.groupKey===`Russian Federation`?`Russia`:e.groupKey}}}}},columnConfig:d,rows:c})}},N={...l({preCode:j,previewSource:`shown`}),name:`Комбинация с другими фичами`,render:()=>{let[e]=(0,C.useState)(_),[t,n]=(0,C.useState)([]),r=(0,C.useMemo)(()=>[{key:`athlete`,name:`Athlete`,sortingType:`stringSort`,rowsGrouping:{columnGroupLabel:`Athlete`},filtering:{component:`input`,filter:`includes`,valueInRow:e=>e.athlete,keyInFilterState:`athlete`}},{key:`sport`,name:`Sport`,sortingType:`stringSort`,rowsGrouping:{columnGroupLabel:`Sport`},filtering:{component:`input`,filter:`includes`,valueInRow:e=>e.sport,keyInFilterState:`sport`}},{key:`country`,name:`Country`,sortingType:`stringSort`,rowsGrouping:{columnGroupLabel:`Country`},filtering:{component:`input`,filter:`startWith`,valueInRow:e=>e.country,keyInFilterState:`country`}},{key:`year`,name:`Year`,sortingType:`numberSort`,rowsGrouping:{columnGroupLabel:`Year`},filtering:{component:`input`,filter:`startWith`,valueInRow:e=>e.year,keyInFilterState:`year`}},{key:`gold`,name:`Gold`,sortingType:`numberSort`,rowsGrouping:{columnGroupLabel:`Gold`,renderGroupCell({childRows:e}){return String(e.reduce((e,{gold:t})=>e+t,0))}}}],[]),i=(0,C.useState)([]),a=(0,C.useState)({athlete:``,sport:``,gold:``,country:``,year:``}),o=(0,C.useState)(()=>new Set);return(0,w.jsx)(m,{tableConfig:{rowMarkers:{startIndex:1},columnsControl:{enable:!0},containerStyle:{height:700},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[t,n],groupedColumnProps:{name:(0,w.jsx)(w.Fragment,{children:`моя группировка`})}},resizableColumn:!0,sorting:{state:i},filtering:{state:a,clearedValue:{athlete:``,sport:``,gold:``,country:``,year:``}},selecting:{state:o,rowKeyGetter:e=>e.id,showDefault:!0,rowCheckboxDisabled:e=>e.id===1}},columnConfig:r,rows:e})}},P=S(`Применение из списка`,!1),F=S(`Применение из подменю`,!0),I=S(`Группировка в подменю 160 px`,!0,160),L=[`SimpleTable`,`MultipleFeaturesTable`,`ConfirmWide`,`ConfirmNarrow`,`ConfirmNarrowStacked`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`confirmGrouping('Применение из списка', false)`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`confirmGrouping('Применение из подменю', true)`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`confirmGrouping('Группировка в подменю 160 px', true, 160)`,...I.parameters?.docs?.source}}}})))()}export{R as n,x as t};