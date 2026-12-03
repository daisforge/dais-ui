import{j as e,r as ce}from"./react-DYHuXpTF.js";import{C as Z,dc as ee,B as te,dd as ae,G as re,E,F as O}from"./@sddsjs/sdds_finai-Bv0LRYjs.js";import{l as ne,m as C,n as pe,o as fe}from"./@salutejs/plasma-icons-0JLgJUlc.js";import{s as me}from"./constants-YnncqoDz.js";import{q as s}from"./styled-components-C4DFK53o.js";import{t as ye,s as ie,A as ue,G as $,y as _e,V as Y,o as K,J as he,K as xe,x as Ce,w as ge}from"./@salutejs/sdds-finai-oCujFLl2.js";import{E as ve}from"./EmptyState-CgV4fkmf.js";import{T as y}from"./Typography-2UMzyIZ1.js";import{cy as le}from"./vendor-CmnhtPHc.js";const f={LIFE_CYCLE:"LIFE_CYCLE",HISTORY:"HISTORY"},X={DEFAULT:e.jsx(C,{size:"xs",color:ae}),WAIT:e.jsx(fe,{size:"xs",color:te}),SUCCESSFUL:e.jsx(C,{size:"xs",color:ee}),FAILURE:e.jsx(ne,{size:"xs",color:Z})},G={DEFAULT:e.jsx(C,{size:"xs",color:ae}),WAIT:e.jsx(pe,{size:"xs",color:te}),SUCCESSFUL:e.jsx(C,{size:"xs",color:ee}),FAILURE:e.jsx(ne,{size:"xs",color:Z})},Ae={DEFAULT:"inactive",WAIT:"active",SUCCESSFUL:"completed",FAILURE:"completed"},Te={DEFAULT:"default",WAIT:"warning",SUCCESSFUL:"positive",FAILURE:"negative"},we={[f.LIFE_CYCLE]:"Жизненный цикл",[f.HISTORY]:"История изменений"};try{f.displayName="APPROVAL_CENTER_TAB",f.__docgenInfo={description:"Ключи встроенных вкладок для `tabs.available` и `tabs.active`",displayName:"APPROVAL_CENTER_TAB",props:{}}}catch{}function De(a){return a===f.LIFE_CYCLE||a===f.HISTORY}function o(a){return a!=null}function x(a){return Array.isArray(a)&&a.length>0}function Le(a){const d=new Intl.DateTimeFormat("ru-RU",{day:"numeric",month:"long"}),i=new Intl.DateTimeFormat("ru-RU",{hour:"2-digit",minute:"2-digit",hour12:!1}),r=new Date,t=new Map;for(const n of a){const u=new Date(n.actionDate),m=u.getFullYear()===r.getFullYear()&&u.getMonth()===r.getMonth()&&u.getDate()===r.getDate()?"Сегодня":d.format(u),D=i.format(u),h={id:n.id,status:n.status,title:n.actionTitle,time:D,actionDate:n.actionDate,content:n.content,open:n.open};let c=t.get(m);c===void 0&&(c=[],t.set(m,c)),c.push(h)}return Array.from(t,([n,u])=>({date:n,actions:u}))}function Ee(a){const d=new Set;return a.map(i=>{const r=o(i.id)?`id:${i.id}`:`date:${i.actionDate??i.time}-${i.title}`;let t=r;for(let n=1;d.has(t);n+=1)t=`${r}#${n}`;return d.add(t),{action:i,key:t}})}const g=s.div`
  min-width: 360px;
  min-height: 600px;
  width: 100%;
  height: 100%;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 12px 4px 12px 16px;
  background: ${()=>re};
  ${({$css:a})=>a}
`,V=s.div`
  margin-top: 20px;
  min-height: 0;
  flex-direction: column;
  display: flex;
  flex: 1;
`,q=s.div`
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-right: ${me.x6};
`,j=s.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  flex: 1;
`,B=s.div`
  overflow-y: auto;
  min-height: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-right: 12px;
`,I=s.div`
  display: flex;
  align-items: center;
  gap: 4px;
`,v=s.div`
  > *:not(:first-child) {
    margin-top: 8px;
  }

  > .comment:not(:first-child) {
    margin-top: 2px;
  }
`,S=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,A=s.div`
  display: flex;
  gap: 4px;
`,N=s.div`
  display: flex;
  gap: 16px;
`,T=s(ye)`
  margin-top: 8px;
`,F=s.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  gap: 12px;
  overflow-y: auto;
  padding-right: 12px;
`,H=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,R=s.div`
  top: 0px;
  position: sticky;
  display: flex;
  justify-content: center;
  width: 100%;
`,b=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,J=s(ie)`
  flex-shrink: 0;
  white-space: nowrap;
`;try{g.displayName="ApprovalCenterContainer",g.__docgenInfo={description:"",displayName:"ApprovalCenterContainer",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},$css:{defaultValue:null,description:"",name:"$css",required:!1,type:{name:"string | CSSObject | FlattenSimpleInterpolation"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{V.displayName="ApprovalCenterContentWrapper",V.__docgenInfo={description:"",displayName:"ApprovalCenterContentWrapper",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{q.displayName="CustomTabContainer",q.__docgenInfo={description:"",displayName:"CustomTabContainer",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{j.displayName="PreviewContainer",j.__docgenInfo={description:"",displayName:"PreviewContainer",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{B.displayName="LifeCycleContainer",B.__docgenInfo={description:"",displayName:"LifeCycleContainer",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{I.displayName="LifeCycleAccordionTitle",I.__docgenInfo={description:"",displayName:"LifeCycleAccordionTitle",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{v.displayName="LifeCycleStageContent",v.__docgenInfo={description:"",displayName:"LifeCycleStageContent",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{S.displayName="LifeCycleAssignees",S.__docgenInfo={description:"",displayName:"LifeCycleAssignees",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{A.displayName="LifeCycleButtonsWrapper",A.__docgenInfo={description:"",displayName:"LifeCycleButtonsWrapper",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{N.displayName="LifeCycleStageButtonsWrapper",N.__docgenInfo={description:"",displayName:"LifeCycleStageButtonsWrapper",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{T.displayName="LifeCycleStyledButton",T.__docgenInfo={description:"",displayName:"LifeCycleStyledButton",props:{}}}catch{}try{F.displayName="HistoryContainer",F.__docgenInfo={description:"",displayName:"HistoryContainer",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{H.displayName="HistoryDay",H.__docgenInfo={description:"",displayName:"HistoryDay",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{R.displayName="HistoryDate",R.__docgenInfo={description:"",displayName:"HistoryDate",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{b.displayName="HistoryActions",b.__docgenInfo={description:"",displayName:"HistoryActions",props:{ref:{defaultValue:null,description:"",name:"ref",required:!1,type:{name:"Ref<HTMLDivElement>"}},theme:{defaultValue:null,description:"",name:"theme",required:!1,type:{name:"DefaultTheme"}},as:{defaultValue:null,description:"",name:"as",required:!1,type:{name:"undefined"}},forwardedAs:{defaultValue:null,description:"",name:"forwardedAs",required:!1,type:{name:"undefined"}}}}}catch{}try{J.displayName="HistoryStyledBadge",J.__docgenInfo={description:"",displayName:"HistoryStyledBadge",props:{}}}catch{}const k=a=>{const{historyByDay:d}=a;return e.jsx(F,{children:d.map(i=>e.jsxs(H,{children:[e.jsx(R,{children:e.jsx(ie,{size:"m",text:i.date,view:"light",customColor:E,customBackgroundColor:re})}),e.jsx(b,{children:Ee(i.actions).map(({action:r,key:t})=>o(r.content)&&r.content!==!1?e.jsx(ue,{size:"s",view:"clear",defaultActiveEventKey:r.open?[0]:[],children:e.jsx(le,{eventKey:0,contentLeft:X[r.status],title:e.jsx($,{size:"s",title:r.title,subtitle:r.time}),defaultIconContent:"chevron",children:r.content})},t):e.jsx($,{size:"s",title:r.title,subtitle:r.time,contentLeft:X[r.status]},t))})]},i.date))})};try{k.displayName="History",k.__docgenInfo={description:"",displayName:"History",props:{historyByDay:{defaultValue:null,description:"",name:"historyByDay",required:!0,type:{name:"HistoryDay[]"}}}}}catch{}const z=a=>{const{lifeCycle:d}=a,i=d.map(r=>({title:r.title,status:Ae[r.status],completedItemView:Te[r.status],content:o(r.stages)?e.jsxs(e.Fragment,{children:[e.jsx(ue,{size:"s",view:"clear",defaultActiveEventKey:r.stages.reduce((t,n,u)=>(n.open&&t.push(u),t),[]),children:r.stages.map((t,n)=>e.jsx(le,{contentLeft:o(t.tooltip)?e.jsx(Y,{view:"onDark",children:e.jsx(K,{maxWidth:250,offset:[2,11],target:G[t.status],trigger:"hover",placement:"top-start",text:t.tooltip.text})}):G[t.status],title:e.jsxs(I,{children:[e.jsx(y,{variant:"TextS",children:t.title}),o(t.mark)&&(t.mark.tooltip?e.jsx(Y,{view:"onDark",children:e.jsx(K,{maxWidth:250,offset:[2,11],target:t.mark.icon,trigger:"hover",placement:"top-start",text:t.mark.tooltip.text})}):t.mark.icon)]}),eventKey:n,children:e.jsxs(v,{children:[x(t.assignee)&&e.jsx(S,{children:t.assignee.map(u=>e.jsx(y,{variant:"TextXS",bold:!0,color:O,children:u},u))}),o(t.comment)&&e.jsx(y,{variant:"TextXS",color:O,children:t.comment}),x(t.buttons)&&e.jsx(N,{children:t.buttons.map(u=>e.jsx(_e,{contentLeft:u.contentLeft,text:u.text,size:"xxs",onClick:u.onClick},u.text))}),o(t.actionTitle)&&e.jsx(y,{variant:"TextXS",color:E,children:t.actionTitle})]})},t.title))}),x(r.buttons)&&e.jsx(A,{children:r.buttons.map(t=>e.jsx(T,{text:t.text,contentLeft:t.contentLeft,view:"secondary",size:"xs",onClick:t.onClick}))})]}):e.jsxs(v,{children:[e.jsx(y,{variant:"BodyXS",color:E,children:r.actionTitle}),x(r.buttons)&&e.jsx(A,{children:r.buttons.map(t=>e.jsx(T,{text:t.text,contentLeft:t.contentLeft,view:"secondary",size:"xs",onClick:t.onClick}))})]})}));return e.jsx(B,{children:e.jsx(he,{style:{paddingTop:"1px",height:"auto"},items:i,orientation:"vertical",size:"m"})})};try{z.displayName="LifeCycle",z.__docgenInfo={description:"",displayName:"LifeCycle",props:{lifeCycle:{defaultValue:null,description:"Параметры жизненного цикла",name:"lifeCycle",required:!0,type:{name:"LifeCycleItem[]"}}}}}catch{}const w=a=>{const{preview:d}=a,{button:i,loading:r}=d??{},t=o(i);return e.jsx(j,{children:r?e.jsx(xe,{size:"l",view:"default"}):e.jsx(ve,{size:"m",variant:"no-content",buttons:t?[{props:{text:i.text,children:i.text,view:"accent",onClick:i.onClick},type:"link"}]:void 0})})};try{w.displayName="Preview",w.__docgenInfo={description:"",displayName:"Preview",props:{preview:{defaultValue:null,description:"Параметры превью",name:"preview",required:!1,type:{name:"ApprovalCenterPreview"}}}}}catch{}const Q=a=>{const{className:d,$css:i,preview:r,tabs:t,customTabs:n,lifeCycle:u,history:_}=a,[m,D]=ce.useState(t.active),h=l=>n==null?void 0:n.find(p=>p.key===l),c=[...t.available,...(n==null?void 0:n.map(l=>l.key))??[]],se=c.length>1,L=c.includes(m)?m:c[0],oe=o(_),U=o(r),P=oe?Le(_):null,de=l=>{var p,W;return De(l)?((p=t.titles)==null?void 0:p[l])??we[l]:(W=h(l))==null?void 0:W.title},M=l=>{if(l===f.LIFE_CYCLE)return o(u)&&e.jsx(z,{lifeCycle:u});if(l===f.HISTORY)return o(P)&&e.jsx(k,{historyByDay:P});const p=o(l)?h(l):void 0;return o(p)&&e.jsx(q,{children:p.content},p.key)};return se?e.jsx(g,{className:d,$css:i,children:U?e.jsx(w,{preview:r}):e.jsxs(e.Fragment,{children:[e.jsx(Ce,{view:"divider",size:"s",orientation:"horizontal",children:c.map(l=>e.jsx(ge,{view:"divider",size:"s",selected:l===L,onClick:()=>D(l),children:de(l)},l))}),e.jsx(V,{children:M(L)})]})}):e.jsx(g,{className:d,$css:i,children:U?e.jsx(w,{preview:r}):M(L)})};try{Q.displayName="ApprovalCenter",Q.__docgenInfo={description:"",displayName:"ApprovalCenter",props:{className:{defaultValue:null,description:"Дополнительный класс для корневого элемента",name:"className",required:!1,type:{name:"string"}},$css:{defaultValue:null,description:"Кастомные CSS-стили для контейнера",name:"$css",required:!1,type:{name:"string | CSSObject | FlattenSimpleInterpolation"}},preview:{defaultValue:null,description:"Параметры превью",name:"preview",required:!1,type:{name:"ApprovalCenterPreview"}},tabs:{defaultValue:null,description:"Параметры вкладок",name:"tabs",required:!0,type:{name:"ApprovalCenterTabs"}},customTabs:{defaultValue:null,description:"Собственные вкладки. Отображаются после встроенных вкладок из `tabs.available` в порядке массива",name:"customTabs",required:!1,type:{name:"ApprovalCenterCustomTab[]"}},lifeCycle:{defaultValue:null,description:"Параметры вкладки жизненного цикла",name:"lifeCycle",required:!1,type:{name:"LifeCycleItem[]"}},history:{defaultValue:null,description:"Параметры вкладки истории",name:"history",required:!1,type:{name:"HistoryItem[]"}}}}}catch{}export{Q as A,f as a};
