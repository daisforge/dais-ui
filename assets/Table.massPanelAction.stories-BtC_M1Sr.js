import{r as e,j as s}from"./react-DYHuXpTF.js";import{c as a}from"./tableData-DKA5H0bF.js";import q from"./DocStoryTemplate-DIXML4e2.js";import{s as c}from"./storySourceDoc-DI6d-aYW.js";import{w as b,u as k,e as B}from"./index-BmaccWcy.js";import{c as i}from"./Table-DMQbMC3A.js";const $={title:"Локальные компоненты/Table/ControlBlock/MassPanelAction",tags:["!autodocs"],parameters:{docs:{page:q}}},l=`
import { ColumnConfig, Table } from '@daisforge/ui';
import React, { useMemo, useState } from 'react';

`,y={name:"Базовая панель массовых действий",...c({preCode:l,previewSource:"shown"}),render:()=>{const[t]=e.useState(a),o=e.useState(()=>new Set),n=e.useMemo(()=>[{key:"id",name:"ID"},{key:"task",name:"Title"},{key:"priority",name:"Priority"},{key:"issueType",name:"Issue Type"},{key:"developer",name:"Developer"}],[]);return s.jsx(i,{tableConfig:{containerStyle:{height:700},selecting:{state:o,rowKeyGetter:u=>u.id},controlBlock:{massActionPanel:{buttons:[{type:"button",text:"Экспорт",view:"secondary",onClick:()=>{alert("Экспорт выбранных строк")}},{type:"button",text:"Архивировать",view:"secondary",onClick:()=>{alert("Архивирование выбранных строк")}},{type:"button",text:"Дублировать",view:"secondary",onClick:()=>{alert("Дублирование выбранных строк")}},{type:"button",text:"Accent",view:"accent",onClick:()=>{alert("Accent click")}}]}}},columnConfig:n,rows:t})}},d={name:"Панель с accent кнопками",...c({preCode:l,previewSource:"shown"}),render:()=>{const[t]=e.useState(a),o=e.useState(()=>new Set),n=e.useMemo(()=>[{key:"id",name:"ID"},{key:"task",name:"Title"},{key:"priority",name:"Priority"},{key:"issueType",name:"Issue Type"}],[]);return s.jsx(i,{tableConfig:{containerStyle:{height:700},selecting:{state:o,rowKeyGetter:u=>u.id},controlBlock:{massActionPanel:{buttons:[{type:"button",text:"Обычная кнопка 1",view:"secondary",onClick:()=>alert("Кнопка 1")},{type:"button",text:"Обычная кнопка 2",view:"secondary",onClick:()=>alert("Кнопка 2")},{type:"button",text:"Еще одна кнопка",view:"secondary",onClick:()=>alert("Accent Button")},{type:"button",text:"Обычная кнопка 3",view:"secondary",onClick:()=>alert("Кнопка 3")},{type:"button",text:"Accent кнопка (всегда видима)",view:"accent",onClick:()=>alert("Accent кнопка")}]}}},columnConfig:n,rows:t})}},w={name:"Панель с кнопками типа Button",...c({preCode:l,previewSource:"shown"}),render:()=>{const[t]=e.useState(a),o=e.useState(()=>new Set),n=e.useMemo(()=>[{key:"id",name:"ID"},{key:"task",name:"Title"},{key:"priority",name:"Priority"}],[]);return s.jsx(i,{tableConfig:{containerStyle:{height:700},selecting:{state:o,rowKeyGetter:u=>u.id},controlBlock:{massActionPanel:{buttons:[{type:"button",text:"Отменить",view:"secondary",onClick:()=>alert("Отменить")},{type:"button",text:"Действие",view:"secondary",onClick:()=>alert("Действие")},{type:"button",text:"Сохранить",view:"accent",onClick:()=>alert("Сохранить")}]}}},columnConfig:n,rows:t})}},m={name:"Панель с disabled кнопками",...c({preCode:l,previewSource:"shown"}),render:()=>{const[t]=e.useState(a),o=e.useState(()=>new Set),[n]=o,u=e.useMemo(()=>[{key:"id",name:"ID"},{key:"task",name:"Title"},{key:"priority",name:"Priority"}],[]);return s.jsx(i,{tableConfig:{containerStyle:{height:700},selecting:{state:o,rowKeyGetter:C=>C.id},controlBlock:{massActionPanel:{buttons:[{type:"button",text:"Экспорт",view:"secondary",disabled:n.size===0,disabledTooltipProps:{text:"Выберите хотя бы одну строку для экспорта"},onClick:()=>alert("Экспорт")},{type:"button",text:"Архивировать",view:"secondary",disabled:n.size<2,disabledTooltipProps:{text:"Выберите минимум 2 строки для архивирования"},onClick:()=>alert("Архивировать")},{type:"button",text:"Accent",view:"accent",disabled:n.size===0,disabledTooltipProps:{text:"Выберите строки для удаления"},onClick:()=>alert("Accent")}]}}},columnConfig:u,rows:t})}},r={name:"Уменьшенная панель (size XS)",...c({preCode:l,previewSource:"shown"}),render:()=>{const[t]=e.useState(a),o=e.useState(()=>new Set(t.slice(0,3).map(u=>u.id))),n=e.useMemo(()=>[{key:"id",name:"ID"},{key:"task",name:"Title"},{key:"priority",name:"Priority"},{key:"issueType",name:"Issue Type"},{key:"developer",name:"Developer"}],[]);return s.jsx(i,{tableConfig:{containerStyle:{height:700},selecting:{state:o,rowKeyGetter:u=>u.id},controlBlock:{massActionPanel:{size:"xs",buttons:[{type:"button",text:"Экспорт",view:"secondary",onClick:()=>alert("Экспорт")},{type:"button",text:"Архивировать",view:"secondary",onClick:()=>alert("Архивировать")},{type:"button",text:"Дублировать",view:"secondary",onClick:()=>alert("Дублировать")},{type:"button",text:"Accent",view:"accent",onClick:()=>alert("Accent")}]}}},columnConfig:n,rows:t})}},D=c({preCode:l,previewSource:"shown"}),p={...D,name:"Кнопка с выпадающим меню",parameters:{..."parameters"in D?D.parameters:{},screenshot:{capture:"page",keepState:!0}},play:async({canvasElement:t})=>{const o=b(t),n=(await o.findAllByRole("checkbox"))[1];if(!n)throw new Error("Нет чекбокса первой строки");await k.click(n);const u=(await o.findAllByRole("combobox")).find(S=>S.textContent==="Экспорт"&&S.getBoundingClientRect().left>=0);if(!u)throw new Error("Нет видимой кнопки «Экспорт»");await k.click(u);const C=t.querySelector(".rdg-container-all");if(!C)throw new Error("Нет контейнера таблицы");const E=await b(C).findByRole("option",{name:"В Excel"});await B(E).toBeVisible();const A=u.closest("div[id]");await B(A==null?void 0:A.contains(E)).toBe(!1)},render:()=>{const[t]=e.useState(a),o=e.useState(()=>new Set),n=e.useMemo(()=>[{key:"id",name:"ID"},{key:"task",name:"Title"},{key:"priority",name:"Priority"}],[]);return s.jsx(i,{tableConfig:{containerStyle:{height:700},selecting:{state:o,rowKeyGetter:u=>u.id},controlBlock:{massActionPanel:{buttons:[{type:"button",text:"Экспорт",view:"secondary",dropdown:{items:[{value:"excel",label:"В Excel"},{value:"csv",label:"В CSV"}],onItemSelect:u=>alert(`Экспорт: ${u.label}`)}},{type:"button",text:"Архивировать",view:"secondary",onClick:()=>alert("Архивирование выбранных строк")}]}}},columnConfig:n,rows:t})}};var g,x,F;y.parameters={...y.parameters,docs:{...(g=y.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Базовая панель массовых действий',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'developer',
      name: 'Developer'
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: row => row.id
      },
      controlBlock: {
        massActionPanel: {
          buttons: [{
            type: 'button',
            text: 'Экспорт',
            view: 'secondary',
            onClick: () => {
              alert('Экспорт выбранных строк');
            }
          }, {
            type: 'button',
            text: 'Архивировать',
            view: 'secondary',
            onClick: () => {
              alert('Архивирование выбранных строк');
            }
          }, {
            type: 'button',
            text: 'Дублировать',
            view: 'secondary',
            onClick: () => {
              alert('Дублирование выбранных строк');
            }
          }, {
            type: 'button',
            text: 'Accent',
            view: 'accent',
            onClick: () => {
              alert('Accent click');
            }
          }]
        }
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...(F=(x=y.parameters)==null?void 0:x.docs)==null?void 0:F.source}}};var v,f,h;d.parameters={...d.parameters,docs:{...(v=d.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Панель с accent кнопками',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: row => row.id
      },
      controlBlock: {
        massActionPanel: {
          buttons: [{
            type: 'button',
            text: 'Обычная кнопка 1',
            view: 'secondary',
            onClick: () => alert('Кнопка 1')
          }, {
            type: 'button',
            text: 'Обычная кнопка 2',
            view: 'secondary',
            onClick: () => alert('Кнопка 2')
          }, {
            type: 'button',
            text: 'Еще одна кнопка',
            view: 'secondary',
            onClick: () => alert('Accent Button')
          }, {
            type: 'button',
            text: 'Обычная кнопка 3',
            view: 'secondary',
            onClick: () => alert('Кнопка 3')
          }, {
            type: 'button',
            text: 'Accent кнопка (всегда видима)',
            view: 'accent',
            onClick: () => alert('Accent кнопка')
          }]
        }
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...(h=(f=d.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var R,T,P;w.parameters={...w.parameters,docs:{...(R=w.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Панель с кнопками типа Button',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: row => row.id
      },
      controlBlock: {
        massActionPanel: {
          buttons: [{
            type: 'button',
            text: 'Отменить',
            view: 'secondary',
            onClick: () => alert('Отменить')
          }, {
            type: 'button',
            text: 'Действие',
            view: 'secondary',
            onClick: () => alert('Действие')
          }, {
            type: 'button',
            text: 'Сохранить',
            view: 'accent',
            onClick: () => alert('Сохранить')
          }]
        }
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...(P=(T=w.parameters)==null?void 0:T.docs)==null?void 0:P.source}}};var M,I,z;m.parameters={...m.parameters,docs:{...(M=m.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Панель с disabled кнопками',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const [selectedCount] = selectingRowStateAndSetter;
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: row => row.id
      },
      controlBlock: {
        massActionPanel: {
          buttons: [{
            type: 'button',
            text: 'Экспорт',
            view: 'secondary',
            disabled: selectedCount.size === 0,
            disabledTooltipProps: {
              text: 'Выберите хотя бы одну строку для экспорта'
            },
            onClick: () => alert('Экспорт')
          }, {
            type: 'button',
            text: 'Архивировать',
            view: 'secondary',
            disabled: selectedCount.size < 2,
            disabledTooltipProps: {
              text: 'Выберите минимум 2 строки для архивирования'
            },
            onClick: () => alert('Архивировать')
          }, {
            type: 'button',
            text: 'Accent',
            view: 'accent',
            disabled: selectedCount.size === 0,
            disabledTooltipProps: {
              text: 'Выберите строки для удаления'
            },
            onClick: () => alert('Accent')
          }]
        }
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...(z=(I=m.parameters)==null?void 0:I.docs)==null?void 0:z.source}}};var G,K,j,W,X;r.parameters={...r.parameters,docs:{...(G=r.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Уменьшенная панель (size XS)',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    // Предвыбираем несколько строк, чтобы панель сразу была видна (со счётчиком и «Сбросить всё»).
    const selectingRowStateAndSetter = useState<ReadonlySet<string | number>>(() => new Set(rows.slice(0, 3).map(r => r.id)));
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'developer',
      name: 'Developer'
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: row => row.id
      },
      controlBlock: {
        massActionPanel: {
          // Размер панели задаётся извне, независимо от вьюпорта.
          size: 'xs',
          buttons: [{
            type: 'button',
            text: 'Экспорт',
            view: 'secondary',
            onClick: () => alert('Экспорт')
          }, {
            type: 'button',
            text: 'Архивировать',
            view: 'secondary',
            onClick: () => alert('Архивировать')
          }, {
            type: 'button',
            text: 'Дублировать',
            view: 'secondary',
            onClick: () => alert('Дублировать')
          }, {
            type: 'button',
            text: 'Accent',
            view: 'accent',
            onClick: () => alert('Accent')
          }]
        }
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...(j=(K=r.parameters)==null?void 0:K.docs)==null?void 0:j.source},description:{story:"Уменьшенная панель массовых действий — размер `size: 'xs'`.\n\nРазмер задаётся ИЗВНЕ через `controlBlock.massActionPanel.size` и НЕ зависит от ширины вьюпорта\n(медиазапрос 1280 внутри таблицы не используется). В XS уменьшаются кнопки (`xxs`), «Сбросить всё» (`xxs`),\nиконки дропдауна скрытых действий и сворачивания (`xs`) и внутренние отступы панели.",...(X=(W=r.parameters)==null?void 0:W.docs)==null?void 0:X.description}}};var _,V,O;p.parameters={...p.parameters,docs:{...(_=p.parameters)==null?void 0:_.docs,source:{originalSource:`{
  ...withDropdownDocs,
  name: 'Кнопка с выпадающим меню',
  parameters: {
    ...('parameters' in withDropdownDocs ? withDropdownDocs.parameters : {}),
    // Меню открывается вниз за пределы таблицы, а по умолчанию снимается
    // только #storybook-root высотой с таблицу
    screenshot: {
      capture: 'page',
      keepState: true
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // Первый чекбокс — выбор всех строк в заголовке, второй — первая строка
    const firstRowCheckbox = (await canvas.findAllByRole('checkbox'))[1];
    if (!firstRowCheckbox) throw new Error('Нет чекбокса первой строки');
    await userEvent.click(firstRowCheckbox);

    // Dropdown ставит триггеру role="combobox" без имени, поэтому ищем по
    // тексту. Панель держит копии кнопок в скрытом измерительном контейнере
    // за левым краем экрана (left: -9999px) — берём видимую
    const exportTrigger = (await canvas.findAllByRole('combobox')).find(trigger => trigger.textContent === 'Экспорт' && trigger.getBoundingClientRect().left >= 0);
    if (!exportTrigger) throw new Error('Нет видимой кнопки «Экспорт»');
    await userEvent.click(exportTrigger);
    const tableContainer = canvasElement.querySelector<HTMLElement>('.rdg-container-all');
    if (!tableContainer) throw new Error('Нет контейнера таблицы');
    const option = await within(tableContainer).findByRole('option', {
      name: 'В Excel'
    });
    await expect(option).toBeVisible();
    // TableDropdown выносит меню порталом в контейнер таблицы. Обычный
    // Dropdown держит его внутри своего корня (ближайший к кнопке элемент
    // с id), а кнопка тоже лежит в контейнере — поэтому проверка выше
    // одна их не различает
    const dropdownRoot = exportTrigger.closest('div[id]');
    await expect(dropdownRoot?.contains(option)).toBe(false);
  },
  render: () => {
    const [rows] = useState(createRows);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: row => row.id
      },
      controlBlock: {
        massActionPanel: {
          buttons: [{
            type: 'button',
            text: 'Экспорт',
            view: 'secondary',
            dropdown: {
              items: [{
                value: 'excel',
                label: 'В Excel'
              }, {
                value: 'csv',
                label: 'В CSV'
              }],
              onItemSelect: item => alert(\`Экспорт: \${item.label}\`)
            }
          }, {
            type: 'button',
            text: 'Архивировать',
            view: 'secondary',
            onClick: () => alert('Архивирование выбранных строк')
          }]
        }
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...(O=(V=p.parameters)==null?void 0:V.docs)==null?void 0:O.source}}};const H=["MassPanelActionBasic","MassPanelActionWithAccent","MassPanelActionWithButton","MassPanelActionWithDisabled","MassPanelActionSizeXS","MassPanelActionWithDropdown"],Z=Object.freeze(Object.defineProperty({__proto__:null,MassPanelActionBasic:y,MassPanelActionSizeXS:r,MassPanelActionWithAccent:d,MassPanelActionWithButton:w,MassPanelActionWithDisabled:m,MassPanelActionWithDropdown:p,__namedExportsOrder:H,default:$},Symbol.toStringTag,{value:"Module"}));export{Z as T};
