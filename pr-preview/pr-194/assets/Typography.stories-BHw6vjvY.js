import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Bo as i,If as a,Js as o,Lf as s,Lt as c,Rf as l,Ys as u,_r as d,el as f,hr as ee,il as p,kr as te,nl as m,rl as ne,tl as h,vr as g,xr as _,zo as re}from"./vendor-DIr9kBUf.js";import{a as v,o as y}from"./styled-components-aPHh65Rk.js";import{Kn as b,Lt as ie,Rt as ae,Wn as oe,in as x,qn as S,rn as C}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{i as se,n as ce,r as le,t as ue}from"./sddsFinaiStories-vXRuGCiu.js";var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{v(),ne(),l(),i(),S(),w=y.div`
    width: 100%;
    margin: 1.5rem auto auto 2.5rem;
`,T=y.div`
    margin: -0.5rem 0 2.5rem;
    display: flex;
    justify-content: center;
    width: 100%;
    position: relative;
    box-sizing: border-box;
`,E=y.div`
    position: absolute;
    top: 0;
    left: 0;
`,D=y.div`
    width: fit-content;

    position: relative;

    &:before {
        content: 'Экран';
        position: absolute;
        top: 50%;
        transform: translate(-100%, -50%);
        left: -0.75rem;
        color: var(--text-tertiary);

        ${s};
    }
`,O=y(b)`
    ${p.itemHeight}: 1.75rem;
    ${p.itemPilledPadding}: 0.375rem 0.5rem;
`,k=y.div`
    color: var(--text-secondary);

    ${a};
`,A=y.span`
    color: var(--text-tertiary);
`,j=y.div`
    display: grid;
    grid-template-columns: 16.75rem 35.75rem;
    grid-column-gap: 1.5rem;

    max-width: 55.5rem;
`,M=y(re)`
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
`,N=y.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;
`,P=y.div`
    cursor: copy;
    color: var(--text-paragraph);

    ${a};

    &:hover {
        color: var(--text-paragraph-hover);
    }

    &:active {
        color: var(--text-paragraph-active);
    }
`,F=y.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`,I=y.div`
    color: var(--text-primary);

    font-size: ${({fontSize:e})=>e};
    font-weight: ${({fontWeight:e})=>e};
    line-height: ${({lineHeight:e})=>e};
    letter-spacing: ${({letterSpacing:e})=>e};
    font-style: ${({fontStyle:e})=>e};

    white-space: ${({isDisplay:e})=>e?`nowrap`:`normal`};
`,L=y.div`
    color: var(--text-paragraph);
`,R=y.div`
    color: var(--text-tertiary);
`,z=y.div`
    cursor: copy;
    width: fit-content;

    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    ${s};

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
`,B=y.div`
    display: flex;
    gap: 1rem;
`})))()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ce(),H=t(n(),1),c(),ae(),x(),o(),S(),h(),V(),U=r(),W={title:`Tokens/Typography`,decorators:le([te]),tags:[`!autodocs`,`!test`],parameters:se()},G=({controlledParams:e,setCurrentParam:t})=>{let{selectedSegmentItems:n}=m();return(0,H.useEffect)(()=>{t(n[0])},[n]),(0,U.jsx)(oe,{view:`clear`,size:`xs`,hasBackground:!0,pilled:!0,children:e.map(e=>(0,U.jsx)(O,{value:e,label:_(e),view:`primary`,pilled:!0},`label_${e}`))})},K=({fontWeights:e,setFontWeight:t,breakpoints:n,setBreakPoint:r})=>(0,U.jsxs)(T,{children:[(0,U.jsx)(f,{defaultSelected:[e[0]],singleSelectedRequired:!0,children:(0,U.jsx)(E,{children:(0,U.jsx)(G,{controlledParams:e,setCurrentParam:t})})}),(0,U.jsx)(f,{defaultSelected:[n[0]],singleSelectedRequired:!0,children:(0,U.jsx)(D,{children:(0,U.jsx)(G,{controlledParams:n,setCurrentParam:r})})})]}),q=(e,t)=>Object.entries(t).reduce((e,[t,n])=>(e+=`${g[t]}: ${n};\n`,e),`font-family: ${e};\n`),J=(e,t,n,r,i)=>Object.values(g).reduce((e,a)=>{let o=`--plasma-typo-${t===`header`?``:`${n}-`}${r}-${i&&a===`font-weight`?`bold-`:``}`;return e+=`${a}: var(${o}${a});\n`,e},`font-family: ${e};\n`),Y=({title:e,token:t,size:n,fontFamily:r,fontWeight:i,data:a,copyToClipboard:o})=>{let s=e===`header`?n:e+n.toLocaleUpperCase(),c=i===`bold`,l=()=>{o(J(r,e,t,n,c))},u=()=>{o(q(r,a))};return(0,U.jsxs)(j,{children:[(0,U.jsx)(P,{onClick:l,children:s}),(0,U.jsxs)(F,{children:[(0,U.jsx)(I,{...a,isDisplay:t===`dspl`,children:d[t]}),(0,U.jsx)(z,{onClick:u,children:Object.entries(a).map(([e,t])=>{let n=e===`fontSize`||e===`lineHeight`?Number(t.replace(`rem`,``))*16:t;return(0,U.jsxs)(B,{children:[(0,U.jsx)(L,{children:n}),(0,U.jsx)(R,{children:e})]})})})]})]})},X=({context:e})=>{let t=ue(e.globals.theme,e.globals.tenant),n=(0,H.useMemo)(()=>ee(t[0]),[t]),r=Object.keys(n),[i,a]=(0,H.useState)(r[0]),o=Object.keys(n[i]),[s,c]=(0,H.useState)(o[0]),{showToast:l}=u(),d={view:`default`,size:`m`,hasClose:!0,fade:!1,position:`bottom`,offset:0,timeout:3e3,role:`alert`},f=async e=>{try{await navigator.clipboard.writeText(e),l({...d,text:`Скопировано`})}catch{l({...d,text:`Ошибка при копировании текста`})}};return n[i][s]?(0,U.jsxs)(w,{children:[(0,U.jsx)(K,{fontWeights:r,setFontWeight:a,breakpoints:o,setBreakPoint:c}),(0,U.jsx)(ie,{view:`clear`,size:`s`,stretching:`filled`,defaultActiveEventKey:[0],children:Object.entries(n[i][s]).map(([e,{fontFamily:t,sizes:n}],r)=>{let a=e===`dspl`?`display`:e;return(0,U.jsx)(M,{eventKey:r,type:`arrow`,title:(0,U.jsxs)(k,{children:[_(a),` `,(0,U.jsx)(A,{children:t})]}),children:(0,U.jsx)(N,{children:Object.entries(n).map(([n,r])=>(0,U.jsx)(Y,{title:a,fontWeight:i,fontFamily:t,token:e,size:n,data:r,copyToClipboard:f},n+a))})},a+t)})})]}):null},Z={render:(e,t)=>(0,U.jsx)(C,{children:(0,U.jsx)(X,{context:t})})},Q=[`Default`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: (_, context) => <ToastProvider>
            <StoryDemoTypography context={context} />
        </ToastProvider>
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Default,Q as __namedExportsOrder,W as default};