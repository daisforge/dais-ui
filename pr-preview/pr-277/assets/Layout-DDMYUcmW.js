import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,n as a,o}from"./styled-components-BfWV8QfK.js";import{ai as s,ii as c}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./spacing-DWL0eP9v.js";import{Gt as l,Wt as u}from"./utils-DkTLrY_M.js";import{n as d,t as f}from"./Box-CCbzQfiA.js";var p;function m(){return(m=e((()=>{p={root:`layout__root`,header:`layout__header`,main:`layout__main`,item:`layout__item`,centeredItem:`layout__centeredItem`}})))()}var h,g;function _(){return(_=e((()=>{s(),h={V1_1:`V1_1`,V2_1:`V2_1`,V2_2:`V2_2`,V3_1:`V3_1`,V3_2:`V3_2`,V3_3:`V3_3`,V4_1:`V4_1`,V4_2:`V4_2`,V5_1:`V5_1`},g={XL:{horizontal:`auto`,vertical:{top:c.spacing8x,bottom:c.spacing16x},gutter:c.spacing12x,headerHeight:`auto`},L:{horizontal:c.spacing16x,vertical:{top:c.spacing8x,bottom:c.spacing12x},gutter:c.spacing8x,headerHeight:`auto`}}})))()}var v,y,b,x;function S(){return(S=e((()=>{d(),u(),i(),m(),_(),v=o(f)`
  // Инициализация CSS переменных
  --layout-margin-horizontal: ${g.XL.horizontal};
  --layout-margin-top: ${g.XL.vertical.top};
  --layout-margin-bottom: ${g.XL.vertical.bottom};
  --layout-gutter: ${g.XL.gutter};
  --layout-header-height: ${g.XL.headerHeight};

  --layout-max-width: 1856px;
  --layout-grid-template-columns: 1fr;

  // [deprecated] Переопределение через customSpacing
  ${({$customSpacing:e})=>e?.horizontal&&a`
      --layout-margin-horizontal: ${e.horizontal};
    `}

  ${({$customSpacing:e})=>{if(!e?.vertical)return``;if(typeof e.vertical==`string`)return a`
        --layout-margin-top: ${e.vertical};
        --layout-margin-bottom: ${e.vertical};
      `;let t=[];return e.vertical.top!==void 0&&t.push(`--layout-margin-top: ${e.vertical.top};`),e.vertical.bottom!==void 0&&t.push(`--layout-margin-bottom: ${e.vertical.bottom};`),t.join(`
`)}}

  ${({$customSpacing:e})=>e?.gutter&&a`
      --layout-gutter: ${e.gutter};
    `}

  ${({$customSpacing:e})=>e?.headerHeight&&a`
      --layout-header-height: ${e.headerHeight};
    `}

  // Прямые пропсы (приоритет над customSpacing)
  ${({$marginTop:e})=>e!==void 0&&a`
      --layout-margin-top: ${e};
    `}

  ${({$marginBottom:e})=>e!==void 0&&a`
      --layout-margin-bottom: ${e};
    `}

  ${({$marginLeft:e})=>e!==void 0&&a`
      --layout-margin-left: ${e};
    `}

  ${({$marginRight:e})=>e!==void 0&&a`
      --layout-margin-right: ${e};
    `}

  // Основная разметка
  display: grid;
  width: 100%;
  max-width: var(--layout-max-width);
  margin-top: var(--layout-margin-top);
  margin-bottom: var(--layout-margin-bottom);
  margin-inline: var(--layout-margin-horizontal);

  ${({$marginLeft:e})=>e!==void 0&&a`
      margin-left: var(--layout-margin-left);
    `}

  ${({$marginRight:e})=>e!==void 0&&a`
      margin-right: var(--layout-margin-right);
    `}

  ${({$paddingTop:e})=>e!==void 0&&a`
      padding-top: ${e};
    `}

  ${({$paddingBottom:e})=>e!==void 0&&a`
      padding-bottom: ${e};
    `}

  ${({$paddingLeft:e})=>e!==void 0&&a`
      padding-left: ${e};
    `}

  ${({$paddingRight:e})=>e!==void 0&&a`
      padding-right: ${e};
    `}

  grid-template-rows: var(--layout-header-height) 1fr;
  grid-template-columns: var(--layout-grid-template-columns);
  gap: var(--layout-gutter);

  // Адаптивные отступы для <1920px
  // Прямые пропсы и customSpacing отключают адаптивное поведение для соответствующего свойства
  ${({$customSpacing:e,$marginTop:t,$marginBottom:n})=>{let r=!!e?.vertical,i=!!e?.gutter,a=t!==void 0,o=n!==void 0,s=r||a&&o;if(s&&i)return``;let c=[];if(i||c.push(`--layout-gutter: 16px;`),s||(a||c.push(`--layout-margin-top: 16px;`),o||c.push(`--layout-margin-bottom: 24px;`)),c.length===0)return``;let u=c.join(`
`);return l.down(`xl`)(u)}}
`,y=o(f)`
  overflow: hidden;
`,b=o(f)`
  // Инициализация CSS переменных
  --pageLayout-container-grid-template-column: minmax(0, 1fr);

  // Основная разметка
  display: grid;
  height: 100%;
  grid-template-columns: var(--pageLayout-container-grid-template-column);
  gap: var(--layout-gutter);

  // Варианты раскладок

  /* V1_1 */
  ${({$variant:e})=>e===`V1_1`&&a`
      --pageLayout-container-grid-template-column: minmax(0, 1fr);
    `}

  /* V2_1 */
  ${({$variant:e})=>e===`V2_1`&&a`
      --pageLayout-container-grid-template-column: 1282px minmax(0, 1fr);
      ${l.only(`xl`)`
        --pageLayout-container-grid-template-column: minmax(0, 1fr) 360px;
      `}
      ${l.down(`xl`)`
        --pageLayout-container-grid-template-column: minmax(0, 1fr) 360px;
      `}
    `}

  /* V2_2 */
  ${({$variant:e})=>e===`V2_2`&&a`
      --pageLayout-container-grid-template-column: minmax(0, 1fr) 1282px;
      ${l.only(`xl`)`
        --pageLayout-container-grid-template-column: 360px minmax(0, 1fr);
      `}
      ${l.down(`xl`)`
        --pageLayout-container-grid-template-column: 360px minmax(0, 1fr);
      `}
    `}

  /* V3_1 */
  ${({$variant:e})=>e===`V3_1`&&a`
      --pageLayout-container-grid-template-column: minmax(0, 1fr) 360px;
    `}

  /* V3_2 */
  ${({$variant:e})=>e===`V3_2`&&a`
      --pageLayout-container-grid-template-column: 360px minmax(0, 1fr);
    `}

  /* V3_3 */
  ${({$variant:e})=>e===`V3_3`&&a`
      --pageLayout-container-grid-template-column: 360px minmax(0, 1fr) 360px;
      ${l.down(`xl`)`
        --pageLayout-container-grid-template-column: minmax(0, 1fr);
      `}
    `}

  /* V4_1 */
  ${({$variant:e})=>e===`V4_1`&&a`
      --pageLayout-container-grid-template-column: repeat(2, minmax(0, 1fr));
      ${l.down(`xl`)`
        --pageLayout-container-grid-template-column: minmax(0, 1fr);
      `}
    `}

  /* V4_2 */
  ${({$variant:e})=>e===`V4_2`&&a`
      --pageLayout-container-grid-template-column: repeat(3, minmax(0, 1fr));
      ${l.down(`xl`)`
        --pageLayout-container-grid-template-column: minmax(0, 1fr);
      `}
    `}

  /* V5_1 */
  ${({$variant:e})=>e===`V5_1`&&a`
      --pageLayout-container-grid-template-column: 360px 840px;
      position: relative;
      & .${p.centeredItem} {
        position: absolute;
        left: 50%;
        translate: -50% 0;
        width: 100%;
        max-width: 840px;
      }
      ${l.only(`xl`)`
        --pageLayout-container-grid-template-column: 360px minmax(0,1fr);
        & .layout__centeredItem {
          position: static;
          translate: 0 0;
          max-width: unset;
        } 
      `}
      ${l.down(`xl`)`
        --pageLayout-container-grid-template-column: 240px minmax(0,1fr);
        & .layout__centeredItem {
          position: static;
          translate: 0 0;
          max-width: unset;
        } 
      `}
    `}
`,x=o(f)`
  overflow-x: hidden;
  height: 100%;
`})))()}var C;function w(){return(w=e((()=>{C=(e,t)=>{let n=typeof t==`object`;return{root:`${e.root} ${n?t?.root??``:t??``}`.trim(),header:`${e.header} ${n?t?.header??``:``}`.trim(),main:`${e.main} ${n?t?.main??``:``}`.trim(),item:`${e.item} ${n?t?.item??``:``}`.trim(),centeredItem:`${e.centeredItem} ${n?t?.centeredItem??``:``}`.trim()}}})))()}var T,E,D;function O(){return(O=e((()=>{T=t(n(),1),m(),S(),w(),E=r(),D=({variant:e=`V1_1`,headerSlot:t,mainSlot:n,customSpacing:r={},marginTop:i,marginBottom:a,paddingTop:o,paddingBottom:s,marginLeft:c,marginRight:l,paddingLeft:u,paddingRight:d,classes:f,...m})=>{let h=C(p,f),g=()=>n?(0,E.jsx)(b,{className:h.main,$variant:e,children:T.Children.map(n,(t,n)=>{let r=e===`V5_1`&&n===1?`${h.item} ${h.centeredItem}`.trim():h.item;return(0,E.jsx)(x,{className:r,children:t})})}):null;return(0,E.jsxs)(v,{$variant:e,$customSpacing:r,$marginTop:i,$marginBottom:a,$paddingTop:o,$paddingBottom:s,$marginLeft:c,$marginRight:l,$paddingLeft:u,$paddingRight:d,className:h.root,...m,children:[t&&(0,E.jsx)(y,{className:h.header,children:t}),g()]})}})))()}export{_ as a,h as i,O as n,p as o,g as r,m as s,D as t};