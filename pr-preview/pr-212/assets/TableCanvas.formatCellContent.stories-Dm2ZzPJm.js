import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o,s}from"./tableData-DMob1pHF.js";import{n as c,t as l}from"./storySourceDoc-CZAtbknf.js";import{n as u,t as d}from"./DocStoryTemplate-CvJ-Enyb.js";import{i as f,r as p}from"./TableCanvas-BTFDlMn4.js";var m=n({BasicFormatting:()=>y,ContentAlign:()=>b,__namedExportsOrder:()=>x,default:()=>_}),h,g,_,v,y,b,x;function S(){return(S=e((()=>{a(),u(),l(),f(),h=t(r(),1),g=i(),_={title:`Локальные компоненты/TableCanvas/FormatCellContent`,tags:[`!autodocs`],parameters:{docs:{page:d}}},v=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,y={...c({preCode:v,previewSource:`shown`}),name:`Форматирование ячеек`,render:()=>{let[e]=(0,h.useState)(()=>s()),t=(0,h.useMemo)(()=>[{key:`block`,name:`Блок / Трайб / Продукт`,contentFormat:{customFormat:e=>`📝 ${e}`},subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return`block`;case 1:return`tribe`;case 2:return`product`;default:return`block`}},isColumnWithArrow:!0,hideHeaderExpandAllArrow:!1},resizable:!0},{key:`blockActivity`,name:`Активность блока`,title:`123`,contentFormat:{customFormat:e=>`${e}!`}},{key:``,minWidth:170,name:`Локация трайба`,subRow:{renderSubRowCell:(e,t)=>t===1?e.row?.tribeZone:null}},{key:`q1`,name:`Q1`,contentFormat:`number`,subRow:{parentKeyAsDefault:!0,contentFormat:{customFormat:e=>`${e}%`}}},{key:`q2`,name:`Q2`,contentFormat:{type:`number`,minimumFractionDigits:1,maximumFractionDigits:3,decimalSeparator:`.`,thousandSeparator:`_`,alignContent:`center`},subRow:{keyOfColumnInSubRow:`q1`,contentFormat:{type:`number`,minimumFractionDigits:1,maximumFractionDigits:3,decimalSeparator:`,`,thousandSeparator:`.`,alignContent:`right`}}},{key:`q3`,name:`Q3`,contentFormat:{type:`number`,minimumFractionDigits:2,locales:[`en-US`,`fr-FR`,`ru-RU`]},subRow:{keyOfColumnInSubRow:`q1`}},{key:`q4`,name:`Q4`,contentFormat:`number`,subRow:{keyOfColumnInSubRow:`q1`}}],[]);return(0,g.jsx)(p,{tableConfig:{containerStyle:{height:`700px`},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},resizableColumn:!0},columnConfig:t,rows:e})}},b={...c({preCode:v,previewSource:`shown`}),name:`Выравнивание колонки (alignContent)`,render:()=>{let[e]=(0,h.useState)(()=>o(1,30)),t=(0,h.useMemo)(()=>[{key:`issueType`,name:`Текст`,width:140},{key:`priority`,name:`Текст, center`,width:120,contentFormat:{alignContent:`center`}},{key:`complete`,name:`Число`,width:120,contentFormat:`number`},{key:`inspiredDay`,name:`Число, left`,width:120,contentFormat:{type:`number`,alignContent:`left`}}],[]);return(0,g.jsx)(p,{tableConfig:{containerStyle:{height:`500px`}},columnConfig:t,rows:e})}},x=[`BasicFormatting`,`ContentAlign`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
            return props.row?.tribeZone;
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
    return <TableCanvas tableConfig={{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Выравнивание колонки (alignContent)',
  render: () => {
    const [rows] = useState(() => createRows(1, 30));
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'issueType',
      name: 'Текст',
      width: 140
    }, {
      key: 'priority',
      name: 'Текст, center',
      width: 120,
      contentFormat: {
        alignContent: 'center'
      }
    }, {
      key: 'complete',
      name: 'Число',
      width: 120,
      contentFormat: 'number'
    }, {
      key: 'inspiredDay',
      name: 'Число, left',
      width: 120,
      contentFormat: {
        type: 'number',
        alignContent: 'left'
      }
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '500px'
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...b.parameters?.docs?.source},description:{story:"`contentFormat.alignContent` выравнивает ячейки колонки: число можно прижать\nвлево, текст поставить по центру без функции форматирования.",...b.parameters?.docs?.description}}}})))()}export{S as n,m as t};