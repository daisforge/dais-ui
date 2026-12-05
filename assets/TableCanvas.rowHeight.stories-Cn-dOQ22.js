import{r as a,j as e}from"./react-DYHuXpTF.js";import{c as $}from"./tableData-DKA5H0bF.js";import J from"./DocStoryTemplate-qFnfY3jJ.js";import{s as w}from"./storySourceDoc-DI6d-aYW.js";import{a as K}from"./StoriesUtils-BvTmtUEb.js";import{C as t,T as p,e as Q}from"./TableCanvas-0_T_M0x_.js";const Y={title:"Локальные компоненты/TableCanvas/RowHeight",tags:["!autodocs"],parameters:{docs:{page:J}},component:K},f=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,m={...w({preCode:f,previewSource:"shown"}),name:"Row height",render:()=>{const[r]=a.useState($),n=a.useMemo(()=>[{key:"id",name:"id"},{key:"task",name:"Title"},{key:"priority",name:"Priority"},{key:"loremIpsum",name:"Длинный текст",width:500,renderCell:({row:d,theme:s})=>e.jsx(t.Container,{padding:8,children:e.jsx(t.Container,{children:e.jsx(t.Text,{font:s.baseFontStyle,lineHeight:1.85,wordWrap:!0,children:d.loremIpsum})})})},{key:"complete",name:"% Complete"}],[]),[u,o]=a.useState(500),i=a.useCallback((d,s)=>{d.id==="loremIpsum"&&o(s)},[]),l=a.useCallback((d,s)=>{const N=u-32,V=Math.max(1,Math.round(N/11.5)),X=22-2,P=d.loremIpsum.length,Z=Math.ceil(P/V),q=Number(Q[s.rowSizeName].cell["padding-block"].slice(0,-2)),S=X*Z+q*2;return S>s.rowSizeValue?S:s.rowSizeValue},[u]);return e.jsx(p,{tableConfig:{containerStyle:{height:700},rowHeight:l,onColumnResize:i},columnConfig:n,rows:r})}},h={...w({preCode:f,previewSource:"shown"}),name:"Auto row height (перенос текста)",render:()=>{const[r]=a.useState($),n=a.useMemo(()=>[{key:"id",name:"id"},{key:"task",name:"Title"},{key:"loremIpsum",name:"Длинный текст",width:360,renderCell:({row:u,theme:o})=>e.jsx(t.Container,{alignItems:"center",padding:{left:8,right:8},children:e.jsx(t.Text,{font:o.baseFontStyle,wordWrap:!0,children:u.loremIpsum})})},{key:"short",name:"Без переноса",width:160,renderCell:({row:u})=>u.task}],[]);return e.jsx(p,{tableConfig:{containerStyle:{height:700},rowHeight:"auto"},columnConfig:n,rows:r})}},ee={Новая:"default","В работе":"accent",Готово:"positive"},y=["дизайн","frontend","релиз","backend","аналитика","тестирование"],ne=()=>Array.from({length:60},(r,n)=>({id:String(n+1),title:`Задача ${n+1}: ${"согласовать макет и уточнить требования ".repeat(n%3+1)}`,description:n%4===0?"Короткое описание":"Подробное описание задачи: что нужно сделать, кого позвать на ревью и какие риски учесть до релиза.",status:["Новая","В работе","Готово"][n%3]??"Новая",tags:y.slice(0,y.length-n%y.length)})),g={...w({preCode:f,previewSource:"shown"}),name:"Вёрстка ячейки на flex (кнопки, бейджи, перенос, wrap)",render:()=>{const[r]=a.useState(ne),n=a.useMemo(()=>[{key:"id",name:"#",width:56},{key:"title",name:"Задача",width:480,renderCell:({row:u,theme:o})=>e.jsxs(t.Container,{direction:"column",justifyContent:"center",gap:6,padding:{left:8,right:8},style:{width:"100%"},children:[e.jsxs(t.Container,{direction:"row",alignItems:"center",gap:8,style:{width:"100%"},children:[e.jsx(t.Text,{font:o.baseFontStyle,wordWrap:!0,style:{flexGrow:1,flexShrink:1},children:u.title}),e.jsx(t.Badge,{text:u.status,view:ee[u.status],size:"s",style:{flexShrink:0}})]}),e.jsx(t.Text,{font:o.baseFontStyle,color:o.textLight,wordWrap:!0,children:u.description}),e.jsxs(t.Container,{direction:"row",alignItems:"center",gap:8,style:{width:"100%"},children:[e.jsx(t.Container,{wrap:"wrap",gap:6,style:{flexGrow:1,flexShrink:1},children:u.tags.map(i=>e.jsx(t.Badge,{text:i,view:"light",size:"xs"},i))}),e.jsx(t.Button,{view:"accent",size:"xs",style:{flexShrink:0},onClick:()=>console.debug("open",u.id),children:"Открыть"}),e.jsx(t.Button,{view:"secondary",size:"xs",style:{flexShrink:0},onClick:()=>console.debug("assign",u.id),children:"Назначить"})]})]})},{key:"status",name:"Статус",width:120,renderCell:({row:u})=>u.status}],[]);return e.jsx(p,{tableConfig:{containerStyle:{height:700},rowHeight:"auto"},columnConfig:n,rows:r})}},G=120,v=["Цифровизация","Стратегическое направление «Розничный бизнес»","Развитие корпоративного сегмента и работа с ключевыми клиентами","ИТ"],T=["Центральный аппарат","Территориальный банк: Северо-Западный","Управление по работе с крупнейшими клиентами и холдингами"],te=()=>Array.from({length:5e3},(r,n)=>({id:n,direction:v[n%v.length]??"",division:T[n%T.length]??"",comment:n%5===0?"Плановое значение пересмотрено после квартального комитета, факт уточняется":"",values:Array.from({length:G},(u,o)=>(n*7919+o*104729)%1e6)})),x=r=>({row:n,theme:u})=>e.jsx(t.Container,{alignItems:"center",padding:{left:8,right:8},children:e.jsx(t.Text,{font:u.baseFontStyle,wordWrap:!0,children:n[r]})}),C={...w({preCode:f,previewSource:"shown"}),name:"Auto row height: широкая таблица (120 показателей)",render:()=>{const[r]=a.useState(te),n=a.useMemo(()=>[{key:"direction",name:"Направление",width:220,renderCell:x("direction")},{key:"division",name:"Подразделение",width:200,renderCell:x("division")},...Array.from({length:G},(u,o)=>({key:`metric${o}`,name:`Показатель ${o+1}`,width:120,renderCell:({row:i})=>{var l;return e.jsx(t.Container,{alignItems:"center",justifyContent:"flex-end",padding:{left:8,right:8},children:e.jsx(t.Text,{children:(l=i.values[o])==null?void 0:l.toLocaleString("ru-RU")})})}})),{key:"comment",name:"Комментарий",width:240,renderCell:x("comment")}],[]);return e.jsx(p,{tableConfig:{containerStyle:{height:700},rowHeight:"auto"},columnConfig:n,rows:r})}},ue=1e6,oe=1e3,k=["Коротко","Плановое значение пересмотрено","Плановое значение пересмотрено после квартального комитета, факт уточняется","Плановое значение пересмотрено после квартального комитета, факт уточняется у подразделения и будет обновлён в следующем отчётном периоде"],re=()=>Array.from({length:ue},(r,n)=>({id:n+1})),ae=`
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
`,c={...w({code:ae,previewSource:"shown"}),name:"Auto row height: 1 000 000 строк × 1000 колонок",render:()=>{const[r]=a.useState(re),n=a.useMemo(()=>[{key:"id",name:"№",width:100},...Array.from({length:oe-1},(u,o)=>({key:`c${o}`,name:`Колонка ${o+1}`,width:o%10===0?240:110,renderCell:({row:i,theme:l})=>e.jsx(t.Container,{alignItems:"center",padding:{left:8,right:8},children:o%10===0?e.jsx(t.Text,{font:l.baseFontStyle,wordWrap:!0,children:k[(i.id+o)%k.length]}):e.jsx(t.Text,{children:(i.id*31+o)%1e5})})}))],[]);return e.jsx(p,{tableConfig:{containerStyle:{height:700},rowHeight:"auto"},columnConfig:n,rows:r})}};var E,b,A;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(A=(b=m.parameters)==null?void 0:b.docs)==null?void 0:A.source}}};var R,I,D;h.parameters={...h.parameters,docs:{...(R=h.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(D=(I=h.parameters)==null?void 0:I.docs)==null?void 0:D.source}}};var H,B,F;g.parameters={...g.parameters,docs:{...(H=g.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(F=(B=g.parameters)==null?void 0:B.docs)==null?void 0:F.source}}};var j,_,W;C.parameters={...C.parameters,docs:{...(j=C.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(W=(_=C.parameters)==null?void 0:_.docs)==null?void 0:W.source}}};var L,O,z,M,U;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(z=(O=c.parameters)==null?void 0:O.docs)==null?void 0:z.source},description:{story:"Миллион строк и тысяча колонок: меряются только видимые ячейки",...(U=(M=c.parameters)==null?void 0:M.docs)==null?void 0:U.description}}};const ie=["RowHeight","AutoRowHeight","FlexLayoutCell","AutoRowHeightWideTable","AutoRowHeightHuge"],pe=Object.freeze(Object.defineProperty({__proto__:null,AutoRowHeight:h,AutoRowHeightHuge:c,AutoRowHeightWideTable:C,FlexLayoutCell:g,RowHeight:m,__namedExportsOrder:ie,default:Y},Symbol.toStringTag,{value:"Module"}));export{pe as T};
