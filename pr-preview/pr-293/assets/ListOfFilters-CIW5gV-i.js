import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Au as a,ku as o}from"./vendor-D3H-D7e5.js";import{a as s,n as c,o as l}from"./styled-components-CywIIGwN.js";import{C as u,E as d,T as f,g as p,h as m,w as h}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as g,Bi as _,Ii as v,Li as y,Mi as b,Ni as x,Vi as ee,_n as te,a as S,bi as ne,bn as re,di as ie,fi as C,gn as ae,ka as oe,o as w,xi as se,xn as ce}from"./@salutejs/sdds-finai-RDvlyREW.js";import{YB as le,qP as T}from"./@salutejs/plasma-icons-Dv8OqVfy.js";import{n as E}from"./icons-DhOQMhoY.js";import{a as ue,c as D,f as O,m as k,o as de}from"./constants-Cjw5XkPR.js";import"./border-C4YDvKZV.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{W as fe,a as pe,c as me,l as he,o as ge,p as A,s as _e,xt as ve}from"./utils-CXohOVHq.js";import{n as ye,t as j}from"./Box-CiMAzsYc.js";import{n as be,t as xe}from"./Collapse-C8wXocrP.js";import{_ as Se,v as Ce}from"./FiltersActions-B92eb8jZ.js";var M,N;function P(){return(P=e((()=>{M=`list-of-filters`,N={chipsGroup:`${M}__chip-group`,chipsGroupLabel:`${M}__chip-group__label`,chipsGroupCount:`${M}__chip-group__count`,chip:`${M}__chip`,clearButtonBlock:`${M}__clear-button-block`,chipsContainer:`${M}__chips-container`,container:`${M}__container`}})))()}var F;function I(){return(I=e((()=>{F=e=>`groupId`in e})))()}var L,we,Te,Ee;function De(){return(De=e((()=>{y(),x(),ue(),d(),h(),p(),r(),s(),Ce(),P(),I(),L=i(),we=()=>c(m.bodyS),Te=l(b)`
  & {
    border-radius: ${()=>f.borderRadiusS};
    padding: 4px 2px;
    ${()=>we()}
    align-items: center;
    &.${N.chipsGroup} {
      gap: 4px;
      & .${N.chip}:first-child, & .${N.chipsGroupLabel} + .${N.chip} {
        margin-left: 4px;
      }
      & .${N.chipsGroupLabel} {
        display: inline-block;
        min-width: 0;
        max-width: ${250}px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      & .${N.chipsGroupCount} {
        color: ${()=>u.textPrimary};
        margin-left: 4px;
      }

      & .${N.chip} svg {
        color: ${()=>u.onLightTextSecondary} !important;
      }
    }
  }
`,Ee=({itemOrGroup:e,maxLengthInGroup:t=2,ellipsisLabel:n=!1,chipStyle:r,renderGroupLabel:i,renderChipLabel:a})=>{if(F(e)){let o=e,s=o.items.slice(0,t),c=o.items.length-s.length,l=i?i(o):o.groupLabel;return(0,L.jsxs)(Te,{className:N.chipsGroup,size:`xs`,gap:`wide`,view:`default`,isCommonChipStyles:!1,children:[n?(0,L.jsx)(`span`,{className:N.chipsGroupLabel,title:l,children:l}):l,s.map(e=>(0,L.jsx)(v,{className:N.chip,title:`Удалить фильтр`,view:`default`,text:a?a(o,e):e.label.toString(),size:`xs`,pilled:!0,onClick:e.onClick,style:{maxWidth:180,...de,...r&&r(o,e)},appearance:`transparent`},e.id)),c>0&&(0,L.jsx)(Se,{groupLabel:l,items:o.items.map(e=>a?a(o,e):e.label.toString()),children:(0,L.jsxs)(`span`,{className:N.chipsGroupCount,children:[`+`,c]})})]})}return(0,L.jsx)(v,{className:N.chip,title:`Удалить фильтр`,view:`default`,text:a?a(null,e):e.label.toString(),size:`xs`,pilled:!0,onClick:e.onClick,style:{maxWidth:150,...de,...r&&r(e,void 0)},appearance:`transparent`})}})))()}function Oe(e){let t=new Map,n=new Map;return e.forEach(e=>{t.set(e.value,e);let r=String(e.value);n.set(r,n.has(r)?null:e)}),e=>t.get(e)??n.get(String(e))??void 0}function ke({options:e,value:t,clearedValue:n,onChange:r,restoreFocus:i,renderTarget:a,menuPortal:o}){let s=(0,R.useRef)(null),c=(0,R.useMemo)(()=>Oe(e),[e]),l=e=>B(c(e)?.value??e),u=Array.isArray(t),d=new Set((u?t:[t]).map(l)),f=new Map(e.map(e=>[B(e.value),e.value])),p=e.map(e=>{let t=B(e.value),n=d.has(t);return{value:t,label:String(e.label),"aria-checked":u?n:void 0,"aria-selected":u?void 0:n,contentLeft:u?(0,z.jsx)(`div`,{ref:Ae,children:(0,z.jsx)(_,{size:`s`,checked:n,readOnly:!0})}):(0,z.jsx)(T,{size:`xs`,color:n?`inherit`:`transparent`})}});return(0,z.jsx)(ie,{size:`s`,variant:`normal`,itemRole:`treeitem`,placement:`bottom-start`,offset:[0,10],listWidth:`min(12rem, 80vw)`,listMaxHeight:`min(20rem, 60vh)`,portal:o,items:p,closeOnSelect:!u,closeOnOverlayClick:!0,onToggle:(e,t)=>{!e&&t&&`key`in t&&t.key===`Escape`&&t.stopPropagation()},onItemSelect:e=>{let a=f.get(e.value);if(a===void 0)return;let o=s.current;if(o?.focus({preventScroll:!0}),u){let s=d.has(e.value)?t.filter(t=>l(t)!==e.value):[...t,a];r(s.length?s:n),!s.length&&o&&i(o)}else r(a)},children:a(s)})}var R,z,Ae,B;function je(){return(je=e((()=>{ee(),C(),E(),R=t(r(),1),z=i(),Ae=e=>{e&&(e.inert=!0)},B=e=>`${typeof e}:${e}`})))()}var V,Me,H,U,Ne,Pe,Fe,Ie,Le,Re;function ze(){return(ze=e((()=>{se(),D(),E(),h(),p(),s(),V={surfaceTransparentAccent:()=>u.surfaceTransparentAccent,textAccent:()=>u.textAccent},Me=l.div`
  ${c(m.bodyXS)}
  max-width: 16rem;
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  margin-inline-end: ${k.x4};
  min-height: ${k.x12};
  border-radius: ${O.s};
  color: ${V.textAccent};
  background: ${V.surfaceTransparentAccent};

  > div {
    min-width: 0;
  }

  ${({$chipStyle:e})=>e}
  ${({$hidden:e})=>e&&`visibility: hidden;`}
`,H=c`
  display: inline-flex;
  align-items: center;
  align-self: stretch;
  min-width: 0;
  gap: ${k.x2};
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
`,U=`calc(${k.x4} + ${k.x1})`,Ne=l.button`
  ${H}
  max-width: 100%;
  min-height: ${k.x12};
  padding: 0;
  padding-inline-start: ${U};
`,Pe=l.span`
  display: inline-flex;
  align-items: center;
  gap: ${k.x2};
  min-width: 0;
  padding-inline-start: ${U};
`,Fe=l.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ie=l(ne)`
  flex: 0 0 auto;
`,Le=l.button`
  ${H}
  flex: 0 0 auto;
  justify-content: flex-end;
  box-sizing: border-box;
  width: ${k.x12};
  padding: 0;
  padding-inline-end: ${k.x4};
`,Re=l(le)`
  max-width: ${k.x6};
  max-height: ${k.x6};
`})))()}function Be({label:e,count:t,opened:n,renderPopover:r,onClear:i,chipStyle:a,select:o,menuPortal:s,restoreFocus:c,hidden:l=!1}){let u=(0,Ve.useRef)(null),d=t>1,f=(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Fe,{className:d?N.chipsGroupLabel:void 0,title:e,children:e}),d&&(0,W.jsx)(Ie,{className:N.chipsGroupCount,count:t,thousandSeparator:!1,size:`xxs`,view:`accent`})]}),p=(0,W.jsx)(Pe,{children:f});return r?p=r((0,W.jsx)(Ne,{ref:u,type:`button`,"aria-haspopup":`dialog`,"aria-expanded":n,tabIndex:l?-1:void 0,children:f}),u):o&&(p=(0,W.jsx)(ke,{...o,menuPortal:s,restoreFocus:c,renderTarget:n=>(0,W.jsx)(Ne,{ref:n,type:`button`,"aria-label":d?`${e} ${t}`:e,"aria-haspopup":`tree`,children:f})})),(0,W.jsxs)(Me,{className:d?`${N.chip} ${N.chipsGroup}`:N.chip,$chipStyle:a,$hidden:l,"aria-hidden":l||void 0,children:[p,(0,W.jsx)(Le,{type:`button`,"aria-label":`Сбросить фильтр «${e}»`,onClick:e=>{let t=e.currentTarget;i(),c(t)},children:(0,W.jsx)(Re,{size:`xs`,color:`inherit`})})]})}var Ve,W;function He(){return(He=e((()=>{Ve=t(r(),1),P(),je(),ze(),W=i()})))()}function Ue({label:e,render:t}){return(0,G.jsx)(`div`,{role:`group`,"aria-label":e,children:t()})}function We({label:e,opened:t,render:n,portal:r,target:i,onToggle:a}){return(0,G.jsx)(Ge,{target:i,opened:t,portal:r,onToggle:a,hasTail:!1,placement:`bottom-start`,shift:!0,flip:!0,offset:10,children:t&&(0,G.jsx)(Ue,{label:e,render:n})})}var G,Ge;function Ke(){return(Ke=e((()=>{w(),D(),r(),s(),G=i(),Ge=l(S)`
  && {
    border-radius: ${()=>O.xs};
  }
`})))()}function qe({presentation:e,standalone:t,portal:n,hidden:r,restoreFocus:i,editor:a}){let{chip:o,label:s,count:c,style:l}=e;return(0,Je.jsx)(Be,{label:s,count:c,opened:!!a?.opened,hidden:r,chipStyle:t?l:{marginInlineEnd:k.x2,...l},select:t&&!o.disableEditor?o.select:void 0,menuPortal:n,restoreFocus:i,onClear:o.onClear,renderPopover:a?(e,t)=>(0,Je.jsx)(We,{target:e,portal:n,opened:a.opened,onToggle:e=>a.onToggle(e,t.current),label:a.external?`Редактор фильтра`:s,render:a.render}):void 0})}var Je;function Ye(){return(Ye=e((()=>{D(),r(),He(),Ke(),Je=i()})))()}function Xe({children:e}){let t=(0,K.useContext)(o),n=e.length,r=(0,K.useMemo)(()=>Array.from({length:n},()=>({current:null})),[n]);return(0,K.useLayoutEffect)(()=>{if(t)return r.forEach(e=>t.register(e)),()=>r.forEach(e=>t.unregister(e))},[r,t]),e.map((e,t)=>(0,Ze.jsx)(Qe,{ref:r[t],children:e},e.key))}var K,Ze,Qe;function $e(){return($e=e((()=>{a(),K=t(r(),1),s(),Ze=i(),Qe=l.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
`})))()}function et({items:e,listRef:t,previousControl:n,compact:r,opened:i,adapter:a}){let[o,s]=(0,q.useState)(null),c=(0,q.useRef)(null),[l,u]=(0,q.useState)(null),d=o&&e.find(e=>tt(e)===o.key)?.chip,f=a?.openedKey,p=!!a,m=d?.disableEditor?void 0:d?.renderEditor??(d?void 0:o?.entry.chip?.renderEmptyEditor),h=r&&(p?f===String(o?.key):!!m&&(i||!d)),g=o&&h&&!d&&(!p||a?.keepEditorOpenOnEmpty(String(o.key)))?o:null,_=(0,q.useCallback)((e,t=!1)=>{u({trigger:e,onlyIfRemoved:t})},[]);(0,q.useLayoutEffect)(()=>{if(!l)return;let{trigger:e,onlyIfRemoved:r}=l,{isConnected:i,ownerDocument:a}=e;if((!r||!i)&&a.activeElement===a.body){if(i)e.focus({preventScroll:!0});else{n.current?.focus({preventScroll:!0});let e=t.current;if(a.activeElement===a.body&&e){let t=e.parentElement?.querySelectorAll(`button:enabled, input:enabled, select:enabled, a[href], [tabindex="0"]`);for(let n of Array.from(t??[]))if(!e.contains(n)&&(n.focus({preventScroll:!0}),a.activeElement===n))break}}}u(null)},[l,t,n]),(0,q.useLayoutEffect)(()=>{o&&!h&&(c.current=null,o.trigger&&_(o.trigger,!0),s(null))},[o,h,_]);let v=(e,t)=>{let{chip:n}=e;if(!n||n.disableEditor)return;let r=tt(e),i=!!a;if(a?!a.hasEditor(String(r)):!n.renderEditor)return;let l=()=>{c.current===r&&(c.current=null,i&&a?.closeEditor(),o?.trigger&&_(o.trigger,!0),s(null))};return{external:i,opened:i?f===String(r):o?.key===r,render:()=>i?a?.renderEditor(String(r)):m?.(l),onToggle:(n,o)=>{n?(c.current=r,s({key:r,index:t,entry:e,trigger:o}),i&&a?.openEditor(String(r))):l()}}};return{entries:g?[...e.slice(0,g.index),g.entry,...e.slice(g.index)]:e,hiddenEntry:g?.entry,editorFor:v,restoreFocus:_}}var q,tt;function nt(){return(nt=e((()=>{q=r(),I(),tt=e=>F(e)?e.groupId:e.id})))()}function rt(e,{chipStyle:t,renderGroupLabel:n,renderChipLabel:r}){let{chip:i}=e;if(!i)return;let a=F(e)?e:null,o=F(e)?e.items[0]:e,s=i.count??1;return{chip:i,label:i.label??(a&&s>1?n?.(a)??a.groupLabel:o&&(r?.(a,o)??String(o.label)))??a?.groupLabel??String(F(e)?e.groupId:e.id),count:s,style:t?.(e,a?o:void 0)}}function it(){return(it=e((()=>{I()})))()}var at,ot;function st(){return(st=e((()=>{A(),at=r(),ot=(e,t)=>{(0,at.useEffect)(()=>{if(!t)return;let n=e.current?.querySelector(`.tabs-clip-scroll`),r=n?.firstElementChild;if(!n)return;let i=ve(()=>{n.dispatchEvent(new Event(`scroll`,{bubbles:!0}))});return i.observe(n),r&&i.observe(r),()=>{i.disconnect()}},[e,t])}})))()}var J,ct;function lt(){return(lt=e((()=>{A(),J=r(),ct=(e,t,n)=>{let r=(0,J.useRef)(null),i=!!r.current,[a,o]=(0,J.useState)(0),s=r.current,c=r.current?.firstChild,l=r.current?.lastChild,u=(s&&c&&l&&s.offsetWidth-c.offsetWidth-l.offsetWidth-t*2-n*2)??void 0;return(0,J.useEffect)(()=>{let t=r.current,n=0;function i(){n=t?.offsetWidth??0,o(n)}i();let a=ve(i);return e&&t&&a.observe(t),()=>{a.disconnect()}},[e,i]),{refForContainer:r,maxWidthForCenterElement:u}}})))()}var Y,X,ut,dt,ft,pt,mt,Z,ht;function gt(){return(gt=e((()=>{ye(),g(),y(),be(),te(),ce(),E(),A(),Y=t(r(),1),s(),De(),P(),Ye(),$e(),nt(),it(),I(),st(),lt(),X=i(),ut={xs:{height:32,paddingInline:0}},dt=1,ft=l(re)({"&":{"& .tabs-clip-scroll":{overflowY:`hidden`},"& button.tab-item-animated":{marginLeft:`8px`,"&:first-of-type":{marginLeft:`0px`}}}}),pt=l.div`
  &:empty {
    display: none;
  }
`,mt=({opened:e,items:t,chipPresentation:n=`compact`,clearAll:r,size:i=`xs`,paddingTop:a=0,maxLengthInGroup:o=2,ellipsisLabel:s=!1,sizeOnOpen:c,leftSlot:l,paddingInline:u,maxHeight:d,chipStyle:f,renderGroupLabel:p,renderChipLabel:m,showResetAllFiltersButton:h=!0,extraCss:g={},chipEditor:_})=>{let y=ut[i],b=u??y.paddingInline,x=d??y.height,{refForContainer:ee,maxWidthForCenterElement:te}=ct(e,b,dt);fe(e,200),ot(ee,e);let S=n===`compact`,ne=S?t.reduce((e,t)=>e+(F(t)&&!t.chip?t.items.slice(0,o).length:1),0):0,re=h&&(!S||ne>=2),ie=(0,Y.useRef)(null),C=(0,Y.useRef)(null),w=(0,Y.useRef)(null),se=_?.portal??w,{entries:ce,hiddenEntry:T,editorFor:E,restoreFocus:ue}=et({items:t,opened:e,listRef:ie,previousControl:C,compact:S,adapter:_}),D=ce.map((e,t)=>{let n=(F(e)?e.groupId:e.id)??t,r=S?rt(e,{chipStyle:f,renderGroupLabel:p,renderChipLabel:m}):void 0;if(r)return(0,X.jsx)(qe,{presentation:r,standalone:!_,editor:E(e,t),portal:se,hidden:e===T,restoreFocus:ue},n);let i=(0,X.jsx)(Ee,{maxLengthInGroup:o,ellipsisLabel:s,itemOrGroup:e,chipStyle:f,renderGroupLabel:p,renderChipLabel:m});return S?(0,X.jsx)(Y.Fragment,{children:i},n):(0,X.jsx)(ae,{view:`clear`,onClick:e=>e.preventDefault(),children:i},n)}),O=(0,X.jsx)(xe,{isOpen:e||!!T,sizeOnOpen:c??x+a,unMountOnClose:!0,children:(0,X.jsxs)(j,{ref:ee,className:N.container,$css:{display:`flex`,paddingInline:b,maxHeight:x,marginTop:a,flexDirection:S?`row`:`row-reverse`,...g},children:[(0,X.jsx)(j,{$css:`display: inline;`,children:l??null}),(0,X.jsx)(ft,{className:N.chipsContainer,"aria-label":`Применённые фильтры`,role:S?`group`:`tablist`,view:`clear`,size:`xs`,style:{height:x-dt,flex:S?`0 1 auto`:1,minWidth:0,overflow:`hidden`},children:S?(0,X.jsx)(Xe,{children:D}):D}),(0,X.jsx)(j,{className:N.clearButtonBlock,$css:S?`display: inline-flex; align-items: center; flex-shrink: 0;`:`display: inline-flex; margin-left: auto;`,children:re&&(S?(0,X.jsx)(v,{appearance:`transparent`,view:`default`,size:`xs`,pilled:!0,hasClear:!1,text:`Сбросить фильтры`,onClick:e=>{r(),ue(e.currentTarget,!0)}}):(0,X.jsx)(oe,{view:`clear`,size:`xs`,text:`Сбросить все`,disabled:!t.length,contentLeft:(0,X.jsx)(le,{size:`xs`,color:`inherit`}),onClick:r}))})]})});return S?(0,X.jsxs)(pt,{ref:ie,onFocusCapture:({currentTarget:e,relatedTarget:t})=>{t instanceof HTMLElement&&t!==e.ownerDocument.body&&!e.contains(t)&&(C.current=t)},children:[O,!_?.portal&&(e||!!T)&&(0,X.jsx)(`div`,{ref:w})]}):O},Z=(0,Y.memo)(mt),ht=(0,Y.memo)(e=>(0,X.jsx)(Z,{...e}))})))()}function _t({filters:e,filtersInfo:t,options:n,findOptionByFilter:r,updateFilters:i,updateEmptyEditor:a,chipOptions:o,compactGroups:s}){let c=[];return Object.entries(e).forEach(([e,l])=>{let u=t[e];if(!u)return;let d=r.get(e);if(!(s||u.compareWithClearedValue||l===0?ge(l,u.clearedValue,u.compareWithClearedValue):_e(l,u.clearedValue)))return;let f=o?.[e],p=Object.prototype.hasOwnProperty.call(n,e)?n[e]:void 0,m=he(l),h=t=>i(e,t),g=()=>h(u.clearedValue),_=e=>(me(e)?d?.(e)?.label:void 0)??Q(e),v={onClear:g,count:m&&p?l.length:void 0,label:f?.renderLabel?.(l)??(Array.isArray(l)&&!(m&&p)?Q(l):void 0)},y=f?.editor;if(typeof y==`function`?(v.renderEditor=e=>y({value:l,onChange:h,onClose:e}),f?.keepEditorOnEmpty&&(v.renderEmptyEditor=t=>y({value:u.clearedValue,onChange:t=>a(e,t),onClose:t}))):y===!1?v.disableEditor=!0:p&&(m||me(l))&&(v.select={options:p,value:l,onChange:h,clearedValue:u.clearedValue}),typeof l==`boolean`){c.push({id:e,label:u.label,onClick:g,chip:v});return}let b={groupId:e,groupLabel:u.label,items:[]};b.items=Array.isArray(l)?l.map(e=>({id:me(e)?e:Q(e),label:_(e),onClick:()=>h(l.filter(t=>t!==e))})):[{id:String(l),label:_(l),onClick:()=>h(`clearedValue`in u?u.clearedValue:``)}],(!Array.isArray(l)||s||f||m&&p)&&(b.chip=v),c.push(b)}),c}var Q;function vt(){return(vt=e((()=>{pe(),Q=e=>e==null?``:e instanceof Date?e.toLocaleDateString():Array.isArray(e)?e.map(Q).join(`, `):String(e)})))()}var $,yt,bt,xt;function St(){return(St=e((()=>{$=r(),vt(),yt=typeof window>`u`?$.useEffect:$.useLayoutEffect,bt=({filters:e,filtersInfo:t,options:n,updateFilters:r,updateAllFilters:i,order:a,chipOptions:o,compactGroups:s})=>{let c=(0,$.useRef)(r);yt(()=>{c.current=r},[r]);let{labelFromValueMaps:l,findOptionByFilter:u}=(0,$.useMemo)(()=>{let e={},t=new Map;return Object.entries(n).forEach(([n,r])=>{e[n]=new Map(r.map(({value:e,label:t})=>[String(e),t])),t.set(n,Oe(r))}),{labelFromValueMaps:e,findOptionByFilter:t}},[n]),d=(0,$.useCallback)(()=>{let e=Object.entries(t);i?i(Object.fromEntries(e.map(([e,t])=>[e,t.clearedValue]))):e.forEach(([e,t])=>r(e,t.clearedValue))},[t,r,i]);return{...(0,$.useMemo)(()=>{let i=_t({filters:e,filtersInfo:t,options:n,findOptionByFilter:u,updateFilters:r,updateEmptyEditor:(e,t)=>c.current(e,t),chipOptions:o,compactGroups:s}),l=i;if(a&&a!=="default"){if(typeof a==`function`)l=a(i);else if(Array.isArray(a)){let e=new Map;i.forEach(t=>{let n=`groupId`in t?t.groupId:String(t.id);e.set(n,t)}),l=[],a.forEach(t=>{let n=e.get(t);n&&(l.push(n),e.delete(t))}),e.size>0&&Array.from(e.keys()).sort().forEach(t=>{let n=e.get(t);n&&l.push(n)})}}return{filterListOpened:i.length>0,filterList:l}},[e,t,n,u,r,a,o,s]),clearAll:d,labelFromValueMaps:l}},xt=e=>bt(e)})))()}var Ct=n({ListOfFiltersInternal:()=>Z,default:()=>wt}),wt;function Tt(){return(Tt=e((()=>{gt(),wt=ht})))()}export{bt as a,I as c,N as d,xt as i,F as l,Tt as n,ht as o,St as r,gt as s,Ct as t,P as u};