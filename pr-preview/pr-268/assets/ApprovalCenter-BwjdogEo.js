import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Lo as r,Ro as i}from"./vendor-BW9MNfFy.js";import{a,o}from"./styled-components-Bjgjcwps.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-CKJNr741.js";import{$t as l,Et as u,Hn as d,Ht as f,La as p,Mi as m,Mn as h,Na as g,Ni as _,Nn as v,Pa as ee,Ra as y,Tn as te,Tt as b,Un as ne,Vt as x,at as re,bn as ie,en as ae,ot as oe,wn as se,xn as ce}from"./@salutejs/sdds-finai-kbLcfHy0.js";import{GP as S,jj as le,qB as ue,yO as de}from"./@salutejs/plasma-icons-CbvY0Td7.js";import{n as fe}from"./icons-CgGdryk1.js";import{f as pe,o as me}from"./constants-BE2HiUrz.js";import"./color-C4YDvKZV.js";import{c as he,s as C}from"./Typography-D3V3S-vc.js";import{n as ge,t as _e}from"./EmptyState-Bqp2CUnn.js";var w,T,E,D,O,k,A;function j(){return(j=e((()=>{fe(),c(),w=n(),T={LIFE_CYCLE:`LIFE_CYCLE`,HISTORY:`HISTORY`},E={DEFAULT:(0,w.jsx)(S,{size:`xs`,color:s.surfaceTransparentSecondary}),WAIT:(0,w.jsx)(le,{size:`xs`,color:s.textWarning}),SUCCESSFUL:(0,w.jsx)(S,{size:`xs`,color:s.surfacePositive}),FAILURE:(0,w.jsx)(ue,{size:`xs`,color:s.textNegative})},D={DEFAULT:(0,w.jsx)(S,{size:`xs`,color:s.surfaceTransparentSecondary}),WAIT:(0,w.jsx)(de,{size:`xs`,color:s.textWarning}),SUCCESSFUL:(0,w.jsx)(S,{size:`xs`,color:s.surfacePositive}),FAILURE:(0,w.jsx)(ue,{size:`xs`,color:s.textNegative})},O={DEFAULT:`inactive`,WAIT:`active`,SUCCESSFUL:`completed`,FAILURE:`completed`},k={DEFAULT:`default`,WAIT:`warning`,SUCCESSFUL:`positive`,FAILURE:`negative`},A={[T.LIFE_CYCLE]:`Жизненный цикл`,[T.HISTORY]:`История изменений`}})))()}function ve(e){return e===T.LIFE_CYCLE||e===T.HISTORY}function M(e){return e!=null}function N(e){return Array.isArray(e)&&e.length>0}function ye(e){let t=new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`}),n=new Intl.DateTimeFormat(`ru-RU`,{hour:`2-digit`,minute:`2-digit`,hour12:!1}),r=new Date,i=new Map;for(let a of e){let e=new Date(a.actionDate),o=e.getFullYear()===r.getFullYear()&&e.getMonth()===r.getMonth()&&e.getDate()===r.getDate()?`Сегодня`:t.format(e),s=n.format(e),c={id:a.id,status:a.status,title:a.actionTitle,time:s,actionDate:a.actionDate,content:a.content,open:a.open},l=i.get(o);l===void 0&&(l=[],i.set(o,l)),l.push(c)}return Array.from(i,([e,t])=>({date:e,actions:t}))}function be(e){let t=new Set;return e.map(e=>{let n=M(e.id)?`id:${e.id}`:`date:${e.actionDate??e.time}-${e.title}`,r=n;for(let e=1;t.has(r);e+=1)r=`${n}#${e}`;return t.add(r),{action:e,key:r}})}function P(){return(P=e((()=>{j()})))()}var F,I,L,R,z,B,V,H,U,W,G,xe,Se,Ce,we;function K(){return(K=e((()=>{y(),ee(),me(),c(),a(),F=o.div`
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
`,I=o.div`
  margin-top: 20px;
  min-height: 0;
  flex-direction: column;
  display: flex;
  flex: 1;
`,L=o.div`
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-right: ${pe.x6};
`,R=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  flex: 1;
`,z=o.div`
  overflow-y: auto;
  min-height: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-right: 12px;
`,B=o.div`
  display: flex;
  align-items: center;
  gap: 4px;
`,V=o.div`
  > *:not(:first-child) {
    margin-top: 8px;
  }

  > .comment:not(:first-child) {
    margin-top: 2px;
  }
`,H=o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,U=o.div`
  display: flex;
  gap: 4px;
`,W=o.div`
  display: flex;
  gap: 16px;
`,G=o(g)`
  margin-top: 8px;
`,xe=o.div`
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
`,o(p)`
  flex-shrink: 0;
  white-space: nowrap;
`})))()}var q,Te;function J(){return(J=e((()=>{f(),i(),y(),_(),c(),P(),j(),K(),q=n(),Te=e=>{let{historyByDay:t}=e;return(0,q.jsx)(xe,{children:t.map(e=>(0,q.jsxs)(Se,{children:[(0,q.jsx)(Ce,{children:(0,q.jsx)(p,{size:`m`,text:e.date,view:`light`,customColor:s.textSecondary,customBackgroundColor:s.surfaceSolidCard})}),(0,q.jsx)(we,{children:be(e.actions).map(({action:e,key:t})=>M(e.content)&&e.content!==!1?(0,q.jsx)(x,{size:`s`,view:`clear`,defaultActiveEventKey:e.open?[0]:[],children:(0,q.jsx)(r,{eventKey:0,contentLeft:E[e.status],title:(0,q.jsx)(m,{size:`s`,title:e.title,subtitle:e.time}),defaultIconContent:`chevron`,children:e.content})},t):(0,q.jsx)(m,{size:`s`,title:e.title,subtitle:e.time,contentLeft:E[e.status]},t))})]},e.date))})}})))()}var Y,Ee;function De(){return(De=e((()=>{f(),i(),oe(),v(),ae(),he(),u(),c(),P(),j(),K(),Y=n(),Ee=e=>{let{lifeCycle:t}=e,n=t.map(e=>({title:e.title,status:O[e.status],completedItemView:k[e.status],content:M(e.stages)?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(x,{size:`s`,view:`clear`,defaultActiveEventKey:e.stages.reduce((e,t,n)=>(t.open&&e.push(n),e),[]),children:e.stages.map((e,t)=>(0,Y.jsx)(r,{contentLeft:M(e.tooltip)?(0,Y.jsx)(b,{view:`onDark`,children:(0,Y.jsx)(l,{maxWidth:250,offset:[2,11],target:D[e.status],trigger:`hover`,placement:`top-start`,text:e.tooltip.text})}):D[e.status],title:(0,Y.jsxs)(B,{children:[(0,Y.jsx)(C,{variant:`TextS`,children:e.title}),M(e.mark)&&(e.mark.tooltip?(0,Y.jsx)(b,{view:`onDark`,children:(0,Y.jsx)(l,{maxWidth:250,offset:[2,11],target:e.mark.icon,trigger:`hover`,placement:`top-start`,text:e.mark.tooltip.text})}):e.mark.icon)]}),eventKey:t,children:(0,Y.jsxs)(V,{children:[N(e.assignee)&&(0,Y.jsx)(H,{children:e.assignee.map(e=>(0,Y.jsx)(C,{variant:`TextXS`,bold:!0,color:s.textPrimary,children:e},e))}),M(e.comment)&&(0,Y.jsx)(C,{variant:`TextXS`,color:s.textPrimary,children:e.comment}),N(e.buttons)&&(0,Y.jsx)(W,{children:e.buttons.map(e=>(0,Y.jsx)(re,{contentLeft:e.contentLeft,text:e.text,size:`xxs`,onClick:e.onClick},e.text))}),M(e.actionTitle)&&(0,Y.jsx)(C,{variant:`TextXS`,color:s.textSecondary,children:e.actionTitle})]})},e.title))}),N(e.buttons)&&(0,Y.jsx)(U,{children:e.buttons.map((e,t)=>(0,Y.jsx)(G,{text:e.text,contentLeft:e.contentLeft,view:`secondary`,size:`xs`,onClick:e.onClick},`${e.text}-${t}`))})]}):(0,Y.jsxs)(V,{children:[(0,Y.jsx)(C,{variant:`BodyXS`,color:s.textSecondary,children:e.actionTitle}),N(e.buttons)&&(0,Y.jsx)(U,{children:e.buttons.map((e,t)=>(0,Y.jsx)(G,{text:e.text,contentLeft:e.contentLeft,view:`secondary`,size:`xs`,onClick:e.onClick},`${e.text}-${t}`))})]})}));return(0,Y.jsx)(z,{children:(0,Y.jsx)(h,{style:{paddingTop:`1px`,height:`auto`},items:n,orientation:`vertical`,size:`m`})})}})))()}var X,Z;function Oe(){return(Oe=e((()=>{ge(),ne(),P(),K(),X=n(),Z=e=>{let{preview:t}=e,{button:n,loading:r}=t??{},i=M(n);return(0,X.jsx)(R,{children:r?(0,X.jsx)(d,{size:`l`,view:`default`}):(0,X.jsx)(_e,{size:`m`,variant:`no-content`,buttons:i?[{props:{text:n.text,children:n.text,view:`accent`,onClick:n.onClick},type:`link`}]:void 0})})}})))()}var ke,Q,Ae;function $(){return($=e((()=>{ce(),te(),ke=t(),P(),J(),De(),Oe(),j(),K(),Q=n(),Ae=e=>{let{className:t,$css:n,preview:r,tabs:i,customTabs:a,lifeCycle:o,history:s}=e,[c,l]=(0,ke.useState)(i.active),u=e=>a?.find(t=>t.key===e),d=[...i.available,...a?.map(e=>e.key)??[]],f=d.length>1,p=d.includes(c)?c:d[0],m=M(s),h=M(r),g=m?ye(s):null,_=e=>ve(e)?i.titles?.[e]??A[e]:u(e)?.title,v=e=>{if(e===T.LIFE_CYCLE)return M(o)&&(0,Q.jsx)(Ee,{lifeCycle:o});if(e===T.HISTORY)return M(g)&&(0,Q.jsx)(Te,{historyByDay:g});let t=M(e)?u(e):void 0;return M(t)&&(0,Q.jsx)(L,{children:t.content},t.key)};return f?(0,Q.jsx)(F,{className:t,$css:n,children:h?(0,Q.jsx)(Z,{preview:r}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(se,{view:`divider`,size:`s`,orientation:`horizontal`,children:d.map(e=>(0,Q.jsx)(ie,{view:`divider`,size:`s`,selected:e===p,onClick:()=>l(e),children:_(e)},e))}),(0,Q.jsx)(I,{children:v(p)})]})}):(0,Q.jsx)(F,{className:t,$css:n,children:h?(0,Q.jsx)(Z,{preview:r}):v(p)})}})))()}export{j as i,$ as n,T as r,Ae as t};