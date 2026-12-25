import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{el as i,ha as ee,ma as te,tl as ne}from"./vendor-DIr9kBUf.js";import{C as a,b as re,w as ie,y as ae}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as oe,Bi as se,Br as o,H as ce,Jr as s,Kn as le,On as ue,V as de,Vi as fe,Vr as pe,Wn as me,di as he,dt as ge,fi as _e,ft as ve,ka as ye,kn as be,qn as xe,qr as Se,ui as Ce}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{Vd as we,_P as Te,dy as c,hA as Ee,rk as De,xy as Oe}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as ke}from"./icons-D_w98XEK.js";import{c as Ae,m as l}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{n as je,t as Me}from"./TextField-cBr4ULAU.js";import{n as Ne,t as Pe}from"./DocPair-mLINfgkj.js";import{a as Fe,i as Ie,n as Le,r as Re}from"./ScreenSwitch-wibnld3Q.js";import{n as ze,t as Be}from"./ViewportFrame-DURgw__u.js";import{n as Ve,r as He,t as Ue}from"./Measure-ciDwMCl7.js";import{n as We,t as Ge}from"./LeftPanel-dUBJHeGy.js";import{n as Ke,t as qe}from"./MassActionsStatic-DxqPhcbx.js";import{g as u,h as Je,n as Ye,t as d}from"./Widget-1PczSCGq.js";var Xe=t({BodyScroll:()=>z,Collapsed:()=>I,CollapsedSteps:()=>H,CollapsedView:()=>V,Footer:()=>B,Header:()=>L,MassActionsButtons:()=>Y,MassActionsSelectAll:()=>J,PairAccent:()=>Z,Playground:()=>k,Resize:()=>U,SegmentPlacement:()=>Q,Spacing1280:()=>P,Spacing1440:()=>N,SpacingLive:()=>F,SubHeader:()=>R,SubHeaderButtons:()=>X,TreeCollapsed:()=>$,__namedExportsOrder:()=>Ct,default:()=>Ze}),f,p,Ze,m,h,Qe,$e,g,et,tt,nt,_,v,y,b,rt,x,S,it,C,w,T,E,D,O,at,k,A,ot,j,st,ct,lt,M,ut,dt,ft,N,P,F,pt,I,L,R,z,B,V,mt,H,ht,U,gt,W,_t,G,K,q,vt,J,yt,Y,bt,X,xt,Z,Q,St,$,Ct;function wt(){return(wt=e((()=>{oe(),fe(),_e(),pe(),We(),ce(),ee(),Ke(),xe(),ne(),be(),je(),ve(),Ce(),Ye(),Je(),Ae(),ke(),ie(),re(),f=n(),Ne(),He(),ze(),Ie(),p=r(),Ze={title:`Layout Organisms/LeftPanel/Для дизайнеров`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},m=`lp-doc-panel`,h=`lp-doc-expanded`,Qe=`lp-doc-collapsed`,$e=`lp-doc-center`,g=`lp-doc-footer-feature`,et=[`Основной план`,`План блока`,`Персональный план`,`Журнал публикаций`,`Сводный отчёт`,`Черновики`,`Шаблоны`,`Архив планов`,`Заявки`,`Согласования`,`Отчёт за квартал`,`Отчёт за год`,`Справочники`,`Настройки доступа`,`История изменений`,`Корзина`],tt={padding:l.x4,borderRadius:l.x2,border:`1px dashed ${a.surfaceInfo}`,color:a.surfaceInfo,backgroundColor:a.surfaceAccentMinor},nt=({children:e})=>(0,p.jsx)(`div`,{style:tt,children:(0,p.jsx)(s,{children:e})}),_=({children:e})=>(0,p.jsx)(`div`,{style:{marginTop:8,font:`400 12px/16px sans-serif`,color:`#5c636b`},children:e}),v=({count:e=6})=>(0,p.jsx)(de,{children:et.slice(0,e).map(e=>(0,p.jsx)(te,{children:e},e))}),y=({children:e})=>(0,p.jsx)(`div`,{className:$e,style:{flex:1,minWidth:0,padding:16,borderRadius:16,backgroundColor:a.surfaceSolidCard,boxShadow:ae.shadowDownSoftS},children:e??(0,p.jsx)(s,{style:{color:a.textSecondary},children:`Центральный блок`})}),b=({height:e=400,children:t})=>(0,p.jsx)(`div`,{style:{display:`flex`,height:e},children:t}),rt=({size:e,labels:t=[`Label`,`Label`]})=>(0,p.jsx)(i,{defaultSelected:[`item_0`],children:(0,p.jsx)(me,{hasBackground:!0,size:e,stretch:!0,children:t.map((t,n)=>(0,p.jsx)(le,{view:`secondary`,value:`item_${n}`,label:t,size:e},n))})}),x=(e,t=(0,p.jsx)(Ee,{}),n=`secondary`)=>(0,p.jsx)(o,{size:e,view:n,style:{aspectRatio:`1 / 1`},children:t}),S=e=>t=>{let n=e.lButton===!0?x(t):e.lButton||null,r=e.rButton===!0?x(t):e.rButton||null,i=e.botSlot===!0?(0,p.jsx)(nt,{children:`Bot Slot`}):e.botSlot||null;return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:l.x8},children:[e.segment?(0,p.jsx)(rt,{size:t,labels:e.segmentLabels}):null,e.search===!1?null:(0,p.jsxs)(`div`,{style:{display:`flex`,gap:l.x4},children:[(0,p.jsx)(`div`,{style:{flex:1,minWidth:0},children:(0,p.jsx)(Me,{size:t,placeholder:`Поиск`})}),n,r]}),i]})},it={overflow:`hidden`,columnGap:`56px !important`},C=e=>({buttonSize:t})=>{let n=e.header!==!1,r=e.subHeader?e.subHeader(t):null;return(0,p.jsxs)(d,{$css:{overflow:`hidden`},children:[n||r?(0,p.jsx)(d.Header,{title:n?e.title??`Title`:void 0,titleSize:e.titleSize??`H4`,badge:n&&e.badge?{text:`Label`,size:`s`,transparent:!0}:void 0,subTitle:n&&e.description?`Description`:void 0,bottomBlock:r&&e.reserveToggle?(0,p.jsx)(`div`,{style:{paddingRight:48},children:r}):r,$css:n?it:{overflow:`hidden`,[`& .${u.headerBottomBlock}`]:{marginTop:0}}}):null,(0,p.jsx)(d.Content,{children:e.body??(0,p.jsx)(v,{})}),e.footer?(0,p.jsx)(d.Footer,{children:e.footer(t)}):null]})},w=e=>(0,p.jsx)(ye,{size:e,view:`secondary`,stretching:`filled`,children:`Label`}),T=(e=[(0,p.jsx)(we,{},`search`),(0,p.jsx)(Ee,{},`group`),(0,p.jsx)(c,{},`plus`)])=>({buttonSize:t})=>(0,p.jsx)(p.Fragment,{children:e.map((e,n)=>(0,p.jsx)(o,{size:t,view:`secondary`,children:e},n))}),E=({buttonSize:e})=>(0,p.jsx)(o,{className:g,size:e,view:`secondary`,children:(0,p.jsx)(Ee,{})}),D=({collapsed:e=!1,width:t=320,adaptive:n=!1,containerProps:r,...i})=>{let ee=(0,f.useState)(e),te=(0,f.useState)(e?void 0:t);return(0,p.jsx)(Ge,{disableMediaAdaptive:!n,collapseState:ee,widthState:te,containerProps:{...r,className:m},contentProps:{className:h},collapsedContentProps:{className:Qe},...i})},O={title:`Title`,badge:!0,description:!0,subHeader:S({segment:!0,lButton:!0,rButton:!0}),footer:w},at=e=>{let t=(0,f.useState)(e.Collapsed),n=(0,f.useState)(e.Collapsed?void 0:360),[,r]=t,[,i]=n;return(0,f.useEffect)(()=>{r(e.Collapsed),i(e.Collapsed?72:360)},[e.Collapsed,r,i]),(0,p.jsxs)(b,{height:520,children:[(0,p.jsx)(Ge,{disableMediaAdaptive:(e.Экран??`Текущий`)===`Текущий`,collapseState:t,widthState:n,showResizeable:e.Resize,showToggleButton:e.ShowCollapse,containerProps:{className:m},expandedContent:C({header:e.Header,title:e.Text,titleSize:e.TitleSize,badge:e[`R Badge`],description:e.Description,reserveToggle:!e.Header&&e.ShowCollapse,subHeader:e.SubHeader?S({segment:e.Segment,search:e[`Search bar`],lButton:e[`L Button`],rButton:e[`R Button`],botSlot:e[`Bot Slot`]}):void 0,body:(0,p.jsx)(v,{count:10}),footer:e.Footer?w:void 0}),collapsedContent:e.Features?T():null,collapsedFooterContent:e[`Footer Features`]?E:null}),(0,p.jsx)(y,{})]})},k={decorators:[Fe],name:`Живая настройка`,args:{...Le,Collapsed:!1,Resize:!0,Header:!0,SubHeader:!0,Footer:!0,ShowCollapse:!0,TitleSize:`H4`,Text:`Title`,"R Badge":!0,Description:!0,Segment:!0,"Search bar":!0,"L Button":!0,"R Button":!0,"Bot Slot":!1,Features:!0,"Footer Features":!0},argTypes:{...Re,Collapsed:{control:`boolean`,description:`Свёрнутый вид`},Resize:{control:`boolean`,description:`Полоска ресайза на правой границе`},Header:{control:`boolean`,description:`Шапка панели`},SubHeader:{control:`boolean`,description:`Блок под шапкой: сегмент, поиск, кнопки`},Footer:{control:`boolean`,description:`Блок внизу панели`},ShowCollapse:{control:`boolean`,description:`Кнопка сворачивания`},TitleSize:{control:`inline-radio`,options:[`H3`,`H4`,`H5`],description:`Размер заголовка`,if:{arg:`Header`,truthy:!0}},Text:{control:`text`,description:`Текст заголовка`,if:{arg:`Header`,truthy:!0}},"R Badge":{control:`boolean`,description:`Бадж справа от заголовка`,if:{arg:`Header`,truthy:!0}},Description:{control:`boolean`,description:`Описание под заголовком`,if:{arg:`Header`,truthy:!0}},Segment:{control:`boolean`,description:`Сегмент над поиском`,if:{arg:`SubHeader`,truthy:!0}},"Search bar":{control:`boolean`,description:`Строка поиска с кнопками`,if:{arg:`SubHeader`,truthy:!0}},"L Button":{control:`boolean`,description:`Левая кнопка справа от поиска`,if:{arg:`Search bar`,truthy:!0}},"R Button":{control:`boolean`,description:`Правая кнопка справа от поиска`,if:{arg:`Search bar`,truthy:!0}},"Bot Slot":{control:`boolean`,description:`Кастомный слот под поиском`,if:{arg:`SubHeader`,truthy:!0}},Features:{control:`boolean`,description:`Кнопки фич в свёрнутом виде`},"Footer Features":{control:`boolean`,description:`Кнопки фич внизу свёрнутой панели`}},render:e=>(0,p.jsx)(at,{...e})},A=`.${m} > div:last-child`,ot=`.${m} > div:first-child`,j=`.${Qe} button`,st=[{a:`.${m}`,b:`.${$e}`,dir:`h`,tone:`outer`},{a:`&`,b:`.${h} .${u.header}`,dir:`v`},{a:`&`,b:`.${h} .${u.headerTitlesBox}`,dir:`h`},{a:`.${h} .${u.headerBottomBlock}`,b:A,dir:`h`},{a:`.${h} .${u.slotBlock}`,b:`&`,dir:`v`}],ct=[{a:`&`,b:j,dir:`h`},{a:`.${g}`,b:A,dir:`h`},{a:ot,b:`&`,dir:`h`},{a:`.${g}`,b:`&`,dir:`v`}],lt=[{a:`&`,b:j,dir:`v`},{a:`&`,b:j,dir:`h`},{a:j,b:`&`,dir:`h`},{a:`.${g}`,b:`&`,dir:`v`}],M=({text:e,children:t})=>{let n=(0,f.useRef)(null),[r,i]=(0,f.useState)();return(0,f.useLayoutEffect)(()=>{let e=n.current?.querySelector(`.${m}`);if(!e)return;let t=()=>i(Math.round(e.getBoundingClientRect().width)),r=new ResizeObserver(t);return r.observe(e),t(),()=>r.disconnect()},[]),(0,p.jsxs)(`div`,{ref:n,children:[t,(0,p.jsxs)(_,{children:[e,`: `,r??`…`,` px`]})]})},ut=`lp-doc-measure`,dt=`.${ut} ${A} { z-index: 0 !important; }`,ft=()=>(0,p.jsxs)(`div`,{className:ut,style:{minHeight:`100vh`,boxSizing:`border-box`,padding:24,backgroundColor:`#f4f5f7`},children:[(0,p.jsx)(`style`,{children:dt}),(0,p.jsxs)(`div`,{style:{display:`flex`,gap:40,alignItems:`flex-start`},children:[(0,p.jsx)(M,{text:`Развёрнутая`,children:(0,p.jsxs)(Ue,{gaps:st,style:{display:`flex`,width:420,height:420},children:[(0,p.jsx)(D,{adaptive:!0,width:300,expandedContent:C({title:`Title`,description:!0,subHeader:S({rButton:!0}),body:(0,p.jsx)(v,{count:3}),footer:w})}),(0,p.jsx)(y,{children:(0,p.jsx)(`span`,{})})]})}),(0,p.jsx)(M,{text:`Свёрнутая с Resize`,children:(0,p.jsx)(Ue,{gaps:ct,style:{display:`flex`,width:`fit-content`,height:420},children:(0,p.jsx)(D,{adaptive:!0,collapsed:!0,containerProps:{style:{marginRight:0}},collapsedFooterContent:E})})}),(0,p.jsx)(M,{text:`Свёрнутая без Resize`,children:(0,p.jsx)(Ue,{gaps:lt,style:{display:`flex`,width:`fit-content`,height:420},children:(0,p.jsx)(D,{adaptive:!0,collapsed:!0,showResizeable:!1,containerProps:{style:{marginRight:0}},collapsedFooterContent:E})})})]}),(0,p.jsx)(Ve,{})]}),N={name:`Замер в окне 1440 px`,parameters:{layout:`fullscreen`},render:()=>(0,p.jsx)(ft,{})},P={name:`Замер в окне 1280 px`,parameters:{layout:`fullscreen`},render:()=>(0,p.jsx)(ft,{})},F={name:`Отступы на живом компоненте`,render:()=>(0,p.jsxs)(`div`,{style:{display:`grid`,gap:32},children:[(0,p.jsx)(Be,{storyId:`layout-organisms-leftpanel-для-дизайнеров--spacing-1440`,width:1440,height:540,visibleWidth:860,caption:`Окно шириной 1440 px`}),(0,p.jsx)(Be,{storyId:`layout-organisms-leftpanel-для-дизайнеров--spacing-1280`,width:1280,height:540,visibleWidth:860,caption:`Окно шириной 1280 px: свёрнутая панель 56 px, внешний отступ 16 px, кнопки и поиск XS`})]})},pt=e=>(0,p.jsxs)(b,{children:[(0,p.jsx)(D,{collapsed:e,width:240,expandedContent:C({subHeader:S({rButton:!0}),footer:w}),collapsedContent:T(),collapsedFooterContent:E}),(0,p.jsx)(y,{})]}),I={name:`Collapsed`,render:()=>(0,p.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(320px, 1fr))`,gap:24},children:[(0,p.jsxs)(`div`,{children:[pt(!1),(0,p.jsx)(_,{children:`Collapsed = Off`})]}),(0,p.jsxs)(`div`,{children:[pt(!0),(0,p.jsx)(_,{children:`Collapsed = On`})]})]})},L={name:`Header`,render:()=>(0,p.jsx)(`div`,{style:{display:`flex`,height:200},children:[`H3`,`H4`,`H5`].map(e=>(0,p.jsx)(D,{width:260,showResizeable:!1,expandedContent:C({title:e,titleSize:e,badge:!0,description:!0,body:(0,p.jsx)(`span`,{})})},e))})},R={name:`Sub-header`,render:()=>(0,p.jsxs)(b,{children:[(0,p.jsx)(D,{width:360,expandedContent:C({subHeader:S({segment:!0,lButton:!0,rButton:!0})})}),(0,p.jsx)(y,{})]})},z={name:`Body со скроллом`,render:()=>(0,p.jsxs)(b,{children:[(0,p.jsx)(D,{width:320,expandedContent:C({subHeader:S({rButton:!0}),body:(0,p.jsx)(v,{count:16})})}),(0,p.jsx)(y,{})]})},B={name:`Footer`,render:()=>(0,p.jsxs)(b,{children:[(0,p.jsx)(D,{width:320,expandedContent:C({subHeader:S({rButton:!0}),body:(0,p.jsx)(v,{count:16}),footer:w})}),(0,p.jsx)(y,{})]})},V={name:`Свёрнутый вид`,render:()=>(0,p.jsxs)(b,{children:[(0,p.jsx)(D,{collapsed:!0,expandedContent:C(O),collapsedContent:T(),collapsedFooterContent:E}),(0,p.jsx)(y,{})]})},mt=Array.from({length:10},(e,t)=>({indicator:t+1,height:`44px`})),H={name:`Шаги в свёрнутом виде`,render:()=>(0,p.jsxs)(b,{height:540,children:[(0,p.jsx)(D,{collapsed:!0,expandedContent:C(O),collapsedContent:(0,p.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`},children:(0,p.jsx)(ue,{orientation:`vertical`,hasContent:`none`,items:mt,current:2,size:`m`})})}),(0,p.jsx)(y,{})]})},ht=()=>{let e=(0,f.useState)(!1),t=(0,f.useState)(360),[n]=e,[r]=t;return(0,p.jsxs)(b,{height:420,children:[(0,p.jsx)(Ge,{disableMediaAdaptive:!0,collapseState:e,widthState:t,containerProps:{className:m},expandedContent:C(O),collapsedContent:T(),collapsedFooterContent:E}),(0,p.jsxs)(y,{children:[(0,p.jsxs)(Se,{children:[n?`Панель свёрнута`:`Панель развёрнута`,`, ширина`,` `,Math.round(r??72),` px`]}),(0,p.jsx)(s,{style:{marginTop:8,color:a.textSecondary},children:`Потяните полоску на правой границе панели`})]})]})},U={name:`Ресайз`,render:()=>(0,p.jsx)(ht,{})},gt=[{key:`reports`,title:`Отчёты`,children:[{key:`r1`,title:`Отчёт за январь`},{key:`r2`,title:`Отчёт за февраль`},{key:`r3`,title:`Отчёт за март`}]},{key:`plans`,title:`Планы`,children:[{key:`p1`,title:`Основной план`},{key:`p2`,title:`Персональный план`}]},{key:`journal`,title:`Журнал публикаций`}],W=[`r1`,`r2`,`r3`,`p1`,`p2`,`journal`],_t=[`reports`,`plans`,...W],G=(0,p.jsx)(ye,{text:`Label`,contentLeft:(0,p.jsx)(Oe,{}),size:`s`,view:`secondary`,style:{flexGrow:1}}),K=(0,p.jsx)(o,{size:`s`,view:`secondary`,children:(0,p.jsx)(Te,{})}),q=(0,p.jsx)(o,{size:`s`,view:`secondary`,children:(0,p.jsx)(Oe,{})}),vt=()=>{let[e,t]=(0,f.useState)([`reports`,`r1`,`r2`,`r3`]),n=W.filter(t=>e.includes(t)).length;return(0,p.jsxs)(b,{height:480,children:[(0,p.jsx)(D,{width:360,expandedContent:C({subHeader:S({rButton:!0}),body:(0,p.jsxs)(`div`,{style:{display:`grid`,gap:l.x4},children:[(0,p.jsx)(se,{size:`m`,label:`Выбрать всё`,checked:n===W.length,indeterminate:n>0&&n<W.length,onChange:e=>t(e.target.checked?_t:[])}),(0,p.jsx)(ge,{size:`s`,items:gt,checkable:!0,defaultExpandAll:!0,checkedKeys:e,onTreeCheck:e=>t(e)})]}),footer:()=>(0,p.jsxs)(qe,{position:`static`,show:n>0,children:[K,G,G]})})}),(0,p.jsx)(y,{})]})},J={name:`Mass Actions: выбрать всё`,render:()=>(0,p.jsx)(vt,{})},yt=[[`Одна кнопка`,G],[`Две кнопки`,(0,p.jsxs)(p.Fragment,{children:[G,G]})],[`«Ещё» и кнопка`,(0,p.jsxs)(p.Fragment,{children:[K,G]})],[`«Ещё» и две кнопки`,(0,p.jsxs)(p.Fragment,{children:[K,G,G]})],[`«Ещё», IconButton и кнопка`,(0,p.jsxs)(p.Fragment,{children:[K,q,G]})],[`Две IconButton и кнопка`,(0,p.jsxs)(p.Fragment,{children:[q,q,G]})]],Y={name:`Mass Actions: комбинации кнопок`,render:()=>(0,p.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(260px, 1fr))`,gap:24},children:yt.map(([e,t])=>(0,p.jsxs)(`div`,{children:[(0,p.jsx)(qe,{position:`static`,children:t}),(0,p.jsx)(_,{children:e})]},e))})},bt=(e,t)=>(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{style:{display:`flex`,height:220},children:(0,p.jsx)(D,{width:320,showResizeable:!1,expandedContent:C({subHeader:e,body:(0,p.jsx)(v,{count:3})})})}),(0,p.jsx)(_,{children:t})]}),X={name:`Кнопки в Sub-header`,render:()=>(0,p.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(300px, 1fr))`,gap:24},children:[bt(e=>S({rButton:x(e,(0,p.jsx)(c,{}),`accent`)})(e),`Одна акцентная кнопка`),bt(e=>S({lButton:x(e,(0,p.jsx)(Te,{})),rButton:x(e,(0,p.jsx)(c,{}),`accent`)})(e),`Действий больше 2: «...» с выпадающим списком и главное действие`)]})},xt=e=>(0,p.jsxs)(`div`,{style:{display:`flex`,height:240},children:[(0,p.jsx)(D,{width:240,showResizeable:!1,expandedContent:C({subHeader:t=>S({rButton:x(t,(0,p.jsx)(c,{}),e)})(t),body:(0,p.jsx)(v,{count:2})})}),(0,p.jsx)(y,{children:(0,p.jsx)(ye,{size:`s`,view:`accent`,text:`Label`})})]}),Z={name:`Пара: акцентная кнопка`,render:()=>(0,p.jsx)(Pe,{goodText:`На странице уже есть акцентная кнопка: в Sub-header кнопка Dark`,badText:`Две акцентные кнопки на странице`,good:xt(`dark`),bad:xt(`accent`)})},Q={name:`Segment над поиском или под поиском`,render:()=>(0,p.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(300px, 1fr))`,gap:24},children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{style:{display:`flex`,height:260},children:(0,p.jsx)(D,{width:320,showResizeable:!1,expandedContent:C({title:`Список`,subHeader:e=>S({lButton:!0,rButton:!0,botSlot:(0,p.jsx)(rt,{size:e,labels:[`Области`,`Объекты`]})})(e),body:(0,p.jsx)(v,{count:3})})})}),(0,p.jsx)(_,{children:`Поиск общий: сегменты под поиском, в Bot Slot`})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{style:{display:`flex`,height:260},children:(0,p.jsx)(D,{width:320,showResizeable:!1,expandedContent:C({title:`Список`,subHeader:S({segment:!0,segmentLabels:[`Области`,`Объекты`],lButton:!0,rButton:!0}),body:(0,p.jsx)(v,{count:3})})})}),(0,p.jsx)(_,{children:`Поиск раздельный: сегменты над поиском`})]})]})},St=et.slice(0,4).map((e,t)=>({label:e,value:`item_${t}`})),$={name:`Иконка дерева в свёрнутом виде`,render:()=>(0,p.jsxs)(b,{children:[(0,p.jsx)(D,{collapsed:!0,expandedContent:C(O),collapsedContent:({buttonSize:e})=>(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(o,{size:e,view:`secondary`,children:(0,p.jsx)(we,{})}),(0,p.jsx)(o,{size:e,view:`secondary`,children:(0,p.jsx)(c,{})}),(0,p.jsx)(he,{items:St,portal:`document`,placement:`right-start`,children:(0,p.jsx)(o,{size:e,view:`secondary`,children:(0,p.jsx)(De,{})})})]}),collapsedFooterContent:E}),(0,p.jsx)(y,{children:(0,p.jsx)(s,{style:{color:a.textSecondary},children:`Нажмите на иконку дерева в свёрнутой панели`})})]})},Ct=[`Playground`,`Spacing1440`,`Spacing1280`,`SpacingLive`,`Collapsed`,`Header`,`SubHeader`,`BodyScroll`,`Footer`,`CollapsedView`,`CollapsedSteps`,`Resize`,`MassActionsSelectAll`,`MassActionsButtons`,`SubHeaderButtons`,`PairAccent`,`SegmentPlacement`,`TreeCollapsed`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  decorators: [withScreen],
  name: 'Живая настройка',
  args: {
    ...SCREEN_ARGS,
    Collapsed: false,
    Resize: true,
    Header: true,
    SubHeader: true,
    Footer: true,
    ShowCollapse: true,
    TitleSize: 'H4',
    Text: 'Title',
    'R Badge': true,
    Description: true,
    Segment: true,
    'Search bar': true,
    'L Button': true,
    'R Button': true,
    'Bot Slot': false,
    Features: true,
    'Footer Features': true
  },
  argTypes: {
    ...SCREEN_ARG_TYPES,
    Collapsed: {
      control: 'boolean',
      description: 'Свёрнутый вид'
    },
    Resize: {
      control: 'boolean',
      description: 'Полоска ресайза на правой границе'
    },
    Header: {
      control: 'boolean',
      description: 'Шапка панели'
    },
    SubHeader: {
      control: 'boolean',
      description: 'Блок под шапкой: сегмент, поиск, кнопки'
    },
    Footer: {
      control: 'boolean',
      description: 'Блок внизу панели'
    },
    ShowCollapse: {
      control: 'boolean',
      description: 'Кнопка сворачивания'
    },
    TitleSize: {
      control: 'inline-radio',
      options: ['H3', 'H4', 'H5'],
      description: 'Размер заголовка',
      if: {
        arg: 'Header',
        truthy: true
      }
    },
    Text: {
      control: 'text',
      description: 'Текст заголовка',
      if: {
        arg: 'Header',
        truthy: true
      }
    },
    'R Badge': {
      control: 'boolean',
      description: 'Бадж справа от заголовка',
      if: {
        arg: 'Header',
        truthy: true
      }
    },
    Description: {
      control: 'boolean',
      description: 'Описание под заголовком',
      if: {
        arg: 'Header',
        truthy: true
      }
    },
    Segment: {
      control: 'boolean',
      description: 'Сегмент над поиском',
      if: {
        arg: 'SubHeader',
        truthy: true
      }
    },
    'Search bar': {
      control: 'boolean',
      description: 'Строка поиска с кнопками',
      if: {
        arg: 'SubHeader',
        truthy: true
      }
    },
    'L Button': {
      control: 'boolean',
      description: 'Левая кнопка справа от поиска',
      if: {
        arg: 'Search bar',
        truthy: true
      }
    },
    'R Button': {
      control: 'boolean',
      description: 'Правая кнопка справа от поиска',
      if: {
        arg: 'Search bar',
        truthy: true
      }
    },
    'Bot Slot': {
      control: 'boolean',
      description: 'Кастомный слот под поиском',
      if: {
        arg: 'SubHeader',
        truthy: true
      }
    },
    Features: {
      control: 'boolean',
      description: 'Кнопки фич в свёрнутом виде'
    },
    'Footer Features': {
      control: 'boolean',
      description: 'Кнопки фич внизу свёрнутой панели'
    }
  },
  render: args => <PlaygroundView {...args} />
}`,...k.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Замер в окне 1440 px',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <SpacingWindow />
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Замер в окне 1280 px',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <SpacingWindow />
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Отступы на живом компоненте',
  render: () => <div style={{
    display: 'grid',
    gap: 32
  }}>
      <ViewportFrame storyId="layout-organisms-leftpanel-для-дизайнеров--spacing-1440" width={1440} height={540} visibleWidth={860} caption="Окно шириной 1440 px" />
      <ViewportFrame storyId="layout-organisms-leftpanel-для-дизайнеров--spacing-1280" width={1280} height={540} visibleWidth={860} caption="Окно шириной 1280 px: свёрнутая панель 56 px, внешний отступ 16 px, кнопки и поиск XS" />
    </div>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Collapsed',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: 24
  }}>
      <div>
        {collapsedPair(false)}
        <Caption>Collapsed = Off</Caption>
      </div>
      <div>
        {collapsedPair(true)}
        <Caption>Collapsed = On</Caption>
      </div>
    </div>
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Header',
  render: () => <div style={{
    display: 'flex',
    height: 200
  }}>
      {(['H3', 'H4', 'H5'] as const).map(size => <Panel key={size} width={260} showResizeable={false} expandedContent={expanded({
      title: size,
      titleSize: size,
      badge: true,
      description: true,
      body: <span />
    })} />)}
    </div>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Sub-header',
  render: () => <Page>
      <Panel width={360} expandedContent={expanded({
      subHeader: subHeader({
        segment: true,
        lButton: true,
        rButton: true
      })
    })} />
      <Center />
    </Page>
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Body со скроллом',
  render: () => <Page>
      <Panel width={320} expandedContent={expanded({
      subHeader: subHeader({
        rButton: true
      }),
      body: <ItemsList count={16} />
    })} />
      <Center />
    </Page>
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Footer',
  render: () => <Page>
      <Panel width={320} expandedContent={expanded({
      subHeader: subHeader({
        rButton: true
      }),
      body: <ItemsList count={16} />,
      footer: footerButton
    })} />
      <Center />
    </Page>
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Свёрнутый вид',
  render: () => <Page>
      <Panel collapsed expandedContent={expanded(standard)} collapsedContent={features()} collapsedFooterContent={footerFeatures} />
      <Center />
    </Page>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Шаги в свёрнутом виде',
  render: () => <Page height={540}>
      <Panel collapsed expandedContent={expanded(standard)} collapsedContent={<div style={{
      display: 'flex',
      justifyContent: 'center'
    }}>
            <Steps orientation="vertical" hasContent="none" items={STEP_ITEMS} current={2} size="m" />
          </div>} />
      <Center />
    </Page>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Ресайз',
  render: () => <ResizeView />
}`,...U.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Mass Actions: выбрать всё',
  render: () => <MassActionsView />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Mass Actions: комбинации кнопок',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: 24
  }}>
      {COMBINATIONS.map(([caption, content]) => <div key={caption}>
          <MassActionsStatic position="static">{content}</MassActionsStatic>
          <Caption>{caption}</Caption>
        </div>)}
    </div>
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Кнопки в Sub-header',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 24
  }}>
      {buttonsPanel(size => subHeader({
      rButton: iconButton(size, <IconPlus />, 'accent')
    })(size), 'Одна акцентная кнопка')}
      {buttonsPanel(size => subHeader({
      lButton: iconButton(size, <IconDotsVerticalCenteredOutline />),
      rButton: iconButton(size, <IconPlus />, 'accent')
    })(size), 'Действий больше 2: «...» с выпадающим списком и главное действие')}
    </div>
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Пара: акцентная кнопка',
  render: () => <DocPair goodText="На странице уже есть акцентная кнопка: в Sub-header кнопка Dark" badText="Две акцентные кнопки на странице" good={accentPage('dark')} bad={accentPage('accent')} />
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Segment над поиском или под поиском',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 24
  }}>
      <div>
        <div style={{
        display: 'flex',
        height: 260
      }}>
          <Panel width={320} showResizeable={false} expandedContent={expanded({
          title: 'Список',
          subHeader: size => subHeader({
            lButton: true,
            rButton: true,
            botSlot: <Segment size={size} labels={['Области', 'Объекты']} />
          })(size),
          body: <ItemsList count={3} />
        })} />
        </div>
        <Caption>Поиск общий: сегменты под поиском, в Bot Slot</Caption>
      </div>
      <div>
        <div style={{
        display: 'flex',
        height: 260
      }}>
          <Panel width={320} showResizeable={false} expandedContent={expanded({
          title: 'Список',
          subHeader: subHeader({
            segment: true,
            segmentLabels: ['Области', 'Объекты'],
            lButton: true,
            rButton: true
          }),
          body: <ItemsList count={3} />
        })} />
        </div>
        <Caption>Поиск раздельный: сегменты над поиском</Caption>
      </div>
    </div>
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Иконка дерева в свёрнутом виде',
  render: () => <Page>
      <Panel collapsed expandedContent={expanded(standard)} collapsedContent={({
      buttonSize
    }: LeftPanelSlotSizesProps) => <>
            <IconButton size={buttonSize} view="secondary">
              <IconSearch />
            </IconButton>
            <IconButton size={buttonSize} view="secondary">
              <IconPlus />
            </IconButton>
            <Dropdown items={TREE_MENU} portal="document" placement="right-start">
              <IconButton size={buttonSize} view="secondary">
                <IconHierarchy />
              </IconButton>
            </Dropdown>
          </>} collapsedFooterContent={footerFeatures} />
      <Center>
        <BodyS style={{
        color: textSecondary
      }}>
          Нажмите на иконку дерева в свёрнутой панели
        </BodyS>
      </Center>
    </Page>
}`,...$.parameters?.docs?.source}}}})))()}export{$ as _,B as a,Y as c,k as d,U as f,X as g,R as h,V as i,J as l,F as m,I as n,L as o,Q as p,H as r,Xe as s,z as t,Z as u,wt as v};