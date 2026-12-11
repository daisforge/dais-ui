import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{c as a,f as o,n as s,o as c}from"./tableData-DMob1pHF.js";import{Yn as l,_r as u,dr as d,er as f,gr as p,ur as m}from"./@salutejs/sdds-finai-D-dERdoI.js";import{B3 as h}from"./@salutejs/plasma-icons-BP_VGhwK.js";import{n as g}from"./icons-C3MAYLVt.js";import{n as _,t as v}from"./Box-BqAZ9lNN.js";import{n as y,t as b}from"./Combobox-CBv5TGlm.js";import{n as x,t as S}from"./storySourceDoc-CZAtbknf.js";import{n as C,t as w}from"./DocStoryTemplate-Bj1_QENN.js";import{D as T,E,O as D,i as O,k,r as A}from"./TableCanvas-aHZ0fCeh.js";var j=n({FilterSlots:()=>L,FilteringTable:()=>I,__namedExportsOrder:()=>R,default:()=>P}),M,N,P,F,I,L,R;function z(){return(z=e((()=>{o(),C(),S(),_(),u(),f(),y(),d(),O(),T(),k(),g(),M=t(r(),1),N=i(),P={title:`Локальные компоненты/TableCanvas/Filtering`,tags:[`!autodocs`],parameters:{docs:{page:w}}},F=`
import React, { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Calendar,
  Combobox,
  ComboboxItemOption,
  Divider,
} from '@daisforge/ui';
import { IconStar } from '@daisforge/ui/icons';
import {
  ColumnConfig,
  TableCanvas,
  TableFilterSelect,
  TableFilterSelectListItem,
} from '@daisforge/ui/components/TableCanvas';

import { createRows, type Row } from './data/tableData';

`,I={...x({preCode:F,previewSource:`shown`}),name:`Filtering Table`,render:()=>{let[e,t]=(0,M.useState)(!0),[n]=(0,M.useState)(()=>{let e=a(42);return c().map(t=>({...t,id:Math.floor(e()*1e3),date:(()=>{let t=new Date(s+(Math.floor(e()*61)-30)*864e5);return`${String(t.getDate()).padStart(2,`0`)}.${String(t.getMonth()+1).padStart(2,`0`)}.${t.getFullYear()}`})()}))}),r=(0,M.useState)({id:``,task:``,priority:`All`,issueType:[],issueTypeCustom:[],complete:``,globalFilter:``,date:void 0}),i=(0,M.useMemo)(()=>[{key:`id`,name:`id`},{key:`task`,name:`Title`},{key:`date`,name:`Date`,filtering:{component:`custom`,customRender:e=>{let{headerContextState:{filters:t,setFilters:n}}=e;return(0,N.jsx)(l,{value:t?.date,onChangeValue:e=>{n&&n(t=>({...t,date:e}))}})},filter:(e,t)=>!e||t===e,valueInRow:e=>e?.date,compareWithClearedValue:(e,t)=>e===t,keyInFilterState:`date`}},{key:`priority`,name:`Priority`,filtering:{component:`select`,selectOptions:{type:`constant`,options:[{value:`All`,text:`Все инциденты и запросы на доработку без ограничения по срочности`},{value:`High`,text:`Высокий приоритет критически важного инцидента`},{value:`Critical`,text:`Критическая ошибка блокирующая работу сервиса`},{value:`Medium`,text:`Средний приоритет плановой доработки функциональности`},{value:`Low`,text:`Низкий приоритет косметического усовершенствования интерфейса`}]},keyInFilterState:`priority`,valueInRow:e=>e.priority,filter:{typeOfValue:`single`,filteringType:(e,t)=>e===`All`||t===e}}},{key:`issueType`,name:`Issue Type`,filtering:{listControls:`slots`,beforeList({headerContextState:e,search:t,selectAll:n}){return(0,N.jsxs)(N.Fragment,{children:[t,(0,N.jsx)(D,{as:`div`,$size:e.rowSize,children:`Произвольный вспомогательный элемент заголовка списка с подсказкой сверху списка`}),n]})},afterList({headerContextState:e,setPopoverIsOpen:t}){return(0,N.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:4,padding:4},children:[(0,N.jsx)(p,{size:`xs`,view:`secondary`,onClick:()=>e.setFilters?.(e=>({...e,issueType:[]})),children:`Сбросить выбор`}),(0,N.jsx)(p,{size:`xs`,view:`secondary`,onClick:()=>t(!1),children:`Закрыть`})]})},component:`select`,selectOptions:{type:`stateInHeaderContext`,optionsKeyInHeaderContext:`issueTypeOptions`},keyInFilterState:`issueType`,valueInRow:e=>e.issueType,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e.length||e.some(e=>e===t)}}},{key:`issueTypeCustom`,name:`Issue Type (custom render)       `,renderCell({row:e}){return e.issueType},filtering:{component:`custom`,customRender:e=>{let{headerContextState:{filters:t,setFilters:n,rowSize:r},setPopoverIsOpen:i}=e,a=e.headerContextState.issueTypeOptions??[],[o,s]=(0,M.useState)(t?.issueTypeCustom??[]);return(0,N.jsx)(E,{mode:`multiple`,value:o,onChange:s,options:a,size:r,width:`232px`,listControls:`slots`,beforeList:({search:e,selectAll:t})=>(0,N.jsxs)(N.Fragment,{children:[e,t]}),afterList:(0,N.jsxs)(v,{$css:`display: grid; gap: 4px; margin-top: 4px;`,children:[(0,N.jsx)(m,{}),(0,N.jsxs)(v,{$css:`display: flex; gap: 4px;`,children:[(0,N.jsx)(p,{size:`xs`,stretch:!0,view:`secondary`,onClick:()=>i(!1),children:`Отменить`}),(0,N.jsx)(p,{size:`xs`,stretch:!0,view:`accent`,onClick:()=>{n&&(n(e=>({...e,issueTypeCustom:o})),i(!1))},children:`Применить`})]})]})})},filter:(e,t)=>!Array.isArray(e)||!e.length||e.some(e=>e===t),valueInRow:e=>e.issueType,compareWithClearedValue:(e,t)=>JSON.stringify(e)===JSON.stringify(t),keyInFilterState:`issueTypeCustom`}},{key:`complete`,name:`% Complete`}],[]),o=(0,M.useMemo)(()=>({issueTypeOptions:[{text:`Ошибка-1212---3232-3---4343434 при формировании выписки по счету`,value:`Bug`},{text:`Улучшение производительности загрузки списка документов`,value:`Improvement`},{text:`Эпик крупной функциональности платежного модуля`,value:`Epic`},{text:`История пользовательского сценария оформления кредита`,value:`Story`}]}),[]),u=(0,M.useMemo)(()=>o.issueTypeOptions.map(e=>({value:e.value,label:e.text})),[o]);return(0,N.jsx)(A,{tableConfig:{containerStyle:{height:`60vh`},rowSize:{default:`big`,showInControl:!0},fullScreenEnabled:!0,controlBlock:{customFeatures:[{value:`favorite`,label:`Удалить из избранного`,Icon:h,onClick:()=>{},mandatory:!0,details:{type:`switch`,label:`В избранном`,checked:e,onChange:e=>t(e.target.checked)}}]},filtering:{state:r,sidebarConfig:{items:{issueTypeCustom:{label:`Issue Type (custom render)`,customRenderFn:(e,t)=>{let[n,r]=(0,M.useState)(e.issueTypeCustom);return(0,N.jsx)(b,{multiple:!0,size:`s`,items:u,value:n,onChange:e=>r(e),closeAfterSelect:!1,placeholder:`Выберите Issue Type`,afterList:(0,N.jsxs)(v,{$css:`display: grid; gap: 4px; margin-top: 4px;`,children:[(0,N.jsx)(m,{}),(0,N.jsx)(p,{size:`xs`,view:`accent`,style:{marginLeft:`auto`},onClick:()=>t(e=>({...e,issueTypeCustom:n})),children:`Применить`})]})})}}}},filtersInfo:{id:{label:`id`,clearedValue:``},task:{label:`task`,clearedValue:``},priority:{label:`Some Label`,clearedValue:`All`},issueType:{label:`issueType`,clearedValue:[]},issueTypeCustom:{label:`issueTypeCustom`,clearedValue:[]},complete:{label:`complete`,clearedValue:``},date:{label:`Дата`,clearedValue:void 0},globalFilter:{label:`Global filter`,clearedValue:``}}}},columnConfig:i,rows:n,headerContextValue:o})}},L={...x({preCode:`import { useState } from 'react';
import { TableCanvas, Button } from '@daisforge/ui';`,previewSource:`shown`}),name:`Слоты фильтра`,args:{before:`Поиск и выбор`,footer:!0},argTypes:{before:{name:`Верхний блок`,control:`select`,options:[`Нет`,`Поиск`,`Выбрать всё`,`Поиск и выбор`]},footer:{name:`Кнопка снизу`,control:`boolean`}},render:({before:e,footer:t})=>{let n=(0,M.useState)({city:[]}),r=[`Москва`,`Самара`,`Волгоград`,`Челябинск`,`Екатеринбург`,`Казань`].map(e=>({city:e}));return(0,N.jsx)(A,{rows:r,tableConfig:{containerStyle:{height:430,maxWidth:560},filtering:{state:n,filtersInfo:{city:{label:`Город`,clearedValue:[]}}}},columnConfig:[{key:`city`,name:`Город`,width:260,filtering:{component:`select`,keyInFilterState:`city`,valueInRow:e=>e.city,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e?.length||e.includes(t)},selectOptions:{type:`constant`,options:r.map(({city:e})=>({text:e,value:e}))},listControls:`slots`,listMaxHeight:`240px`,beforeList:e===`Нет`?void 0:({search:t,selectAll:n})=>e===`Поиск`?t:e===`Выбрать всё`?n:(0,N.jsxs)(N.Fragment,{children:[t,n]}),afterList:t?({setPopoverIsOpen:e})=>(0,N.jsx)(p,{size:`xs`,view:`accent`,stretch:!0,onClick:()=>e(!1),children:`Закрыть`}):void 0}}]})}},R=[`FilteringTable`,`FilterSlots`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Filtering Table',
  render: () => {
    const [isFavorite, setIsFavorite] = useState(true);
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
    const filteringStateAndSetter = useState({
      id: '',
      task: '',
      priority: 'All',
      issueType: [],
      issueTypeCustom: [] as string[],
      complete: '',
      globalFilter: '',
      date: undefined as string | undefined
    });
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'id'
    }, {
      key: 'task',
      name: 'Title'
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
        valueInRow: r => (r as Row & {
          date: string;
        })?.date,
        compareWithClearedValue: (clearedValue, currV) => clearedValue === currV,
        keyInFilterState: 'date'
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
            text: 'Все инциденты и запросы на доработку без ограничения по срочности'
          }, {
            value: 'High',
            text: 'Высокий приоритет критически важного инцидента'
          }, {
            value: 'Critical',
            text: 'Критическая ошибка блокирующая работу сервиса'
          }, {
            value: 'Medium',
            text: 'Средний приоритет плановой доработки функциональности'
          }, {
            value: 'Low',
            text: 'Низкий приоритет косметического усовершенствования интерфейса'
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
        listControls: 'slots',
        beforeList({
          headerContextState,
          search,
          selectAll
        }) {
          return <>
                  {search}
                  <TableFilterSelectListItem as="div" $size={headerContextState.rowSize}>
                    Произвольный вспомогательный элемент заголовка списка с
                    подсказкой сверху списка
                  </TableFilterSelectListItem>
                  {selectAll}
                </>;
        },
        afterList({
          headerContextState,
          setPopoverIsOpen
        }) {
          return <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 4,
            padding: 4
          }}>
                  <Button size="xs" view="secondary" onClick={() => headerContextState.setFilters?.(prev => ({
              ...prev,
              issueType: []
            }))}>
                    Сбросить выбор
                  </Button>
                  <Button size="xs" view="secondary" onClick={() => setPopoverIsOpen(false)}>
                    Закрыть
                  </Button>
                </div>;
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
      key: 'issueTypeCustom',
      name: 'Issue Type (custom render)       ',
      renderCell({
        row
      }) {
        return row.issueType;
      },
      filtering: {
        component: 'custom',
        customRender: props => {
          const {
            headerContextState: {
              filters,
              setFilters,
              rowSize
            },
            setPopoverIsOpen
          } = props;
          // Опции для выпадашки берутся из headerContextValue (см. headerContextValue ниже)
          const headerContextState = props.headerContextState as Record<string, unknown>;
          const issueTypeOptions = (headerContextState.issueTypeOptions ?? []) as {
            text: string;
            value: string;
          }[];

          // Локальный черновик выбранных значений: меняется при кликах по айтемам,
          // а в реальный стейт фильтров попадает по кнопке «Применить» (afterList).
          const [draftValue, setDraftValue] = useState<string[]>(filters?.['issueTypeCustom'] as string[] | undefined ?? []);
          const apply = () => {
            if (setFilters) {
              setFilters(prev => ({
                ...prev,
                issueTypeCustom: draftValue
              }));
              setPopoverIsOpen(false);
            }
          };
          return <TableFilterSelect mode="multiple" value={draftValue} onChange={setDraftValue} options={issueTypeOptions} size={rowSize} width="232px" listControls="slots" beforeList={({
            search,
            selectAll
          }) => <>
                      {search}
                      {selectAll}
                    </>} afterList={<Box $css="display: grid; gap: 4px; margin-top: 4px;">
                      <Divider />
                      <Box $css="display: flex; gap: 4px;">
                        <Button size="xs" stretch view="secondary" onClick={() => setPopoverIsOpen(false)}>
                          Отменить
                        </Button>
                        <Button size="xs" stretch view="accent" onClick={apply}>
                          Применить
                        </Button>
                      </Box>
                    </Box>} />;
        },
        filter: (filterValue, rowValue) => !Array.isArray(filterValue) || !(filterValue as string[]).length || (filterValue as string[]).some(fvCurr => fvCurr === rowValue),
        valueInRow: r => r.issueType,
        compareWithClearedValue: (clearedValue, currV) => JSON.stringify(clearedValue) === JSON.stringify(currV),
        keyInFilterState: 'issueTypeCustom'
      }
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    const headerContextValue = useMemo(() => ({
      issueTypeOptions: [{
        // Ошибка-1212---3232-3---4343434 - для визуальной проверки длинных текстов без пробелов
        text: 'Ошибка-1212---3232-3---4343434 при формировании выписки по счету',
        value: 'Bug'
      }, {
        text: 'Улучшение производительности загрузки списка документов',
        value: 'Improvement'
      }, {
        text: 'Эпик крупной функциональности платежного модуля',
        value: 'Epic'
      }, {
        text: 'История пользовательского сценария оформления кредита',
        value: 'Story'
      }]
    }), []);

    // Combobox из sdds-finai ожидает items в формате { value, label }.
    const sidebarIssueTypeOptions = useMemo<ComboboxItemOption[]>(() => headerContextValue.issueTypeOptions.map(option => ({
      value: option.value,
      label: option.text
    })), [headerContextValue]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      rowSize: {
        default: 'big',
        showInControl: true
      },
      fullScreenEnabled: true,
      controlBlock: {
        customFeatures: [
        // Обязательная кастомная фича
        {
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
        }]
      },
      filtering: {
        state: filteringStateAndSetter,
        sidebarConfig: {
          items: {
            // Переопределяем рендер колоночного фильтра именно для сайдбара:
            // колоночный customRender остаётся в поповере шапки.
            issueTypeCustom: {
              label: 'Issue Type (custom render)',
              customRenderFn: (filters, setFilters) => {
                // Хуки здесь допустимы: customRenderFn рендерится как
                // компонент (см. RenderSlot в feature-filtering).
                // Черновик выбора уезжает в фильтры сайдбара по кнопке
                // «Применить» внутри выпадающего списка (afterList).
                const [draftValue, setDraftValue] = useState<string[]>(filters.issueTypeCustom);
                return <Combobox multiple size="s" items={sidebarIssueTypeOptions} value={draftValue} onChange={(next: string[]) => setDraftValue(next)} closeAfterSelect={false} placeholder="Выберите Issue Type" afterList={<Box $css="display: grid; gap: 4px; margin-top: 4px;">
                            <Divider />
                            <Button size="xs" view="accent" style={{
                    marginLeft: 'auto'
                  }} onClick={() => setFilters(prev => ({
                    ...prev,
                    issueTypeCustom: draftValue
                  }))}>
                              Применить
                            </Button>
                          </Box>} />;
              }
            }
          }
        },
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
          issueTypeCustom: {
            label: 'issueTypeCustom',
            clearedValue: []
          },
          complete: {
            label: 'complete',
            clearedValue: ''
          },
          date: {
            label: 'Дата',
            clearedValue: undefined
          },
          globalFilter: {
            label: 'Global filter',
            clearedValue: ''
          }
        }
      }
    }} columnConfig={columnConfig} rows={rows} headerContextValue={headerContextValue} />;
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: \`import { useState } from 'react';
import { TableCanvas, Button } from '@daisforge/ui';\`,
    previewSource: 'shown'
  }),
  name: 'Слоты фильтра',
  args: {
    before: 'Поиск и выбор',
    footer: true
  },
  argTypes: {
    before: {
      name: 'Верхний блок',
      control: 'select',
      options: ['Нет', 'Поиск', 'Выбрать всё', 'Поиск и выбор']
    },
    footer: {
      name: 'Кнопка снизу',
      control: 'boolean'
    }
  },
  render: ({
    before,
    footer
  }) => {
    const state = useState<{
      city: string[];
    }>({
      city: []
    });
    const rows = ['Москва', 'Самара', 'Волгоград', 'Челябинск', 'Екатеринбург', 'Казань'].map(city => ({
      city
    }));
    return <TableCanvas rows={rows} tableConfig={{
      containerStyle: {
        height: 430,
        maxWidth: 560
      },
      filtering: {
        state,
        filtersInfo: {
          city: {
            label: 'Город',
            clearedValue: []
          }
        }
      }
    }} columnConfig={[{
      key: 'city',
      name: 'Город',
      width: 260,
      filtering: {
        component: 'select',
        keyInFilterState: 'city',
        valueInRow: row => row.city,
        filter: {
          typeOfValue: 'multiple',
          filteringType: (cities, city) => !cities?.length || cities.includes(city)
        },
        selectOptions: {
          type: 'constant',
          options: rows.map(({
            city
          }) => ({
            text: city,
            value: city
          }))
        },
        listControls: 'slots',
        listMaxHeight: '240px',
        beforeList: before === 'Нет' ? undefined : ({
          search,
          selectAll
        }) => {
          if (before === 'Поиск') return search;
          if (before === 'Выбрать всё') return selectAll;
          return <>
                          {search}
                          {selectAll}
                        </>;
        },
        afterList: footer ? ({
          setPopoverIsOpen
        }) => <Button size="xs" view="accent" stretch onClick={() => setPopoverIsOpen(false)}>
                      Закрыть
                    </Button> : undefined
      }
    }]} />;
  }
}`,...L.parameters?.docs?.source}}}})))()}export{z as n,j as t};