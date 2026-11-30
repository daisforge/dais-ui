import{r as We,b as y,R as Ye}from"./react-UEdzNlUe.js";import{b as $e,w as g,u as l,a as B,e,f as G}from"./index-Dgmteq0e.js";import{T as Je}from"./TableCanvas-C-fj0Q-2.js";import{M as Ke}from"./MenuTable-B32wru7O.js";import{a as Me,g as Pe,c as Ie,s as _e,h as Y}from"./visual-helpers-CpY530oS.js";import{k as Qe,t as Ue}from"./@salutejs/sdds-finai-Jb2Onqi_.js";import"./_commonjsHelpers-BosuxZz1.js";import"./index-BFB8ouFt.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./utils-Cc8UerBz.js";import"./styled-components-BDqbx52B.js";import"./react-is-CJ4CjPIR.js";import"./vendor-DTHFTCxs.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./@tanstack/react-virtual-Cc6cMCGC.js";import"./constants-YnncqoDz.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-CxEpFZ4_.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-DUic9P4N.js";import"./Box-CAVr5OBu.js";import"./Collapse-CKKPV_S6.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./TableGlide-Bfia88sI.js";import"./@daisforge/glide-data-grid-DH_ChNwc.js";import"./preload-helper-DihHaBn_.js";import"./canvas-hypertxt-DsokSIOX.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableTabs-DPn8kauA.js";import"./sharedUiSearch-yDukEB05.js";import"./TextField-39Sxu_mX.js";import"./sharedUtilsInputs-CmfBsVPZ.js";import"./Typography-Czzgz7xh.js";import"./ListOfFilters-IDQ6mb0t.js";import"./FiltersActions-Cz6wYpcF.js";import"./IconButton-CKf02tlj.js";import"./Tooltip-DNh4Yts8.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-uBgqq2ir.js";import"./NumberFormat-BPlKBLBK.js";import"./EmptyState-DySWKvuL.js";import"./unidentified@3x-p-1UhR3r.js";import"./ErrorPage-6XSibn3w.js";import"./Autocomplete-CgF-fFUO.js";const Gt={title:"Локальные компоненты/TableCanvas/Filtering/Визуальные тесты",tags:["!autodocs"],parameters:{screenshot:{keepState:!0,capture:"page"}}};async function j(o){await _e(),await Promise.allSettled(o.getAnimations({subtree:!0}).filter(t=>t instanceof CSSTransition).map(t=>t.finished))}function x(o,t){const a=We.createRef(),s={small:300,medium:380,big:440}[o];return{render:()=>y.jsxDEV(Ke,{tableRef:a,size:o,textFilter:t==="text"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.visual.stories.tsx",lineNumber:51,columnNumber:7},this),play:async({canvasElement:i})=>{var d;const r=g(i.ownerDocument.body);await i.ownerDocument.fonts.ready,await Me(a),await j(i);const p=await Pe(i),n=(d=a.current)==null?void 0:d.getBounds(t==="status"?1:0,-1);if(!n)throw new Error("Границы заголовка недоступны");const c=n.y+n.height/2;if(Ie(p,{x:n.x+n.width-22,y:c}),await B(()=>e(r.getByRole("textbox")).toBeVisible()),await B(()=>{var X;const m=(X=i.querySelector("[data-popover-trigger]"))==null?void 0:X.getBoundingClientRect(),u=r.getByRole("dialog").getBoundingClientRect();if(!m)throw new Error("Якорь фильтра недоступен");if(t==="text")e(u.width).toBe(o==="small"?200:240);else if(t==="priority")e(u.width).toBe(o==="big"?140:120);else{e(u.width).toBe(s);const T=r.getByText(/^На согласовании у ответственного/),w=Array.from(T.childNodes).find(k=>{var v;return k.nodeType===Node.TEXT_NODE&&((v=k.textContent)==null?void 0:v.trim())});if(!w)throw new Error("Текст длинного пункта недоступен");const f=i.ownerDocument.createRange();f.selectNodeContents(w),e(f.getClientRects().length).toBeGreaterThan(1)}const b=r.getByRole("textbox").getBoundingClientRect().left,I=o==="big"?42:34;if(e(Math.abs(b-u.left-I)).toBeLessThanOrEqual(1),t!=="text"){const T=r.getByText(t==="status"?"В работе":"Высокий",{selector:"li"}),w=i.ownerDocument.createRange(),f=T.lastChild;if(!f||f.nodeType!==Node.TEXT_NODE)throw new Error("Подпись пункта фильтра недоступна");w.selectNodeContents(f);const k=w.getBoundingClientRect().left,v={small:32,medium:36,big:48}[o];e(Math.abs(k-u.left-v)).toBeLessThanOrEqual(1),e(getComputedStyle(T).lineHeight).toBe({small:"16px",medium:"20px",big:"24px"}[o])}const Ge=(t==="status"?"right":"left")==="right"?Math.max(0,m.right-u.width):m.left;e(Math.abs(u.left-Ge)).toBeLessThanOrEqual(1)}),t==="status"){const m=r.getByRole("dialog"),u=g(m),b=u.getByRole("textbox"),I=b.getBoundingClientRect().left,_=()=>{e(m.getBoundingClientRect().width).toBe(s),e(Math.abs(b.getBoundingClientRect().left-I)).toBeLessThanOrEqual(1)};G.input(b,{target:{value:"В работе"}}),await B(()=>e(u.getAllByRole("option")).toHaveLength(1)),_(),G.input(b,{target:{value:""}}),await u.findByText("Выбрать всё"),_()}}}}const R=x("small","priority"),E=x("medium","priority"),S=x("big","priority"),F=x("small","status"),N=x("medium","status"),L=x("big","status"),D=x("medium","text"),C=Array.from({length:32},(o,t)=>({text:`Вариант ${t+1}`,value:String(t+1)}));function Ze({tableRef:o,filtering:t,onChange:a}){const[s,i]=Ye.useState({});return y.jsxDEV(Je,{refTable:o,rows:C.map(r=>({status:r.text})),columnConfig:[{key:"status",name:"Статус",width:280,filtering:t}],tableConfig:{containerStyle:{height:560,maxWidth:600},filtering:{manualFiltering:!0,state:[s,r=>{const p=typeof r=="function"?r(s):r;a(p),i(p)}],filtersInfo:{status:{label:"Статус",clearedValue:t.filter.typeOfValue==="multiple"?[]:""}}}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.visual.stories.tsx",lineNumber:173,columnNumber:5},this)}function h(o,t){const a=We.createRef(),s=$e();return{render:()=>y.jsxDEV(Ze,{tableRef:a,onChange:s,filtering:{component:"select",keyInFilterState:"status",listControls:"slots",filter:{typeOfValue:"multiple"},selectOptions:{type:"constant",options:C},...o}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.visual.stories.tsx",lineNumber:214,columnNumber:7},this),play:async({canvasElement:i})=>{s.mockClear(),await Me(a),await j(i);const r=async()=>{var m;const n=(m=a.current)==null?void 0:m.getBounds(0,-1);if(!n)throw new Error("Границы заголовка недоступны");const c=await Pe(i),d={x:n.x+n.width-22,y:n.y+n.height/2};Y(c,d),await _e(),Ie(c,d),Y(c,{x:n.x+12,y:n.y+n.height+12})};await r();const p=await g(i.ownerDocument.body).findByRole("dialog");if(await t(p,s),s.mock.calls.length&&p.isConnected&&(await l.keyboard("{Escape}"),await B(()=>e(p).not.toBeInTheDocument())),!p.isConnected){await j(i),await r();const n=await g(i.ownerDocument.body).findByRole("dialog");await B(()=>{var d;const c=(d=a.current)==null?void 0:d.getBounds(0,-1);if(!c)throw new Error("Границы заголовка недоступны");e(n.getBoundingClientRect().top).toBeGreaterThan(c.y+c.height/2)})}}}}const H=h({},async(o,t)=>{const a=g(o);await a.findByText("Вариант 1"),e(a.queryByRole("textbox")).toBeNull(),e(a.queryByText("Выбрать всё")).toBeNull(),e(t).not.toHaveBeenCalled(),a.getAllByRole("checkbox").forEach(s=>e(s).not.toBeChecked()),await l.click(a.getByText("Вариант 1")),e(t).toHaveBeenCalledTimes(1),e(t).toHaveBeenCalledWith({status:["1"]})}),q=h({filter:{typeOfValue:"single"}},async(o,t)=>{const a=g(o);e(a.queryByRole("textbox")).toBeNull(),e(a.queryByText("Выбрать всё")).toBeNull(),await l.click(a.getByText("Вариант 2")),e(t).toHaveBeenCalledWith({status:"2"})}),O=h({beforeList:({search:o})=>o},async o=>{const t=g(o),a=t.getByRole("textbox");await B(()=>e(a).toHaveFocus()),e(t.queryByText("Выбрать всё")).toBeNull(),await l.type(a,"31"),e(t.getAllByRole("option")).toHaveLength(1),await l.type(a,"х"),e(t.getByText("Ничего не найдено")).toBeVisible(),await l.clear(a),e(t.getAllByRole("option")).toHaveLength(C.length)}),A=h({beforeList:({selectAll:o})=>o},async(o,t)=>{const a=g(o);e(a.queryByRole("textbox")).toBeNull();const s=a.getByRole("checkbox",{name:"Выбрать всё"});e(s).not.toBeChecked(),e(s).not.toBePartiallyChecked(),await l.click(a.getByText("Выбрать всё")),e(s).toBeChecked(),e(t).toHaveBeenLastCalledWith({status:C.map(i=>i.value)}),await l.click(a.getByText("Выбрать всё")),e(s).not.toBeChecked(),e(s).not.toBePartiallyChecked(),e(t).toHaveBeenLastCalledWith({status:[]}),await l.click(a.getByText("Вариант 1")),e(s).toBePartiallyChecked()}),V=h({beforeList:({selectAll:o})=>o,selectOptions:{type:"constant",options:[]}},async(o,t)=>{const a=g(o);e(a.getByText("Ничего не найдено")).toBeVisible(),e(a.queryByRole("checkbox")).toBeNull(),e(t).not.toHaveBeenCalled()}),je=({setPopoverIsOpen:o})=>y.jsxDEV(Ue,{size:"xs",view:"accent",text:"Готово",stretch:!0,onClick:()=>o(!1)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.visual.stories.tsx",lineNumber:355,columnNumber:3},void 0),W=h({afterList:je},async o=>{const t=g(o);e(t.queryByRole("textbox")).toBeNull(),e(t.queryByText("Выбрать всё")).toBeNull(),await l.click(t.getByRole("button",{name:"Готово"})),await B(()=>e(o).not.toBeInTheDocument())});function Xe(o){return h({beforeList:({search:t,selectAll:a})=>y.jsxDEV(y.Fragment,{children:[t,y.jsxDEV(Qe,{style:{padding:"8px 12px 0"},children:"Доступные значения"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.visual.stories.tsx",lineNumber:381,columnNumber:11},this),a]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.Filtering/TableCanvas.filtering.visual.stories.tsx",lineNumber:379,columnNumber:9},this),afterList:je,listMaxHeight:o},async(t,a)=>{const s=g(t),i=s.getByRole("listbox");e(getComputedStyle(i).maxHeight).toBe(o??"360px");const r=s.getByRole("textbox"),p=s.getByText("Доступные значения"),n=s.getByText("Выбрать всё"),c=s.getByRole("button",{name:"Готово"});e(r.getBoundingClientRect().bottom).toBeLessThanOrEqual(p.getBoundingClientRect().top+1),e(p.getBoundingClientRect().bottom).toBeLessThanOrEqual(n.getBoundingClientRect().top+1);const d=r.getBoundingClientRect().top,m=c.getBoundingClientRect().top;i.scrollTop=i.scrollHeight,e(i.scrollTop).toBeGreaterThan(0),e(s.getByText("Вариант 32").getBoundingClientRect().bottom).toBeLessThanOrEqual(i.getBoundingClientRect().bottom+1),e(r.getBoundingClientRect().top).toBe(d),e(c.getBoundingClientRect().top).toBe(m),await l.click(s.getByText("Вариант 32")),await l.type(r,"Вариант 3"),e(s.getAllByRole("option")).toHaveLength(4),await l.click(n),e(a).toHaveBeenLastCalledWith({status:C.map(u=>u.value)}),await l.type(r,"32"),e(s.queryByText("Выбрать всё")).toBeNull(),await l.clear(r),await l.click(c),await B(()=>e(t).not.toBeInTheDocument())})}const M=Xe(),P=Xe("128px");var $,J,K;R.parameters={...R.parameters,docs:{...($=R.parameters)==null?void 0:$.docs,source:{originalSource:"headerFilter('small', 'priority')",...(K=(J=R.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var Q,U,Z;E.parameters={...E.parameters,docs:{...(Q=E.parameters)==null?void 0:Q.docs,source:{originalSource:"headerFilter('medium', 'priority')",...(Z=(U=E.parameters)==null?void 0:U.docs)==null?void 0:Z.source}}};var z,ee,te;S.parameters={...S.parameters,docs:{...(z=S.parameters)==null?void 0:z.docs,source:{originalSource:"headerFilter('big', 'priority')",...(te=(ee=S.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var oe,ae,se;F.parameters={...F.parameters,docs:{...(oe=F.parameters)==null?void 0:oe.docs,source:{originalSource:"headerFilter('small', 'status')",...(se=(ae=F.parameters)==null?void 0:ae.docs)==null?void 0:se.source}}};var ie,re,ne;N.parameters={...N.parameters,docs:{...(ie=N.parameters)==null?void 0:ie.docs,source:{originalSource:"headerFilter('medium', 'status')",...(ne=(re=N.parameters)==null?void 0:re.docs)==null?void 0:ne.source}}};var le,ce,ue;L.parameters={...L.parameters,docs:{...(le=L.parameters)==null?void 0:le.docs,source:{originalSource:"headerFilter('big', 'status')",...(ue=(ce=L.parameters)==null?void 0:ce.docs)==null?void 0:ue.source}}};var pe,me,ge;D.parameters={...D.parameters,docs:{...(pe=D.parameters)==null?void 0:pe.docs,source:{originalSource:"headerFilter('medium', 'text')",...(ge=(me=D.parameters)==null?void 0:me.docs)==null?void 0:ge.source}}};var de,Be,ye;H.parameters={...H.parameters,docs:{...(de=H.parameters)==null?void 0:de.docs,source:{originalSource:`slotExample({}, async (dialog, onChange) => {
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
})`,...(ye=(Be=H.parameters)==null?void 0:Be.docs)==null?void 0:ye.source}}};var xe,he,be;q.parameters={...q.parameters,docs:{...(xe=q.parameters)==null?void 0:xe.docs,source:{originalSource:`slotExample({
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
})`,...(be=(he=q.parameters)==null?void 0:he.docs)==null?void 0:be.source}}};var fe,we,Ce;O.parameters={...O.parameters,docs:{...(fe=O.parameters)==null?void 0:fe.docs,source:{originalSource:`slotExample({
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
})`,...(Ce=(we=O.parameters)==null?void 0:we.docs)==null?void 0:Ce.source}}};var Te,ke,ve;A.parameters={...A.parameters,docs:{...(Te=A.parameters)==null?void 0:Te.docs,source:{originalSource:`slotExample({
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
})`,...(ve=(ke=A.parameters)==null?void 0:ke.docs)==null?void 0:ve.source}}};var Re,Ee,Se;V.parameters={...V.parameters,docs:{...(Re=V.parameters)==null?void 0:Re.docs,source:{originalSource:`slotExample({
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
})`,...(Se=(Ee=V.parameters)==null?void 0:Ee.docs)==null?void 0:Se.source}}};var Fe,Ne,Le;W.parameters={...W.parameters,docs:{...(Fe=W.parameters)==null?void 0:Fe.docs,source:{originalSource:`slotExample({
  afterList: footer
}, async dialog => {
  const list = within(dialog);
  expect(list.queryByRole('textbox')).toBeNull();
  expect(list.queryByText('Выбрать всё')).toBeNull();
  await userEvent.click(list.getByRole('button', {
    name: 'Готово'
  }));
  await waitFor(() => expect(dialog).not.toBeInTheDocument());
})`,...(Le=(Ne=W.parameters)==null?void 0:Ne.docs)==null?void 0:Le.source}}};var De,He,qe;M.parameters={...M.parameters,docs:{...(De=M.parameters)==null?void 0:De.docs,source:{originalSource:"scrollableFilter()",...(qe=(He=M.parameters)==null?void 0:He.docs)==null?void 0:qe.source}}};var Oe,Ae,Ve;P.parameters={...P.parameters,docs:{...(Oe=P.parameters)==null?void 0:Oe.docs,source:{originalSource:"scrollableFilter('128px')",...(Ve=(Ae=P.parameters)==null?void 0:Ae.docs)==null?void 0:Ve.source}}};const Yt=["FilterSmall","FilterMedium","FilterBig","LastFilterSmall","LastFilterMedium","LastFilterBig","TextFilter","MissingMultipleValue","SingleWithoutSlots","OnlySearch","OnlySelectAll","EmptyOptions","OnlyAfterList","ScrollWithSlots","ScrollWithMaxHeight"];export{V as EmptyOptions,S as FilterBig,E as FilterMedium,R as FilterSmall,L as LastFilterBig,N as LastFilterMedium,F as LastFilterSmall,H as MissingMultipleValue,W as OnlyAfterList,O as OnlySearch,A as OnlySelectAll,P as ScrollWithMaxHeight,M as ScrollWithSlots,q as SingleWithoutSlots,D as TextFilter,Yt as __namedExportsOrder,Gt as default};
