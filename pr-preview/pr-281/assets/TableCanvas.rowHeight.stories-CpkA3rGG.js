import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{n as o,t as s}from"./storySourceDoc-CZAtbknf.js";import{n as c,t as l}from"./DocStoryTemplate-BDcBcWiN.js";import{i as u,r as d}from"./storiesUtils.TableCanvas-C0hjx49Q.js";import{I as f,L as p,i as m,n as h,r as g,t as _}from"./TableCanvas-DHsWjcVl.js";var v=t({AutoRowHeight:()=>w,AutoRowHeightHuge:()=>z,AutoRowHeightWideTable:()=>P,FlexLayoutCell:()=>O,RowHeight:()=>C,__namedExportsOrder:()=>B,default:()=>x}),y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{i(),c(),u(),s(),h(),p(),m(),y=n(),b=r(),x={title:`Локальные компоненты/TableCanvas/RowHeight`,tags:[`!autodocs`],parameters:{docs:{page:l}},component:d},S=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,C={...o({preCode:S,previewSource:`shown`}),name:`Row height`,render:()=>{let[e]=(0,y.useState)(a),t=(0,y.useMemo)(()=>[{key:`id`,name:`id`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`loremIpsum`,name:`Длинный текст`,width:500,renderCell:({row:e,theme:t})=>(0,b.jsx)(_.Container,{padding:8,children:(0,b.jsx)(_.Container,{children:(0,b.jsx)(_.Text,{font:t.baseFontStyle,lineHeight:1.85,wordWrap:!0,children:e.loremIpsum})})})},{key:`complete`,name:`% Complete`}],[]),[n,r]=(0,y.useState)(500),i=(0,y.useCallback)((e,t)=>{e.id===`loremIpsum`&&r(t)},[]),o=(0,y.useCallback)((e,t)=>{let r=n-32,i=Math.max(1,Math.round(r/11.5)),a=e.loremIpsum.length,o=Math.ceil(a/i),s=Number(f[t.rowSizeName].cell[`padding-block`].slice(0,-2)),c=20*o+s*2;return c>t.rowSizeValue?c:t.rowSizeValue},[n]);return(0,b.jsx)(g,{tableConfig:{containerStyle:{height:700},rowHeight:o,onColumnResize:i},columnConfig:t,rows:e})}},w={...o({preCode:S,previewSource:`shown`}),name:`Auto row height (перенос текста)`,render:()=>{let[e]=(0,y.useState)(a),t=(0,y.useMemo)(()=>[{key:`id`,name:`id`},{key:`task`,name:`Title`},{key:`loremIpsum`,name:`Длинный текст`,width:360,renderCell:({row:e,theme:t})=>(0,b.jsx)(_.Container,{alignItems:`center`,padding:{left:8,right:8},children:(0,b.jsx)(_.Text,{font:t.baseFontStyle,wordWrap:!0,children:e.loremIpsum})})},{key:`short`,name:`Без переноса`,width:160,renderCell:({row:e})=>e.task}],[]);return(0,b.jsx)(g,{tableConfig:{containerStyle:{height:700},rowHeight:`auto`},columnConfig:t,rows:e})}},T={Новая:`default`,"В работе":`accent`,Готово:`positive`},E=[`дизайн`,`frontend`,`релиз`,`backend`,`аналитика`,`тестирование`],D=()=>Array.from({length:60},(e,t)=>({id:String(t+1),title:`Задача ${t+1}: ${`согласовать макет и уточнить требования `.repeat(t%3+1)}`,description:t%4==0?`Короткое описание`:`Подробное описание задачи: что нужно сделать, кого позвать на ревью и какие риски учесть до релиза.`,status:[`Новая`,`В работе`,`Готово`][t%3]??`Новая`,tags:E.slice(0,E.length-t%E.length)})),O={...o({preCode:S,previewSource:`shown`}),name:`Вёрстка ячейки на flex (кнопки, бейджи, перенос, wrap)`,render:()=>{let[e]=(0,y.useState)(D),t=(0,y.useMemo)(()=>[{key:`id`,name:`#`,width:56},{key:`title`,name:`Задача`,width:480,renderCell:({row:e,theme:t})=>(0,b.jsxs)(_.Container,{direction:`column`,justifyContent:`center`,gap:6,padding:{left:8,right:8},style:{width:`100%`},children:[(0,b.jsxs)(_.Container,{direction:`row`,alignItems:`center`,gap:8,style:{width:`100%`},children:[(0,b.jsx)(_.Text,{font:t.baseFontStyle,wordWrap:!0,style:{flexGrow:1,flexShrink:1},children:e.title}),(0,b.jsx)(_.Badge,{text:e.status,view:T[e.status],size:`s`,style:{flexShrink:0}})]}),(0,b.jsx)(_.Text,{font:t.baseFontStyle,color:t.textLight,wordWrap:!0,children:e.description}),(0,b.jsxs)(_.Container,{direction:`row`,alignItems:`center`,gap:8,style:{width:`100%`},children:[(0,b.jsx)(_.Container,{wrap:`wrap`,gap:6,style:{flexGrow:1,flexShrink:1},children:e.tags.map(e=>(0,b.jsx)(_.Badge,{text:e,view:`light`,size:`xs`},e))}),(0,b.jsx)(_.Button,{view:`accent`,size:`xs`,style:{flexShrink:0},onClick:()=>console.debug(`open`,e.id),children:`Открыть`}),(0,b.jsx)(_.Button,{view:`secondary`,size:`xs`,style:{flexShrink:0},onClick:()=>console.debug(`assign`,e.id),children:`Назначить`})]})]})},{key:`status`,name:`Статус`,width:120,renderCell:({row:e})=>e.status}],[]);return(0,b.jsx)(g,{tableConfig:{containerStyle:{height:700},rowHeight:`auto`},columnConfig:t,rows:e})}},k=120,A=[`Цифровизация`,`Стратегическое направление «Розничный бизнес»`,`Развитие корпоративного сегмента и работа с ключевыми клиентами`,`ИТ`],j=[`Центральный аппарат`,`Территориальный банк: Северо-Западный`,`Управление по работе с крупнейшими клиентами и холдингами`],M=()=>Array.from({length:5e3},(e,t)=>({id:t,direction:A[t%A.length]??``,division:j[t%j.length]??``,comment:t%5==0?`Плановое значение пересмотрено после квартального комитета, факт уточняется`:``,values:Array.from({length:k},(e,n)=>(t*7919+n*104729)%1e6)})),N=e=>({row:t,theme:n})=>(0,b.jsx)(_.Container,{alignItems:`center`,padding:{left:8,right:8},children:(0,b.jsx)(_.Text,{font:n.baseFontStyle,wordWrap:!0,children:t[e]})}),P={...o({preCode:S,previewSource:`shown`}),name:`Auto row height: широкая таблица (120 показателей)`,render:()=>{let[e]=(0,y.useState)(M),t=(0,y.useMemo)(()=>[{key:`direction`,name:`Направление`,width:220,renderCell:N(`direction`)},{key:`division`,name:`Подразделение`,width:200,renderCell:N(`division`)},...Array.from({length:k},(e,t)=>({key:`metric${t}`,name:`Показатель ${t+1}`,width:120,renderCell:({row:e})=>(0,b.jsx)(_.Container,{alignItems:`center`,justifyContent:`flex-end`,padding:{left:8,right:8},children:(0,b.jsx)(_.Text,{children:e.values[t]?.toLocaleString(`ru-RU`)})})})),{key:`comment`,name:`Комментарий`,width:240,renderCell:N(`comment`)}],[]);return(0,b.jsx)(g,{tableConfig:{containerStyle:{height:700},rowHeight:`auto`},columnConfig:t,rows:e})}},F=1e6,I=[`Коротко`,`Плановое значение пересмотрено`,`Плановое значение пересмотрено после квартального комитета, факт уточняется`,`Плановое значение пересмотрено после квартального комитета, факт уточняется у подразделения и будет обновлён в следующем отчётном периоде`],L=()=>Array.from({length:F},(e,t)=>({id:t+1})),R=`
// Строка — только id, значения ячеек считаются при отрисовке
const rows = Array.from({ length: 1_000_000 }, (_, index) => ({ id: index + 1 }));

const columnConfig = [
  { key: 'id', name: '№', width: 100 },
  ...Array.from({ length: 999 }, (_, index) => ({
    key: \`c\${index}\`,
    name: \`Колонка \${index + 1}\`,
    width: index % 10 === 0 ? 240 : 110,
    renderCell: ({ row, theme }) => (
      <Canvas.Container alignItems="center" padding={{ left: 8, right: 8 }}>
        {index % 10 === 0 ? (
          <Canvas.Text font={theme.baseFontStyle} wordWrap>
            {TEXTS[(row.id + index) % TEXTS.length]}
          </Canvas.Text>
        ) : (
          <Canvas.Text>{(row.id * 31 + index) % 100_000}</Canvas.Text>
        )}
      </Canvas.Container>
    ),
  })),
];

<TableCanvas tableConfig={{ rowHeight: 'auto' }} columnConfig={columnConfig} rows={rows} />
`,z={...o({code:R,previewSource:`shown`}),name:`Auto row height: 1 000 000 строк × 1000 колонок`,render:()=>{let[e]=(0,y.useState)(L),t=(0,y.useMemo)(()=>[{key:`id`,name:`№`,width:100},...Array.from({length:999},(e,t)=>({key:`c${t}`,name:`Колонка ${t+1}`,width:t%10==0?240:110,renderCell:({row:e,theme:n})=>(0,b.jsx)(_.Container,{alignItems:`center`,padding:{left:8,right:8},children:t%10==0?(0,b.jsx)(_.Text,{font:n.baseFontStyle,wordWrap:!0,children:I[(e.id+t)%I.length]}):(0,b.jsx)(_.Text,{children:(e.id*31+t)%1e5})})}))],[]);return(0,b.jsx)(g,{tableConfig:{containerStyle:{height:700},rowHeight:`auto`},columnConfig:t,rows:e})}},B=[`RowHeight`,`AutoRowHeight`,`FlexLayoutCell`,`AutoRowHeightWideTable`,`AutoRowHeightHuge`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Row height',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'id'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'loremIpsum',
      name: 'Длинный текст',
      width: 500,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container padding={8}>
              <Canvas.Container>
                <Canvas.Text font={theme.baseFontStyle} lineHeight={1.85} wordWrap>
                  {row.loremIpsum}
                </Canvas.Text>
              </Canvas.Container>
            </Canvas.Container>
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);

    // Функция высоты не знает ширину колонки: после ресайза берём её из onColumnResize.
    // Новая функция rowHeight нужна, чтобы таблица пересчитала и смещения строк для прокрутки
    const [loremWidth, setLoremWidth] = useState(500);
    const onColumnResize = useCallback((column: {
      id?: string;
    }, newSize: number) => {
      if (column.id === 'loremIpsum') setLoremWidth(newSize);
    }, []);
    const rowHeight: RowHeightFunc<Row> = useCallback((r, currenRowSize) => {
      const symbolWidth = 11.5;
      const paddingInline = 16;
      const widthOfLoremCol = loremWidth - paddingInline * 2;
      const symbolsInOneLine = Math.max(1, Math.round(widthOfLoremCol / symbolWidth));
      const heightOfLineInitial = 22; // в css
      const heightOfLine = heightOfLineInitial - 2; // скорректированный

      const allSymbols = r.loremIpsum.length;
      const countOfLine = Math.ceil(allSymbols / symbolsInOneLine);
      const paddingBlock = Number(SIZES[currenRowSize.rowSizeName].cell['padding-block'].slice(0, -2));
      const neededHeight = heightOfLine * countOfLine + paddingBlock * 2;
      return neededHeight > currenRowSize.rowSizeValue ? neededHeight : currenRowSize.rowSizeValue;
    }, [loremWidth]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 700
      },
      rowHeight,
      onColumnResize
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Auto row height (перенос текста)',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'id'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'loremIpsum',
      name: 'Длинный текст',
      width: 360,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container alignItems="center" padding={{
        left: 8,
        right: 8
      }}>
              <Canvas.Text font={theme.baseFontStyle} wordWrap>
                {row.loremIpsum}
              </Canvas.Text>
            </Canvas.Container>
    }, {
      key: 'short',
      name: 'Без переноса',
      width: 160,
      renderCell: ({
        row
      }) => row.task
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 700
      },
      rowHeight: 'auto'
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...w.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Вёрстка ячейки на flex (кнопки, бейджи, перенос, wrap)',
  render: () => {
    const [rows] = useState(createTaskRows);
    const columnConfig = useMemo<readonly ColumnConfig<TaskRow>[]>(() => [{
      key: 'id',
      name: '#',
      width: 56
    }, {
      key: 'title',
      name: 'Задача',
      width: 480,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container direction="column" justifyContent="center" gap={6} padding={{
        left: 8,
        right: 8
      }} style={{
        width: '100%'
      }}>
              <Canvas.Container direction="row" alignItems="center" gap={8} style={{
          width: '100%'
        }}>
                <Canvas.Text font={theme.baseFontStyle} wordWrap style={{
            flexGrow: 1,
            flexShrink: 1
          }}>
                  {row.title}
                </Canvas.Text>
                <Canvas.Badge text={row.status} view={STATUS_VIEW[row.status]} size="s" style={{
            flexShrink: 0
          }} />
              </Canvas.Container>
              <Canvas.Text font={theme.baseFontStyle} color={theme.textLight} wordWrap>
                {row.description}
              </Canvas.Text>
              <Canvas.Container direction="row" alignItems="center" gap={8} style={{
          width: '100%'
        }}>
                <Canvas.Container wrap="wrap" gap={6} style={{
            flexGrow: 1,
            flexShrink: 1
          }}>
                  {row.tags.map(tag => <Canvas.Badge key={tag} text={tag} view="light" size="xs" />)}
                </Canvas.Container>
                <Canvas.Button view="accent" size="xs" style={{
            flexShrink: 0
          }}
          // eslint-disable-next-line no-console
          onClick={() => console.debug('open', row.id)}>
                  Открыть
                </Canvas.Button>
                <Canvas.Button view="secondary" size="xs" style={{
            flexShrink: 0
          }}
          // eslint-disable-next-line no-console
          onClick={() => console.debug('assign', row.id)}>
                  Назначить
                </Canvas.Button>
              </Canvas.Container>
            </Canvas.Container>
    }, {
      key: 'status',
      name: 'Статус',
      width: 120,
      renderCell: ({
        row
      }) => row.status
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 700
      },
      rowHeight: 'auto'
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...O.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Auto row height: широкая таблица (120 показателей)',
  render: () => {
    const [rows] = useState(createReportRows);
    const columnConfig = useMemo<readonly ColumnConfig<ReportRow>[]>(() => [{
      key: 'direction',
      name: 'Направление',
      width: 220,
      renderCell: wrappedText('direction')
    }, {
      key: 'division',
      name: 'Подразделение',
      width: 200,
      renderCell: wrappedText('division')
    }, ...Array.from({
      length: REPORT_METRICS
    }, (_, index): ColumnConfig<ReportRow> => ({
      key: \`metric\${index}\`,
      name: \`Показатель \${index + 1}\`,
      width: 120,
      renderCell: ({
        row
      }) => <Canvas.Container alignItems="center" justifyContent="flex-end" padding={{
        left: 8,
        right: 8
      }}>
                <Canvas.Text>
                  {row.values[index]?.toLocaleString('ru-RU')}
                </Canvas.Text>
              </Canvas.Container>
    })),
    // Колонка с переносом в конце таблицы: строки дорастут, когда до неё прокрутят
    {
      key: 'comment',
      name: 'Комментарий',
      width: 240,
      renderCell: wrappedText('comment')
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 700
      },
      rowHeight: 'auto'
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...P.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: hugeRowHeightCode,
    previewSource: 'shown'
  }),
  name: 'Auto row height: 1 000 000 строк × 1000 колонок',
  render: () => {
    const [rows] = useState(createHugeRows);
    const columnConfig = useMemo<readonly ColumnConfig<HugeRow>[]>(() => [{
      key: 'id',
      name: '№',
      width: 100
    }, ...Array.from({
      length: HUGE_COLUMNS - 1
    }, (_, index): ColumnConfig<HugeRow> => ({
      key: \`c\${index}\`,
      name: \`Колонка \${index + 1}\`,
      width: index % 10 === 0 ? 240 : 110,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container alignItems="center" padding={{
        left: 8,
        right: 8
      }}>
                {index % 10 === 0 ? <Canvas.Text font={theme.baseFontStyle} wordWrap>
                    {HUGE_TEXTS[(row.id + index) % HUGE_TEXTS.length]}
                  </Canvas.Text> : <Canvas.Text>{(row.id * 31 + index) % 100_000}</Canvas.Text>}
              </Canvas.Container>
    }))], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 700
      },
      rowHeight: 'auto'
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...z.parameters?.docs?.source},description:{story:`Миллион строк и тысяча колонок: меряются только видимые ячейки`,...z.parameters?.docs?.description}}}})))()}export{V as n,v as t};