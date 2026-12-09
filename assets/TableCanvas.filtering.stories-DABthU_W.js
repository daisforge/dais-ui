import{r,j as t}from"./react-DYHuXpTF.js";import{c as O,F as R,a as z}from"./tableData-DKA5H0bF.js";import L from"./DocStoryTemplate-DIXML4e2.js";import{s as B}from"./storySourceDoc-DI6d-aYW.js";import{B as g}from"./Box-D2NSsQXb.js";import{S as j}from"./Combobox-Bb9jX-4D.js";import{T,c as M,d as $}from"./TableCanvas-ByVe7c6G.js";import{t as i,ag as P,r as F}from"./@salutejs/sdds-finai-Iq9PsQYe.js";import{ab as _}from"./@salutejs/plasma-icons-C_P_v-eY.js";const H={title:"Локальные компоненты/TableCanvas/Filtering",tags:["!autodocs"],parameters:{docs:{page:L}}},W=`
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

`,p={...B({preCode:W,previewSource:"shown"}),name:"Filtering Table",render:()=>{const[c,f]=r.useState(!0),[y]=r.useState(()=>{const u=z(42);return O().map(e=>({...e,id:Math.floor(u()*1e3),date:(()=>{const n=new Date(R+(Math.floor(u()*61)-30)*864e5);return`${String(n.getDate()).padStart(2,"0")}.${String(n.getMonth()+1).padStart(2,"0")}.${n.getFullYear()}`})()}))}),m=r.useState({id:"",task:"",priority:"All",issueType:[],issueTypeCustom:[],complete:"",globalFilter:"",date:void 0}),s=r.useMemo(()=>[{key:"id",name:"id"},{key:"task",name:"Title"},{key:"date",name:"Date",filtering:{component:"custom",customRender:u=>{const{headerContextState:{filters:e,setFilters:n}}=u;return t.jsx(P,{value:e==null?void 0:e.date,onChangeValue:l=>{n&&n(o=>({...o,date:l}))}})},filter:(u,e)=>u?e===u:!0,valueInRow:u=>u==null?void 0:u.date,compareWithClearedValue:(u,e)=>u===e,keyInFilterState:"date"}},{key:"priority",name:"Priority",filtering:{component:"select",selectOptions:{type:"constant",options:[{value:"All",text:"Все инциденты и запросы на доработку без ограничения по срочности"},{value:"High",text:"Высокий приоритет критически важного инцидента"},{value:"Critical",text:"Критическая ошибка блокирующая работу сервиса"},{value:"Medium",text:"Средний приоритет плановой доработки функциональности"},{value:"Low",text:"Низкий приоритет косметического усовершенствования интерфейса"}]},keyInFilterState:"priority",valueInRow:u=>u.priority,filter:{typeOfValue:"single",filteringType:(u,e)=>u!=="All"?e===u:!0}}},{key:"issueType",name:"Issue Type",filtering:{listControls:"slots",beforeList({headerContextState:u,search:e,selectAll:n}){return t.jsxs(t.Fragment,{children:[e,t.jsx(M,{as:"div",$size:u.rowSize,children:"Произвольный вспомогательный элемент заголовка списка с подсказкой сверху списка"}),n]})},afterList({headerContextState:u,setPopoverIsOpen:e}){return t.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:4,padding:4},children:[t.jsx(i,{size:"xs",view:"secondary",onClick:()=>{var n;return(n=u.setFilters)==null?void 0:n.call(u,l=>({...l,issueType:[]}))},children:"Сбросить выбор"}),t.jsx(i,{size:"xs",view:"secondary",onClick:()=>e(!1),children:"Закрыть"})]})},component:"select",selectOptions:{type:"stateInHeaderContext",optionsKeyInHeaderContext:"issueTypeOptions"},keyInFilterState:"issueType",valueInRow:u=>u.issueType,filter:{typeOfValue:"multiple",filteringType:(u,e)=>!u.length||u.some(n=>n===e)}}},{key:"issueTypeCustom",name:"Issue Type (custom render)       ",renderCell({row:u}){return u.issueType},filtering:{component:"custom",customRender:u=>{const{headerContextState:{filters:e,setFilters:n,rowSize:l},setPopoverIsOpen:o}=u,w=u.headerContextState.issueTypeOptions??[],[E,I]=r.useState((e==null?void 0:e.issueTypeCustom)??[]),V=()=>{n&&(n(C=>({...C,issueTypeCustom:E})),o(!1))};return t.jsx($,{mode:"multiple",value:E,onChange:I,options:w,size:l,width:"232px",listControls:"slots",beforeList:({search:C,selectAll:k})=>t.jsxs(t.Fragment,{children:[C,k]}),afterList:t.jsxs(g,{$css:"display: grid; gap: 4px; margin-top: 4px;",children:[t.jsx(F,{}),t.jsxs(g,{$css:"display: flex; gap: 4px;",children:[t.jsx(i,{size:"xs",stretch:!0,view:"secondary",onClick:()=>o(!1),children:"Отменить"}),t.jsx(i,{size:"xs",stretch:!0,view:"accent",onClick:V,children:"Применить"})]})]})})},filter:(u,e)=>!Array.isArray(u)||!u.length||u.some(n=>n===e),valueInRow:u=>u.issueType,compareWithClearedValue:(u,e)=>JSON.stringify(u)===JSON.stringify(e),keyInFilterState:"issueTypeCustom"}},{key:"complete",name:"% Complete"}],[]),a=r.useMemo(()=>({issueTypeOptions:[{text:"Ошибка-1212---3232-3---4343434 при формировании выписки по счету",value:"Bug"},{text:"Улучшение производительности загрузки списка документов",value:"Improvement"},{text:"Эпик крупной функциональности платежного модуля",value:"Epic"},{text:"История пользовательского сценария оформления кредита",value:"Story"}]}),[]),A=r.useMemo(()=>a.issueTypeOptions.map(u=>({value:u.value,label:u.text})),[a]);return t.jsx(T,{tableConfig:{containerStyle:{height:"60vh"},rowSize:{default:"big",showInControl:!0},fullScreenEnabled:!0,controlBlock:{customFeatures:[{value:"favorite",label:"Удалить из избранного",Icon:_,onClick:()=>{},mandatory:!0,details:{type:"switch",label:"В избранном",checked:c,onChange:u=>f(u.target.checked)}}]},filtering:{state:m,sidebarConfig:{items:{issueTypeCustom:{label:"Issue Type (custom render)",customRenderFn:(u,e)=>{const[n,l]=r.useState(u.issueTypeCustom);return t.jsx(j,{multiple:!0,size:"s",items:A,value:n,onChange:o=>l(o),closeAfterSelect:!1,placeholder:"Выберите Issue Type",afterList:t.jsxs(g,{$css:"display: grid; gap: 4px; margin-top: 4px;",children:[t.jsx(F,{}),t.jsx(i,{size:"xs",view:"accent",style:{marginLeft:"auto"},onClick:()=>e(o=>({...o,issueTypeCustom:n})),children:"Применить"})]})})}}}},filtersInfo:{id:{label:"id",clearedValue:""},task:{label:"task",clearedValue:""},priority:{label:"Some Label",clearedValue:"All"},issueType:{label:"issueType",clearedValue:[]},issueTypeCustom:{label:"issueTypeCustom",clearedValue:[]},complete:{label:"complete",clearedValue:""},date:{label:"Дата",clearedValue:void 0},globalFilter:{label:"Global filter",clearedValue:""}}}},columnConfig:s,rows:y,headerContextValue:a})}},d={...B({preCode:`import { useState } from 'react';
import { TableCanvas, Button } from '@daisforge/ui';`,previewSource:"shown"}),name:"Слоты фильтра",args:{before:"Поиск и выбор",footer:!0},argTypes:{before:{name:"Верхний блок",control:"select",options:["Нет","Поиск","Выбрать всё","Поиск и выбор"]},footer:{name:"Кнопка снизу",control:"boolean"}},render:({before:c,footer:f})=>{const y=r.useState({city:[]}),m=["Москва","Самара","Волгоград","Челябинск","Екатеринбург","Казань"].map(s=>({city:s}));return t.jsx(T,{rows:m,tableConfig:{containerStyle:{height:430,maxWidth:560},filtering:{state:y,filtersInfo:{city:{label:"Город",clearedValue:[]}}}},columnConfig:[{key:"city",name:"Город",width:260,filtering:{component:"select",keyInFilterState:"city",valueInRow:s=>s.city,filter:{typeOfValue:"multiple",filteringType:(s,a)=>!(s!=null&&s.length)||s.includes(a)},selectOptions:{type:"constant",options:m.map(({city:s})=>({text:s,value:s}))},listControls:"slots",listMaxHeight:"240px",beforeList:c==="Нет"?void 0:({search:s,selectAll:a})=>c==="Поиск"?s:c==="Выбрать всё"?a:t.jsxs(t.Fragment,{children:[s,a]}),afterList:f?({setPopoverIsOpen:s})=>t.jsx(i,{size:"xs",view:"accent",stretch:!0,onClick:()=>s(!1),children:"Закрыть"}):void 0}}]})}};var x,v,D;p.parameters={...p.parameters,docs:{...(x=p.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(D=(v=p.parameters)==null?void 0:v.docs)==null?void 0:D.source}}};var h,S,b;d.parameters={...d.parameters,docs:{...(h=d.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(b=(S=d.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};const J=["FilteringTable","FilterSlots"],e4=Object.freeze(Object.defineProperty({__proto__:null,FilterSlots:d,FilteringTable:p,__namedExportsOrder:J,default:H},Symbol.toStringTag,{value:"Module"}));export{e4 as T};
