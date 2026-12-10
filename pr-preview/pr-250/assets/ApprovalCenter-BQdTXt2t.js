import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Li as r,Ri as i}from"./vendor-ByV3uNCx.js";import{a,o}from"./styled-components-BwcBhU0M.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{At as l,Bn as u,Dt as d,Et as f,N as p,P as ee,Q as m,U as h,W as g,Z as _,_r as te,at as v,bt as ne,gr as re,jt as ie,ot as ae,vr as y,vt as oe,xt as se,yr as b,yt as ce,zn as le}from"./@salutejs/sdds-finai-VcG-K-xy.js";import{GP as x,jj as ue,qB as de,yO as fe}from"./@salutejs/plasma-icons-B_3osNH7.js";import{n as pe}from"./icons-Bnjzb0X9.js";import{f as me,o as he}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import{i as ge,r as S}from"./Typography-D6iF5yMc.js";import{n as _e,t as ve}from"./EmptyState-Cqe8rtFN.js";var C,w,T,E,D,O,k;function A(){return(A=e((()=>{pe(),c(),C=n(),w={LIFE_CYCLE:`LIFE_CYCLE`,HISTORY:`HISTORY`},T={DEFAULT:(0,C.jsx)(x,{size:`xs`,color:s.surfaceTransparentSecondary}),WAIT:(0,C.jsx)(ue,{size:`xs`,color:s.textWarning}),SUCCESSFUL:(0,C.jsx)(x,{size:`xs`,color:s.surfacePositive}),FAILURE:(0,C.jsx)(de,{size:`xs`,color:s.textNegative})},E={DEFAULT:(0,C.jsx)(x,{size:`xs`,color:s.surfaceTransparentSecondary}),WAIT:(0,C.jsx)(fe,{size:`xs`,color:s.textWarning}),SUCCESSFUL:(0,C.jsx)(x,{size:`xs`,color:s.surfacePositive}),FAILURE:(0,C.jsx)(de,{size:`xs`,color:s.textNegative})},D={DEFAULT:`inactive`,WAIT:`active`,SUCCESSFUL:`completed`,FAILURE:`completed`},O={DEFAULT:`default`,WAIT:`warning`,SUCCESSFUL:`positive`,FAILURE:`negative`},k={[w.LIFE_CYCLE]:`Жизненный цикл`,[w.HISTORY]:`История изменений`}})))()}function ye(e){return e===w.LIFE_CYCLE||e===w.HISTORY}function j(e){return e!=null}function M(e){return Array.isArray(e)&&e.length>0}function be(e){let t=new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`}),n=new Intl.DateTimeFormat(`ru-RU`,{hour:`2-digit`,minute:`2-digit`,hour12:!1}),r=new Date,i=new Map;for(let a of e){let e=new Date(a.actionDate),o=e.getFullYear()===r.getFullYear()&&e.getMonth()===r.getMonth()&&e.getDate()===r.getDate()?`Сегодня`:t.format(e),s=n.format(e),c={id:a.id,status:a.status,title:a.actionTitle,time:s,actionDate:a.actionDate,content:a.content,open:a.open},l=i.get(o);l===void 0&&(l=[],i.set(o,l)),l.push(c)}return Array.from(i,([e,t])=>({date:e,actions:t}))}function xe(e){let t=new Set;return e.map(e=>{let n=j(e.id)?`id:${e.id}`:`date:${e.actionDate??e.time}-${e.title}`,r=n;for(let e=1;t.has(r);e+=1)r=`${n}#${e}`;return t.add(r),{action:e,key:r}})}function N(){return(N=e((()=>{A()})))()}var P,F,I,L,R,z,B,V,H,U,W,G,Se,Ce,we;function K(){return(K=e((()=>{b(),te(),he(),c(),a(),P=o.div`
  min-width: 360px;
  min-height: 600px;
  width: 100%;
  height: 100%;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 12px 4px 12px 16px;
  background: ${()=>s.surfaceSolidCard};
  ${({$css:e})=>e}
`,F=o.div`
  margin-top: 20px;
  min-height: 0;
  flex-direction: column;
  display: flex;
  flex: 1;
`,I=o.div`
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-right: ${me.x6};
`,L=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  flex: 1;
`,R=o.div`
  overflow-y: auto;
  min-height: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-right: 12px;
`,z=o.div`
  display: flex;
  align-items: center;
  gap: 4px;
`,B=o.div`
  > *:not(:first-child) {
    margin-top: 8px;
  }

  > .comment:not(:first-child) {
    margin-top: 2px;
  }
`,V=o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,H=o.div`
  display: flex;
  gap: 4px;
`,U=o.div`
  display: flex;
  gap: 16px;
`,W=o(re)`
  margin-top: 8px;
`,G=o.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  gap: 12px;
  overflow-y: auto;
  padding-right: 12px;
`,Se=o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Ce=o.div`
  top: 0px;
  position: sticky;
  display: flex;
  justify-content: center;
  width: 100%;
`,we=o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,o(y)`
  flex-shrink: 0;
  white-space: nowrap;
`})))()}var q,Te;function J(){return(J=e((()=>{m(),i(),b(),u(),c(),N(),A(),K(),q=n(),Te=e=>{let{historyByDay:t}=e;return(0,q.jsx)(G,{children:t.map(e=>(0,q.jsxs)(Se,{children:[(0,q.jsx)(Ce,{children:(0,q.jsx)(y,{size:`m`,text:e.date,view:`light`,customColor:s.textSecondary,customBackgroundColor:s.surfaceSolidCard})}),(0,q.jsx)(we,{children:xe(e.actions).map(({action:e,key:t})=>j(e.content)&&e.content!==!1?(0,q.jsx)(_,{size:`s`,view:`clear`,defaultActiveEventKey:e.open?[0]:[],children:(0,q.jsx)(r,{eventKey:0,contentLeft:T[e.status],title:(0,q.jsx)(le,{size:`s`,title:e.title,subtitle:e.time}),defaultIconContent:`chevron`,children:e.content})},t):(0,q.jsx)(le,{size:`s`,title:e.title,subtitle:e.time,contentLeft:T[e.status]},t))})]},e.date))})}})))()}var Y,Ee;function De(){return(De=e((()=>{m(),i(),ee(),d(),ae(),ge(),g(),c(),N(),A(),K(),Y=n(),Ee=e=>{let{lifeCycle:t}=e,n=t.map(e=>({title:e.title,status:D[e.status],completedItemView:O[e.status],content:j(e.stages)?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(_,{size:`s`,view:`clear`,defaultActiveEventKey:e.stages.reduce((e,t,n)=>(t.open&&e.push(n),e),[]),children:e.stages.map((e,t)=>(0,Y.jsx)(r,{contentLeft:j(e.tooltip)?(0,Y.jsx)(h,{view:`onDark`,children:(0,Y.jsx)(v,{maxWidth:250,offset:[2,11],target:E[e.status],trigger:`hover`,placement:`top-start`,text:e.tooltip.text})}):E[e.status],title:(0,Y.jsxs)(z,{children:[(0,Y.jsx)(S,{variant:`TextS`,children:e.title}),j(e.mark)&&(e.mark.tooltip?(0,Y.jsx)(h,{view:`onDark`,children:(0,Y.jsx)(v,{maxWidth:250,offset:[2,11],target:e.mark.icon,trigger:`hover`,placement:`top-start`,text:e.mark.tooltip.text})}):e.mark.icon)]}),eventKey:t,children:(0,Y.jsxs)(B,{children:[M(e.assignee)&&(0,Y.jsx)(V,{children:e.assignee.map(e=>(0,Y.jsx)(S,{variant:`TextXS`,bold:!0,color:s.textPrimary,children:e},e))}),j(e.comment)&&(0,Y.jsx)(S,{variant:`TextXS`,color:s.textPrimary,children:e.comment}),M(e.buttons)&&(0,Y.jsx)(U,{children:e.buttons.map(e=>(0,Y.jsx)(p,{contentLeft:e.contentLeft,text:e.text,size:`xxs`,onClick:e.onClick},e.text))}),j(e.actionTitle)&&(0,Y.jsx)(S,{variant:`TextXS`,color:s.textSecondary,children:e.actionTitle})]})},e.title))}),M(e.buttons)&&(0,Y.jsx)(H,{children:e.buttons.map((e,t)=>(0,Y.jsx)(W,{text:e.text,contentLeft:e.contentLeft,view:`secondary`,size:`xs`,onClick:e.onClick},`${e.text}-${t}`))})]}):(0,Y.jsxs)(B,{children:[(0,Y.jsx)(S,{variant:`BodyXS`,color:s.textSecondary,children:e.actionTitle}),M(e.buttons)&&(0,Y.jsx)(H,{children:e.buttons.map((e,t)=>(0,Y.jsx)(W,{text:e.text,contentLeft:e.contentLeft,view:`secondary`,size:`xs`,onClick:e.onClick},`${e.text}-${t}`))})]})}));return(0,Y.jsx)(R,{children:(0,Y.jsx)(f,{style:{paddingTop:`1px`,height:`auto`},items:n,orientation:`vertical`,size:`m`})})}})))()}var X,Z;function Oe(){return(Oe=e((()=>{_e(),ie(),N(),K(),X=n(),Z=e=>{let{preview:t}=e,{button:n,loading:r}=t??{},i=j(n);return(0,X.jsx)(L,{children:r?(0,X.jsx)(l,{size:`l`,view:`default`}):(0,X.jsx)(ve,{size:`m`,variant:`no-content`,buttons:i?[{props:{text:n.text,children:n.text,view:`accent`,onClick:n.onClick},type:`link`}]:void 0})})}})))()}var ke,Q,Ae;function $(){return($=e((()=>{ce(),se(),ke=t(),N(),J(),De(),Oe(),A(),K(),Q=n(),Ae=e=>{let{className:t,$css:n,preview:r,tabs:i,customTabs:a,lifeCycle:o,history:s}=e,[c,l]=(0,ke.useState)(i.active),u=e=>a?.find(t=>t.key===e),d=[...i.available,...a?.map(e=>e.key)??[]],f=d.length>1,p=d.includes(c)?c:d[0],ee=j(s),m=j(r),h=ee?be(s):null,g=e=>ye(e)?i.titles?.[e]??k[e]:u(e)?.title,_=e=>{if(e===w.LIFE_CYCLE)return j(o)&&(0,Q.jsx)(Ee,{lifeCycle:o});if(e===w.HISTORY)return j(h)&&(0,Q.jsx)(Te,{historyByDay:h});let t=j(e)?u(e):void 0;return j(t)&&(0,Q.jsx)(I,{children:t.content},t.key)};return f?(0,Q.jsx)(P,{className:t,$css:n,children:m?(0,Q.jsx)(Z,{preview:r}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ne,{view:`divider`,size:`s`,orientation:`horizontal`,children:d.map(e=>(0,Q.jsx)(oe,{view:`divider`,size:`s`,selected:e===p,onClick:()=>l(e),children:g(e)},e))}),(0,Q.jsx)(F,{children:_(p)})]})}):(0,Q.jsx)(P,{className:t,$css:n,children:m?(0,Q.jsx)(Z,{preview:r}):_(p)})}})))()}export{A as i,$ as n,w as r,Ae as t};