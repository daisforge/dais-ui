import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,s as o}from"./tableData-DMob1pHF.js";import{vr as s,yr as c}from"./@salutejs/sdds-finai-BlpWBlIe.js";import{n as l,t as u}from"./Table-BFeEBXL5.js";import{n as d,t as f}from"./storySourceDoc-CZAtbknf.js";import{n as p,t as m}from"./DocStoryTemplate-CdYuVrGN.js";var h=n({BasicFormatting:()=>b,__namedExportsOrder:()=>x,default:()=>v}),g,_,v,y,b,x;function S(){return(S=e((()=>{a(),p(),f(),c(),l(),g=t(r(),1),_=i(),v={title:`Локальные компоненты/Table/FormatCellContent`,tags:[`!autodocs`],parameters:{docs:{page:m}}},y=`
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
`,b={...d({preCode:y,previewSource:`shown`}),name:`Форматирование ячеек`,render:()=>{let[e]=(0,g.useState)(()=>o()),t=(0,g.useMemo)(()=>[{key:`block`,name:`Блок / Трайб / Продукт`,contentFormat:{customFormat:e=>`📝 ${e}`},subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return`block`;case 1:return`tribe`;case 2:return`product`;default:return`block`}},isColumnWithArrow:!0,hideHeaderExpandAllArrow:!1},resizable:!0},{key:`blockActivity`,name:`Активность блока`,title:`123`,contentFormat:{customFormat:e=>`${e}!`}},{key:``,minWidth:170,name:`Локация трайба`,subRow:{renderSubRowCell:(e,t)=>t===1?(0,_.jsx)(s,{view:`accent`,size:`m`,children:e.row?.tribeZone}):null}},{key:`q1`,name:`Q1`,contentFormat:`number`,subRow:{parentKeyAsDefault:!0,contentFormat:{customFormat:e=>`${e}%`}}},{key:`q2`,name:`Q2`,contentFormat:{type:`number`,minimumFractionDigits:1,maximumFractionDigits:3,decimalSeparator:`.`,thousandSeparator:`_`,alignContent:`center`},subRow:{keyOfColumnInSubRow:`q1`,contentFormat:{type:`number`,minimumFractionDigits:1,maximumFractionDigits:3,decimalSeparator:`,`,thousandSeparator:`.`,alignContent:`right`}}},{key:`q3`,name:`Q3`,contentFormat:{type:`number`,minimumFractionDigits:2,locales:[`en-US`,`fr-FR`,`ru-RU`]},subRow:{keyOfColumnInSubRow:`q1`}},{key:`q4`,name:`Q4`,contentFormat:`number`,subRow:{keyOfColumnInSubRow:`q1`}}],[]);return(0,_.jsx)(u,{tableConfig:{containerStyle:{height:`700px`},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},resizableColumn:!0},columnConfig:t,rows:e})}},x=[`BasicFormatting`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Форматирование ячеек',
  render: () => {
    const [rows] = useState(() => createRowsTree());
    const columns = useMemo<readonly ColumnConfig<TreeRow>[]>(() => [{
      key: 'block',
      name: 'Блок / Трайб / Продукт',
      contentFormat: {
        customFormat: val => \`📝 \${val}\`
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
        isColumnWithArrow: true,
        hideHeaderExpandAllArrow: false
      },
      resizable: true
    }, {
      key: 'blockActivity',
      name: 'Активность блока',
      title: '123',
      contentFormat: {
        customFormat: val => \`\${val}!\`
      }
    }, {
      key: '',
      minWidth: 170,
      name: 'Локация трайба',
      subRow: {
        renderSubRowCell: (props, lvl) => {
          if (lvl === 1) {
            return <Badge view="accent" size="m">
                    {props.row?.tribeZone}
                  </Badge>;
          }
          return null;
        }
      }
    }, {
      key: 'q1',
      name: 'Q1',
      contentFormat: 'number',
      subRow: {
        parentKeyAsDefault: true,
        /* Форматирование в подстроках */
        contentFormat: {
          customFormat: val => \`\${val}%\`
        }
      }
    }, {
      key: 'q2',
      name: 'Q2',
      contentFormat: {
        type: 'number',
        minimumFractionDigits: 1,
        maximumFractionDigits: 3,
        decimalSeparator: '.',
        thousandSeparator: '_',
        alignContent: 'center'
      },
      subRow: {
        keyOfColumnInSubRow: 'q1',
        contentFormat: {
          type: 'number',
          minimumFractionDigits: 1,
          maximumFractionDigits: 3,
          decimalSeparator: ',',
          thousandSeparator: '.',
          alignContent: 'right'
        }
      }
    }, {
      key: 'q3',
      name: 'Q3',
      contentFormat: {
        type: 'number',
        minimumFractionDigits: 2,
        locales: ['en-US', 'fr-FR', 'ru-RU']
      },
      subRow: {
        keyOfColumnInSubRow: 'q1'
      }
    }, {
      key: 'q4',
      name: 'Q4',
      contentFormat: 'number',
      subRow: {
        keyOfColumnInSubRow: 'q1'
      }
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      subRows: {
        getSubRows: row => row?.subRows,
        rowKeyGetter: row => row.id
      },
      resizableColumn: true
    }} columnConfig={columns} rows={rows} />;
  }
}`,...b.parameters?.docs?.source}}}})))()}export{S as n,h as t};