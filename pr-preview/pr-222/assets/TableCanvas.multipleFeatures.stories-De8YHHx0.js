import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{_ as o,v as s}from"./@salutejs/sdds-finai-BlpWBlIe.js";import{A4 as c,Q4 as l,Yg as u,tm as d}from"./@salutejs/plasma-icons-D6nxApOR.js";import{n as f}from"./icons-gKnaiuke.js";import{n as p,t as m}from"./Switch-C4WNpsvc.js";import{n as h,t as g}from"./Select-CjxCjOdU.js";import{O as _,k as v}from"./TableGlide-B0wHibZX.js";import{n as y,t as b}from"./storySourceDoc-CZAtbknf.js";import{n as x,t as S}from"./DocStoryTemplate-CdYuVrGN.js";import{O as C,i as w,k as T,n as E,r as D,t as O}from"./TableCanvas-CNCbrOWK.js";var k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{i(),x(),b(),s(),h(),p(),E(),w(),T(),v(),f(),k=t(n(),1),A=r(),j={title:`Локальные компоненты/TableCanvas/MultipleFeatures`,tags:[`!autodocs`],parameters:{docs:{page:S}}},M=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,N=[{label:`row`,value:`row`},{label:`disabled`,value:`disabled`}],P=[{label:`range-cell`,value:`range-cell`},{label:`multi-range-cell`,value:`multi-range-cell`},{label:`cell`,value:`cell`},{label:`disabled`,value:`disabled`}],F={...y({preCode:M,previewSource:`shown`}),name:`Пример конфигурации с подключением множественных функциональных возможностей`,render:()=>{let[e,t]=(0,k.useState)(a),[n,r]=(0,k.useState)(`row`),[i,s]=(0,k.useState)(`range-cell`),f=(0,k.useCallback)(e=>e.row.values.find(t=>t.columnId===e.column.key)?.value??``,[]),p=(0,k.useMemo)(()=>[{key:`id`,name:`ID`,sortingType:`numberSort`,resizable:!0,renderSummaryCell:f,keyText:{key:`idKey`,name:`Ключ - ID`,renderCell:({row:e})=>`KEY-${e.id}`}},{key:`task`,name:`Title`,sortingType:`stringSort`,resizable:!0,renderSummaryCell:f},{key:`priority`,name:`Priority`,sortingType:`stringSort`,resizable:!0,renderSummaryCell:e=>{let{row:t,theme:n}=e;return(0,A.jsx)(O.Container,{padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},children:(0,A.jsx)(O.Text,{color:t.type===`top`?`red`:`orange`,children:f(e)})})},filtering:{component:`select`,selectOptions:{type:`constant`,options:[{value:`All`,text:`All`},{value:`High`,text:`High`},{value:`Critical`,text:`Critical`},{value:`Medium`,text:`Medium`},{value:`Low`,text:`Low`}]},keyInFilterState:`priority`,valueInRow:e=>e.priority,filter:{typeOfValue:`single`,filteringType:(e,t)=>e===`All`||t===e}}},{key:`issueType`,name:`Issue Type`,sortingType:`stringSort`,resizable:!0,filtering:{beforeList(e){return(0,A.jsx)(C,{$size:e.headerContextState.rowSize,children:`custom beforeList`})},component:`select`,selectOptions:{type:`stateInHeaderContext`,optionsKeyInHeaderContext:`issueTypeOptions`},keyInFilterState:`issueType`,valueInRow:e=>e.issueType,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e.length||e.some(e=>e===t)}}},{key:`developer`,name:`Developer`,sortingType:`stringSort`,resizable:!0,editingCell:{component:`inputString`},filtering:{component:`input`,keyInFilterState:`developer`,valueInRow:e=>e.developer,filter:`startWith`}},{key:`complete`,name:`% Complete`,sortingType:`numberSort`,resizable:!0,filtering:{component:`input`,keyInFilterState:`complete`,valueInRow:e=>e.complete,filter:(e,t)=>(+t||0)>=(+e||0)}}],[f]),h=(0,k.useState)({priority:`All`,issueType:[],developer:``,complete:``,globalFilter:``}),v=(0,k.useState)([]),y=(0,k.useState)(()=>new Set),b=(0,k.useMemo)(()=>({issueTypeOptions:[{text:`Bug`,value:`Bug`},{text:`Improvement`,value:`Improvement`},{text:`Epic`,value:`Epic`},{text:`Story`,value:`Story`}]}),[]),x=(0,k.useCallback)(e=>`${e.id}`,[]),[S,w]=(0,k.useState)(!1),[T,E]=(0,k.useState)(!0),[j,M]=(0,k.useState)(!0),[F,I]=(0,k.useState)(!1),[L,R]=(0,k.useState)(!1),[z,B]=(0,k.useState)(!1);(0,k.useEffect)(()=>(_.DEBUG=z,()=>{_.DEBUG=!1}),[z]);let V=(0,k.useMemo)(()=>[{type:`bottom`,values:[{columnId:`id`,value:`Итого`},{columnId:`task`,value:`Всего тасков: ${e.length}`},{columnId:`priority`,value:`Средних: ${e.filter(e=>e.priority===`Medium`).length}`}]}],[e]);return(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`div`,{style:{display:`flex`,gap:12,maxWidth:760,marginBottom:12},children:[(0,A.jsx)(g,{label:`Режим выделения`,value:i,onChange:e=>s(e),items:P}),(0,A.jsx)(g,{label:`highlightActiveType (подсветка строки)`,value:n,onChange:e=>r(e),items:N})]}),(0,A.jsx)(m,{style:{width:`fit-content`},label:F?`Скрыть overlay`:`Показать overlay`,checked:F,onChange:()=>I(e=>!e)}),(0,A.jsx)(m,{style:{width:`fit-content`},label:`Включить блок управления`,checked:j,onChange:()=>M(e=>!e)}),(0,A.jsx)(m,{style:{width:`fit-content`},label:`Открепить шапку (unsticky header)`,checked:L,onChange:()=>R(e=>!e)}),(0,A.jsx)(m,{style:{width:`fit-content`},label:`Обводка canvas-нод (CanvasNode.DEBUG)`,checked:z,onChange:()=>B(e=>!e)}),(0,A.jsx)(D,{tableConfig:{editing:{onRowsChange:t,rowKeyGetter:e=>`${e.id}`},containerStyle:{height:`80vh`},unstickyHeader:L,fullScreenEnabled:!0,resizableColumn:!0,loadingOverlay:{active:F,showSubtitleDelay:5e3,subtitle:`Данные обрабатываются, обычно это занимает не более 10 секунд`},rowSize:{default:`big`,showInControl:!0},cellsSelection:{mode:i},highlightActiveType:n,searching:{enabled:!0,debounceDelay:400},keyText:{showInControl:!0,controlBlock:{},sidebar:{}},summaryRows:{showDefault:!0,showInControl:!0},columnsControl:{enable:!0,hiding:!0,pinning:!0,reorderingAside:!0,reorderingHeader:!0,disableHiding:[`id`],disablePinning:[`developer`],columnsLabel:{task:`Задачи`},pinnedDefault:[`id`]},rowMarkers:{startIndex:1},sidebarConfig:{customTabs:[{id:`customInfo`,label:`Информация`,icon:(0,A.jsx)(c,{size:`s`}),content:(0,A.jsx)(()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`p`,{children:[`Всего строк: `,e.length]}),(0,A.jsxs)(`p`,{children:[`Выбрано строк: `,y[0].size]})]}),{}),title:`Информация`,showInSidebar:!0}]},controlBlock:{show:j,rightSideInner:[{text:`Label`,contentLeft:(0,A.jsx)(d,{color:`inherit`}),view:`linkAccent`,"data-test-id":`Label right 1`},{text:`Скачать`,contentLeft:(0,A.jsx)(d,{color:`inherit`}),"data-test-id":`store2`}],customFeatures:[{value:`favorite`,label:`Удалить из избранного`,Icon:l,onClick:()=>{},mandatory:!0,details:{type:`switch`,label:`В избранном`,checked:T,onChange:e=>E(e.target.checked)}},{value:`customFeatureRefresh`,CustomIconRender:()=>(0,A.jsx)(o,{size:`m`,onClick:()=>{alert(`Click on customFeatureRefresh in ControlBlock`)},style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,A.jsx)(u,{size:`s`})}),details:{type:`button`,label:`Обновить`,onClick:()=>alert(`Click for customFeatureRefresh in Sidebar`),icon:({rowSize:e,isInDropdown:t})=>(0,A.jsx)(u,{size:t&&e===`small`?`xs`:`s`})}},{value:`statusSelect`,CustomIconRender:()=>(0,A.jsx)(o,{size:`m`,onClick:()=>{alert(`Click on statusSelect in ControlBlock`)},title:`custom feature status`,style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,A.jsx)(d,{size:`s`})}),details:{type:`select`,label:`Статус`,icon:({rowSize:e,isInDropdown:t})=>(0,A.jsx)(d,{size:t&&e===`small`?`xs`:`s`}),value:S?`active`:`inactive`,options:[{value:`active`,label:`Активный`},{value:`inactive`,label:`Неактивный`}],onChange:e=>w(e===`active`)}}],massActionPanel:{buttons:[{type:`button`,view:`secondary`,text:`Label`,contentLeft:(0,A.jsx)(d,{color:`inherit`}),dropdown:{onItemSelect:(e,t)=>alert(e.value),items:[{value:`Some label 1`,label:`Some label 1`,items:[{value:`some-inner-label1`,label:`some-inner-label1`}]},{value:`Some label 2`,label:`Some label 2`}]},"data-test-id":`Label left 1`},{type:`button`,view:`accent`,text:`Label`,contentLeft:(0,A.jsx)(d,{color:`inherit`}),dropdown:{onItemSelect:(e,t)=>alert(e.value),items:[{value:`Some label 1`,label:`Some label 1`},{value:`Some label 2`,label:`Some label 2`}]},"data-test-id":`Label left 2`}]}},filtering:{state:h,filtersInfo:{priority:{label:`Priority`,clearedValue:`All`},issueType:{label:`Issue Type`,clearedValue:[]},developer:{label:`Developer`,clearedValue:``},complete:{label:`% Complete`,clearedValue:``},globalFilter:{label:`Global filter`,clearedValue:``}}},selecting:{state:y,rowKeyGetter:x,showDefault:!1},sorting:{state:v},onCellClicked:(e,t)=>{console.debug(`[onCellClicked]`,e,t)}},columnConfig:p,rows:e,bottomSummaryRows:V,headerContextValue:b},z?`debug-bounds`:`plain`)]})}},I=[`MultipleFeatures`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Пример конфигурации с подключением множественных функциональных возможностей',
  render: () => {
    const [rows, setRows] = useState(createRows);
    const [highlightActiveType, setHighlightActiveType] = useState<HighlightActiveType>('row');
    const [selectionMode, setSelectionMode] = useState<CellsSelectionMode>('range-cell');
    const renderCommonSummaryCell = useCallback((props: SummaryCellInfoGlideInstance<Row, TSummaryRowData>) => props.row.values.find(el => el.columnId === props.column.key)?.value ?? '', []);
    const columnConfig = useMemo<readonly ColumnConfig<Row, TSummaryRowData>[]>(() => [{
      key: 'id',
      name: 'ID',
      sortingType: 'numberSort',
      resizable: true,
      renderSummaryCell: renderCommonSummaryCell,
      keyText: {
        key: 'idKey',
        name: 'Ключ - ID',
        renderCell: ({
          row
        }) => \`KEY-\${row.id}\`
      }
    }, {
      key: 'task',
      name: 'Title',
      sortingType: 'stringSort',
      resizable: true,
      renderSummaryCell: renderCommonSummaryCell
    }, {
      key: 'priority',
      name: 'Priority',
      sortingType: 'stringSort',
      resizable: true,
      renderSummaryCell: props => {
        const {
          row,
          theme
        } = props;
        return <Canvas.Container padding={{
          left: theme.cellHorizontalPadding,
          right: theme.cellHorizontalPadding
        }}>
                <Canvas.Text color={row.type === 'top' ? 'red' : 'orange'}>
                  {renderCommonSummaryCell(props)}
                </Canvas.Text>
              </Canvas.Container>;
      },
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
    }, {
      key: 'issueType',
      name: 'Issue Type',
      sortingType: 'stringSort',
      resizable: true,
      filtering: {
        beforeList(props) {
          return <TableFilterSelectListItem $size={props.headerContextState.rowSize}>
                  custom beforeList
                </TableFilterSelectListItem>;
        },
        component: 'select',
        selectOptions: {
          type: 'stateInHeaderContext',
          optionsKeyInHeaderContext: 'issueTypeOptions'
        },
        keyInFilterState: 'issueType',
        valueInRow: r => r.issueType,
        filter: {
          typeOfValue: 'multiple',
          filteringType: (fv, rv) => !fv.length || fv.some(fvCurr => fvCurr === rv)
        }
      }
    }, {
      key: 'developer',
      name: 'Developer',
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
    }, {
      key: 'complete',
      name: '% Complete',
      sortingType: 'numberSort',
      resizable: true,
      filtering: {
        component: 'input',
        keyInFilterState: 'complete',
        valueInRow: r => r.complete,
        filter: (fv, rv) => (+rv || 0) >= (+fv || 0)
      }
    }], [renderCommonSummaryCell]);
    const filteringStateAndSetter = useState({
      priority: 'All',
      issueType: [],
      developer: '',
      complete: '',
      globalFilter: ''
    });
    const sortingStateAndSetter = useState<readonly SortColumn[]>([]);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const headerContextValue = useMemo(() => ({
      issueTypeOptions: [{
        text: 'Bug',
        value: 'Bug'
      }, {
        text: 'Improvement',
        value: 'Improvement'
      }, {
        text: 'Epic',
        value: 'Epic'
      }, {
        text: 'Story',
        value: 'Story'
      }]
    }), []);
    const rowKeyGetter = useCallback((r: Row) => \`\${r.id}\`, []);
    const [isCustomFeatureActive, setIsCustomFeatureActive] = useState(false);
    const [isFavorite, setIsFavorite] = useState(true);
    const [controlBlock, setControlBlock] = useState(true);
    const [isVisibleLoadingOverlay, setIsVisibleLoadingOverlay] = useState(false);
    const [unstickyHeader, setUnstickyHeader] = useState(false);
    // Обводка границ canvas-нод (текст, кнопки, контейнеры в ячейках и шапке).
    // Флаг глобальный и читается при отрисовке, поэтому после переключения
    // таблицу пересоздаём через key, а при уходе со стори флаг сбрасываем.
    const [debugBounds, setDebugBounds] = useState(false);
    useEffect(() => {
      CanvasNode.DEBUG = debugBounds;
      return () => {
        CanvasNode.DEBUG = false;
      };
    }, [debugBounds]);
    const bottomSummaryRowsData: TSummaryRowData[] = useMemo(() => [{
      type: 'bottom' as const,
      values: [{
        columnId: 'id',
        value: 'Итого'
      }, {
        columnId: 'task',
        value: \`Всего тасков: \${rows.length}\`
      }, {
        columnId: 'priority',
        value: \`Средних: \${rows.filter(el => el.priority === 'Medium').length}\`
      }]
    }], [rows]);
    const CustomInfoTab = () => <>
        <p>Всего строк: {rows.length}</p>
        <p>Выбрано строк: {selectingRowStateAndSetter[0].size}</p>
      </>;
    return <div>
        <div style={{
        display: 'flex',
        gap: 12,
        maxWidth: 760,
        marginBottom: 12
      }}>
          <Select label="Режим выделения" value={selectionMode} onChange={value => setSelectionMode(value as CellsSelectionMode)} items={SELECTION_MODE_OPTIONS} />
          <Select label="highlightActiveType (подсветка строки)" value={highlightActiveType} onChange={value => setHighlightActiveType(value as HighlightActiveType)} items={HIGHLIGHT_ACTIVE_TYPE_OPTIONS} />
        </div>

        <Switch style={{
        width: 'fit-content'
      }} label={isVisibleLoadingOverlay ? 'Скрыть overlay' : 'Показать overlay'} checked={isVisibleLoadingOverlay} onChange={() => setIsVisibleLoadingOverlay(prev => !prev)} />
        <Switch style={{
        width: 'fit-content'
      }} label="Включить блок управления" checked={controlBlock} onChange={() => setControlBlock(prev => !prev)} />
        <Switch style={{
        width: 'fit-content'
      }} label="Открепить шапку (unsticky header)" checked={unstickyHeader} onChange={() => setUnstickyHeader(prev => !prev)} />
        <Switch style={{
        width: 'fit-content'
      }} label="Обводка canvas-нод (CanvasNode.DEBUG)" checked={debugBounds} onChange={() => setDebugBounds(prev => !prev)} />
        <TableCanvas key={debugBounds ? 'debug-bounds' : 'plain'} tableConfig={{
        editing: {
          onRowsChange: setRows,
          rowKeyGetter: r => \`\${r.id}\`
        },
        containerStyle: {
          height: '80vh'
        },
        unstickyHeader,
        fullScreenEnabled: true,
        resizableColumn: true,
        loadingOverlay: {
          active: isVisibleLoadingOverlay,
          showSubtitleDelay: 5000,
          subtitle: 'Данные обрабатываются, обычно это занимает не более 10 секунд'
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
        keyText: {
          showInControl: true,
          controlBlock: {},
          sidebar: {}
        },
        summaryRows: {
          showDefault: true,
          showInControl: true
        },
        columnsControl: {
          enable: true,
          hiding: true,
          pinning: true,
          reorderingAside: true,
          reorderingHeader: true,
          disableHiding: ['id'],
          disablePinning: ['developer'],
          columnsLabel: {
            task: 'Задачи'
          },
          pinnedDefault: ['id']
        },
        rowMarkers: {
          startIndex: 1
        },
        sidebarConfig: {
          customTabs: [{
            id: 'customInfo',
            label: 'Информация',
            icon: <IconInfo size="s" />,
            content: <CustomInfoTab />,
            title: 'Информация',
            showInSidebar: true
          }]
        },
        controlBlock: {
          show: controlBlock,
          rightSideInner: [{
            text: 'Label',
            contentLeft: <IconSb color="inherit" />,
            view: 'linkAccent',
            'data-test-id': 'Label right 1'
          }, {
            text: 'Скачать',
            contentLeft: <IconSb color="inherit" />,
            'data-test-id': 'store2'
          }],
          customFeatures: [{
            value: 'favorite',
            label: 'Удалить из избранного',
            Icon: IconStar,
            onClick: () => {},
            mandatory: true,
            details: {
              type: 'switch',
              label: 'В избранном',
              checked: isFavorite,
              onChange: e => setIsFavorite(e.target.checked)
            }
          }, {
            value: 'customFeatureRefresh',
            CustomIconRender: () => <EmbedIconButton size="m" onClick={() => {
              alert('Click on customFeatureRefresh in ControlBlock');
            }} style={{
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
                      <IconRefresh size="s" />
                    </EmbedIconButton>,
            details: {
              type: 'button',
              label: 'Обновить',
              onClick: () => alert('Click for customFeatureRefresh in Sidebar'),
              // Иконка в дропдауне мельче на маленьком rowSize
              icon: ({
                rowSize,
                isInDropdown
              }) => <IconRefresh size={isInDropdown && rowSize === 'small' ? 'xs' : 's'} />
            }
          }, {
            value: 'statusSelect',
            CustomIconRender: () => <EmbedIconButton size="m" onClick={() => {
              alert('Click on statusSelect in ControlBlock');
            }} title="custom feature status" style={{
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
                      <IconSb size="s" />
                    </EmbedIconButton>,
            details: {
              type: 'select',
              label: 'Статус',
              // Иконка в дропдауне мельче на маленьком rowSize
              icon: ({
                rowSize,
                isInDropdown
              }) => <IconSb size={isInDropdown && rowSize === 'small' ? 'xs' : 's'} />,
              value: isCustomFeatureActive ? 'active' : 'inactive',
              options: [{
                value: 'active',
                label: 'Активный'
              }, {
                value: 'inactive',
                label: 'Неактивный'
              }],
              onChange: value => setIsCustomFeatureActive(value === 'active')
            }
          }],
          massActionPanel: {
            buttons: [{
              type: 'button',
              view: 'secondary',
              text: 'Label',
              contentLeft: <IconSb color="inherit" />,
              dropdown: {
                onItemSelect: (item, _) => alert(item.value),
                items: [{
                  value: 'Some label 1',
                  label: 'Some label 1',
                  items: [{
                    value: 'some-inner-label1',
                    label: 'some-inner-label1'
                  }]
                }, {
                  value: 'Some label 2',
                  label: 'Some label 2'
                }]
              },
              'data-test-id': 'Label left 1'
            }, {
              type: 'button',
              view: 'accent',
              text: 'Label',
              contentLeft: <IconSb color="inherit" />,
              dropdown: {
                onItemSelect: (item, _) => alert(item.value),
                items: [{
                  value: 'Some label 1',
                  label: 'Some label 1'
                }, {
                  value: 'Some label 2',
                  label: 'Some label 2'
                }]
              },
              'data-test-id': 'Label left 2'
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
            complete: {
              label: '% Complete',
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
          showDefault: false
        },
        sorting: {
          state: sortingStateAndSetter
        },
        onCellClicked: (cell, info) => {
          // eslint-disable-next-line no-console
          console.debug('[onCellClicked]', cell, info);
        }
      }} columnConfig={columnConfig} rows={rows} bottomSummaryRows={bottomSummaryRowsData} headerContextValue={headerContextValue} />
      </div>;
  }
}`,...F.parameters?.docs?.source}}}})))()}L();export{F as MultipleFeatures,I as __namedExportsOrder,j as default};