import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{Vd as s}from"./@salutejs/plasma-icons-D29oKlGs.js";import{n as c}from"./icons-CBXISch5.js";import{a as l,o as u}from"./TableGlide-BiQsfehm.js";import{n as d,t as f}from"./getFuncAsString-Rye0TSNA.js";import{n as p,t as m}from"./storySourceDoc-CZAtbknf.js";import{n as h,t as g}from"./DocStoryTemplate-CvJ-Enyb.js";import{i as _,n as v,r as y,t as b}from"./TableCanvas-BTFDlMn4.js";var x=n({ActiveCellIcon:()=>P,CustomRenderCell:()=>A,HoveredCellIcon:()=>M,__namedExportsOrder:()=>F,default:()=>O});function S(e){return({row:t,theme:n,hovered:r})=>(0,D.jsxs)(b.Container,{direction:`row`,alignItems:`center`,columnGap:8,padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},style:{width:`100%`},children:[(0,D.jsx)(b.Text,{font:n.baseFontStyle,style:{flexGrow:1},children:e(t)}),(0,D.jsx)(b.Container,{alignItems:`center`,justifyContent:`center`,style:{width:20,height:20},children:r.cellHover&&(0,D.jsx)(b.Icon,{icon:(0,D.jsx)(s,{}),size:16,color:n.tokens.textAccent})})]})}function C(){let[e]=(0,E.useState)(()=>o(0,20)),t=(0,E.useMemo)(()=>[{key:`id`,name:`ID`,width:80,renderCell:S(e=>e.id)},{key:`task`,name:`Task`,width:320,renderCell:S(e=>e.task)},{key:`priority`,name:`Priority`,width:140,renderCell:S(e=>e.priority)},{key:`issueType`,name:`Issue Type`,width:160,renderCell:S(e=>e.issueType)},{key:`complete`,name:`% Complete`,renderCell:S(e=>`${e.complete}%`)}],[]);return(0,D.jsx)(y,{tableConfig:{containerStyle:{height:500}},columnConfig:t,rows:e})}function w(e){return({row:t,theme:n,active:r})=>(0,D.jsxs)(b.Container,{direction:`row`,alignItems:`center`,columnGap:8,padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},style:{width:`100%`},children:[(0,D.jsx)(b.Text,{font:n.baseFontStyle,style:{flexGrow:1},children:e(t)}),(0,D.jsx)(b.Container,{alignItems:`center`,justifyContent:`center`,style:{width:20,height:20},children:r.cellActive&&(0,D.jsx)(b.Icon,{icon:(0,D.jsx)(s,{}),size:16,color:n.tokens.textAccent})})]})}function T(){let[e]=(0,E.useState)(()=>o(0,20)),t=(0,E.useMemo)(()=>[{key:`id`,name:`ID`,width:80,renderCell:w(e=>e.id)},{key:`task`,name:`Task`,width:320,renderCell:w(e=>e.task)},{key:`priority`,name:`Priority`,width:140,renderCell:w(e=>e.priority)},{key:`issueType`,name:`Issue Type`,width:160,renderCell:w(e=>e.issueType)},{key:`complete`,name:`% Complete`,renderCell:w(e=>`${e.complete}%`)}],[]);return(0,D.jsx)(y,{tableConfig:{containerStyle:{height:500},highlightActiveType:`cell`},columnConfig:t,rows:e})}var E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{a(),h(),d(),m(),v(),_(),u(),c(),E=t(r(),1),D=i(),O={title:`Локальные компоненты/TableCanvas/Custom renders`,parameters:{docs:{page:g}},tags:[`!autodocs`]},k=`
import { createRows, type Row } from '@df-storybook/data/tableData';
import {
  Canvas,
  ColumnConfig,
  TableCanvas,
  tableCanvasTheme,
} from '@daisforge/ui/components/TableCanvas';
import { Badge } from '@daisforge/ui';
import React, { ComponentProps, useMemo, useState } from 'react';
`,A={name:`Кастомизация рендера ячеек шапки, данных, итоговых данных`,...p({preCode:k,previewSource:`shown`}),render:()=>{let[e]=(0,E.useState)(()=>o(0,20)),t=(0,E.useMemo)(()=>[{key:`id`,name:`ID`,renderHeaderCell({theme:e,column:t}){return(0,D.jsx)(b.Container,{padding:{left:e.cellHorizontalPadding,right:e.cellHorizontalPadding},alignItems:`center`,children:(0,D.jsxs)(b.Text,{color:e.textHeader,font:e.headerFontStyle,children:[t.name,` - кастомный renderHeaderCell`]})})},renderCell:({column:e,row:t,theme:n})=>(0,D.jsx)(b.Container,{padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},alignItems:`center`,children:(0,D.jsx)(b.Badge,{view:`accent`,text:t[e.key]?.toString()??``})}),renderSummaryCell:({row:e,theme:t})=>(0,D.jsx)(b.Container,{padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},alignItems:`center`,children:(0,D.jsxs)(b.Text,{font:t.baseFontStyle,children:[`Итого `,e?.toString()??``,` - кастомный renderSummaryCell`]})})},{key:`task`,name:(0,D.jsx)(b.Container,{padding:{left:l.cellHorizontalPadding},alignItems:`center`,children:(0,D.jsx)(b.Text,{font:l.headerFontStyle,color:l.textHeader,children:`Task - кастомный canvas-name`})}),width:200,renderCell:({row:e,rowInd:t,theme:n})=>(0,D.jsx)(b.Container,{padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},alignItems:`center`,children:(0,D.jsx)(b.Button,{view:`secondary`,onClick:()=>alert(`Строка ${t}. Клик по кнопке кастомной ячейки`),children:`${e?.task} кликните`})})},{key:`priority`,name:`Priority`,renderCell:({row:e,theme:t})=>(0,D.jsx)(b.Container,{padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},alignItems:`center`,children:(0,D.jsx)(b.Badge,{text:e.priority,view:{High:`accent`,Medium:`warning`,Low:`dark`,Critical:`negative`}[e.priority]||`default`,pilled:!0})})},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,D.jsx)(y,{tableConfig:{containerStyle:{height:700},summaryRows:{showDefault:!0,showInControl:!1}},columnConfig:t,rows:e,bottomSummaryRows:[e.length]})}},j=`
import { createRows, type Row } from '@df-storybook/data/tableData';
import {
  Canvas,
  ColumnConfig,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';
import { IconSearch } from '@daisforge/ui/icons';
import React, { useMemo, useState } from 'react';

${f(`packages/storybook/src/stories/TableCanvas/TableCanvas.CustomRender/TableCanvas.customRenderCell.stories.tsx`,`renderCellWithHoverIcon`)}

${f(`packages/storybook/src/stories/TableCanvas/TableCanvas.CustomRender/TableCanvas.customRenderCell.stories.tsx`,`HoveredCellIconExample`)}
`,M={name:`Иконка при наведении на ячейку`,...p({code:j,previewSource:`shown`}),render:C},N=`
import { createRows, type Row } from '@df-storybook/data/tableData';
import {
  Canvas,
  ColumnConfig,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';
import { IconSearch } from '@daisforge/ui/icons';
import React, { useMemo, useState } from 'react';

${f(`packages/storybook/src/stories/TableCanvas/TableCanvas.CustomRender/TableCanvas.customRenderCell.stories.tsx`,`renderCellWithActiveIcon`)}

${f(`packages/storybook/src/stories/TableCanvas/TableCanvas.CustomRender/TableCanvas.customRenderCell.stories.tsx`,`ActiveCellIconExample`)}
`,P={name:`Иконка активной ячейки`,...p({code:N,previewSource:`shown`}),render:T},F=[`CustomRenderCell`,`HoveredCellIcon`,`ActiveCellIcon`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Кастомизация рендера ячеек шапки, данных, итоговых данных',
  ...storySourceDoc({
    preCode: customRenderCellPreCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState<Row[]>(() => createRows(0, 20));
    const columnConfig = useMemo((): ColumnConfig<Row>[] => [{
      key: 'id',
      name: 'ID',
      renderHeaderCell({
        theme,
        column
      }) {
        return <Canvas.Container padding={{
          left: theme.cellHorizontalPadding,
          right: theme.cellHorizontalPadding
        }} alignItems="center">
                <Canvas.Text color={theme.textHeader} font={theme.headerFontStyle}>
                  {column.name} - кастомный renderHeaderCell
                </Canvas.Text>
              </Canvas.Container>;
      },
      renderCell: ({
        column,
        row,
        theme
      }) => <Canvas.Container padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }} alignItems="center">
              <Canvas.Badge view="accent" text={row[column.key as keyof Row]?.toString() ?? ''} />
            </Canvas.Container>,
      renderSummaryCell: ({
        row: summ,
        theme
      }) => <Canvas.Container padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }} alignItems="center">
              <Canvas.Text font={theme.baseFontStyle}>
                Итого {summ?.toString() ?? ''} - кастомный renderSummaryCell
              </Canvas.Text>
            </Canvas.Container>
    }, {
      key: 'task',
      name: <Canvas.Container padding={{
        left: tableCanvasTheme.cellHorizontalPadding
      }} alignItems="center">
              <Canvas.Text font={tableCanvasTheme.headerFontStyle} color={tableCanvasTheme.textHeader}>
                Task - кастомный canvas-name
              </Canvas.Text>
            </Canvas.Container>,
      width: 200,
      renderCell: ({
        row,
        rowInd,
        theme
      }) => <Canvas.Container padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }} alignItems="center">
              <Canvas.Button view="secondary" onClick={() =>
        // Для примера
        // eslint-disable-next-line no-alert
        alert(\`Строка \${rowInd}. Клик по кнопке кастомной ячейки\`)}>
                {\`\${row?.task} кликните\`}
              </Canvas.Button>
            </Canvas.Container>
    }, {
      key: 'priority',
      name: 'Priority',
      renderCell: ({
        row,
        theme
      }) => {
        const viewMap: Record<Row['priority'], ComponentProps<typeof Badge>['view']> = {
          High: 'accent',
          Medium: 'warning',
          Low: 'dark',
          Critical: 'negative'
        };
        return <Canvas.Container padding={{
          left: theme.cellHorizontalPadding,
          right: theme.cellHorizontalPadding
        }} alignItems="center">
                <Canvas.Badge text={row.priority} view={viewMap[row.priority] || 'default'} pilled />
              </Canvas.Container>;
      }
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 700
      },
      summaryRows: {
        showDefault: true,
        showInControl: false
      }
    }} columnConfig={columnConfig} rows={rows} bottomSummaryRows={[rows.length]} />;
  }
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Иконка при наведении на ячейку',
  ...storySourceDoc({
    code: hoverIconCode,
    previewSource: 'shown'
  }),
  render: HoveredCellIconExample
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Иконка активной ячейки',
  ...storySourceDoc({
    code: activeIconCode,
    previewSource: 'shown'
  }),
  render: ActiveCellIconExample
}`,...P.parameters?.docs?.source}}}})))()}export{I as n,x as t};