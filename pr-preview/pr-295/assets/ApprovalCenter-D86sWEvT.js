import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Bo as r,zo as i}from"./vendor-oMduCzsR.js";import{a,o}from"./styled-components-CMV6qvmi.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-fVx-tUR3.js";import{Aa as l,Ct as u,Lt as d,Na as f,Oi as p,On as m,Pa as h,Rn as g,Rt as _,_n as v,bn as ee,gn as te,it as ne,ka as re,ki as ie,kn as ae,rt as oe,wt as se,xn as ce,zn as le}from"./@salutejs/sdds-finai-DtjNvnZB.js";import{DF as y,ZO as ue,jV as b,lM as de}from"./@salutejs/plasma-icons-D48lM5xF.js";import{n as fe}from"./icons-BFePHojy.js";import{c as pe,m as me}from"./constants-BusYoNOt.js";import"./color-C4YDvKZV.js";import{o as x,s as he}from"./Typography-C0aJXUe1.js";import{i as ge,r as _e}from"./Tooltip-5WVuFt4k.js";import{n as ve,t as ye}from"./EmptyState-C0rkJMRp.js";var S,C,w,T,E,D,O;function k(){return(k=e((()=>{fe(),c(),S=n(),C={LIFE_CYCLE:`LIFE_CYCLE`,HISTORY:`HISTORY`},w={DEFAULT:(0,S.jsx)(y,{size:`xs`,color:s.surfaceTransparentSecondary}),WAIT:(0,S.jsx)(de,{size:`xs`,color:s.textWarning}),SUCCESSFUL:(0,S.jsx)(y,{size:`xs`,color:s.surfacePositive}),FAILURE:(0,S.jsx)(b,{size:`xs`,color:s.textNegative})},T={DEFAULT:(0,S.jsx)(y,{size:`xs`,color:s.surfaceTransparentSecondary}),WAIT:(0,S.jsx)(ue,{size:`xs`,color:s.textWarning}),SUCCESSFUL:(0,S.jsx)(y,{size:`xs`,color:s.surfacePositive}),FAILURE:(0,S.jsx)(b,{size:`xs`,color:s.textNegative})},E={DEFAULT:`inactive`,WAIT:`active`,SUCCESSFUL:`completed`,FAILURE:`completed`},D={DEFAULT:`default`,WAIT:`warning`,SUCCESSFUL:`positive`,FAILURE:`negative`},O={[C.LIFE_CYCLE]:`Жизненный цикл`,[C.HISTORY]:`История изменений`}})))()}function be(e){return e===C.LIFE_CYCLE||e===C.HISTORY}function A(e){return e!=null}function j(e){return Array.isArray(e)&&e.length>0}function xe(e){let t=new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`}),n=new Intl.DateTimeFormat(`ru-RU`,{hour:`2-digit`,minute:`2-digit`,hour12:!1}),r=new Date,i=new Map;for(let a of e){let e=new Date(a.actionDate),o=e.getFullYear()===r.getFullYear()&&e.getMonth()===r.getMonth()&&e.getDate()===r.getDate()?`Сегодня`:t.format(e),s=n.format(e),c={id:a.id,status:a.status,title:a.actionTitle,time:s,actionDate:a.actionDate,content:a.content,open:a.open},l=i.get(o);l===void 0&&(l=[],i.set(o,l)),l.push(c)}return Array.from(i,([e,t])=>({date:e,actions:t}))}function Se(e){let t=new Set;return e.map(e=>{let n=A(e.id)?`id:${e.id}`:`date:${e.actionDate??e.time}-${e.title}`,r=n;for(let e=1;t.has(r);e+=1)r=`${n}#${e}`;return t.add(r),{action:e,key:r}})}function M(){return(M=e((()=>{k()})))()}var N,P,F,I,L,R,z,B,V,H,U,W,G,Ce,we;function K(){return(K=e((()=>{h(),l(),pe(),c(),a(),N=o.div`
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
`,P=o.div`
  margin-top: 20px;
  min-height: 0;
  flex-direction: column;
  display: flex;
  flex: 1;
`,F=o.div`
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-right: ${me.x6};
`,I=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  flex: 1;
`,L=o.div`
  overflow-y: auto;
  min-height: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-right: 12px;
`,R=o.div`
  display: flex;
  align-items: center;
  gap: 4px;
`,z=o.div`
  > *:not(:first-child) {
    margin-top: 8px;
  }

  > .comment:not(:first-child) {
    margin-top: 2px;
  }
`,B=o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,V=o.div`
  display: flex;
  gap: 4px;
`,H=o.div`
  display: flex;
  gap: 16px;
`,U=o(re)`
  margin-top: 8px;
`,W=o.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  gap: 12px;
  overflow-y: auto;
  padding-right: 12px;
`,G=o.div`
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
`,o(f)`
  flex-shrink: 0;
  white-space: nowrap;
`})))()}var q,Te;function J(){return(J=e((()=>{_(),r(),h(),ie(),c(),M(),k(),K(),q=n(),Te=e=>{let{historyByDay:t}=e;return(0,q.jsx)(W,{children:t.map(e=>(0,q.jsxs)(G,{children:[(0,q.jsx)(Ce,{children:(0,q.jsx)(f,{size:`m`,text:e.date,view:`light`,customColor:s.textSecondary,customBackgroundColor:s.surfaceSolidCard})}),(0,q.jsx)(we,{children:Se(e.actions).map(({action:e,key:t})=>A(e.content)&&e.content!==!1?(0,q.jsx)(d,{size:`s`,view:`clear`,defaultActiveEventKey:e.open?[0]:[],children:(0,q.jsx)(i,{eventKey:0,contentLeft:w[e.status],title:(0,q.jsx)(p,{size:`s`,title:e.title,subtitle:e.time}),defaultIconContent:`chevron`,children:e.content})},t):(0,q.jsx)(p,{size:`s`,title:e.title,subtitle:e.time,contentLeft:w[e.status]},t))})]},e.date))})}})))()}var Y,Ee;function De(){return(De=e((()=>{_(),r(),ne(),ae(),ge(),he(),se(),c(),M(),k(),K(),Y=n(),Ee=e=>{let{lifeCycle:t}=e,n=t.map(e=>({title:e.title,status:E[e.status],completedItemView:D[e.status],content:A(e.stages)?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(d,{size:`s`,view:`clear`,defaultActiveEventKey:e.stages.reduce((e,t,n)=>(t.open&&e.push(n),e),[]),children:e.stages.map((e,t)=>(0,Y.jsx)(i,{contentLeft:A(e.tooltip)?(0,Y.jsx)(u,{view:`onDark`,children:(0,Y.jsx)(_e,{maxWidth:250,offset:[2,11],target:T[e.status],trigger:`hover`,placement:`top-start`,text:e.tooltip.text})}):T[e.status],title:(0,Y.jsxs)(R,{children:[(0,Y.jsx)(x,{variant:`TextS`,children:e.title}),A(e.mark)&&(e.mark.tooltip?(0,Y.jsx)(u,{view:`onDark`,children:(0,Y.jsx)(_e,{maxWidth:250,offset:[2,11],target:e.mark.icon,trigger:`hover`,placement:`top-start`,text:e.mark.tooltip.text})}):e.mark.icon)]}),eventKey:t,children:(0,Y.jsxs)(z,{children:[j(e.assignee)&&(0,Y.jsx)(B,{children:e.assignee.map(e=>(0,Y.jsx)(x,{variant:`TextXS`,bold:!0,color:s.textPrimary,children:e},e))}),A(e.comment)&&(0,Y.jsx)(x,{variant:`TextXS`,color:s.textPrimary,children:e.comment}),j(e.buttons)&&(0,Y.jsx)(H,{children:e.buttons.map(e=>(0,Y.jsx)(oe,{contentLeft:e.contentLeft,text:e.text,size:`xxs`,onClick:e.onClick},e.text))}),A(e.actionTitle)&&(0,Y.jsx)(x,{variant:`TextXS`,color:s.textSecondary,children:e.actionTitle})]})},e.title))}),j(e.buttons)&&(0,Y.jsx)(V,{children:e.buttons.map((e,t)=>(0,Y.jsx)(U,{text:e.text,contentLeft:e.contentLeft,view:`secondary`,size:`xs`,onClick:e.onClick},`${e.text}-${t}`))})]}):(0,Y.jsxs)(z,{children:[(0,Y.jsx)(x,{variant:`BodyXS`,color:s.textSecondary,children:e.actionTitle}),j(e.buttons)&&(0,Y.jsx)(V,{children:e.buttons.map((e,t)=>(0,Y.jsx)(U,{text:e.text,contentLeft:e.contentLeft,view:`secondary`,size:`xs`,onClick:e.onClick},`${e.text}-${t}`))})]})}));return(0,Y.jsx)(L,{children:(0,Y.jsx)(m,{style:{paddingTop:`1px`,height:`auto`},items:n,orientation:`vertical`,size:`m`})})}})))()}var X,Z;function Oe(){return(Oe=e((()=>{ve(),le(),M(),K(),X=n(),Z=e=>{let{preview:t}=e,{button:n,loading:r}=t??{},i=A(n);return(0,X.jsx)(I,{children:r?(0,X.jsx)(g,{size:`l`,view:`default`}):(0,X.jsx)(ye,{size:`m`,variant:`no-content`,buttons:i?[{props:{text:n.text,children:n.text,view:`accent`,onClick:n.onClick},type:`link`}]:void 0})})}})))()}var ke,Q,Ae;function $(){return($=e((()=>{v(),ce(),ke=t(),M(),J(),De(),Oe(),k(),K(),Q=n(),Ae=e=>{let{className:t,$css:n,preview:r,tabs:i,customTabs:a,lifeCycle:o,history:s}=e,[c,l]=(0,ke.useState)(i.active),u=e=>a?.find(t=>t.key===e),d=[...i.available,...a?.map(e=>e.key)??[]],f=d.length>1,p=d.includes(c)?c:d[0],m=A(s),h=A(r),g=m?xe(s):null,_=e=>be(e)?i.titles?.[e]??O[e]:u(e)?.title,v=e=>{if(e===C.LIFE_CYCLE)return A(o)&&(0,Q.jsx)(Ee,{lifeCycle:o});if(e===C.HISTORY)return A(g)&&(0,Q.jsx)(Te,{historyByDay:g});let t=A(e)?u(e):void 0;return A(t)&&(0,Q.jsx)(F,{children:t.content},t.key)};return f?(0,Q.jsx)(N,{className:t,$css:n,children:h?(0,Q.jsx)(Z,{preview:r}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ee,{view:`divider`,size:`s`,orientation:`horizontal`,children:d.map(e=>(0,Q.jsx)(te,{view:`divider`,size:`s`,selected:e===p,onClick:()=>l(e),children:_(e)},e))}),(0,Q.jsx)(P,{children:v(p)})]})}):(0,Q.jsx)(N,{className:t,$css:n,children:h?(0,Q.jsx)(Z,{preview:r}):v(p)})}})))()}export{k as i,$ as n,C as r,Ae as t};