import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{a,n as o,o as s}from"./styled-components-BwcBhU0M.js";import{C as c,E as l,T as u,g as d,h as f,w as p}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{An as m,Gn as h,Hn as g,Kn as _,Un as v,Vn as y,Wn as b,_r as x,bt as S,gr as ee,i as C,jn as te,r as w,vt as ne,xt as T,yt as re}from"./@salutejs/sdds-finai-VcG-K-xy.js";import{YB as ie,qP as ae}from"./@salutejs/plasma-icons-B_3osNH7.js";import{n as E}from"./icons-Bnjzb0X9.js";import{f as D,i as O,o as oe,r as se,u as ce}from"./constants-CxkdQyal.js";import"./border-C4YDvKZV.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{U as le,a as ue,c as de,f as k,o as fe,s as A,vt as pe}from"./utils-4Fh_aieR.js";import{n as me,t as he}from"./Box-Cd7YUy3q.js";import{n as ge,t as _e}from"./Collapse-CehWNtNx.js";import{_ as ve,v as ye}from"./FiltersActions-CYg2tjKT.js";var j,M;function N(){return(N=e((()=>{j=`list-of-filters`,M={chipsGroup:`${j}__chip-group`,chipsGroupLabel:`${j}__chip-group__label`,chipsGroupCount:`${j}__chip-group__count`,chip:`${j}__chip`,clearButtonBlock:`${j}__clear-button-block`,chipsContainer:`${j}__chips-container`,container:`${j}__container`}})))()}var P;function F(){return(F=e((()=>{P=e=>`groupId`in e})))()}var I,be,xe,Se;function Ce(){return(Ce=e((()=>{b(),g(),se(),l(),p(),d(),r(),a(),ye(),N(),F(),I=i(),be=()=>o(f.bodyS),xe=s(y)`
  & {
    border-radius: ${()=>u.borderRadiusS};
    padding: 4px 2px;
    ${()=>be()}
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
        color: ${()=>c.textPrimary};
        margin-left: 4px;
      }

      & .${M.chip} svg {
        color: ${()=>c.onLightTextSecondary} !important;
      }
    }
  }
`,Se=({itemOrGroup:e,maxLengthInGroup:t=2,ellipsisLabel:n=!1,chipStyle:r,renderGroupLabel:i,renderChipLabel:a})=>{if(P(e)){let o=e,s=o.items.slice(0,t),c=o.items.length-s.length,l=i?i(o):o.groupLabel;return(0,I.jsxs)(xe,{className:M.chipsGroup,size:`xs`,gap:`wide`,view:`default`,isCommonChipStyles:!1,children:[n?(0,I.jsx)(`span`,{className:M.chipsGroupLabel,title:l,children:l}):l,s.map(e=>(0,I.jsx)(v,{className:M.chip,title:`Удалить фильтр`,view:`default`,text:a?a(o,e):e.label.toString(),size:`xs`,pilled:!0,onClick:e.onClick,style:{maxWidth:180,...O,...r&&r(o,e)},appearance:`transparent`},e.id)),c>0&&(0,I.jsx)(ve,{groupLabel:l,items:o.items.map(e=>a?a(o,e):e.label.toString()),children:(0,I.jsxs)(`span`,{className:M.chipsGroupCount,children:[`+`,c]})})]})}return(0,I.jsx)(v,{className:M.chip,title:`Удалить фильтр`,view:`default`,text:a?a(null,e):e.label.toString(),size:`xs`,pilled:!0,onClick:e.onClick,style:{maxWidth:150,...O,...r&&r(e,void 0)},appearance:`transparent`})}})))()}function we({options:e,value:t,clearedValue:n,onChange:r,restoreFocus:i,renderTarget:a,menuPortal:o}){let s=(0,Te.useRef)(null),c=Array.isArray(t),l=new Set((c?t:[t]).map(R)),u=new Map(e.map(e=>[R(e.value),e.value])),d=e.map(e=>{let t=R(e.value),n=l.has(t);return{value:t,label:String(e.label),"aria-checked":c?n:void 0,"aria-selected":c?void 0:n,contentLeft:c?(0,L.jsx)(`div`,{ref:Ee,children:(0,L.jsx)(h,{size:`s`,checked:n,readOnly:!0})}):(0,L.jsx)(ae,{size:`xs`,color:n?`inherit`:`transparent`})}});return(0,L.jsx)(m,{size:`s`,variant:`normal`,itemRole:`treeitem`,placement:`bottom-start`,offset:[0,10],listWidth:`min(12rem, 80vw)`,listMaxHeight:`min(20rem, 60vh)`,portal:o,items:d,closeOnSelect:!c,closeOnOverlayClick:!0,onToggle:(e,t)=>{!e&&t&&`key`in t&&t.key===`Escape`&&t.stopPropagation()},onItemSelect:e=>{let a=u.get(e.value);if(a===void 0)return;let o=s.current;if(o?.focus({preventScroll:!0}),c){let s=l.has(e.value)?t.filter(t=>R(t)!==e.value):[...t,a];r(s.length?s:n),!s.length&&o&&i(o)}else r(a)},children:a(s)})}var Te,L,Ee,R;function De(){return(De=e((()=>{_(),te(),E(),Te=t(r(),1),L=i(),Ee=e=>{e&&(e.inert=!0)},R=e=>`${typeof e}:${e}`})))()}var z,Oe,B,V,H,ke,Ae,je,Me,Ne;function Pe(){return(Pe=e((()=>{oe(),E(),p(),d(),a(),z={onDarkTextPrimary:()=>c.onDarkTextPrimary,surfaceAccent:()=>c.surfaceAccent,surfaceTransparentAccent:()=>c.surfaceTransparentAccent,textAccent:()=>c.textAccent},Oe=s.div`
  ${o(f.bodyXS)}
  max-width: 16rem;
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  margin-inline-end: ${D.x4};
  min-height: ${D.x12};
  border-radius: ${ce.s};
  color: ${z.textAccent};
  background: ${z.surfaceTransparentAccent};

  > div {
    min-width: 0;
  }

  ${({$chipStyle:e})=>e}
  ${({$hidden:e})=>e&&`visibility: hidden;`}
`,B=o`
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
`,V=`calc(${D.x4} + ${D.x1})`,H=s.button`
  ${B}
  max-width: 100%;
  min-height: ${D.x12};
  padding: 0;
  padding-inline-start: ${V};
`,ke=s.span`
  display: inline-flex;
  align-items: center;
  gap: ${D.x2};
  min-width: 0;
  padding-inline-start: ${V};
`,Ae=s.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,je=s.span`
  flex: 0 0 auto;
  min-width: ${D.x8};
  padding-inline: ${D.x2};
  box-sizing: border-box;
  text-align: center;
  border-radius: ${ce.s};
  color: ${z.onDarkTextPrimary};
  background: ${z.surfaceAccent};
`,Me=s.button`
  ${B}
  flex: 0 0 auto;
  justify-content: flex-end;
  box-sizing: border-box;
  width: ${D.x12};
  padding: 0;
  padding-inline-end: ${D.x4};
`,Ne=s(ie)`
  max-width: ${D.x6};
  max-height: ${D.x6};
`})))()}function Fe({label:e,count:t,opened:n,renderPopover:r,onClear:i,chipStyle:a,select:o,menuPortal:s,restoreFocus:c,hidden:l=!1}){let u=(0,Ie.useRef)(null),d=t>1,f=(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Ae,{className:d?M.chipsGroupLabel:void 0,title:e,children:e}),d&&(0,U.jsx)(je,{className:M.chipsGroupCount,children:t})]}),p=(0,U.jsx)(ke,{children:f});return r?p=r((0,U.jsx)(H,{ref:u,type:`button`,"aria-haspopup":`dialog`,"aria-expanded":n,tabIndex:l?-1:void 0,children:f}),u):o&&(p=(0,U.jsx)(we,{...o,menuPortal:s,restoreFocus:c,renderTarget:n=>(0,U.jsx)(H,{ref:n,type:`button`,"aria-label":d?`${e} ${t}`:e,"aria-haspopup":`tree`,children:f})})),(0,U.jsxs)(Oe,{className:d?`${M.chip} ${M.chipsGroup}`:M.chip,$chipStyle:a,$hidden:l,"aria-hidden":l||void 0,children:[p,(0,U.jsx)(Me,{type:`button`,"aria-label":`Сбросить фильтр «${e}»`,onClick:e=>{let t=e.currentTarget;i(),c(t)},children:(0,U.jsx)(Ne,{size:`xs`,color:`inherit`})})]})}var Ie,U;function Le(){return(Le=e((()=>{Ie=t(r(),1),N(),De(),Pe(),U=i()})))()}function Re({label:e,render:t}){return(0,W.jsx)(`div`,{role:`group`,"aria-label":e,children:t()})}function ze({label:e,opened:t,render:n,portal:r,target:i,onToggle:a}){return(0,W.jsx)(w,{target:i,opened:t,portal:r,onToggle:a,hasTail:!1,placement:`bottom-start`,shift:!0,flip:!0,offset:10,style:{borderRadius:`calc(${D.x4} + ${D.x1})`},children:t&&(0,W.jsx)(Re,{label:e,render:n})})}var W;function Be(){return(Be=e((()=>{C(),oe(),r(),W=i()})))()}function Ve({presentation:e,standalone:t,portal:n,hidden:r,restoreFocus:i,editor:a}){let{chip:o,label:s,count:c,style:l}=e;return(0,G.jsx)(Fe,{label:s,count:c,opened:!!a?.opened,hidden:r,chipStyle:l,select:t&&!o.disableEditor?o.select:void 0,menuPortal:n,restoreFocus:i,onClear:o.onClear,renderPopover:a?(e,t)=>(0,G.jsx)(ze,{target:e,portal:n,opened:a.opened,onToggle:e=>a.onToggle(e,t.current),label:a.external?`Редактор фильтра`:s,render:a.render}):void 0})}var G;function He(){return(He=e((()=>{r(),Le(),Be(),G=i()})))()}function Ue({items:e,listRef:t,compact:n,opened:r,adapter:i}){let[a,o]=(0,K.useState)(null),s=(0,K.useRef)(null),[c,l]=(0,K.useState)(null),u=a&&e.find(e=>q(e)===a.key)?.chip,d=i?.openedKey,f=!!i,p=u?.disableEditor?void 0:u?.renderEditor??(u?void 0:a?.entry.chip?.renderEmptyEditor),m=n&&(f?d===String(a?.key):!!p&&(r||!u)),h=a&&m&&!u&&(!f||i?.keepEditorOpenOnEmpty(String(a.key)))?a:null,g=(0,K.useCallback)((e,t=!1)=>{l({trigger:e,onlyIfRemoved:t})},[]);(0,K.useLayoutEffect)(()=>{if(!c)return;let{trigger:e,onlyIfRemoved:n}=c,{isConnected:r,ownerDocument:i}=e;n&&r||i.activeElement!==i.body||(r?e:t.current)?.focus({preventScroll:!0}),l(null)},[c,t]),(0,K.useLayoutEffect)(()=>{a&&!m&&(s.current=null,a.trigger&&g(a.trigger,!0),o(null))},[a,m,g]);let _=(e,t)=>{let{chip:n}=e;if(!n||n.disableEditor)return;let r=q(e),c=!!i;if(i?!i.hasEditor(String(r)):!n.renderEditor)return;let l=()=>{s.current===r&&(s.current=null,c&&i?.closeEditor(),a?.trigger&&g(a.trigger,!0),o(null))};return{external:c,opened:c?d===String(r):a?.key===r,render:()=>c?i?.renderEditor(String(r)):p?.(l),onToggle:(n,a)=>{n?(s.current=r,o({key:r,index:t,entry:e,trigger:a}),c&&i?.openEditor(String(r))):l()}}};return{entries:h?[...e.slice(0,h.index),h.entry,...e.slice(h.index)]:e,hiddenEntry:h?.entry,editorFor:_,restoreFocus:g}}var K,q;function We(){return(We=e((()=>{K=r(),F(),q=e=>P(e)?e.groupId:e.id})))()}function Ge(e,{chipStyle:t,renderGroupLabel:n,renderChipLabel:r}){let{chip:i}=e;if(!i)return;let a=P(e)?e:null,o=P(e)?e.items[0]:e,s=i.count??1;return{chip:i,label:i.label??(a&&s>1?n?.(a)??a.groupLabel:o&&(r?.(a,o)??String(o.label)))??a?.groupLabel??String(P(e)?e.groupId:e.id),count:s,style:t?.(e,a?o:void 0)}}function Ke(){return(Ke=e((()=>{F()})))()}var qe,Je;function Ye(){return(Ye=e((()=>{k(),qe=r(),Je=(e,t)=>{(0,qe.useEffect)(()=>{if(!t)return;let n=e.current?.querySelector(`.tabs-clip-scroll`),r=n?.firstElementChild;if(!n)return;let i=pe(()=>{n.dispatchEvent(new Event(`scroll`,{bubbles:!0}))});return i.observe(n),r&&i.observe(r),()=>{i.disconnect()}},[e,t])}})))()}var J,Xe;function Ze(){return(Ze=e((()=>{k(),J=r(),Xe=(e,t,n)=>{let r=(0,J.useRef)(null),i=!!r.current,[a,o]=(0,J.useState)(0),s=r.current,c=r.current?.firstChild,l=r.current?.lastChild,u=(s&&c&&l&&s.offsetWidth-c.offsetWidth-l.offsetWidth-t*2-n*2)??void 0;return(0,J.useEffect)(()=>{let t=r.current,n=0;function i(){n=t?.offsetWidth??0,o(n)}i();let a=pe(i);return e&&t&&a.observe(t),()=>{a.disconnect()}},[e,i]),{refForContainer:r,maxWidthForCenterElement:u}}})))()}var Y,X,Qe,Z,$e,et,tt,nt;function rt(){return(rt=e((()=>{me(),x(),b(),ge(),re(),T(),E(),k(),Y=t(r(),1),a(),Ce(),N(),He(),We(),Ke(),F(),Ye(),Ze(),X=i(),Qe={xs:{height:32,paddingInline:0}},Z=1,$e=s(S)({"&":{"& .tabs-clip-scroll":{overflowY:`hidden`},"& button.tab-item-animated":{marginLeft:`8px`,"&:first-of-type":{marginLeft:`0px`}}}}),et=({opened:e,items:t,chipPresentation:n=`compact`,clearAll:r,size:i=`xs`,paddingTop:a=0,maxLengthInGroup:o=2,ellipsisLabel:s=!1,sizeOnOpen:c,leftSlot:l,paddingInline:u,maxHeight:d,chipStyle:f,renderGroupLabel:p,renderChipLabel:m,showResetAllFiltersButton:h=!0,extraCss:g={},chipEditor:_,resetAllFiltersAsChip:y=!1})=>{let b=Qe[i],x=u??b.paddingInline,S=d??b.height,{refForContainer:C,maxWidthForCenterElement:te}=Xe(e,x,Z);le(e,200),Je(C,e);let w=(0,Y.useRef)(null),T=(0,Y.useRef)(null),re=_?.portal??T,{entries:ae,hiddenEntry:E,editorFor:D,restoreFocus:O}=Ue({items:t,opened:e,listRef:w,compact:n===`compact`,adapter:_});return(0,X.jsxs)(`div`,{ref:w,tabIndex:-1,children:[(0,X.jsx)(_e,{isOpen:e||!!E,sizeOnOpen:c??S+a,unMountOnClose:!0,children:(0,X.jsxs)(he,{ref:C,className:M.container,$css:{display:`flex`,paddingInline:x,maxHeight:S,marginTop:a,flexDirection:y?`row`:`row-reverse`,...g},children:[(0,X.jsx)(he,{$css:`display: inline;`,children:l??null}),(0,X.jsx)($e,{className:M.chipsContainer,"aria-label":`Применённые фильтры`,view:`clear`,size:`xs`,style:{height:S-Z,flex:y?`0 1 auto`:1,minWidth:0,overflow:`hidden`},children:ae.map((e,t)=>{let r=(P(e)?e.groupId:e.id)??t,i=n===`compact`?Ge(e,{chipStyle:f,renderGroupLabel:p,renderChipLabel:m}):void 0;return i?(0,X.jsx)(Ve,{presentation:i,standalone:!_,editor:D(e,t),portal:re,hidden:e===E,restoreFocus:O},r):(0,X.jsx)(ne,{view:`clear`,onClick:e=>e.preventDefault(),children:(0,X.jsx)(Se,{maxLengthInGroup:o,ellipsisLabel:s,itemOrGroup:e,chipStyle:f,renderGroupLabel:p,renderChipLabel:m})},r)})}),(0,X.jsx)(he,{className:M.clearButtonBlock,$css:y?`display: inline-flex; align-items: center; flex-shrink: 0;`:`display: inline-flex; margin-left: auto;`,children:h&&(y?(0,X.jsx)(v,{appearance:`transparent`,view:`default`,size:`xs`,pilled:!0,hasClear:!1,text:`Сбросить все`,disabled:!t.length,onClick:r}):(0,X.jsx)(ee,{view:`clear`,size:`xs`,text:`Сбросить все`,disabled:!t.length,contentLeft:(0,X.jsx)(ie,{size:`xs`,color:`inherit`}),onClick:r}))})]})}),(0,X.jsx)(`div`,{ref:T})]})},tt=(0,Y.memo)(et),nt=(0,Y.memo)(e=>(0,X.jsx)(tt,{...e}))})))()}function it({filters:e,filtersInfo:t,options:n,labelsByValue:r,labelFromValueMaps:i,updateFilters:a,updateEmptyEditor:o,chipOptions:s,compactGroups:c}){let l=[];return Object.entries(e).forEach(([e,u])=>{let d=t[e];if(!d||!fe(u,d.clearedValue,d.compareWithClearedValue))return;let f=s?.[e],p=Object.prototype.hasOwnProperty.call(n,e)?n[e]:void 0,m=de(u),h=t=>a(e,t),g=()=>h(d.clearedValue),_=t=>(A(t)?r.get(e)?.get(t)??i[e]?.get(String(t)):void 0)??Q(t),v={onClear:g,count:m&&p?u.length:void 0,label:f?.renderLabel?.(u)??(Array.isArray(u)&&!(m&&p)?Q(u):void 0)},y=f?.editor;if(typeof y==`function`?(v.renderEditor=e=>y({value:u,onChange:h,onClose:e}),f?.keepEditorOnEmpty&&(v.renderEmptyEditor=t=>y({value:d.clearedValue,onChange:t=>o(e,t),onClose:t}))):y===!1?v.disableEditor=!0:p&&(m||A(u))&&(v.select={options:p,value:u,onChange:h,clearedValue:d.clearedValue}),typeof u==`boolean`){l.push({id:e,label:d.label,onClick:g,chip:v});return}let b={groupId:e,groupLabel:d.label,items:[]};b.items=Array.isArray(u)?u.map(e=>({id:A(e)?e:Q(e),label:_(e),onClick:()=>h(u.filter(t=>t!==e))})):[{id:String(u),label:_(u),onClick:g}],(!Array.isArray(u)||c||f||m&&p)&&(b.chip=v),l.push(b)}),l}var Q;function at(){return(at=e((()=>{ue(),Q=e=>e==null?``:e instanceof Date?e.toLocaleDateString():Array.isArray(e)?e.map(Q).join(`, `):String(e)})))()}var $,ot,st,ct;function lt(){return(lt=e((()=>{$=r(),at(),ot=typeof window>`u`?$.useEffect:$.useLayoutEffect,st=({filters:e,filtersInfo:t,options:n,updateFilters:r,updateAllFilters:i,order:a,chipOptions:o,compactGroups:s})=>{let c=(0,$.useRef)(r);ot(()=>{c.current=r},[r]);let{labelFromValueMaps:l,labelsByValue:u}=(0,$.useMemo)(()=>{let e={},t=new Map;return Object.entries(n).forEach(([n,r])=>{e[n]=new Map(r.map(({value:e,label:t})=>[String(e),t])),t.set(n,new Map(r.map(({value:e,label:t})=>[e,t])))}),{labelFromValueMaps:e,labelsByValue:t}},[n]),d=(0,$.useCallback)(()=>{let e=Object.entries(t);i?i(Object.fromEntries(e.map(([e,t])=>[e,t.clearedValue]))):e.forEach(([e,t])=>r(e,t.clearedValue))},[t,r,i]);return{...(0,$.useMemo)(()=>{let i=it({filters:e,filtersInfo:t,options:n,labelsByValue:u,labelFromValueMaps:l,updateFilters:r,updateEmptyEditor:(e,t)=>c.current(e,t),chipOptions:o,compactGroups:s}),d=i;if(a&&a!=="default"){if(typeof a==`function`)d=a(i);else if(Array.isArray(a)){let e=new Map;i.forEach(t=>{let n=`groupId`in t?t.groupId:String(t.id);e.set(n,t)}),d=[],a.forEach(t=>{let n=e.get(t);n&&(d.push(n),e.delete(t))}),e.size>0&&Array.from(e.keys()).sort().forEach(t=>{let n=e.get(t);n&&d.push(n)})}}return{filterListOpened:i.length>0,filterList:d}},[e,t,n,u,l,r,a,o,s]),clearAll:d,labelFromValueMaps:l}},ct=e=>st(e)})))()}var ut=n({ListOfFiltersInternal:()=>tt,default:()=>dt}),dt;function ft(){return(ft=e((()=>{rt(),dt=nt})))()}export{st as a,F as c,M as d,ct as i,P as l,ft as n,nt as o,lt as r,rt as s,ut as t,N as u};