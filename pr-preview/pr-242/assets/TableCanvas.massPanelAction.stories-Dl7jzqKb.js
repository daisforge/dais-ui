import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{n as l,t as u}from"./DocStoryTemplate-DtBX4fe7.js";import{i as d,r as f}from"./TableCanvas-BFtBXYpl.js";var p=n({MassPanelActionBasic:()=>v,MassPanelActionForceShow:()=>S,MassPanelActionSizeXS:()=>C,MassPanelActionWithAccent:()=>y,MassPanelActionWithButton:()=>b,MassPanelActionWithDisabled:()=>x,__namedExportsOrder:()=>w,default:()=>g}),m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{a(),l(),c(),d(),m=t(r(),1),h=i(),g={title:`Локальные компоненты/TableCanvas/ControlBlock/MassPanelAction`,tags:[`!autodocs`],parameters:{docs:{page:u}}},_=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import React, { useMemo, useState } from 'react';

`,v={name:`Базовая панель массовых действий`,...s({preCode:_,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useState)(()=>new Set),n=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`}],[]);return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:700},selecting:{state:t,rowKeyGetter:e=>e.id},controlBlock:{massActionPanel:{buttons:[{type:`button`,text:`Экспорт`,view:`secondary`,onClick:()=>{alert(`Экспорт выбранных строк`)}},{type:`button`,text:`Архивировать`,view:`secondary`,onClick:()=>{alert(`Архивирование выбранных строк`)}},{type:`button`,text:`Дублировать`,view:`secondary`,onClick:()=>{alert(`Дублирование выбранных строк`)}},{type:`button`,text:`Accent`,view:`accent`,onClick:()=>{alert(`Accent click`)}}]}}},columnConfig:n,rows:e})}},y={name:`Панель с accent кнопками`,...s({preCode:_,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useState)(()=>new Set),n=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`}],[]);return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:700},selecting:{state:t,rowKeyGetter:e=>e.id},controlBlock:{massActionPanel:{buttons:[{type:`button`,text:`Обычная кнопка 1`,view:`secondary`,onClick:()=>alert(`Кнопка 1`)},{type:`button`,text:`Обычная кнопка 2`,view:`secondary`,onClick:()=>alert(`Кнопка 2`)},{type:`button`,text:`Еще одна кнопка`,view:`secondary`,onClick:()=>alert(`Accent Button`)},{type:`button`,text:`Обычная кнопка 3`,view:`secondary`,onClick:()=>alert(`Кнопка 3`)},{type:`button`,text:`Accent кнопка (всегда видима)`,view:`accent`,onClick:()=>alert(`Accent кнопка`)}]}}},columnConfig:n,rows:e})}},b={name:`Панель с кнопками типа Button`,...s({preCode:_,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useState)(()=>new Set),n=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:700},selecting:{state:t,rowKeyGetter:e=>e.id},controlBlock:{massActionPanel:{buttons:[{type:`button`,text:`Отменить`,view:`secondary`,onClick:()=>alert(`Отменить`)},{type:`button`,text:`Действие`,view:`secondary`,onClick:()=>alert(`Действие`)},{type:`button`,text:`Сохранить`,view:`accent`,onClick:()=>alert(`Сохранить`)}]}}},columnConfig:n,rows:e})}},x={name:`Панель с disabled кнопками`,...s({preCode:_,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useState)(()=>new Set),[n]=t,r=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:700},selecting:{state:t,rowKeyGetter:e=>e.id},controlBlock:{massActionPanel:{buttons:[{type:`button`,text:`Экспорт`,view:`secondary`,disabled:n.size===0,disabledTooltipProps:{text:`Выберите хотя бы одну строку для экспорта`},onClick:()=>alert(`Экспорт`)},{type:`button`,text:`Архивировать`,view:`secondary`,disabled:n.size<2,disabledTooltipProps:{text:`Выберите минимум 2 строки для архивирования`},onClick:()=>alert(`Архивировать`)},{type:`button`,text:`Accent`,view:`accent`,disabled:n.size===0,disabledTooltipProps:{text:`Выберите строки для удаления`},onClick:()=>alert(`Accent`)}]}}},columnConfig:r,rows:e})}},S={name:`Панель без selecting (show: true)`,...s({preCode:_,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`}],[]);return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:700},controlBlock:{massActionPanel:{show:!0,buttons:[{type:`button`,text:`Отменить`,view:`secondary`,onClick:()=>{alert(`Отменить`)}},{type:`button`,text:`Сохранить`,view:`accent`,onClick:()=>{alert(`Сохранить`)}}]}}},columnConfig:t,rows:e})}},C={name:`Уменьшенная панель (size XS)`,...s({preCode:_,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useState)(()=>new Set(e.slice(0,3).map(e=>e.id))),n=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`}],[]);return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:700},selecting:{state:t,rowKeyGetter:e=>e.id},controlBlock:{massActionPanel:{size:`xs`,buttons:[{type:`button`,text:`Экспорт`,view:`secondary`,onClick:()=>alert(`Экспорт`)},{type:`button`,text:`Архивировать`,view:`secondary`,onClick:()=>alert(`Архивировать`)},{type:`button`,text:`Дублировать`,view:`secondary`,onClick:()=>alert(`Дублировать`)},{type:`button`,text:`Accent`,view:`accent`,onClick:()=>alert(`Accent`)}]}}},columnConfig:n,rows:e})}},w=[`MassPanelActionBasic`,`MassPanelActionWithAccent`,`MassPanelActionWithButton`,`MassPanelActionWithDisabled`,`MassPanelActionForceShow`,`MassPanelActionSizeXS`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
    return <TableCanvas tableConfig={{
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
    return <TableCanvas tableConfig={{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
    return <TableCanvas tableConfig={{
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
    return <TableCanvas tableConfig={{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Панель без selecting (show: true)',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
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
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 700
      },
      controlBlock: {
        massActionPanel: {
          show: true,
          buttons: [{
            type: 'button',
            text: 'Отменить',
            view: 'secondary',
            onClick: () => {
              alert('Отменить');
            }
          }, {
            type: 'button',
            text: 'Сохранить',
            view: 'accent',
            onClick: () => {
              alert('Сохранить');
            }
          }]
        }
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
    return <TableCanvas tableConfig={{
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
}`,...C.parameters?.docs?.source},description:{story:"Уменьшенная панель массовых действий — размер `size: 'xs'`.\n\nРазмер задаётся ИЗВНЕ через `controlBlock.massActionPanel.size` и НЕ зависит от ширины вьюпорта\n(медиазапрос 1280 внутри таблицы не используется). В XS уменьшаются кнопки (`xxs`), «Сбросить всё» (`xxs`),\nиконки дропдауна скрытых действий и сворачивания (`xs`) и внутренние отступы панели.",...C.parameters?.docs?.description}}}})))()}export{T as n,p as t};