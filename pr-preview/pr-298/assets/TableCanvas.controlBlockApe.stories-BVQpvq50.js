import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Q4 as l,Yg as u,dy as d,tm as f}from"./@salutejs/plasma-icons-BwmVxv9d.js";import{n as p}from"./icons-CmIAIhBl.js";import"./color-C4YDvKZV.js";import{n as m,t as h}from"./TableTabs-DRJWL1DY.js";import{n as g,t as _}from"./storySourceDoc-CZAtbknf.js";import{F as v,P as y,i as b,r as x}from"./TableCanvas-_ivZxqtv.js";import{n as S,t as C}from"./starFeature-DUFR_LZ2.js";var w=n({XSAllFeaturesWithTabs:()=>M,XSCollapsingAboveNoTabs:()=>P,XSInlineCollapsing:()=>F,XSTabsWithoutCollapsing:()=>N,XSTitleBlockInline:()=>L,XSTitleBlockStory:()=>I,__namedExportsOrder:()=>R,default:()=>D}),T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{a(),_(),v(),b(),m(),p(),c(),T=t(r(),1),C(),E=i(),D={title:`Organisms/TableCanvas/ControlBlock/APE`,tags:[`!autodocs`]},O=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui';
import { TableTabs } from '@daisforge/ui';
`,k=()=>{let[e,t]=(0,T.useState)(o);return{rows:e,setRows:t,rowKeyGetter:(0,T.useCallback)(e=>`${e.id}`,[]),columnConfig:(0,T.useMemo)(()=>[{key:`id`,name:`ID`,sortingType:`numberSort`,resizable:!0,keyText:{key:`idKey`,name:`Ключ - ID`,renderCell:({row:e})=>`KEY-${e.id}`}},{key:`task`,name:`Task`,sortingType:`stringSort`,resizable:!0,rowsGrouping:{columnGroupLabel:`Task`}},{key:`priority`,name:`Priority`,sortingType:`stringSort`,resizable:!0,rowsGrouping:{columnGroupLabel:`Priority`}},{key:`issueType`,name:`Issue Type`,resizable:!0,rowsGrouping:{columnGroupLabel:`Issue Type`}},{key:`developer`,name:`Developer`,resizable:!0,rowsGrouping:{columnGroupLabel:`Developer`}},{key:`complete`,name:`% Complete`,sortingType:`numberSort`,resizable:!0,rowsGrouping:{groupByColumn:!1,columnGroupLabel:`% Complete`}}],[])}},A=()=>(0,E.jsx)(`div`,{style:{alignSelf:`stretch`,display:`flex`,alignItems:`center`,border:`1px solid ${s.surfaceInfo}`,color:s.surfaceInfo,backgroundColor:s.surfaceAccentMinor,padding:`0 8px`,fontSize:12,lineHeight:`18px`,whiteSpace:`nowrap`},children:`кастомный слот`}),j=()=>(0,E.jsxs)(`div`,{style:{display:`flex`,gap:4,alignItems:`center`},children:[(0,E.jsx)(y,{icon:(0,E.jsx)(f,{size:`xs`}),size:`s`,chevronSize:`xs`,onIconClick:()=>alert(`Icon click`),items:[{value:`copy`,label:`Копировать`},{value:`paste`,label:`Вставить`}],onItemSelect:e=>alert(`Edit: ${e.label}`),domMetadata:{"data-test-id":`edit-mode-compound-btn`}}),(0,E.jsx)(y,{icon:(0,E.jsx)(f,{size:`xs`}),size:`s`,chevronSize:`xs`,onIconClick:()=>alert(`Icon click 2`),items:[{value:`copy`,label:`Копировать`},{value:`paste`,label:`Вставить`}],onItemSelect:e=>alert(`Edit 2: ${e.label}`),domMetadata:{"data-test-id":`edit-mode-compound-btn-2`}})]}),M={...g({preCode:O,previewSource:`shown`}),name:`1. XS: Все фичи: Collapsing + TableTabs + ControlBlock`,render:()=>{let{rows:e,setRows:t,rowKeyGetter:n,columnConfig:r}=k(),[i,a]=(0,T.useState)([]),o=(0,T.useState)(()=>new Set),s=(0,T.useState)(!1),c=(0,T.useState)(`tab1`),[p,m]=(0,T.useState)(!1),g=S({embedSize:`s`,panelStarSize:`xs`});return(0,E.jsxs)(h,{size:`xs`,tabs:[{tabId:`tab1`,label:`Основная`},{tabId:`tab2`,label:`Архив`},{tabId:`tab3`,label:`Аналитика`}],activeTabIdState:c,rightSlot:(0,E.jsx)(A,{}),collapsing:{enabled:!0,collapseText:`Свернуть таблицу`,expandText:`Развернуть таблицу`,rightSlot:(0,E.jsx)(A,{})},children:[(0,E.jsx)(h.TabPanel,{tabId:`tab1`,children:(0,E.jsx)(x,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,columnsControl:{enable:!0},notifications:{onNotification:e=>alert(e.message)},resizableColumn:!0,rowSize:{default:`small`,showInControl:!0},searching:{enabled:!0},keyText:{showInControl:!0,controlBlock:{},sidebar:{}},rowsGrouping:{rowKeyGetter:n,groupByState:[i,a]},selecting:{state:o,rowKeyGetter:n},editing:{emptyCellPlaceholder:!0,onRowsChange:e=>t(e),rowKeyGetter:n,enabled:s,showButtons:!0,editModeLeftSlot:(0,E.jsx)(j,{})},controlBlock:{show:!0,size:`xs`,rightSideInner:[{text:`Загрузить`,contentLeft:(0,E.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,E.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`})},{text:`Выгрузить`,contentLeft:(0,E.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,E.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`})},{text:`Экспорт`,contentLeft:(0,E.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,E.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`}),dropdown:{items:[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}}],customFeatures:[{value:`refresh`,label:`Обновить`,Icon:u,onClick:()=>alert(`Обновить`),dividerLeft:!0},{value:`favorite`,label:`Избранное`,Icon:l,onClick:()=>alert(`Избранное`),mandatory:!0,details:{type:`switch`,label:`В избранном`,checked:p,onChange:e=>m(e.target.checked)}},{value:`add-row`,label:`Добавить строку`,Icon:d,onClick:()=>alert(`Добавить строку`),dividerLeft:!0},g]}},columnConfig:r,rows:e})}),(0,E.jsx)(h.TabPanel,{tabId:`tab2`,children:(0,E.jsx)(`div`,{style:{padding:24},children:`Архивные данные`})}),(0,E.jsx)(h.TabPanel,{tabId:`tab3`,children:(0,E.jsx)(`div`,{style:{padding:24},children:`Аналитика`})})]})}},N={...g({preCode:O,previewSource:`shown`}),name:`2. XS: TableTabs + ControlBlock (без коллапсинга)`,render:()=>{let{rows:e,columnConfig:t}=k(),n=(0,T.useState)(`tab1`),r=S({embedSize:`s`,panelStarSize:`xs`});return(0,E.jsxs)(h,{size:`xs`,tabs:[{tabId:`tab1`,label:`Данные`},{tabId:`tab2`,label:`Настройки`}],activeTabIdState:n,rightSlot:(0,E.jsx)(A,{}),children:[(0,E.jsx)(h.TabPanel,{tabId:`tab1`,children:(0,E.jsx)(x,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,columnsControl:{enable:!0},notifications:{onNotification:e=>alert(e.message)},rowSize:{default:`small`,showInControl:!0},searching:{enabled:!0},keyText:{showInControl:!0,controlBlock:{},sidebar:{}},controlBlock:{show:!0,size:`xs`,rightSideInner:[{text:`Экспорт`,contentLeft:(0,E.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,E.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`}),dropdown:{items:[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}}],customFeatures:[{value:`refresh`,label:`Обновить`,Icon:u,onClick:()=>alert(`Обновить`)},r]}},columnConfig:t,rows:e})}),(0,E.jsx)(h.TabPanel,{tabId:`tab2`,children:(0,E.jsx)(`div`,{style:{padding:24},children:`Настройки`})})]})}},P={...g({preCode:O,previewSource:`shown`}),name:`3. XS: Collapsing above + ControlBlock (без табов)`,render:()=>{let{rows:e,columnConfig:t}=k(),n=S({embedSize:`s`,panelStarSize:`xs`});return(0,E.jsx)(x,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,columnsControl:{enable:!0},notifications:{onNotification:e=>alert(e.message)},rowSize:{default:`small`,showInControl:!0},searching:{enabled:!0},keyText:{showInControl:!0,controlBlock:{},sidebar:{}},controlBlock:{show:!0,size:`xs`,rightSideInner:[{text:`Загрузить`,contentLeft:(0,E.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,E.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`})},{text:`Экспорт`,contentLeft:(0,E.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,E.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`}),dropdown:{items:[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}}],customFeatures:[n]},collapsing:{enableCollapse:!0,collapseButtonPlacement:`above`,collapseButtonAboveRightSlot:(0,E.jsx)(A,{})}},columnConfig:t,rows:e})}},F={...g({preCode:O,previewSource:`shown`}),name:`4. XS: ControlBlock с inline collapsing`,render:()=>{let{rows:e,rowKeyGetter:t,columnConfig:n}=k(),[r,i]=(0,T.useState)([]),a=S({embedSize:`s`,panelStarSize:`xs`});return(0,E.jsx)(x,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,columnsControl:{enable:!0},notifications:{onNotification:e=>alert(e.message)},rowSize:{default:`small`,showInControl:!0},searching:{enabled:!0},keyText:{showInControl:!0,controlBlock:{},sidebar:{}},rowsGrouping:{rowKeyGetter:t,groupByState:[r,i]},controlBlock:{show:!0,size:`xs`,rightSideInner:[{text:`Обновить`,contentLeft:(0,E.jsx)(u,{color:`inherit`}),dropdownIconRender:e=>(0,E.jsx)(u,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`})},{text:`Экспорт`,contentLeft:(0,E.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,E.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`}),dropdown:{items:[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}}],customFeatures:[a]},collapsing:{enableCollapse:!0,collapseButtonPlacement:`inside`}},columnConfig:n,rows:e})}},I={...g({preCode:O,previewSource:`shown`}),name:`5. XS: Title above (заголовок без коллапсинга)`,render:()=>{let{rows:e,columnConfig:t}=k(),n=S({embedSize:`s`,panelStarSize:`xs`});return(0,E.jsx)(x,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,columnsControl:{enable:!0},notifications:{onNotification:e=>alert(e.message)},rowSize:{default:`small`,showInControl:!0},searching:{enabled:!0},collapsing:{collapseButtonPlacement:`above`,titleText:`Реестр задач`,collapseButtonAboveRightSlot:(0,E.jsx)(A,{})},controlBlock:{show:!0,size:`xs`,rightSideInner:[{text:`Экспорт`,contentLeft:(0,E.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,E.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`}),dropdown:{items:[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}}],customFeatures:[n]}},columnConfig:t,rows:e})}},L={...g({preCode:O,previewSource:`shown`}),name:`5b. XS: Title inline (заголовок внутри controlBlock)`,render:()=>{let{rows:e,columnConfig:t}=k(),n=S({embedSize:`s`,panelStarSize:`xs`});return(0,E.jsx)(x,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,columnsControl:{enable:!0},notifications:{onNotification:e=>alert(e.message)},rowSize:{default:`small`,showInControl:!0},searching:{enabled:!0},collapsing:{titleText:`Реестр задач`},controlBlock:{show:!0,size:`xs`,rightSideInner:[{text:`Экспорт`,contentLeft:(0,E.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,E.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`}),dropdown:{items:[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}}],customFeatures:[n]}},columnConfig:t,rows:e})}},R=[`XSAllFeaturesWithTabs`,`XSTabsWithoutCollapsing`,`XSCollapsingAboveNoTabs`,`XSInlineCollapsing`,`XSTitleBlockStory`,`XSTitleBlockInline`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '1. XS: Все фичи: Collapsing + TableTabs + ControlBlock',
  render: () => {
    const {
      rows,
      setRows,
      rowKeyGetter,
      columnConfig
    } = useBaseSetup();
    const [groupByArr, setGroupByArr] = useState<string[]>([]);
    const selectingState = useState((): ReadonlySet<string | number> => new Set());
    const editingEnabled = useState(false);
    const activeTabState = useState<string | number>('tab1');
    const [isFavorite, setIsFavorite] = useState(false);
    const starFeature = useStarFeature({
      embedSize: 's',
      panelStarSize: 'xs'
    });
    return <TableTabs size="xs" tabs={[{
      tabId: 'tab1',
      label: 'Основная'
    }, {
      tabId: 'tab2',
      label: 'Архив'
    }, {
      tabId: 'tab3',
      label: 'Аналитика'
    }]} activeTabIdState={activeTabState} rightSlot={<CustomRightSlot />} collapsing={{
      enabled: true,
      collapseText: 'Свернуть таблицу',
      expandText: 'Развернуть таблицу',
      rightSlot: <CustomRightSlot />
    }}>
        <TableTabs.TabPanel tabId="tab1">
          <TableCanvas tableConfig={{
          containerStyle: {
            height: '60vh'
          },
          fullScreenEnabled: true,
          columnsControl: {
            enable: true
          },
          notifications: {
            onNotification: e => alert(e.message)
          },
          resizableColumn: true,
          rowSize: {
            default: 'small',
            showInControl: true
          },
          searching: {
            enabled: true
          },
          keyText: {
            showInControl: true,
            controlBlock: {},
            sidebar: {}
          },
          rowsGrouping: {
            rowKeyGetter,
            groupByState: [groupByArr, setGroupByArr]
          },
          selecting: {
            state: selectingState,
            rowKeyGetter
          },
          editing: {
            emptyCellPlaceholder: true,
            onRowsChange: newRows => setRows(newRows as Row[]),
            rowKeyGetter,
            enabled: editingEnabled,
            showButtons: true,
            editModeLeftSlot: <EditModeLeftPanel />
          },
          controlBlock: {
            show: true,
            size: 'xs',
            rightSideInner: [{
              text: 'Загрузить',
              contentLeft: <IconSb color="inherit" />,
              dropdownIconRender: ctx => <IconSb color="inherit" size={ctx.rowSize === 'small' ? 'xs' : 's'} />
            }, {
              text: 'Выгрузить',
              contentLeft: <IconSb color="inherit" />,
              dropdownIconRender: ctx => <IconSb color="inherit" size={ctx.rowSize === 'small' ? 'xs' : 's'} />
            }, {
              text: 'Экспорт',
              contentLeft: <IconSb color="inherit" />,
              dropdownIconRender: ctx => <IconSb color="inherit" size={ctx.rowSize === 'small' ? 'xs' : 's'} />,
              dropdown: {
                items: [{
                  value: 'csv',
                  label: 'CSV'
                }, {
                  value: 'xlsx',
                  label: 'Excel'
                }, {
                  value: 'pdf',
                  label: 'PDF'
                }],
                onItemSelect: (item: any) => alert(\`Экспорт: \${item.label}\`)
              }
            }],
            customFeatures: [{
              value: 'refresh',
              label: 'Обновить',
              Icon: IconRefresh,
              onClick: () => alert('Обновить'),
              dividerLeft: true
            }, {
              value: 'favorite',
              label: 'Избранное',
              Icon: IconStar,
              onClick: () => alert('Избранное'),
              mandatory: true,
              details: {
                type: 'switch',
                label: 'В избранном',
                checked: isFavorite,
                onChange: e => setIsFavorite(e.target.checked)
              }
            }, {
              value: 'add-row',
              label: 'Добавить строку',
              Icon: IconPlus,
              onClick: () => alert('Добавить строку'),
              dividerLeft: true
            }, starFeature]
          }
        }} columnConfig={columnConfig} rows={rows} />
        </TableTabs.TabPanel>
        <TableTabs.TabPanel tabId="tab2">
          <div style={{
          padding: 24
        }}>Архивные данные</div>
        </TableTabs.TabPanel>
        <TableTabs.TabPanel tabId="tab3">
          <div style={{
          padding: 24
        }}>Аналитика</div>
        </TableTabs.TabPanel>
      </TableTabs>;
  }
}`,...M.parameters?.docs?.source},description:{story:`### 1. XS: Все фичи — Collapsing (above) + TableTabs + ControlBlock`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '2. XS: TableTabs + ControlBlock (без коллапсинга)',
  render: () => {
    const {
      rows,
      columnConfig
    } = useBaseSetup();
    const activeTabState = useState<string | number>('tab1');
    const starFeature = useStarFeature({
      embedSize: 's',
      panelStarSize: 'xs'
    });
    return <TableTabs size="xs" tabs={[{
      tabId: 'tab1',
      label: 'Данные'
    }, {
      tabId: 'tab2',
      label: 'Настройки'
    }]} activeTabIdState={activeTabState} rightSlot={<CustomRightSlot />}>
        <TableTabs.TabPanel tabId="tab1">
          <TableCanvas tableConfig={{
          containerStyle: {
            height: '60vh'
          },
          fullScreenEnabled: true,
          columnsControl: {
            enable: true
          },
          notifications: {
            onNotification: e => alert(e.message)
          },
          rowSize: {
            default: 'small',
            showInControl: true
          },
          searching: {
            enabled: true
          },
          keyText: {
            showInControl: true,
            controlBlock: {},
            sidebar: {}
          },
          controlBlock: {
            show: true,
            size: 'xs',
            rightSideInner: [{
              text: 'Экспорт',
              contentLeft: <IconSb color="inherit" />,
              dropdownIconRender: ctx => <IconSb color="inherit" size={ctx.rowSize === 'small' ? 'xs' : 's'} />,
              dropdown: {
                items: [{
                  value: 'csv',
                  label: 'CSV'
                }, {
                  value: 'xlsx',
                  label: 'Excel'
                }, {
                  value: 'pdf',
                  label: 'PDF'
                }],
                onItemSelect: (item: any) => alert(\`Экспорт: \${item.label}\`)
              }
            }],
            customFeatures: [{
              value: 'refresh',
              label: 'Обновить',
              Icon: IconRefresh,
              onClick: () => alert('Обновить')
            }, starFeature]
          }
        }} columnConfig={columnConfig} rows={rows} />
        </TableTabs.TabPanel>
        <TableTabs.TabPanel tabId="tab2">
          <div style={{
          padding: 24
        }}>Настройки</div>
        </TableTabs.TabPanel>
      </TableTabs>;
  }
}`,...N.parameters?.docs?.source},description:{story:`### 2. XS: TableTabs + ControlBlock (без коллапсинга)`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '3. XS: Collapsing above + ControlBlock (без табов)',
  render: () => {
    const {
      rows,
      columnConfig
    } = useBaseSetup();
    const starFeature = useStarFeature({
      embedSize: 's',
      panelStarSize: 'xs'
    });
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      fullScreenEnabled: true,
      columnsControl: {
        enable: true
      },
      notifications: {
        onNotification: e => alert(e.message)
      },
      rowSize: {
        default: 'small',
        showInControl: true
      },
      searching: {
        enabled: true
      },
      keyText: {
        showInControl: true,
        controlBlock: {},
        sidebar: {}
      },
      controlBlock: {
        show: true,
        size: 'xs',
        rightSideInner: [{
          text: 'Загрузить',
          contentLeft: <IconSb color="inherit" />,
          dropdownIconRender: ctx => <IconSb color="inherit" size={ctx.rowSize === 'small' ? 'xs' : 's'} />
        }, {
          text: 'Экспорт',
          contentLeft: <IconSb color="inherit" />,
          dropdownIconRender: ctx => <IconSb color="inherit" size={ctx.rowSize === 'small' ? 'xs' : 's'} />,
          dropdown: {
            items: [{
              value: 'csv',
              label: 'CSV'
            }, {
              value: 'xlsx',
              label: 'Excel'
            }, {
              value: 'pdf',
              label: 'PDF'
            }],
            onItemSelect: (item: any) => alert(\`Экспорт: \${item.label}\`)
          }
        }],
        customFeatures: [starFeature]
      },
      collapsing: {
        enableCollapse: true,
        collapseButtonPlacement: 'above',
        collapseButtonAboveRightSlot: <CustomRightSlot />
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...P.parameters?.docs?.source},description:{story:`### 3. XS: Collapsing (above) + ControlBlock (без табов)`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '4. XS: ControlBlock с inline collapsing',
  render: () => {
    const {
      rows,
      rowKeyGetter,
      columnConfig
    } = useBaseSetup();
    const [groupByArr, setGroupByArr] = useState<string[]>([]);
    const starFeature = useStarFeature({
      embedSize: 's',
      panelStarSize: 'xs'
    });
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      fullScreenEnabled: true,
      columnsControl: {
        enable: true
      },
      notifications: {
        onNotification: e => alert(e.message)
      },
      rowSize: {
        default: 'small',
        showInControl: true
      },
      searching: {
        enabled: true
      },
      keyText: {
        showInControl: true,
        controlBlock: {},
        sidebar: {}
      },
      rowsGrouping: {
        rowKeyGetter,
        groupByState: [groupByArr, setGroupByArr]
      },
      controlBlock: {
        show: true,
        size: 'xs',
        rightSideInner: [{
          text: 'Обновить',
          contentLeft: <IconRefresh color="inherit" />,
          dropdownIconRender: ctx => <IconRefresh color="inherit" size={ctx.rowSize === 'small' ? 'xs' : 's'} />
        }, {
          text: 'Экспорт',
          contentLeft: <IconSb color="inherit" />,
          dropdownIconRender: ctx => <IconSb color="inherit" size={ctx.rowSize === 'small' ? 'xs' : 's'} />,
          dropdown: {
            items: [{
              value: 'csv',
              label: 'CSV'
            }, {
              value: 'xlsx',
              label: 'Excel'
            }, {
              value: 'pdf',
              label: 'PDF'
            }],
            onItemSelect: (item: any) => alert(\`Экспорт: \${item.label}\`)
          }
        }],
        customFeatures: [starFeature]
      },
      collapsing: {
        enableCollapse: true,
        collapseButtonPlacement: 'inside'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...F.parameters?.docs?.source},description:{story:`### 4. XS: ControlBlock inline collapsing`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '5. XS: Title above (заголовок без коллапсинга)',
  render: () => {
    const {
      rows,
      columnConfig
    } = useBaseSetup();
    const starFeature = useStarFeature({
      embedSize: 's',
      panelStarSize: 'xs'
    });
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      fullScreenEnabled: true,
      columnsControl: {
        enable: true
      },
      notifications: {
        onNotification: e => alert(e.message)
      },
      rowSize: {
        default: 'small',
        showInControl: true
      },
      searching: {
        enabled: true
      },
      collapsing: {
        collapseButtonPlacement: 'above',
        titleText: 'Реестр задач',
        collapseButtonAboveRightSlot: <CustomRightSlot />
      },
      controlBlock: {
        show: true,
        size: 'xs',
        rightSideInner: [{
          text: 'Экспорт',
          contentLeft: <IconSb color="inherit" />,
          dropdownIconRender: ctx => <IconSb color="inherit" size={ctx.rowSize === 'small' ? 'xs' : 's'} />,
          dropdown: {
            items: [{
              value: 'csv',
              label: 'CSV'
            }, {
              value: 'xlsx',
              label: 'Excel'
            }, {
              value: 'pdf',
              label: 'PDF'
            }],
            onItemSelect: (item: any) => alert(\`Экспорт: \${item.label}\`)
          }
        }],
        customFeatures: [starFeature]
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...I.parameters?.docs?.source},description:{story:`### 5. XS: Title above (без коллапсинга)`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '5b. XS: Title inline (заголовок внутри controlBlock)',
  render: () => {
    const {
      rows,
      columnConfig
    } = useBaseSetup();
    const starFeature = useStarFeature({
      embedSize: 's',
      panelStarSize: 'xs'
    });
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      fullScreenEnabled: true,
      columnsControl: {
        enable: true
      },
      notifications: {
        onNotification: e => alert(e.message)
      },
      rowSize: {
        default: 'small',
        showInControl: true
      },
      searching: {
        enabled: true
      },
      collapsing: {
        titleText: 'Реестр задач'
      },
      controlBlock: {
        show: true,
        size: 'xs',
        rightSideInner: [{
          text: 'Экспорт',
          contentLeft: <IconSb color="inherit" />,
          dropdownIconRender: ctx => <IconSb color="inherit" size={ctx.rowSize === 'small' ? 'xs' : 's'} />,
          dropdown: {
            items: [{
              value: 'csv',
              label: 'CSV'
            }, {
              value: 'xlsx',
              label: 'Excel'
            }, {
              value: 'pdf',
              label: 'PDF'
            }],
            onItemSelect: (item: any) => alert(\`Экспорт: \${item.label}\`)
          }
        }],
        customFeatures: [starFeature]
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...L.parameters?.docs?.source},description:{story:`### 5b. XS: Title inline (заголовок внутри controlBlock)`,...L.parameters?.docs?.description}}}})))()}export{z as n,w as t};