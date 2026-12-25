import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Bo as i,Cr as a,If as o,Js as s,Lf as c,Rf as l,Ys as u,_r as d,br as f,el as p,il as m,jr as h,nl as g,rl as _,tl as ee,yr as te,zo as ne,zt as re}from"./vendor-BNYgE0kf.js";import{a as ie,o as v}from"./styled-components-DgylYlVj.js";import{Kn as y,Lt as ae,Rt as b,Wn as x,in as S,qn as C,rn as oe}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{i as se,n as ce,r as le,t as ue}from"./sddsFinaiStories-DCaQty6l.js";var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{ie(),_(),l(),i(),C(),w=v.div`
    width: 100%;
    margin: 1.5rem auto auto 2.5rem;
`,T=v.div`
    margin: -0.5rem 0 2.5rem;
    display: flex;
    justify-content: center;
    width: 100%;
    position: relative;
    box-sizing: border-box;
`,E=v.div`
    position: absolute;
    top: 0;
    left: 0;
`,D=v.div`
    width: fit-content;

    position: relative;

    &:before {
        content: 'Экран';
        position: absolute;
        top: 50%;
        transform: translate(-100%, -50%);
        left: -0.75rem;
        color: var(--text-tertiary);

        ${c};
    }
`,O=v(y)`
    ${m.itemHeight}: 1.75rem;
    ${m.itemPilledPadding}: 0.375rem 0.5rem;
`,k=v.div`
    color: var(--text-secondary);

    ${o};
`,A=v.span`
    color: var(--text-tertiary);
`,j=v.div`
    display: grid;
    grid-template-columns: 16.75rem 35.75rem;
    grid-column-gap: 1.5rem;

    max-width: 55.5rem;
`,M=v(ne)`
    --plasma-accordion-item-padding: 0;
    --plasma-accordion-item-padding-vertical: 0;

    border-bottom: unset;

    .accordion-item-body {
        margin-bottom: 2rem;
        padding-top: 0.125rem;
        transition: margin-bottom 0.2s, padding-top 0.2s;
    }

    [aria-expanded] {
        margin-bottom: 1rem;
    }

    [aria-expanded='false'] {
        margin-bottom: 1.125rem;

        ${j} {
            opacity: 0;
        }
    }

    [aria-expanded='false'] + div > .accordion-item-body {
        margin: 0;
        padding: 0;
    }
`,N=v.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;
`,P=v.div`
    cursor: copy;
    color: var(--text-paragraph);

    ${o};

    &:hover {
        color: var(--text-paragraph-hover);
    }

    &:active {
        color: var(--text-paragraph-active);
    }
`,F=v.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`,I=v.div`
    color: var(--text-primary);

    font-size: ${({fontSize:e})=>e};
    font-weight: ${({fontWeight:e})=>e};
    line-height: ${({lineHeight:e})=>e};
    letter-spacing: ${({letterSpacing:e})=>e};
    font-style: ${({fontStyle:e})=>e};

    white-space: ${({isDisplay:e})=>e?`nowrap`:`normal`};
`,L=v.div`
    color: var(--text-paragraph);
`,R=v.div`
    color: var(--text-tertiary);
`,z=v.div`
    cursor: copy;
    width: fit-content;

    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    ${c};

    &:hover {
        ${L} {
            color: var(--text-paragraph-hover);
        }
    }

    &:active {
        ${L} {
            color: var(--text-paragraph-active);
        }

        ${R} {
            color: var(--text-tertiary-active);
        }
    }
`,B=v.div`
    display: flex;
    gap: 1rem;
`})))()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ce(),H=t(n(),1),re(),b(),S(),s(),C(),ee(),V(),U=r(),W={title:`Tokens/Typography`,decorators:le([h]),tags:[`!autodocs`,`!test`],parameters:se()},G=({controlledParams:e,setCurrentParam:t})=>{let{selectedSegmentItems:n}=g();return(0,H.useEffect)(()=>{t(n[0])},[n]),(0,U.jsx)(x,{view:`clear`,size:`xs`,hasBackground:!0,pilled:!0,children:e.map(e=>(0,U.jsx)(O,{value:e,label:a(e),view:`primary`,pilled:!0},`label_${e}`))})},K=({fontWeights:e,setFontWeight:t,breakpoints:n,setBreakPoint:r})=>(0,U.jsxs)(T,{children:[(0,U.jsx)(p,{defaultSelected:[e[0]],singleSelectedRequired:!0,children:(0,U.jsx)(E,{children:(0,U.jsx)(G,{controlledParams:e,setCurrentParam:t})})}),(0,U.jsx)(p,{defaultSelected:[n[0]],singleSelectedRequired:!0,children:(0,U.jsx)(D,{children:(0,U.jsx)(G,{controlledParams:n,setCurrentParam:r})})})]}),q=(e,t)=>Object.entries(t).reduce((e,[t,n])=>(e+=`${f[t]}: ${n};\n`,e),`font-family: ${e};\n`),J=(e,t,n,r,i)=>Object.values(f).reduce((e,a)=>{let o=`--plasma-typo-${t===`header`?``:`${n}-`}${r}-${i&&a===`font-weight`?`bold-`:``}`;return e+=`${a}: var(${o}${a});\n`,e},`font-family: ${e};\n`),Y=({title:e,token:t,size:n,fontFamily:r,fontWeight:i,data:a,copyToClipboard:o})=>{let s=e===`header`?n:e+n.toLocaleUpperCase(),c=i===`bold`,l=()=>{o(J(r,e,t,n,c))},u=()=>{o(q(r,a))};return(0,U.jsxs)(j,{children:[(0,U.jsx)(P,{onClick:l,children:s}),(0,U.jsxs)(F,{children:[(0,U.jsx)(I,{...a,isDisplay:t===`dspl`,children:te[t]}),(0,U.jsx)(z,{onClick:u,children:Object.entries(a).map(([e,t])=>{let n=e===`fontSize`||e===`lineHeight`?Number(t.replace(`rem`,``))*16:t;return(0,U.jsxs)(B,{children:[(0,U.jsx)(L,{children:n}),(0,U.jsx)(R,{children:e})]})})})]})]})},X=({context:e})=>{let t=ue(e.globals.theme,e.globals.tenant),n=(0,H.useMemo)(()=>d(t[0]),[t]),r=Object.keys(n),[i,o]=(0,H.useState)(r[0]),s=Object.keys(n[i]),[c,l]=(0,H.useState)(s[0]),{showToast:f}=u(),p={view:`default`,size:`m`,hasClose:!0,fade:!1,position:`bottom`,offset:0,timeout:3e3,role:`alert`},m=async e=>{try{await navigator.clipboard.writeText(e),f({...p,text:`Скопировано`})}catch{f({...p,text:`Ошибка при копировании текста`})}};return n[i][c]?(0,U.jsxs)(w,{children:[(0,U.jsx)(K,{fontWeights:r,setFontWeight:o,breakpoints:s,setBreakPoint:l}),(0,U.jsx)(ae,{view:`clear`,size:`s`,stretching:`filled`,defaultActiveEventKey:[0],children:Object.entries(n[i][c]).map(([e,{fontFamily:t,sizes:n}],r)=>{let o=e===`dspl`?`display`:e;return(0,U.jsx)(M,{eventKey:r,type:`arrow`,title:(0,U.jsxs)(k,{children:[a(o),` `,(0,U.jsx)(A,{children:t})]}),children:(0,U.jsx)(N,{children:Object.entries(n).map(([n,r])=>(0,U.jsx)(Y,{title:o,fontWeight:i,fontFamily:t,token:e,size:n,data:r,copyToClipboard:m},n+o))})},o+t)})})]}):null},Z={render:(e,t)=>(0,U.jsx)(oe,{children:(0,U.jsx)(X,{context:t})})},Q=[`Default`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: (_, context) => <ToastProvider>
            <StoryDemoTypography context={context} />
        </ToastProvider>
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Default,Q as __namedExportsOrder,W as default};