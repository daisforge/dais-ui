import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{C as i,w as a}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Jr as o,Yr as s,ui as c}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{c as l,f as u,m as d}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";var f=t({RadiusScale:()=>O,SpaceNegative:()=>E,SpaceScale:()=>w,__namedExportsOrder:()=>k,default:()=>h}),p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{c(),l(),a(),p=n(),m=r(),h={title:`Гайды/Space и Radius`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},g=[{name:`space-0-5x`,px:2,code:d.x1,codeName:`s.x1`},{name:`space-1x`,px:4,code:d.x2,codeName:`s.x2`},{name:`space-1-5x`,px:6,code:d.x3,codeName:`s.x3`},{name:`space-2x`,px:8,code:d.x4,codeName:`s.x4`},{name:`space-2-5x`,px:10},{name:`space-3x`,px:12,code:d.x6,codeName:`s.x6`},{name:`space-3-5x`,px:14},{name:`space-4x`,px:16,code:d.x8,codeName:`s.x8`},{name:`space-5x`,px:20,code:d.x10,codeName:`s.x10`},{name:`space-6x`,px:24,code:d.x12,codeName:`s.x12`},{name:`space-7x`,px:28},{name:`space-8x`,px:32,code:d.x16,codeName:`s.x16`},{name:`space-10x`,px:40,code:d.x20,codeName:`s.x20`},{name:`space-12x`,px:48,code:d.x24,codeName:`s.x24`},{name:`space-14x`,px:56},{name:`space-16x`,px:64,code:d.x32,codeName:`s.x32`},{name:`space-18x`,px:72},{name:`space-24x`,px:96}],_=[{name:`space-negative-0-5x`,px:-2},{name:`space-negative-1x`,px:-4},{name:`space-negative-2x`,px:-8},{name:`space-negative-4x`,px:-16},{name:`space-negative-5x`,px:-20},{name:`space-negative-6x`,px:-24},{name:`space-negative-7x`,px:-28},{name:`space-negative-8x`,px:-32},{name:`space-negative-10x`,px:-40}],v=[{name:`radius-0-5x`,px:2},{name:`radius-1x`,px:4,code:u.xxs,codeName:`br.xxs`},{name:`radius-1-5x`,px:6},{name:`radius-2x`,px:8,code:u.xs,codeName:`br.xs`},{name:`radius-2-5x`,px:10},{name:`radius-3x`,px:12,code:u.s,codeName:`br.s`},{name:`radius-3-5x`,px:14},{name:`radius-4x`,px:16,code:u.m,codeName:`br.m`},{name:`radius-5x`,px:20,code:u.l,codeName:`br.l`},{name:`radius-6x`,px:24,code:u.xl,codeName:`br.xl`}],y={fontFamily:`ui-monospace, SFMono-Regular, Menlo, monospace`,fontSize:13},b=e=>{let t=(0,p.useRef)(null),[n,r]=(0,p.useState)(null);return(0,p.useLayoutEffect)(()=>{if(!t.current)return;let n=getComputedStyle(t.current);r(parseFloat(e===`width`?n.width:n.borderTopLeftRadius))},[e]),{ref:t,value:n}},x=({token:e,value:t})=>(0,m.jsx)(s,{style:{color:i.textSecondary},children:e.code?`в коде ${e.codeName}${t===null?``:`, ${Math.round(t)} px`}`:`только в макете`}),S=({token:e,children:t,note:n})=>(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`180px 64px 1fr`,alignItems:`center`,gap:16,padding:`8px 0`,borderBottom:`1px solid ${i.outlineSolidSecondary}`},children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{style:y,children:e.name}),n]}),(0,m.jsxs)(o,{children:[e.px,` px`]}),(0,m.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,minHeight:24},children:t})]}),C=({token:e})=>{let{ref:t,value:n}=b(`width`),r=e.code??`${e.px}px`;return(0,m.jsx)(S,{token:e,note:(0,m.jsx)(x,{token:e,value:n}),children:(0,m.jsx)(`div`,{ref:t,style:{width:r,height:r,backgroundColor:e.code?i.surfaceAccent:`transparent`,border:e.code?`none`:`1px dashed ${i.surfaceAccent}`,boxSizing:`border-box`}})})},w={name:`Шкала отступов space`,render:()=>(0,m.jsx)(`div`,{style:{maxWidth:560},children:g.map(e=>(0,m.jsx)(C,{token:e},e.name))})},T=({i:e})=>(0,m.jsx)(`div`,{style:{width:40,height:40,borderRadius:10,backgroundColor:e===1?i.surfaceAccent:i.surfaceAccentMinor,border:`2px solid #fff`,boxSizing:`border-box`,position:`relative`,zIndex:3-e}}),E={name:`Отрицательные отступы space-negative`,render:()=>(0,m.jsx)(`div`,{style:{maxWidth:560},children:_.map(e=>(0,m.jsx)(S,{token:e,note:(0,m.jsx)(s,{style:{color:i.textSecondary},children:`только в макете`}),children:(0,m.jsx)(`div`,{style:{display:`flex`},children:[0,1,2].map(t=>(0,m.jsx)(`div`,{style:{marginLeft:t===0?0:e.px},children:(0,m.jsx)(T,{i:t})},t))})},e.name))})},D=({token:e})=>{let{ref:t,value:n}=b(`radius`);return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:6,justifyItems:`start`},children:[(0,m.jsx)(`div`,{ref:t,style:{width:72,height:72,borderRadius:e.code??e.px,backgroundColor:e.code?i.surfaceAccentMinor:`transparent`,border:`1px ${e.code?`solid`:`dashed`} ${i.surfaceAccent}`,boxSizing:`border-box`}}),(0,m.jsx)(`div`,{style:y,children:e.name}),(0,m.jsxs)(o,{children:[e.px,` px`]}),(0,m.jsx)(x,{token:e,value:n})]})},O={name:`Шкала скруглений radius`,render:()=>(0,m.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(132px, 1fr))`,gap:24},children:v.map(e=>(0,m.jsx)(D,{token:e},e.name))})},k=[`SpaceScale`,`SpaceNegative`,`RadiusScale`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Шкала отступов space',
  render: () => <div style={{
    maxWidth: 560
  }}>
      {SPACE.map(t => <SpaceRow key={t.name} token={t} />)}
    </div>
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Отрицательные отступы space-negative',
  render: () => <div style={{
    maxWidth: 560
  }}>
      {NEGATIVE.map(t => <Row key={t.name} token={t} note={<BodyXS style={{
      color: textSecondary
    }}>только в макете</BodyXS>}>
          <div style={{
        display: 'flex'
      }}>
            {[0, 1, 2].map(i => <div key={i} style={{
          marginLeft: i === 0 ? 0 : t.px
        }}>
                <Tile i={i} />
              </div>)}
          </div>
        </Row>)}
    </div>
}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Шкала скруглений radius',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(132px, 1fr))',
    gap: 24
  }}>
      {RADIUS.map(t => <RadiusTile key={t.name} token={t} />)}
    </div>
}`,...O.parameters?.docs?.source}}}})))()}export{A as a,w as i,E as n,f as r,O as t};