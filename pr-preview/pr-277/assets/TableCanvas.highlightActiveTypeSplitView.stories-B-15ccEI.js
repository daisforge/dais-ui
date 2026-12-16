import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,s as a}from"./tableData-DMob1pHF.js";import{a as o,o as s}from"./styled-components-BfWV8QfK.js";import{Ia as c,La as l,Ma as u,Na as d,_i as f,da as p,fi as m,gi as h,pi as g,ua as _}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{_V as v,hV as y}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as b}from"./icons-Wyrb_c0k.js";import{f as x,o as S}from"./constants-hzZtYMlZ.js";import{di as C,ui as w}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as T,t as E}from"./storySourceDoc-CZAtbknf.js";import{n as D,t as O}from"./Widget-2ya7SRO1.js";import{n as k,t as A}from"./SplitView-B_qWy5D_.js";import{i as j,r as M}from"./TableCanvas-DE3RO6eI.js";var N=t({HighlightActiveTypeSplitView:()=>W,__namedExportsOrder:()=>G,default:()=>R});function P({label:e,value:t}){return(0,L.jsxs)(`div`,{style:U,children:[(0,L.jsx)(`span`,{style:{color:`#8893a5`},children:e}),(0,L.jsx)(`b`,{children:t})]})}function F({row:e,avatarSize:t,fullScreened:n,onClose:r,onToggleFullScreen:i}){if(!e)return null;let a=V(e),o=a===0?e.block:a===1?e.tribe:e.product,s=e.subRows?.length??0,l=e.blockActivity===`Активный`;return(0,L.jsxs)(O,{containerType:n?`modal`:`splitView`,children:[(0,L.jsx)(O.Header,{onClose:r,fullScreened:n,toggleFullScreened:i,title:o,titleLeftSlot:(0,L.jsx)(c,{size:t,name:o}),rightBlock:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(O.IconButtonDots,{size:`xs`,iconSize:`xs`,iconOrientation:`vertical`,dropdownProps:{items:[{label:`Открыть карточку`,value:`1`},{label:`Скопировать ссылку`,value:`2`}]}}),(0,L.jsx)(O.Divider,{}),(0,L.jsxs)(h,{mainAxisGap:x.x2,children:[(0,L.jsx)(m,{view:`secondary`,size:`xs`,children:(0,L.jsx)(v,{size:`xs`})}),(0,L.jsx)(m,{view:`secondary`,size:`xs`,children:(0,L.jsx)(y,{size:`xs`})})]})]}),badge:{text:H[a]},bottomBlock:(0,L.jsxs)(`div`,{style:{display:`flex`,gap:x.x2},children:[(0,L.jsx)(u,{size:`s`,transparent:!0,view:l?`accent`:`negative`,text:e.blockActivity}),s>0&&(0,L.jsx)(u,{size:`s`,transparent:!0,view:`accent`,text:`${a===0?`Трайбов`:`Продуктов`}: ${s}`})]})}),(0,L.jsx)(O.Content,{children:(0,L.jsxs)(`div`,{style:{padding:16},children:[(0,L.jsx)(P,{label:`ID`,value:String(e.id)}),(0,L.jsx)(P,{label:`Блок`,value:e.block}),(0,L.jsx)(P,{label:`Трайб`,value:e.tribe}),(0,L.jsx)(P,{label:`Продукт`,value:e.product}),(0,L.jsx)(P,{label:`Зона трайба`,value:e.tribeZone}),(0,L.jsx)(P,{label:`Q1–Q4`,value:[e.q1,e.q2,e.q3,e.q4].join(` · `)})]})}),(0,L.jsx)(O.Footer,{leftBlock:(0,L.jsxs)(h,{mainAxisGap:x.x4,children:[(0,L.jsx)(_,{text:`На согласование`,size:`xs`,view:`secondary`}),(0,L.jsx)(O.IconButtonDots,{size:`xs`})]}),rightBlock:(0,L.jsxs)(h,{mainAxisGap:x.x4,children:[(0,L.jsx)(_,{text:`Отмена`,size:`xs`,view:`secondary`,onClick:r}),(0,L.jsx)(_,{text:`Сохранить`,size:`xs`,view:`accent`})]})})]})}var I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{i(),E(),l(),d(),p(),f(),g(),k(),j(),D(),S(),b(),C(),I=n(),o(),L=r(),R={title:`Локальные компоненты/TableCanvas/HighlightActiveType/SplitView`,tags:[`!autodocs`]},z=s.div`
  position: sticky;
  top: 0;
  height: 72px;
  display: flex;
  align-items: center;
  font-weight: 600;
`,B=[{key:`block`,name:`Блок / Трайб / Продукт`,width:320,subRow:{keyOfColumnInSubRow:e=>e===0?`block`:e===1?`tribe`:`product`,isColumnWithArrow:!0,hideHeaderExpandAllArrow:!1}},{key:`blockActivity`,name:`Активность`,width:160},{key:`q1`,name:`Q1`,width:90,subRow:{parentKeyAsDefault:!0}},{key:`q2`,name:`Q2`,width:90,subRow:{parentKeyAsDefault:!0}},{key:`q3`,name:`Q3`,width:90,subRow:{parentKeyAsDefault:!0}},{key:`q4`,name:`Q4`,width:90,subRow:{parentKeyAsDefault:!0}}],V=e=>typeof e.id==`number`?0:String(e.id).endsWith(`tribe`)?1:2,H={0:`Блок`,1:`Трайб`,2:`Продукт`},U={display:`flex`,justifyContent:`space-between`,gap:16,padding:`10px 0`,borderBottom:`1px solid #eef1f5`,fontSize:13},W={name:`HighlightActiveType + SplitView (дерево)`,...T({previewSource:`shown`}),render:()=>{let[e]=(0,I.useState)(()=>a()),t=(0,I.useState)(void 0),[n,r]=t,[i,o]=(0,I.useState)(null),[s,c]=(0,I.useState)(!1),l=()=>{r(void 0),c(!1),setTimeout(()=>o(null),300)};return(0,L.jsxs)(`div`,{style:{backgroundColor:w.backgroundPrimary},children:[(0,L.jsx)(z,{children:`Header FinAI`}),(0,L.jsx)(A,{mainContent:(0,L.jsx)(M,{tableConfig:{containerStyle:{height:`70vh`},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},cellsSelection:{mode:`range-cell`},highlightActiveType:`row`,highlightActiveRow:{state:t,onChange:({row:e})=>o(e??null)}},columnConfig:B,rows:e}),sidebar:{isOpened:n!==void 0,isFullScreened:s,defaultWidthPercent:35,content:({avatarSize:e})=>(0,L.jsx)(F,{row:i,avatarSize:e,fullScreened:s,onClose:l,onToggleFullScreen:()=>c(e=>!e)})}})]})}},G=[`HighlightActiveTypeSplitView`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'HighlightActiveType + SplitView (дерево)',
  ...storySourceDoc({
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(() => createRowsTree());

    // Controlled-подсветка: индексом подсвеченной строки владеет внешний стейт.
    // Он же — признак «панель открыта»: панель показывается, пока строка
    // подсвечена.
    const activeRowState = useState<number | undefined>(undefined);
    const [activeRow, setActiveRow] = activeRowState;

    // Объект подсвеченной строки приходит из highlightActiveRow.onChange —
    // таблица сама резолвит узел дерева по флэт-индексу, onCellClicked не нужен.
    const [activeRowData, setActiveRowData] = useState<TreeRow | null>(null);
    const [fullScreened, setFullScreened] = useState(false);

    // Закрытие панели → обратное связывание: гасим подсветку строки. Данные
    // чистим после анимации закрытия, чтобы контент не мигал.
    const closePanel = () => {
      setActiveRow(undefined);
      setFullScreened(false);
      setTimeout(() => setActiveRowData(null), 300);
    };
    return <div style={{
      backgroundColor: backgroundPrimary
    }}>
        <StoryHeader>Header FinAI</StoryHeader>

        <SplitView mainContent={<TableCanvas tableConfig={{
        containerStyle: {
          height: '70vh'
        },
        subRows: {
          getSubRows: row => row?.subRows,
          rowKeyGetter: row => row.id
        },
        cellsSelection: {
          mode: 'range-cell'
        },
        highlightActiveType: 'row',
        highlightActiveRow: {
          state: activeRowState,
          // И индекс, и сам узел дерева приходят сюда — без onCellClicked.
          onChange: ({
            row
          }) => setActiveRowData(row ?? null)
        }
      }} columnConfig={TREE_COLUMNS} rows={rows} />} sidebar={{
        isOpened: activeRow !== undefined,
        isFullScreened: fullScreened,
        defaultWidthPercent: 35,
        content: ({
          avatarSize
        }: SplitViewSlotSizesProps) => <RowDetailsWidget row={activeRowData} avatarSize={avatarSize} fullScreened={fullScreened} onClose={closePanel} onToggleFullScreen={() => setFullScreened(prev => !prev)} />
      }} />
      </div>;
  }
}`,...W.parameters?.docs?.source}}}})))()}export{K as n,N as t};