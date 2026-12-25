import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,i as a,r as o,s,t as c}from"./tableData-DMob1pHF.js";import{Aa as l,Rn as u,ka as d,zn as f}from"./@salutejs/sdds-finai-BoTrrmK8.js";import{n as p,t as m}from"./ModalDF-DtQX2zV2.js";import{W as ee,p as te}from"./utils-qHqat3ep.js";import{n as ne,t as h}from"./Switch-By291OYs.js";import{n as g,t as _}from"./swr-d36JgntN.js";import{n as v,t as y}from"./getFuncAsString-IvgI1gj0.js";import{n as b,t as re}from"./storySourceDoc-CZAtbknf.js";import{n as ie,t as x}from"./getTypeAsString-DmZlE_0E.js";import{n as ae,t as oe}from"./DocStoryTemplate-r8_qCZeF.js";import{A as S,M as se,N as C,i as w,j as T,r as E}from"./TableCanvas-_ivZxqtv.js";var D=t({Editing:()=>L,EditingButtonsControl:()=>z,EditingControlledHighlights:()=>B,EditingInModal:()=>V,EditingRowErrors:()=>W,EditingSelectInfiniteScroll:()=>Z,__namedExportsOrder:()=>Q,default:()=>P});function O(e){return{id:`cp-${e+1}`,name:`${G[e%G.length]} «${K[e%K.length]} ${String(e+1).padStart(4,`0`)}»`}}function k({search:e,offset:t}){return new Promise(n=>{setTimeout(()=>{let r=e.trim().toLowerCase(),i=r?q.filter(e=>e.name.toLowerCase().includes(r)):q,a=i.slice(t,t+J);n({items:a,hasMore:t+a.length<i.length})},500)})}function A(){let[e,t]=(0,M.useState)(``),n=ee(e,300),{data:r,size:i,setSize:a,isValidating:o}=g((e,t)=>t&&!t.hasMore?null:[`story-counterparties`,n,e],([,e,t])=>k({search:e,offset:t*J}),{keepPreviousData:!0,revalidateFirstPage:!1,revalidateIfStale:!1,revalidateOnFocus:!1,revalidateOnReconnect:!1}),s=r?.flatMap(e=>e.items)??[],c=r?.[r.length-1]?.hasMore??!0;return{items:s,isLoading:o,setSearch:t,loadNext:()=>{!o&&c&&a(i+1)}}}function j({info:{row:e,cellWidth:t,cellHeight:n,onRowChange:r,readOnly:i,theme:a},disableLeftOffset:o}){let{items:s,isLoading:c,setSearch:l,loadNext:d}=A(),f=[{value:e.counterpartyId,label:e.counterpartyName},...s.filter(t=>t.id!==e.counterpartyId).map(e=>({value:e.id,label:e.name}))];return(0,N.jsx)(se,{autoFocusType:`autoFocus`,cellWidth:t,cellHeight:n,disableLeftOffset:o,paddingInline:a.cellHorizontalPadding,readOnly:i,items:f,defaultValue:e.counterpartyId,virtual:!0,filter:()=>!0,onChangeValue:l,onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-50&&d()},afterList:c?(0,N.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`,padding:8},children:(0,N.jsx)(u,{size:`s`})}):null,onChange:t=>{if(typeof t!=`string`)return;let n=f.find(e=>e.value===t)?.label;r({...e,counterpartyId:t,counterpartyName:n??e.counterpartyName},!0)}})}var M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),ae(),v(),ie(),re(),l(),p(),f(),ne(),C(),T(),w(),te(),M=n(),_(),N=r(),P={title:`Organisms/TableCanvas/Editing`,tags:[`!autodocs`],parameters:{docs:{page:oe}}},F=`
import { CellEditorNumberFormat, TableCanvas, type ColumnConfig } from '@daisforge/ui/components/TableCanvas';
import { useMemo, useRef, useState } from 'react';
import type * as React from 'react';

`,I=`
${x(`packages/storybook/src/data/tableData.ts`,`TreeRow`)}

const BLOCKS = ${JSON.stringify(c)} as const;
const TRIBES = ${JSON.stringify(a)} as const;
const PRODUCTS = ${JSON.stringify(o)} as const;

${y(`packages/storybook/src/data/tableData.ts`,`createSeededRandom`)}

${y(`packages/storybook/src/data/tableData.ts`,`createRowsTree`)}
`,L={...b({preCode:F+I,previewSource:`shown`,type:`code`}),render:()=>{let[e,t]=(0,M.useState)(()=>s()),n=(0,M.useMemo)(()=>[{key:`block`,name:`Блок`,editingCell:{editable:e=>e.block===c[1],error:{value:e=>e.block===c[0]},component:`select`,options:{type:`constant`,options:c.map(e=>({text:e,value:e}))}},subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return`block`;case 1:return`tribe`;case 2:return`product`;default:return`block`}},editingCell:{component:`inputString`,inputProps:{placeholder:`Введите значение`}},isColumnWithArrow:!0,hideHeaderExpandAllArrow:!1}},{key:`blockActivity`,name:`Активность блока`,editingCell:{component:`inputString`}},{key:`tribe`,name:`Трайб`,editingCell:{component:`select`,options:{type:`stateInRowContext`,optionsKeyInRowContext:`tribeOptions`},selectProps:{listMaxHeight:`210px`}}},{key:`product`,name:`Продукт`,editingCell:{component:`select`,options:{type:`stateInRowContext`,optionsKeyInRowContext:`productOptions`}}},{key:`q1`,name:`Q1`,editingCell:{component:`inputNumber`,inputProps:{placeholder:`Введите значение`}},contentFormat:{type:`number`,decimalSeparator:`,`,thousandSeparator:` `,alignContent:`right`,minimumFractionDigits:2,maximumFractionDigits:2},subRow:{keyOfColumnInSubRow:`q1`,editingCell:{component:`inputNumber`}}},{key:`q2`,name:`Q2`,contentFormat:`number`,editingCell:{component:({row:e,onRowChange:t,column:n,cellHeight:r,cellWidth:i,initialValue:a})=>{let o=a&&!Number.isNaN(+a)?+a:null,[s,c]=(0,M.useState)(o??e?.[n.key]);return(0,N.jsx)(S,{cellHeight:r,cellWidth:i,autoFocusType:o===null?`autoFocusAndSelect`:`autoFocus`,value:s,onChange:(r,i)=>{if(i){let r=i.floatValue??i.formattedValue;c(r),t({...e,[n.key]:r})}}})}},subRow:{keyOfColumnInSubRow:`q2`,editingCell:{component:`inputNumber`}}},{key:`q3`,name:`Q3`,contentFormat:`number`,editingCell:{component:`inputNumber`},subRow:{keyOfColumnInSubRow:`q3`,editingCell:{component:`inputNumber`,error:{value(e,t){return!0}}}}},{key:`q4`,name:`Q4`,contentFormat:`number`,editingCell:{component:`inputNumber`},subRow:{keyOfColumnInSubRow:`q4`,editingCell:{component:`inputNumber`}}}],[]),r=(0,M.useMemo)(()=>({tribeOptions:a.map(e=>({text:e,value:e})),productOptions:o.map(e=>({text:e,value:e}))}),[]),i=(0,M.useRef)(null);return(0,N.jsx)(E,{tableConfig:{enableLowDprHairline:!0,containerStyle:{height:`700px`},rowSize:{showInControl:!0,default:`big`},editing:{emptyCellPlaceholder:!0,onEnableEditing(t){i.current=JSON.parse(JSON.stringify(e)),t()},onCancel(e){i.current&&t(i.current),e()},onSave(e){i.current=null,e()},onRowsChange:t,rowKeyGetter:e=>`${e.id}`,rowEditable:e=>e.block!==c[1]},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},resizableColumn:!0},columnConfig:n,rows:e,rowContextValue:r})}},R=`
${x(`packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx`,`SimpleRow`)}
`,z={...b({preCode:`
import { TableCanvas, type ColumnConfig } from '@daisforge/ui/components/TableCanvas';
import { useMemo, useRef, useState } from 'react';
${R}
`,previewSource:`shown`,type:`code`}),name:`Кнопки и подсветка — внутреннее состояние`,render:()=>{let[e,t]=(0,M.useState)([{id:`1`,name:`Альфа`,value:100},{id:`2`,name:`Бета`,value:200},{id:`3`,name:`Гамма`,value:300}]),[n,r]=(0,M.useState)(!1),i=(0,M.useRef)(null),a=(0,M.useMemo)(()=>[{key:`name`,name:`Название`,editingCell:{component:`inputString`}},{key:`value`,name:`Значение`,contentFormat:`number`,editingCell:{component:`inputNumber`}}],[]);return(0,N.jsx)(E,{tableConfig:{containerStyle:{height:`400px`},editing:{emptyCellPlaceholder:!0,onRowsChange:t,rowKeyGetter:e=>e.id,buttons:{save:{disabled:n,isLoading:n},cancel:{disabled:n}},onEnableEditing(t){i.current=[...e],t()},onSave(e){r(!0),setTimeout(()=>{r(!1),i.current=null,e()},2e3)},onCancel(e){i.current&&t(i.current),e()}}},columnConfig:a,rows:e})}},B={...b({preCode:`
import { Button, Switch } from '@daisforge/ui';
import { TableCanvas, type ColumnConfig, type TableCanvasEditedCells } from '@daisforge/ui/components/TableCanvas';
import { useCallback, useMemo, useRef, useState } from 'react';
${R}
`,previewSource:`shown`,type:`code`}),name:`Подсветка — внешнее состояние`,render:()=>{let[e,t]=(0,M.useState)([{id:`1`,name:`Альфа`,value:100},{id:`2`,name:`Бета`,value:200},{id:`3`,name:`Гамма`,value:300}]),[n,r]=(0,M.useState)(()=>new Map),[i,a]=(0,M.useState)(!1),o=(0,M.useRef)(null),[s,c]=(0,M.useState)(!0),l=(0,M.useCallback)(e=>{s&&r(e)},[s]),u=(0,M.useMemo)(()=>[{key:`name`,name:`Название`,editingCell:{component:`inputString`}},{key:`value`,name:`Значение`,editingCell:{component:`inputNumber`}}],[]);return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,flexWrap:`wrap`,gap:8,marginBottom:12},children:[(0,N.jsx)(h,{size:`s`,label:`Подсвечивать новые правки`,disabled:!i,checked:s,onChange:e=>c(e.target.checked)}),(0,N.jsx)(d,{size:`xs`,view:`secondary`,disabled:!i,onClick:()=>r(new Map([[`1`,new Set([`name`])]])),children:`Подсветить только название первой строки`}),(0,N.jsx)(d,{size:`xs`,view:`secondary`,disabled:!i,onClick:()=>r(new Map),children:`Сбросить подсветку`})]}),(0,N.jsx)(E,{tableConfig:{containerStyle:{height:`250px`},editing:{emptyCellPlaceholder:!0,enabled:[i,a],rowKeyGetter:e=>e.id,onRowsChange:t,editedCellsState:[n,l],onEnableEditing(t){o.current=e,t()},onSave(e){o.current=null,r(new Map),e()},onCancel(e){o.current&&t(o.current),o.current=null,r(new Map),e()}}},columnConfig:u,rows:e})]})}},V={...b({preCode:`
import { Button, ModalDF } from '@daisforge/ui';
${F}${I}`,previewSource:`shown`,type:`code`}),render:()=>{let[e,t]=(0,M.useState)(()=>s()),n=(0,M.useMemo)(()=>[{key:`block`,name:`Блок`,editingCell:{editable:e=>e.block===c[1],error:{value:e=>e.block===c[0]},component:`select`,options:{type:`constant`,options:c.map(e=>({text:e,value:e}))}},subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return`block`;case 1:return`tribe`;case 2:return`product`;default:return`block`}},editingCell:{component:`inputString`,inputProps:{placeholder:`Введите значение`}},isColumnWithArrow:!0,hideHeaderExpandAllArrow:!1}},{key:`blockActivity`,name:`Активность блока`,editingCell:{component:`inputString`}},{key:`tribe`,name:`Трайб`,editingCell:{component:`select`,options:{type:`stateInRowContext`,optionsKeyInRowContext:`tribeOptions`},selectProps:{listMaxHeight:`210px`}}},{key:`product`,name:`Продукт`,editingCell:{component:`select`,options:{type:`stateInRowContext`,optionsKeyInRowContext:`productOptions`}}},{key:`q1`,name:`Q1`,editingCell:{component:`inputNumber`,inputProps:{placeholder:`Введите значение`}},contentFormat:{type:`number`,decimalSeparator:`,`,thousandSeparator:` `,alignContent:`right`,minimumFractionDigits:2,maximumFractionDigits:2},subRow:{keyOfColumnInSubRow:`q1`,editingCell:{component:`inputNumber`}}},{key:`q2`,name:`Q2`,contentFormat:`number`,editingCell:{component:({row:e,onRowChange:t,column:n,cellHeight:r,cellWidth:i,initialValue:a})=>{let o=a&&!Number.isNaN(+a)?+a:null,[s,c]=(0,M.useState)(o??e?.[n.key]);return(0,N.jsx)(S,{cellHeight:r,cellWidth:i,autoFocusType:o===null?`autoFocusAndSelect`:`autoFocus`,value:s,onChange:(r,i)=>{if(i){let r=i.floatValue??i.formattedValue;c(r),t({...e,[n.key]:r})}}})}},subRow:{keyOfColumnInSubRow:`q2`,editingCell:{component:`inputNumber`}}},{key:`q3`,name:`Q3`,contentFormat:`number`,editingCell:{component:`inputNumber`},subRow:{keyOfColumnInSubRow:`q3`,editingCell:{component:`inputNumber`,error:{value(e,t){return!0}}}}},{key:`q4`,name:`Q4`,contentFormat:`number`,editingCell:{component:`inputNumber`},subRow:{keyOfColumnInSubRow:`q4`,editingCell:{component:`inputNumber`}}}],[]),r=(0,M.useMemo)(()=>({tribeOptions:a.map(e=>({text:e,value:e})),productOptions:o.map(e=>({text:e,value:e}))}),[]),i=(0,M.useRef)(null),[l,u]=(0,M.useState)(!1);return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(d,{type:`button`,onClick:()=>u(e=>!e),children:`Toggle Modal`}),(0,N.jsx)(m,{opened:l,onClose:()=>u(!1),children:(0,N.jsxs)(m.Main,{children:[(0,N.jsx)(m.Header,{title:`Режим редактирования внутри модальных окон`,badge:{text:`tableConfig.editorOverlayPortal: 'inside'`}}),(0,N.jsx)(m.Content,{children:(0,N.jsx)(E,{tableConfig:{editorOverlayPortal:`inside`,containerStyle:{height:`60vh`,width:`80vw`},rowSize:{showInControl:!0,default:`big`},editing:{emptyCellPlaceholder:!0,defaultEnabled:!0,onEnableEditing(t){i.current=JSON.parse(JSON.stringify(e)),t()},onCancel(e){i.current&&t(i.current),e()},onSave(e){i.current=null,e()},onRowsChange:t,rowKeyGetter:e=>`${e.id}`,rowEditable:e=>e.block!==c[1]},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},resizableColumn:!0},columnConfig:n,rows:e,rowContextValue:r})})]})})]})}},H=[{id:`1`,name:`Аренда офиса`,amount:12e4,limit:15e4,status:`approved`},{id:`2`,name:``,amount:48e3,limit:5e4,status:`new`},{id:`3`,name:`Канцелярия`,amount:9e3,limit:5e3,status:`new`},{id:`4`,name:`Командировка`,amount:7e4,limit:4e4,status:`rejected`},{id:`5`,name:``,amount:99e3,limit:3e4,status:`new`},{id:`6`,name:`Обучение`,amount:15e3,limit:2e4,status:`approved`}],U=`
import { Button } from '@daisforge/ui';
import { TableCanvas, type ColumnConfig } from '@daisforge/ui/components/TableCanvas';
import { useMemo, useState } from 'react';

${x(`packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx`,`InvoiceRow`)}

const INVOICE_ROWS: InvoiceRow[] = ${JSON.stringify(H)};
`,W={...b({preCode:U,previewSource:`shown`,type:`code`}),name:`Row Errors (индикатор и ошибка всей строки)`,render:()=>{let[e,t]=(0,M.useState)(H),[n,r]=(0,M.useState)(!0),[i,a]=(0,M.useState)(()=>new Set),o=(0,M.useMemo)(()=>[{key:`name`,name:`Назначение`,editingCell:{component:`inputString`,error:{value:e=>e.name.trim()===``,tooltip:()=>`Назначение платежа не заполнено`}}},{key:`amount`,name:`Сумма`,contentFormat:`number`,editingCell:{component:`inputNumber`,error:{value:e=>e.amount>e.limit,tooltip:e=>({text:`Сумма превышает лимит ${e.limit}`,placement:`right`,maxWidth:240})}}},{key:`limit`,name:`Лимит`,contentFormat:`number`,editingCell:{component:`inputNumber`}},{key:`status`,name:`Статус`,editingCell:{component:`select`,options:{type:`constant`,options:[{text:`Новая`,value:`new`},{text:`Согласована`,value:`approved`},{text:`Отклонена`,value:`rejected`}]}}}],[]);return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(d,{size:`s`,view:`secondary`,style:{marginBottom:12},onClick:()=>r(e=>!e),children:n?`Скрыть столбец-индикатор`:`Показать столбец-индикатор`}),(0,N.jsx)(E,{tableConfig:{containerStyle:{height:`400px`},rowMarkers:{},rowSize:{showInControl:!0,default:`big`},selecting:{state:[i,a],rowKeyGetter:e=>e.id},editing:{emptyCellPlaceholder:!0,defaultEnabled:!0,onRowsChange:t,rowKeyGetter:e=>e.id,rowErrors:{indicatorColumn:n,isErrorRow:e=>e.status===`rejected`,tooltip:({isErrorRow:e,errorCellsCount:t})=>e?`Строка отклонена`:`Ошибок в строке: ${t}`}}},columnConfig:o,rows:e})]})}},G=[`ООО`,`АО`,`ПАО`,`ИП`],K=[`Альфа`,`Вектор`,`Гранит`,`Дельта`,`Север`,`Орбита`,`Прогресс`,`Сигма`],q=Array.from({length:1e3},(e,t)=>O(t)),J=50,Y=[3,17,128,402,777,999].map((e,t)=>({id:`${t+1}`,contract:`Договор № ${100+t}`,counterpartyId:O(e).id,counterpartyName:O(e).name,amount:(t+1)*125e3})),X=`
import { Spinner } from '@daisforge/ui/components/Spinner';
import { CellEditorCombobox, TableCanvas, type ColumnConfig, type EditingCellInfo } from '@daisforge/ui/components/TableCanvas';
import { useDebouncedValue } from '@daisforge/ui/utils';
import { useMemo, useState, type UIEvent } from 'react';
import useSWRInfinite from 'swr/infinite';

${x(`packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx`,`Counterparty`)}

${x(`packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx`,`CounterpartyPage`)}

${x(`packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx`,`ContractRow`)}

const COUNTERPARTY_FORMS = ${JSON.stringify(G)};
const COUNTERPARTY_WORDS = ${JSON.stringify(K)};

${y(`packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx`,`makeCounterparty`)}

const COUNTERPARTIES: Counterparty[] = Array.from({ length: ${q.length} }, (_, i) => makeCounterparty(i));
const COUNTERPARTIES_PAGE_SIZE = ${J};
const CONTRACT_ROWS: ContractRow[] = ${JSON.stringify(Y)};

${y(`packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx`,`fetchCounterparties`)}

${y(`packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx`,`useCounterpartyOptions`)}

${y(`packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx`,`CounterpartyCellEditor`)}
`,Z={...b({preCode:X,previewSource:`shown`,type:`code`}),name:`Select с подгрузкой по скроллу (кастомный редактор)`,render:()=>{let[e,t]=(0,M.useState)(Y),n=(0,M.useMemo)(()=>[{key:`contract`,name:`Договор`},{key:`counterpartyName`,name:`Контрагент`,width:280,editingCell:{component:(e,t,n)=>(0,N.jsx)(j,{info:e,disableLeftOffset:n}),showSelectIcon:!0}},{key:`amount`,name:`Сумма`,contentFormat:`number`,editingCell:{component:`inputNumber`}}],[]);return(0,N.jsx)(E,{tableConfig:{containerStyle:{height:`400px`},rowSize:{showInControl:!0,default:`big`},editing:{emptyCellPlaceholder:!0,defaultEnabled:!0,onRowsChange:t,rowKeyGetter:e=>e.id}},columnConfig:n,rows:e})}},Q=[`Editing`,`EditingButtonsControl`,`EditingControlledHighlights`,`EditingInModal`,`EditingRowErrors`,`EditingSelectInfiniteScroll`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: treeEditingPreCode + treeEditingDataPreCode,
    previewSource: 'shown',
    type: 'code'
  }),
  render: () => {
    const [rows, setRows] = useState(() => createRowsTree());
    const columns = useMemo((): readonly ColumnConfig<TreeRow>[] => [{
      key: 'block',
      name: 'Блок',
      editingCell: {
        editable: r => r.block === BLOCKS[1],
        error: {
          value: r => r.block === BLOCKS[0]
        },
        component: 'select',
        options: {
          type: 'constant',
          options: BLOCKS.map(i => ({
            text: i,
            value: i
          }))
        }
      },
      subRow: {
        keyOfColumnInSubRow: lvl => {
          switch (lvl) {
            case 0:
              return 'block';
            case 1:
              return 'tribe';
            case 2:
              return 'product';
            default:
              return 'block';
          }
        },
        editingCell: {
          component: 'inputString',
          inputProps: {
            placeholder: 'Введите значение'
          }
        },
        isColumnWithArrow: true,
        hideHeaderExpandAllArrow: false
      }
    }, {
      key: 'blockActivity',
      name: 'Активность блока',
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'tribe',
      name: 'Трайб',
      editingCell: {
        component: 'select',
        options: {
          type: 'stateInRowContext',
          optionsKeyInRowContext: 'tribeOptions'
        },
        selectProps: {
          listMaxHeight: '210px'
        }
      }
    }, {
      key: 'product',
      name: 'Продукт',
      editingCell: {
        component: 'select',
        options: {
          type: 'stateInRowContext',
          optionsKeyInRowContext: 'productOptions'
        }
      }
    }, {
      key: 'q1',
      name: 'Q1',
      editingCell: {
        component: 'inputNumber',
        inputProps: {
          placeholder: 'Введите значение'
        }
      },
      contentFormat: {
        type: 'number',
        decimalSeparator: ',',
        thousandSeparator: ' ',
        alignContent: 'right',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      },
      subRow: {
        keyOfColumnInSubRow: 'q1',
        editingCell: {
          component: 'inputNumber'
        }
      }
    }, {
      key: 'q2',
      name: 'Q2',
      contentFormat: 'number',
      editingCell: {
        component: ({
          row,
          onRowChange,
          column,
          cellHeight,
          cellWidth,
          initialValue
        }) => {
          const initialValueAsNumber = initialValue && !Number.isNaN(+initialValue) ? +initialValue : null;
          const [v, setV] = useState<string | number>(initialValueAsNumber ?? row?.[column.key as keyof typeof row] as unknown as number);
          const handleChange = (_event?: React.ChangeEvent<HTMLInputElement>, values?: {
            floatValue: number | undefined;
            formattedValue: string;
            value: string;
          }) => {
            if (values) {
              const resultValue = values.floatValue ?? values.formattedValue;
              setV(resultValue);
              onRowChange({
                ...row,
                [column.key]: resultValue
              });
            }
          };
          return <CellEditorNumberFormat cellHeight={cellHeight} cellWidth={cellWidth} autoFocusType={initialValueAsNumber === null ? 'autoFocusAndSelect' : 'autoFocus'} value={v} onChange={handleChange} />;
        }
      },
      subRow: {
        keyOfColumnInSubRow: 'q2',
        editingCell: {
          component: 'inputNumber'
        }
      }
    }, {
      key: 'q3',
      name: 'Q3',
      contentFormat: 'number',
      editingCell: {
        component: 'inputNumber'
      },
      subRow: {
        keyOfColumnInSubRow: 'q3',
        editingCell: {
          component: 'inputNumber',
          error: {
            value(_row, _treeLvl) {
              return true;
            }
          }
        }
      }
    }, {
      key: 'q4',
      name: 'Q4',
      contentFormat: 'number',
      editingCell: {
        component: 'inputNumber'
      },
      subRow: {
        keyOfColumnInSubRow: 'q4',
        editingCell: {
          component: 'inputNumber'
        }
      }
    }], []);
    const rowContextValue = useMemo(() => ({
      tribeOptions: TRIBES.map(i => ({
        text: i,
        value: i
      })),
      productOptions: PRODUCTS.map(i => ({
        text: i,
        value: i
      }))
    }), []);
    const savedRowsRef = useRef<null | typeof rows>(null);
    return <TableCanvas tableConfig={{
      enableLowDprHairline: true,
      containerStyle: {
        height: '700px'
      },
      rowSize: {
        showInControl: true,
        default: 'big'
      },
      editing: {
        emptyCellPlaceholder: true,
        onEnableEditing(enableEditorMode) {
          savedRowsRef.current = JSON.parse(JSON.stringify(rows));
          enableEditorMode();
        },
        onCancel(disableEditorMode) {
          if (savedRowsRef.current) {
            setRows(savedRowsRef.current);
          }
          disableEditorMode();
        },
        onSave(disableEditorMode) {
          savedRowsRef.current = null;
          disableEditorMode();
        },
        onRowsChange: setRows,
        rowKeyGetter: r => \`\${r.id}\`,
        rowEditable: r => r.block !== BLOCKS[1]
      },
      subRows: {
        getSubRows: row => row?.subRows,
        rowKeyGetter: row => row.id
      },
      resizableColumn: true
    }} columnConfig={columns} rows={rows} rowContextValue={rowContextValue} />;
  }
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: \`
import { TableCanvas, type ColumnConfig } from '@daisforge/ui/components/TableCanvas';
import { useMemo, useRef, useState } from 'react';
\${simpleRowPreCode}
\`,
    previewSource: 'shown',
    type: 'code'
  }),
  name: 'Кнопки и подсветка — внутреннее состояние',
  render: () => {
    const [rows, setRows] = useState<SimpleRow[]>([{
      id: '1',
      name: 'Альфа',
      value: 100
    }, {
      id: '2',
      name: 'Бета',
      value: 200
    }, {
      id: '3',
      name: 'Гамма',
      value: 300
    }]);
    const [isSaving, setIsSaving] = useState(false);
    const savedRowsRef = useRef<SimpleRow[] | null>(null);
    const columnConfig = useMemo((): ColumnConfig<SimpleRow>[] => [{
      key: 'name',
      name: 'Название',
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'value',
      name: 'Значение',
      contentFormat: 'number',
      editingCell: {
        component: 'inputNumber'
      }
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '400px'
      },
      editing: {
        emptyCellPlaceholder: true,
        onRowsChange: setRows,
        rowKeyGetter: r => r.id,
        buttons: {
          save: {
            disabled: isSaving,
            isLoading: isSaving
          },
          cancel: {
            disabled: isSaving
          }
        },
        onEnableEditing(enableEditorMode) {
          savedRowsRef.current = [...rows];
          enableEditorMode();
        },
        onSave(disableEditorMode) {
          setIsSaving(true);
          setTimeout(() => {
            setIsSaving(false);
            savedRowsRef.current = null;
            disableEditorMode();
          }, 2000);
        },
        onCancel(disableEditorMode) {
          if (savedRowsRef.current) {
            setRows(savedRowsRef.current);
          }
          disableEditorMode();
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: \`
import { Button, Switch } from '@daisforge/ui';
import { TableCanvas, type ColumnConfig, type TableCanvasEditedCells } from '@daisforge/ui/components/TableCanvas';
import { useCallback, useMemo, useRef, useState } from 'react';
\${simpleRowPreCode}
\`,
    previewSource: 'shown',
    type: 'code'
  }),
  name: 'Подсветка — внешнее состояние',
  render: () => {
    const [rows, setRows] = useState<SimpleRow[]>([{
      id: '1',
      name: 'Альфа',
      value: 100
    }, {
      id: '2',
      name: 'Бета',
      value: 200
    }, {
      id: '3',
      name: 'Гамма',
      value: 300
    }]);
    const [editedCells, setEditedCells] = useState<TableCanvasEditedCells<string>>(() => new Map());
    const [editModeEnabled, setEditModeEnabled] = useState(false);
    const savedRowsRef = useRef<SimpleRow[] | null>(null);
    const [highlightNewEdits, setHighlightNewEdits] = useState(true);
    const onEditedCellsChange = useCallback<typeof setEditedCells>(update => {
      if (highlightNewEdits) setEditedCells(update);
    }, [highlightNewEdits]);
    const columnConfig = useMemo((): ColumnConfig<SimpleRow>[] => [{
      key: 'name',
      name: 'Название',
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'value',
      name: 'Значение',
      editingCell: {
        component: 'inputNumber'
      }
    }], []);
    return <>
        <div style={{
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 12
      }}>
          <Switch size="s" label="Подсвечивать новые правки" disabled={!editModeEnabled} checked={highlightNewEdits} onChange={event => setHighlightNewEdits(event.target.checked)} />
          <Button size="xs" view="secondary" disabled={!editModeEnabled} onClick={() => setEditedCells(new Map([['1', new Set(['name'])]]))}>
            Подсветить только название первой строки
          </Button>
          <Button size="xs" view="secondary" disabled={!editModeEnabled} onClick={() => setEditedCells(new Map())}>
            Сбросить подсветку
          </Button>
        </div>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '250px'
        },
        editing: {
          emptyCellPlaceholder: true,
          enabled: [editModeEnabled, setEditModeEnabled],
          rowKeyGetter: row => row.id,
          onRowsChange: setRows,
          editedCellsState: [editedCells, onEditedCellsChange],
          onEnableEditing(enableEditorMode) {
            savedRowsRef.current = rows;
            enableEditorMode();
          },
          onSave(disableEditorMode) {
            savedRowsRef.current = null;
            setEditedCells(new Map());
            disableEditorMode();
          },
          onCancel(disableEditorMode) {
            if (savedRowsRef.current) setRows(savedRowsRef.current);
            savedRowsRef.current = null;
            setEditedCells(new Map());
            disableEditorMode();
          }
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: \`
import { Button, ModalDF } from '@daisforge/ui';
\${treeEditingPreCode}\${treeEditingDataPreCode}\`,
    previewSource: 'shown',
    type: 'code'
  }),
  render: () => {
    const [rows, setRows] = useState(() => createRowsTree());
    const columns = useMemo((): readonly ColumnConfig<TreeRow>[] => [{
      key: 'block',
      name: 'Блок',
      editingCell: {
        editable: r => r.block === BLOCKS[1],
        error: {
          value: r => r.block === BLOCKS[0]
        },
        component: 'select',
        options: {
          type: 'constant',
          options: BLOCKS.map(i => ({
            text: i,
            value: i
          }))
        }
      },
      subRow: {
        keyOfColumnInSubRow: lvl => {
          switch (lvl) {
            case 0:
              return 'block';
            case 1:
              return 'tribe';
            case 2:
              return 'product';
            default:
              return 'block';
          }
        },
        editingCell: {
          component: 'inputString',
          inputProps: {
            placeholder: 'Введите значение'
          }
        },
        isColumnWithArrow: true,
        hideHeaderExpandAllArrow: false
      }
    }, {
      key: 'blockActivity',
      name: 'Активность блока',
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'tribe',
      name: 'Трайб',
      editingCell: {
        component: 'select',
        options: {
          type: 'stateInRowContext',
          optionsKeyInRowContext: 'tribeOptions'
        },
        selectProps: {
          listMaxHeight: '210px'
        }
      }
    }, {
      key: 'product',
      name: 'Продукт',
      editingCell: {
        component: 'select',
        options: {
          type: 'stateInRowContext',
          optionsKeyInRowContext: 'productOptions'
        }
      }
    }, {
      key: 'q1',
      name: 'Q1',
      editingCell: {
        component: 'inputNumber',
        inputProps: {
          placeholder: 'Введите значение'
        }
      },
      contentFormat: {
        type: 'number',
        decimalSeparator: ',',
        thousandSeparator: ' ',
        alignContent: 'right',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      },
      subRow: {
        keyOfColumnInSubRow: 'q1',
        editingCell: {
          component: 'inputNumber'
        }
      }
    }, {
      key: 'q2',
      name: 'Q2',
      contentFormat: 'number',
      editingCell: {
        component: ({
          row,
          onRowChange,
          column,
          cellHeight,
          cellWidth,
          initialValue
        }) => {
          const initialValueAsNumber = initialValue && !Number.isNaN(+initialValue) ? +initialValue : null;
          const [v, setV] = useState<string | number>(initialValueAsNumber ?? row?.[column.key as keyof typeof row] as unknown as number);
          const handleChange = (_event?: React.ChangeEvent<HTMLInputElement>, values?: {
            floatValue: number | undefined;
            formattedValue: string;
            value: string;
          }) => {
            if (values) {
              const resultValue = values.floatValue ?? values.formattedValue;
              setV(resultValue);
              onRowChange({
                ...row,
                [column.key]: resultValue
              });
            }
          };
          return <CellEditorNumberFormat cellHeight={cellHeight} cellWidth={cellWidth} autoFocusType={initialValueAsNumber === null ? 'autoFocusAndSelect' : 'autoFocus'} value={v} onChange={handleChange} />;
        }
      },
      subRow: {
        keyOfColumnInSubRow: 'q2',
        editingCell: {
          component: 'inputNumber'
        }
      }
    }, {
      key: 'q3',
      name: 'Q3',
      contentFormat: 'number',
      editingCell: {
        component: 'inputNumber'
      },
      subRow: {
        keyOfColumnInSubRow: 'q3',
        editingCell: {
          component: 'inputNumber',
          error: {
            value(_row, _treeLvl) {
              return true;
            }
          }
        }
      }
    }, {
      key: 'q4',
      name: 'Q4',
      contentFormat: 'number',
      editingCell: {
        component: 'inputNumber'
      },
      subRow: {
        keyOfColumnInSubRow: 'q4',
        editingCell: {
          component: 'inputNumber'
        }
      }
    }], []);
    const rowContextValue = useMemo(() => ({
      tribeOptions: TRIBES.map(i => ({
        text: i,
        value: i
      })),
      productOptions: PRODUCTS.map(i => ({
        text: i,
        value: i
      }))
    }), []);
    const savedRowsRef = useRef<null | typeof rows>(null);
    const [opened, setOpened] = useState(false);
    return <>
        <Button type="button" onClick={() => setOpened(prev => !prev)}>
          Toggle Modal
        </Button>
        <ModalDF opened={opened} onClose={() => setOpened(false)}>
          <ModalDF.Main>
            <ModalDF.Header title="Режим редактирования внутри модальных окон" badge={{
            text: \`tableConfig.editorOverlayPortal: 'inside'\`
          }} />
            <ModalDF.Content>
              <TableCanvas tableConfig={{
              // КЛЮЧЕВОЕ СВОЙСТВО ДЛЯ КОРРЕКТНОЙ РАБОТЫ РЕЖИМА РЕДАКТИРОВАНИЯ ВНУТРИ МОДАЛЬНЫХ ОКОН
              editorOverlayPortal: 'inside',
              //
              containerStyle: {
                height: '60vh',
                width: '80vw'
              },
              rowSize: {
                showInControl: true,
                default: 'big'
              },
              editing: {
                emptyCellPlaceholder: true,
                defaultEnabled: true,
                onEnableEditing(enableEditorMode) {
                  savedRowsRef.current = JSON.parse(JSON.stringify(rows));
                  enableEditorMode();
                },
                onCancel(disableEditorMode) {
                  if (savedRowsRef.current) {
                    setRows(savedRowsRef.current);
                  }
                  disableEditorMode();
                },
                onSave(disableEditorMode) {
                  savedRowsRef.current = null;
                  disableEditorMode();
                },
                onRowsChange: setRows,
                rowKeyGetter: r => \`\${r.id}\`,
                rowEditable: r => r.block !== BLOCKS[1]
              },
              subRows: {
                getSubRows: row => row?.subRows,
                rowKeyGetter: row => row.id
              },
              resizableColumn: true
            }} columnConfig={columns} rows={rows} rowContextValue={rowContextValue} />
            </ModalDF.Content>
          </ModalDF.Main>
        </ModalDF>
      </>;
  }
}`,...V.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: rowErrorsPreCode,
    previewSource: 'shown',
    type: 'code'
  }),
  name: 'Row Errors (индикатор и ошибка всей строки)',
  render: () => {
    const [rows, setRows] = useState<InvoiceRow[]>(INVOICE_ROWS);
    const [indicatorColumn, setIndicatorColumn] = useState(true);
    const [selectedRows, setSelectedRows] = useState<ReadonlySet<string>>(() => new Set());
    const columnConfig = useMemo((): ColumnConfig<InvoiceRow>[] => [{
      key: 'name',
      name: 'Назначение',
      editingCell: {
        component: 'inputString',
        error: {
          value: row => row.name.trim() === '',
          tooltip: () => 'Назначение платежа не заполнено'
        }
      }
    }, {
      key: 'amount',
      name: 'Сумма',
      contentFormat: 'number',
      editingCell: {
        component: 'inputNumber',
        error: {
          value: row => row.amount > row.limit,
          tooltip: row => ({
            text: \`Сумма превышает лимит \${row.limit}\`,
            placement: 'right',
            maxWidth: 240
          })
        }
      }
    }, {
      key: 'limit',
      name: 'Лимит',
      contentFormat: 'number',
      editingCell: {
        component: 'inputNumber'
      }
    }, {
      key: 'status',
      name: 'Статус',
      editingCell: {
        component: 'select',
        options: {
          type: 'constant',
          options: [{
            text: 'Новая',
            value: 'new'
          }, {
            text: 'Согласована',
            value: 'approved'
          }, {
            text: 'Отклонена',
            value: 'rejected'
          }]
        }
      }
    }], []);
    return <>
        <Button size="s" view="secondary" style={{
        marginBottom: 12
      }} onClick={() => setIndicatorColumn(v => !v)}>
          {indicatorColumn ? 'Скрыть столбец-индикатор' : 'Показать столбец-индикатор'}
        </Button>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '400px'
        },
        rowMarkers: {},
        rowSize: {
          showInControl: true,
          default: 'big'
        },
        selecting: {
          state: [selectedRows, setSelectedRows],
          rowKeyGetter: r => r.id
        },
        editing: {
          emptyCellPlaceholder: true,
          defaultEnabled: true,
          onRowsChange: setRows,
          rowKeyGetter: r => r.id,
          rowErrors: {
            indicatorColumn,
            isErrorRow: row => row.status === 'rejected',
            tooltip: ({
              isErrorRow,
              errorCellsCount
            }) => isErrorRow ? 'Строка отклонена' : \`Ошибок в строке: \${errorCellsCount}\`
          }
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...W.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: selectInfiniteScrollPreCode,
    previewSource: 'shown',
    type: 'code'
  }),
  name: 'Select с подгрузкой по скроллу (кастомный редактор)',
  render: () => {
    const [rows, setRows] = useState<ContractRow[]>(CONTRACT_ROWS);
    const columnConfig = useMemo((): ColumnConfig<ContractRow>[] => [{
      key: 'contract',
      name: 'Договор'
    }, {
      key: 'counterpartyName',
      name: 'Контрагент',
      width: 280,
      editingCell: {
        component: (info, _lvl, disableLeftOffset) => <CounterpartyCellEditor info={info} disableLeftOffset={disableLeftOffset} />,
        // Шеврон селекта в ячейке, как у component: 'select'.
        showSelectIcon: true
      }
    }, {
      key: 'amount',
      name: 'Сумма',
      contentFormat: 'number',
      editingCell: {
        component: 'inputNumber'
      }
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '400px'
      },
      rowSize: {
        showInControl: true,
        default: 'big'
      },
      editing: {
        emptyCellPlaceholder: true,
        defaultEnabled: true,
        onRowsChange: setRows,
        rowKeyGetter: r => r.id
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,D as t};