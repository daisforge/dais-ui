import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,i as o,r as s,s as c,t as l}from"./tableData-DMob1pHF.js";import{n as u,t as d}from"./ModalDF-D4ATCLl4.js";import{C as f,Z as p,n as m,nt as h,ot as g,q as _,t as v,w as y}from"./Table-CMjuxhqD.js";import{i as b,r as x}from"./TextField-CGB1v0cv.js";import{n as S,t as C}from"./storySourceDoc-CZAtbknf.js";import{n as w,t as T}from"./DocStoryTemplate-BI8KhQtl.js";var E=n({Editing:()=>N,EditingInModal:()=>F,__namedExportsOrder:()=>I,default:()=>j}),D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{a(),w(),C(),u(),y(),p(),m(),h(),b(),D=t(r(),1),O=i(),{expect:k,within:A}=__STORYBOOK_MODULE_TEST__,j={title:`Локальные компоненты/Table/Editing`,tags:[`!autodocs`],parameters:{docs:{page:T}}},M=`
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
`,N={...S({preCode:M,previewSource:`shown`}),render:()=>{let[e,t]=(0,D.useState)(()=>c()),n=(0,D.useMemo)(()=>[{key:`block`,name:`Блок`,editingCell:{editable:e=>e.block===l[1],error:{value:e=>e.block===l[0]},component:`select`,options:{type:`constant`,options:l.map(e=>({text:e,value:e}))}},subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return`block`;case 1:return`tribe`;case 2:return`product`;default:return`block`}},editingCell:{component:`inputString`,inputProps:{placeholder:`Введите значение`}},isColumnWithArrow:!0,hideHeaderExpandAllArrow:!1},resizable:!0},{key:`blockActivity`,name:`Активность блока`,editingCell:{component:`inputString`}},{key:`tribe`,name:`Трайб`,editingCell:{component:`select`,options:{type:`stateInRowContext`,optionsKeyInRowContext:`tribeOptions`},selectProps:{listMaxHeight:`210px`}}},{key:`product`,name:`Продукт`,editingCell:{component:`select`,options:{type:`stateInRowContext`,optionsKeyInRowContext:`productOptions`}}},{key:`q1`,name:`Q1`,editingCell:{component:`inputNumber`,inputProps:{placeholder:`Введите значение`}},contentFormat:{type:`number`,decimalSeparator:`,`,thousandSeparator:` `,alignContent:`right`,minimumFractionDigits:2,maximumFractionDigits:2},subRow:{keyOfColumnInSubRow:`q1`,editingCell:{component:`inputNumber`}}},{key:`q2`,name:`Q2`,editingCell:{component:({row:e,onRowChange:t,onClose:n})=>{let{rowSize:r}=g();return(0,O.jsx)(x,{ref:f,value:e.q2,type:`number`,size:_[r].input,onChange:n=>{t({...e,q2:+n.target.value})},onBlur:()=>n(!0,!1)})}},subRow:{keyOfColumnInSubRow:`q2`,editingCell:{component:`inputNumber`}}},{key:`q3`,name:`Q3`,editingCell:{component:`inputNumber`},subRow:{keyOfColumnInSubRow:`q3`,editingCell:{component:`inputNumber`,error:{value(e,t){return!0}}}}},{key:`q4`,name:`Q4`,editingCell:{component:`inputNumber`},subRow:{keyOfColumnInSubRow:`q4`,editingCell:{component:`inputNumber`}}}],[]),r=(0,D.useMemo)(()=>({tribeOptions:o.map(e=>({text:e,value:e})),productOptions:s.map(e=>({text:e,value:e}))}),[]);return(0,O.jsx)(v,{tableConfig:{containerStyle:{height:`700px`},fullScreenEnabled:!0,rowSize:{showInControl:!0,default:`big`},editing:{onRowsChange:t,rowKeyGetter:e=>`${e.id}`,rowEditable:e=>e.block!==l[1]},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},resizableColumn:!0},columnConfig:n,rows:e,rowContextValue:r})}},P=S({preCode:M,previewSource:`shown`}),F={...P,parameters:{...`parameters`in P?P.parameters:{},screenshot:{capture:`page`,keepState:!0}},play:async({canvasElement:e})=>{await k(await A(e.ownerDocument.body).findByTestId(`editing-modal-content`)).toBeVisible()},render:()=>{let[e,t]=(0,D.useState)(()=>c()),n=(0,D.useMemo)(()=>[{key:`block`,name:`Блок`,editingCell:{editable:e=>e.block===l[1],error:{value:e=>e.block===l[0]},component:`select`,options:{type:`constant`,options:l.map(e=>({text:e,value:e}))}},subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return`block`;case 1:return`tribe`;case 2:return`product`;default:return`block`}},editingCell:{component:`inputString`,inputProps:{placeholder:`Введите значение`}},isColumnWithArrow:!0,hideHeaderExpandAllArrow:!1},resizable:!0},{key:`blockActivity`,name:`Активность блока`,editingCell:{component:`inputString`}},{key:`tribe`,name:`Трайб`,editingCell:{component:`select`,options:{type:`stateInRowContext`,optionsKeyInRowContext:`tribeOptions`},selectProps:{listMaxHeight:`210px`}}},{key:`product`,name:`Продукт`,editingCell:{component:`select`,options:{type:`stateInRowContext`,optionsKeyInRowContext:`productOptions`}}},{key:`q1`,name:`Q1`,editingCell:{component:`inputNumber`,inputProps:{placeholder:`Введите значение`}},contentFormat:{type:`number`,decimalSeparator:`,`,thousandSeparator:` `,alignContent:`right`,minimumFractionDigits:2,maximumFractionDigits:2},subRow:{keyOfColumnInSubRow:`q1`,editingCell:{component:`inputNumber`}}},{key:`q2`,name:`Q2`,editingCell:{component:({row:e,onRowChange:t,onClose:n})=>{let{rowSize:r}=g();return(0,O.jsx)(x,{ref:f,value:e.q2,type:`number`,size:_[r].input,onChange:n=>{t({...e,q2:+n.target.value})},onBlur:()=>n(!0,!1)})}},subRow:{keyOfColumnInSubRow:`q2`,editingCell:{component:`inputNumber`}}},{key:`q3`,name:`Q3`,editingCell:{component:`inputNumber`},subRow:{keyOfColumnInSubRow:`q3`,editingCell:{component:`inputNumber`,error:{value(e,t){return!0}}}}},{key:`q4`,name:`Q4`,editingCell:{component:`inputNumber`},subRow:{keyOfColumnInSubRow:`q4`,editingCell:{component:`inputNumber`}}}],[]),r=(0,D.useMemo)(()=>({tribeOptions:o.map(e=>({text:e,value:e})),productOptions:s.map(e=>({text:e,value:e}))}),[]),[i,a]=(0,D.useState)(!0);return(0,O.jsx)(d,{opened:i,onClose:()=>a(!1),children:(0,O.jsxs)(d.Main,{children:[(0,O.jsx)(d.Header,{}),(0,O.jsx)(d.Content,{"data-testid":`editing-modal-content`,children:(0,O.jsx)(v,{tableConfig:{containerStyle:{height:`700px`,width:`700px`},fullScreenEnabled:!0,rowSize:{showInControl:!0,default:`big`},editing:{onRowsChange:t,rowKeyGetter:e=>`${e.id}`,rowEditable:e=>e.block!==l[1]},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},resizableColumn:!0},columnConfig:n,rows:e,rowContextValue:r})})]})})}},I=[`Editing`,`EditingInModal`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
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
      },
      resizable: true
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
      editingCell: {
        component: ({
          row,
          onRowChange,
          onClose
        }) => {
          const {
            rowSize
          } = useRowContext();
          return <TextField ref={autoFocusAndSelect} value={row.q2} type="number" size={SIZES[rowSize].input} onChange={e => {
            onRowChange({
              ...row,
              q2: +e.target.value
            });
          }} onBlur={() => onClose(true, false)} />;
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
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      fullScreenEnabled: true,
      rowSize: {
        showInControl: true,
        default: 'big'
      },
      editing: {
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
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...editingInModalDocs,
  parameters: {
    ...('parameters' in editingInModalDocs ? editingInModalDocs.parameters : {}),
    screenshot: {
      capture: 'page',
      keepState: true
    }
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement.ownerDocument.body).findByTestId('editing-modal-content')).toBeVisible();
  },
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
      },
      resizable: true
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
      editingCell: {
        component: ({
          row,
          onRowChange,
          onClose
        }) => {
          const {
            rowSize
          } = useRowContext();
          return <TextField ref={autoFocusAndSelect} value={row.q2} type="number" size={SIZES[rowSize].input} onChange={e => {
            onRowChange({
              ...row,
              q2: +e.target.value
            });
          }} onBlur={() => onClose(true, false)} />;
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
    const [modalOpened, setModalOpened] = useState(true);
    return <ModalDF opened={modalOpened} onClose={() => setModalOpened(false)}>
        <ModalDF.Main>
          <ModalDF.Header />
          <ModalDF.Content data-testid="editing-modal-content">
            <Table tableConfig={{
            containerStyle: {
              height: '700px',
              width: '700px'
            },
            fullScreenEnabled: true,
            rowSize: {
              showInControl: true,
              default: 'big'
            },
            editing: {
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
      </ModalDF>;
  }
}`,...F.parameters?.docs?.source}}}})))()}export{L as n,E as t};