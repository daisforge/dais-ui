import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{$ as s,Q as c,n as l,t as u}from"./Table-BFeEBXL5.js";import{n as d,t as f}from"./storySourceDoc-CZAtbknf.js";import{n as p,t as m}from"./DocStoryTemplate-CdYuVrGN.js";var h=n({DomMetadataOnClick:()=>b,__namedExportsOrder:()=>x,default:()=>v}),g,_,v,y,b,x;function S(){return(S=e((()=>{a(),p(),f(),s(),l(),g=t(r(),1),_=i(),v={title:`Локальные компоненты/Table/DomMetadata`,tags:[`!autodocs`],parameters:{docs:{page:m}}},y=`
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
`,b={name:`onClick для аналитики`,...d({preCode:y,previewSource:`shown`}),render:()=>{let[e]=(0,g.useState)(o),[t,n]=(0,g.useState)([]),[r,i]=(0,g.useState)({}),a=(0,g.useMemo)(()=>[{key:`id`,name:`ID`,rowsGrouping:{columnGroupLabel:`ID`}},{key:`task`,name:`Title`,rowsGrouping:{columnGroupLabel:`Title`}},{key:`priority`,name:`Priority`,rowsGrouping:{columnGroupLabel:`Priority`}}],[]),s=(e,t,n)=>{n?.action===c.TOGGLE_GROUP&&console.debug(`[DomMetadata] Группировка по столбцу: ${n.columnKey}`),console.debug(`[DomMetadata] ${e}:`,{detail:n,target:t?.currentTarget})};return(0,_.jsx)(u,{tableConfig:{containerStyle:{height:`700px`},rowsGrouping:{groupByState:[t,n],rowKeyGetter:e=>e.id.toString(),domMetadata:{className:`analytics-grouping`,dataAttributes:{"data-feature":`grouping`},onClick:(e,t)=>s(`rowsGrouping`,e,t)}},rowSize:{showInControl:!0,default:`small`,available:[`small`,`medium`,`big`],domMetadata:{className:`analytics-row-size`,dataAttributes:{"data-feature":`row-size`},onClick:(e,t)=>s(`rowSize`,e,t)}},columnsControl:{enable:!0,pinDomMetadata:{className:`analytics-pin`,dataAttributes:{"data-feature":`pin-column`},onClick:(e,t)=>s(`pinColumn`,e,t)},switchDomMetadata:{className:`analytics-switch`,dataAttributes:{"data-feature":`column-visibility`},onClick:(e,t)=>s(`columnVisibility`,e,t)}},sidebarConfig:{defaultTabs:[{id:`tableSettings`,domMetadata:{className:`analytics-settings`,dataAttributes:{"data-feature":`settings`},onClick:(e,t)=>s(`settings`,e,t)}}]},filtering:{state:[r,i]}},columnConfig:a,rows:e})}},x=[`DomMetadataOnClick`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'onClick для аналитики',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const [groupedCols, setGroupedCols] = useState<string[]>([]);
    const [filters, setFilters] = useState({});
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      rowsGrouping: {
        columnGroupLabel: 'ID'
      }
    }, {
      key: 'task',
      name: 'Title',
      rowsGrouping: {
        columnGroupLabel: 'Title'
      }
    }, {
      key: 'priority',
      name: 'Priority',
      rowsGrouping: {
        columnGroupLabel: 'Priority'
      }
    }], []);

    // Общий обработчик для аналитики.
    // e — MouseEvent (undefined для элементов внутри Dropdown).
    // detail — контекст: action, columnKey, size и др.
    // detail.action — одна из констант DOM_METADATA_ACTIONS
    const handleDomMetadataClick = (source: string, e?: React.MouseEvent<HTMLElement>, detail?: Record<string, unknown>) => {
      // Пример: проверка конкретного действия через константу
      if (detail?.action === DOM_METADATA_ACTIONS.TOGGLE_GROUP) {
        console.debug(\`[DomMetadata] Группировка по столбцу: \${detail.columnKey}\`);
      }
      console.debug(\`[DomMetadata] \${source}:\`, {
        detail,
        target: e?.currentTarget
      });
    };
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      // 1. Группировка строк
      // detail.action: 'toggle-group' | 'reset-groups' | 'custom-item-select'
      // detail.columnKey: ключ столбца (для toggle-group и custom-item-select)
      rowsGrouping: {
        groupByState: [groupedCols, setGroupedCols],
        rowKeyGetter: row => row.id.toString(),
        domMetadata: {
          className: 'analytics-grouping',
          dataAttributes: {
            'data-feature': 'grouping'
          },
          onClick: (e, detail) => handleDomMetadataClick('rowsGrouping', e, detail)
        }
      },
      // 2. Кнопка размера строки
      // detail.action: 'change-row-size'
      // detail.size: новый размер ('small' | 'medium' | 'big')
      rowSize: {
        showInControl: true,
        default: 'small',
        available: ['small', 'medium', 'big'],
        domMetadata: {
          className: 'analytics-row-size',
          dataAttributes: {
            'data-feature': 'row-size'
          },
          onClick: (e, detail) => handleDomMetadataClick('rowSize', e, detail)
        }
      },
      // 3. Настройки столбцов: закрепление и видимость
      // pinDomMetadata — detail.action: 'pin-column' | 'unpin-column', detail.columnKey
      // switchDomMetadata — detail.action: 'show-column' | 'hide-column', detail.columnKey
      columnsControl: {
        enable: true,
        pinDomMetadata: {
          className: 'analytics-pin',
          dataAttributes: {
            'data-feature': 'pin-column'
          },
          onClick: (e, detail) => handleDomMetadataClick('pinColumn', e, detail)
        },
        switchDomMetadata: {
          className: 'analytics-switch',
          dataAttributes: {
            'data-feature': 'column-visibility'
          },
          onClick: (e, detail) => handleDomMetadataClick('columnVisibility', e, detail)
        }
      },
      // 4. Таб настроек сайдбара (шестерёнка + крестик закрыть)
      // detail.action: 'toggle-sidebar-tab' (шестерёнка) | 'close-sidebar' (крестик)
      // detail.tabId: id таба (для toggle-sidebar-tab)
      sidebarConfig: {
        defaultTabs: [{
          id: 'tableSettings',
          domMetadata: {
            className: 'analytics-settings',
            dataAttributes: {
              'data-feature': 'settings'
            },
            onClick: (e, detail) => handleDomMetadataClick('settings', e, detail)
          }
        }]
      },
      filtering: {
        state: [filters, setFilters]
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...b.parameters?.docs?.source}}}})))()}export{S as n,h as t};