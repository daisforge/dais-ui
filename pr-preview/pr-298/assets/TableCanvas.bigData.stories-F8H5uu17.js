import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Aa as i,Bi as a,Fn as o,Pn as s,Vi as c,ka as l}from"./@salutejs/sdds-finai-BoTrrmK8.js";import{i as u,r as d}from"./TextField-DHC0oMM6.js";import{i as f,n as p,r as m,t as h}from"./TableCanvas-_ivZxqtv.js";import{n as g,t as _}from"./StoryHint-CVqxGVHy.js";function v(e,t){let n=Math.max(1,Math.round(e/j)),r=0,i=0,a=[],o=[];for(let e=0;e<O;e+=1){let s=`Дивизион ${e+1}`,c=[];for(let a=0;a<k;a+=1){let l=`Управление ${a+1}`,u=[];for(let c=0;c<A;c+=1){let d=`Команда ${c+1}`,f=[];for(let e=0;e<n;e+=1){let e=5e5+r*37%20*5e4,n=`${D[r%D.length]} ${r+1}`,a=Math.round(e*(.6+r*13%40/100));t?f.push({id:`e${r}`,employee:n,plan:e,fact:a}):o.push({id:`e${r}`,employee:n,plan:e,fact:a,division:s,unit:l,team:d}),r+=1,i+=1}t&&u.push({id:`d${e}u${a}t${c}`,team:d,subRows:f})}t&&c.push({id:`d${e}u${a}`,unit:l,subRows:u})}t&&a.push({id:`d${e}`,division:s,subRows:c})}return{rows:t?a:o,leaves:i}}function y(e){let t=0x811c9dc5;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function b(e,t){return(y(e)^Math.imul(t+1,0x9e3779b1))%1e3}function x(e){return e>750?`accent`:e>500?`warning`:e>250?`dark`:`negative`}function S(e,t,n,r,i){let a=n?{error:{value:e=>(e.fact??0)<(e.plan??0)*.7}}:{},o=[{key:`division`,name:`Дивизион`,width:150},{key:`unit`,name:`Управление`,width:150},{key:`team`,name:`Команда`,width:140},{key:`employee`,name:`Сотрудник`,width:180},{key:`plan`,name:`План`,width:120,contentFormat:`number`,...n&&{editingCell:{component:`inputNumber`}},...r&&{sortingType:`numberSort`,filtering:{component:`input`,keyInFilterState:`plan`,valueInRow:e=>String(e.plan??``),filter:`startWith`}}},{key:`fact`,name:`Факт`,width:120,contentFormat:`number`,...n&&{editingCell:{component:`inputNumber`,...a}},...r&&{sortingType:`numberSort`,filtering:{component:`input`,keyInFilterState:`fact`,valueInRow:e=>String(e.fact??``),filter:`startWith`}}}],s=Array.from({length:e},(e,a)=>{let o={key:`m${a}`,name:`M${a+1}`,width:84,...r&&{sortingType:`numberSort`},...n&&i&&{editingCell:{component:`inputString`,editable:!1,error:{value:e=>P(e.id,a),tooltip:e=>`Значение ${b(e.id,a)} ниже порога ${N}`}}}};if(!t)return o.renderCell=({row:e})=>(0,T.jsx)(h.Text,{children:e?.id?String(b(e.id,a)):``}),o;let s=a%4;return o.renderCell=s===0?({row:e})=>(0,T.jsx)(h.Container,{justifyContent:`center`,alignItems:`center`,children:(0,T.jsx)(h.Text,{children:e?.id?String(b(e.id,a)):``})}):s===1?({row:e})=>{let t=e?.id?b(e.id,a):0;return(0,T.jsx)(h.Container,{justifyContent:`center`,alignItems:`center`,children:(0,T.jsx)(h.Badge,{pilled:!0,view:x(t),text:String(t)})})}:s===2?({row:e,theme:t})=>(0,T.jsx)(h.Container,{justifyContent:`flex-end`,alignItems:`center`,padding:{right:t.cellHorizontalPadding},children:(0,T.jsx)(h.Text,{children:e?.id?`${b(e.id,a)%100}%`:``})}):({row:e,theme:t})=>(0,T.jsx)(h.Container,{justifyContent:`flex-start`,alignItems:`center`,padding:{left:t.cellHorizontalPadding},children:(0,T.jsx)(h.Text,{children:e?.id?`метка`:``})}),o});return[...o,...s]}function C({commitsRef:e}){let[t,n]=(0,w.useState)({fps:0,commits:0,avgMs:0,maxMs:0});return(0,w.useEffect)(()=>{let t=0,r=0,i=()=>{t+=1,r=requestAnimationFrame(i)};r=requestAnimationFrame(i);let a=setInterval(()=>{let r=e.current;e.current=[];let i=r.reduce((e,t)=>e+t,0);n({fps:t,commits:r.length,avgMs:r.length?Math.round(i/r.length*10)/10:0,maxMs:r.length?Math.round(Math.max(...r)*10)/10:0}),t=0},1e3);return()=>{cancelAnimationFrame(r),clearInterval(a)}},[e]),(0,T.jsxs)(`span`,{style:{fontFamily:`monospace`,padding:`4px 10px`,borderRadius:6,background:t.fps<40?`#ffe0e0`:`#e6f4ea`},children:[`FPS: `,(0,T.jsx)(`b`,{children:t.fps}),` · коммитов/с: `,(0,T.jsx)(`b`,{children:t.commits}),` · коммит сред: `,(0,T.jsxs)(`b`,{children:[t.avgMs,` мс`]}),` · макс: `,(0,T.jsxs)(`b`,{children:[t.maxMs,` мс`]})]})}var w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{g(),i(),c(),o(),p(),f(),u(),w=t(n(),1),T=r(),E={title:`Organisms/TableCanvas/CellsMerging`,tags:[`!autodocs`],parameters:{docs:{description:{component:`Большой набор данных: до 1500 колонок и миллиона строк. Пример для проверки
производительности таблицы (выделение, скролл, сайдбар, редактирование) и
поведения фич на масштабе. Переключатели:

- «объединение»: строки как дерево subRows с merged-колонками иерархии
  либо плоский список без subRows вообще;
- «тяжёлые ячейки»: renderCell с Canvas.Badge и контейнерами либо
  максимально дешёвый Canvas.Text;
- «редактирование»: режим редактирования с error-правилом на колонке Факт;
- «ошибки в M-колонках»: error-правило с тултипом на каждой колонке
  показателей, чтобы нагрузить обход строк по всем колонкам;
- «столбец-индикатор»: служебный столбец rowErrors со счётчиком ошибок;
- «ошибка всей строки»: часть строк помечена целиком через isErrorRow.

Поверх таблицы HUD с метриками производительности (описание метрик — на
самой странице стори).`}}}},D=[`Иванов`,`Петрова`,`Сидоров`,`Кузнецова`,`Смирнов`,`Попова`,`Волков`,`Морозова`],O=20,k=10,A=5,j=1e3,M={plan:``,fact:``},N=100,P=(e,t)=>Math.abs(b(e,t))<N,F=e=>e.toLocaleString(`ru-RU`),I={name:`Большой набор данных (строки × колонки)`,render:()=>{let[e,t]=(0,w.useState)(1e3),[n,r]=(0,w.useState)(`50000`),[i,o]=(0,w.useState)(5e4),[c,u]=(0,w.useState)(!0),[f,p]=(0,w.useState)(!0),[h,g]=(0,w.useState)(!1),[b,x]=(0,w.useState)(!1),[E,D]=(0,w.useState)(!1),[O,k]=(0,w.useState)(!1),[A,j]=(0,w.useState)(!1),N=(0,w.useState)(M),P=(0,w.useState)([]),[I,L]=(0,w.useState)(null),R=(0,w.useRef)([]),z=(0,w.useCallback)((e,t,n)=>{R.current.push(n)},[]),{rows:B,leaves:V}=(0,w.useMemo)(()=>v(i,c),[i,c]);(0,w.useEffect)(()=>{L(null)},[B]);let H=I??B,U=(0,w.useMemo)(()=>S(e,f,h,A,b),[e,f,h,A,b]),W=(0,w.useMemo)(()=>({containerStyle:{height:`70vh`},rowMarkers:{startIndex:1},rowSize:{showInControl:!0,default:`big`},resizableColumn:!0,columnsControl:{enable:!0,pinning:!0},...c?{subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id,view:`merged`,mergedColumns:[`division`,`unit`,`team`]}}:{},...h?{editing:{emptyCellPlaceholder:!0,onRowsChange:e=>L(e),rowKeyGetter:e=>e.id,defaultEnabled:!0,...(E||O)&&{rowErrors:{indicatorColumn:E,...O&&{isErrorRow:e=>y(e.id)%10==0,tooltip:({isErrorRow:e,errorCellsCount:t})=>e?`Строка помечена целиком`:`Ошибок в строке: ${t}`}}}}}:{},...A?{sorting:{state:P},filtering:{state:N,clearedValue:M}}:{}}),[c,h,E,O,A,P,N]);return(0,T.jsxs)(`div`,{children:[(0,T.jsx)(_,{children:`Пример на большом наборе данных: настройте число колонок и строк, включите нужные режимы и проверяйте выделение, скролл, сайдбар и редактирование. HUD справа показывает метрики производительности: FPS — кадров в секунду (ниже 40 подсвечивается красным); «коммитов/с» — сколько раз в секунду React перерендерил таблицу (при протяжке выделения каждый шаг мыши даёт один коммит); «коммит сред/макс» — среднее и максимальное время одного такого перерендера в миллисекундах, то есть цена реакции таблицы на одно действие.`}),(0,T.jsxs)(`div`,{style:{display:`flex`,gap:24,alignItems:`center`,flexWrap:`wrap`,padding:`8px 4px 12px`,fontSize:13},children:[(0,T.jsxs)(`span`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[`Колонок: `,(0,T.jsx)(`b`,{style:{minWidth:42},children:e}),(0,T.jsx)(`div`,{style:{width:220},children:(0,T.jsx)(s,{value:e,min:1,max:1500,onChangeCommitted:e=>t(e)})})]}),(0,T.jsxs)(`span`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[`Строк:`,(0,T.jsx)(`div`,{style:{width:130},children:(0,T.jsx)(d,{value:n,type:`number`,size:`s`,onChange:e=>r(e.target.value)})}),(0,T.jsx)(l,{size:`s`,view:`secondary`,onClick:()=>o(Math.max(1,Number(n)||1)),children:`Построить`}),(0,T.jsxs)(`span`,{style:{opacity:.75},children:[`(листьев: `,(0,T.jsx)(`b`,{children:F(V)}),`)`]})]}),(0,T.jsx)(a,{label:`объединение (subRows merged)`,checked:c,onChange:e=>u(e.target.checked)}),(0,T.jsx)(a,{label:`тяжёлые ячейки (Canvas.Badge)`,checked:f,onChange:e=>p(e.target.checked)}),(0,T.jsx)(a,{label:`редактирование (error-ячейки)`,checked:h,onChange:e=>g(e.target.checked)}),(0,T.jsx)(a,{label:`ошибки в M-колонках (с тултипом)`,checked:b,disabled:!h,onChange:e=>x(e.target.checked)}),(0,T.jsx)(a,{label:`столбец-индикатор (rowErrors)`,checked:E,disabled:!h,onChange:e=>D(e.target.checked)}),(0,T.jsx)(a,{label:`ошибка всей строки (каждая 10-я)`,checked:O,disabled:!h,onChange:e=>k(e.target.checked)}),(0,T.jsx)(a,{label:`сортировка и фильтр в шапке`,checked:A,onChange:e=>j(e.target.checked)}),(0,T.jsx)(C,{commitsRef:R})]}),(0,T.jsx)(w.Profiler,{id:`big-data-table`,onRender:z,children:(0,T.jsx)(m,{tableConfig:W,columnConfig:U,rows:H})})]})}},L=[`BigDataExample`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Большой набор данных (строки × колонки)',
  render: () => {
    const [cols, setCols] = useState(1000);
    const [rowInput, setRowInput] = useState('50000');
    const [rowTarget, setRowTarget] = useState(50000);
    const [withMerge, setWithMerge] = useState(true);
    const [heavyCells, setHeavyCells] = useState(true);
    const [withEditing, setWithEditing] = useState(false);
    const [withMeasureErrors, setWithMeasureErrors] = useState(false);
    const [withRowErrorsColumn, setWithRowErrorsColumn] = useState(false);
    const [withWholeRowErrors, setWithWholeRowErrors] = useState(false);
    const [withHeaderButtons, setWithHeaderButtons] = useState(false);
    const filteringStateAndSetter = useState(CLEARED_FILTERS);
    const sortingStateAndSetter = useState<readonly SortColumn[]>([]);
    // Правки пользователя поверх сгенерированных данных (режим редактирования).
    const [editedRows, setEditedRows] = useState<Node[] | null>(null);
    const commitsRef = useRef<number[]>([]);
    const onRender = useCallback((_id: string, _phase: string, actualDuration: number) => {
      commitsRef.current.push(actualDuration);
    }, []);
    const {
      rows: builtRows,
      leaves
    } = useMemo(() => buildData(rowTarget, withMerge), [rowTarget, withMerge]);
    useEffect(() => {
      setEditedRows(null);
    }, [builtRows]);
    const dataRows = editedRows ?? builtRows;
    const columns = useMemo(() => buildColumns(cols, heavyCells, withEditing, withHeaderButtons, withMeasureErrors), [cols, heavyCells, withEditing, withHeaderButtons, withMeasureErrors]);
    const tableConfig = useMemo(() => ({
      containerStyle: {
        height: '70vh'
      },
      rowMarkers: {
        startIndex: 1
      },
      // Размер строки переключается в настройках таблицы (шестерёнка справа):
      // от него зависят высота строк, ширина служебных колонок и размер иконки
      // индикатора ошибок.
      rowSize: {
        showInControl: true,
        default: 'big' as const
      },
      resizableColumn: true,
      columnsControl: {
        enable: true,
        pinning: true
      },
      ...(withMerge ? {
        subRows: {
          getSubRows: (row: Node) => row?.subRows,
          rowKeyGetter: (row: Node) => row.id,
          view: 'merged' as const,
          mergedColumns: ['division', 'unit', 'team']
        }
      } : {}),
      ...(withEditing ? {
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: (next: Node[]) => setEditedRows(next),
          rowKeyGetter: (r: Node) => r.id,
          defaultEnabled: true,
          ...((withRowErrorsColumn || withWholeRowErrors) && {
            rowErrors: {
              indicatorColumn: withRowErrorsColumn,
              ...(withWholeRowErrors && {
                // Каждая десятая строка помечена целиком.
                isErrorRow: (r: Node) => hashStr(r.id) % 10 === 0,
                tooltip: ({
                  isErrorRow,
                  errorCellsCount
                }: {
                  isErrorRow: boolean;
                  errorCellsCount: number;
                }) => isErrorRow ? 'Строка помечена целиком' : \`Ошибок в строке: \${errorCellsCount}\`
              })
            }
          })
        }
      } : {}),
      ...(withHeaderButtons ? {
        sorting: {
          state: sortingStateAndSetter
        },
        filtering: {
          state: filteringStateAndSetter,
          clearedValue: CLEARED_FILTERS
        }
      } : {})
    }), [withMerge, withEditing, withRowErrorsColumn, withWholeRowErrors, withHeaderButtons, sortingStateAndSetter, filteringStateAndSetter]);
    return <div>
        <StoryHint>
          Пример на большом наборе данных: настройте число колонок и строк,
          включите нужные режимы и проверяйте выделение, скролл, сайдбар и
          редактирование. HUD справа показывает метрики производительности: FPS
          — кадров в секунду (ниже 40 подсвечивается красным); «коммитов/с» —
          сколько раз в секунду React перерендерил таблицу (при протяжке
          выделения каждый шаг мыши даёт один коммит); «коммит сред/макс» —
          среднее и максимальное время одного такого перерендера в
          миллисекундах, то есть цена реакции таблицы на одно действие.
        </StoryHint>

        <div style={{
        display: 'flex',
        gap: 24,
        alignItems: 'center',
        flexWrap: 'wrap',
        padding: '8px 4px 12px',
        fontSize: 13
      }}>
          <span style={{
          display: 'flex',
          gap: 8,
          alignItems: 'center'
        }}>
            Колонок: <b style={{
            minWidth: 42
          }}>{cols}</b>
            <div style={{
            width: 220
          }}>
              <Slider value={cols} min={1} max={1500} onChangeCommitted={value => setCols(value)} />
            </div>
          </span>

          <span style={{
          display: 'flex',
          gap: 8,
          alignItems: 'center'
        }}>
            Строк:
            <div style={{
            width: 130
          }}>
              <TextField value={rowInput} type="number" size="s" onChange={e => setRowInput(e.target.value)} />
            </div>
            <Button size="s" view="secondary" onClick={() => setRowTarget(Math.max(1, Number(rowInput) || 1))}>
              Построить
            </Button>
            <span style={{
            opacity: 0.75
          }}>
              (листьев: <b>{fmt(leaves)}</b>)
            </span>
          </span>

          <Checkbox label="объединение (subRows merged)" checked={withMerge} onChange={e => setWithMerge(e.target.checked)} />

          <Checkbox label="тяжёлые ячейки (Canvas.Badge)" checked={heavyCells} onChange={e => setHeavyCells(e.target.checked)} />

          <Checkbox label="редактирование (error-ячейки)" checked={withEditing} onChange={e => setWithEditing(e.target.checked)} />

          <Checkbox label="ошибки в M-колонках (с тултипом)" checked={withMeasureErrors} disabled={!withEditing} onChange={e => setWithMeasureErrors(e.target.checked)} />

          <Checkbox label="столбец-индикатор (rowErrors)" checked={withRowErrorsColumn} disabled={!withEditing} onChange={e => setWithRowErrorsColumn(e.target.checked)} />

          <Checkbox label="ошибка всей строки (каждая 10-я)" checked={withWholeRowErrors} disabled={!withEditing} onChange={e => setWithWholeRowErrors(e.target.checked)} />

          <Checkbox label="сортировка и фильтр в шапке" checked={withHeaderButtons} onChange={e => setWithHeaderButtons(e.target.checked)} />

          <PerfHudBadge commitsRef={commitsRef} />
        </div>

        <Profiler id="big-data-table" onRender={onRender}>
          <TableCanvas tableConfig={tableConfig} columnConfig={columns} rows={dataRows as Node[]} />
        </Profiler>
      </div>;
  }
}`,...I.parameters?.docs?.source}}}})))()}R();export{I as BigDataExample,L as __namedExportsOrder,E as default};