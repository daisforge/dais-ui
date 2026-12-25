import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{tm as s}from"./@salutejs/plasma-icons-BwmVxv9d.js";import{n as c}from"./icons-CmIAIhBl.js";import{n as l,t as u}from"./Switch-By291OYs.js";import{n as d,t as f}from"./Select-DqT1k0YF.js";import{n as p,t as m}from"./storySourceDoc-CZAtbknf.js";import{n as h,t as g}from"./DocStoryTemplate-r8_qCZeF.js";import{i as _,r as v}from"./TableCanvas-_ivZxqtv.js";var y=n({Appearance:()=>D,__namedExportsOrder:()=>O,default:()=>S}),b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{a(),h(),m(),d(),l(),_(),c(),b=t(r(),1),x=i(),S={title:`Organisms/TableCanvas/Appearance`,tags:[`!autodocs`],parameters:{docs:{page:g}}},C=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

// «Чистый» вид и зебра включаются в tableConfig.appearance:
// appearance: { variant: 'clean', zebra: true }
`,w=[{label:`row`,value:`row`},{label:`disabled`,value:`disabled`}],T=[{label:`range-cell`,value:`range-cell`},{label:`multi-range-cell`,value:`multi-range-cell`},{label:`cell`,value:`cell`},{label:`disabled`,value:`disabled`}],E=15,D={...p({preCode:C,previewSource:`shown`}),name:`Чистый вид и зебра (прототип)`,render:()=>{let[e,t]=(0,b.useState)(o),[n,r]=(0,b.useState)(`clean`),[i,a]=(0,b.useState)(!0),[c,l]=(0,b.useState)(`row`),[d,p]=(0,b.useState)(`range-cell`),[m,h]=(0,b.useState)(!0),[g,_]=(0,b.useState)(!0),[y,S]=(0,b.useState)(!0),[C,D]=(0,b.useState)(!0),[O,k]=(0,b.useState)(!0),A=(0,b.useCallback)(e=>O?{minWidth:e}:{width:e},[O]),[j,M]=(0,b.useState)(1),[N,P]=(0,b.useState)(E),F=(0,b.useCallback)(e=>e.row.values.find(t=>t.columnId===e.column.key)?.value??``,[]),I=(0,b.useMemo)(()=>({id:{key:`id`,name:`ID`,...A(90),sortingType:`numberSort`,resizable:!0,renderSummaryCell:F},task:{key:`task`,name:`Title`,...A(220),sortingType:`stringSort`,resizable:!0,editingCell:{component:`inputString`},renderSummaryCell:F},priority:{key:`priority`,name:`Priority`,...A(140),sortingType:`stringSort`,resizable:!0,filtering:{component:`select`,selectOptions:{type:`constant`,options:[{value:`All`,text:`All`},{value:`High`,text:`High`},{value:`Critical`,text:`Critical`},{value:`Medium`,text:`Medium`},{value:`Low`,text:`Low`}]},keyInFilterState:`priority`,valueInRow:e=>e.priority,filter:{typeOfValue:`single`,filteringType:(e,t)=>e===`All`||t===e}}},issueType:{key:`issueType`,name:`Issue Type`,...A(150),sortingType:`stringSort`,resizable:!0,filtering:{component:`select`,selectOptions:{type:`constant`,options:[{value:`Bug`,text:`Bug`},{value:`Improvement`,text:`Improvement`},{value:`Epic`,text:`Epic`},{value:`Story`,text:`Story`}]},keyInFilterState:`issueType`,valueInRow:e=>e.issueType,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e.length||e.some(e=>e===t)}}},developer:{key:`developer`,name:`Developer`,...A(180),sortingType:`stringSort`,resizable:!0,editingCell:{component:`inputString`},filtering:{component:`input`,keyInFilterState:`developer`,valueInRow:e=>e.developer,filter:`startWith`}},complete:{key:`complete`,name:`% Complete`,...A(140),sortingType:`numberSort`,resizable:!0,editingCell:{component:`inputString`}}}),[F,A]),L=(0,b.useMemo)(()=>C?[I.id,I.task,{key:`params`,name:`Параметры`,children:[I.priority,I.issueType]},{key:`progress`,name:`Выполнение`,children:[I.developer,I.complete]}]:[I.id,I.task,I.priority,I.issueType,I.developer,I.complete],[I,C]),R=(0,b.useState)({priority:`All`,issueType:[`Bug`,`Story`,`Epic`,`Improvement`],developer:``,globalFilter:``}),z=(0,b.useState)([]),B=(0,b.useState)(()=>new Set),V=(0,b.useCallback)(e=>`${e.id}`,[]),H=(0,b.useMemo)(()=>[{type:`bottom`,values:[{columnId:`id`,value:`Итого`},{columnId:`task`,value:`Всего задач: ${e.length}`}]}],[e]);return(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`,alignItems:`flex-end`,marginBottom:12},children:[(0,x.jsx)(f,{label:`cellsSelection.mode`,value:d,onChange:e=>p(e),items:T,style:{width:200}}),(0,x.jsx)(f,{label:`highlightActiveType`,value:c,onChange:e=>l(e),items:w,style:{width:180}})]}),(0,x.jsxs)(`div`,{style:{display:`flex`,gap:16,flexWrap:`wrap`,marginBottom:12},children:[(0,x.jsx)(u,{label:`appearance.variant = 'clean'`,checked:n===`clean`,onChange:()=>r(e=>e===`clean`?`default`:`clean`)}),(0,x.jsx)(u,{label:`appearance.zebra`,checked:i,onChange:()=>a(e=>!e)}),(0,x.jsx)(u,{label:`Блок управления`,checked:g,onChange:()=>_(e=>!e)}),(0,x.jsx)(u,{label:`Пагинация`,checked:m,onChange:()=>h(e=>!e)}),(0,x.jsx)(u,{label:`Итоговая строка`,checked:y,onChange:()=>S(e=>!e)}),(0,x.jsx)(u,{label:`Группировка шапки`,checked:C,onChange:()=>D(e=>!e)}),(0,x.jsx)(u,{label:`Колонки на всю ширину`,checked:O,onChange:()=>k(e=>!e)})]}),(0,x.jsx)(v,{tableConfig:{appearance:{variant:n,zebra:i},containerStyle:{height:`80vh`},fullScreenEnabled:!0,resizableColumn:!0,editing:{emptyCellPlaceholder:!0,onRowsChange:t,rowKeyGetter:V},rowSize:{default:`big`,showInControl:!0},cellsSelection:{mode:d},highlightActiveType:c,searching:{enabled:!0,debounceDelay:400},summaryRows:{showDefault:y,showInControl:!0},columnsControl:{enable:!0,hiding:!0,pinning:!0,reorderingAside:!0,reorderingHeader:!0,pinnedDefault:[`id`]},rowMarkers:{startIndex:1},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},...m&&{pagination:{value:j,perPage:N,count:e.length,onChangePageValue(e,t){M(e??1),t()},onChange(e,t,n){M(t!==void 0&&t!==N?1:e??1),P(t??N),n()}}},controlBlock:{show:g,rightSideInner:[{text:`Скачать`,contentLeft:(0,x.jsx)(s,{color:`inherit`}),"data-test-id":`download`}],massActionPanel:{buttons:[{type:`button`,view:`secondary`,text:`Действие`,contentLeft:(0,x.jsx)(s,{color:`inherit`}),"data-test-id":`mass-action`}]}},filtering:{state:R,filtersInfo:{priority:{label:`Priority`,clearedValue:`All`},issueType:{label:`Issue Type`,clearedValue:[]},developer:{label:`Developer`,clearedValue:``},globalFilter:{label:`Global filter`,clearedValue:``}}},selecting:{state:B,rowKeyGetter:V,showDefault:!0},sorting:{state:z}},columnConfig:L,rows:e,bottomSummaryRows:H},O?`fill`:`fixed`)]})}},O=[`Appearance`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Чистый вид и зебра (прототип)',
  render: () => {
    const [rows, setRows] = useState(createRows);
    const [variant, setVariant] = useState<AppearanceVariant>('clean');
    const [zebra, setZebra] = useState(true);
    const [highlightActiveType, setHighlightActiveType] = useState<HighlightActiveType>('row');
    const [selectionMode, setSelectionMode] = useState<CellsSelectionMode>('range-cell');
    const [showPagination, setShowPagination] = useState(true);
    const [showControlBlock, setShowControlBlock] = useState(true);
    const [showSummaryRow, setShowSummaryRow] = useState(true);
    const [showColumnsGrouping, setShowColumnsGrouping] = useState(true);
    const [fillWidth, setFillWidth] = useState(true);

    // Колонка без width получает grow и растягивается: таблица сначала
    // подбирает ширину по содержимому, затем один раз делит остаток места
    // поровну. Число становится нижней границей ширины. С fillWidth=false
    // ширина фиксированная, справа остаётся пустое место.
    const columnWidth = useCallback((px: number) => fillWidth ? {
      minWidth: px
    } : {
      width: px
    }, [fillWidth]);
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(PER_PAGE);
    const renderSummaryCell = useCallback((props: SummaryCellInfoGlideInstance<Row, TSummaryRowData>) => props.row.values.find(el => el.columnId === props.column.key)?.value ?? '', []);

    // Листовые колонки одни и те же, группировка лишь оборачивает их в
    // верхний уровень шапки.
    const leafColumns = useMemo<Record<LeafColumnKey, ColumnConfig<Row, TSummaryRowData>>>(() => ({
      id: {
        key: 'id',
        name: 'ID',
        ...columnWidth(90),
        sortingType: 'numberSort',
        resizable: true,
        renderSummaryCell
      },
      task: {
        key: 'task',
        name: 'Title',
        ...columnWidth(220),
        sortingType: 'stringSort',
        resizable: true,
        editingCell: {
          component: 'inputString'
        },
        renderSummaryCell
      },
      priority: {
        key: 'priority',
        name: 'Priority',
        ...columnWidth(140),
        sortingType: 'stringSort',
        resizable: true,
        filtering: {
          component: 'select',
          selectOptions: {
            type: 'constant',
            options: [{
              value: 'All',
              text: 'All'
            }, {
              value: 'High',
              text: 'High'
            }, {
              value: 'Critical',
              text: 'Critical'
            }, {
              value: 'Medium',
              text: 'Medium'
            }, {
              value: 'Low',
              text: 'Low'
            }]
          },
          keyInFilterState: 'priority',
          valueInRow: r => r.priority,
          filter: {
            typeOfValue: 'single',
            filteringType: (fv, rv) => fv !== 'All' ? rv === fv : true
          }
        }
      },
      issueType: {
        key: 'issueType',
        name: 'Issue Type',
        ...columnWidth(150),
        sortingType: 'stringSort',
        resizable: true,
        filtering: {
          component: 'select',
          selectOptions: {
            type: 'constant',
            options: [{
              value: 'Bug',
              text: 'Bug'
            }, {
              value: 'Improvement',
              text: 'Improvement'
            }, {
              value: 'Epic',
              text: 'Epic'
            }, {
              value: 'Story',
              text: 'Story'
            }]
          },
          keyInFilterState: 'issueType',
          valueInRow: r => r.issueType,
          filter: {
            typeOfValue: 'multiple',
            filteringType: (fv, rv) => !fv.length || fv.some(fvCurr => fvCurr === rv)
          }
        }
      },
      developer: {
        key: 'developer',
        name: 'Developer',
        ...columnWidth(180),
        sortingType: 'stringSort',
        resizable: true,
        editingCell: {
          component: 'inputString'
        },
        filtering: {
          component: 'input',
          keyInFilterState: 'developer',
          valueInRow: r => r.developer,
          filter: 'startWith'
        }
      },
      complete: {
        key: 'complete',
        name: '% Complete',
        ...columnWidth(140),
        sortingType: 'numberSort',
        resizable: true,
        editingCell: {
          component: 'inputString'
        }
      }
    }), [renderSummaryCell, columnWidth]);
    const columnConfig = useMemo<readonly ColumnConfig<Row, TSummaryRowData>[]>(() => showColumnsGrouping ? [leafColumns.id, leafColumns.task, {
      key: 'params',
      name: 'Параметры',
      children: [leafColumns.priority, leafColumns.issueType]
    }, {
      key: 'progress',
      name: 'Выполнение',
      children: [leafColumns.developer, leafColumns.complete]
    }] : [leafColumns.id, leafColumns.task, leafColumns.priority, leafColumns.issueType, leafColumns.developer, leafColumns.complete], [leafColumns, showColumnsGrouping]);

    // Фильтр по типу задачи задан сразу: так на стенде с самого начала видна
    // строка активных фильтров под блоком управления.
    const filteringStateAndSetter = useState({
      priority: 'All',
      issueType: ['Bug', 'Story', 'Epic', 'Improvement'],
      developer: '',
      globalFilter: ''
    });
    const sortingStateAndSetter = useState<readonly SortColumn[]>([]);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const rowKeyGetter = useCallback((r: Row) => \`\${r.id}\`, []);
    const bottomSummaryRows = useMemo<TSummaryRowData[]>(() => [{
      type: 'bottom',
      values: [{
        columnId: 'id',
        value: 'Итого'
      }, {
        columnId: 'task',
        value: \`Всего задач: \${rows.length}\`
      }]
    }], [rows]);
    return <div>
        <div style={{
        display: 'flex',
        gap: 12,
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        marginBottom: 12
      }}>
          <Select label="cellsSelection.mode" value={selectionMode} onChange={value => setSelectionMode(value as CellsSelectionMode)} items={SELECTION_MODE_OPTIONS} style={{
          width: 200
        }} />
          <Select label="highlightActiveType" value={highlightActiveType} onChange={value => setHighlightActiveType(value as HighlightActiveType)} items={HIGHLIGHT_ACTIVE_TYPE_OPTIONS} style={{
          width: 180
        }} />
        </div>
        <div style={{
        display: 'flex',
        gap: 16,
        flexWrap: 'wrap',
        marginBottom: 12
      }}>
          <Switch label="appearance.variant = 'clean'" checked={variant === 'clean'} onChange={() => setVariant(prev => prev === 'clean' ? 'default' : 'clean')} />
          <Switch label="appearance.zebra" checked={zebra} onChange={() => setZebra(prev => !prev)} />
          <Switch label="Блок управления" checked={showControlBlock} onChange={() => setShowControlBlock(prev => !prev)} />
          <Switch label="Пагинация" checked={showPagination} onChange={() => setShowPagination(prev => !prev)} />
          <Switch label="Итоговая строка" checked={showSummaryRow} onChange={() => setShowSummaryRow(prev => !prev)} />
          <Switch label="Группировка шапки" checked={showColumnsGrouping} onChange={() => setShowColumnsGrouping(prev => !prev)} />
          <Switch label="Колонки на всю ширину" checked={fillWidth} onChange={() => setFillWidth(prev => !prev)} />
        </div>

        <TableCanvas
      // растягивание колонок срабатывает один раз при первой раскладке,
      // поэтому при переключении таблица пересоздаётся
      key={fillWidth ? 'fill' : 'fixed'} tableConfig={{
        appearance: {
          variant,
          zebra
        },
        containerStyle: {
          height: '80vh'
        },
        fullScreenEnabled: true,
        resizableColumn: true,
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter
        },
        rowSize: {
          default: 'big',
          showInControl: true
        },
        cellsSelection: {
          mode: selectionMode
        },
        highlightActiveType,
        searching: {
          enabled: true,
          debounceDelay: 400
        },
        summaryRows: {
          showDefault: showSummaryRow,
          showInControl: true
        },
        columnsControl: {
          enable: true,
          hiding: true,
          pinning: true,
          reorderingAside: true,
          reorderingHeader: true,
          pinnedDefault: ['id']
        },
        rowMarkers: {
          startIndex: 1
        },
        subRows: {
          getSubRows: row => row?.subRows,
          rowKeyGetter: row => row.id
        },
        ...(showPagination && {
          pagination: {
            value: page,
            perPage,
            count: rows.length,
            onChangePageValue(value, scrollToTop) {
              setPage(value ?? 1);
              scrollToTop();
            },
            onChange(value, pageSize, scrollToTop) {
              setPage(pageSize !== undefined && pageSize !== perPage ? 1 : value ?? 1);
              setPerPage(pageSize ?? perPage);
              scrollToTop();
            }
          }
        }),
        controlBlock: {
          show: showControlBlock,
          rightSideInner: [{
            text: 'Скачать',
            contentLeft: <IconSb color="inherit" />,
            'data-test-id': 'download'
          }],
          massActionPanel: {
            buttons: [{
              type: 'button',
              view: 'secondary',
              text: 'Действие',
              contentLeft: <IconSb color="inherit" />,
              'data-test-id': 'mass-action'
            }]
          }
        },
        filtering: {
          state: filteringStateAndSetter,
          filtersInfo: {
            priority: {
              label: 'Priority',
              clearedValue: 'All'
            },
            issueType: {
              label: 'Issue Type',
              clearedValue: []
            },
            developer: {
              label: 'Developer',
              clearedValue: ''
            },
            globalFilter: {
              label: 'Global filter',
              clearedValue: ''
            }
          }
        },
        selecting: {
          state: selectingRowStateAndSetter,
          rowKeyGetter,
          showDefault: true
        },
        sorting: {
          state: sortingStateAndSetter
        }
      }} columnConfig={columnConfig} rows={rows} bottomSummaryRows={bottomSummaryRows} />
      </div>;
  }
}`,...D.parameters?.docs?.source},description:{story:`Таблица с блоком управления, фильтрами, пагинацией, группировкой шапки и
итоговой строкой. Переключатели над таблицей включают чистый вид и зебру.`,...D.parameters?.docs?.description}}}})))()}export{k as n,y as t};