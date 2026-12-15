import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,v as a}from"./blocks-BtakO95Y.js";import{Lt as o,Rt as s,vi as c,yi as l}from"./vendor-C3AKnrk9.js";import{a as u,n as d,o as f}from"./styled-components-Cnzwz5kc.js";import{C as p,g as m,h,w as g}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as _,Br as v,Ct as y,Ii as b,Jr as ee,Li as x,Mr as te,Nr as S,Vr as C,ii as w,ka as ne,ma as re,ni as T,pa as ie,ri as E,ti as D,ui as O,wt as k}from"./@salutejs/sdds-finai-DLjyO-Pz.js";import{Cd as ae,Li as oe,UL as se,aD as ce,jw as le,qP as ue}from"./@salutejs/plasma-icons-DtQkQ12z.js";import{n as A}from"./icons-Cr42Of_-.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{r as de,t as fe}from"./ModalDFConfirmation-DA31tRuo.js";import{a as pe,t as me}from"./styles-BCIYaPkV.js";import{n as he,t as ge}from"./TextArea-wG7uqItf.js";import{t as j}from"./generateId-COiWSiw9.js";import{n as _e,t as ve}from"./react-markdown-B93eu4rW.js";import{n as ye,t as be}from"./rehype-sanitize-DyHFnu29.js";import{n as xe,t as Se}from"./remark-gfm-DdPHcR5V.js";import{n as Ce,t as we}from"./CopyButton-DbvZ6Y10.js";import{_ as M,a as Te,c as Ee,d as De,f as N,g as Oe,h as ke,i as P,l as Ae,m as je,n as Me,o as Ne,p as Pe,r as Fe,s as Ie,t as Le,u as Re,v as ze}from"./react-syntax-highlighter-CeLLrjP1.js";var F,I,L,R,z,B,V;function H(){return(H=e((()=>{F=`typing`,I={dev:`Например: Какие пропсы у Button?`,editorial:`Например: Как оформить ссылку в тексте?`,design:`Например: Какие отступы у карточки?`},L={dev:`Задай вопрос про компоненты библиотеки`,editorial:`Задай вопрос про оформление текстов`,design:`Задай вопрос про гайды, дизайн паттерны, компоненты дизайна`},R={dev:[{text:`Какие пропсы у Button?`},{text:`Как активировать фичу фильтрации в TableCanvas?`},{text:`Пример модального окна ModalDF`}],editorial:[{text:`Как правильно сформулировать текст ошибки?`},{text:`Как назвать вторичную кнопку, если основная — «Отменить»?`},{text:`Как оформить заголовок модального окна?`}],design:[{text:`Как переключить расположение файлов в Attach — в строку или столбец?`},{text:`Как в Switch добавить текст-пояснение (подпись) рядом с переключателем?`},{text:`Как в Pagination добавить возможность быстрого перехода на страницу по номеру?`}]},z={contentType:`dais-chat-contentType`},B={messages:[],chatHistory:[],inputValue:``,contentType:localStorage.getItem(z.contentType)||`dev`},V=[{value:`dev`,label:`Разработка`},{value:`editorial`,label:`Редполитика`},{value:`design`,label:`Дизайн (atoms)`}]})))()}function U({text:e}){return(0,Be.jsx)(we,{size:`xxs`,view:`clear`,text:`Скопировать ответ`,textOnCopied:`Скопировано`,copyText:e})}var Be;function Ve(){return(Ve=e((()=>{Ce(),Be=r();try{U.displayName=`CopyMessageButton`,U.__docgenInfo={description:``,displayName:`CopyMessageButton`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AiChatDAIS/components/CopyMessageButton.tsx`,methods:[],props:{text:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AiChatDAIS/components/CopyMessageButton.tsx`,name:`TypeLiteral`}],description:``,name:`text`,required:!0,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}function W({code:e}){let[t,n]=(0,He.useState)(!1);return(0,G.jsx)(y,{view:`onDark`,style:{position:`absolute`,bottom:`8px`,right:`8px`},children:(0,G.jsx)(v,{size:`xxs`,view:`clear`,onClick:()=>{navigator.clipboard.writeText(e).then(()=>{n(!0),setTimeout(()=>n(!1),2e3)})},title:t?`Скопировано`:`Скопировать код`,onMouseEnter:e=>{e.currentTarget.style.opacity=`1`},onMouseLeave:e=>{e.currentTarget.style.opacity=`0.6`},children:t?(0,G.jsx)(ue,{size:`xs`,color:`inherit`}):(0,G.jsx)(se,{size:`xs`,color:`inherit`})})})}var He,G;function Ue(){return(Ue=e((()=>{C(),k(),A(),He=n(),G=r();try{W.displayName=`CopyCodeAbsoluteButton`,W.__docgenInfo={description:``,displayName:`CopyCodeAbsoluteButton`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AiChatDAIS/components/CopyCodeAbsoluteButton.tsx`,methods:[],props:{code:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AiChatDAIS/components/CopyCodeAbsoluteButton.tsx`,name:`TypeLiteral`}],description:``,name:`code`,required:!0,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}var K,q;function We(){return(We=e((()=>{S(),O(),g(),ze(),Oe(),je(),De(),Ae(),Ie(),Te(),Fe(),Le(),u(),Ue(),K=r(),M.registerLanguage(`tsx`,Ne),M.registerLanguage(`jsx`,Ee),M.registerLanguage(`typescript`,P),M.registerLanguage(`ts`,P),M.registerLanguage(`javascript`,N),M.registerLanguage(`js`,N),M.registerLanguage(`bash`,ke),M.registerLanguage(`json`,Re),M.registerLanguage(`css`,Pe),q={h1:f(D)({marginBlock:`6px 10px`}),h2:f(T)({marginBlock:`6px 8px`}),h3:f(E)({marginBlock:`4px 6px`}),h4:f(w)({marginBlock:`4px 6px`}),h5:f(w)({marginBlock:`2px 4px`}),p:f(ee)({marginBlock:`2px 2px`}),a:({children:e,...t})=>(0,K.jsx)(te,{view:`accent`,target:`_blank`,rel:`noopener noreferrer`,...t,children:e}),table:f.table({width:`100%`,marginBlock:10,borderSpacing:0,borderRadius:6,boxShadow:`0 0 0 0.5px ${p.textTertiary}`,overflow:`hidden`,"th, td":{padding:`12px`,textAlign:`left`,borderBottom:`0.5px solid ${p.textTertiary}`,borderRight:`0.5px solid ${p.textTertiary}`},"th:last-child, td:last-child":{borderRight:`none`},"tr:last-child td":{borderBottom:`none`},th:{backgroundColor:`#ECF6FC`,fontWeight:`bold`}}),code({className:e,children:t,...n}){let r=/language-(\w+)/.exec(e||``),i=r?r[1]:``,a=String(t).replace(/\n$/,``);return i?(0,K.jsxs)(`div`,{style:{position:`relative`},children:[(0,K.jsx)(M,{style:Me,language:i,PreTag:`div`,customStyle:{margin:`8px 0`,padding:`12px 16px`,borderRadius:`8px`,fontSize:`13px`,lineHeight:`1.5`},children:a}),(0,K.jsx)(W,{code:a})]}):(0,K.jsx)(`code`,{className:e,style:{background:`rgba(0,0,0,0.08)`,padding:`1px 5px`,borderRadius:`4px`,fontSize:`13px`},...n,children:t})}}})))()}function Ge(e){return e.toLowerCase().includes(`отсутствует в документации`)}function Ke(e){switch(e){case`dev`:return`разработки`;case`editorial`:return`редполитики`;case`design`:return`дизайна`;default:return``}}function J({message:e,contentType:t,onSwitchContentType:n,send:r}){let i=e.role===`assistant`,a=e.className?.includes?.(F),[o,s]=(0,qe.useState)(V.filter(e=>e.value!==t&&!e.disabled).map(e=>e.value)),c=i&&!a&&e.text&&n&&e.userQuestion&&Ge(e.text),l=i&&!a&&e.text&&!c;return(0,Y.jsxs)(`div`,{className:`message ${e.role}`,children:[(0,Y.jsxs)(`div`,{className:`bubble`,children:[a&&(0,Y.jsxs)(`div`,{className:`typing`,children:[(0,Y.jsx)(`span`,{}),(0,Y.jsx)(`span`,{}),(0,Y.jsx)(`span`,{})]}),i&&e.text?(0,Y.jsx)(ve,{remarkPlugins:[xe],components:q,rehypePlugins:[[ye,Je]],children:e.text}):e.text,l&&(0,Y.jsx)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,marginTop:`4px`},children:(0,Y.jsx)(U,{text:e.text})}),c&&o.length>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ie,{className:`no-info-divider`}),(0,Y.jsxs)(`div`,{className:`no-info-text`,children:[`Можно задать этот вопрос в`,` `,(0,Y.jsx)(q.a,{href:`https://sberchat.bbbb.ru/#/chat/group28033339`,children:`чате поддержки`}),` `,`или:`]}),(0,Y.jsx)(`div`,{className:`no-info-chips`,children:o.map(t=>(0,Y.jsx)(b,{pilled:!0,size:`xs`,text:`Искать в разделе ${Ke(t)}`,view:`accent`,appearance:`transparent`,hasClear:!1,onClick:()=>{n?.(t),s([]),e.userQuestion&&r(e.userQuestion)},contentRight:(0,Y.jsx)(ae,{size:`xs`,color:`inherit`})},t))})]})]}),e.sources&&e.sources.length>0&&(0,Y.jsx)(`div`,{className:`sources`,children:e.sources.map(e=>(0,Y.jsx)(b,{className:`source-tag`,text:`${e.componentName} · ${e.chunkType}`,size:`xxs`,title:e.meta.url,view:`accent`,appearance:`transparent`,onClick:()=>{window.open(e.meta.url,`_blank`,`noopener,noreferrer`)},hasClear:!1,contentRight:(0,Y.jsx)(ce,{size:`xs`,color:`inherit`})},e.componentName))})]})}var qe,Y,Je;function Ye(){return(Ye=e((()=>{x(),re(),A(),qe=n(),_e(),be(),s(),Se(),H(),Ve(),We(),Y=r(),Je={...o,attributes:{...o.attributes,code:[...o.attributes?.code||[],[`className`,/^language-./]]}};try{J.displayName=`MessageBubble`,J.__docgenInfo={description:``,displayName:`MessageBubble`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,methods:[],props:{message:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`}],description:``,name:`message`,parent:{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`},required:!0,tags:{},type:{name:`Message`}},contentType:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`}],description:``,name:`contentType`,parent:{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`},required:!0,tags:{},type:{name:`ContentType`}},onSwitchContentType:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`}],description:``,name:`onSwitchContentType`,parent:{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`},required:!1,tags:{},type:{name:`((type: ContentType) => void) | undefined`}},send:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`}],description:``,name:`send`,parent:{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`},required:!0,tags:{},type:{name:`(text?: string | undefined) => void`}}},tags:{}}}catch{}})))()}var X,Z,Xe,Ze;function Qe(){return(Qe=e((()=>{_(),x(),C(),de(),he(),A(),me(),g(),m(),X=t(n(),1),u(),Ye(),H(),Z=r(),Xe=f.div`
  & :where(*:not([class])),
  & :where(*:not([class])::before),
  & :where(*:not([class])::after) {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  height: 100%;
  max-height: 87dvh;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  .chat-wrapper {
    width: 100%;
    max-width: 780px;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .chat-header {
    padding: 16px 0px;

    display: flex;
    align-items: center;
    gap: 8px;

    ${()=>d(h.h2)}
  }

  .messages {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .message {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-width: 85%;
  }

  .message.user {
    align-self: flex-end;
    align-items: flex-end;
  }

  .message.assistant {
    align-self: flex-start;
    align-items: flex-start;
  }

  .bubble {
    max-width: 100%; // нужен, чтобы внутренний контент не растягивал контейнеры
    padding: 10px 14px;
    border-radius: 12px;
    font-size: 14px;
    line-height: 1.6;
    ${()=>d(h.bodyS)}
  }
  .no-info-divider {
    margin-block: 8px;
  }
  .no-info-text {
    margin-top: 6px;
  }
  .no-info-chips {
    margin-top: 12px;
    display: flex;
    gap: 8px;
  }

  .message.user .bubble {
    background: ${()=>p.textAccent};
    color: ${()=>p.inverseTextPrimary};

    border-bottom-right-radius: 4px;
  }

  .message.assistant .bubble {
    background: ${()=>p.lightBackgroundPrimary};
    color: ${()=>p.textPrimary};
    border-bottom-left-radius: 4px;
  }

  .bubble code {
    background: rgba(0, 0, 0, 0.08);
    padding: 1px 5px;
    border-radius: 4px;
    font-size: 13px;
  }

  .bubble p {
    margin-bottom: 6px;
  }

  .bubble p:last-child {
    margin-bottom: 0;
  }

  .bubble ul,
  .bubble ol {
    padding-left: 18px;
    margin-bottom: 6px;
  }

  .sources {
    display: flex;
    flex-direction: column;
    align-items: start;

    flex-wrap: wrap;
    gap: 4px;
    margin-top: 6px;
  }

  .typing {
    display: flex;
    gap: 4px;
    background: #f4f4f5;
    border-radius: 12px;
    border-bottom-left-radius: 4px;

    align-items: center;
    height: ${h.bodyS.lineHeight};
  }

  .typing span {
    width: 7px;
    height: 7px;
    background: #9ca3af;
    border-radius: 50%;
    animation: bounce 1.2s infinite;
  }

  .typing span:nth-child(2) {
    animation-delay: 0.2s;
  }

  .typing span:nth-child(3) {
    animation-delay: 0.4s;
  }

  @keyframes bounce {
    0%,
    80%,
    100% {
      transform: translateY(0);
    }

    40% {
      transform: translateY(-6px);
    }
  }

  /* Блок с чипами и кнопкой очистки внизу над инпутом */
  .bottom-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 0;
    border-top: 1px solid #eee;

    .filter-bar {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }

    .bottom-bar-right {
      display: flex;
      align-items: center;
      margin-left: auto;
      flex-shrink: 0;
    }
  }

  .quick-chips {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    justify-content: center;
  }

  /* Инпут с кнопкой отправки внутри */
  .chat-input-area {
    display: flex;

    .input-wrapper {
      display: flex;
      align-items: flex-end;
      gap: 0;
      width: 100%;
      position: relative;

      .send-button-wrapper {
        position: absolute;
        bottom: var(--offsetBottom, 4px);
        right: 6px;
      }
    }
  }

  .empty-state {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: #9ca3af;

    ${()=>d(h.bodyS)}
  }
`,Ze=()=>{let[e,t]=(0,X.useState)(!1),[n,r]=(0,X.useState)(B.messages),[i,a]=(0,X.useState)(B.chatHistory),[o,s]=(0,X.useState)(B.inputValue),[c,l]=(0,X.useState)(B.contentType),[u,d]=(0,X.useState)(!1),f=n.length===0,p=(0,X.useRef)(null),m=(0,X.useRef)(null),h=e=>{r(t=>{let n;return n=typeof e==`function`?e(t):e,B.messages=n.filter(e=>!e.className?.includes(F)),n})},g=e=>{a(t=>{let n;return n=typeof e==`function`?e(t):e,B.chatHistory=n,n})},_=e=>{s(t=>{let n;return n=typeof e==`function`?e(t):e,B.inputValue=n,n})},y=e=>{l(t=>{let n;return n=typeof e==`function`?e(t):e,B.contentType=n,localStorage.setItem(z.contentType,n??``),n})};(0,X.useEffect)(()=>{p.current?.scrollIntoView({behavior:`smooth`})},[n]);let ee=e=>{y(e||null)},x=(0,X.useCallback)((e,t,n,r)=>{h(i=>[...i,{id:j(),role:e,text:t,sources:r,userQuestion:n}])},[]),te=(0,X.useCallback)(()=>{let e=`${F}-${j()}`;return h(t=>[...t,{id:e,className:F,role:`assistant`,text:``,sources:void 0,userQuestion:null}]),e},[]),S=(0,X.useCallback)(e=>{h(t=>t.filter(t=>t.id!==e))},[]),C=async e=>{let t=(e??o).trim();if(!t||u)return;_(``),d(!0),n.length===0&&h([]),x(`user`,t,``);let r=te();try{let e=await fetch(`/ai-rag-api/v0/rag`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({id:j(),message:t,chat_history:i,content_type:c})}),n=await e.json();S(r);let a=n.detail??n.message??`неизвестная ошибка`;e.status>=400&&a?x(`assistant`,`⚠️ Ошибка: ${JSON.stringify(a)}`,null):(x(`assistant`,n.response,t,n.sources),g(e=>[...e,{role:`human`,content:t},{role:`ai`,content:n.response}]))}catch{S(r),x(`assistant`,`⚠️ Не удалось связаться с сервером.`,null)}d(!1)},w=e=>{C(e)},re=e=>{y(e)},T=()=>{h([]),g([]),t(!1)},ie=e=>{e.key===`Enter`&&!e.shiftKey&&(e.preventDefault(),C())},E=e=>{_(e.target.value)},D=I[c||`dev`]||I.dev,[O,k]=(0,X.useState)(!1);return(0,X.useEffect)(()=>{let e=m.current;if(!e)return;let t=new ResizeObserver(e=>{e.forEach(e=>{Math.round(e.contentRect.height)>52?k(!0):k(!1)})});return t.observe(e),()=>t.disconnect()},[]),(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(pe,{}),(0,Z.jsx)(Xe,{className:`sb-unstyled`,children:(0,Z.jsxs)(`div`,{className:`chat-wrapper`,children:[(0,Z.jsxs)(`div`,{className:`chat-header`,children:[(0,Z.jsx)(`span`,{children:`◈`}),` DAIS ассистент FinAI`]}),(0,Z.jsxs)(`div`,{className:`messages`,children:[n.length===0&&(0,Z.jsxs)(`div`,{className:`empty-state`,children:[(0,Z.jsx)(le,{color:`inherit`}),(0,Z.jsx)(`div`,{children:L[c||`dev`]}),f&&(0,Z.jsx)(`div`,{className:`quick-chips`,children:(R[c||`dev`]||[]).map(e=>(0,Z.jsx)(b,{view:`accent`,appearance:`transparent`,pilled:!0,size:`xs`,text:e.text,hasClear:!1,onClick:()=>w(e.text)},e.text))})]}),n.map(e=>(0,Z.jsx)(J,{message:e,contentType:c,onSwitchContentType:re,send:C},e.id)),(0,Z.jsx)(`div`,{ref:p})]}),(0,Z.jsxs)(`div`,{className:`bottom-bar`,children:[(0,Z.jsx)(`div`,{className:`filter-bar`,children:V.map(e=>(0,Z.jsx)(b,{size:`xs`,value:e.value??``,text:e.label,view:c===e.value||c===e?.value2?`accent`:`clear`,hasClear:!1,onClick:()=>ee(e.value||null),disabled:e.disabled},e.value))}),(0,Z.jsx)(`div`,{className:`bottom-bar-right`,children:(0,Z.jsx)(ne,{disabled:n.length===0,view:`secondary`,size:`xxs`,className:`clear-history-btn`,onClick:()=>t(!0),title:`Очистить историю поиска`,type:`button`,contentRight:(0,Z.jsx)(oe,{color:`inherit`,size:`xs`}),children:`Очистить историю поиска`})})]}),(0,Z.jsx)(`div`,{className:`chat-input-area`,children:(0,Z.jsxs)(`div`,{className:`input-wrapper`,ref:m,children:[(0,Z.jsx)(ge,{id:`input`,autoResize:!0,maxAuto:5,value:o,placeholder:D,onKeyDown:ie,onChange:E}),(0,Z.jsx)(`div`,{className:`send-button-wrapper`,style:{"--offsetBottom":O?`6px`:`4.5px`},children:(0,Z.jsx)(v,{view:`accent`,size:`xs`,id:`send`,onClick:()=>C(),type:`button`,disabled:u,children:(0,Z.jsx)(ae,{size:`xs`,color:`inherit`})})})]})})]})}),(0,Z.jsx)(fe,{view:`negative`,icon:(0,Z.jsx)(oe,{color:`inherit`}),opened:e,onClose:()=>t(!1),content:{header:`Очистить историю поиска?`,body:`Будут удалены все вопросы агенту и ответы на них. Восстановить историю поиска не получится`,mainButton:{text:`Очистить`,view:`negative`,onClick:T},secondaryButton:{text:`Отменить`,onClick:()=>t(!1)}}})]})}})))()}function $e(e){return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(i,{title:`DAIS`}),`
`,(0,Q.jsx)(Ze,{})]})}function et(e={}){let{wrapper:t}={...l(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)($e,{...e})}):$e(e)}var Q;function $(){return($=e((()=>{Q=r(),c(),a(),Qe()})))()}$();export{et as default};