import{b as u,r as D}from"./react-UEdzNlUe.js";import{a as d}from"./Typography-D3wi5g_w.js";import{e6 as N,e7 as x,e8 as v,e9 as k,B as F,C as h,A as _,y as B,F as p}from"./@sddsjs/sdds_finai-n2SDaNy4.js";import{Y as P,l as b,m as y,Z as C,e as w}from"./@salutejs/plasma-icons-BcalPu-S.js";import{s as n}from"./constants-NblCJRVg.js";import{A as V,q as i}from"./styled-components-BPgNlLKU.js";import{a5 as S,E as j}from"./@salutejs/sdds-finai-_scqjQWU.js";const a={root:"pageAlert_root",image:"pageAlert_image",content:"pageAlert_content",icon:"pageAlert_icon",texts:"pageAlert_texts",title:"pageAlert_title",description:"pageAlert_description",close:"pageAlert_close"},T="info",R={info:k,positive:v,negative:x,warning:N},I={info:u.jsxDEV(C,{size:"s",color:B},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/constants.tsx",lineNumber:33,columnNumber:9},void 0),positive:u.jsxDEV(y,{size:"s",color:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/constants.tsx",lineNumber:34,columnNumber:13},void 0),negative:u.jsxDEV(b,{size:"s",color:h},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/constants.tsx",lineNumber:35,columnNumber:13},void 0),warning:u.jsxDEV(P,{size:"s",color:F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/constants.tsx",lineNumber:36,columnNumber:12},void 0)},l={info:"status",positive:"status",negative:"alert",warning:"alert",custom:"status"};try{l.displayName="PAGE_ALERT_ROLES",l.__docgenInfo={description:"Негативные и предупреждающие алерты требуют внимания — их зачитывают сразу.",displayName:"PAGE_ALERT_ROLES",props:{}}}catch{}const E="1.5rem",L=i.div.attrs({className:a.root})`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  /* Пустая колонка слева равна кнопке закрытия: контент центрирован по всей
     ширине алерта одинаково — с кнопкой и без неё. */
  grid-template-columns: ${({$hasClose:e})=>e?`${E} minmax(0, 1fr) ${E}`:"minmax(0, 1fr)"};
  column-gap: ${()=>n.x6};
  align-items: center;
  width: 100%;
  min-height: 3rem;
  padding: ${()=>`${n.x6} ${n.x16}`};

  ${({$view:e})=>e!=="custom"&&V`
      background: ${R[e]};
    `}
`,$=i.div.attrs({className:a.image})`
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
`,q=i.div.attrs({className:a.content})`
  grid-column: ${({$hasClose:e})=>e?2:1};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${()=>n.x4};
  min-width: 0;
`,z=i.div.attrs({className:a.icon})`
  display: flex;
  flex-shrink: 0;
`,G=i.div.attrs({className:a.texts})`
  display: flex;
  align-items: center;
  gap: ${()=>n.x6};
  min-width: 0;
`,O=i.div.attrs({className:a.title})`
  min-width: 0;
`,W=i.div.attrs({className:a.description})`
  min-width: 0;
`,M=i.div.attrs({className:a.close})`
  display: flex;
  grid-column: 3;
`,c=D.forwardRef(({view:e=T,title:s,description:r,onClose:o,image:t,imageClassName:g,...A},f)=>{const m=!!o;return u.jsxDEV(L,{ref:f,role:l[e],$view:e,$hasClose:m,...A,children:[e==="custom"&&t&&u.jsxDEV($,{"aria-hidden":!0,className:g,children:typeof t=="string"?u.jsxDEV(S,{base:"div",src:t,height:"100%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:61,columnNumber:15},void 0):t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:59,columnNumber:11},void 0),u.jsxDEV(q,{$hasClose:m,children:[e!=="custom"&&u.jsxDEV(z,{children:I[e]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:70,columnNumber:13},void 0),u.jsxDEV(G,{children:[s&&u.jsxDEV(O,{children:u.jsxDEV(d,{variant:"BodyS",bold:!0,color:p,tooltipText:s,children:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:75,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:74,columnNumber:15},void 0),r&&u.jsxDEV(W,{children:u.jsxDEV(d,{variant:"BodyS",color:p,tooltipText:r,children:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:87,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:86,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:72,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:68,columnNumber:9},void 0),o&&u.jsxDEV(M,{children:u.jsxDEV(j,{size:"m",view:"secondary","aria-label":"Закрыть",onClick:o,children:u.jsxDEV(w,{size:"s",color:"inherit"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:107,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:101,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:100,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:51,columnNumber:7},void 0)});c.displayName="PageAlert";try{c.displayName="PageAlert",c.__docgenInfo={description:"Информационный баннер страницы. Размещается под хедером на всю ширину.\n\n- `view` задаёт фон и иконку: `info`, `positive`, `negative`, `warning`.\n  У `custom` иконки нет, фон — изображение из `image`.\n- `title` и `description` — текст в одну строку; при обрезке показывается\n  тултип. Нужен хотя бы один из них.\n- Кнопка закрытия показывается, если передан `onClose`. Алерт сам не\n  скрывается — показом управляет приложение.",displayName:"PageAlert",props:{view:{defaultValue:{value:"info"},description:"Вид алерта: задаёт фон и иконку.",name:"view",required:!1,type:{name:"enum",value:[{value:'"positive"'},{value:'"warning"'},{value:'"negative"'},{value:'"info"'},{value:'"custom"'}]}},onClose:{defaultValue:null,description:`Обработчик клика по кнопке закрытия. Если передан — кнопка показывается.
Алерт сам не скрывается: показом управляет приложение.`,name:"onClose",required:!1,type:{name:"(event: MouseEvent<HTMLButtonElement, MouseEvent>) => void"}},image:{defaultValue:null,description:'Декоративный фон для `view="custom"`. URL заполняет баннер через Image\nс центрированной обрезкой. React-элемент отображается со своими пропсами.',name:"image",required:!1,type:{name:"string | ReactElement<any, string | JSXElementConstructor<any>>"}},imageClassName:{defaultValue:null,description:"Дополнительный CSS-класс слоя фона рядом с `pageAlertClassNames.image`.",name:"imageClassName",required:!1,type:{name:"string"}},title:{defaultValue:null,description:"Заголовок. Нужен заголовок, описание или оба.",name:"title",required:!1,type:{name:"ReactNode"}},description:{defaultValue:null,description:"Описание. Нужен заголовок, описание или оба.",name:"description",required:!1,type:{name:"ReactNode"}}}}}catch{}export{c as P,a as c};
