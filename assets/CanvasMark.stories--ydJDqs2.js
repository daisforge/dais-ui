import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{i as a,r as o}from"./TextField-Rrw5lipI.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{i as l,n as u,r as d,t as f}from"./TableCanvas-Cv15gQfJ.js";var p=n({Default:()=>y,Huge:()=>O,InLinksAndBadges:()=>C,__namedExportsOrder:()=>k,default:()=>_}),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{c(),u(),l(),a(),m=t(r(),1),h=i(),g=[{id:1,text:`Подсветка фрагмента внутри строки: часть текста выделена пластиной.`},{id:2,text:`Длинный текст с выделенным фрагментом переносится на несколько строк, и пластина ложится на каждую строку, где есть фрагмент.`},{id:3,text:`Без выделения: обычный текст без Canvas.Mark.`}],_={title:`Локальные компоненты/TableCanvas/CanvasElements/CanvasMark`,tags:[`!autodocs`]},v=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

const columnConfig: ColumnConfig[] = [
  {
    key: 'text',
    name: 'Текст',
    width: 420,
    renderCell: ({ row, theme }) => (
      <Canvas.Container alignItems="center" padding={{ left: 8, right: 8 }}>
        <Canvas.Text font={theme.baseFontStyle} wordWrap>
          Подсветка <Canvas.Mark color={theme.tokens.surfaceWarningMinor56}>фрагмента</Canvas.Mark> внутри строки
        </Canvas.Text>
      </Canvas.Container>
    ),
  },
];

<TableCanvas
  tableConfig={{ containerStyle: { height: '320px' }, rowHeight: 'auto' }}
  columnConfig={columnConfig}
  rows={rows}
/>
`,y={name:`Canvas.Mark`,...s({code:v,previewSource:`shown`}),render:()=>{let e=(0,m.useMemo)(()=>[{key:`id`,name:`id`,width:60},{key:`text`,name:`Текст с выделением`,width:420,renderCell:({row:e,theme:t})=>(0,h.jsx)(f.Container,{alignItems:`center`,children:(0,h.jsxs)(f.Text,{font:t.baseFontStyle,wordWrap:!0,children:[e.id===1&&(0,h.jsxs)(h.Fragment,{children:[`Подсветка`,` `,(0,h.jsx)(f.Mark,{color:t.tokens.surfaceWarningMinor56,children:`фрагмента`}),` `,`внутри строки`]}),e.id===2&&(0,h.jsxs)(h.Fragment,{children:[`Длинный текст с`,` `,(0,h.jsx)(f.Mark,{color:t.tokens.surfaceWarningMinor56,children:`выделенным фрагментом`}),` `,`переносится на несколько строк, и пластина ложится на каждую строку, где есть фрагмент.`]}),e.id===3&&e.text]})})}],[]);return(0,h.jsx)(d,{tableConfig:{containerStyle:{height:320},rowHeight:`auto`},columnConfig:e,rows:g})}},b=[{id:1,tribe:`Трайб «Диджитал вкладов»`,report:`Открыть свод`,note:`Вклады и накопительные счета: открытие, пополнение, закрытие.`},{id:2,tribe:`Трайб «Платежи и переводы»`,report:`Открыть отчёт по платежам`,note:`Переводы по номеру телефона и платежи по реквизитам.`},{id:3,tribe:`Трайб «Кредитование МСБ»`,report:`Открыть свод`,note:`Кредиты малому и среднему бизнесу.`}],x=(e,t,n)=>{let r=t.trim().toLowerCase();if(!r)return e;let i=[],a=e.toLowerCase(),o=0;for(let t=a.indexOf(r);t>=0;t=a.indexOf(r,o)){t>o&&i.push(e.slice(o,t));let a=t+r.length;i.push((0,h.jsx)(f.Mark,{color:n,children:e.slice(t,a)},t)),o=a}return i.push(e.slice(o)),i},S=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

// withMarks(text, query, color) оборачивает совпадения в <Canvas.Mark color={color}>

const columnConfig: ColumnConfig[] = [
  {
    key: 'tribe',
    name: 'Бейдж',
    renderCell: ({ row, theme }) => (
      <Canvas.Container alignItems="center" padding={{ left: 8, right: 8 }}>
        {/* разметка — в children */}
        <Canvas.Badge size="s" view="accent" transparent>
          {withMarks(row.tribe, query, theme.tokens.surfaceWarningMinor56)}
        </Canvas.Badge>
      </Canvas.Container>
    ),
  },
  {
    key: 'report',
    name: 'Ссылка',
    renderCell: ({ row, theme }) => (
      <Canvas.Container alignItems="center" padding={{ left: 8, right: 8 }}>
        <Canvas.Link onClick={openReport}>
          {withMarks(row.report, query, theme.tokens.surfaceWarningMinor56)}
        </Canvas.Link>
      </Canvas.Container>
    ),
  },
];

`,C={name:`В ссылках и бейджах`,...s({code:S,previewSource:`shown`}),render:()=>{let[e,t]=(0,m.useState)(`откр`),n=(0,m.useMemo)(()=>[{key:`tribe`,name:`Бейдж`,width:260,renderCell:({row:t,theme:n})=>(0,h.jsx)(f.Container,{alignItems:`center`,padding:{left:8,right:8},children:(0,h.jsx)(f.Badge,{size:`s`,view:`accent`,transparent:!0,children:x(t.tribe,e,n.tokens.surfaceWarningMinor56)})})},{key:`report`,name:`Ссылка`,width:220,renderCell:({row:t,theme:n})=>(0,h.jsx)(f.Container,{alignItems:`center`,padding:{left:8,right:8},children:(0,h.jsx)(f.Link,{children:x(t.report,e,n.tokens.surfaceWarningMinor56)})})},{key:`note`,name:`Ссылка с переносом`,width:240,renderCell:({row:t,theme:n})=>(0,h.jsx)(f.Container,{alignItems:`center`,padding:{left:8,right:8},children:(0,h.jsx)(f.Link,{wordWrap:!0,children:x(t.note,e,n.tokens.surfaceWarningMinor56)})})}],[e]);return(0,h.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16},children:[(0,h.jsx)(`div`,{style:{width:320},children:(0,h.jsx)(o,{size:`s`,label:`Поиск`,labelPlacement:`outer`,placeholder:`Например: откр`,value:e,onChange:e=>t(e.target.value)})}),(0,h.jsx)(d,{tableConfig:{containerStyle:{height:320},rowHeight:`auto`},columnConfig:n,rows:b})]})}},w=1e6,T=[`Открыть свод`,`Отчёт по платежам`,`Вклады и накопительные счета: открытие, пополнение, закрытие`,`Кредиты малому и среднему бизнесу, отчёт за квартал`],E=()=>Array.from({length:w},(e,t)=>({id:t+1})),D=`
// Строка — только id, текст ячейки считается при отрисовке
const rows = Array.from({ length: 1_000_000 }, (_, index) => ({ id: index + 1 }));

const columnConfig = [
  { key: 'id', name: '№', width: 100 },
  ...Array.from({ length: 999 }, (_, index) => ({
    key: \`c\${index}\`,
    name: \`Колонка \${index + 1}\`,
    width: 220,
    renderCell: ({ row, theme }) => (
      <Canvas.Container alignItems="center" padding={{ left: 8, right: 8 }}>
        <Canvas.Text font={theme.baseFontStyle} wordWrap={index % 10 === 0}>
          {withMarks(TEXTS[(row.id + index) % TEXTS.length], query, theme.tokens.surfaceWarningMinor56)}
        </Canvas.Text>
      </Canvas.Container>
    ),
  })),
];

<TableCanvas tableConfig={{ rowHeight: 'auto' }} columnConfig={columnConfig} rows={rows} />
`,O={name:`1 000 000 строк × 1000 колонок`,...s({code:D,previewSource:`shown`}),render:()=>{let[e,t]=(0,m.useState)(`отч`),[n]=(0,m.useState)(E),r=(0,m.useMemo)(()=>[{key:`id`,name:`№`,width:100},...Array.from({length:999},(t,n)=>({key:`c${n}`,name:`Колонка ${n+1}`,width:220,renderCell:({row:t,theme:r})=>(0,h.jsx)(f.Container,{alignItems:`center`,padding:{left:8,right:8},children:(0,h.jsx)(f.Text,{font:r.baseFontStyle,wordWrap:n%10==0,children:x(T[(t.id+n)%T.length]??``,e,r.tokens.surfaceWarningMinor56)})})}))],[e]);return(0,h.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16},children:[(0,h.jsx)(`div`,{style:{width:320},children:(0,h.jsx)(o,{size:`s`,label:`Поиск`,labelPlacement:`outer`,placeholder:`Например: отч`,value:e,onChange:e=>t(e.target.value)})}),(0,h.jsx)(d,{tableConfig:{containerStyle:{height:700},rowHeight:`auto`},columnConfig:r,rows:n})]})}},k=[`Default`,`InLinksAndBadges`,`Huge`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Canvas.Mark',
  ...storySourceDoc({
    code: canvasMarkCode,
    previewSource: 'shown'
  }),
  render: () => {
    const columnConfig = useMemo<readonly ColumnConfig<CanvasMarkRow>[]>(() => [{
      key: 'id',
      name: 'id',
      width: 60
    }, {
      key: 'text',
      name: 'Текст с выделением',
      width: 420,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container alignItems="center">
              <Canvas.Text font={theme.baseFontStyle} wordWrap>
                {row.id === 1 && <>
                    Подсветка{' '}
                    <Canvas.Mark color={theme.tokens.surfaceWarningMinor56}>
                      фрагмента
                    </Canvas.Mark>{' '}
                    внутри строки
                  </>}
                {row.id === 2 && <>
                    Длинный текст с{' '}
                    <Canvas.Mark color={theme.tokens.surfaceWarningMinor56}>
                      выделенным фрагментом
                    </Canvas.Mark>{' '}
                    переносится на несколько строк, и пластина ложится на каждую
                    строку, где есть фрагмент.
                  </>}
                {row.id === 3 && row.text}
              </Canvas.Text>
            </Canvas.Container>
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 320
      },
      rowHeight: 'auto'
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...y.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'В ссылках и бейджах',
  ...storySourceDoc({
    code: inLinksAndBadgesCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [query, setQuery] = useState('откр');
    const columnConfig = useMemo<readonly ColumnConfig<TribeRow>[]>(() => [{
      key: 'tribe',
      name: 'Бейдж',
      width: 260,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container alignItems="center" padding={{
        left: 8,
        right: 8
      }}>
              <Canvas.Badge size="s" view="accent" transparent>
                {withMarks(row.tribe, query, theme.tokens.surfaceWarningMinor56)}
              </Canvas.Badge>
            </Canvas.Container>
    }, {
      key: 'report',
      name: 'Ссылка',
      width: 220,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container alignItems="center" padding={{
        left: 8,
        right: 8
      }}>
              <Canvas.Link>
                {withMarks(row.report, query, theme.tokens.surfaceWarningMinor56)}
              </Canvas.Link>
            </Canvas.Container>
    }, {
      key: 'note',
      name: 'Ссылка с переносом',
      width: 240,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container alignItems="center" padding={{
        left: 8,
        right: 8
      }}>
              <Canvas.Link wordWrap>
                {withMarks(row.note, query, theme.tokens.surfaceWarningMinor56)}
              </Canvas.Link>
            </Canvas.Container>
    }], [query]);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }}>
        <div style={{
        width: 320
      }}>
          <TextField size="s" label="Поиск" labelPlacement="outer" placeholder="Например: откр" value={query} onChange={event => setQuery(event.target.value)} />
        </div>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: 320
        },
        rowHeight: 'auto'
      }} columnConfig={columnConfig} rows={tribeRows} />
      </div>;
  }
}`,...C.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: '1 000 000 строк × 1000 колонок',
  ...storySourceDoc({
    code: hugeCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [query, setQuery] = useState('отч');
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
      width: 220,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container alignItems="center" padding={{
        left: 8,
        right: 8
      }}>
                <Canvas.Text font={theme.baseFontStyle} wordWrap={index % 10 === 0}>
                  {withMarks(HUGE_TEXTS[(row.id + index) % HUGE_TEXTS.length] ?? '', query, theme.tokens.surfaceWarningMinor56)}
                </Canvas.Text>
              </Canvas.Container>
    }))], [query]);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }}>
        <div style={{
        width: 320
      }}>
          <TextField size="s" label="Поиск" labelPlacement="outer" placeholder="Например: отч" value={query} onChange={event => setQuery(event.target.value)} />
        </div>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: 700
        },
        rowHeight: 'auto'
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...O.parameters?.docs?.source},description:{story:`Миллион строк и тысяча колонок с подсветкой: разметка строится только для видимых ячеек`,...O.parameters?.docs?.description}}}})))()}export{A as n,p as t};