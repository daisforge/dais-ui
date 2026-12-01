import{r as Me,b as y,R as Ye}from"./react-UEdzNlUe.js";import{b as $e,w as d,u as c,a as h,e,f as G}from"./index-Dgmteq0e.js";import{T as Je}from"./TableCanvas-_hruk75y.js";import{M as Ke}from"./MenuTable-DczPZD5s.js";import{a as We,g as Pe,c as Ie,s as _e,h as Y}from"./visual-helpers-CpY530oS.js";import{k as Qe,t as Ue}from"./@salutejs/sdds-finai-Jb2Onqi_.js";import"./_commonjsHelpers-BosuxZz1.js";import"./index-BFB8ouFt.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./utils-Cc8UerBz.js";import"./styled-components-BDqbx52B.js";import"./react-is-CJ4CjPIR.js";import"./vendor-DTHFTCxs.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./@tanstack/react-virtual-Cc6cMCGC.js";import"./constants-YnncqoDz.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-CxEpFZ4_.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-DUic9P4N.js";import"./Box-CAVr5OBu.js";import"./Collapse-CKKPV_S6.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./TableGlide-BQsXwogg.js";import"./@daisforge/glide-data-grid-DH_ChNwc.js";import"./preload-helper-DihHaBn_.js";import"./canvas-hypertxt-DsokSIOX.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableTabs-DPn8kauA.js";import"./sharedUiSearch-yDukEB05.js";import"./TextField-39Sxu_mX.js";import"./sharedUtilsInputs-CmfBsVPZ.js";import"./Typography-Zy1KsqzI.js";import"./ListOfFilters-IDQ6mb0t.js";import"./FiltersActions-Cz6wYpcF.js";import"./IconButton-CKf02tlj.js";import"./Tooltip-DNh4Yts8.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-uBgqq2ir.js";import"./NumberFormat-BPlKBLBK.js";import"./EmptyState-DySWKvuL.js";import"./unidentified@3x-p-1UhR3r.js";import"./ErrorPage-6XSibn3w.js";import"./Autocomplete-CgF-fFUO.js";const Gt={title:"Локальные компоненты/TableCanvas/Filtering/Визуальные тесты",tags:["!autodocs"],parameters:{screenshot:{keepState:!0,capture:"page"}}};async function j(o){await _e(),await Promise.allSettled(o.getAnimations({subtree:!0}).filter(t=>t instanceof CSSTransition).map(t=>t.finished))}function x(o,t){const a=Me.createRef(),s={small:300,medium:380,big:440}[o];return{render:()=>y.jsxDEV(Ke,{tableRef:a,size:o,textFilter:t==="text"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.visual.stories.tsx",lineNumber:51,columnNumber:7},this),play:async({canvasElement:i})=>{var m;const r=d(i.ownerDocument.body);await i.ownerDocument.fonts.ready,await We(a),await j(i);const g=await Pe(i),n=(m=a.current)==null?void 0:m.getBounds(t==="status"?1:0,-1);if(!n)throw new Error("Границы заголовка недоступны");const l=n.y+n.height/2;if(Ie(g,{x:n.x+n.width-22,y:l}),await h(()=>e(r.getByRole("textbox")).toBeVisible()),await h(()=>{var X;const p=(X=i.querySelector("[data-popover-trigger]"))==null?void 0:X.getBoundingClientRect(),u=r.getByRole("dialog").getBoundingClientRect();if(!p)throw new Error("Якорь фильтра недоступен");if(t==="text")e(u.width).toBe(o==="small"?200:240);else if(t==="priority")e(u.width).toBe(o==="big"?140:120);else{e(u.width).toBe(s);const v=r.getByText(/^На согласовании у ответственного/),T=Array.from(v.childNodes).find(R=>{var E;return R.nodeType===Node.TEXT_NODE&&((E=R.textContent)==null?void 0:E.trim())});if(!T)throw new Error("Текст длинного пункта недоступен");const f=i.ownerDocument.createRange();f.selectNodeContents(T),e(f.getClientRects().length).toBeGreaterThan(1)}const B=r.getByRole("textbox").getBoundingClientRect().left,w=o==="big"?42:34;if(e(Math.abs(B-u.left-w)).toBeLessThanOrEqual(1),t!=="text"){const v=r.getByText(t==="status"?"В работе":"Высокий",{selector:"li"}),T=i.ownerDocument.createRange(),f=v.lastChild;if(!f||f.nodeType!==Node.TEXT_NODE)throw new Error("Подпись пункта фильтра недоступна");T.selectNodeContents(f);const R=T.getBoundingClientRect().left,E={small:32,medium:36,big:48}[o];e(Math.abs(R-u.left-E)).toBeLessThanOrEqual(1),e(getComputedStyle(v).lineHeight).toBe({small:"16px",medium:"20px",big:"24px"}[o])}const Ge=(t==="status"?"right":"left")==="right"?Math.max(0,p.right-u.width):p.left;e(Math.abs(u.left-Ge)).toBeLessThanOrEqual(1)}),t==="status"){const p=r.getByRole("dialog"),u=d(p),B=u.getByRole("textbox"),w=B.getBoundingClientRect().left,C=()=>{e(p.getBoundingClientRect().width).toBe(s),e(Math.abs(B.getBoundingClientRect().left-w)).toBeLessThanOrEqual(1)};G.input(B,{target:{value:"В работе"}}),await h(()=>e(u.getAllByRole("option")).toHaveLength(1)),C(),G.input(B,{target:{value:""}}),await u.findByText("Выбрать всё"),C()}}}}const F=x("small","priority"),S=x("medium","priority"),N=x("big","priority"),L=x("small","status"),D=x("medium","status"),H=x("big","status"),q=x("medium","text"),k=Array.from({length:32},(o,t)=>({text:`Вариант ${t+1}`,value:String(t+1)}));function Ze({tableRef:o,filtering:t,onChange:a}){const[s,i]=Ye.useState({});return y.jsxDEV(Je,{refTable:o,rows:k.map(r=>({status:r.text})),columnConfig:[{key:"status",name:"Статус",width:280,filtering:t}],tableConfig:{containerStyle:{height:560,maxWidth:600},filtering:{manualFiltering:!0,state:[s,r=>{const g=typeof r=="function"?r(s):r;a(g),i(g)}],filtersInfo:{status:{label:"Статус",clearedValue:t.filter.typeOfValue==="multiple"?[]:""}}}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.visual.stories.tsx",lineNumber:173,columnNumber:5},this)}function b(o,t){const a=Me.createRef(),s=$e();return{render:()=>y.jsxDEV(Ze,{tableRef:a,onChange:s,filtering:{component:"select",keyInFilterState:"status",listControls:"slots",filter:{typeOfValue:"multiple"},selectOptions:{type:"constant",options:k},...o}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.visual.stories.tsx",lineNumber:214,columnNumber:7},this),play:async({canvasElement:i})=>{s.mockClear(),await We(a),await j(i);const r=async()=>{var p;const n=(p=a.current)==null?void 0:p.getBounds(0,-1);if(!n)throw new Error("Границы заголовка недоступны");const l=await Pe(i),m={x:n.x+n.width-22,y:n.y+n.height/2};Y(l,m),await _e(),Ie(l,m),Y(l,{x:n.x+12,y:n.y+n.height+12})};await r();const g=await d(i.ownerDocument.body).findByRole("dialog");if(await t(g,s),s.mock.calls.length&&g.isConnected&&(await c.keyboard("{Escape}"),await h(()=>e(g).not.toBeInTheDocument())),!g.isConnected){await j(i),await r();const n=await d(i.ownerDocument.body).findByRole("dialog");await h(()=>{var m;const l=(m=a.current)==null?void 0:m.getBounds(0,-1);if(!l)throw new Error("Границы заголовка недоступны");e(n.getBoundingClientRect().top).toBeGreaterThan(l.y+l.height/2)})}}}}const O=b({},async(o,t)=>{const a=d(o);await a.findByText("Вариант 1"),e(a.queryByRole("textbox")).toBeNull(),e(a.queryByText("Выбрать всё")).toBeNull(),e(t).not.toHaveBeenCalled(),a.getAllByRole("checkbox").forEach(s=>e(s).not.toBeChecked()),await c.click(a.getByText("Вариант 1")),e(t).toHaveBeenCalledTimes(1),e(t).toHaveBeenCalledWith({status:["1"]})}),A=b({filter:{typeOfValue:"single"}},async(o,t)=>{const a=d(o);e(a.queryByRole("textbox")).toBeNull(),e(a.queryByText("Выбрать всё")).toBeNull(),await c.click(a.getByText("Вариант 2")),e(t).toHaveBeenCalledWith({status:"2"})}),V=b({beforeList:({search:o})=>o},async o=>{const t=d(o),a=t.getByRole("textbox");await h(()=>e(a).toHaveFocus()),e(t.queryByText("Выбрать всё")).toBeNull(),await c.type(a,"31"),e(t.getAllByRole("option")).toHaveLength(1),await c.type(a,"х"),e(t.getByText("Ничего не найдено")).toBeVisible(),await c.clear(a),e(t.getAllByRole("option")).toHaveLength(k.length)}),M=b({beforeList:({selectAll:o})=>o},async(o,t)=>{const a=d(o);e(a.queryByRole("textbox")).toBeNull();const s=a.getByRole("checkbox",{name:"Выбрать всё"});e(s).not.toBeChecked(),e(s).not.toBePartiallyChecked(),await c.click(a.getByText("Выбрать всё")),e(s).toBeChecked(),e(t).toHaveBeenLastCalledWith({status:k.map(i=>i.value)}),await c.click(a.getByText("Выбрать всё")),e(s).not.toBeChecked(),e(s).not.toBePartiallyChecked(),e(t).toHaveBeenLastCalledWith({status:[]}),await c.click(a.getByText("Вариант 1")),e(s).toBePartiallyChecked()}),W=b({beforeList:({selectAll:o})=>o,selectOptions:{type:"constant",options:[]}},async(o,t)=>{const a=d(o);e(a.getByText("Ничего не найдено")).toBeVisible(),e(a.queryByRole("checkbox")).toBeNull(),e(t).not.toHaveBeenCalled()}),je=({setPopoverIsOpen:o})=>y.jsxDEV(Ue,{size:"xs",view:"accent",text:"Готово",stretch:!0,onClick:()=>o(!1)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.visual.stories.tsx",lineNumber:355,columnNumber:3},void 0),P=b({afterList:je},async o=>{const t=d(o);e(t.queryByRole("textbox")).toBeNull(),e(t.queryByText("Выбрать всё")).toBeNull(),await c.click(t.getByRole("button",{name:"Готово"})),await h(()=>e(o).not.toBeInTheDocument())});function Xe(o){return b({beforeList:({search:t,selectAll:a})=>y.jsxDEV(y.Fragment,{children:[t,y.jsxDEV(Qe,{style:{padding:"8px 12px 0"},children:"Доступные значения"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.visual.stories.tsx",lineNumber:381,columnNumber:11},this),a]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.visual.stories.tsx",lineNumber:379,columnNumber:9},this),afterList:je,listMaxHeight:o},async(t,a)=>{const s=d(t),i=s.getByRole("listbox"),r=i.parentElement;if(!r)throw new Error("Список должен находиться в панели фильтра");const{height:g}=r.getBoundingClientRect(),n=r.getBoundingClientRect().height-i.clientHeight;e(g).toBeLessThanOrEqual(Math.max(parseFloat(o??"360"),n+48)+1),e(i.clientHeight).toBeGreaterThanOrEqual(48);const l=s.getByRole("textbox"),m=s.getByText("Доступные значения"),p=s.getByText("Выбрать всё"),u=s.getByRole("button",{name:"Готово"});e(l.getBoundingClientRect().bottom).toBeLessThanOrEqual(m.getBoundingClientRect().top+1),e(m.getBoundingClientRect().bottom).toBeLessThanOrEqual(p.getBoundingClientRect().top+1);const B=l.getBoundingClientRect().top,w=u.getBoundingClientRect().top;i.scrollTop=i.scrollHeight,e(i.scrollTop).toBeGreaterThan(0),e(s.getByText("Вариант 32").getBoundingClientRect().bottom).toBeLessThanOrEqual(i.getBoundingClientRect().bottom+1),e(l.getBoundingClientRect().top).toBe(B),e(u.getBoundingClientRect().top).toBe(w),await c.click(s.getByText("Вариант 32")),await c.type(l,"Вариант 3"),e(s.getAllByRole("option")).toHaveLength(4),await c.click(p),e(a).toHaveBeenLastCalledWith({status:k.map(C=>C.value)}),await c.type(l,"32"),e(s.queryByText("Выбрать всё")).toBeNull(),await c.clear(l),await c.click(u),await h(()=>e(t).not.toBeInTheDocument())})}const I=Xe(),_=Xe("128px");var $,J,K;F.parameters={...F.parameters,docs:{...($=F.parameters)==null?void 0:$.docs,source:{originalSource:"headerFilter('small', 'priority')",...(K=(J=F.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var Q,U,Z;S.parameters={...S.parameters,docs:{...(Q=S.parameters)==null?void 0:Q.docs,source:{originalSource:"headerFilter('medium', 'priority')",...(Z=(U=S.parameters)==null?void 0:U.docs)==null?void 0:Z.source}}};var z,ee,te;N.parameters={...N.parameters,docs:{...(z=N.parameters)==null?void 0:z.docs,source:{originalSource:"headerFilter('big', 'priority')",...(te=(ee=N.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var oe,ae,se;L.parameters={...L.parameters,docs:{...(oe=L.parameters)==null?void 0:oe.docs,source:{originalSource:"headerFilter('small', 'status')",...(se=(ae=L.parameters)==null?void 0:ae.docs)==null?void 0:se.source}}};var ie,re,ne;D.parameters={...D.parameters,docs:{...(ie=D.parameters)==null?void 0:ie.docs,source:{originalSource:"headerFilter('medium', 'status')",...(ne=(re=D.parameters)==null?void 0:re.docs)==null?void 0:ne.source}}};var le,ce,ue;H.parameters={...H.parameters,docs:{...(le=H.parameters)==null?void 0:le.docs,source:{originalSource:"headerFilter('big', 'status')",...(ue=(ce=H.parameters)==null?void 0:ce.docs)==null?void 0:ue.source}}};var pe,ge,me;q.parameters={...q.parameters,docs:{...(pe=q.parameters)==null?void 0:pe.docs,source:{originalSource:"headerFilter('medium', 'text')",...(me=(ge=q.parameters)==null?void 0:ge.docs)==null?void 0:me.source}}};var de,Be,he;O.parameters={...O.parameters,docs:{...(de=O.parameters)==null?void 0:de.docs,source:{originalSource:`slotExample({}, async (dialog, onChange) => {
  const list = within(dialog);
  await list.findByText('Вариант 1');
  expect(list.queryByRole('textbox')).toBeNull();
  expect(list.queryByText('Выбрать всё')).toBeNull();
  expect(onChange).not.toHaveBeenCalled();
  list.getAllByRole('checkbox').forEach(checkbox => expect(checkbox).not.toBeChecked());
  await userEvent.click(list.getByText('Вариант 1'));
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith({
    status: ['1']
  });
})`,...(he=(Be=O.parameters)==null?void 0:Be.docs)==null?void 0:he.source}}};var ye,xe,be;A.parameters={...A.parameters,docs:{...(ye=A.parameters)==null?void 0:ye.docs,source:{originalSource:`slotExample({
  filter: {
    typeOfValue: 'single'
  }
}, async (dialog, onChange) => {
  const list = within(dialog);
  expect(list.queryByRole('textbox')).toBeNull();
  expect(list.queryByText('Выбрать всё')).toBeNull();
  await userEvent.click(list.getByText('Вариант 2'));
  expect(onChange).toHaveBeenCalledWith({
    status: '2'
  });
})`,...(be=(xe=A.parameters)==null?void 0:xe.docs)==null?void 0:be.source}}};var fe,we,Ce;V.parameters={...V.parameters,docs:{...(fe=V.parameters)==null?void 0:fe.docs,source:{originalSource:`slotExample({
  beforeList: ({
    search
  }) => search
}, async dialog => {
  const list = within(dialog);
  const input = list.getByRole('textbox');
  await waitFor(() => expect(input).toHaveFocus());
  expect(list.queryByText('Выбрать всё')).toBeNull();
  await userEvent.type(input, '31');
  expect(list.getAllByRole('option')).toHaveLength(1);
  await userEvent.type(input, 'х');
  expect(list.getByText('Ничего не найдено')).toBeVisible();
  await userEvent.clear(input);
  expect(list.getAllByRole('option')).toHaveLength(options.length);
})`,...(Ce=(we=V.parameters)==null?void 0:we.docs)==null?void 0:Ce.source}}};var Te,ke,ve;M.parameters={...M.parameters,docs:{...(Te=M.parameters)==null?void 0:Te.docs,source:{originalSource:`slotExample({
  beforeList: ({
    selectAll
  }) => selectAll
}, async (dialog, onChange) => {
  const list = within(dialog);
  expect(list.queryByRole('textbox')).toBeNull();
  const checkbox = list.getByRole('checkbox', {
    name: 'Выбрать всё'
  });
  expect(checkbox).not.toBeChecked();
  expect(checkbox).not.toBePartiallyChecked();
  await userEvent.click(list.getByText('Выбрать всё'));
  expect(checkbox).toBeChecked();
  expect(onChange).toHaveBeenLastCalledWith({
    status: options.map(o => o.value)
  });
  await userEvent.click(list.getByText('Выбрать всё'));
  expect(checkbox).not.toBeChecked();
  expect(checkbox).not.toBePartiallyChecked();
  expect(onChange).toHaveBeenLastCalledWith({
    status: []
  });
  await userEvent.click(list.getByText('Вариант 1'));
  expect(checkbox).toBePartiallyChecked();
})`,...(ve=(ke=M.parameters)==null?void 0:ke.docs)==null?void 0:ve.source}}};var Re,Ee,Fe;W.parameters={...W.parameters,docs:{...(Re=W.parameters)==null?void 0:Re.docs,source:{originalSource:`slotExample({
  beforeList: ({
    selectAll
  }) => selectAll,
  selectOptions: {
    type: 'constant',
    options: []
  }
}, async (dialog, onChange) => {
  const list = within(dialog);
  expect(list.getByText('Ничего не найдено')).toBeVisible();
  expect(list.queryByRole('checkbox')).toBeNull();
  expect(onChange).not.toHaveBeenCalled();
})`,...(Fe=(Ee=W.parameters)==null?void 0:Ee.docs)==null?void 0:Fe.source}}};var Se,Ne,Le;P.parameters={...P.parameters,docs:{...(Se=P.parameters)==null?void 0:Se.docs,source:{originalSource:`slotExample({
  afterList: footer
}, async dialog => {
  const list = within(dialog);
  expect(list.queryByRole('textbox')).toBeNull();
  expect(list.queryByText('Выбрать всё')).toBeNull();
  await userEvent.click(list.getByRole('button', {
    name: 'Готово'
  }));
  await waitFor(() => expect(dialog).not.toBeInTheDocument());
})`,...(Le=(Ne=P.parameters)==null?void 0:Ne.docs)==null?void 0:Le.source}}};var De,He,qe;I.parameters={...I.parameters,docs:{...(De=I.parameters)==null?void 0:De.docs,source:{originalSource:"scrollableFilter()",...(qe=(He=I.parameters)==null?void 0:He.docs)==null?void 0:qe.source}}};var Oe,Ae,Ve;_.parameters={..._.parameters,docs:{...(Oe=_.parameters)==null?void 0:Oe.docs,source:{originalSource:"scrollableFilter('128px')",...(Ve=(Ae=_.parameters)==null?void 0:Ae.docs)==null?void 0:Ve.source}}};const Yt=["FilterSmall","FilterMedium","FilterBig","LastFilterSmall","LastFilterMedium","LastFilterBig","TextFilter","MissingMultipleValue","SingleWithoutSlots","OnlySearch","OnlySelectAll","EmptyOptions","OnlyAfterList","ScrollWithSlots","ScrollWithMaxHeight"];export{W as EmptyOptions,N as FilterBig,S as FilterMedium,F as FilterSmall,H as LastFilterBig,D as LastFilterMedium,L as LastFilterSmall,O as MissingMultipleValue,P as OnlyAfterList,V as OnlySearch,M as OnlySelectAll,_ as ScrollWithMaxHeight,I as ScrollWithSlots,A as SingleWithoutSlots,q as TextFilter,Yt as __namedExportsOrder,Gt as default};
