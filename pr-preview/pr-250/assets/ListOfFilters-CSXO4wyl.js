import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Dc as a,Oc as o}from"./vendor-ByV3uNCx.js";import{a as s,n as c,o as l}from"./styled-components-BwcBhU0M.js";import{C as u,E as d,T as f,g as p,h as m,w as h}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{An as g,Gn as _,Hn as v,Kn as y,Un as b,Vn as x,Wn as S,_r as ee,bt as C,gr as te,i as ne,jn as re,r as w,vt as ie,xt as T,yt as ae}from"./@salutejs/sdds-finai-VcG-K-xy.js";import{YB as oe,qP as se}from"./@salutejs/plasma-icons-B_3osNH7.js";import{n as E}from"./icons-Bnjzb0X9.js";import{f as D,i as ce,o as O,r as le,u as ue}from"./constants-CxkdQyal.js";import"./border-C4YDvKZV.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{W as de,a as fe,c as pe,l as me,o as he,p as k,s as ge,xt as _e}from"./utils-Cc7Rd1Cs.js";import{n as ve,t as A}from"./Box-Cd7YUy3q.js";import{n as ye,t as be}from"./Collapse-CGknWwiM.js";import{_ as xe,v as Se}from"./FiltersActions-QpJXYlpB.js";var j,M;function N(){return(N=e((()=>{j=`list-of-filters`,M={chipsGroup:`${j}__chip-group`,chipsGroupLabel:`${j}__chip-group__label`,chipsGroupCount:`${j}__chip-group__count`,chip:`${j}__chip`,clearButtonBlock:`${j}__clear-button-block`,chipsContainer:`${j}__chips-container`,container:`${j}__container`}})))()}var P;function F(){return(F=e((()=>{P=e=>`groupId`in e})))()}var I,Ce,we,Te;function Ee(){return(Ee=e((()=>{S(),v(),le(),d(),h(),p(),r(),s(),Se(),N(),F(),I=i(),Ce=()=>c(m.bodyS),we=l(x)`
  & {
    border-radius: ${()=>f.borderRadiusS};
    padding: 4px 2px;
    ${()=>Ce()}
    align-items: center;
    &.${M.chipsGroup} {
      gap: 4px;
      & .${M.chip}:first-child, & .${M.chipsGroupLabel} + .${M.chip} {
        margin-left: 4px;
      }
      & .${M.chipsGroupLabel} {
        display: inline-block;
        min-width: 0;
        max-width: ${250}px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      & .${M.chipsGroupCount} {
        color: ${()=>u.textPrimary};
        margin-left: 4px;
      }

      & .${M.chip} svg {
        color: ${()=>u.onLightTextSecondary} !important;
      }
    }
  }
`,Te=({itemOrGroup:e,maxLengthInGroup:t=2,ellipsisLabel:n=!1,chipStyle:r,renderGroupLabel:i,renderChipLabel:a})=>{if(P(e)){let o=e,s=o.items.slice(0,t),c=o.items.length-s.length,l=i?i(o):o.groupLabel;return(0,I.jsxs)(we,{className:M.chipsGroup,size:`xs`,gap:`wide`,view:`default`,isCommonChipStyles:!1,children:[n?(0,I.jsx)(`span`,{className:M.chipsGroupLabel,title:l,children:l}):l,s.map(e=>(0,I.jsx)(b,{className:M.chip,title:`Удалить фильтр`,view:`default`,text:a?a(o,e):e.label.toString(),size:`xs`,pilled:!0,onClick:e.onClick,style:{maxWidth:180,...ce,...r&&r(o,e)},appearance:`transparent`},e.id)),c>0&&(0,I.jsx)(xe,{groupLabel:l,items:o.items.map(e=>a?a(o,e):e.label.toString()),children:(0,I.jsxs)(`span`,{className:M.chipsGroupCount,children:[`+`,c]})})]})}return(0,I.jsx)(b,{className:M.chip,title:`Удалить фильтр`,view:`default`,text:a?a(null,e):e.label.toString(),size:`xs`,pilled:!0,onClick:e.onClick,style:{maxWidth:150,...ce,...r&&r(e,void 0)},appearance:`transparent`})}})))()}function De(e){let t=new Map,n=new Map;return e.forEach(e=>{t.set(e.value,e);let r=String(e.value);n.set(r,n.has(r)?null:e)}),e=>t.get(e)??n.get(String(e))??void 0}function Oe({options:e,value:t,clearedValue:n,onChange:r,restoreFocus:i,renderTarget:a,menuPortal:o}){let s=(0,L.useRef)(null),c=(0,L.useMemo)(()=>De(e),[e]),l=e=>z(c(e)?.value??e),u=Array.isArray(t),d=new Set((u?t:[t]).map(l)),f=new Map(e.map(e=>[z(e.value),e.value])),p=e.map(e=>{let t=z(e.value),n=d.has(t);return{value:t,label:String(e.label),"aria-checked":u?n:void 0,"aria-selected":u?void 0:n,contentLeft:u?(0,R.jsx)(`div`,{ref:ke,children:(0,R.jsx)(_,{size:`s`,checked:n,readOnly:!0})}):(0,R.jsx)(se,{size:`xs`,color:n?`inherit`:`transparent`})}});return(0,R.jsx)(g,{size:`s`,variant:`normal`,itemRole:`treeitem`,placement:`bottom-start`,offset:[0,10],listWidth:`min(12rem, 80vw)`,listMaxHeight:`min(20rem, 60vh)`,portal:o,items:p,closeOnSelect:!u,closeOnOverlayClick:!0,onToggle:(e,t)=>{!e&&t&&`key`in t&&t.key===`Escape`&&t.stopPropagation()},onItemSelect:e=>{let a=f.get(e.value);if(a===void 0)return;let o=s.current;if(o?.focus({preventScroll:!0}),u){let s=d.has(e.value)?t.filter(t=>l(t)!==e.value):[...t,a];r(s.length?s:n),!s.length&&o&&i(o)}else r(a)},children:a(s)})}var L,R,ke,z;function Ae(){return(Ae=e((()=>{y(),re(),E(),L=t(r(),1),R=i(),ke=e=>{e&&(e.inert=!0)},z=e=>`${typeof e}:${e}`})))()}var B,je,V,H,U,Me,Ne,Pe,Fe,Ie;function Le(){return(Le=e((()=>{O(),E(),h(),p(),s(),B={onDarkTextPrimary:()=>u.onDarkTextPrimary,surfaceAccent:()=>u.surfaceAccent,surfaceTransparentAccent:()=>u.surfaceTransparentAccent,textAccent:()=>u.textAccent},je=l.div`
  ${c(m.bodyXS)}
  max-width: 16rem;
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  margin-inline-end: ${D.x4};
  min-height: ${D.x12};
  border-radius: ${ue.s};
  color: ${B.textAccent};
  background: ${B.surfaceTransparentAccent};

  > div {
    min-width: 0;
  }

  ${({$chipStyle:e})=>e}
  ${({$hidden:e})=>e&&`visibility: hidden;`}
`,V=c`
  display: inline-flex;
  align-items: center;
  align-self: stretch;
  min-width: 0;
  gap: ${D.x2};
  border: 0;
  border-radius: inherit;
  font: inherit;
  color: inherit;
  background: transparent;
  cursor: pointer;

  &:focus-visible {
    outline: 1px solid currentColor;
    outline-offset: -2px;
  }
`,H=`calc(${D.x4} + ${D.x1})`,U=l.button`
  ${V}
  max-width: 100%;
  min-height: ${D.x12};
  padding: 0;
  padding-inline-start: ${H};
`,Me=l.span`
  display: inline-flex;
  align-items: center;
  gap: ${D.x2};
  min-width: 0;
  padding-inline-start: ${H};
`,Ne=l.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Pe=l.span`
  flex: 0 0 auto;
  min-width: ${D.x8};
  padding-inline: ${D.x2};
  box-sizing: border-box;
  text-align: center;
  border-radius: ${ue.s};
  color: ${B.onDarkTextPrimary};
  background: ${B.surfaceAccent};
`,Fe=l.button`
  ${V}
  flex: 0 0 auto;
  justify-content: flex-end;
  box-sizing: border-box;
  width: ${D.x12};
  padding: 0;
  padding-inline-end: ${D.x4};
`,Ie=l(oe)`
  max-width: ${D.x6};
  max-height: ${D.x6};
`})))()}function Re({label:e,count:t,opened:n,renderPopover:r,onClear:i,chipStyle:a,select:o,menuPortal:s,restoreFocus:c,hidden:l=!1}){let u=(0,ze.useRef)(null),d=t>1,f=(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Ne,{className:d?M.chipsGroupLabel:void 0,title:e,children:e}),d&&(0,W.jsx)(Pe,{className:M.chipsGroupCount,children:t})]}),p=(0,W.jsx)(Me,{children:f});return r?p=r((0,W.jsx)(U,{ref:u,type:`button`,"aria-haspopup":`dialog`,"aria-expanded":n,tabIndex:l?-1:void 0,children:f}),u):o&&(p=(0,W.jsx)(Oe,{...o,menuPortal:s,restoreFocus:c,renderTarget:n=>(0,W.jsx)(U,{ref:n,type:`button`,"aria-label":d?`${e} ${t}`:e,"aria-haspopup":`tree`,children:f})})),(0,W.jsxs)(je,{className:d?`${M.chip} ${M.chipsGroup}`:M.chip,$chipStyle:a,$hidden:l,"aria-hidden":l||void 0,children:[p,(0,W.jsx)(Fe,{type:`button`,"aria-label":`Сбросить фильтр «${e}»`,onClick:e=>{let t=e.currentTarget;i(),c(t)},children:(0,W.jsx)(Ie,{size:`xs`,color:`inherit`})})]})}var ze,W;function Be(){return(Be=e((()=>{ze=t(r(),1),N(),Ae(),Le(),W=i()})))()}function Ve({label:e,render:t}){return(0,G.jsx)(`div`,{role:`group`,"aria-label":e,children:t()})}function He({label:e,opened:t,render:n,portal:r,target:i,onToggle:a}){return(0,G.jsx)(Ue,{target:i,opened:t,portal:r,onToggle:a,hasTail:!1,placement:`bottom-start`,shift:!0,flip:!0,offset:10,children:t&&(0,G.jsx)(Ve,{label:e,render:n})})}var G,Ue;function We(){return(We=e((()=>{ne(),O(),r(),s(),G=i(),Ue=l(w)`
  && {
    border-radius: ${()=>ue.xs};
  }
`})))()}function Ge({presentation:e,standalone:t,portal:n,hidden:r,restoreFocus:i,editor:a}){let{chip:o,label:s,count:c,style:l}=e;return(0,Ke.jsx)(Re,{label:s,count:c,opened:!!a?.opened,hidden:r,chipStyle:l,select:t&&!o.disableEditor?o.select:void 0,menuPortal:n,restoreFocus:i,onClear:o.onClear,renderPopover:a?(e,t)=>(0,Ke.jsx)(He,{target:e,portal:n,opened:a.opened,onToggle:e=>a.onToggle(e,t.current),label:a.external?`Редактор фильтра`:s,render:a.render}):void 0})}var Ke;function qe(){return(qe=e((()=>{r(),Be(),We(),Ke=i()})))()}function Je({children:e}){let t=(0,K.useContext)(a),n=e.length,r=(0,K.useMemo)(()=>Array.from({length:n},()=>({current:null})),[n]);return(0,K.useLayoutEffect)(()=>{if(t)return r.forEach(e=>t.register(e)),()=>r.forEach(e=>t.unregister(e))},[r,t]),e.map((e,t)=>(0,Ye.jsx)(Xe,{ref:r[t],children:e},e.key))}var K,Ye,Xe;function Ze(){return(Ze=e((()=>{o(),K=t(r(),1),s(),Ye=i(),Xe=l.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
`})))()}function Qe({items:e,listRef:t,compact:n,opened:r,adapter:i}){let[a,o]=(0,q.useState)(null),s=(0,q.useRef)(null),[c,l]=(0,q.useState)(null),u=a&&e.find(e=>$e(e)===a.key)?.chip,d=i?.openedKey,f=!!i,p=u?.disableEditor?void 0:u?.renderEditor??(u?void 0:a?.entry.chip?.renderEmptyEditor),m=n&&(f?d===String(a?.key):!!p&&(r||!u)),h=a&&m&&!u&&(!f||i?.keepEditorOpenOnEmpty(String(a.key)))?a:null,g=(0,q.useCallback)((e,t=!1)=>{l({trigger:e,onlyIfRemoved:t})},[]);(0,q.useLayoutEffect)(()=>{if(!c)return;let{trigger:e,onlyIfRemoved:n}=c,{isConnected:r,ownerDocument:i}=e;n&&r||i.activeElement!==i.body||(r?e:t.current)?.focus({preventScroll:!0}),l(null)},[c,t]),(0,q.useLayoutEffect)(()=>{a&&!m&&(s.current=null,a.trigger&&g(a.trigger,!0),o(null))},[a,m,g]);let _=(e,t)=>{let{chip:n}=e;if(!n||n.disableEditor)return;let r=$e(e),c=!!i;if(i?!i.hasEditor(String(r)):!n.renderEditor)return;let l=()=>{s.current===r&&(s.current=null,c&&i?.closeEditor(),a?.trigger&&g(a.trigger,!0),o(null))};return{external:c,opened:c?d===String(r):a?.key===r,render:()=>c?i?.renderEditor(String(r)):p?.(l),onToggle:(n,a)=>{n?(s.current=r,o({key:r,index:t,entry:e,trigger:a}),c&&i?.openEditor(String(r))):l()}}};return{entries:h?[...e.slice(0,h.index),h.entry,...e.slice(h.index)]:e,hiddenEntry:h?.entry,editorFor:_,restoreFocus:g}}var q,$e;function et(){return(et=e((()=>{q=r(),F(),$e=e=>P(e)?e.groupId:e.id})))()}function tt(e,{chipStyle:t,renderGroupLabel:n,renderChipLabel:r}){let{chip:i}=e;if(!i)return;let a=P(e)?e:null,o=P(e)?e.items[0]:e,s=i.count??1;return{chip:i,label:i.label??(a&&s>1?n?.(a)??a.groupLabel:o&&(r?.(a,o)??String(o.label)))??a?.groupLabel??String(P(e)?e.groupId:e.id),count:s,style:t?.(e,a?o:void 0)}}function nt(){return(nt=e((()=>{F()})))()}var rt,it;function at(){return(at=e((()=>{k(),rt=r(),it=(e,t)=>{(0,rt.useEffect)(()=>{if(!t)return;let n=e.current?.querySelector(`.tabs-clip-scroll`),r=n?.firstElementChild;if(!n)return;let i=_e(()=>{n.dispatchEvent(new Event(`scroll`,{bubbles:!0}))});return i.observe(n),r&&i.observe(r),()=>{i.disconnect()}},[e,t])}})))()}var J,ot;function st(){return(st=e((()=>{k(),J=r(),ot=(e,t,n)=>{let r=(0,J.useRef)(null),i=!!r.current,[a,o]=(0,J.useState)(0),s=r.current,c=r.current?.firstChild,l=r.current?.lastChild,u=(s&&c&&l&&s.offsetWidth-c.offsetWidth-l.offsetWidth-t*2-n*2)??void 0;return(0,J.useEffect)(()=>{let t=r.current,n=0;function i(){n=t?.offsetWidth??0,o(n)}i();let a=_e(i);return e&&t&&a.observe(t),()=>{a.disconnect()}},[e,i]),{refForContainer:r,maxWidthForCenterElement:u}}})))()}var Y,X,ct,lt,ut,dt,ft,pt,mt;function ht(){return(ht=e((()=>{ve(),ee(),S(),ye(),ae(),T(),E(),k(),Y=t(r(),1),s(),Ee(),N(),qe(),Ze(),et(),nt(),F(),at(),st(),X=i(),ct={xs:{height:32,paddingInline:0}},lt=1,ut=l(C)({"&":{"& .tabs-clip-scroll":{overflowY:`hidden`},"& button.tab-item-animated":{marginLeft:`8px`,"&:first-of-type":{marginLeft:`0px`}}}}),dt=l.div`
  outline: none;

  &:empty {
    display: none;
  }
`,ft=({opened:e,items:t,chipPresentation:n=`compact`,clearAll:r,size:i=`xs`,paddingTop:a=0,maxLengthInGroup:o=2,ellipsisLabel:s=!1,sizeOnOpen:c,leftSlot:l,paddingInline:u,maxHeight:d,chipStyle:f,renderGroupLabel:p,renderChipLabel:m,showResetAllFiltersButton:h=!0,extraCss:g={},chipEditor:_})=>{let v=ct[i],y=u??v.paddingInline,x=d??v.height,{refForContainer:S,maxWidthForCenterElement:ee}=ot(e,y,lt);de(e,200),it(S,e);let C=n===`compact`,ne=C?t.reduce((e,t)=>e+(P(t)&&!t.chip?t.items.slice(0,o).length:1),0):0,re=h&&(!C||ne>=2),w=(0,Y.useRef)(null),T=(0,Y.useRef)(null),ae=_?.portal??T,{entries:se,hiddenEntry:E,editorFor:D,restoreFocus:ce}=Qe({items:t,opened:e,listRef:w,compact:C,adapter:_}),O=se.map((e,t)=>{let n=(P(e)?e.groupId:e.id)??t,r=C?tt(e,{chipStyle:f,renderGroupLabel:p,renderChipLabel:m}):void 0;if(r)return(0,X.jsx)(Ge,{presentation:r,standalone:!_,editor:D(e,t),portal:ae,hidden:e===E,restoreFocus:ce},n);let i=(0,X.jsx)(Te,{maxLengthInGroup:o,ellipsisLabel:s,itemOrGroup:e,chipStyle:f,renderGroupLabel:p,renderChipLabel:m});return C?(0,X.jsx)(Y.Fragment,{children:i},n):(0,X.jsx)(ie,{view:`clear`,onClick:e=>e.preventDefault(),children:i},n)}),le=(0,X.jsx)(be,{isOpen:e||!!E,sizeOnOpen:c??x+a,unMountOnClose:!0,children:(0,X.jsxs)(A,{ref:S,className:M.container,$css:{display:`flex`,paddingInline:y,maxHeight:x,marginTop:a,flexDirection:C?`row`:`row-reverse`,...g},children:[(0,X.jsx)(A,{$css:`display: inline;`,children:l??null}),(0,X.jsx)(ut,{className:M.chipsContainer,"aria-label":`Применённые фильтры`,role:C?`group`:`tablist`,view:`clear`,size:`xs`,style:{height:x-lt,flex:C?`0 1 auto`:1,minWidth:0,overflow:`hidden`},children:C?(0,X.jsx)(Je,{children:O}):O}),(0,X.jsx)(A,{className:M.clearButtonBlock,$css:C?`display: inline-flex; align-items: center; flex-shrink: 0;`:`display: inline-flex; margin-left: auto;`,children:re&&(C?(0,X.jsx)(b,{appearance:`transparent`,view:`default`,size:`xs`,pilled:!0,hasClear:!1,text:`Сбросить все`,onClick:r}):(0,X.jsx)(te,{view:`clear`,size:`xs`,text:`Сбросить все`,disabled:!t.length,contentLeft:(0,X.jsx)(oe,{size:`xs`,color:`inherit`}),onClick:r}))})]})});return C?(0,X.jsxs)(dt,{ref:w,tabIndex:-1,children:[le,!_?.portal&&(e||!!E)&&(0,X.jsx)(`div`,{ref:T})]}):le},pt=(0,Y.memo)(ft),mt=(0,Y.memo)(e=>(0,X.jsx)(pt,{...e}))})))()}function gt({filters:e,filtersInfo:t,options:n,findOptionByFilter:r,updateFilters:i,updateEmptyEditor:a,chipOptions:o,compactGroups:s}){let c=[];return Object.entries(e).forEach(([e,l])=>{let u=t[e];if(!u)return;let d=r.get(e),f=l===0&&d?.(l)!==void 0;if(!(s||u.compareWithClearedValue||f?he(l,u.clearedValue,u.compareWithClearedValue):ge(l,u.clearedValue)))return;let p=o?.[e],m=Object.prototype.hasOwnProperty.call(n,e)?n[e]:void 0,h=me(l),g=t=>i(e,t),_=()=>g(u.clearedValue),v=e=>(pe(e)?d?.(e)?.label:void 0)??Z(e),y={onClear:_,count:h&&m?l.length:void 0,label:p?.renderLabel?.(l)??(Array.isArray(l)&&!(h&&m)?Z(l):void 0)},b=p?.editor;if(typeof b==`function`?(y.renderEditor=e=>b({value:l,onChange:g,onClose:e}),p?.keepEditorOnEmpty&&(y.renderEmptyEditor=t=>b({value:u.clearedValue,onChange:t=>a(e,t),onClose:t}))):b===!1?y.disableEditor=!0:m&&(h||pe(l))&&(y.select={options:m,value:l,onChange:g,clearedValue:u.clearedValue}),typeof l==`boolean`){c.push({id:e,label:u.label,onClick:_,chip:y});return}let x={groupId:e,groupLabel:u.label,items:[]};x.items=Array.isArray(l)?l.map(e=>({id:pe(e)?e:Z(e),label:v(e),onClick:()=>g(l.filter(t=>t!==e))})):[{id:String(l),label:v(l),onClick:()=>g(`clearedValue`in u?u.clearedValue:``)}],(!Array.isArray(l)||s||p||h&&m)&&(x.chip=y),c.push(x)}),c}var Z;function _t(){return(_t=e((()=>{fe(),Z=e=>e==null?``:e instanceof Date?e.toLocaleDateString():Array.isArray(e)?e.map(Z).join(`, `):String(e)})))()}var Q,vt,$,yt;function bt(){return(bt=e((()=>{Q=r(),_t(),vt=typeof window>`u`?Q.useEffect:Q.useLayoutEffect,$=({filters:e,filtersInfo:t,options:n,updateFilters:r,updateAllFilters:i,order:a,chipOptions:o,compactGroups:s})=>{let c=(0,Q.useRef)(r);vt(()=>{c.current=r},[r]);let{labelFromValueMaps:l,findOptionByFilter:u}=(0,Q.useMemo)(()=>{let e={},t=new Map;return Object.entries(n).forEach(([n,r])=>{e[n]=new Map(r.map(({value:e,label:t})=>[String(e),t])),t.set(n,De(r))}),{labelFromValueMaps:e,findOptionByFilter:t}},[n]),d=(0,Q.useCallback)(()=>{let e=Object.entries(t);i?i(Object.fromEntries(e.map(([e,t])=>[e,t.clearedValue]))):e.forEach(([e,t])=>r(e,t.clearedValue))},[t,r,i]);return{...(0,Q.useMemo)(()=>{let i=gt({filters:e,filtersInfo:t,options:n,findOptionByFilter:u,updateFilters:r,updateEmptyEditor:(e,t)=>c.current(e,t),chipOptions:o,compactGroups:s}),l=i;if(a&&a!=="default"){if(typeof a==`function`)l=a(i);else if(Array.isArray(a)){let e=new Map;i.forEach(t=>{let n=`groupId`in t?t.groupId:String(t.id);e.set(n,t)}),l=[],a.forEach(t=>{let n=e.get(t);n&&(l.push(n),e.delete(t))}),e.size>0&&Array.from(e.keys()).sort().forEach(t=>{let n=e.get(t);n&&l.push(n)})}}return{filterListOpened:i.length>0,filterList:l}},[e,t,n,u,r,a,o,s]),clearAll:d,labelFromValueMaps:l}},yt=e=>$(e)})))()}var xt=n({ListOfFiltersInternal:()=>pt,default:()=>St}),St;function Ct(){return(Ct=e((()=>{ht(),St=mt})))()}export{$ as a,F as c,M as d,yt as i,P as l,Ct as n,mt as o,bt as r,ht as s,xt as t,N as u};