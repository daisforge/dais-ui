import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{_ as n,a as r,c as i,d as a,f as o,g as s,h as c,i as l,l as u,n as d,o as f,r as p,s as m,u as h}from"./iframe-BvVdfus1.js";import{n as g,t as _}from"./TableContract-DsbwJdKP.js";var v=t({AllFeats:()=>D,Editing:()=>E,Pagination:()=>S,Searching:()=>C,Simple:()=>x,Sorting:()=>w,SubRows:()=>T,__namedExportsOrder:()=>O,default:()=>y}),y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{d(),s(),a(),u(),m(),r(),p(),g(),y={title:`Локальные компоненты/TableContract`,tags:[`!autodocs`],parameters:{screenshot:{skip:!0,skipReason:`Пробел покрытия: перед снимком не проверяется готовность данных таблицы из MSW`}},component:_},b=e=>async({params:t,pathParams:n,...r})=>fetch(`${e}${n?`/${n}`:``}${t?`?${t}`:``}`,r),x={args:{fetcher:b(i.ENDPOINT)}},S={args:{fetcher:b(o.ENDPOINT)}},C={args:{fetcher:b(h.ENDPOINT)}},w={args:{fetcher:b(f.ENDPOINT)}},T={args:{fetcher:b(l.ENDPOINT)}},E={args:{fetcher:b(c.ENDPOINT)}},D={args:{fetcher:b(n.ENDPOINT)}},O=[`Simple`,`Pagination`,`Searching`,`Sorting`,`SubRows`,`Editing`,`AllFeats`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    fetcher: createFetcher(simpleRoute.ENDPOINT)
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    fetcher: createFetcher(paginationRoute.ENDPOINT)
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    fetcher: createFetcher(searchingRoute.ENDPOINT)
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    fetcher: createFetcher(sortingRoute.ENDPOINT)
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    fetcher: createFetcher(subRowsRoute.ENDPOINT)
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    fetcher: createFetcher(editingExampleGetRoute.ENDPOINT)
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    fetcher: createFetcher(allFeatsExampleGetRoute.ENDPOINT)
  }
}`,...D.parameters?.docs?.source}}}})))()}export{T as a,w as i,C as n,v as o,x as r,k as s,S as t};