import{j as g,R as A}from"./react-DYHuXpTF.js";import{B as y}from"./Box-D2NSsQXb.js";import{A as r,q as x}from"./styled-components-ESRxc3qb.js";import{s as f,i as v,e as V}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{b as a}from"./utils-0axC0rt4.js";const L={root:"layout__root",header:"layout__header",main:"layout__main",item:"layout__item",centeredItem:"layout__centeredItem"},U={V1_1:"V1_1",V2_1:"V2_1",V2_2:"V2_2",V3_1:"V3_1",V3_2:"V3_2",V3_3:"V3_3",V4_1:"V4_1",V4_2:"V4_2",V5_1:"V5_1"},m={XL:{horizontal:"auto",vertical:{top:f,bottom:v},gutter:V,headerHeight:"auto"},L:{horizontal:v,vertical:{top:f,bottom:V},gutter:f,headerHeight:"auto"}},s=x(y)`
  // Инициализация CSS переменных
  --layout-margin-horizontal: ${m.XL.horizontal};
  --layout-margin-top: ${m.XL.vertical.top};
  --layout-margin-bottom: ${m.XL.vertical.bottom};
  --layout-gutter: ${m.XL.gutter};
  --layout-header-height: ${m.XL.headerHeight};

  --layout-max-width: 1856px;
  --layout-grid-template-columns: 1fr;

  // [deprecated] Переопределение через customSpacing
  ${({$customSpacing:t})=>(t==null?void 0:t.horizontal)&&r`
      --layout-margin-horizontal: ${t.horizontal};
    `}

  ${({$customSpacing:t})=>{if(!(t!=null&&t.vertical))return"";if(typeof t.vertical=="string")return r`
        --layout-margin-top: ${t.vertical};
        --layout-margin-bottom: ${t.vertical};
      `;const e=[];return t.vertical.top!==void 0&&e.push(`--layout-margin-top: ${t.vertical.top};`),t.vertical.bottom!==void 0&&e.push(`--layout-margin-bottom: ${t.vertical.bottom};`),e.join(`
`)}}

  ${({$customSpacing:t})=>(t==null?void 0:t.gutter)&&r`
      --layout-gutter: ${t.gutter};
    `}

  ${({$customSpacing:t})=>(t==null?void 0:t.headerHeight)&&r`
      --layout-header-height: ${t.headerHeight};
    `}

  // Прямые пропсы (приоритет над customSpacing)
  ${({$marginTop:t})=>t!==void 0&&r`
      --layout-margin-top: ${t};
    `}

  ${({$marginBottom:t})=>t!==void 0&&r`
      --layout-margin-bottom: ${t};
    `}

  ${({$marginLeft:t})=>t!==void 0&&r`
      --layout-margin-left: ${t};
    `}

  ${({$marginRight:t})=>t!==void 0&&r`
      --layout-margin-right: ${t};
    `}

  // Основная разметка
  display: grid;
  width: 100%;
  max-width: var(--layout-max-width);
  margin-top: var(--layout-margin-top);
  margin-bottom: var(--layout-margin-bottom);
  margin-inline: var(--layout-margin-horizontal);

  ${({$marginLeft:t})=>t!==void 0&&r`
      margin-left: var(--layout-margin-left);
    `}

  ${({$marginRight:t})=>t!==void 0&&r`
      margin-right: var(--layout-margin-right);
    `}

  ${({$paddingTop:t})=>t!==void 0&&r`
      padding-top: ${t};
    `}

  ${({$paddingBottom:t})=>t!==void 0&&r`
      padding-bottom: ${t};
    `}

  ${({$paddingLeft:t})=>t!==void 0&&r`
      padding-left: ${t};
    `}

  ${({$paddingRight:t})=>t!==void 0&&r`
      padding-right: ${t};
    `}

  grid-template-rows: var(--layout-header-height) 1fr;
  grid-template-columns: var(--layout-grid-template-columns);
  gap: var(--layout-gutter);

  // Адаптивные отступы для <1920px
  // Прямые пропсы и customSpacing отключают адаптивное поведение для соответствующего свойства
  ${({$customSpacing:t,$marginTop:e,$marginBottom:o})=>{const h=!!(t!=null&&t.vertical),l=!!(t!=null&&t.gutter),d=e!==void 0,u=o!==void 0,p=h||d&&u;if(p&&l)return"";const i=[];if(l||i.push("--layout-gutter: 16px;"),p||(d||i.push("--layout-margin-top: 16px;"),u||i.push("--layout-margin-bottom: 24px;")),i.length===0)return"";const _=i.join(`
`);return a.down("xl")(_)}}
`,H=x(y)`
  overflow: hidden;
`,X=x(y)`
  // Инициализация CSS переменных
  --pageLayout-container-grid-template-column: minmax(0, 1fr);

  // Основная разметка
  display: grid;
  height: 100%;
  grid-template-columns: var(--pageLayout-container-grid-template-column);
  gap: var(--layout-gutter);

  // Варианты раскладок

  /* V1_1 */
  ${({$variant:t})=>t==="V1_1"&&r`
      --pageLayout-container-grid-template-column: minmax(0, 1fr);
    `}

  /* V2_1 */
  ${({$variant:t})=>t==="V2_1"&&r`
      --pageLayout-container-grid-template-column: 1282px minmax(0, 1fr);
      ${a.only("xl")`
        --pageLayout-container-grid-template-column: minmax(0, 1fr) 360px;
      `}
      ${a.down("xl")`
        --pageLayout-container-grid-template-column: minmax(0, 1fr) 360px;
      `}
    `}

  /* V2_2 */
  ${({$variant:t})=>t==="V2_2"&&r`
      --pageLayout-container-grid-template-column: minmax(0, 1fr) 1282px;
      ${a.only("xl")`
        --pageLayout-container-grid-template-column: 360px minmax(0, 1fr);
      `}
      ${a.down("xl")`
        --pageLayout-container-grid-template-column: 360px minmax(0, 1fr);
      `}
    `}

  /* V3_1 */
  ${({$variant:t})=>t==="V3_1"&&r`
      --pageLayout-container-grid-template-column: minmax(0, 1fr) 360px;
    `}

  /* V3_2 */
  ${({$variant:t})=>t==="V3_2"&&r`
      --pageLayout-container-grid-template-column: 360px minmax(0, 1fr);
    `}

  /* V3_3 */
  ${({$variant:t})=>t==="V3_3"&&r`
      --pageLayout-container-grid-template-column: 360px minmax(0, 1fr) 360px;
      ${a.down("xl")`
        --pageLayout-container-grid-template-column: minmax(0, 1fr);
      `}
    `}

  /* V4_1 */
  ${({$variant:t})=>t==="V4_1"&&r`
      --pageLayout-container-grid-template-column: repeat(2, minmax(0, 1fr));
      ${a.down("xl")`
        --pageLayout-container-grid-template-column: minmax(0, 1fr);
      `}
    `}

  /* V4_2 */
  ${({$variant:t})=>t==="V4_2"&&r`
      --pageLayout-container-grid-template-column: repeat(3, minmax(0, 1fr));
      ${a.down("xl")`
        --pageLayout-container-grid-template-column: minmax(0, 1fr);
      `}
    `}

  /* V5_1 */
  ${({$variant:t})=>t==="V5_1"&&r`
      --pageLayout-container-grid-template-column: 360px 840px;
      position: relative;
      & .${L.centeredItem} {
        position: absolute;
        left: 50%;
        translate: -50% 0;
        width: 100%;
        max-width: 840px;
      }
      ${a.only("xl")`
        --pageLayout-container-grid-template-column: 360px minmax(0,1fr);
        & .layout__centeredItem {
          position: static;
          translate: 0 0;
          max-width: unset;
        } 
      `}
      ${a.down("xl")`
        --pageLayout-container-grid-template-column: 240px minmax(0,1fr);
        & .layout__centeredItem {
          position: static;
          translate: 0 0;
          max-width: unset;
        } 
      `}
    `}
`,R=x(y)`
  overflow-x: hidden;
  height: 100%;
`,G=(t,e)=>{const o=typeof e=="object";return{root:`${t.root} ${o?(e==null?void 0:e.root)??"":e??""}`.trim(),header:`${t.header} ${o?(e==null?void 0:e.header)??"":""}`.trim(),main:`${t.main} ${o?(e==null?void 0:e.main)??"":""}`.trim(),item:`${t.item} ${o?(e==null?void 0:e.item)??"":""}`.trim(),centeredItem:`${t.centeredItem} ${o?(e==null?void 0:e.centeredItem)??"":""}`.trim()}},Y=({variant:t="V1_1",headerSlot:e,mainSlot:o,customSpacing:h={},marginTop:l,marginBottom:d,paddingTop:u,paddingBottom:p,marginLeft:i,marginRight:_,paddingLeft:$,paddingRight:c,classes:b,...w})=>{const n=G(L,b),I=()=>o?g.jsx(X,{className:n.main,$variant:t,children:A.Children.map(o,(j,z)=>{const C=t==="V5_1"&&z===1?`${n.item} ${n.centeredItem}`.trim():n.item;return g.jsx(R,{className:C,children:j})})}):null;return g.jsxs(s,{$variant:t,$customSpacing:h,$marginTop:l,$marginBottom:d,$paddingTop:u,$paddingBottom:p,$marginLeft:i,$marginRight:_,$paddingLeft:$,$paddingRight:c,className:n.root,...w,children:[e&&g.jsx(H,{className:n.header,children:e}),I()]})};export{Y as L,U as a,m as b,L as c};
