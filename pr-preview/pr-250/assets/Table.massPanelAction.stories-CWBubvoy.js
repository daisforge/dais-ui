import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./Table-qnp9Oml6.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-BtMPQhPX.js";var p=n({MassPanelActionBasic:()=>x,MassPanelActionSizeXS:()=>T,MassPanelActionWithAccent:()=>S,MassPanelActionWithButton:()=>C,MassPanelActionWithDisabled:()=>w,MassPanelActionWithDropdown:()=>D,__namedExportsOrder:()=>O,default:()=>y}),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{a(),d(),u(),s(),m=t(r(),1),h=i(),{expect:g,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Локальные компоненты/Table/ControlBlock/MassPanelAction`,tags:[`!autodocs`],parameters:{docs:{page:f}}},b=`
import { ColumnConfig, Table } from '@daisforge/ui';
import React, { useMemo, useState } from 'react';

`,x={name:`Базовая панель массовых действий`,...l({preCode:b,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useState)(()=>new Set),n=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`}],[]);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:700},selecting:{state:t,rowKeyGetter:e=>e.id},controlBlock:{massActionPanel:{buttons:[{type:`button`,text:`Экспорт`,view:`secondary`,onClick:()=>{alert(`Экспорт выбранных строк`)}},{type:`button`,text:`Архивировать`,view:`secondary`,onClick:()=>{alert(`Архивирование выбранных строк`)}},{type:`button`,text:`Дублировать`,view:`secondary`,onClick:()=>{alert(`Дублирование выбранных строк`)}},{type:`button`,text:`Accent`,view:`accent`,onClick:()=>{alert(`Accent click`)}}]}}},columnConfig:n,rows:e})}},S={name:`Панель с accent кнопками`,...l({preCode:b,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useState)(()=>new Set),n=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`}],[]);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:700},selecting:{state:t,rowKeyGetter:e=>e.id},controlBlock:{massActionPanel:{buttons:[{type:`button`,text:`Обычная кнопка 1`,view:`secondary`,onClick:()=>alert(`Кнопка 1`)},{type:`button`,text:`Обычная кнопка 2`,view:`secondary`,onClick:()=>alert(`Кнопка 2`)},{type:`button`,text:`Еще одна кнопка`,view:`secondary`,onClick:()=>alert(`Accent Button`)},{type:`button`,text:`Обычная кнопка 3`,view:`secondary`,onClick:()=>alert(`Кнопка 3`)},{type:`button`,text:`Accent кнопка (всегда видима)`,view:`accent`,onClick:()=>alert(`Accent кнопка`)}]}}},columnConfig:n,rows:e})}},C={name:`Панель с кнопками типа Button`,...l({preCode:b,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useState)(()=>new Set),n=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:700},selecting:{state:t,rowKeyGetter:e=>e.id},controlBlock:{massActionPanel:{buttons:[{type:`button`,text:`Отменить`,view:`secondary`,onClick:()=>alert(`Отменить`)},{type:`button`,text:`Действие`,view:`secondary`,onClick:()=>alert(`Действие`)},{type:`button`,text:`Сохранить`,view:`accent`,onClick:()=>alert(`Сохранить`)}]}}},columnConfig:n,rows:e})}},w={name:`Панель с disabled кнопками`,...l({preCode:b,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useState)(()=>new Set),[n]=t,r=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:700},selecting:{state:t,rowKeyGetter:e=>e.id},controlBlock:{massActionPanel:{buttons:[{type:`button`,text:`Экспорт`,view:`secondary`,disabled:n.size===0,disabledTooltipProps:{text:`Выберите хотя бы одну строку для экспорта`},onClick:()=>alert(`Экспорт`)},{type:`button`,text:`Архивировать`,view:`secondary`,disabled:n.size<2,disabledTooltipProps:{text:`Выберите минимум 2 строки для архивирования`},onClick:()=>alert(`Архивировать`)},{type:`button`,text:`Accent`,view:`accent`,disabled:n.size===0,disabledTooltipProps:{text:`Выберите строки для удаления`},onClick:()=>alert(`Accent`)}]}}},columnConfig:r,rows:e})}},T={name:`Уменьшенная панель (size XS)`,...l({preCode:b,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useState)(()=>new Set(e.slice(0,3).map(e=>e.id))),n=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`}],[]);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:700},selecting:{state:t,rowKeyGetter:e=>e.id},controlBlock:{massActionPanel:{size:`xs`,buttons:[{type:`button`,text:`Экспорт`,view:`secondary`,onClick:()=>alert(`Экспорт`)},{type:`button`,text:`Архивировать`,view:`secondary`,onClick:()=>alert(`Архивировать`)},{type:`button`,text:`Дублировать`,view:`secondary`,onClick:()=>alert(`Дублировать`)},{type:`button`,text:`Accent`,view:`accent`,onClick:()=>alert(`Accent`)}]}}},columnConfig:n,rows:e})}},E=l({preCode:b,previewSource:`shown`}),D={...E,name:`Кнопка с выпадающим меню`,parameters:{...`parameters`in E?E.parameters:{},screenshot:{capture:`page`,keepState:!0}},play:async({canvasElement:e})=>{let t=v(e),n=(await t.findAllByRole(`checkbox`))[1];if(!n)throw Error(`Нет чекбокса первой строки`);await _.click(n);let r=(await t.findAllByRole(`combobox`)).find(e=>e.textContent===`Экспорт`&&e.getBoundingClientRect().left>=0);if(!r)throw Error(`Нет видимой кнопки «Экспорт»`);await _.click(r);let i=e.querySelector(`.rdg-container-all`);if(!i)throw Error(`Нет контейнера таблицы`);let a=await v(i).findByRole(`option`,{name:`В Excel`});await g(a).toBeVisible();let o=r.closest(`div[id]`);await g(o?.contains(a)).toBe(!1)},render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useState)(()=>new Set),n=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:700},selecting:{state:t,rowKeyGetter:e=>e.id},controlBlock:{massActionPanel:{buttons:[{type:`button`,text:`Экспорт`,view:`secondary`,dropdown:{items:[{value:`excel`,label:`В Excel`},{value:`csv`,label:`В CSV`}],onItemSelect:e=>alert(`Экспорт: ${e.label}`)}},{type:`button`,text:`Архивировать`,view:`secondary`,onClick:()=>alert(`Архивирование выбранных строк`)}]}}},columnConfig:n,rows:e})}},O=[`MassPanelActionBasic`,`MassPanelActionWithAccent`,`MassPanelActionWithButton`,`MassPanelActionWithDisabled`,`MassPanelActionSizeXS`,`MassPanelActionWithDropdown`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:"Уменьшенная панель массовых действий — размер `size: 'xs'`.\n\nРазмер задаётся ИЗВНЕ через `controlBlock.massActionPanel.size` и НЕ зависит от ширины вьюпорта\n(медиазапрос 1280 внутри таблицы не используется). В XS уменьшаются кнопки (`xxs`), «Сбросить всё» (`xxs`),\nиконки дропдауна скрытых действий и сворачивания (`xs`) и внутренние отступы панели.",...T.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}}})))()}export{k as n,p as t};