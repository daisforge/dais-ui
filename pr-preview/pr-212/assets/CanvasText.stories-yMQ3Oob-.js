import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Vd as a}from"./@salutejs/plasma-icons-D29oKlGs.js";import{n as o}from"./icons-CBXISch5.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{i as l,n as u,r as d,t as f}from"./TableCanvas-BTFDlMn4.js";var p=n({BuiltInTreeChevronEllipsisRegression:()=>S,BuiltInTreeChevronTwoLineEllipsisRegression:()=>C,Default:()=>b,__namedExportsOrder:()=>w,default:()=>_}),m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{c(),u(),l(),o(),m=t(r(),1),h=i(),g=[{id:1,longText:`Очень длинный русский текст переносится на несколько строк внутри узкой canvas-ячейки. При maxLines нужно показать только разрешенное количество строк и поставить многоточие в конце последней видимой строки.`,iconText:`Длинное значение рядом с иконкой поиска должно занимать оставшееся место и не налезать на правый графический элемент.`,shortText:`Короткий текст помещается полностью`,unicode:`Unicode и emoji 👨‍👩‍👧‍👦 🇷🇺 café должны обрезаться без разрыва видимых символов. Последняя строка получает аккуратный ellipsis.`},{id:2,longText:`Табличная ячейка может содержать длинное описание на русском языке, которое пользователь ожидает увидеть в одну или две строки без налезания на соседние колонки.`,iconText:`Значение статуса операции длиннее доступной области, но иконка справа должна оставаться видимой.`,shortText:`Две короткие строки`,unicode:`Короткий Unicode 👋 помещается`},{id:3,longText:`Select-like trigger оставляет справа место под управляющие элементы. Текст переносится и clamp-ится внутри своей области, не уходя под иконку.`,iconText:`Поиск по контрагентам возвращает длинное название, которое нужно показать рядом с иконкой без визуального конфликта.`,shortText:`Без обрезки`,unicode:`Комбинируемые символы: З͑͗͒ӓ́͐м̈́͋е͑͝т́͗к͂̈́а͆͝ проверяют grapheme split`}],_={title:`Локальные компоненты/TableCanvas/CanvasElements/CanvasText`,tags:[`!autodocs`]},v=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

const columnConfig: ColumnConfig[] = [
  {
    key: 'description',
    name: 'Описание',
    width: 230,
    renderCell: ({ row, theme }) => (
      <Canvas.Container padding={8} alignItems="center">
        <Canvas.Text
          color={theme.textDark}
          font={theme.baseFontStyle}
          wordWrap
          overflow="hidden"
          textOverflow="ellipsis"
          maxLines={2}
          lineHeight={1.2}
          style={{ flexGrow: 1 }}
        >
          {row.description}
        </Canvas.Text>
      </Canvas.Container>
    ),
  },
];

<TableCanvas
  tableConfig={{
    containerStyle: { height: '320px' },
    rowHeight: () => 72,
  }}
  columnConfig={columnConfig}
  rows={rows}
/>
`,y=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,b={name:`Canvas.Text`,args:{text:g[0]?.longText??``,color:`#13181BF5`,font:`14px`,wordWrap:!0,overflow:`hidden`,textOverflow:`ellipsis`,ellipsis:`…`,maxLines:2,lineHeight:1.2},argTypes:{text:{control:`text`},color:{control:`color`},font:{control:`text`},wordWrap:{control:`boolean`},overflow:{control:`radio`,options:[`visible`,`hidden`]},textOverflow:{control:`radio`,options:[`ellipsis`,`clip`]},ellipsis:{control:`text`},maxLines:{control:{type:`number`,min:0,step:1}},lineHeight:{control:{type:`number`,min:1,max:2,step:.1}}},...s({code:v,previewSource:`shown`}),render:e=>{let{text:t,color:n,font:r,wordWrap:i,overflow:o,textOverflow:s,ellipsis:c,maxLines:l,lineHeight:u}=e,p=l>0?l:void 0,_=(0,m.useMemo)(()=>[{key:`longText`,name:`Длинный текст`,width:230,renderCell:({row:e,theme:a})=>(0,h.jsx)(f.Container,{padding:8,alignItems:`center`,children:(0,h.jsx)(f.Text,{color:n||a.textDark,font:r||a.baseFontStyle,wordWrap:i,overflow:o,textOverflow:s,ellipsis:c,maxLines:p,lineHeight:u,style:{flexGrow:1},autoTooltip:{enabled:!0},children:e.id===1?t:e.longText})})},{key:`iconText`,name:`Текст + иконка`,width:240,renderCell:({row:e,theme:t})=>(0,h.jsxs)(f.Container,{direction:`row`,alignItems:`center`,columnGap:8,padding:8,style:{width:`100%`},children:[(0,h.jsx)(f.Text,{color:n||t.textDark,font:r||t.baseFontStyle,wordWrap:i,overflow:o,textOverflow:s,ellipsis:c,maxLines:p,lineHeight:u,style:{flexGrow:1},children:e.iconText}),(0,h.jsx)(f.Icon,{icon:(0,h.jsx)(a,{}),size:16,color:t.tokens.textAccent,style:{flexShrink:0}})]})},{key:`shortText`,name:`Короткий текст`,width:190,renderCell:({row:e,theme:t})=>(0,h.jsx)(f.Container,{padding:8,alignItems:`center`,children:(0,h.jsx)(f.Text,{color:n||t.textDark,font:r||t.baseFontStyle,wordWrap:i,overflow:o,textOverflow:s,ellipsis:c,maxLines:p,lineHeight:u,style:{flexGrow:1},children:e.shortText})})},{key:`unicode`,name:`Unicode`,width:230,renderCell:({row:e,theme:t})=>(0,h.jsx)(f.Container,{padding:8,alignItems:`center`,children:(0,h.jsx)(f.Text,{color:n||t.textDark,font:r||t.baseFontStyle,wordWrap:i,overflow:o,textOverflow:s,ellipsis:c,maxLines:p,lineHeight:u,style:{flexGrow:1},children:e.unicode})})}],[t,n,r,i,o,s,c,p,u]);return(0,h.jsx)(d,{tableConfig:{containerStyle:{height:`320px`},rowHeight:()=>72},columnConfig:_,rows:g})}},x=[{id:`1`,shortName:`СКМ Премьер`,departPath:`Территориальный банк / Аппарат ТБ / Подразделение по работе с проблемными активами / Очень длинный хвост / Дополнительный участок проверки`,subRows:[{id:`1-1`,shortName:`Дочерняя роль`,departPath:`Территориальный банк / ГОСБ / ВСП / Еще одно очень длинное подразделение для проверки ellipsis / Финальный отдел сопровождения`}]},{id:`2`,shortName:`Руководитель ВСП`,departPath:`Территориальный банк / Аппарат ТБ / Подразделение по работе с проблемными активами / Дополнительный длинный участок`,subRows:[{id:`2-1`,shortName:`Заместитель руководителя`,departPath:`Территориальный банк / Аппарат ТБ / Еще более длинная организационная цепочка / Подразделение методологии и контроля`}]}],S={...s({preCode:y,previewSource:`shown`}),name:`Canvas.Text / built-in tree chevron ellipsis`,render:()=>{let e=(0,m.useMemo)(()=>{let e=(e,t)=>(0,h.jsxs)(f.Container,{direction:`column`,gap:10,padding:{top:t.cellVerticalPadding},style:{width:`100%`},children:[(0,h.jsx)(f.Link,{children:e.shortName}),(0,h.jsx)(f.Text,{color:t.tokens.textSecondary,wordWrap:!0,overflow:`hidden`,textOverflow:`ellipsis`,maxLines:1,style:{width:`100%`},children:e.departPath})]});return[{key:`shortName`,name:`Краткое название`,width:360,renderCell:({row:t,theme:n})=>e(t,n),subRow:{isColumnWithArrow:!0,renderSubRowCell:({row:t,theme:n})=>e(t,n)}}]},[]);return(0,h.jsx)(d,{tableConfig:{containerStyle:{height:`320px`},rowHeight:()=>72,subRows:{getSubRows:e=>e.subRows,rowKeyGetter:e=>e.id}},columnConfig:e,rows:x})}},C={...s({preCode:y,previewSource:`shown`}),name:`Canvas.Text / built-in tree chevron two-line ellipsis`,render:()=>{let e=(0,m.useMemo)(()=>{let e=(e,t)=>(0,h.jsxs)(f.Container,{direction:`column`,gap:10,padding:{top:t.cellVerticalPadding},style:{width:`100%`},children:[(0,h.jsx)(f.Link,{children:e.shortName}),(0,h.jsx)(f.Text,{color:t.tokens.textSecondary,wordWrap:!0,overflow:`hidden`,textOverflow:`ellipsis`,maxLines:2,style:{width:`100%`},children:e.departPath})]});return[{key:`shortName`,name:`Краткое название`,width:360,renderCell:({row:t,theme:n})=>e(t,n),subRow:{isColumnWithArrow:!0,renderSubRowCell:({row:t,theme:n})=>e(t,n)}}]},[]);return(0,h.jsx)(d,{tableConfig:{containerStyle:{height:`380px`},rowHeight:()=>96,subRows:{getSubRows:e=>e.subRows,rowKeyGetter:e=>e.id}},columnConfig:e,rows:x})}},w=[`Default`,`BuiltInTreeChevronEllipsisRegression`,`BuiltInTreeChevronTwoLineEllipsisRegression`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Canvas.Text',
  args: {
    text: rows[0]?.longText ?? '',
    color: '#13181BF5',
    font: '14px',
    wordWrap: true,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    ellipsis: '…',
    maxLines: 2,
    lineHeight: 1.2
  },
  argTypes: {
    text: {
      control: 'text'
    },
    color: {
      control: 'color'
    },
    font: {
      control: 'text'
    },
    wordWrap: {
      control: 'boolean'
    },
    overflow: {
      control: 'radio',
      options: ['visible', 'hidden']
    },
    textOverflow: {
      control: 'radio',
      options: ['ellipsis', 'clip']
    },
    ellipsis: {
      control: 'text'
    },
    maxLines: {
      control: {
        type: 'number',
        min: 0,
        step: 1
      }
    },
    lineHeight: {
      control: {
        type: 'number',
        min: 1,
        max: 2,
        step: 0.1
      }
    }
  },
  ...storySourceDoc({
    code: canvasTextCode,
    previewSource: 'shown'
  }),
  render: args => {
    const {
      text,
      color,
      font,
      wordWrap,
      overflow,
      textOverflow,
      ellipsis,
      maxLines,
      lineHeight
    } = args as CanvasTextStoryArgs;
    const resolvedMaxLines = maxLines > 0 ? maxLines : undefined;
    const columnConfig = useMemo<readonly ColumnConfig<CanvasTextRow>[]>(() => [{
      key: 'longText',
      name: 'Длинный текст',
      width: 230,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container padding={8} alignItems="center">
              <Canvas.Text color={color || theme.textDark} font={font || theme.baseFontStyle} wordWrap={wordWrap} overflow={overflow} textOverflow={textOverflow} ellipsis={ellipsis} maxLines={resolvedMaxLines} lineHeight={lineHeight} style={{
          flexGrow: 1
        }} autoTooltip={{
          enabled: true
        }}>
                {row.id === 1 ? text : row.longText}
              </Canvas.Text>
            </Canvas.Container>
    }, {
      key: 'iconText',
      name: 'Текст + иконка',
      width: 240,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container direction="row" alignItems="center" columnGap={8} padding={8} style={{
        width: '100%'
      }}>
              <Canvas.Text color={color || theme.textDark} font={font || theme.baseFontStyle} wordWrap={wordWrap} overflow={overflow} textOverflow={textOverflow} ellipsis={ellipsis} maxLines={resolvedMaxLines} lineHeight={lineHeight} style={{
          flexGrow: 1
        }}>
                {row.iconText}
              </Canvas.Text>
              <Canvas.Icon icon={<IconSearch />} size={16} color={theme.tokens.textAccent} style={{
          flexShrink: 0
        }} />
            </Canvas.Container>
    }, {
      key: 'shortText',
      name: 'Короткий текст',
      width: 190,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container padding={8} alignItems="center">
              <Canvas.Text color={color || theme.textDark} font={font || theme.baseFontStyle} wordWrap={wordWrap} overflow={overflow} textOverflow={textOverflow} ellipsis={ellipsis} maxLines={resolvedMaxLines} lineHeight={lineHeight} style={{
          flexGrow: 1
        }}>
                {row.shortText}
              </Canvas.Text>
            </Canvas.Container>
    }, {
      key: 'unicode',
      name: 'Unicode',
      width: 230,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container padding={8} alignItems="center">
              <Canvas.Text color={color || theme.textDark} font={font || theme.baseFontStyle} wordWrap={wordWrap} overflow={overflow} textOverflow={textOverflow} ellipsis={ellipsis} maxLines={resolvedMaxLines} lineHeight={lineHeight} style={{
          flexGrow: 1
        }}>
                {row.unicode}
              </Canvas.Text>
            </Canvas.Container>
    }], [text, color, font, wordWrap, overflow, textOverflow, ellipsis, resolvedMaxLines, lineHeight]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '320px'
      },
      rowHeight: () => 72
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: treeChevronEllipsisPreCode,
    previewSource: 'shown'
  }),
  name: 'Canvas.Text / built-in tree chevron ellipsis',
  render: () => {
    const columnConfig = useMemo<readonly ColumnConfig<CanvasTextTreeRow>[]>(() => {
      const renderCellContent = (row: CanvasTextTreeRow, theme: CanvasTextTreeCellTheme) => <Canvas.Container direction="column" gap={10} padding={{
        top: theme.cellVerticalPadding
      }} style={{
        width: '100%'
      }}>
          <Canvas.Link>{row.shortName}</Canvas.Link>

          <Canvas.Text color={theme.tokens.textSecondary} wordWrap overflow="hidden" textOverflow="ellipsis" maxLines={1} style={{
          width: '100%'
        }}>
            {row.departPath}
          </Canvas.Text>
        </Canvas.Container>;
      const renderCell: CanvasTextTreeRenderCell = ({
        row,
        theme
      }) => renderCellContent(row, theme);
      const renderSubRowCell: CanvasTextTreeSubRowRenderCell = ({
        row,
        theme
      }) => renderCellContent(row as CanvasTextTreeRow, theme as CanvasTextTreeCellTheme);
      return [{
        key: 'shortName',
        name: 'Краткое название',
        width: 360,
        renderCell,
        subRow: {
          isColumnWithArrow: true,
          renderSubRowCell
        }
      }];
    }, []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '320px'
      },
      rowHeight: () => 72,
      subRows: {
        getSubRows: row => row.subRows,
        rowKeyGetter: row => row.id
      }
    }} columnConfig={columnConfig} rows={treeEllipsisRows} />;
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: treeChevronEllipsisPreCode,
    previewSource: 'shown'
  }),
  name: 'Canvas.Text / built-in tree chevron two-line ellipsis',
  render: () => {
    const columnConfig = useMemo<readonly ColumnConfig<CanvasTextTreeRow>[]>(() => {
      const renderCellContent = (row: CanvasTextTreeRow, theme: CanvasTextTreeCellTheme) => <Canvas.Container direction="column" gap={10} padding={{
        top: theme.cellVerticalPadding
      }} style={{
        width: '100%'
      }}>
          <Canvas.Link>{row.shortName}</Canvas.Link>

          <Canvas.Text color={theme.tokens.textSecondary} wordWrap overflow="hidden" textOverflow="ellipsis" maxLines={2} style={{
          width: '100%'
        }}>
            {row.departPath}
          </Canvas.Text>
        </Canvas.Container>;
      const renderCell: CanvasTextTreeRenderCell = ({
        row,
        theme
      }) => renderCellContent(row, theme);
      const renderSubRowCell: CanvasTextTreeSubRowRenderCell = ({
        row,
        theme
      }) => renderCellContent(row as CanvasTextTreeRow, theme as CanvasTextTreeCellTheme);
      return [{
        key: 'shortName',
        name: 'Краткое название',
        width: 360,
        renderCell,
        subRow: {
          isColumnWithArrow: true,
          renderSubRowCell
        }
      }];
    }, []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '380px'
      },
      rowHeight: () => 96,
      subRows: {
        getSubRows: row => row.subRows,
        rowKeyGetter: row => row.id
      }
    }} columnConfig={columnConfig} rows={treeEllipsisRows} />;
  }
}`,...C.parameters?.docs?.source}}}})))()}export{T as n,p as t};