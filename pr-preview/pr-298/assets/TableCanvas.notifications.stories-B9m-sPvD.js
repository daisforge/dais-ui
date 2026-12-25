import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{n as o,t as s}from"./storySourceDoc-CZAtbknf.js";import{n as c,t as l}from"./DocStoryTemplate-r8_qCZeF.js";import{i as u,r as d}from"./TableCanvas-_ivZxqtv.js";import{n as f,t as p}from"./StoryHint-CVqxGVHy.js";var m=t({Notifications:()=>b,__namedExportsOrder:()=>x,default:()=>_}),h,g,_,v,y,b,x;function S(){return(S=e((()=>{i(),c(),f(),s(),u(),h=n(),g=r(),_={title:`Organisms/TableCanvas/Notifications`,tags:[`!autodocs`],parameters:{docs:{page:l}}},v=[{key:`id`,name:`ID (readonly)`,width:120},{key:`task`,name:`Задача`,width:260,editingCell:{editable:!0,component:`inputString`}},{key:`priority`,name:`Приоритет`,width:160,editingCell:{editable:!0,component:`inputString`}},{key:`complete`,name:`% (число)`,width:140,editingCell:{editable:!0,component:`inputNumber`}}],y={error:`#d64545`,warning:`#c98a00`,info:`#3b7dd8`},b={name:`Подписка на события (onNotification)`,...o({previewSource:`shown`}),render:()=>{let[e,t]=(0,h.useState)(a),n=(0,h.useMemo)(()=>v,[]),[r,i]=(0,h.useState)([]);return(0,g.jsxs)(`div`,{children:[(0,g.jsxs)(p,{children:[`Режим `,(0,g.jsx)(`b`,{children:`multi-range-cell`}),`. Как спровоцировать события:`,(0,g.jsx)(`br`,{}),`• `,(0,g.jsx)(`b`,{children:`copy / multi-range-scattered`}),` — Ctrl-выдели ячейки в РАЗНЫХ строках и колонках → Ctrl+C.`,(0,g.jsx)(`br`,{}),`• `,(0,g.jsx)(`b`,{children:`paste / multi-range-scattered`}),` — тот же 2D-выбор → Ctrl+V.`,(0,g.jsx)(`br`,{}),`• `,(0,g.jsx)(`b`,{children:`paste / readonly-abort`}),` — вставь в диапазон, задевающий колонку ID.`,(0,g.jsx)(`br`,{}),`• `,(0,g.jsx)(`b`,{children:`paste / overflow-abort`}),` — вставь большой блок у нижнего/правого края.`,(0,g.jsx)(`br`,{}),`• `,(0,g.jsx)(`b`,{children:`paste / validation-skipped`}),` — вставь текст в колонку «% (число)».`,(0,g.jsx)(`br`,{}),`• `,(0,g.jsx)(`b`,{children:`fill / readonly-abort`}),`, `,(0,g.jsx)(`b`,{children:`fill / validation-skipped`}),`— то же протаскиванием fill-handle.`]}),(0,g.jsxs)(`div`,{style:{display:`flex`,gap:16},children:[(0,g.jsx)(`div`,{style:{flex:1,minWidth:0},children:(0,g.jsx)(d,{tableConfig:{containerStyle:{height:`520px`},cellsSelection:{mode:`multi-range-cell`},rowMarkers:{startIndex:1},cellTransfer:{enabled:!0,paste:{readonlyBehavior:`abort`,overflowBehavior:`abort`}},editing:{emptyCellPlaceholder:!0,onRowsChange:t,rowKeyGetter:e=>`${e.id}`,defaultEnabled:!0},notifications:{onNotification:e=>i(t=>[e,...t].slice(0,20))}},columnConfig:n,rows:e})}),(0,g.jsxs)(`div`,{style:{width:340,fontSize:12},children:[(0,g.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:8},children:[(0,g.jsxs)(`b`,{children:[`Полученные события (`,r.length,`)`]}),(0,g.jsx)(`button`,{type:`button`,onClick:()=>i([]),style:{padding:`4px 10px`,borderRadius:8,border:`1px solid #c7d2e0`,background:`#fff`,cursor:`pointer`},children:`Очистить`})]}),r.length===0&&(0,g.jsx)(`div`,{style:{color:`#8893a5`},children:`Пока пусто`}),r.map((e,t)=>(0,g.jsxs)(`div`,{style:{borderLeft:`3px solid ${y[e.level]}`,padding:`6px 10px`,marginBottom:6,background:`#fafbfc`},children:[(0,g.jsxs)(`div`,{style:{color:y[e.level],fontWeight:600},children:[e.type,` · `,e.code,` · `,e.level]}),(0,g.jsx)(`div`,{style:{color:`#556`},children:e.message})]},t))]})]})]})}},x=[`Notifications`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Подписка на события (onNotification)',
  ...storySourceDoc({
    previewSource: 'shown'
  }),
  render: () => {
    const [rows, setRows] = useState(createRows);
    const columnConfig = useMemo(() => COLUMNS, []);
    const [log, setLog] = useState<TableNotification[]>([]);
    return <div>
        <StoryHint>
          Режим <b>multi-range-cell</b>. Как спровоцировать события:
          <br />• <b>copy / multi-range-scattered</b> — Ctrl-выдели ячейки в
          РАЗНЫХ строках и колонках → Ctrl+C.
          <br />• <b>paste / multi-range-scattered</b> — тот же 2D-выбор →
          Ctrl+V.
          <br />• <b>paste / readonly-abort</b> — вставь в диапазон, задевающий
          колонку ID.
          <br />• <b>paste / overflow-abort</b> — вставь большой блок у
          нижнего/правого края.
          <br />• <b>paste / validation-skipped</b> — вставь текст в колонку «%
          (число)».
          <br />• <b>fill / readonly-abort</b>, <b>fill / validation-skipped</b>
          — то же протаскиванием fill-handle.
        </StoryHint>

        <div style={{
        display: 'flex',
        gap: 16
      }}>
          <div style={{
          flex: 1,
          minWidth: 0
        }}>
            <TableCanvas tableConfig={{
            containerStyle: {
              height: '520px'
            },
            cellsSelection: {
              mode: 'multi-range-cell'
            },
            rowMarkers: {
              startIndex: 1
            },
            cellTransfer: {
              enabled: true,
              paste: {
                readonlyBehavior: 'abort',
                overflowBehavior: 'abort'
              }
            },
            editing: {
              emptyCellPlaceholder: true,
              onRowsChange: setRows,
              rowKeyGetter: r => \`\${r.id}\`,
              defaultEnabled: true
            },
            notifications: {
              onNotification: event => setLog(prev => [event, ...prev].slice(0, 20))
            }
          }} columnConfig={columnConfig} rows={rows} />
          </div>

          <div style={{
          width: 340,
          fontSize: 12
        }}>
            <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8
          }}>
              <b>Полученные события ({log.length})</b>
              <button type="button" onClick={() => setLog([])} style={{
              padding: '4px 10px',
              borderRadius: 8,
              border: '1px solid #c7d2e0',
              background: '#fff',
              cursor: 'pointer'
            }}>
                Очистить
              </button>
            </div>
            {log.length === 0 && <div style={{
            color: '#8893a5'
          }}>Пока пусто</div>}
            {log.map((event, i) => <div key={i} style={{
            borderLeft: \`3px solid \${LEVEL_COLOR[event.level]}\`,
            padding: '6px 10px',
            marginBottom: 6,
            background: '#fafbfc'
          }}>
                <div style={{
              color: LEVEL_COLOR[event.level],
              fontWeight: 600
            }}>
                  {event.type} · {event.code} · {event.level}
                </div>
                <div style={{
              color: '#556'
            }}>{event.message}</div>
              </div>)}
          </div>
        </div>
      </div>;
  }
}`,...b.parameters?.docs?.source}}}})))()}export{S as n,m as t};