import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{a,n as o,o as s}from"./styled-components-BwcBhU0M.js";import{C as c,E as l,T as u,g as d,h as f,w as p}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{An as m,Gn as h,Hn as g,Kn as _,Un as v,Vn as y,Wn as b,_r as x,bt as S,gr as ee,i as te,jn as C,r as ne,vt as re,xt as ie,yt as w}from"./@salutejs/sdds-finai-VcG-K-xy.js";import{YB as ae,qP as T}from"./@salutejs/plasma-icons-B_3osNH7.js";import{n as E}from"./icons-Bnjzb0X9.js";import{f as D,i as O,o as k,r as oe,u as A}from"./constants-CxkdQyal.js";import"./border-C4YDvKZV.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{W as se,a as ce,c as le,l as ue,o as de,p as fe,s as pe,xt as me}from"./utils-Cc7Rd1Cs.js";import{n as he,t as j}from"./Box-Cd7YUy3q.js";import{n as ge,t as _e}from"./Collapse-CGknWwiM.js";import{_ as ve,v as ye}from"./FiltersActions-BiP2e-kX.js";var M,N;function P(){return(P=e((()=>{M=`list-of-filters`,N={chipsGroup:`${M}__chip-group`,chipsGroupLabel:`${M}__chip-group__label`,chipsGroupCount:`${M}__chip-group__count`,chip:`${M}__chip`,clearButtonBlock:`${M}__clear-button-block`,chipsContainer:`${M}__chips-container`,container:`${M}__container`}})))()}var F;function I(){return(I=e((()=>{F=e=>`groupId`in e})))()}var L,be,xe,Se;function Ce(){return(Ce=e((()=>{b(),g(),oe(),l(),p(),d(),r(),a(),ye(),P(),I(),L=i(),be=()=>o(f.bodyS),xe=s(y)`
  & {
    border-radius: ${()=>u.borderRadiusS};
    padding: 4px 2px;
    ${()=>be()}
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
        color: ${()=>c.textPrimary};
        margin-left: 4px;
      }

      & .${N.chip} svg {
        color: ${()=>c.onLightTextSecondary} !important;
      }
    }
  }
`,Se=({itemOrGroup:e,maxLengthInGroup:t=2,ellipsisLabel:n=!1,chipStyle:r,renderGroupLabel:i,renderChipLabel:a})=>{if(F(e)){let o=e,s=o.items.slice(0,t),c=o.items.length-s.length,l=i?i(o):o.groupLabel;return(0,L.jsxs)(xe,{className:N.chipsGroup,size:`xs`,gap:`wide`,view:`default`,isCommonChipStyles:!1,children:[n?(0,L.jsx)(`span`,{className:N.chipsGroupLabel,title:l,children:l}):l,s.map(e=>(0,L.jsx)(v,{className:N.chip,title:`Удалить фильтр`,view:`default`,text:a?a(o,e):e.label.toString(),size:`xs`,pilled:!0,onClick:e.onClick,style:{maxWidth:180,...O,...r&&r(o,e)},appearance:`transparent`},e.id)),c>0&&(0,L.jsx)(ve,{groupLabel:l,items:o.items.map(e=>a?a(o,e):e.label.toString()),children:(0,L.jsxs)(`span`,{className:N.chipsGroupCount,children:[`+`,c]})})]})}return(0,L.jsx)(v,{className:N.chip,title:`Удалить фильтр`,view:`default`,text:a?a(null,e):e.label.toString(),size:`xs`,pilled:!0,onClick:e.onClick,style:{maxWidth:150,...O,...r&&r(e,void 0)},appearance:`transparent`})}})))()}function we(e){let t=new Map,n=new Map;return e.forEach(e=>{t.set(e.value,e);let r=String(e.value);n.set(r,n.has(r)?null:e)}),e=>t.get(e)??n.get(String(e))??void 0}function Te({options:e,value:t,clearedValue:n,onChange:r,restoreFocus:i,renderTarget:a,menuPortal:o}){let s=(0,R.useRef)(null),c=(0,R.useMemo)(()=>we(e),[e]),l=e=>B(c(e)?.value??e),u=Array.isArray(t),d=new Set((u?t:[t]).map(l)),f=new Map(e.map(e=>[B(e.value),e.value])),p=e.map(e=>{let t=B(e.value),n=d.has(t);return{value:t,label:String(e.label),"aria-checked":u?n:void 0,"aria-selected":u?void 0:n,contentLeft:u?(0,z.jsx)(`div`,{ref:Ee,children:(0,z.jsx)(h,{size:`s`,checked:n,readOnly:!0})}):(0,z.jsx)(T,{size:`xs`,color:n?`inherit`:`transparent`})}});return(0,z.jsx)(m,{size:`s`,variant:`normal`,itemRole:`treeitem`,placement:`bottom-start`,offset:[0,10],listWidth:`min(12rem, 80vw)`,listMaxHeight:`min(20rem, 60vh)`,portal:o,items:p,closeOnSelect:!u,closeOnOverlayClick:!0,onToggle:(e,t)=>{!e&&t&&`key`in t&&t.key===`Escape`&&t.stopPropagation()},onItemSelect:e=>{let a=f.get(e.value);if(a===void 0)return;let o=s.current;if(o?.focus({preventScroll:!0}),u){let s=d.has(e.value)?t.filter(t=>l(t)!==e.value):[...t,a];r(s.length?s:n),!s.length&&o&&i(o)}else r(a)},children:a(s)})}var R,z,Ee,B;function De(){return(De=e((()=>{_(),C(),E(),R=t(r(),1),z=i(),Ee=e=>{e&&(e.inert=!0)},B=e=>`${typeof e}:${e}`})))()}var V,Oe,H,U,ke,Ae,je,Me,Ne,Pe;function Fe(){return(Fe=e((()=>{k(),E(),p(),d(),a(),V={onDarkTextPrimary:()=>c.onDarkTextPrimary,surfaceAccent:()=>c.surfaceAccent,surfaceTransparentAccent:()=>c.surfaceTransparentAccent,textAccent:()=>c.textAccent},Oe=s.div`
  ${o(f.bodyXS)}
  max-width: 16rem;
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  margin-inline-end: ${D.x4};
  min-height: ${D.x12};
  border-radius: ${A.s};
  color: ${V.textAccent};
  background: ${V.surfaceTransparentAccent};

  > div {
    min-width: 0;
  }

  ${({$chipStyle:e})=>e}
  ${({$hidden:e})=>e&&`visibility: hidden;`}
`,H=o`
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
`,U=`calc(${D.x4} + ${D.x1})`,ke=s.button`
  ${H}
  max-width: 100%;
  min-height: ${D.x12};
  padding: 0;
  padding-inline-start: ${U};
`,Ae=s.span`
  display: inline-flex;
  align-items: center;
  gap: ${D.x2};
  min-width: 0;
  padding-inline-start: ${U};
`,je=s.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Me=s.span`
  flex: 0 0 auto;
  min-width: ${D.x8};
  padding-inline: ${D.x2};
  box-sizing: border-box;
  text-align: center;
  border-radius: ${A.s};
  color: ${V.onDarkTextPrimary};
  background: ${V.surfaceAccent};
`,Ne=s.button`
  ${H}
  flex: 0 0 auto;
  justify-content: flex-end;
  box-sizing: border-box;
  width: ${D.x12};
  padding: 0;
  padding-inline-end: ${D.x4};
`,Pe=s(ae)`
  max-width: ${D.x6};
  max-height: ${D.x6};
`})))()}function Ie({label:e,count:t,opened:n,renderPopover:r,onClear:i,chipStyle:a,select:o,menuPortal:s,restoreFocus:c,hidden:l=!1}){let u=(0,Le.useRef)(null),d=t>1,f=(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(je,{className:d?N.chipsGroupLabel:void 0,title:e,children:e}),d&&(0,W.jsx)(Me,{className:N.chipsGroupCount,children:t})]}),p=(0,W.jsx)(Ae,{children:f});return r?p=r((0,W.jsx)(ke,{ref:u,type:`button`,"aria-haspopup":`dialog`,"aria-expanded":n,tabIndex:l?-1:void 0,children:f}),u):o&&(p=(0,W.jsx)(Te,{...o,menuPortal:s,restoreFocus:c,renderTarget:n=>(0,W.jsx)(ke,{ref:n,type:`button`,"aria-label":d?`${e} ${t}`:e,"aria-haspopup":`tree`,children:f})})),(0,W.jsxs)(Oe,{className:d?`${N.chip} ${N.chipsGroup}`:N.chip,$chipStyle:a,$hidden:l,"aria-hidden":l||void 0,children:[p,(0,W.jsx)(Ne,{type:`button`,"aria-label":`Сбросить фильтр «${e}»`,onClick:e=>{let t=e.currentTarget;i(),c(t)},children:(0,W.jsx)(Pe,{size:`xs`,color:`inherit`})})]})}var Le,W;function Re(){return(Re=e((()=>{Le=t(r(),1),P(),De(),Fe(),W=i()})))()}function ze({label:e,render:t}){return(0,G.jsx)(`div`,{role:`group`,"aria-label":e,children:t()})}function Be({label:e,opened:t,render:n,portal:r,target:i,onToggle:a}){return(0,G.jsx)(Ve,{target:i,opened:t,portal:r,onToggle:a,hasTail:!1,placement:`bottom-start`,shift:!0,flip:!0,offset:10,children:t&&(0,G.jsx)(ze,{label:e,render:n})})}var G,Ve;function He(){return(He=e((()=>{te(),k(),r(),a(),G=i(),Ve=s(ne)`
  && {
    border-radius: ${()=>A.xs};
  }
`})))()}function Ue({presentation:e,standalone:t,portal:n,hidden:r,restoreFocus:i,editor:a}){let{chip:o,label:s,count:c,style:l}=e;return(0,We.jsx)(Ie,{label:s,count:c,opened:!!a?.opened,hidden:r,chipStyle:l,select:t&&!o.disableEditor?o.select:void 0,menuPortal:n,restoreFocus:i,onClear:o.onClear,renderPopover:a?(e,t)=>(0,We.jsx)(Be,{target:e,portal:n,opened:a.opened,onToggle:e=>a.onToggle(e,t.current),label:a.external?`Редактор фильтра`:s,render:a.render}):void 0})}var We;function Ge(){return(Ge=e((()=>{r(),Re(),He(),We=i()})))()}function Ke({items:e,listRef:t,compact:n,opened:r,adapter:i}){let[a,o]=(0,K.useState)(null),s=(0,K.useRef)(null),[c,l]=(0,K.useState)(null),u=a&&e.find(e=>qe(e)===a.key)?.chip,d=i?.openedKey,f=!!i,p=u?.disableEditor?void 0:u?.renderEditor??(u?void 0:a?.entry.chip?.renderEmptyEditor),m=n&&(f?d===String(a?.key):!!p&&(r||!u)),h=a&&m&&!u&&(!f||i?.keepEditorOpenOnEmpty(String(a.key)))?a:null,g=(0,K.useCallback)((e,t=!1)=>{l({trigger:e,onlyIfRemoved:t})},[]);(0,K.useLayoutEffect)(()=>{if(!c)return;let{trigger:e,onlyIfRemoved:n}=c,{isConnected:r,ownerDocument:i}=e;n&&r||i.activeElement!==i.body||(r?e:t.current)?.focus({preventScroll:!0}),l(null)},[c,t]),(0,K.useLayoutEffect)(()=>{a&&!m&&(s.current=null,a.trigger&&g(a.trigger,!0),o(null))},[a,m,g]);let _=(e,t)=>{let{chip:n}=e;if(!n||n.disableEditor)return;let r=qe(e),c=!!i;if(i?!i.hasEditor(String(r)):!n.renderEditor)return;let l=()=>{s.current===r&&(s.current=null,c&&i?.closeEditor(),a?.trigger&&g(a.trigger,!0),o(null))};return{external:c,opened:c?d===String(r):a?.key===r,render:()=>c?i?.renderEditor(String(r)):p?.(l),onToggle:(n,a)=>{n?(s.current=r,o({key:r,index:t,entry:e,trigger:a}),c&&i?.openEditor(String(r))):l()}}};return{entries:h?[...e.slice(0,h.index),h.entry,...e.slice(h.index)]:e,hiddenEntry:h?.entry,editorFor:_,restoreFocus:g}}var K,qe;function Je(){return(Je=e((()=>{K=r(),I(),qe=e=>F(e)?e.groupId:e.id})))()}function Ye(e,{chipStyle:t,renderGroupLabel:n,renderChipLabel:r}){let{chip:i}=e;if(!i)return;let a=F(e)?e:null,o=F(e)?e.items[0]:e,s=i.count??1;return{chip:i,label:i.label??(a&&s>1?n?.(a)??a.groupLabel:o&&(r?.(a,o)??String(o.label)))??a?.groupLabel??String(F(e)?e.groupId:e.id),count:s,style:t?.(e,a?o:void 0)}}function Xe(){return(Xe=e((()=>{I()})))()}var Ze,Qe;function $e(){return($e=e((()=>{fe(),Ze=r(),Qe=(e,t)=>{(0,Ze.useEffect)(()=>{if(!t)return;let n=e.current?.querySelector(`.tabs-clip-scroll`),r=n?.firstElementChild;if(!n)return;let i=me(()=>{n.dispatchEvent(new Event(`scroll`,{bubbles:!0}))});return i.observe(n),r&&i.observe(r),()=>{i.disconnect()}},[e,t])}})))()}var q,et;function tt(){return(tt=e((()=>{fe(),q=r(),et=(e,t,n)=>{let r=(0,q.useRef)(null),i=!!r.current,[a,o]=(0,q.useState)(0),s=r.current,c=r.current?.firstChild,l=r.current?.lastChild,u=(s&&c&&l&&s.offsetWidth-c.offsetWidth-l.offsetWidth-t*2-n*2)??void 0;return(0,q.useEffect)(()=>{let t=r.current,n=0;function i(){n=t?.offsetWidth??0,o(n)}i();let a=me(i);return e&&t&&a.observe(t),()=>{a.disconnect()}},[e,i]),{refForContainer:r,maxWidthForCenterElement:u}}})))()}var J,Y,nt,rt,it,at,ot,st,X;function ct(){return(ct=e((()=>{he(),x(),b(),ge(),w(),ie(),E(),fe(),J=t(r(),1),a(),Ce(),P(),Ge(),Je(),Xe(),I(),$e(),tt(),Y=i(),nt={xs:{height:32,paddingInline:0}},rt=1,it=s(S)({"&":{"& .tabs-clip-scroll":{overflowY:`hidden`},"& button.tab-item-animated":{marginLeft:`8px`,"&:first-of-type":{marginLeft:`0px`}}}}),at=s.div`
  outline: none;

  &:empty {
    display: none;
  }
`,ot=({opened:e,items:t,chipPresentation:n=`compact`,clearAll:r,size:i=`xs`,paddingTop:a=0,maxLengthInGroup:o=2,ellipsisLabel:s=!1,sizeOnOpen:c,leftSlot:l,paddingInline:u,maxHeight:d,chipStyle:f,renderGroupLabel:p,renderChipLabel:m,showResetAllFiltersButton:h=!0,extraCss:g={},chipEditor:_})=>{let y=nt[i],b=u??y.paddingInline,x=d??y.height,{refForContainer:S,maxWidthForCenterElement:te}=et(e,b,rt);se(e,200),Qe(S,e);let C=n===`compact`,ne=C?t.reduce((e,t)=>e+(F(t)&&!t.chip?t.items.slice(0,o).length:1),0):0,ie=h&&(!C||ne>=2),w=(0,J.useRef)(null),T=(0,J.useRef)(null),E=_?.portal??T,{entries:D,hiddenEntry:O,editorFor:k,restoreFocus:oe}=Ke({items:t,opened:e,listRef:w,compact:C,adapter:_}),A=(0,Y.jsx)(_e,{isOpen:e||!!O,sizeOnOpen:c??x+a,unMountOnClose:!0,children:(0,Y.jsxs)(j,{ref:S,className:N.container,$css:{display:`flex`,paddingInline:b,maxHeight:x,marginTop:a,flexDirection:C?`row`:`row-reverse`,...g},children:[(0,Y.jsx)(j,{$css:`display: inline;`,children:l??null}),(0,Y.jsx)(it,{className:N.chipsContainer,"aria-label":`Применённые фильтры`,role:C?`group`:`tablist`,view:`clear`,size:`xs`,style:{height:x-rt,flex:C?`0 1 auto`:1,minWidth:0,overflow:`hidden`},children:D.map((e,t)=>{let n=(F(e)?e.groupId:e.id)??t,r=C?Ye(e,{chipStyle:f,renderGroupLabel:p,renderChipLabel:m}):void 0;if(r)return(0,Y.jsx)(Ue,{presentation:r,standalone:!_,editor:k(e,t),portal:E,hidden:e===O,restoreFocus:oe},n);let i=(0,Y.jsx)(Se,{maxLengthInGroup:o,ellipsisLabel:s,itemOrGroup:e,chipStyle:f,renderGroupLabel:p,renderChipLabel:m});return C?(0,Y.jsx)(j,{$css:{alignSelf:`center`,flexShrink:0},children:i},n):(0,Y.jsx)(re,{view:`clear`,onClick:e=>e.preventDefault(),children:i},n)})}),(0,Y.jsx)(j,{className:N.clearButtonBlock,$css:C?`display: inline-flex; align-items: center; flex-shrink: 0;`:`display: inline-flex; margin-left: auto;`,children:ie&&(C?(0,Y.jsx)(v,{appearance:`transparent`,view:`default`,size:`xs`,pilled:!0,hasClear:!1,text:`Сбросить все`,onClick:r}):(0,Y.jsx)(ee,{view:`clear`,size:`xs`,text:`Сбросить все`,disabled:!t.length,contentLeft:(0,Y.jsx)(ae,{size:`xs`,color:`inherit`}),onClick:r}))})]})});return C?(0,Y.jsxs)(at,{ref:w,tabIndex:-1,children:[A,!_?.portal&&(e||!!O)&&(0,Y.jsx)(`div`,{ref:T})]}):A},st=(0,J.memo)(ot),X=(0,J.memo)(e=>(0,Y.jsx)(st,{...e}))})))()}function lt({filters:e,filtersInfo:t,options:n,findOptionByFilter:r,updateFilters:i,updateEmptyEditor:a,chipOptions:o,compactGroups:s}){let c=[];return Object.entries(e).forEach(([e,l])=>{let u=t[e];if(!u||!(s||u.compareWithClearedValue?de(l,u.clearedValue,u.compareWithClearedValue):pe(l,u.clearedValue)))return;let d=o?.[e],f=Object.prototype.hasOwnProperty.call(n,e)?n[e]:void 0,p=ue(l),m=t=>i(e,t),h=()=>m(u.clearedValue),g=r.get(e),_=e=>(le(e)?g?.(e)?.label:void 0)??Z(e),v={onClear:h,count:p&&f?l.length:void 0,label:d?.renderLabel?.(l)??(Array.isArray(l)&&!(p&&f)?Z(l):void 0)},y=d?.editor;if(typeof y==`function`?(v.renderEditor=e=>y({value:l,onChange:m,onClose:e}),d?.keepEditorOnEmpty&&(v.renderEmptyEditor=t=>y({value:u.clearedValue,onChange:t=>a(e,t),onClose:t}))):y===!1?v.disableEditor=!0:f&&(p||le(l))&&(v.select={options:f,value:l,onChange:m,clearedValue:u.clearedValue}),typeof l==`boolean`){c.push({id:e,label:u.label,onClick:h,chip:v});return}let b={groupId:e,groupLabel:u.label,items:[]};b.items=Array.isArray(l)?l.map(e=>({id:le(e)?e:Z(e),label:_(e),onClick:()=>m(l.filter(t=>t!==e))})):[{id:String(l),label:_(l),onClick:()=>m(`clearedValue`in u?u.clearedValue:``)}],(!Array.isArray(l)||s||d||p&&f)&&(b.chip=v),c.push(b)}),c}var Z;function ut(){return(ut=e((()=>{ce(),Z=e=>e==null?``:e instanceof Date?e.toLocaleDateString():Array.isArray(e)?e.map(Z).join(`, `):String(e)})))()}var Q,dt,$,ft;function pt(){return(pt=e((()=>{Q=r(),ut(),dt=typeof window>`u`?Q.useEffect:Q.useLayoutEffect,$=({filters:e,filtersInfo:t,options:n,updateFilters:r,updateAllFilters:i,order:a,chipOptions:o,compactGroups:s})=>{let c=(0,Q.useRef)(r);dt(()=>{c.current=r},[r]);let{labelFromValueMaps:l,findOptionByFilter:u}=(0,Q.useMemo)(()=>{let e={},t=new Map;return Object.entries(n).forEach(([n,r])=>{e[n]=new Map(r.map(({value:e,label:t})=>[String(e),t])),t.set(n,we(r))}),{labelFromValueMaps:e,findOptionByFilter:t}},[n]),d=(0,Q.useCallback)(()=>{let e=Object.entries(t);i?i(Object.fromEntries(e.map(([e,t])=>[e,t.clearedValue]))):e.forEach(([e,t])=>r(e,t.clearedValue))},[t,r,i]);return{...(0,Q.useMemo)(()=>{let i=lt({filters:e,filtersInfo:t,options:n,findOptionByFilter:u,updateFilters:r,updateEmptyEditor:(e,t)=>c.current(e,t),chipOptions:o,compactGroups:s}),l=i;if(a&&a!=="default"){if(typeof a==`function`)l=a(i);else if(Array.isArray(a)){let e=new Map;i.forEach(t=>{let n=`groupId`in t?t.groupId:String(t.id);e.set(n,t)}),l=[],a.forEach(t=>{let n=e.get(t);n&&(l.push(n),e.delete(t))}),e.size>0&&Array.from(e.keys()).sort().forEach(t=>{let n=e.get(t);n&&l.push(n)})}}return{filterListOpened:i.length>0,filterList:l}},[e,t,n,u,r,a,o,s]),clearAll:d,labelFromValueMaps:l}},ft=e=>$(e)})))()}var mt=n({ListOfFiltersInternal:()=>st,default:()=>ht}),ht;function gt(){return(gt=e((()=>{ct(),ht=X})))()}export{$ as a,I as c,N as d,ft as i,F as l,gt as n,X as o,pt as r,ct as s,mt as t,P as u};