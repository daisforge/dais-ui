import{r as i,b as r}from"./react-UEdzNlUe.js";import{s as t,c as B}from"./constants-B_vwEq3S.js";import{y as v,dJ as h}from"./@sddsjs/sdds_finai-CAt7x2Yy.js";import{A as w,q as D}from"./styled-components-BPgNlLKU.js";import{E as N}from"./utils-CGy2SqDy.js";import{r as U}from"./@salutejs/plasma-icons-CnF5H68z.js";import{l as A,o as C}from"./@salutejs/sdds-finai-TQ1noU9v.js";const c="USEFUL_KNOWLEDGE",d="USEFUL_KNOWLEDGE_SERVICE",f={checkContent:"CHECK_CONTENT",contentExists:"CONTENT_EXISTS",openModal:"OPEN_MODAL"},m="Полезно знать",k="button-useful-knowledge",E={s:{height:t.x20,icon:t.x12,gap:t.x4},xs:{height:t.x16,icon:t.x8,gap:t.x3},xxs:{height:t.x12,icon:t.x8,gap:t.x2}},K=D.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  flex-shrink: 0;
  height: ${({$size:e})=>E[e].height};
  column-gap: ${({$size:e})=>E[e].gap};
  padding: 0;
  border: 0;
  border-radius: ${B.s};
  background: transparent;
  color: ${v};
  cursor: pointer;
  white-space: nowrap;

  &:focus-visible {
    outline: ${t.x1} solid ${h};
  }

  &:disabled {
    cursor: default;
    opacity: 0.4;
  }

  ${({$compact:e,$size:u})=>e&&w`
      width: ${E[u].icon};
    `}
`,_=e=>{const u=i.useContext(N),[n,o]=i.useState();i.useEffect(()=>{if(o(void 0),!u){console.warn("UsefulKnowledgeButton: требуется EventBusProvider.");return}const a=u.subscribe(c,d,({payload:s})=>{(s==null?void 0:s.action)!==f.contentExists||s.contentId!==e||o(s.exists===!0?{eventBus:u,contentId:e}:void 0)});return u.emit(c,d,{action:f.checkContent,contentId:e}),()=>a.unsubscribe()},[u,e]);const l=i.useCallback(()=>{u==null||u.emit(c,d,{action:f.openModal,contentId:e})},[u,e]);return{visible:(n==null?void 0:n.eventBus)===u&&n.contentId===e,openModal:l}},p=i.forwardRef(({contentId:e,compact:u,size:n="s",onClick:o,...l},x)=>{const{visible:a,openModal:s}=_(e);if(!a)return null;const g=r.jsxDEV(K,{"aria-label":u?m:void 0,"data-test-id":k,...l,ref:x,type:"button",$size:n,$compact:u,onClick:b=>{o==null||o(b),b.defaultPrevented||s()},children:[r.jsxDEV(U,{size:n==="s"?"s":"xs",color:"inherit"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/UsefulKnowledgeButton/UsefulKnowledgeButton.tsx",lineNumber:33,columnNumber:7},void 0),!u&&r.jsxDEV(A,{as:"span",bold:!0,children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/UsefulKnowledgeButton/UsefulKnowledgeButton.tsx",lineNumber:35,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/UsefulKnowledgeButton/UsefulKnowledgeButton.tsx",lineNumber:20,columnNumber:5},void 0);return u?r.jsxDEV(C,{text:m,trigger:"hover",target:g},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/UsefulKnowledgeButton/UsefulKnowledgeButton.tsx",lineNumber:43,columnNumber:5},void 0):g});p.displayName="UsefulKnowledgeButton";try{p.displayName="UsefulKnowledgeButton",p.__docgenInfo={description:"",displayName:"UsefulKnowledgeButton",props:{contentId:{defaultValue:null,description:"Идентификатор контента, согласованный с сервисом «Полезно знать».",name:"contentId",required:!0,type:{name:"string"}},compact:{defaultValue:{value:"false"},description:"Показывает только лампочку с подсказкой.",name:"compact",required:!1,type:{name:"boolean"}},size:{defaultValue:{value:"s"},description:"Размер кнопки. Высота — 40, 32 или 24 px для s, xs и xxs соответственно.",name:"size",required:!1,type:{name:"enum",value:[{value:'"s"'},{value:'"xs"'},{value:'"xxs"'}]}},onClick:{defaultValue:null,description:`Вызывается перед запросом на открытие контента.
Для отмены открытия вызовите event.preventDefault().`,name:"onClick",required:!1,type:{name:"MouseEventHandler<HTMLButtonElement>"}}}}}catch{}export{p as U};
