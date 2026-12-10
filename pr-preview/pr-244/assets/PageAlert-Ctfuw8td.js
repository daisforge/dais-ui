import{b as e,r as P}from"./react-UEdzNlUe.js";import{a as f}from"./Typography-D3wi5g_w.js";import{e6 as y,e7 as v,e8 as C,e9 as b,B as w,C as R,A as S,y as T,F as N}from"./@sddsjs/sdds_finai-n2SDaNy4.js";import{b as I,s as o}from"./constants-NblCJRVg.js";import{n as L,i as V}from"./new-year-1920-B5w1doJ0.js";import{Y as j,l as $,m as Y,Z as G,e as W}from"./@salutejs/plasma-icons-BcalPu-S.js";import{A as c,q as n}from"./styled-components-BPgNlLKU.js";import{E as O,a5 as q}from"./@salutejs/sdds-finai-_scqjQWU.js";const t={root:"pageAlert_root",image:"pageAlert_image",content:"pageAlert_content",icon:"pageAlert_icon",texts:"pageAlert_texts",title:"pageAlert_title",description:"pageAlert_description",close:"pageAlert_close"},z="info",M={info:b,positive:C,negative:v,warning:y},d={info:e.jsxDEV(G,{size:"s",color:T},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/constants.tsx",lineNumber:37,columnNumber:9},void 0),positive:e.jsxDEV(Y,{size:"s",color:S},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/constants.tsx",lineNumber:38,columnNumber:13},void 0),negative:e.jsxDEV($,{size:"s",color:R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/constants.tsx",lineNumber:39,columnNumber:13},void 0),warning:e.jsxDEV(j,{size:"s",color:w},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/constants.tsx",lineNumber:40,columnNumber:12},void 0)},m={info:"status",positive:"status",negative:"alert",warning:"alert",custom:"status",newYear:"status"},E="#d2edff",A=`${I.xl}px`,p=[{media:"(min-width: 1600px)",srcSet:`${L} 2x`},{srcSet:`${V} 2x`}];try{d.displayName="PAGE_ALERT_ICONS",d.__docgenInfo={description:"Иконки статусных видов; у `custom` и `newYear` иконки нет.",displayName:"PAGE_ALERT_ICONS",props:{}}}catch{}try{m.displayName="PAGE_ALERT_ROLES",m.__docgenInfo={description:"Негативные и предупреждающие алерты требуют внимания — их зачитывают сразу.",displayName:"PAGE_ALERT_ROLES",props:{}}}catch{}try{E.displayName="PAGE_ALERT_NEW_YEAR_SKY",E.__docgenInfo={description:`Цвет неба новогодней иллюстрации: заливка за пределами картинки должна
совпадать с её краем пиксель в пиксель. Это цвет рисунка, а не темы, —
подходящего токена нет.`,displayName:"PAGE_ALERT_NEW_YEAR_SKY",props:{}}}catch{}try{A.displayName="PAGE_ALERT_NEW_YEAR_MAX_WIDTH",A.__docgenInfo={description:"Ширина иллюстрации совпадает с максимальной шириной PageLayout.",displayName:"PAGE_ALERT_NEW_YEAR_MAX_WIDTH",props:{}}}catch{}try{p.displayName="PAGE_ALERT_NEW_YEAR_SOURCES",p.__docgenInfo={description:`Иллюстрации нарисованы под ширину 1280 и 1920 и экспортированы в ×2.
Переключение — посередине между ними: внутри диапазона края обрезаются
или открывают заливку не больше чем на 160px с каждой стороны.`,displayName:"PAGE_ALERT_NEW_YEAR_SOURCES",props:{}}}catch{}const B="1.5rem",U="linear-gradient(to right, transparent 3.5rem, #000 8rem, #000 calc(100% - 8rem), transparent calc(100% - 3.5rem))",K=n.div.attrs({className:t.root})`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  /* Пустая колонка слева равна кнопке закрытия: контент центрирован по всей
     ширине алерта одинаково — с кнопкой и без неё. */
  grid-template-columns: ${({$hasClose:u})=>u?`${B} minmax(0, 1fr) ${B}`:"minmax(0, 1fr)"};
  column-gap: ${()=>o.x6};
  align-items: center;
  width: 100%;
  min-height: 3rem;
  padding: ${()=>`${o.x6} ${o.x16}`};

  ${({$view:u})=>u==="custom"?"":u==="newYear"?c`
        background: ${E};
      `:c`
      background: ${M[u]};
    `}
`,H=n.div.attrs({className:t.image})`
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
`,X=n.picture`
  display: block;
  height: 100%;

  & > img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Иллюстрация в своём размере в сетке PageLayout: дальше — заливка. */
  ${({$view:u})=>u==="newYear"&&c`
      & > img {
        max-width: ${A};
        margin-inline: auto;
        object-fit: none;
        mask-image: ${U};
      }
    `}
`,Z=n.div.attrs({className:t.content})`
  grid-column: ${({$hasClose:u})=>u?2:1};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${()=>o.x4};
  min-width: 0;
`,J=n.div.attrs({className:t.icon})`
  display: flex;
  flex-shrink: 0;
`,Q=n.div.attrs({className:t.texts})`
  display: flex;
  align-items: center;
  gap: ${()=>o.x6};
  min-width: 0;
`,u4=n.div.attrs({className:t.title})`
  min-width: 0;
`,e4=n.div.attrs({className:t.description})`
  min-width: 0;
`,i4=n.div.attrs({className:t.close})`
  display: flex;
  grid-column: 3;
`,a4=(u,a)=>{const r=u.find(({media:i})=>!i)??u[u.length-1];return e.jsxDEV(X,{$view:a,children:[u.filter(i=>i!==r).map(({media:i,srcSet:l})=>e.jsxDEV("source",{media:i,srcSet:l},`${i}|${l}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:43,columnNumber:11},void 0)),e.jsxDEV("img",{srcSet:r==null?void 0:r.srcSet,alt:""},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:45,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:39,columnNumber:5},void 0)},n4=(u,a)=>{if(u==="newYear")return p;if(u==="custom")return a},r4=(u,a)=>typeof u=="string"?e.jsxDEV(q,{base:"div",src:u,height:"100%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:61,columnNumber:12},void 0):Array.isArray(u)?a4(u,a):u,g=P.forwardRef(({view:u=z,title:a,description:r,onClose:i,image:l,imageClassName:x,...k},F)=>{const D=!!i,s=n4(u,l),_=d[u],h=Array.isArray(s)?s.length>0:!!s;return e.jsxDEV(K,{ref:F,role:m[u],$view:u,$hasClose:D,...k,children:[s&&h&&e.jsxDEV(H,{"aria-hidden":!0,className:x,children:r4(s,u)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:107,columnNumber:11},void 0),e.jsxDEV(Z,{$hasClose:D,children:[_&&e.jsxDEV(J,{children:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:113,columnNumber:20},void 0),e.jsxDEV(Q,{children:[a&&e.jsxDEV(u4,{children:e.jsxDEV(f,{variant:"BodyS",bold:!0,color:N,tooltipText:a,children:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:117,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:116,columnNumber:15},void 0),r&&e.jsxDEV(e4,{children:e.jsxDEV(f,{variant:"BodyS",color:N,tooltipText:r,children:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:129,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:128,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:114,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:112,columnNumber:9},void 0),i&&e.jsxDEV(i4,{children:e.jsxDEV(O,{size:"m",view:"secondary","aria-label":"Закрыть",onClick:i,children:e.jsxDEV(W,{size:"s",color:"inherit"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:149,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:143,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:142,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PageAlert/PageAlert.tsx",lineNumber:99,columnNumber:7},void 0)});g.displayName="PageAlert";try{g.displayName="PageAlert",g.__docgenInfo={description:"Информационный баннер страницы. Размещается под хедером на всю ширину.\n\n- `view` задаёт фон и иконку: `info`, `positive`, `negative`, `warning`.\n  У `custom` иконки нет, фон — изображение из `image`. `newYear` — готовый\n  новогодний баннер со встроенной иллюстрацией.\n- `title` и `description` — текст в одну строку; при обрезке показывается\n  тултип. Нужен хотя бы один из них.\n- Кнопка закрытия показывается, если передан `onClose`. Алерт сам не\n  скрывается — показом управляет приложение.",displayName:"PageAlert",props:{view:{defaultValue:{value:"info"},description:"Вид алерта: задаёт фон и иконку.",name:"view",required:!1,type:{name:"enum",value:[{value:'"positive"'},{value:'"warning"'},{value:'"negative"'},{value:'"info"'},{value:'"custom"'},{value:'"newYear"'}]}},onClose:{defaultValue:null,description:`Обработчик клика по кнопке закрытия. Если передан — кнопка показывается.
Алерт сам не скрывается: показом управляет приложение.`,name:"onClose",required:!1,type:{name:"(event: MouseEvent<HTMLButtonElement, MouseEvent>) => void"}},image:{defaultValue:null,description:'Декоративный фон для `view="custom"`. URL заполняет баннер через Image\nс центрированной обрезкой. Массив источников выбирает картинку по\nмедиа-запросам через `<picture>` и заполняет баннер так же.\nReact-элемент отображается со своими пропсами.',name:"image",required:!1,type:{name:"string | ReactElement<any, string | JSXElementConstructor<any>> | PageAlertImageSource[]"}},imageClassName:{defaultValue:null,description:"Дополнительный CSS-класс слоя фона рядом с `pageAlertClassNames.image`.",name:"imageClassName",required:!1,type:{name:"string"}},title:{defaultValue:null,description:"Заголовок. Нужен заголовок, описание или оба.",name:"title",required:!1,type:{name:"ReactNode"}},description:{defaultValue:null,description:"Описание. Нужен заголовок, описание или оба.",name:"description",required:!1,type:{name:"ReactNode"}}}}}catch{}export{g as P,t as c};
