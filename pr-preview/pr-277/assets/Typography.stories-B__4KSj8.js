import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{$c as i,Fr as a,Ga as o,Gl as s,Ir as c,Kl as l,Lu as u,Nr as d,Ru as f,Wa as p,as as ee,el as m,is as h,qr as te,rs as g,tn as ne,zr as _,zu as v}from"./vendor-CD-QE7N3.js";import{a as y,o as b}from"./styled-components-BfWV8QfK.js";import{Bn as re,Ha as ie,Ua as ae,dr as x,mr as S,pr as C,zn as oe}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{i as se,n as ce,r as le,t as ue}from"./sddsFinaiStories-DRbvzK4-.js";var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{y(),p(),ee(),m(),S(),w=b.div`
    width: 100%;
    margin: 1.5rem auto auto 2.5rem;
`,T=b.div`
    margin: -0.5rem 0 2.5rem;
    display: flex;
    justify-content: center;
    width: 100%;
    position: relative;
    box-sizing: border-box;
`,E=b.div`
    position: absolute;
    top: 0;
    left: 0;
`,D=b.div`
    width: fit-content;

    position: relative;

    &:before {
        content: 'Экран';
        position: absolute;
        top: 50%;
        transform: translate(-100%, -50%);
        left: -0.75rem;
        color: var(--text-tertiary);

        ${h};
    }
`,O=b(C)`
    ${o.itemHeight}: 1.75rem;
    ${o.itemPilledPadding}: 0.375rem 0.5rem;
`,k=b.div`
    color: var(--text-secondary);

    ${g};
`,A=b.span`
    color: var(--text-tertiary);
`,j=b.div`
    display: grid;
    grid-template-columns: 16.75rem 35.75rem;
    grid-column-gap: 1.5rem;

    max-width: 55.5rem;
`,M=b(i)`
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
`,N=b.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;
`,P=b.div`
    cursor: copy;
    color: var(--text-paragraph);

    ${g};

    &:hover {
        color: var(--text-paragraph-hover);
    }

    &:active {
        color: var(--text-paragraph-active);
    }
`,F=b.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`,I=b.div`
    color: var(--text-primary);

    font-size: ${({fontSize:e})=>e};
    font-weight: ${({fontWeight:e})=>e};
    line-height: ${({lineHeight:e})=>e};
    letter-spacing: ${({letterSpacing:e})=>e};
    font-style: ${({fontStyle:e})=>e};

    white-space: ${({isDisplay:e})=>e?`nowrap`:`normal`};
`,L=b.div`
    color: var(--text-paragraph);
`,R=b.div`
    color: var(--text-tertiary);
`,z=b.div`
    cursor: copy;
    width: fit-content;

    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    ${h};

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
`,B=b.div`
    display: flex;
    gap: 1rem;
`})))()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ce(),H=t(n(),1),ne(),ae(),re(),s(),S(),f(),V(),U=r(),W={title:`Tokens/Typography`,decorators:le([te]),tags:[`!autodocs`,`!test`],parameters:se()},G=({controlledParams:e,setCurrentParam:t})=>{let{selectedSegmentItems:n}=v();return(0,H.useEffect)(()=>{t(n[0])},[n]),(0,U.jsx)(x,{view:`clear`,size:`xs`,hasBackground:!0,pilled:!0,children:e.map(e=>(0,U.jsx)(O,{value:e,label:_(e),view:`primary`,pilled:!0},`label_${e}`))})},K=({fontWeights:e,setFontWeight:t,breakpoints:n,setBreakPoint:r})=>(0,U.jsxs)(T,{children:[(0,U.jsx)(u,{defaultSelected:[e[0]],singleSelectedRequired:!0,children:(0,U.jsx)(E,{children:(0,U.jsx)(G,{controlledParams:e,setCurrentParam:t})})}),(0,U.jsx)(u,{defaultSelected:[n[0]],singleSelectedRequired:!0,children:(0,U.jsx)(D,{children:(0,U.jsx)(G,{controlledParams:n,setCurrentParam:r})})})]}),q=(e,t)=>Object.entries(t).reduce((e,[t,n])=>(e+=`${c[t]}: ${n};\n`,e),`font-family: ${e};\n`),J=(e,t,n,r,i)=>Object.values(c).reduce((e,a)=>{let o=`--plasma-typo-${t===`header`?``:`${n}-`}${r}-${i&&a===`font-weight`?`bold-`:``}`;return e+=`${a}: var(${o}${a});\n`,e},`font-family: ${e};\n`),Y=({title:e,token:t,size:n,fontFamily:r,fontWeight:i,data:o,copyToClipboard:s})=>{let c=e===`header`?n:e+n.toLocaleUpperCase(),l=i===`bold`,u=()=>{s(J(r,e,t,n,l))},d=()=>{s(q(r,o))};return(0,U.jsxs)(j,{children:[(0,U.jsx)(P,{onClick:u,children:c}),(0,U.jsxs)(F,{children:[(0,U.jsx)(I,{...o,isDisplay:t===`dspl`,children:a[t]}),(0,U.jsx)(z,{onClick:d,children:Object.entries(o).map(([e,t])=>{let n=e===`fontSize`||e===`lineHeight`?Number(t.replace(`rem`,``))*16:t;return(0,U.jsxs)(B,{children:[(0,U.jsx)(L,{children:n}),(0,U.jsx)(R,{children:e})]})})})]})]})},X=({context:e})=>{let t=ue(e.globals.theme,e.globals.tenant),n=(0,H.useMemo)(()=>d(t[0]),[t]),r=Object.keys(n),[i,a]=(0,H.useState)(r[0]),o=Object.keys(n[i]),[s,c]=(0,H.useState)(o[0]),{showToast:u}=l(),f={view:`default`,size:`m`,hasClose:!0,fade:!1,position:`bottom`,offset:0,timeout:3e3,role:`alert`},p=async e=>{try{await navigator.clipboard.writeText(e),u({...f,text:`Скопировано`})}catch{u({...f,text:`Ошибка при копировании текста`})}};return n[i][s]?(0,U.jsxs)(w,{children:[(0,U.jsx)(K,{fontWeights:r,setFontWeight:a,breakpoints:o,setBreakPoint:c}),(0,U.jsx)(ie,{view:`clear`,size:`s`,stretching:`filled`,defaultActiveEventKey:[0],children:Object.entries(n[i][s]).map(([e,{fontFamily:t,sizes:n}],r)=>{let a=e===`dspl`?`display`:e;return(0,U.jsx)(M,{eventKey:r,type:`arrow`,title:(0,U.jsxs)(k,{children:[_(a),` `,(0,U.jsx)(A,{children:t})]}),children:(0,U.jsx)(N,{children:Object.entries(n).map(([n,r])=>(0,U.jsx)(Y,{title:a,fontWeight:i,fontFamily:t,token:e,size:n,data:r,copyToClipboard:p},n+a))})},a+t)})})]}):null},Z={render:(e,t)=>(0,U.jsx)(oe,{children:(0,U.jsx)(X,{context:t})})},Q=[`Default`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: (_, context) => <ToastProvider>
            <StoryDemoTypography context={context} />
        </ToastProvider>
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Default,Q as __namedExportsOrder,W as default};