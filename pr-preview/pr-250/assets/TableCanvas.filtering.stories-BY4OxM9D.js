import{r,b as i}from"./react-UEdzNlUe.js";import{c as L,F as j,a as M}from"./tableData-DKA5H0bF.js";import P from"./DocStoryTemplate-DMsTgj4h.js";import{s as E}from"./storySourceDoc-DI6d-aYW.js";import{B as g}from"./Box-BoXglW4y.js";import{S as $}from"./Combobox-gd-YJ9ET.js";import{T,c as W,d as _}from"./TableCanvas-4oTWm9Af.js";import{t as d,w as H,ag as J,r as h}from"./@salutejs/sdds-finai-Dacuv2JO.js";import{ab as X}from"./@salutejs/plasma-icons-6IHu7Q6a.js";const G={title:"Локальные компоненты/TableCanvas/Filtering",tags:["!autodocs"],parameters:{docs:{page:P}}},K=`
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

`,f={...E({preCode:K,previewSource:"shown"}),name:"Filtering Table",render:()=>{const[l,m]=r.useState(!0),[c]=r.useState(()=>{const u=M(42);return L().map(t=>({...t,id:Math.floor(u()*1e3),date:(()=>{const s=new Date(j+(Math.floor(u()*61)-30)*864e5);return`${String(s.getDate()).padStart(2,"0")}.${String(s.getMonth()+1).padStart(2,"0")}.${s.getFullYear()}`})()}))}),e=r.useState({id:"",task:"",priority:"All",issueType:[],issueTypeCustom:[],complete:"",globalFilter:"",date:void 0}),n=r.useMemo(()=>[{key:"id",name:"id"},{key:"task",name:"Title"},{key:"date",name:"Date",filtering:{component:"custom",customRender:u=>{const{headerContextState:{filters:t,setFilters:s}}=u;return i.jsxDEV(J,{value:t==null?void 0:t.date,onChangeValue:p=>{s&&s(o=>({...o,date:p}))}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:115,columnNumber:17},void 0)},filter:(u,t)=>u?t===u:!0,valueInRow:u=>u==null?void 0:u.date,compareWithClearedValue:(u,t)=>u===t,keyInFilterState:"date"}},{key:"priority",name:"Priority",filtering:{component:"select",selectOptions:{type:"constant",options:[{value:"All",text:"Все инциденты и запросы на доработку без ограничения по срочности"},{value:"High",text:"Высокий приоритет критически важного инцидента"},{value:"Critical",text:"Критическая ошибка блокирующая работу сервиса"},{value:"Medium",text:"Средний приоритет плановой доработки функциональности"},{value:"Low",text:"Низкий приоритет косметического усовершенствования интерфейса"}]},keyInFilterState:"priority",valueInRow:u=>u.priority,filter:{typeOfValue:"single",filteringType:(u,t)=>u!=="All"?t===u:!0}}},{key:"issueType",name:"Issue Type",filtering:{listControls:"slots",beforeList({headerContextState:u,search:t,selectAll:s}){return i.jsxDEV(i.Fragment,{children:[t,i.jsxDEV(W,{as:"div",$size:u.rowSize,children:"Произвольный вспомогательный элемент заголовка списка с подсказкой сверху списка"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:184,columnNumber:19},this),s]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:182,columnNumber:17},this)},afterList({headerContextState:u,setPopoverIsOpen:t}){return i.jsxDEV("div",{style:{display:"flex",flexWrap:"wrap",gap:4,padding:4},children:[i.jsxDEV(d,{size:"xs",view:"secondary",onClick:()=>{var s;return(s=u.setFilters)==null?void 0:s.call(u,p=>({...p,issueType:[]}))},children:"Сбросить выбор"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:205,columnNumber:19},this),i.jsxDEV(d,{size:"xs",view:"secondary",onClick:()=>t(!1),children:"Закрыть"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:217,columnNumber:19},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:197,columnNumber:17},this)},component:"select",selectOptions:{type:"stateInHeaderContext",optionsKeyInHeaderContext:"issueTypeOptions"},keyInFilterState:"issueType",valueInRow:u=>u.issueType,filter:{typeOfValue:"multiple",filteringType:(u,t)=>!u.length||u.some(s=>s===t)}}},{key:"issueTypeCustom",name:"Issue Type (custom render)       ",renderCell({row:u}){return u.issueType},filtering:{component:"custom",customRender:u=>{const{headerContextState:{filters:t,setFilters:s,rowSize:p},setPopoverIsOpen:o}=u,N=u.headerContextState.issueTypeOptions??[],[F,O]=r.useState((t==null?void 0:t.issueTypeCustom)??[]),R=()=>{s&&(s(b=>({...b,issueTypeCustom:F})),o(!1))};return i.jsxDEV(_,{mode:"multiple",value:F,onChange:O,options:N,size:p,width:"232px",listControls:"slots",beforeList:({search:b,selectAll:z})=>i.jsxDEV(i.Fragment,{children:[b,z]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:288,columnNumber:21},void 0),afterList:i.jsxDEV(g,{$css:"display: grid; gap: 4px; margin-top: 4px;",children:[i.jsxDEV(h,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:295,columnNumber:23},void 0),i.jsxDEV(g,{$css:"display: flex; gap: 4px;",children:[i.jsxDEV(d,{size:"xs",stretch:!0,view:"secondary",onClick:()=>o(!1),children:"Отменить"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:297,columnNumber:25},void 0),i.jsxDEV(d,{size:"xs",stretch:!0,view:"accent",onClick:R,children:"Применить"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:305,columnNumber:25},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:296,columnNumber:23},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:294,columnNumber:21},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:279,columnNumber:17},void 0)},filter:(u,t)=>!Array.isArray(u)||!u.length||u.some(s=>s===t),valueInRow:u=>u.issueType,compareWithClearedValue:(u,t)=>JSON.stringify(u)===JSON.stringify(t),keyInFilterState:"issueTypeCustom"}},{key:"complete",name:"% Complete"}],[]),a=r.useMemo(()=>({issueTypeOptions:[{text:"Ошибка-1212---3232-3---4343434 при формировании выписки по счету",value:"Bug"},{text:"Улучшение производительности загрузки списка документов",value:"Improvement"},{text:"Эпик крупной функциональности платежного модуля",value:"Epic"},{text:"История пользовательского сценария оформления кредита",value:"Story"}]}),[]),C=r.useMemo(()=>a.issueTypeOptions.map(u=>({value:u.value,label:u.text})),[a]);return i.jsxDEV(T,{tableConfig:{containerStyle:{height:"60vh"},rowSize:{default:"big",showInControl:!0},fullScreenEnabled:!0,controlBlock:{customFeatures:[{value:"favorite",label:"Удалить из избранного",Icon:X,onClick:()=>{},mandatory:!0,details:{type:"switch",label:"В избранном",checked:l,onChange:u=>m(u.target.checked)}}]},filtering:{state:e,sidebarConfig:{items:{issueTypeCustom:{label:"Issue Type (custom render)",customRenderFn:(u,t)=>{const[s,p]=r.useState(u.issueTypeCustom);return i.jsxDEV($,{multiple:!0,size:"s",items:C,value:s,onChange:o=>p(o),closeAfterSelect:!1,placeholder:"Выберите Issue Type",afterList:i.jsxDEV(g,{$css:"display: grid; gap: 4px; margin-top: 4px;",children:[i.jsxDEV(h,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:422,columnNumber:29},void 0),i.jsxDEV(d,{size:"xs",view:"accent",style:{marginLeft:"auto"},onClick:()=>t(o=>({...o,issueTypeCustom:s})),children:"Применить"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:423,columnNumber:29},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:421,columnNumber:27},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:412,columnNumber:23},void 0)}}}},filtersInfo:{id:{label:"id",clearedValue:""},task:{label:"task",clearedValue:""},priority:{label:"Some Label",clearedValue:"All"},issueType:{label:"issueType",clearedValue:[]},issueTypeCustom:{label:"issueTypeCustom",clearedValue:[]},complete:{label:"complete",clearedValue:""},date:{label:"Дата",clearedValue:void 0},globalFilter:{label:"Global filter",clearedValue:""}}}},columnConfig:n,rows:c,headerContextValue:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:368,columnNumber:7},void 0)}},y={...E({preCode:`import { useState } from 'react';
import { TableCanvas, Button } from '@daisforge/ui';`,previewSource:"shown"}),name:"Слоты фильтра",args:{before:"Поиск и выбор",footer:!0},argTypes:{before:{name:"Верхний блок",control:"select",options:["Нет","Поиск","Выбрать всё","Поиск и выбор"]},footer:{name:"Кнопка снизу",control:"boolean"}},render:({before:l,footer:m})=>{const c=r.useState({city:[]}),e=["Москва","Самара","Волгоград","Челябинск","Екатеринбург","Казань"].map(n=>({city:n}));return i.jsxDEV(T,{rows:e,tableConfig:{containerStyle:{height:430,maxWidth:560},filtering:{state:c,filtersInfo:{city:{label:"Город",clearedValue:[]}}}},columnConfig:[{key:"city",name:"Город",width:260,filtering:{component:"select",keyInFilterState:"city",valueInRow:n=>n.city,filter:{typeOfValue:"multiple",filteringType:(n,a)=>!(n!=null&&n.length)||n.includes(a)},selectOptions:{type:"constant",options:e.map(({city:n})=>({text:n,value:n}))},listControls:"slots",listMaxHeight:"240px",beforeList:l==="Нет"?void 0:({search:n,selectAll:a})=>l==="Поиск"?n:l==="Выбрать всё"?a:i.jsxDEV(i.Fragment,{children:[n,a]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:554,columnNumber:25},void 0),afterList:m?({setPopoverIsOpen:n})=>i.jsxDEV(d,{size:"xs",view:"accent",stretch:!0,onClick:()=>n(!1),children:"Закрыть"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:562,columnNumber:21},void 0):void 0}}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:518,columnNumber:7},void 0)}},v={...E({preCode:`import { useState } from 'react';
import { Button, Checkbox, TableCanvas } from '@daisforge/ui';`,previewSource:"shown"}),name:"Редактируемые чипы фильтров",render:()=>{const l=[{title:"Доставка оборудования",city:"Москва",priority:"Срочный",status:"В работе",active:"Да"},{title:"Доставка терминалов",city:"Казань",priority:"Срочный",status:"В работе",active:"Да"},{title:"Доставка карт",city:"Самара",priority:"Срочный",status:"В работе",active:"Да"},{title:"Доставка документов",city:"Москва",priority:"Срочный",status:"Готово",active:"Да"},{title:"Доставка образцов",city:"Казань",priority:"Срочный",status:"В работе",active:"Нет"},{title:"Доставка расходников",city:"Казань",priority:"Обычный",status:"В работе",active:"Да"},{title:"Возврат терминалов",city:"Москва",priority:"Срочный",status:"В работе",active:"Да"},{title:"Доставка сейфа",city:"Москва",priority:"Срочный",status:"Готово",active:"Нет"}],m=r.useState({title:"Доставка",city:["Москва","Казань"],priority:"Срочный",status:"В работе",active:!0}),c=e=>e.map(n=>({text:n,value:n}));return i.jsxDEV(T,{rows:l,tableConfig:{containerStyle:{height:380,maxWidth:920},fullScreenEnabled:!0,searching:{enabled:!0,isDebounceActive:!1,placeholder:"Поиск по заявкам"},filtering:{state:m,filtersInfo:{title:{label:"Заявка",clearedValue:""},city:{label:"Город",clearedValue:[]},priority:{label:"Приоритет",clearedValue:""},status:{label:"Статус",clearedValue:""},active:{label:"Только активные",clearedValue:!1}}}},columnConfig:[{key:"title",name:"Заявка",width:250,searching:{valueInRow:e=>e.title},filtering:{component:"input",keyInFilterState:"title",valueInRow:e=>e.title,filter:"includes"}},{key:"city",name:"Город",width:150,filtering:{component:"select",keyInFilterState:"city",valueInRow:e=>e.city,filter:{typeOfValue:"multiple",filteringType:(e,n)=>!e.length||e.includes(n)},selectOptions:{type:"constant",options:c(["Москва","Казань","Самара"])},listControls:"slots",beforeList:({search:e,selectAll:n})=>i.jsxDEV(i.Fragment,{children:[e,n]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:710,columnNumber:17},void 0),afterList:({setPopoverIsOpen:e})=>i.jsxDEV(d,{size:"xs",view:"accent",stretch:!0,onClick:()=>e(!1),children:"Закрыть список"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:716,columnNumber:17},void 0)}},{key:"priority",name:"Приоритет",width:150,filtering:{component:"select",keyInFilterState:"priority",valueInRow:e=>e.priority,filter:{typeOfValue:"single",filteringType:(e,n)=>!e||e===n},selectOptions:{type:"constant",options:c(["Срочный","Обычный"])}}},{key:"status",name:"Статус",width:150,filtering:{component:"select",keyInFilterState:"status",valueInRow:e=>e.status,filter:{typeOfValue:"single",filteringType:(e,n)=>!e||e===n},selectOptions:{type:"constant",options:c(["В работе","Готово"])}}},{key:"active",name:"Активна",width:140,filtering:{component:"custom",keyInFilterState:"active",valueInRow:e=>e.active,filter:(e,n)=>!e||n==="Да",customRender:({headerContextState:e})=>{var n;return i.jsxDEV(H,{size:"s",label:"Только активные",checked:((n=e.filters)==null?void 0:n.active)===!0,onChange:a=>{var u;const C=a.target.checked;(u=e.setFilters)==null||u.call(e,t=>({...t,active:C}))}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:774,columnNumber:17},void 0)}}}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.stories.tsx",lineNumber:657,columnNumber:7},void 0)}};var x,k,D;f.parameters={...f.parameters,docs:{...(x=f.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(D=(k=f.parameters)==null?void 0:k.docs)==null?void 0:D.source}}};var w,A,B;y.parameters={...y.parameters,docs:{...(w=y.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(B=(A=y.parameters)==null?void 0:A.docs)==null?void 0:B.source}}};var S,V,I;v.parameters={...v.parameters,docs:{...(S=v.parameters)==null?void 0:S.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: \`import { useState } from 'react';
import { Button, Checkbox, TableCanvas } from '@daisforge/ui';\`,
    previewSource: 'shown'
  }),
  name: 'Редактируемые чипы фильтров',
  render: () => {
    const rows = [{
      title: 'Доставка оборудования',
      city: 'Москва',
      priority: 'Срочный',
      status: 'В работе',
      active: 'Да'
    }, {
      title: 'Доставка терминалов',
      city: 'Казань',
      priority: 'Срочный',
      status: 'В работе',
      active: 'Да'
    }, {
      title: 'Доставка карт',
      city: 'Самара',
      priority: 'Срочный',
      status: 'В работе',
      active: 'Да'
    }, {
      title: 'Доставка документов',
      city: 'Москва',
      priority: 'Срочный',
      status: 'Готово',
      active: 'Да'
    }, {
      title: 'Доставка образцов',
      city: 'Казань',
      priority: 'Срочный',
      status: 'В работе',
      active: 'Нет'
    }, {
      title: 'Доставка расходников',
      city: 'Казань',
      priority: 'Обычный',
      status: 'В работе',
      active: 'Да'
    }, {
      title: 'Возврат терминалов',
      city: 'Москва',
      priority: 'Срочный',
      status: 'В работе',
      active: 'Да'
    }, {
      title: 'Доставка сейфа',
      city: 'Москва',
      priority: 'Срочный',
      status: 'Готово',
      active: 'Нет'
    }];
    const state = useState({
      title: 'Доставка',
      city: ['Москва', 'Казань'],
      priority: 'Срочный',
      status: 'В работе',
      active: true
    });
    const options = (values: string[]) => values.map(value => ({
      text: value,
      value
    }));
    return <TableCanvas rows={rows} tableConfig={{
      containerStyle: {
        height: 380,
        maxWidth: 920
      },
      fullScreenEnabled: true,
      searching: {
        enabled: true,
        isDebounceActive: false,
        placeholder: 'Поиск по заявкам'
      },
      filtering: {
        state,
        filtersInfo: {
          title: {
            label: 'Заявка',
            clearedValue: ''
          },
          city: {
            label: 'Город',
            clearedValue: []
          },
          priority: {
            label: 'Приоритет',
            clearedValue: ''
          },
          status: {
            label: 'Статус',
            clearedValue: ''
          },
          active: {
            label: 'Только активные',
            clearedValue: false
          }
        }
      }
    }} columnConfig={[{
      key: 'title',
      name: 'Заявка',
      width: 250,
      searching: {
        valueInRow: row => row.title
      },
      filtering: {
        component: 'input',
        keyInFilterState: 'title',
        valueInRow: row => row.title,
        filter: 'includes'
      }
    }, {
      key: 'city',
      name: 'Город',
      width: 150,
      filtering: {
        component: 'select',
        keyInFilterState: 'city',
        valueInRow: row => row.city,
        filter: {
          typeOfValue: 'multiple',
          filteringType: (cities, city) => !cities.length || cities.includes(city)
        },
        selectOptions: {
          type: 'constant',
          options: options(['Москва', 'Казань', 'Самара'])
        },
        listControls: 'slots',
        beforeList: ({
          search,
          selectAll
        }) => <>
                  {search}
                  {selectAll}
                </>,
        afterList: ({
          setPopoverIsOpen
        }) => <Button size="xs" view="accent" stretch onClick={() => setPopoverIsOpen(false)}>
                  Закрыть список
                </Button>
      }
    }, {
      key: 'priority',
      name: 'Приоритет',
      width: 150,
      filtering: {
        component: 'select',
        keyInFilterState: 'priority',
        valueInRow: row => row.priority,
        filter: {
          typeOfValue: 'single',
          filteringType: (value, priority) => !value || value === priority
        },
        selectOptions: {
          type: 'constant',
          options: options(['Срочный', 'Обычный'])
        }
      }
    }, {
      key: 'status',
      name: 'Статус',
      width: 150,
      filtering: {
        component: 'select',
        keyInFilterState: 'status',
        valueInRow: row => row.status,
        filter: {
          typeOfValue: 'single',
          filteringType: (value, status) => !value || value === status
        },
        selectOptions: {
          type: 'constant',
          options: options(['В работе', 'Готово'])
        }
      }
    }, {
      key: 'active',
      name: 'Активна',
      width: 140,
      filtering: {
        component: 'custom',
        keyInFilterState: 'active',
        valueInRow: row => row.active,
        filter: (onlyActive, active) => !onlyActive || active === 'Да',
        customRender: ({
          headerContextState
        }) => <Checkbox size="s" label="Только активные" checked={headerContextState.filters?.active === true} onChange={event => {
          const active = event.target.checked;
          headerContextState.setFilters?.(prev => ({
            ...prev,
            active
          }));
        }} />
      }
    }]} />;
  }
}`,...(I=(V=v.parameters)==null?void 0:V.docs)==null?void 0:I.source}}};const Y=["FilteringTable","FilterSlots","EditableFilterChips"],au=Object.freeze(Object.defineProperty({__proto__:null,EditableFilterChips:v,FilterSlots:y,FilteringTable:f,__namedExportsOrder:Y,default:G},Symbol.toStringTag,{value:"Module"}));export{au as T};
