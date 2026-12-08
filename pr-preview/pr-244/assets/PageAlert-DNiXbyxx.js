import{b as u,r as f}from"./react-UEdzNlUe.js";import{a as d}from"./Typography-CxpDUTEJ.js";import{e6 as N,e7 as D,e8 as x,e9 as v,B as k,C as h,A as _,y as F,F as p}from"./@sddsjs/sdds_finai-n2SDaNy4.js";import{Y as P,l as b,m as B,Z as y,e as w}from"./@salutejs/plasma-icons-BcalPu-S.js";import{s as n}from"./constants-NblCJRVg.js";import{A as C,q as i}from"./styled-components-BPgNlLKU.js";import{a5 as V,E as j}from"./@salutejs/sdds-finai-_scqjQWU.js";const a={root:"pageAlert_root",image:"pageAlert_image",content:"pageAlert_content",icon:"pageAlert_icon",texts:"pageAlert_texts",title:"pageAlert_title",description:"pageAlert_description",close:"pageAlert_close"},T="info",I={info:v,positive:x,negative:D,warning:N},S={info:u.jsxDEV(y,{size:"s",color:F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/constants.tsx",lineNumber:33,columnNumber:9},void 0),positive:u.jsxDEV(B,{size:"s",color:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/constants.tsx",lineNumber:34,columnNumber:13},void 0),negative:u.jsxDEV(b,{size:"s",color:h},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/constants.tsx",lineNumber:35,columnNumber:13},void 0),warning:u.jsxDEV(P,{size:"s",color:k},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/constants.tsx",lineNumber:36,columnNumber:12},void 0)},o={info:"status",positive:"status",negative:"alert",warning:"alert",custom:"status"};try{o.displayName="PAGE_ALERT_ROLES",o.__docgenInfo={description:"Негативные и предупреждающие алерты требуют внимания — их зачитывают сразу.",displayName:"PAGE_ALERT_ROLES",props:{}}}catch{}const g="1.5rem",R=i.div.attrs({className:a.root})`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  /* Пустая колонка слева равна кнопке закрытия: контент центрирован по всей
     ширине алерта одинаково — с кнопкой и без неё. */
  grid-template-columns: ${({$hasClose:e})=>e?`${g} minmax(0, 1fr) ${g}`:"minmax(0, 1fr)"};
  column-gap: ${()=>n.x6};
  align-items: center;
  width: 100%;
  min-height: 3rem;
  padding: ${()=>`${n.x6} ${n.x16}`};

  ${({$view:e})=>e!=="custom"&&C`
      background: ${I[e]};
    `}
`,L=i.div.attrs({className:a.image})`
  position: absolute;
  inset: 0;
  z-index: -1;
`,$=i.div.attrs({className:a.content})`
  grid-column: ${({$hasClose:e})=>e?2:1};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${()=>n.x4};
  min-width: 0;
`,q=i.div.attrs({className:a.icon})`
  display: flex;
  flex-shrink: 0;
`,z=i.div.attrs({className:a.texts})`
  display: flex;
  align-items: center;
  gap: ${()=>n.x6};
  min-width: 0;
`,G=i.div.attrs({className:a.title})`
  min-width: 0;
`,O=i.div.attrs({className:a.description})`
  min-width: 0;
`,W=i.div.attrs({className:a.close})`
  display: flex;
  grid-column: 3;
`,l=f.forwardRef(({view:e=T,title:t,description:s,onClose:r,backgroundImage:c,...E},A)=>{const m=!!r;return u.jsxDEV(R,{ref:A,role:o[e],$view:e,$hasClose:m,...E,children:[e==="custom"&&c&&u.jsxDEV(L,{"aria-hidden":!0,children:u.jsxDEV(V,{base:"div",src:c,height:"100%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:59,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:58,columnNumber:11},void 0),u.jsxDEV($,{$hasClose:m,children:[e!=="custom"&&u.jsxDEV(q,{children:S[e]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:65,columnNumber:13},void 0),u.jsxDEV(z,{children:[t&&u.jsxDEV(G,{children:u.jsxDEV(d,{variant:"BodyS",bold:!0,color:p,tooltipText:t,children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:70,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:69,columnNumber:15},void 0),s&&u.jsxDEV(O,{children:u.jsxDEV(d,{variant:"BodyS",color:p,tooltipText:s,children:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:82,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:81,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:67,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:63,columnNumber:9},void 0),r&&u.jsxDEV(W,{children:u.jsxDEV(j,{size:"m",view:"secondary","aria-label":"Закрыть",onClick:r,children:u.jsxDEV(w,{size:"s",color:"inherit"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:102,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:96,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:95,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:50,columnNumber:7},void 0)});l.displayName="PageAlert";try{l.displayName="PageAlert",l.__docgenInfo={description:"Информационный баннер страницы. Размещается под хедером на всю ширину.\n\n- `view` задаёт фон и иконку: `info`, `positive`, `negative`, `warning`.\n  У `custom` иконки нет, фон — изображение из `backgroundImage`.\n- `title` и `description` — текст в одну строку; при обрезке показывается\n  тултип. Нужен хотя бы один из них.\n- Кнопка закрытия показывается, если передан `onClose`. Алерт сам не\n  скрывается — показом управляет приложение.",displayName:"PageAlert",props:{view:{defaultValue:{value:"info"},description:"Вид алерта: задаёт фон и иконку.",name:"view",required:!1,type:{name:"enum",value:[{value:'"positive"'},{value:'"warning"'},{value:'"negative"'},{value:'"info"'},{value:'"custom"'}]}},onClose:{defaultValue:null,description:`Обработчик клика по кнопке закрытия. Если передан — кнопка показывается.
Алерт сам не скрывается: показом управляет приложение.`,name:"onClose",required:!1,type:{name:"(event: MouseEvent<HTMLButtonElement, MouseEvent>) => void"}},backgroundImage:{defaultValue:null,description:'URL фонового изображения. Используется только при `view="custom"`.',name:"backgroundImage",required:!1,type:{name:"string"}},title:{defaultValue:null,description:"Заголовок. Нужен заголовок, описание или оба.",name:"title",required:!1,type:{name:"ReactNode"}},description:{defaultValue:null,description:"Описание. Нужен заголовок, описание или оба.",name:"description",required:!1,type:{name:"ReactNode"}}}}}catch{}export{l as P,a as c};
