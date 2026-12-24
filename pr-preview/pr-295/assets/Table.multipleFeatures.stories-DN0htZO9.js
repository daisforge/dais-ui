import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{a as o,o as s}from"./styled-components-CMV6qvmi.js";import{A as c,it as l,k as u,rt as d}from"./@salutejs/sdds-finai-DtjNvnZB.js";import{$g as f,h_ as p,ym as m}from"./@salutejs/plasma-icons-D48lM5xF.js";import{n as h}from"./icons-BFePHojy.js";import{n as g,t as _}from"./Table-CbHmb_c4.js";import{i as v,r as y}from"./Tooltip-5WVuFt4k.js";import{i as b,r as x}from"./TextField-D4i5TnAr.js";import{n as S,t as C}from"./Switch-SBtATsc_.js";import{n as w,t as T}from"./storySourceDoc-CZAtbknf.js";import{n as E,t as D}from"./DocStoryTemplate-BhHuWs1R.js";var O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{i(),E(),T(),c(),l(),S(),g(),b(),v(),h(),O=t(n(),1),o(),k=r(),A={title:`Organisms/Table/MultipleFeatures`,tags:[`!autodocs`],parameters:{docs:{page:D}}},j=s.div`
  & .popover-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`,M=`
import { ColumnConfig, RenderSubRowCell, Switch, Table, SortColumn, TableConfig } from '@daisforge/ui';
import { TextField } from '@daisforge/ui';
import { Tooltip } from '@daisforge/ui';
import { IconRefresh, IconResetOutline, IconSber } from '@daisforge/ui';
import React, { useCallback, useMemo, useState } from 'react';
import { SortColumn } from 'react-data-grid';
`,N=()=>(0,k.jsx)(j,{children:(0,k.jsx)(y,{text:`Кастомная фича обновить`,trigger:`hover`,mouseEnterDelay:750,usePortal:!0,animated:!0,target:(0,k.jsx)(u,{size:`m`,onClick:()=>{alert(`Click on customFeatureRefresh in ControlBlock`)},style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,k.jsx)(p,{size:`s`})})})}),P=()=>(0,k.jsx)(u,{size:`m`,onClick:()=>{alert(`Click on customFeature1 in ControlBlock`)},style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,k.jsx)(m,{size:`s`})}),F=()=>(0,k.jsx)(u,{size:`m`,onClick:()=>{alert(`Click on customFeatureLabel2 in ControlBlock`)},title:`custom feature 2`,style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,k.jsx)(m,{size:`s`})}),I=()=>(0,k.jsx)(u,{size:`m`,onClick:()=>{alert(`Click on customFeatureLabel3 in ControlBlock`)},title:`custom feature 3`,style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,k.jsx)(m,{size:`s`})}),L=()=>(0,k.jsx)(u,{size:`m`,onClick:()=>{alert(`Click on customFeatureStatus in ControlBlock`)},title:`custom feature status`,style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,k.jsx)(m,{size:`s`})}),R={name:`Пример конфигурации с подключением множественных функциональных возможностей`,...w({preCode:M,previewSource:`shown`}),render:()=>{let[e,t]=(0,O.useState)(!1),n=(0,O.useMemo)(()=>[{key:`task`,name:`Task`,minWidth:200,sortingType:`stringSort`,resizable:!0,renderSummaryCell:()=>`Итого`,editingCell:{component:`inputString`,editedSuccessfully:{value:e=>e.done}},subRow:{isColumnWithArrow:({keyText:e})=>!e.toLowerCase().startsWith(`key`),keyOfColumnInSubRow:`task`,renderSubRowCell:(e,t)=>(0,k.jsxs)(`span`,{style:{overflow:`hidden`,whiteSpace:`nowrap`,textOverflow:`ellipsis`},children:[e.row.task,`lvl=`,t]}),editingCell:{component:`select`,options:{type:`constant`,options:[{text:`kek`,value:`kek`},{text:`mek`,value:`mek`}]}}},keyText:{key:`id`,name:`Ключ - Task`,renderCell:({row:e})=>e.id,subRow:{keyOfColumnInSubRow:`id`,isColumnWithArrow:({keyText:e})=>!!e.toLowerCase().startsWith(`key`)}},rowsGrouping:{columnGroupLabel:`Task`}},...e?[{key:`priority`,name:`Priority`,resizable:!0,sortingType:`stringSort`,subRow:{keyOfColumnInSubRow:`issueType`,editingCell:{component:`inputString`}},filtering:{component:`select`,keyInFilterState:`priority`,valueInRow:e=>e.priority,filter:{typeOfValue:`single`,filteringType:(e,t)=>e===`All`||t===e},selectOptions:{type:`constant`,options:[{value:`All`,text:`All`},{value:`High`,text:`High`},{value:`Critical`,text:`Critical`},{value:`Medium`,text:`Medium`},{value:`Low`,text:`Low`}]}},editingCell:{component:`select`,options:{type:`constant`,options:[{value:`High`,text:`High`},{value:`Critical`,text:`Critical`},{value:`Medium`,text:`Medium`},{value:`Low`,text:`Low`}]}}}]:[],{key:`issueType`,name:`issueType`,sortingType:`stringSort`,resizable:!0,filtering:{component:`select`,selectOptions:{type:`stateInHeaderContext`,optionsKeyInHeaderContext:`issueTypeOptions`},keyInFilterState:`issueType`,valueInRow:e=>e.issueType,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e.length||e.some(e=>e===t)}},editingCell:{component:`select`,options:{type:`stateInRowContext`,optionsKeyInRowContext:`issueTypeOptions`}},subRow:{keyOfColumnInSubRow:`issueType`,editingCell:{component:`inputString`}},rowsGrouping:{columnGroupLabel:`issueType`}},{key:`developer`,name:`Developer`,resizable:!0,sortingType:`stringSort`,filtering:{component:`input`,keyInFilterState:`developer`,valueInRow:e=>e.developer,filter:`startWith`},editingCell:{component:`inputString`}},{key:`complete`,name:`% Complete`,resizable:!0,sortingType:`numberSort`,filtering:{component:`input`,keyInFilterState:`complete`,valueInRow:e=>e.complete,filter:(e,t)=>(+t||0)>=(+e||0)},editingCell:{component:`inputNumber`,error:{value:e=>e.done}},subRow:{keyOfColumnInSubRow:`complete`,editingCell:{component:`inputNumber`}}},{key:`tr`,resizable:!0,name:`tr.kkk`,sortingType:`stringSort`}],[e]),[r,i]=(0,O.useState)(a),[o,s]=(0,O.useState)([]),c=(0,O.useState)({task:``,priority:`All`,issueType:[],developer:``,complete:void 0,globalTask:``}),l=(0,O.useState)([]),u=(0,O.useState)(()=>new Set),h=(0,O.useMemo)(()=>({issueTypeOptions:[{text:`Bug`,value:`Bug1`},{text:`Improvement`,value:`Improvement`},{text:`Epic`,value:`Epic`},{text:`Story`,value:`Story`}]}),[]),g=(0,O.useMemo)(()=>({issueTypeOptions:[{text:`Bug`,value:`Bug`},{text:`Improvement`,value:`Improvement`},{text:`Epic`,value:`Epic`},{text:`Story`,value:`Story`}]}),[]),[v,y]=(0,O.useState)(!0),[b,S]=(0,O.useState)(!1),[w,T]=(0,O.useState)(!1),E=(0,O.useCallback)(e=>`${e.id}`,[]),D=(0,O.useMemo)(()=>({rowKeyGetter:E,getSubRows:e=>e.subRows}),[E]);return(0,k.jsxs)(`div`,{children:[(0,k.jsx)(C,{style:{width:`fit-content`},label:w?`Скрыть overlay`:`Показать overlay`,checked:w,onChange:()=>T(e=>!e)}),(0,k.jsx)(C,{style:{width:`fit-content`},label:`Включить колонки Title и Priority`,checked:e,onChange:()=>t(e=>!e)}),(0,k.jsx)(C,{style:{width:`fit-content`},label:`Включить блок управления`,checked:v,onChange:()=>y(e=>!e)}),(0,k.jsx)(_,{tableConfig:{css:`
              & .rdg-control-block-container {
                background-color: red;
                min-height: 200px;
              }
            `,loadingOverlay:{active:w,showSubtitleDelay:5e3,subtitle:`Данные обрабатываются, обычно это занимает не более 10 секунд`},containerStyle:{height:700},fullScreenEnabled:{showInControl:!0,domMetadata:{className:`someClassForFullScreenEnabled`,dataAttributes:{"data-test-fullscreen-enabled":`test-fullscreen-enabled`}}},columnsControl:{enable:!0,pinnedDefault:[`task`,`developer`]},rowSize:{showInControl:!0,domMetadata:{className:`someTestClassForRowSize`,dataAttributes:{"data-test-row-size":`test-row-size`}}},keyText:{showInControl:!0,controlBlock:{domMetadata:{className:`someTestClassForKeyTextInControlBlock`,dataAttributes:{"data-test-key-text-control-block":`test-key-text-control-block`}}},sidebar:{domMetadata:{className:`someTestClassForKeyTextInSidebar`,dataAttributes:{"data-test-key-text-sidebar":`test-key-text-sidebar`}}}},summaryRows:{showDefault:!0,showInControl:!0,domMetadata:{className:`someTestClassForSummaryRows`,dataAttributes:{"data-test-summary-rows":`test-summary-rows`}}},searching:{enabled:!0,searchClasses:`someClassForSearch`,debounceDelay:400,domMetadata:{className:`someTestClassForSearch`,dataAttributes:{"data-test-searching":`test-searching`}}},controlBlock:{show:v,rightSideInner:[{text:`Label`,contentLeft:(0,k.jsx)(m,{color:`inherit`}),view:`linkAccent`,className:`test`,"data-test-id":`Label right 1`},{text:`Скачать`,contentLeft:(0,k.jsx)(m,{color:`inherit`}),className:`test2`,"data-test-id":`store2`},{text:`Выгрузить`,contentLeft:(0,k.jsx)(m,{color:`inherit`})}],customFeatures:[{value:`customFeatureRefresh`,CustomIconRender:N,details:{type:`button`,label:`Обновить`,onClick:()=>alert(`Click for customFeatureRefresh in Sidebar`),icon:(0,k.jsx)(p,{size:`s`}),"data-test-id":`store3`}},{value:`customFeature1`,CustomIconRender:P,details:{type:`button`,label:`Label1`,onClick:()=>alert(`Click for customFeature1 in Sidebar`),icon:(0,k.jsx)(m,{size:`s`})}},{value:`Label2`,label:`Label2`,CustomIconRender:F,details:{type:`button`,label:`Label2`,onClick:()=>alert(`Click for customFeatureLabel2 in sidebar`),icon:(0,k.jsx)(m,{size:`s`})}},{value:`Label3`,label:`Label3`,CustomIconRender:I,details:{type:`button`,label:`Label3`,onClick:()=>alert(`Click for customFeatureLabel3 in Sidebar`),icon:(0,k.jsx)(m,{size:`s`})}},{value:`statusSelect`,CustomIconRender:L,details:{type:`select`,label:`Статус`,icon:(0,k.jsx)(m,{size:`s`}),value:b?`active`:`inactive`,options:[{value:`active`,label:`Активный`},{value:`inactive`,label:`Неактивный Неактивный`}],onChange:e=>S(e===`active`),"data-test-id":`store4`}}],massActionPanel:{buttons:[{type:`button`,view:`secondary`,text:`Label long text`,contentLeft:(0,k.jsx)(m,{color:`inherit`}),disabled:!0,disabledTooltipProps:{text:`Tooltip for long text`,placement:`top`,mouseEnterDelay:750},dropdown:{onItemSelect:(e,t)=>alert(e.value),items:[{value:`Some label 1`,label:`Some label 1`,items:[{value:`some-inner-label1`,label:`some-inner-label1`}]},{value:`Some label 2`,label:`Some label 2`}]},"data-test-id":`Label left 1`},{type:`button`,view:`secondary`,text:`Label`,contentLeft:(0,k.jsx)(m,{color:`inherit`}),dropdown:{onItemSelect:(e,t)=>alert(e.value),items:[{value:`Some label 1`,label:`Some label 1`,items:[{value:`some-inner-label1`,label:`some-inner-label1`}]},{value:`Some label 2`,label:`Some label 2`}]},"data-test-id":`Label left 1`},{type:`button`,view:`secondary`,text:`Label`,contentLeft:(0,k.jsx)(m,{color:`inherit`}),dropdown:{onItemSelect:(e,t)=>alert(e.value),items:[{value:`Some label 1`,label:`Some label 1`,items:[{value:`some-inner-label1`,label:`some-inner-label1`}]},{value:`Some label 2`,label:`Some label 2`}]},"data-test-id":`Label left 1`},{type:`button`,view:`accent`,text:`Label`,contentLeft:(0,k.jsx)(m,{color:`inherit`}),dropdown:{onItemSelect:(e,t)=>alert(e.value),items:[{value:`Some label 1`,label:`Some label 1`,items:[{value:`some-inner-label1`,label:`some-inner-label1`}]},{value:`Some label 2`,label:`Some label 2`}]},"data-test-id":`Label left 1`}]}},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[o,s],groupedColumnProps:{name:(0,k.jsx)(k.Fragment,{children:`моя группировка`}),resizable:!0},domMetadata:{className:`someTestClassForRowsGroupingButton`,dataAttributes:{}}},filtering:{state:c,filtersInfo:{task:{label:`task`,clearedValue:``},priority:{label:`Some Label`,clearedValue:`All`},issueType:{label:`issueType`,clearedValue:[]},complete:{label:`complete`,clearedValue:void 0},developer:{label:`Developer`,clearedValue:``},globalTask:{label:`Global`,clearedValue:``}},sidebarConfig:{items:{globalTask:{label:`some global`,customRenderFn:(e,t)=>(0,k.jsx)(x,{value:e.globalTask,onChange:e=>{t(t=>({...t,globalTask:e.target.value}))}})}}},chipStyle:(e,t)=>`groupLabel`in e&&e?.groupLabel===`issueType`&&t&&t.label===`Bug`?{background:`red`}:{},renderGroupLabel:e=>e.groupLabel===`issueType`?`issueTypeCustomLabel`:e.groupLabel,renderChipLabel:(e,t)=>e&&e.groupLabel===`issueType`?t.id.toString():t.label.toString()},selecting:{state:u,rowKeyGetter:E,selectingRules:{levels:`all`},showDefault:!1,controlBlock:{domMetadata:{className:`customClassForSelectingInControlBlock`,dataAttributes:{"data-test-selecting":`test-selecting`}}},sidebar:{domMetadata:{className:`customClassForSelectingInSidebar`,dataAttributes:{"data-test-selecting-sidebar":`test-selecting-sidebar`}}}},sorting:{state:l},editing:{onRowsChange:i,rowKeyGetter:E,domMetadata:{className:`editingCustomClass`,dataAttributes:{"data-test-editing":`test-editing`}}},subRows:D,resizableColumn:!0,sidebarConfig:{defaultTabs:[{id:`tableSettings`,domMetadata:{className:`someClassForTableSettingsInSidebar`,dataAttributes:{"data-test-table-settings":`test-table-setting`}},customGeneralSettingsSlot:(0,k.jsx)(`div`,{children:`Some custom render for tableSettings`}),titleRightSlot:(0,k.jsx)(d,{contentLeft:(0,k.jsx)(f,{size:`xs`}),view:`secondary`,onClick:()=>alert(`Вид по умолчанию`),size:`xs`,children:`Вид по умолчанию`})},{id:`filtering`,domMetadata:{className:`someClassForTableFilteringInSidebar`,dataAttributes:{"data-test-table-filtering":`test-table-filtering`}}},{id:`columns`,domMetadata:{className:`someClassForTableColumnsInSidebar`,dataAttributes:{"data-test-table-columns":`test-table-columns`}}}]}},columnConfig:n,rows:r,topSummaryRows:[0],bottomSummaryRows:[0],headerContextValue:h,rowContextValue:g})]})}},z=[`MultipleFeatures`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Пример конфигурации с подключением множественных функциональных возможностей',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [bool, setBool] = useState(false);
    const columnsCC = useMemo((): readonly ColumnConfig<Row>[] => [{
      key: 'task',
      name: 'Task',
      minWidth: 200,
      sortingType: 'stringSort',
      resizable: true,
      renderSummaryCell: () => 'Итого',
      editingCell: {
        component: 'inputString',
        editedSuccessfully: {
          value: row => row.done
        }
      },
      subRow: {
        isColumnWithArrow: ({
          keyText
        }) => {
          if (keyText.toLowerCase().startsWith('key')) {
            return false;
          }
          return true;
        },
        keyOfColumnInSubRow: 'task',
        renderSubRowCell: ((renderCellProps, lvl) => <span style={{
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis'
        }}>
                {renderCellProps.row.task}
                lvl={lvl}
              </span>) as RenderSubRowCell<Row>,
        editingCell: {
          component: 'select',
          options: {
            type: 'constant',
            options: [{
              text: 'kek',
              value: 'kek'
            }, {
              text: 'mek',
              value: 'mek'
            }]
          }
        }
      },
      keyText: {
        key: 'id',
        name: 'Ключ - Task',
        renderCell: ({
          row
        }) => row.id,
        subRow: {
          keyOfColumnInSubRow: 'id',
          isColumnWithArrow: ({
            keyText
          }) => {
            if (keyText.toLowerCase().startsWith('key')) {
              return true;
            }
            return false;
          }
        }
      },
      rowsGrouping: {
        columnGroupLabel: 'Task'
      }
    }, ...(bool ? [{
      key: 'priority',
      name: 'Priority',
      resizable: true,
      sortingType: 'stringSort',
      subRow: {
        keyOfColumnInSubRow: 'issueType',
        editingCell: {
          component: 'inputString'
        }
      },
      filtering: {
        component: 'select',
        keyInFilterState: 'priority',
        valueInRow: r => r.priority,
        filter: {
          typeOfValue: 'single',
          filteringType: (fv, rv) => fv !== 'All' ? rv === fv : true
        },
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
        }
      },
      editingCell: {
        component: 'select',
        options: {
          type: 'constant',
          options: [{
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
        }
      }
    }] as readonly ColumnConfig<Row>[] : []), {
      key: 'issueType',
      name: 'issueType',
      sortingType: 'stringSort',
      resizable: true,
      filtering: {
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
      },
      editingCell: {
        component: 'select',
        options: {
          type: 'stateInRowContext',
          optionsKeyInRowContext: 'issueTypeOptions'
        }
      },
      subRow: {
        keyOfColumnInSubRow: 'issueType',
        editingCell: {
          component: 'inputString'
        }
      },
      rowsGrouping: {
        columnGroupLabel: 'issueType'
      }
    }, {
      key: 'developer',
      name: 'Developer',
      resizable: true,
      sortingType: 'stringSort',
      filtering: {
        component: 'input',
        keyInFilterState: 'developer',
        valueInRow: r => r.developer,
        filter: 'startWith'
      },
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'complete',
      name: '% Complete',
      resizable: true,
      sortingType: 'numberSort',
      filtering: {
        component: 'input',
        keyInFilterState: 'complete',
        valueInRow: r => r.complete,
        filter: (fv, rv) => (+rv || 0) >= (+fv || 0)
      },
      editingCell: {
        component: 'inputNumber',
        error: {
          value: row => row.done
        }
      },
      subRow: {
        keyOfColumnInSubRow: 'complete',
        editingCell: {
          component: 'inputNumber'
        }
      }
    }, {
      key: 'tr',
      resizable: true,
      name: 'tr.kkk',
      sortingType: 'stringSort'
      // editingCell: { component: 'inputString' },
    }], [bool]);
    const [rows, setRows] = useState(createRows);
    const [groupByArr, setGroupByArr] = useState<string[]>([]);
    const filteringStateAndSetter = useState({
      task: '',
      priority: 'All',
      issueType: [],
      developer: '',
      complete: undefined,
      globalTask: ''
    });
    const sortingStateAndSetter = useState<readonly SortColumn[]>([]);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string> => new Set());
    const headerContextValue = useMemo(() => ({
      issueTypeOptions: [{
        text: 'Bug',
        value: 'Bug1'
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
    const rowContextValue = useMemo(() => ({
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
    const [controlBlock, setControlBlock] = useState(true);
    const [isCustomFeatureActive, setIsCustomFeatureActive] = useState(false);
    const [isVisibleLoadingOverlay, setIsVisibleLoadingOverlay] = useState(false);
    const rowKeyGetter = useCallback((r: Row) => \`\${r.id}\`, []);
    const tableConfigSubRows = useMemo(() => ({
      rowKeyGetter,
      getSubRows: (r: Row) => r.subRows
    }), [rowKeyGetter]);
    return <div>
        <Switch style={{
        width: 'fit-content'
      }} label={isVisibleLoadingOverlay ? 'Скрыть overlay' : 'Показать overlay'} checked={isVisibleLoadingOverlay} onChange={() => setIsVisibleLoadingOverlay(prev => !prev)} />
        <Switch style={{
        width: 'fit-content'
      }} label="Включить колонки Title и Priority" checked={bool} onChange={() => setBool(prev => !prev)} />
        <Switch style={{
        width: 'fit-content'
      }} label="Включить блок управления" checked={controlBlock} onChange={() => setControlBlock(prev => !prev)} />
        <Table tableConfig={{
        css: \`
              & .rdg-control-block-container {
                background-color: red;
                min-height: 200px;
              }
            \`,
        loadingOverlay: {
          active: isVisibleLoadingOverlay,
          showSubtitleDelay: 5000,
          subtitle: 'Данные обрабатываются, обычно это занимает не более 10 секунд'
        },
        containerStyle: {
          height: 700
        },
        fullScreenEnabled: {
          showInControl: true,
          domMetadata: {
            className: 'someClassForFullScreenEnabled',
            dataAttributes: {
              'data-test-fullscreen-enabled': 'test-fullscreen-enabled'
            }
          }
        },
        columnsControl: {
          enable: true,
          pinnedDefault: ['task', 'developer']
        },
        rowSize: {
          showInControl: true,
          domMetadata: {
            className: 'someTestClassForRowSize',
            dataAttributes: {
              'data-test-row-size': 'test-row-size'
            }
          }
        },
        keyText: {
          showInControl: true,
          controlBlock: {
            domMetadata: {
              className: 'someTestClassForKeyTextInControlBlock',
              dataAttributes: {
                'data-test-key-text-control-block': 'test-key-text-control-block'
              }
            }
          },
          sidebar: {
            domMetadata: {
              className: 'someTestClassForKeyTextInSidebar',
              dataAttributes: {
                'data-test-key-text-sidebar': 'test-key-text-sidebar'
              }
            }
          }
        },
        summaryRows: {
          showDefault: true,
          showInControl: true,
          domMetadata: {
            className: 'someTestClassForSummaryRows',
            dataAttributes: {
              'data-test-summary-rows': 'test-summary-rows'
            }
          }
        },
        searching: {
          enabled: true,
          searchClasses: 'someClassForSearch',
          debounceDelay: 400,
          domMetadata: {
            className: 'someTestClassForSearch',
            dataAttributes: {
              'data-test-searching': 'test-searching'
            }
          }
        },
        controlBlock: {
          show: controlBlock,
          rightSideInner: [{
            text: 'Label',
            contentLeft: <IconSber color="inherit" />,
            view: 'linkAccent',
            className: 'test',
            'data-test-id': 'Label right 1'
          }, {
            text: 'Скачать',
            contentLeft: <IconSber color="inherit" />,
            className: 'test2',
            'data-test-id': 'store2'
          }, {
            text: 'Выгрузить',
            contentLeft: <IconSber color="inherit" />
          }],
          customFeatures: [{
            value: 'customFeatureRefresh',
            CustomIconRender: RefreshFeatureIcon,
            details: {
              type: 'button',
              label: 'Обновить',
              onClick: () => alert('Click for customFeatureRefresh in Sidebar'),
              icon: <IconRefresh size="s" />,
              'data-test-id': 'store3'
            }
          }, {
            value: 'customFeature1',
            CustomIconRender: CustomFeature1Icon,
            details: {
              type: 'button',
              label: 'Label1',
              onClick: () => alert('Click for customFeature1 in Sidebar'),
              icon: <IconSber size="s" />
            }
          }, {
            value: 'Label2',
            label: 'Label2',
            CustomIconRender: Label2FeatureIcon,
            details: {
              type: 'button',
              label: 'Label2',
              onClick: () => alert('Click for customFeatureLabel2 in sidebar'),
              icon: <IconSber size="s" />
            }
          }, {
            value: 'Label3',
            label: 'Label3',
            CustomIconRender: Label3FeatureIcon,
            details: {
              type: 'button',
              label: 'Label3',
              onClick: () => alert('Click for customFeatureLabel3 in Sidebar'),
              icon: <IconSber size="s" />
            }
          }, {
            value: 'statusSelect',
            CustomIconRender: StatusSelectFeatureIcon,
            details: {
              type: 'select',
              label: 'Статус',
              icon: <IconSber size="s" />,
              value: isCustomFeatureActive ? 'active' : 'inactive',
              options: [{
                value: 'active',
                label: 'Активный'
              }, {
                value: 'inactive',
                label: 'Неактивный Неактивный'
              }],
              onChange: value => setIsCustomFeatureActive(value === 'active'),
              'data-test-id': 'store4'
            }
          }],
          massActionPanel: {
            buttons: [{
              type: 'button',
              view: 'secondary',
              text: 'Label long text',
              contentLeft: <IconSber color="inherit" />,
              disabled: true,
              disabledTooltipProps: {
                text: 'Tooltip for long text',
                placement: 'top',
                mouseEnterDelay: 750
              },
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
              view: 'secondary',
              text: 'Label',
              contentLeft: <IconSber color="inherit" />,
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
              view: 'secondary',
              text: 'Label',
              contentLeft: <IconSber color="inherit" />,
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
              contentLeft: <IconSber color="inherit" />,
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
            }]
          }
        },
        rowsGrouping: {
          rowKeyGetter: r => r.id,
          groupByState: [groupByArr, setGroupByArr],
          groupedColumnProps: {
            name: <>моя группировка</>,
            resizable: true
          },
          domMetadata: {
            className: 'someTestClassForRowsGroupingButton',
            dataAttributes: {
              // 'data-test-rows-grouping': 'test-rows-grouping',
            }
          }
        },
        filtering: {
          state: filteringStateAndSetter,
          filtersInfo: {
            task: {
              label: 'task',
              clearedValue: ''
            },
            priority: {
              label: 'Some Label',
              clearedValue: 'All'
            },
            issueType: {
              label: 'issueType',
              clearedValue: []
            },
            complete: {
              label: 'complete',
              clearedValue: undefined
            },
            developer: {
              label: 'Developer',
              clearedValue: ''
            },
            globalTask: {
              label: 'Global',
              clearedValue: ''
            }
          },
          sidebarConfig: {
            items: {
              globalTask: {
                label: 'some global',
                customRenderFn: (filters, setFilters) => <TextField value={filters['globalTask']} onChange={e => {
                  setFilters(prev => ({
                    ...prev,
                    globalTask: e.target.value
                  }));
                }} />
              }
            }
          },
          chipStyle: (group, item) => {
            if ('groupLabel' in group && group?.groupLabel === 'issueType' && item && item.label === 'Bug') {
              return {
                background: 'red'
              };
            }
            return {};
          },
          renderGroupLabel: group => {
            if (group.groupLabel === 'issueType') {
              return 'issueTypeCustomLabel';
            }
            return group.groupLabel;
          },
          renderChipLabel: (group, item) => {
            if (group) {
              if (group.groupLabel === 'issueType') {
                return item.id.toString();
              }
            }
            return item.label.toString();
          }
        },
        selecting: {
          state: selectingRowStateAndSetter,
          rowKeyGetter,
          selectingRules: {
            levels: 'all'
          },
          showDefault: false,
          controlBlock: {
            domMetadata: {
              className: 'customClassForSelectingInControlBlock',
              dataAttributes: {
                'data-test-selecting': 'test-selecting'
              }
            }
          },
          sidebar: {
            domMetadata: {
              className: 'customClassForSelectingInSidebar',
              dataAttributes: {
                'data-test-selecting-sidebar': 'test-selecting-sidebar'
              }
            }
          }
        },
        sorting: {
          state: sortingStateAndSetter
        },
        editing: {
          onRowsChange: setRows,
          rowKeyGetter,
          domMetadata: {
            className: 'editingCustomClass',
            dataAttributes: {
              'data-test-editing': 'test-editing'
            }
          }
        },
        subRows: tableConfigSubRows,
        resizableColumn: true,
        sidebarConfig: {
          defaultTabs: [{
            id: 'tableSettings',
            domMetadata: {
              className: 'someClassForTableSettingsInSidebar',
              dataAttributes: {
                'data-test-table-settings': 'test-table-setting'
              }
            },
            customGeneralSettingsSlot: <div>Some custom render for tableSettings</div>,
            titleRightSlot: <LinkButton contentLeft={<IconResetOutline size="xs" />} view="secondary" onClick={() => alert('Вид по умолчанию')} size="xs">
                      Вид по умолчанию
                    </LinkButton>
          }, {
            id: 'filtering',
            domMetadata: {
              className: 'someClassForTableFilteringInSidebar',
              dataAttributes: {
                'data-test-table-filtering': 'test-table-filtering'
              }
            }
          }, {
            id: 'columns',
            domMetadata: {
              className: 'someClassForTableColumnsInSidebar',
              dataAttributes: {
                'data-test-table-columns': 'test-table-columns'
              }
            }
          }]
        }
      }} columnConfig={columnsCC} rows={rows} topSummaryRows={[0]} bottomSummaryRows={[0]} headerContextValue={headerContextValue} rowContextValue={rowContextValue} />
      </div>;
  }
}`,...R.parameters?.docs?.source}}}})))()}B();export{R as MultipleFeatures,z as __namedExportsOrder,A as default};