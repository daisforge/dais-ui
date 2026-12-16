import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{$c as i,Fo as a,Fr as o,Gs as s,Io as c,Ir as l,Mf as u,Nf as d,Nr as f,Pf as p,Qc as ee,Ws as m,Xc as h,Zc as te,el as g,qr as ne,tn as re,zr as _}from"./vendor-KPwn-dju.js";import{a as v,o as y}from"./styled-components-CKJ-2ut8.js";import{Kn as ie,Lt as ae,Rt as b,Wn as x,in as S,qn as C,rn as oe}from"./@salutejs/sdds-finai-Du_8OsJ5.js";import{i as se,n as ce,r as le,t as ue}from"./sddsFinaiStories-BaK4A9dD.js";var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{v(),i(),p(),c(),C(),w=y.div`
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

        ${d};
    }
`,O=y(ie)`
    ${g.itemHeight}: 1.75rem;
    ${g.itemPilledPadding}: 0.375rem 0.5rem;
`,k=y.div`
    color: var(--text-secondary);

    ${u};
`,A=y.span`
    color: var(--text-tertiary);
`,j=y.div`
    display: grid;
    grid-template-columns: 16.75rem 35.75rem;
    grid-column-gap: 1.5rem;

    max-width: 55.5rem;
`,M=y(a)`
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

    ${u};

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

    ${d};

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
`})))()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ce(),H=t(n(),1),re(),b(),S(),m(),C(),te(),V(),U=r(),W={title:`Tokens/Typography`,decorators:le([ne]),tags:[`!autodocs`,`!test`],parameters:se()},G=({controlledParams:e,setCurrentParam:t})=>{let{selectedSegmentItems:n}=ee();return(0,H.useEffect)(()=>{t(n[0])},[n]),(0,U.jsx)(x,{view:`clear`,size:`xs`,hasBackground:!0,pilled:!0,children:e.map(e=>(0,U.jsx)(O,{value:e,label:_(e),view:`primary`,pilled:!0},`label_${e}`))})},K=({fontWeights:e,setFontWeight:t,breakpoints:n,setBreakPoint:r})=>(0,U.jsxs)(T,{children:[(0,U.jsx)(h,{defaultSelected:[e[0]],singleSelectedRequired:!0,children:(0,U.jsx)(E,{children:(0,U.jsx)(G,{controlledParams:e,setCurrentParam:t})})}),(0,U.jsx)(h,{defaultSelected:[n[0]],singleSelectedRequired:!0,children:(0,U.jsx)(D,{children:(0,U.jsx)(G,{controlledParams:n,setCurrentParam:r})})})]}),q=(e,t)=>Object.entries(t).reduce((e,[t,n])=>(e+=`${l[t]}: ${n};\n`,e),`font-family: ${e};\n`),J=(e,t,n,r,i)=>Object.values(l).reduce((e,a)=>{let o=`--plasma-typo-${t===`header`?``:`${n}-`}${r}-${i&&a===`font-weight`?`bold-`:``}`;return e+=`${a}: var(${o}${a});\n`,e},`font-family: ${e};\n`),Y=({title:e,token:t,size:n,fontFamily:r,fontWeight:i,data:a,copyToClipboard:s})=>{let c=e===`header`?n:e+n.toLocaleUpperCase(),l=i===`bold`,u=()=>{s(J(r,e,t,n,l))},d=()=>{s(q(r,a))};return(0,U.jsxs)(j,{children:[(0,U.jsx)(P,{onClick:u,children:c}),(0,U.jsxs)(F,{children:[(0,U.jsx)(I,{...a,isDisplay:t===`dspl`,children:o[t]}),(0,U.jsx)(z,{onClick:d,children:Object.entries(a).map(([e,t])=>{let n=e===`fontSize`||e===`lineHeight`?Number(t.replace(`rem`,``))*16:t;return(0,U.jsxs)(B,{children:[(0,U.jsx)(L,{children:n}),(0,U.jsx)(R,{children:e})]})})})]})]})},X=({context:e})=>{let t=ue(e.globals.theme,e.globals.tenant),n=(0,H.useMemo)(()=>f(t[0]),[t]),r=Object.keys(n),[i,a]=(0,H.useState)(r[0]),o=Object.keys(n[i]),[c,l]=(0,H.useState)(o[0]),{showToast:u}=s(),d={view:`default`,size:`m`,hasClose:!0,fade:!1,position:`bottom`,offset:0,timeout:3e3,role:`alert`},p=async e=>{try{await navigator.clipboard.writeText(e),u({...d,text:`Скопировано`})}catch{u({...d,text:`Ошибка при копировании текста`})}};return n[i][c]?(0,U.jsxs)(w,{children:[(0,U.jsx)(K,{fontWeights:r,setFontWeight:a,breakpoints:o,setBreakPoint:l}),(0,U.jsx)(ae,{view:`clear`,size:`s`,stretching:`filled`,defaultActiveEventKey:[0],children:Object.entries(n[i][c]).map(([e,{fontFamily:t,sizes:n}],r)=>{let a=e===`dspl`?`display`:e;return(0,U.jsx)(M,{eventKey:r,type:`arrow`,title:(0,U.jsxs)(k,{children:[_(a),` `,(0,U.jsx)(A,{children:t})]}),children:(0,U.jsx)(N,{children:Object.entries(n).map(([n,r])=>(0,U.jsx)(Y,{title:a,fontWeight:i,fontFamily:t,token:e,size:n,data:r,copyToClipboard:p},n+a))})},a+t)})})]}):null},Z={render:(e,t)=>(0,U.jsx)(oe,{children:(0,U.jsx)(X,{context:t})})},Q=[`Default`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: (_, context) => <ToastProvider>
            <StoryDemoTypography context={context} />
        </ToastProvider>
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Default,Q as __namedExportsOrder,W as default};