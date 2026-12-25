import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Q4 as l,Yg as u,dy as d,tm as f}from"./@salutejs/plasma-icons-BwmVxv9d.js";import{n as p}from"./icons-CmIAIhBl.js";import"./color-C4YDvKZV.js";import{n as m,t as h}from"./TableTabs-DRJWL1DY.js";import{n as g,t as _}from"./Select-DqT1k0YF.js";import{n as v,t as y}from"./storySourceDoc-CZAtbknf.js";import{F as b,P as x,i as S,r as C}from"./TableCanvas-_ivZxqtv.js";import{n as w,t as T}from"./starFeature-DUFR_LZ2.js";var E=n({AllFeaturesWithTabs:()=>P,CollapsingAboveNoTabs:()=>I,ControlledRowSize:()=>V,InlineCollapsing:()=>L,TabsWithoutCollapsing:()=>F,TitleBlockInline:()=>z,TitleBlockStory:()=>R,__namedExportsOrder:()=>H,default:()=>k}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{a(),y(),g(),b(),S(),m(),p(),c(),D=t(r(),1),T(),O=i(),k={title:`Organisms/TableCanvas/ControlBlock`,tags:[`!autodocs`]},A=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui';
import { TableTabs } from '@daisforge/ui';
`,j=()=>{let[e,t]=(0,D.useState)(o);return{rows:e,setRows:t,rowKeyGetter:(0,D.useCallback)(e=>`${e.id}`,[]),columnConfig:(0,D.useMemo)(()=>[{key:`id`,name:`ID`,sortingType:`numberSort`,resizable:!0,keyText:{key:`idKey`,name:`Ключ - ID`,renderCell:({row:e})=>`KEY-${e.id}`}},{key:`task`,name:`Task`,sortingType:`stringSort`,resizable:!0,rowsGrouping:{columnGroupLabel:`Task`}},{key:`priority`,name:`Priority`,sortingType:`stringSort`,resizable:!0,rowsGrouping:{columnGroupLabel:`Priority`}},{key:`issueType`,name:`Issue Type`,resizable:!0,rowsGrouping:{columnGroupLabel:`Issue Type`}},{key:`developer`,name:`Developer`,resizable:!0,rowsGrouping:{columnGroupLabel:`Developer`}},{key:`complete`,name:`% Complete`,sortingType:`numberSort`,resizable:!0,rowsGrouping:{groupByColumn:!1,columnGroupLabel:`% Complete`}}],[])}},M=()=>(0,O.jsx)(`div`,{style:{alignSelf:`stretch`,display:`flex`,alignItems:`center`,border:`1px solid ${s.surfaceInfo}`,color:s.surfaceInfo,backgroundColor:s.surfaceAccentMinor,padding:`0 8px`,fontSize:12,lineHeight:`18px`,whiteSpace:`nowrap`},children:`кастомный слот`}),N=()=>(0,O.jsxs)(`div`,{style:{display:`flex`,gap:4,alignItems:`center`},children:[(0,O.jsx)(x,{icon:(0,O.jsx)(f,{size:`s`}),size:`m`,chevronSize:`xs`,onIconClick:()=>alert(`Icon click`),items:[{value:`copy`,label:`Копировать`},{value:`paste`,label:`Вставить`}],onItemSelect:e=>alert(`Edit: ${e.label}`),domMetadata:{"data-test-id":`edit-mode-compound-btn`}}),(0,O.jsx)(x,{icon:(0,O.jsx)(f,{size:`s`}),size:`m`,chevronSize:`xs`,onIconClick:()=>alert(`Icon click 2`),items:[{value:`copy`,label:`Копировать`},{value:`paste`,label:`Вставить`}],onItemSelect:e=>alert(`Edit 2: ${e.label}`),domMetadata:{"data-test-id":`edit-mode-compound-btn-2`}})]}),P={...v({preCode:A,previewSource:`shown`}),name:`1. Все фичи: Collapsing + TableTabs + ControlBlock`,render:()=>{let{rows:e,setRows:t,rowKeyGetter:n,columnConfig:r}=j(),[i,a]=(0,D.useState)([]),o=(0,D.useState)(()=>new Set),s=(0,D.useState)(!1),c=(0,D.useState)(`tab1`),[p,m]=(0,D.useState)(!1),g=w();return(0,O.jsxs)(h,{tabs:[{tabId:`tab1`,label:`Основная`},{tabId:`tab2`,label:`Архив`},{tabId:`tab3`,label:`Аналитика`}],activeTabIdState:c,rightSlot:(0,O.jsx)(M,{}),collapsing:{enabled:!0,collapseText:`Свернуть таблицу`,expandText:`Развернуть таблицу`,rightSlot:(0,O.jsx)(M,{})},children:[(0,O.jsx)(h.TabPanel,{tabId:`tab1`,children:(0,O.jsx)(C,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,resizableColumn:!0,rowSize:{default:`big`,showInControl:!0},searching:{enabled:!0},keyText:{showInControl:!0,controlBlock:{},sidebar:{}},rowsGrouping:{rowKeyGetter:n,groupByState:[i,a]},selecting:{state:o,rowKeyGetter:n},editing:{emptyCellPlaceholder:!0,onRowsChange:e=>t(e),rowKeyGetter:n,enabled:s,showButtons:!0,editModeLeftSlot:(0,O.jsx)(N,{})},controlBlock:{show:!0,size:`m`,rightSideInner:[{text:`Загрузить`,contentLeft:(0,O.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,O.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`})},{text:`Выгрузить`,contentLeft:(0,O.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,O.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`})},{text:`Экспорт`,contentLeft:(0,O.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,O.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`}),dropdown:{items:[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}}],customFeatures:[{value:`refresh`,label:`Обновить`,Icon:u,onClick:()=>alert(`Обновить`),dividerLeft:!0},{value:`favorite`,label:`Избранное`,Icon:l,onClick:()=>alert(`Избранное`),mandatory:!0,details:{type:`switch`,label:`В избранном`,checked:p,onChange:e=>m(e.target.checked)}},{value:`add-row`,label:`Добавить строку`,Icon:d,onClick:()=>alert(`Добавить строку`),dividerLeft:!0,canBeCompressedInToolsMenu:!1},g]}},columnConfig:r,rows:e})}),(0,O.jsx)(h.TabPanel,{tabId:`tab2`,children:(0,O.jsx)(`div`,{style:{padding:24},children:`Архивные данные`})}),(0,O.jsx)(h.TabPanel,{tabId:`tab3`,children:(0,O.jsx)(`div`,{style:{padding:24},children:`Аналитика`})})]})}},F={...v({preCode:A,previewSource:`shown`}),name:`2. TableTabs + ControlBlock (без коллапсинга)`,render:()=>{let{rows:e,columnConfig:t}=j(),n=(0,D.useState)(`tab1`),r=w();return(0,O.jsxs)(h,{tabs:[{tabId:`tab1`,label:`Данные`},{tabId:`tab2`,label:`Настройки`}],activeTabIdState:n,rightSlot:(0,O.jsx)(M,{}),children:[(0,O.jsx)(h.TabPanel,{tabId:`tab1`,children:(0,O.jsx)(C,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,rowSize:{default:`big`,showInControl:!0},searching:{enabled:!0},keyText:{showInControl:!0,controlBlock:{},sidebar:{}},controlBlock:{show:!0,size:`m`,rightSideInner:[{text:`Экспорт`,contentLeft:(0,O.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,O.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`}),dropdown:{items:[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}}],customFeatures:[{value:`refresh`,label:`Обновить`,Icon:u,onClick:()=>alert(`Обновить`)},r]}},columnConfig:t,rows:e})}),(0,O.jsx)(h.TabPanel,{tabId:`tab2`,children:(0,O.jsx)(`div`,{style:{padding:24},children:`Настройки`})})]})}},I={...v({preCode:A,previewSource:`shown`}),name:`3. Collapsing above + ControlBlock (без табов)`,render:()=>{let{rows:e,columnConfig:t}=j(),n=w();return(0,O.jsx)(C,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,rowSize:{default:`big`,showInControl:!0},searching:{enabled:!0},keyText:{showInControl:!0,controlBlock:{},sidebar:{}},controlBlock:{show:!0,size:`m`,rightSideInner:[{text:`Загрузить`,contentLeft:(0,O.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,O.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`})},{text:`Экспорт`,contentLeft:(0,O.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,O.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`}),dropdown:{items:[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}}],customFeatures:[n]},collapsing:{enableCollapse:!0,collapseButtonPlacement:`above`,collapseButtonAboveRightSlot:(0,O.jsx)(M,{})}},columnConfig:t,rows:e})}},L={...v({preCode:A,previewSource:`shown`}),name:`4. ControlBlock с inline collapsing`,render:()=>{let{rows:e,rowKeyGetter:t,columnConfig:n}=j(),[r,i]=(0,D.useState)([]),a=w();return(0,O.jsx)(C,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,rowSize:{default:`big`,showInControl:!0},searching:{enabled:!0},keyText:{showInControl:!0,controlBlock:{},sidebar:{}},rowsGrouping:{rowKeyGetter:t,groupByState:[r,i]},controlBlock:{show:!0,size:`m`,rightSideInner:[{text:`Обновить`,contentLeft:(0,O.jsx)(u,{color:`inherit`}),dropdownIconRender:e=>(0,O.jsx)(u,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`})},{text:`Экспорт`,contentLeft:(0,O.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,O.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`}),dropdown:{items:[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}}],customFeatures:[a]},collapsing:{enableCollapse:!0,collapseButtonPlacement:`inside`}},columnConfig:n,rows:e})}},R={...v({preCode:A,previewSource:`shown`}),name:`5. Title above (заголовок без коллапсинга)`,render:()=>{let{rows:e,columnConfig:t}=j(),n=w();return(0,O.jsx)(C,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,rowSize:{default:`big`,showInControl:!0},searching:{enabled:!0},collapsing:{collapseButtonPlacement:`above`,titleText:`Реестр задач`,collapseButtonAboveRightSlot:(0,O.jsx)(M,{})},controlBlock:{show:!0,size:`m`,rightSideInner:[{text:`Экспорт`,contentLeft:(0,O.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,O.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`}),dropdown:{items:[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}}],customFeatures:[n]}},columnConfig:t,rows:e})}},z={...v({preCode:A,previewSource:`shown`}),name:`5b. Title inline (заголовок внутри controlBlock)`,render:()=>{let{rows:e,columnConfig:t}=j(),n=w();return(0,O.jsx)(C,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,rowSize:{default:`big`,showInControl:!0},searching:{enabled:!0},collapsing:{titleText:`Реестр задач`},controlBlock:{show:!0,size:`m`,rightSideInner:[{text:`Экспорт`,contentLeft:(0,O.jsx)(f,{color:`inherit`}),dropdownIconRender:e=>(0,O.jsx)(f,{color:`inherit`,size:e.rowSize===`small`?`xs`:`s`}),dropdown:{items:[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}}],customFeatures:[n]}},columnConfig:t,rows:e})}},B=[{label:`small`,value:`small`},{label:`medium`,value:`medium`},{label:`big`,value:`big`}],V={...v({preCode:A,previewSource:`shown`}),name:`6. Размер строк снаружи (rowSize.state)`,render:()=>{let{rows:e,columnConfig:t}=j(),n=(0,D.useState)(`medium`),[r,i]=n;return(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`div`,{style:{maxWidth:320,marginBottom:12},children:(0,O.jsx)(_,{label:`Размер строк (вне таблицы)`,value:r,onChange:e=>i(e),items:B})}),(0,O.jsx)(C,{tableConfig:{containerStyle:{height:`60vh`},rowSize:{state:n,showInControl:!0},controlBlock:{show:!0,size:`m`}},columnConfig:t,rows:e})]})}},H=[`AllFeaturesWithTabs`,`TabsWithoutCollapsing`,`CollapsingAboveNoTabs`,`InlineCollapsing`,`TitleBlockStory`,`TitleBlockInline`,`ControlledRowSize`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '1. Все фичи: Collapsing + TableTabs + ControlBlock',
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
    const starFeature = useStarFeature();
    return <TableTabs tabs={[{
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
          resizableColumn: true,
          rowSize: {
            default: 'big',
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
            size: 'm',
            rightSideInner: [{
              text: 'Загрузить',
              contentLeft: <IconSb color="inherit" />,
              // Пользовательская кнопка сама подгоняет иконку под
              // дропдаун: мельче на маленьком rowSize. Готовый
              // contentLeft мы не трогаем, размер задаёт автор кнопки.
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
              dividerLeft: true,
              // Pinned-фича: НЕ уходит в overflow-дропдаун при сжатии,
              // всегда остаётся видимой в правой части
              canBeCompressedInToolsMenu: false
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
}`,...P.parameters?.docs?.source},description:{story:`### 1. Все фичи: Collapsing (above) + TableTabs + ControlBlock

Демонстрация максимальной конфигурации:
- Коллапсинг above с rightSlot
- TableTabs с rightSlot и коллапсингом
- ControlBlock со всеми фичами: editing с editModeLeftSlot, search,
  rightSideInner, customFeatures с dividerLeft, keyText, rowSize, fullScreen`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '2. TableTabs + ControlBlock (без коллапсинга)',
  render: () => {
    const {
      rows,
      columnConfig
    } = useBaseSetup();
    const activeTabState = useState<string | number>('tab1');
    const starFeature = useStarFeature();
    return <TableTabs tabs={[{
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
          rowSize: {
            default: 'big',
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
            size: 'm',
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
}`,...F.parameters?.docs?.source},description:{story:`### 2. TableTabs + ControlBlock (без коллапсинга)

TableTabs с кастомным слотом справа, без коллапсинга.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '3. Collapsing above + ControlBlock (без табов)',
  render: () => {
    const {
      rows,
      columnConfig
    } = useBaseSetup();
    const starFeature = useStarFeature();
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      fullScreenEnabled: true,
      rowSize: {
        default: 'big',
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
        size: 'm',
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
}`,...I.parameters?.docs?.source},description:{story:`### 3. Collapsing (above) + ControlBlock (без табов)

Коллапсинг с rightSlot над таблицей, без TableTabs.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '4. ControlBlock с inline collapsing',
  render: () => {
    const {
      rows,
      rowKeyGetter,
      columnConfig
    } = useBaseSetup();
    const [groupByArr, setGroupByArr] = useState<string[]>([]);
    const starFeature = useStarFeature();
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      fullScreenEnabled: true,
      rowSize: {
        default: 'big',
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
        size: 'm',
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
}`,...L.parameters?.docs?.source},description:{story:`### 4. ControlBlock inline collapsing (без табов, без above)

Коллапсинг inline — кнопка внутри controlBlock.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '5. Title above (заголовок без коллапсинга)',
  render: () => {
    const {
      rows,
      columnConfig
    } = useBaseSetup();
    const starFeature = useStarFeature();
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      fullScreenEnabled: true,
      rowSize: {
        default: 'big',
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
        size: 'm',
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
}`,...R.parameters?.docs?.source},description:{story:"### 5. Title above (через collapsing API, без коллапсинга)\n\nЗаголовок таблицы через `collapsing.titleText` + `collapseButtonPlacement: 'above'`, без enableCollapse.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '5b. Title inline (заголовок внутри controlBlock)',
  render: () => {
    const {
      rows,
      columnConfig
    } = useBaseSetup();
    const starFeature = useStarFeature();
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      fullScreenEnabled: true,
      rowSize: {
        default: 'big',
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
        size: 'm',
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
}`,...z.parameters?.docs?.source},description:{story:"### 5b. Title inline (заголовок внутри controlBlock)\n\n`collapsing.titleText` без `collapseButtonPlacement` (default='inside') — заголовок внутри controlBlock слева.",...z.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: '6. Размер строк снаружи (rowSize.state)',
  render: () => {
    const {
      rows,
      columnConfig
    } = useBaseSetup();
    const rowSizeState = useState<SIZE>('medium');
    const [rowSize, setRowSize] = rowSizeState;
    return <div>
        <div style={{
        maxWidth: 320,
        marginBottom: 12
      }}>
          <Select label="Размер строк (вне таблицы)" value={rowSize} onChange={value => setRowSize(value as SIZE)} items={ROW_SIZE_OPTIONS} />
        </div>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '60vh'
        },
        rowSize: {
          state: rowSizeState,
          showInControl: true
        },
        controlBlock: {
          show: true,
          size: 'm'
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...V.parameters?.docs?.source},description:{story:"### 6. Размер строк снаружи (rowSize.state)\n\n`rowSize.state` — кортеж `[size, setSize]`: размер строк хранит потребитель. Переключатель\nвне таблицы и кнопка в controlBlock меняют одно и то же значение.",...V.parameters?.docs?.description}}}})))()}export{U as n,E as t};