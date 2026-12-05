import{r as c,j as n}from"./react-DYHuXpTF.js";import{b as nu,c as k4}from"./chartUtils-CRArHKaZ.js";import{F as W,dT as iu,G as ru,dW as au,dR as su,w as ou,E as lu,dp as _4,dj as du,dm as cu,dh as fu,y as mu}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{c as pu}from"./chartPresentation-C6tSoboS.js";import{s as O,c as L4}from"./constants-l3qHCBZY.js";import{q as g,A as K,W as hu}from"./styled-components-CLO3DtMU.js";import{v as Eu}from"./utils-Dr-pGeBJ.js";import{j as yu,R as bu,B as Bu,a as xu,X as Fu,Y as Du,e as gu,h as vu,u as N4,k as Au}from"./recharts-BhHDnKfo.js";import{Q as Cu}from"./@salutejs/sdds-finai-D91-XRRK.js";function $u(u,t){const o=(t-u||1)/5,l=10**Math.floor(Math.log10(o)),r=[1,2,2.5,5,10].map(h=>h*l).find(h=>h>=o*.999),a=r?Math.floor(u/r+1e-9)*r:u,p=r?Math.ceil(t/r-1e-9)*r:t;if(!r||!Number.isFinite(r)||!Number.isFinite(p-a))return{domain:[u,t],ticks:[u,t]};if(a===p)return{domain:[a,a+r],ticks:[a,a+r]};const j=Array.from({length:Math.round((p-a)/r)+1},(h,S)=>Number((a+S*r).toPrecision(12)));return{domain:[a,p],ticks:j}}const ju=g.div`
  position: relative;
  min-width: 0;
  height: ${({$height:u})=>typeof u=="number"?`${u}px`:u};
  color: ${()=>W};
  ${()=>iu}
`,Su=g.div`
  height: 100%;

  ${pu}
`,qu=g.span`
  position: absolute;
  ${Eu}
`,ku=hu`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,O4=K`
  ${({$animated:u})=>u&&K`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${ku} 150ms ease-out;
      }
    `}
`,Ru=g.span`
  position: absolute;
  z-index: 1;
  top: ${()=>O.x4};
  left: ${()=>O.x4};
  right: ${()=>O.x4};
  width: fit-content;
  box-sizing: border-box;
  max-width: calc(100% - 2 * ${()=>O.x4});
  padding: ${()=>O.x4} ${()=>O.x8};
  border-radius: ${()=>L4.xs};
  background: ${()=>ru};
  ${()=>au}
  overflow-wrap: anywhere;
  pointer-events: none;
  ${O4}
`,wu=g.div`
  position: absolute;
  inset: ${({$right:u,$left:t})=>`auto ${u}px 0 ${t}px`};
  height: ${({$height:u})=>`${u}px`};
  display: flex;
  pointer-events: none;
`,K4=K`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
`,P4=K`
  border-radius: ${()=>L4.xxs};

  &:focus-visible {
    outline: 2px solid ${()=>su};
    outline-offset: -2px;
  }
`,Vu=g.button`
  ${K4}
  ${P4}
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  pointer-events: auto;
`,Mu=g.div`
  ${K4}
  ${P4}
  height: 100%;
`,Iu=g(Cu)`
  ${({$active:u})=>!u&&K`
      && {
        display: none;
      }
    `}
  ${O4}
`,_u=g(yu)`
  ${({$glow:u,$color:t})=>u>0&&K`
      filter: drop-shadow(
        0 4px 6px
          color-mix(
            in srgb,
            ${t} ${Math.min(1,u*1.4)*100}%,
            transparent
          )
      );
    `}
`,R4=[_4,du,cu,fu],Lu=new Intl.NumberFormat("ru-RU").format,w4=56,Nu=38,V4=4;function Ou({id:u,color:t}){return n.jsxs("pattern",{id:u,patternUnits:"userSpaceOnUse",width:7,height:7,patternTransform:"rotate(45)",children:[n.jsx("rect",{width:7,height:7,fill:t,fillOpacity:.04}),n.jsx("rect",{width:2.6,height:7,fill:t,fillOpacity:.3})]})}function J(u,t){const o=u.values[t];return typeof o=="number"&&Number.isFinite(o)?o:null}function M4(u,t,o){const l=t.flatMap(r=>{const a=J(u,r.key);return a===null?[]:z4(u,r,o(a))});return[u.fullLabel??u.label,...l].join(" · ")}function z4(u,t,o){return`${u.isFuture?t.futureLabel??t.label:t.label} ${o}`}function Ku({data:u,bottomInset:t,currentId:o,selectedId:l,hoveredId:r}){const a=N4(),p=Au();if(!a||!p||!u.length)return null;const j=a.width/u.length,h=nu(u,j,o,l,r);return n.jsx("g",{pointerEvents:"none",children:h.map(({at:S,text:y,mark:I,future:q})=>{var X;const U=I==="current"||I==="selected",P=y.length*k4*.62/2+1,Z=a.x+(S+.5)*j,u4=Math.min(Math.max(Z,P),Math.max(P,p-P));return n.jsx("text",{x:u4,y:a.y+a.height+t+15,dy:"0.71em",textAnchor:"middle",fontSize:k4,fontWeight:I!=="ordinary"?600:void 0,fill:U?mu:W,fillOpacity:q&&I==="ordinary"?.45:void 0,children:y},(X=u[S])==null?void 0:X.id)})})}function Pu({data:u,bottomInset:t,onSelect:o}){const l=N4();if(!l||!u.length)return null;const r=l.width/u.length;return n.jsx("g",{fill:"transparent",cursor:"pointer",children:u.map(({id:a},p)=>n.jsx("rect",{x:l.x+p*r,y:l.y,width:r,height:l.height+t,onClick:()=>o(a)},a))})}function zu({x1:u=0,y1:t=0,x2:o=0,y2:l=0,label:r}){return n.jsxs("g",{fill:W,pointerEvents:"none",children:[n.jsx("line",{x1:u,y1:t,x2:o,y2:l,stroke:W,strokeDasharray:"4 4"}),n.jsx("circle",{cx:u,cy:t,r:3}),n.jsx("circle",{cx:o,cy:l,r:3}),r&&n.jsx("text",{x:Math.min(u,o)+4,y:t-9,children:r})]})}const I4=c.forwardRef(({data:u,series:t,className:o,ariaLabel:l="Столбчатый график",height:r=240,currentId:a,selectedId:p,defaultSelectedId:j,onSelect:h,onBoundaryNavigate:S,reference:y,barRadius:I=4,barWidth:q,maxBarSize:U,minPointSize:P=0,mutedOpacity:Z=.45,mutedColor:u4,selectedGlow:X=0,showValueLabels:e4=!1,showGrid:H4=!0,showYAxis:m4=!0,showTooltip:m=!0,tooltip:F,formatValue:z=Lu,formatTooltipValue:t4=z},G4)=>{var C4,$4,j4;const[W4,U4]=c.useState(j),[X4,Y4]=c.useState(),[k,n4]=c.useState(),[T4,Q4]=c.useState(),[R,p4]=c.useState(),h4=c.useRef(null),_=c.useRef(new Map),i4=c.useRef(null),r4=p!==void 0,J4=r4?p:W4,f=u.find(e=>e.id===J4),w=r4||j!==void 0||!!h,E4=((C4=u.find(e=>e.id===a))==null?void 0:C4.id)??(($4=u[0])==null?void 0:$4.id),Y=w?(f==null?void 0:f.id)??E4:((j4=u.find(e=>e.id===X4))==null?void 0:j4.id)??E4,a4=k==null?void 0:k.id,s4=u.find(e=>e.id===a4),L=m&&F!==!1,o4=F===!1?0:(F==null?void 0:F.showDelay)??300,y4=F!==!1&&((F==null?void 0:F.animated)??!0),l4=Number.isFinite(o4)&&o4>0?o4:0,E=c.useMemo(()=>L&&(k!=null&&k.tipRequested)&&s4?{datum:s4,delay:l4}:void 0,[s4,k,l4,L]),b4=E&&(E.delay===0||E===T4)?M4(E.datum,t,t4):void 0,v=y==null?void 0:y.value,b=v!==void 0&&Number.isFinite(v),V=c.useMemo(()=>{if(!b)return;let e=Math.min(0,v),i=Math.max(0,v);return u.forEach(D=>{t.forEach(({key:A})=>{const B=J(D,A);B!==null&&(e=Math.min(e,B),i=Math.max(i,B))})}),$u(e,i)},[u,b,v,t]),B4=b&&(y!=null&&y.label)?`${y.label} ${z(v)}`:void 0,x4=e4&&u.some(e=>t.some(({key:i})=>(J(e,i)??0)<0))?14:0,T={top:b?18:e4?22:6,bottom:x4+(b?10:0),left:4,right:b?18:6},F4=b?30:Nu,D4=typeof q=="string"?Math.min(100,Math.max(0,Number.parseFloat(q))):void 0,Z4=typeof q=="number"?Math.min(q,U??q):void 0,uu=c.useMemo(()=>Array.from(u),[u]),eu=c.useMemo(()=>t.map(({key:e})=>i=>J(i,e)),[t]);c.useEffect(()=>{if(L||n4(i=>i!=null&&i.tipRequested?{...i,tipRequested:!1}:i),!(E!=null&&E.delay))return;const e=setTimeout(()=>Q4(E),E.delay);return()=>clearTimeout(e)},[E,L]),c.useEffect(()=>{var i;const e=i4.current;i4.current=null,e&&Y!==void 0&&(e===document.activeElement||!e.isConnected&&document.activeElement===document.body)&&((i=_.current.get(Y))==null||i.focus())},[Y]);const d4=e=>{r4||U4(e),h==null||h(e)},g4=e=>{var i;(i=_.current.get(e))==null||i.focus(),H(),d4(e)},c4=e=>{n4({id:e,tipRequested:L})},v4=(e,i)=>{w||Y4(i),e.currentTarget.matches(":focus-visible")&&c4(i)},H=()=>n4(void 0),A4=(e,i)=>{var M,Q,d;const{key:D,altKey:A,ctrlKey:B,metaKey:C,shiftKey:$}=e;if(A||B||C||$)return;let s;switch(D){case"ArrowLeft":s=i-1;break;case"ArrowRight":s=i+1;break;case"Home":s=0;break;case"End":s=u.length-1;break;default:return}e.preventDefault();const x=u[s];if(!w){const N=(x==null?void 0:x.id)??((M=u[i])==null?void 0:M.id);N!==void 0&&((Q=_.current.get(N))==null||Q.focus(),c4(N));return}x?i!==s&&(d4(x.id),(d=_.current.get(x.id))==null||d.focus(),m&&c4(x.id)):S&&(i4.current=e.currentTarget,S(s<0?-1:1))};return n.jsxs(ju,{ref:G4,className:o,$height:r,role:"group","aria-label":l,onPointerMove:a4?H:void 0,children:[b&&n.jsx(qu,{children:B4??`Ориентир ${z(v)}`}),n.jsx(Su,{"aria-hidden":"true",children:n.jsx(bu,{children:n.jsxs(Bu,{data:uu,margin:T,accessibilityLayer:!1,barGap:4,barCategoryGap:D4!==void 0?`${(100-D4)/2}%`:"15%",children:[H4&&n.jsx(xu,{vertical:!1,stroke:ou,strokeOpacity:.2}),n.jsx(Fu,{dataKey:"id",height:F4,tick:!1,axisLine:!1,tickLine:!1}),n.jsx(Du,{width:w4,hide:!m4,axisLine:!1,tickLine:!1,tick:{fill:lu},tickFormatter:z,domain:V==null?void 0:V.domain,ticks:V==null?void 0:V.ticks,allowDataOverflow:!!V}),w&&n.jsx(Pu,{data:u,bottomInset:T.bottom,onSelect:g4}),n.jsx(Ku,{data:u,bottomInset:x4+(b?7:0),currentId:a,selectedId:(f==null?void 0:f.id)??a4,hoveredId:m?R==null?void 0:R.id:void 0}),t.map((e,i)=>{const D=e.color??R4[i%R4.length]??_4,A=B=>{const{x:C,y:$,width:s,height:x,value:M,originalDataIndex:Q}=B,d=u[Q];if(!d||typeof M!="number"||s<=0)return null;const N=!!f&&d.id!==f.id,f4=N?u4??D:D,tu=d.isFuture?{color:f4,definition:Ou}:f4,S4=(R==null?void 0:R.id)===d.id&&R.key===e.key,q4=n.jsxs("g",{onPointerEnter:m?()=>p4({id:d.id,key:e.key}):void 0,onPointerLeave:m?()=>{p4(G=>(G==null?void 0:G.id)===d.id&&G.key===e.key?void 0:G)}:void 0,children:[n.jsx(_u,{$glow:(f==null?void 0:f.id)===d.id?X:0,$color:f4,x:C,y:$,width:s,height:x,radius:I,fill:tu}),m&&x===0&&n.jsx("rect",{x:C,y:$-V4,width:s,height:V4,fill:"transparent"})]});return n.jsxs("g",{opacity:N&&!d.isFuture?Z:1,cursor:w?"pointer":void 0,onClick:w?()=>g4(d.id):void 0,children:[L?n.jsx(Iu,{$active:S4,$animated:y4,hidden:!S4,target:q4,trigger:"hover",delayOpen:l4,placement:"top",portal:h4,flip:!0,shift:!0,children:`${d.fullLabel??d.label} · ${z4(d,e,t4(M))}`},d.id):q4,e4&&n.jsx("text",{x:C+s/2,y:$+(M<0?13:-5),textAnchor:"middle",fill:W,pointerEvents:"none",children:z(M)})]})};return n.jsx(gu,{dataKey:eu[i],name:e.label,fill:D,barSize:Z4,maxBarSize:U,minPointSize:P,isAnimationActive:!1,shape:A},e.key)}),b&&n.jsx(vu,{y:v,ifOverflow:"extendDomain",zIndex:400,shape:n.jsx(zu,{label:B4})})]})})}),n.jsx("div",{ref:h4,hidden:!!E}),b4&&n.jsx(Ru,{$animated:y4,"aria-hidden":"true",children:b4}),n.jsx(wu,{$left:T.left+(m4?w4:0),$right:T.right,$height:F4,children:u.map((e,i)=>{const D=(f==null?void 0:f.id)===e.id,A=e.id===a,B=e.id===Y?0:-1,C=M4(e,t,t4),$=s=>{s?_.current.set(e.id,s):_.current.delete(e.id)};return w?n.jsx(Vu,{ref:$,"aria-current":A||void 0,"aria-label":C,"aria-pressed":D,tabIndex:B,type:"button",onClick:s=>{s.detail>0&&H(),d4(e.id)},onFocus:m?s=>v4(s,e.id):void 0,onBlur:m?H:void 0,onKeyDown:s=>A4(s,i)},e.id):n.jsx(Mu,{ref:m?$:void 0,role:"img","aria-current":A||void 0,"aria-label":C,tabIndex:m?B:void 0,onFocus:m?s=>v4(s,e.id):void 0,onBlur:m?H:void 0,onKeyDown:m?s=>A4(s,i):void 0},e.id)})})]})});try{I4.displayName="BarChart",I4.__docgenInfo={description:"",displayName:"BarChart",props:{data:{defaultValue:null,description:"Категории в порядке отображения.",name:"data",required:!0,type:{name:"readonly BarChartDatum[]"}},series:{defaultValue:null,description:"Ряды в порядке отображения внутри каждой категории.",name:"series",required:!0,type:{name:"readonly BarChartSeries[]"}},className:{defaultValue:null,description:"CSS-класс корневого элемента.",name:"className",required:!1,type:{name:"string"}},ariaLabel:{defaultValue:{value:"Столбчатый график"},description:"Доступное название графика.",name:"ariaLabel",required:!1,type:{name:"string"}},height:{defaultValue:{value:"240"},description:"Высота графика в пикселях или в единицах CSS.",name:"height",required:!1,type:{name:"string | number"}},currentId:{defaultValue:null,description:"Текущая категория. Её подпись выделяется независимо от выбора.",name:"currentId",required:!1,type:{name:"string"}},selectedId:{defaultValue:null,description:"Управляемый выбор категории. null сбрасывает выбор.",name:"selectedId",required:!1,type:{name:"string"}},defaultSelectedId:{defaultValue:null,description:"Начальный выбор в неуправляемом режиме.",name:"defaultSelectedId",required:!1,type:{name:"string"}},onSelect:{defaultValue:null,description:"Вызывается при выборе категории мышью или с клавиатуры.",name:"onSelect",required:!1,type:{name:"(id: string) => void"}},onBoundaryNavigate:{defaultValue:null,description:"Вызывается при переходе стрелкой за край видимого диапазона категорий.",name:"onBoundaryNavigate",required:!1,type:{name:"(direction: 1 | -1) => void"}},reference:{defaultValue:null,description:"Горизонтальная линия с отметками на концах.",name:"reference",required:!1,type:{name:"BarChartReference"}},barRadius:{defaultValue:{value:"4"},description:"Радиус скругления столбцов в пикселях.",name:"barRadius",required:!1,type:{name:"number"}},barWidth:{defaultValue:null,description:"Ширина столбца в пикселях или ширина группы в процентах от полосы категории.",name:"barWidth",required:!1,type:{name:"number | `${number}%`"}},maxBarSize:{defaultValue:null,description:"Максимальная ширина столбца в пикселях. По умолчанию без ограничения.",name:"maxBarSize",required:!1,type:{name:"number"}},minPointSize:{defaultValue:{value:"0"},description:"Минимальная высота столбца в пикселях, в том числе для нулевого значения.",name:"minPointSize",required:!1,type:{name:"number"}},mutedOpacity:{defaultValue:{value:"0.45"},description:"Непрозрачность остальных категорий, когда одна выбрана.",name:"mutedOpacity",required:!1,type:{name:"number"}},mutedColor:{defaultValue:null,description:"Цвет остальных категорий, когда одна выбрана. По умолчанию сохраняется цвет ряда.",name:"mutedColor",required:!1,type:{name:"string"}},selectedGlow:{defaultValue:{value:"0"},description:"Интенсивность свечения выбранного столбца от 0 до 1. По умолчанию 0.",name:"selectedGlow",required:!1,type:{name:"number"}},showValueLabels:{defaultValue:{value:"false"},description:"Подписи значений у столбцов.",name:"showValueLabels",required:!1,type:{name:"boolean"}},showGrid:{defaultValue:{value:"true"},description:"Горизонтальная сетка.",name:"showGrid",required:!1,type:{name:"boolean"}},showYAxis:{defaultValue:{value:"true"},description:"Подписи числовой оси.",name:"showYAxis",required:!1,type:{name:"boolean"}},showTooltip:{defaultValue:{value:"true"},description:`Подсказка при наведении. В графике без выбора категории
значения также доступны при переходе клавишей Tab и стрелками.`,name:"showTooltip",required:!1,type:{name:"boolean"}},tooltip:{defaultValue:null,description:"Настройки подсказки над данными. false скрывает её, сохраняя наведение и навигацию.",name:"tooltip",required:!1,type:{name:"false | BarChartTooltipOptions"}},formatValue:{defaultValue:{value:"new Intl.NumberFormat('ru-RU').format"},description:"Форматирование значений. По умолчанию применяется локаль ru-RU.",name:"formatValue",required:!1,type:{name:"(value: number) => string"}},formatTooltipValue:{defaultValue:{value:"new Intl.NumberFormat('ru-RU').format"},description:"Форматирование значений в подсказке. По умолчанию используется formatValue.",name:"formatTooltipValue",required:!1,type:{name:"(value: number) => string"}}}}}catch{}export{I4 as B};
