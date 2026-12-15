import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,v as a}from"./blocks-C4zdJaQO.js";import{Lt as o,Rt as s,Tn as c,wn as l}from"./vendor-BBCzmGg9.js";import{a as u,n as d,o as f}from"./styled-components-DSmAEX_E.js";import{C as p,g as m,h,w as g}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{Cn as _,Sn as v,U as ee,Un as y,W as b,Wn as x,_r as S,an as C,dn as w,dr as te,gr as ne,in as T,kn as E,mn as re,un as D,ur as O,wn as k,xn as A}from"./@salutejs/sdds-finai-uAKbmhZn.js";import{Cd as j,Li as ie,UL as ae,aD as oe,jw as se,qP as ce}from"./@salutejs/plasma-icons-BEG6Ss2z.js";import{n as M}from"./icons-CMzQiFPP.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{r as le,t as ue}from"./ModalDFConfirmation-QgOLsE5j.js";import{a as de,t as fe}from"./styles-DoChc39W.js";import{n as pe,t as me}from"./TextArea-72Fvk9T1.js";import{t as N}from"./generateId-COiWSiw9.js";import{n as he,t as ge}from"./react-markdown-D0KFx4Ys.js";import{n as _e,t as ve}from"./rehype-sanitize-DPckaDNv.js";import{n as ye,t as be}from"./remark-gfm-DeeUxBbD.js";import{n as xe,t as Se}from"./CopyButton-fNHk1PGn.js";import{_ as P,a as Ce,c as we,d as Te,f as F,g as Ee,h as De,i as I,l as Oe,m as ke,n as Ae,o as je,p as Me,r as Ne,s as Pe,t as Fe,u as Ie,v as Le}from"./react-syntax-highlighter-B1PFcLsN.js";var L,R,z,Re,B,V,H;function U(){return(U=e((()=>{L=`typing`,R={dev:`Например: Какие пропсы у Button?`,editorial:`Например: Как оформить ссылку в тексте?`,design:`Например: Какие отступы у карточки?`},z={dev:`Задай вопрос про компоненты библиотеки`,editorial:`Задай вопрос про оформление текстов`,design:`Задай вопрос про гайды, дизайн паттерны, компоненты дизайна`},Re={dev:[{text:`Какие пропсы у Button?`},{text:`Как активировать фичу фильтрации в TableCanvas?`},{text:`Пример модального окна ModalDF`}],editorial:[{text:`Как правильно сформулировать текст ошибки?`},{text:`Как назвать вторичную кнопку, если основная — «Отменить»?`},{text:`Как оформить заголовок модального окна?`}],design:[{text:`Как переключить расположение файлов в Attach — в строку или столбец?`},{text:`Как в Switch добавить текст-пояснение (подпись) рядом с переключателем?`},{text:`Как в Pagination добавить возможность быстрого перехода на страницу по номеру?`}]},B={contentType:`dais-chat-contentType`},V={messages:[],chatHistory:[],inputValue:``,contentType:localStorage.getItem(B.contentType)||`dev`},H=[{value:`dev`,label:`Разработка`},{value:`editorial`,label:`Редполитика`},{value:`design`,label:`Дизайн (atoms)`}]})))()}function W({text:e}){return(0,ze.jsx)(Se,{size:`xxs`,view:`clear`,text:`Скопировать ответ`,textOnCopied:`Скопировано`,copyText:e})}var ze;function Be(){return(Be=e((()=>{xe(),ze=r();try{W.displayName=`CopyMessageButton`,W.__docgenInfo={description:``,displayName:`CopyMessageButton`,filePath:`packages/storybook/src/stories/AiChatDAIS/components/CopyMessageButton.tsx`,methods:[],props:{text:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AiChatDAIS/components/CopyMessageButton.tsx`,name:`TypeLiteral`}],description:``,name:`text`,required:!0,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}function G({code:e}){let[t,n]=(0,Ve.useState)(!1);return(0,K.jsx)(ee,{view:`onDark`,style:{position:`absolute`,bottom:`8px`,right:`8px`},children:(0,K.jsx)(D,{size:`xxs`,view:`clear`,onClick:()=>{navigator.clipboard.writeText(e).then(()=>{n(!0),setTimeout(()=>n(!1),2e3)})},title:t?`Скопировано`:`Скопировать код`,onMouseEnter:e=>{e.currentTarget.style.opacity=`1`},onMouseLeave:e=>{e.currentTarget.style.opacity=`0.6`},children:t?(0,K.jsx)(ce,{size:`xs`,color:`inherit`}):(0,K.jsx)(ae,{size:`xs`,color:`inherit`})})})}var Ve,K;function He(){return(He=e((()=>{w(),b(),M(),Ve=n(),K=r();try{G.displayName=`CopyCodeAbsoluteButton`,G.__docgenInfo={description:``,displayName:`CopyCodeAbsoluteButton`,filePath:`packages/storybook/src/stories/AiChatDAIS/components/CopyCodeAbsoluteButton.tsx`,methods:[],props:{code:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AiChatDAIS/components/CopyCodeAbsoluteButton.tsx`,name:`TypeLiteral`}],description:``,name:`code`,required:!0,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}var q,J;function Ue(){return(Ue=e((()=>{C(),E(),g(),Le(),Ee(),ke(),Te(),Oe(),Pe(),Ce(),Ne(),Fe(),u(),He(),q=r(),P.registerLanguage(`tsx`,je),P.registerLanguage(`jsx`,we),P.registerLanguage(`typescript`,I),P.registerLanguage(`ts`,I),P.registerLanguage(`javascript`,F),P.registerLanguage(`js`,F),P.registerLanguage(`bash`,De),P.registerLanguage(`json`,Ie),P.registerLanguage(`css`,Me),J={h1:f(A)({marginBlock:`6px 10px`}),h2:f(v)({marginBlock:`6px 8px`}),h3:f(_)({marginBlock:`4px 6px`}),h4:f(k)({marginBlock:`4px 6px`}),h5:f(k)({marginBlock:`2px 4px`}),p:f(re)({marginBlock:`2px 2px`}),a:({children:e,...t})=>(0,q.jsx)(T,{view:`accent`,target:`_blank`,rel:`noopener noreferrer`,...t,children:e}),table:f.table({width:`100%`,marginBlock:10,borderSpacing:0,borderRadius:6,boxShadow:`0 0 0 0.5px ${p.textTertiary}`,overflow:`hidden`,"th, td":{padding:`12px`,textAlign:`left`,borderBottom:`0.5px solid ${p.textTertiary}`,borderRight:`0.5px solid ${p.textTertiary}`},"th:last-child, td:last-child":{borderRight:`none`},"tr:last-child td":{borderBottom:`none`},th:{backgroundColor:`#ECF6FC`,fontWeight:`bold`}}),code({className:e,children:t,...n}){let r=/language-(\w+)/.exec(e||``),i=r?r[1]:``,a=String(t).replace(/\n$/,``);return i?(0,q.jsxs)(`div`,{style:{position:`relative`},children:[(0,q.jsx)(P,{style:Ae,language:i,PreTag:`div`,customStyle:{margin:`8px 0`,padding:`12px 16px`,borderRadius:`8px`,fontSize:`13px`,lineHeight:`1.5`},children:a}),(0,q.jsx)(G,{code:a})]}):(0,q.jsx)(`code`,{className:e,style:{background:`rgba(0,0,0,0.08)`,padding:`1px 5px`,borderRadius:`4px`,fontSize:`13px`},...n,children:t})}}})))()}function We(e){return e.toLowerCase().includes(`отсутствует в документации`)}function Ge(e){switch(e){case`dev`:return`разработки`;case`editorial`:return`редполитики`;case`design`:return`дизайна`;default:return``}}function Y({message:e,contentType:t,onSwitchContentType:n,send:r}){let i=e.role===`assistant`,a=e.className?.includes?.(L),[o,s]=(0,Ke.useState)(H.filter(e=>e.value!==t&&!e.disabled).map(e=>e.value)),c=i&&!a&&e.text&&n&&e.userQuestion&&We(e.text),l=i&&!a&&e.text&&!c;return(0,X.jsxs)(`div`,{className:`message ${e.role}`,children:[(0,X.jsxs)(`div`,{className:`bubble`,children:[a&&(0,X.jsxs)(`div`,{className:`typing`,children:[(0,X.jsx)(`span`,{}),(0,X.jsx)(`span`,{}),(0,X.jsx)(`span`,{})]}),i&&e.text?(0,X.jsx)(ge,{remarkPlugins:[ye],components:J,rehypePlugins:[[_e,qe]],children:e.text}):e.text,l&&(0,X.jsx)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,marginTop:`4px`},children:(0,X.jsx)(W,{text:e.text})}),c&&o.length>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(O,{className:`no-info-divider`}),(0,X.jsxs)(`div`,{className:`no-info-text`,children:[`Можно задать этот вопрос в`,` `,(0,X.jsx)(J.a,{href:`https://sberchat.bbbb.ru/#/chat/group28033339`,children:`чате поддержки`}),` `,`или:`]}),(0,X.jsx)(`div`,{className:`no-info-chips`,children:o.map(t=>(0,X.jsx)(y,{pilled:!0,size:`xs`,text:`Искать в разделе ${Ge(t)}`,view:`accent`,appearance:`transparent`,hasClear:!1,onClick:()=>{n?.(t),s([]),e.userQuestion&&r(e.userQuestion)},contentRight:(0,X.jsx)(j,{size:`xs`,color:`inherit`})},t))})]})]}),e.sources&&e.sources.length>0&&(0,X.jsx)(`div`,{className:`sources`,children:e.sources.map(e=>(0,X.jsx)(y,{className:`source-tag`,text:`${e.componentName} · ${e.chunkType}`,size:`xxs`,title:e.meta.url,view:`accent`,appearance:`transparent`,onClick:()=>{window.open(e.meta.url,`_blank`,`noopener,noreferrer`)},hasClear:!1,contentRight:(0,X.jsx)(oe,{size:`xs`,color:`inherit`})},e.componentName))})]})}var Ke,X,qe;function Je(){return(Je=e((()=>{x(),te(),M(),Ke=n(),he(),ve(),s(),be(),U(),Be(),Ue(),X=r(),qe={...o,attributes:{...o.attributes,code:[...o.attributes?.code||[],[`className`,/^language-./]]}};try{Y.displayName=`MessageBubble`,Y.__docgenInfo={description:``,displayName:`MessageBubble`,filePath:`packages/storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,methods:[],props:{message:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`}],description:``,name:`message`,parent:{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`},required:!0,tags:{},type:{name:`Message`}},contentType:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`}],description:``,name:`contentType`,parent:{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`},required:!0,tags:{},type:{name:`ContentType`}},onSwitchContentType:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`}],description:``,name:`onSwitchContentType`,parent:{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`},required:!1,tags:{},type:{name:`((type: ContentType) => void) | undefined`}},send:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`}],description:``,name:`send`,parent:{fileName:`storybook/src/stories/AiChatDAIS/components/MessageBubble.tsx`,name:`MessageBubbleProps`},required:!0,tags:{},type:{name:`(text?: string | undefined) => void`}}},tags:{}}}catch{}})))()}var Z,Q,Ye,Xe;function Ze(){return(Ze=e((()=>{S(),x(),w(),le(),pe(),M(),fe(),g(),m(),Z=t(n(),1),u(),Je(),U(),Q=r(),Ye=f.div`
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
`,Xe=()=>{let[e,t]=(0,Z.useState)(!1),[n,r]=(0,Z.useState)(V.messages),[i,a]=(0,Z.useState)(V.chatHistory),[o,s]=(0,Z.useState)(V.inputValue),[c,l]=(0,Z.useState)(V.contentType),[u,d]=(0,Z.useState)(!1),f=n.length===0,p=(0,Z.useRef)(null),m=(0,Z.useRef)(null),h=e=>{r(t=>{let n;return n=typeof e==`function`?e(t):e,V.messages=n.filter(e=>!e.className?.includes(L)),n})},g=e=>{a(t=>{let n;return n=typeof e==`function`?e(t):e,V.chatHistory=n,n})},_=e=>{s(t=>{let n;return n=typeof e==`function`?e(t):e,V.inputValue=n,n})},v=e=>{l(t=>{let n;return n=typeof e==`function`?e(t):e,V.contentType=n,localStorage.setItem(B.contentType,n??``),n})};(0,Z.useEffect)(()=>{p.current?.scrollIntoView({behavior:`smooth`})},[n]);let ee=e=>{v(e||null)},b=(0,Z.useCallback)((e,t,n,r)=>{h(i=>[...i,{id:N(),role:e,text:t,sources:r,userQuestion:n}])},[]),x=(0,Z.useCallback)(()=>{let e=`${L}-${N()}`;return h(t=>[...t,{id:e,className:L,role:`assistant`,text:``,sources:void 0,userQuestion:null}]),e},[]),S=(0,Z.useCallback)(e=>{h(t=>t.filter(t=>t.id!==e))},[]),C=async e=>{let t=(e??o).trim();if(!t||u)return;_(``),d(!0),n.length===0&&h([]),b(`user`,t,``);let r=x();try{let e=await fetch(`/ai-rag-api/v0/rag`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({id:N(),message:t,chat_history:i,content_type:c})}),n=await e.json();S(r);let a=n.detail??n.message??`неизвестная ошибка`;e.status>=400&&a?b(`assistant`,`⚠️ Ошибка: ${JSON.stringify(a)}`,null):(b(`assistant`,n.response,t,n.sources),g(e=>[...e,{role:`human`,content:t},{role:`ai`,content:n.response}]))}catch{S(r),b(`assistant`,`⚠️ Не удалось связаться с сервером.`,null)}d(!1)},w=e=>{C(e)},te=e=>{v(e)},T=()=>{h([]),g([]),t(!1)},E=e=>{e.key===`Enter`&&!e.shiftKey&&(e.preventDefault(),C())},re=e=>{_(e.target.value)},O=R[c||`dev`]||R.dev,[k,A]=(0,Z.useState)(!1);return(0,Z.useEffect)(()=>{let e=m.current;if(!e)return;let t=new ResizeObserver(e=>{e.forEach(e=>{Math.round(e.contentRect.height)>52?A(!0):A(!1)})});return t.observe(e),()=>t.disconnect()},[]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(de,{}),(0,Q.jsx)(Ye,{className:`sb-unstyled`,children:(0,Q.jsxs)(`div`,{className:`chat-wrapper`,children:[(0,Q.jsxs)(`div`,{className:`chat-header`,children:[(0,Q.jsx)(`span`,{children:`◈`}),` DAIS ассистент FinAI`]}),(0,Q.jsxs)(`div`,{className:`messages`,children:[n.length===0&&(0,Q.jsxs)(`div`,{className:`empty-state`,children:[(0,Q.jsx)(se,{color:`inherit`}),(0,Q.jsx)(`div`,{children:z[c||`dev`]}),f&&(0,Q.jsx)(`div`,{className:`quick-chips`,children:(Re[c||`dev`]||[]).map(e=>(0,Q.jsx)(y,{view:`accent`,appearance:`transparent`,pilled:!0,size:`xs`,text:e.text,hasClear:!1,onClick:()=>w(e.text)},e.text))})]}),n.map(e=>(0,Q.jsx)(Y,{message:e,contentType:c,onSwitchContentType:te,send:C},e.id)),(0,Q.jsx)(`div`,{ref:p})]}),(0,Q.jsxs)(`div`,{className:`bottom-bar`,children:[(0,Q.jsx)(`div`,{className:`filter-bar`,children:H.map(e=>(0,Q.jsx)(y,{size:`xs`,value:e.value??``,text:e.label,view:c===e.value||c===e?.value2?`accent`:`clear`,hasClear:!1,onClick:()=>ee(e.value||null),disabled:e.disabled},e.value))}),(0,Q.jsx)(`div`,{className:`bottom-bar-right`,children:(0,Q.jsx)(ne,{disabled:n.length===0,view:`secondary`,size:`xxs`,className:`clear-history-btn`,onClick:()=>t(!0),title:`Очистить историю поиска`,type:`button`,contentRight:(0,Q.jsx)(ie,{color:`inherit`,size:`xs`}),children:`Очистить историю поиска`})})]}),(0,Q.jsx)(`div`,{className:`chat-input-area`,children:(0,Q.jsxs)(`div`,{className:`input-wrapper`,ref:m,children:[(0,Q.jsx)(me,{id:`input`,autoResize:!0,maxAuto:5,value:o,placeholder:O,onKeyDown:E,onChange:re}),(0,Q.jsx)(`div`,{className:`send-button-wrapper`,style:{"--offsetBottom":k?`6px`:`4.5px`},children:(0,Q.jsx)(D,{view:`accent`,size:`xs`,id:`send`,onClick:()=>C(),type:`button`,disabled:u,children:(0,Q.jsx)(j,{size:`xs`,color:`inherit`})})})]})})]})}),(0,Q.jsx)(ue,{view:`negative`,icon:(0,Q.jsx)(ie,{color:`inherit`}),opened:e,onClose:()=>t(!1),content:{header:`Очистить историю поиска?`,body:`Будут удалены все вопросы агенту и ответы на них. Восстановить историю поиска не получится`,mainButton:{text:`Очистить`,view:`negative`,onClick:T},secondaryButton:{text:`Отменить`,onClick:()=>t(!1)}}})]})}})))()}function Qe(e){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(i,{title:`DAIS`}),`
`,(0,$.jsx)(Xe,{})]})}function $e(e={}){let{wrapper:t}={...c(),...e.components};return t?(0,$.jsx)(t,{...e,children:(0,$.jsx)(Qe,{...e})}):Qe(e)}var $;function et(){return(et=e((()=>{$=r(),l(),a(),Ze()})))()}et();export{$e as default};