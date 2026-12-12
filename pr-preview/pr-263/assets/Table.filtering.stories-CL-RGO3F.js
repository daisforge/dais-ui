import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{c as a,f as o,n as s,o as c}from"./tableData-DMob1pHF.js";import{Yn as l,er as u}from"./@salutejs/sdds-finai-B7HUWEJx.js";import{n as d,t as f}from"./ModalDF-D4ATCLl4.js";import{_ as p,b as m,n as h,t as g}from"./Table-CMjuxhqD.js";import{i as _,r as v}from"./TextField-CGB1v0cv.js";import{n as y,t as b}from"./storySourceDoc-CZAtbknf.js";import{i as x,r as S}from"./DatePicker-CQnxDsQj.js";import{n as C,t as w}from"./DocStoryTemplate-BI8KhQtl.js";var T=n({Filtering:()=>M,FilteringInModal:()=>P,__namedExportsOrder:()=>F,default:()=>A}),E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{o(),C(),b(),u(),x(),d(),h(),m(),_(),E=t(r(),1),D=i(),{expect:O,within:k}=__STORYBOOK_MODULE_TEST__,A={title:`Локальные компоненты/Table/Filtering/Simple`,tags:[`!autodocs`],parameters:{docs:{page:w}}},j=`
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  ColumnConfig,
  ColumnOrColumnGroupConfig,
  RenderCellProps,
  RowHeightFunc,
  SIZES,
  Select,
  Switch,
  Table,
  TextField,
} from '@daisforge/ui';
import { IconAddOutline, IconBoxOutline, IconSber } from '@daisforge/ui/icons';
`,M={...y({preCode:j,previewSource:`shown`}),render:()=>{let[e]=(0,E.useState)(()=>{let e=a(42);return c().map(t=>({...t,id:Math.floor(e()*1e3),date:(()=>{let t=new Date(s+(Math.floor(e()*61)-30)*864e5);return`${String(t.getDate()).padStart(2,`0`)}.${String(t.getMonth()+1).padStart(2,`0`)}.${t.getFullYear()}`})()}))}),t=(0,E.useMemo)(()=>[{key:`id`,name:`ID`,filtering:{component:`input`,filter:`startWith`,valueInRow:e=>e.id,keyInFilterState:`id`}},{key:`date`,name:`Date`,filtering:{component:`custom`,customRender:e=>{let{headerContextState:{filters:t,setFilters:n}}=e;return(0,D.jsx)(l,{value:t?.date,onChangeValue:e=>{n&&n(t=>({...t,date:e}))}})},filter:(e,t)=>!e||t===e,valueInRow:e=>e.date,compareWithClearedValue:(e,t)=>e===t,keyInFilterState:`date`}},{key:`task`,name:`Title`,filtering:{component:`input`,filter:`includes`,valueInRow:e=>`${e.task} ${e.id}`,keyInFilterState:`task`}},{key:`priority`,name:`Priority`,filtering:{component:`select`,selectOptions:{type:`constant`,options:[{value:`All`,text:`All`},{value:`High`,text:`High`},{value:`Critical`,text:`Critical`},{value:`Medium`,text:`Medium`},{value:`Low`,text:`Low`}]},keyInFilterState:`priority`,valueInRow:e=>e.priority,filter:{typeOfValue:`single`,filteringType:(e,t)=>e===`All`||t===e}}},{key:`issueType`,name:`Issue Type`,filtering:{beforeList(e){return(0,D.jsx)(p,{$size:e.headerContextState.rowSize,children:`custom beforeList`})},component:`select`,selectOptions:{type:`stateInHeaderContext`,optionsKeyInHeaderContext:`issueTypeOptions`},keyInFilterState:`issueType`,valueInRow:e=>e.issueType,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e.length||e.some(e=>e===t)}}},{key:`complete`,name:`% Complete`,filtering:{component:`input`,keyInFilterState:`complete`,valueInRow:e=>e.complete,filter:(e,t)=>(+t||0)>=(+e||0)}}],[]),n=(0,E.useState)({id:``,task:``,priority:`All`,issueType:[],complete:``,date:``,globalFilter:``}),r=(0,E.useMemo)(()=>({issueTypeOptions:[{text:`Bug`,value:`Bug`},{text:`Improvement`,value:`Improvement`},{text:`Epic`,value:`Epic`},{text:`Story`,value:`Story`}]}),[]);return(0,D.jsx)(g,{tableConfig:{containerStyle:{height:`700px`},filtering:{state:n,filtersInfo:{id:{label:`id`,clearedValue:``},task:{label:`task`,clearedValue:``},priority:{label:`Some Label`,clearedValue:`All`},issueType:{label:`issueType`,clearedValue:[]},complete:{label:`complete`,clearedValue:``},date:{label:`Дата`,clearedValue:``},globalFilter:{label:`Global filter`,clearedValue:``}},sidebarConfig:{order:[`globalFilter`,`date`],items:{date:{label:`Some label for date`,customRenderFn:(e,t)=>(0,D.jsx)(S,{value:e?.date,onCommitDate:e=>{t&&!(e instanceof Date)&&t(t=>({...t,date:e}))},size:`s`,style:{width:`100%`}})},task:{label:`Some label for task`},globalFilter:{label:`Some global filter`,customRenderFn:(e,t)=>(0,D.jsx)(v,{value:e.globalFilter,onChange:e=>{t(t=>({...t,globalFilter:e.target.value}))}})}}}}},columnConfig:t,rows:e,headerContextValue:r})}},N=y({preCode:j,previewSource:`shown`}),P={...N,parameters:{...`parameters`in N?N.parameters:{},screenshot:{capture:`page`,keepState:!0}},play:async({canvasElement:e})=>{await O(await k(e.ownerDocument.body).findByTestId(`filtering-modal-content`)).toBeVisible()},render:()=>{let[e]=(0,E.useState)(()=>{let e=a(42);return c().map(t=>({...t,id:Math.floor(e()*1e3),date:(()=>{let t=new Date(s+(Math.floor(e()*61)-30)*864e5);return`${String(t.getDate()).padStart(2,`0`)}.${String(t.getMonth()+1).padStart(2,`0`)}.${t.getFullYear()}`})()}))}),t=(0,E.useMemo)(()=>[{key:`id`,name:`ID`,filtering:{component:`input`,filter:`startWith`,valueInRow:e=>e.id,keyInFilterState:`id`}},{key:`date`,name:`Date`,filtering:{component:`custom`,customRender:e=>{let{headerContextState:{filters:t,setFilters:n}}=e;return(0,D.jsx)(l,{value:t?.date,onChangeValue:e=>{n&&n(t=>({...t,date:e}))}})},filter:(e,t)=>!e||t===e,valueInRow:e=>e.date,compareWithClearedValue:(e,t)=>e===t,keyInFilterState:`date`}},{key:`taskParent`,name:`taskParent`,children:[{key:`task`,name:`Title 22asdf asdfsdff ddd `,filtering:{component:`input`,filter:`includes`,valueInRow:e=>`${e.task} ${e.id}`,keyInFilterState:`task`}},{key:`priority`,name:`Priority`,filtering:{component:`select`,selectOptions:{type:`constant`,options:[{value:`All`,text:`All`},{value:`High`,text:`High`},{value:`Critical`,text:`Critical`},{value:`Medium`,text:`Medium`},{value:`Low`,text:`Low`}]},keyInFilterState:`priority`,valueInRow:e=>e.priority,filter:{typeOfValue:`single`,filteringType:(e,t)=>e===`All`||t===e}}}]},{key:`issueType`,name:`Issue Type`,filtering:{beforeList(e){return(0,D.jsx)(p,{$size:e.headerContextState.rowSize,children:`custom beforeList`})},component:`select`,selectOptions:{type:`stateInHeaderContext`,optionsKeyInHeaderContext:`issueTypeOptions`},keyInFilterState:`issueType`,valueInRow:e=>e.issueType,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e.length||e.some(e=>e===t)}}},{key:`complete`,name:`% Complete`,filtering:{component:`input`,keyInFilterState:`complete`,valueInRow:e=>e.complete,filter:(e,t)=>(+t||0)>=(+e||0)}}],[]),n=(0,E.useState)({id:``,task:``,priority:`All`,issueType:[],complete:``,date:``,globalFilter:``}),r=(0,E.useMemo)(()=>({issueTypeOptions:[{text:`Bug`,value:`Bug`},{text:`Improvement`,value:`Improvement`},{text:`Epic`,value:`Epic`},{text:`Story`,value:`Story`}]}),[]),i=(0,D.jsx)(g,{tableConfig:{containerStyle:{height:`700px`},filtering:{state:n,filtersInfo:{id:{label:`id`,clearedValue:``},task:{label:`task`,clearedValue:``},priority:{label:`Some Label`,clearedValue:`All`},issueType:{label:`issueType`,clearedValue:[]},complete:{label:`complete`,clearedValue:``},date:{label:`Дата`,clearedValue:``},globalFilter:{label:`Global filter`,clearedValue:``}},sidebarConfig:{order:[`globalFilter`,`date`],items:{date:{label:`Some label for date`,customRenderFn:(e,t)=>(0,D.jsx)(S,{value:e?.date,onCommitDate:e=>{t&&!(e instanceof Date)&&t(t=>({...t,date:e}))},size:`s`,style:{width:`100%`}})},task:{label:`Some label for task`},globalFilter:{label:`Some global filter`,customRenderFn:(e,t)=>(0,D.jsx)(v,{value:e.globalFilter,onChange:e=>{t(t=>({...t,globalFilter:e.target.value}))}})}}}}},columnConfig:t,rows:e,headerContextValue:r}),[o,u]=(0,E.useState)(!0);return(0,D.jsx)(f,{opened:o,isFocusTrapped:!1,onClose:()=>u(!1),children:(0,D.jsxs)(f.Main,{children:[(0,D.jsx)(f.Header,{}),(0,D.jsx)(f.Content,{"data-testid":`filtering-modal-content`,$css:{"&&":{overflow:`visible`}},children:i})]})})}},F=[`Filtering`,`FilteringInModal`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(() => {
      const seededRandom = createSeededRandom(42);
      return createRows().map(el => ({
        ...el,
        id: Math.floor(seededRandom() * 1000),
        date: (() => {
          const date = new Date(FIXED_DATE_TIMESTAMP + (Math.floor(seededRandom() * 61) - 30) * 86400000);
          return \`\${String(date.getDate()).padStart(2, '0')}.\${String(date.getMonth() + 1).padStart(2, '0')}.\${date.getFullYear()}\`;
        })()
      }));
    });
    const columnConfig = useMemo<readonly ColumnConfig<Row & {
      date: string;
    }>[]>(() => [{
      key: 'id',
      name: 'ID',
      filtering: {
        component: 'input',
        filter: 'startWith',
        valueInRow: r => r.id,
        keyInFilterState: 'id'
      }
    }, {
      key: 'date',
      name: 'Date',
      filtering: {
        component: 'custom',
        customRender: props => {
          const {
            headerContextState: {
              filters,
              setFilters
            }
          } = props;
          return <Calendar value={filters?.['date']} onChangeValue={v => {
            if (setFilters) setFilters(prev => ({
              ...prev,
              date: v
            }));
          }} />;
        },
        filter: (filterValue, rowValue) => filterValue ? rowValue === filterValue : true,
        valueInRow: r => r.date,
        compareWithClearedValue: (clearedValue, currV) => clearedValue === currV,
        keyInFilterState: 'date'
      }
    }, {
      key: 'task',
      name: 'Title',
      filtering: {
        component: 'input',
        filter: 'includes',
        valueInRow: r => \`\${r.task} \${r.id}\`,
        keyInFilterState: 'task'
      }
    }, {
      key: 'priority',
      name: 'Priority',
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
      key: 'complete',
      name: '% Complete',
      filtering: {
        component: 'input',
        keyInFilterState: 'complete',
        valueInRow: r => r.complete,
        filter: (fv, rv) => (+rv || 0) >= (+fv || 0)
      }
    }], []);
    const filteringStateAndSetter = useState({
      id: '',
      task: '',
      priority: 'All',
      issueType: [],
      complete: '',
      date: '',
      globalFilter: ''
    });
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
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      filtering: {
        state: filteringStateAndSetter,
        filtersInfo: {
          id: {
            label: 'id',
            clearedValue: ''
          },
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
            clearedValue: ''
          },
          date: {
            label: 'Дата',
            clearedValue: ''
          },
          globalFilter: {
            label: 'Global filter',
            clearedValue: ''
          }
        },
        sidebarConfig: {
          order: ['globalFilter', 'date'],
          items: {
            date: {
              label: 'Some label for date',
              customRenderFn: (filters, setFilters) => <DatePicker value={filters?.['date']} onCommitDate={v => {
                if (setFilters && !(v instanceof Date)) setFilters(prev => ({
                  ...prev,
                  date: v
                }));
              }} size="s" style={{
                width: '100%'
              }} />
            },
            task: {
              label: 'Some label for task'
            },
            globalFilter: {
              label: 'Some global filter',
              customRenderFn: (filters, setFilters) => <TextField value={filters['globalFilter']} onChange={e => {
                setFilters(prev => ({
                  ...prev,
                  globalFilter: e.target.value
                }));
              }} />
            }
          }
        }
      }
    }} columnConfig={columnConfig} rows={rows} headerContextValue={headerContextValue} />;
  }
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...filteringInModalDocs,
  parameters: {
    ...('parameters' in filteringInModalDocs ? filteringInModalDocs.parameters : {}),
    screenshot: {
      capture: 'page',
      keepState: true
    }
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement.ownerDocument.body).findByTestId('filtering-modal-content')).toBeVisible();
  },
  render: () => {
    const [rows] = useState(() => {
      const seededRandom = createSeededRandom(42);
      return createRows().map(el => ({
        ...el,
        id: Math.floor(seededRandom() * 1000),
        date: (() => {
          const date = new Date(FIXED_DATE_TIMESTAMP + (Math.floor(seededRandom() * 61) - 30) * 86400000);
          return \`\${String(date.getDate()).padStart(2, '0')}.\${String(date.getMonth() + 1).padStart(2, '0')}.\${date.getFullYear()}\`;
        })()
      }));
    });
    const columnConfig = useMemo((): readonly ColumnOrColumnGroupConfig<Row & {
      date: string;
    }>[] => [{
      key: 'id',
      name: 'ID',
      filtering: {
        component: 'input',
        filter: 'startWith',
        valueInRow: r => r.id,
        keyInFilterState: 'id'
      }
    }, {
      key: 'date',
      name: 'Date',
      filtering: {
        component: 'custom',
        customRender: props => {
          const {
            headerContextState: {
              filters,
              setFilters
            }
          } = props;
          return <Calendar value={filters?.['date']} onChangeValue={v => {
            if (setFilters) setFilters(prev => ({
              ...prev,
              date: v
            }));
          }} />;
        },
        filter: (filterValue, rowValue) => filterValue ? rowValue === filterValue : true,
        valueInRow: r => r.date,
        compareWithClearedValue: (clearedValue, currV) => clearedValue === currV,
        keyInFilterState: 'date'
      }
    }, {
      key: 'taskParent',
      name: 'taskParent',
      children: [{
        key: 'task',
        name: 'Title 22asdf asdfsdff ddd ',
        filtering: {
          component: 'input',
          filter: 'includes',
          valueInRow: r => \`\${r.task} \${r.id}\`,
          keyInFilterState: 'task'
        }
      }, {
        key: 'priority',
        name: 'Priority',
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
      }]
    }, {
      key: 'issueType',
      name: 'Issue Type',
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
      key: 'complete',
      name: '% Complete',
      filtering: {
        component: 'input',
        keyInFilterState: 'complete',
        valueInRow: r => r.complete,
        filter: (fv, rv) => (+rv || 0) >= (+fv || 0)
      }
    }], []);
    const filteringStateAndSetter = useState({
      id: '',
      task: '',
      priority: 'All',
      issueType: [],
      complete: '',
      date: '',
      globalFilter: ''
    });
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
    const tableJsx = <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      filtering: {
        state: filteringStateAndSetter,
        filtersInfo: {
          id: {
            label: 'id',
            clearedValue: ''
          },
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
            clearedValue: ''
          },
          date: {
            label: 'Дата',
            clearedValue: ''
          },
          globalFilter: {
            label: 'Global filter',
            clearedValue: ''
          }
        },
        sidebarConfig: {
          order: ['globalFilter', 'date'],
          items: {
            date: {
              label: 'Some label for date',
              customRenderFn: (filters, setFilters) => <DatePicker value={filters?.['date']} onCommitDate={v => {
                if (setFilters && !(v instanceof Date)) setFilters(prev => ({
                  ...prev,
                  date: v
                }));
              }} size="s" style={{
                width: '100%'
              }} />
            },
            task: {
              label: 'Some label for task'
            },
            globalFilter: {
              label: 'Some global filter',
              customRenderFn: (filters, setFilters) => <TextField value={filters['globalFilter']} onChange={e => {
                setFilters(prev => ({
                  ...prev,
                  globalFilter: e.target.value
                }));
              }} />
            }
          }
        }
      }
    }} columnConfig={columnConfig} rows={rows} headerContextValue={headerContextValue} />;
    const [modalOpened, setModalOpened] = useState(true);
    return <ModalDF opened={modalOpened} isFocusTrapped={false} onClose={() => setModalOpened(false)}>
        <ModalDF.Main>
          <ModalDF.Header />
          <ModalDF.Content data-testid="filtering-modal-content" $css={{
          '&&': {
            overflow: 'visible'
          }
        }}>
            {tableJsx}
          </ModalDF.Content>
        </ModalDF.Main>
      </ModalDF>;
  }
}`,...P.parameters?.docs?.source}}}})))()}export{I as n,T as t};