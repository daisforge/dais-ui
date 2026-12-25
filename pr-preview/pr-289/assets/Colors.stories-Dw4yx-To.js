import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Bo as i,Js as a,Lr as o,Sf as s,Ys as c,el as l,il as u,nl as d,qr as f,rl as p,tl as m,tn as h,xf as g,zo as _,zr as v}from"./vendor-CfTM2FbN.js";import{a as y,o as b}from"./styled-components-TVhE75fc.js";import{Kn as x,Lt as S,Rt as C,Wn as w,in as T,qn as E,rn as D}from"./@salutejs/sdds-finai-BvSVY-1C.js";import{i as O,n as k,r as A,t as j}from"./sddsFinaiStories-jvPl91QM.js";var M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{y(),p(),i(),E(),M=b.div`
    padding-top: 1.5rem;
    width: 100%;
`,N=b.div`
    margin: -0.5rem auto 2.5rem auto;
    width: fit-content;

    position: relative;

    &:before {
        content: 'Подтема';
        position: absolute;
        top: 50%;
        transform: translate(-100%, -50%);
        left: -0.75rem;
        color: var(--text-tertiary);

        font-family: var(--plasma-typo-body-xs-font-family);
        font-size: var(--plasma-typo-body-xs-font-size);
        font-style: var(--plasma-typo-body-xs-font-style);
        font-weight: var(--plasma-typo-body-xs-font-weight);
        bold-font-weight: var(--plasma-typo-body-xs-bold-font-weight);
        letter-spacing: var(--plasma-typo-body-xs-letter-spacing);
        line-height: var(--plasma-typo-body-xs-line-height);
    }
`,P=b(x)`
    ${u.itemHeight}: 1.75rem;
    ${u.itemPilledPadding}: 0.375rem 0.5rem;
`,F=b.div`
    display: grid;
    grid-template-columns: 16.75rem 9.938rem 2.375rem 3.813rem 9.313rem;
    grid-column-gap: 1.5rem;

    font-family: var(--plasma-typo-body-m-font-family);
    font-size: var(--plasma-typo-body-m-font-size);
    font-style: var(--plasma-typo-body-m-font-style);
    font-weight: var(--plasma-typo-body-m-font-weight);
    letter-spacing: var(--plasma-typo-body-m-letter-spacing);
    line-height: var(--plasma-typo-body-m-line-height);
`,I=b.div`
    color: var(--text-secondary);
`,L=b.div`
    color: var(--text-tertiary);
    transition: opacity 0.2s;

    &.color {
        display: flex;
        align-items: center;
        gap: 2.5rem;
    }

    &.hex {
        padding-left: 3.75rem;
    }
`,R=b(_)`
    --plasma-accordion-item-padding: 0;
    --plasma-accordion-item-padding-vertical: 0;

    border-bottom: unset;
    width: 50.375rem;

    div > div > div > svg {
        color: var(--text-secondary);
    }

    .accordion-item-body {
        margin-bottom: 2.375rem;
        padding-top: 0.125rem;
        transition: margin-bottom 0.2s, padding-top 0.2s;
    }

    [aria-expanded] {
        margin-bottom: 1rem;
    }

    [aria-expanded='false'] {
        margin-bottom: 1.125rem;

        ${F} ${L} {
            opacity: 0;
        }
    }

    [aria-expanded='false'] + div > .accordion-item-body {
        margin: 0;
        padding: 0;
    }
`,z=b.div`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-top: -0.125rem;
`,B=b.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`,V=b.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
`,H=b.span`
    color: var(--text-secondary);
    padding-left: 0.125rem;
`,U=b.div`
    color: var(--text-paragraph);

    cursor: default;

    &.copy {
        cursor: copy;
    }

    &.color {
        display: flex;
        align-items: center;
        gap: 2.5rem;
    }

    &.no-interaction {
        text-align: right;
    }

    &.hex {
        padding-left: 3.75rem;
    }

    &:not(.no-interaction):hover {
        color: var(--text-paragraph-hover);

        ${H} {
            color: var(--text-paragraph-hover);
        }
    }

    &:not(.no-interaction):active {
        color: var(--text-paragraph-active);

        ${H} {
            color: var(--text-secondary-active);
        }
    }

    &.state {
        padding-left: 1.5rem;
        color: var(--text-secondary);

        &:hover {
            color: var(--text-secondary);
        }

        &:active {
            color: var(--text-secondary-active);
        }
    }
`,W=b.div`
    width: 1.25rem;
    height: 1.25rem;
    border-radius: 50%;

    background: ${e=>e.background||`transparent`};
    box-shadow: ${e=>e.disableShadow?`none`:`inset 0px 0px 0px 1px rgba(8, 8, 8, 0.12)`};
`})))()}var K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{k(),K=t(n(),1),h(),s(),C(),T(),a(),E(),m(),G(),q=r(),J={title:`Tokens/Colors`,decorators:A([f]),tags:[`!autodocs`,`!test`],parameters:O()},Y=({token:e,tokenData:t,copyToClipboard:n,className:r,initialTokenName:i})=>{let{value:a,opacity:o,tone:s,colorName:c}=t;return(0,q.jsxs)(F,{children:[(0,q.jsx)(U,{className:g(`copy`,r),onClick:()=>n(i||e),children:e}),(0,q.jsxs)(U,{className:g(`color`,c&&`copy`),onClick:()=>!!c&&n(a,o?.alpha),children:[(0,q.jsx)(W,{background:a+(o?.alpha||``)}),(0,q.jsx)(`div`,{children:a.includes(`gradient`)?`Градиент`:c||``})]}),(0,q.jsx)(U,{className:`no-interaction`,children:s!==`none`&&s}),(0,q.jsx)(U,{className:`no-interaction`,children:o?.parsedAlpha}),(0,q.jsx)(U,{className:`color copy hex`,onClick:()=>n(a,o?.alpha),children:(0,q.jsxs)(`div`,{children:[a.includes(`gradient`)?``:a,o&&(0,q.jsx)(H,{children:o.alpha})]})})]})},X=({context:e})=>{let t=j(e.globals.theme,e.globals.tenant),n=(0,K.useMemo)(()=>o(t[0]),[t]),{showToast:r}=c(),{selectedSegmentItems:i}=d(),a={view:`default`,size:`m`,hasClose:!0,fade:!1,position:`bottom`,offset:0,timeout:3e3,role:`alert`},s=async(e,t)=>{try{await navigator.clipboard.writeText(e+(t||``)),r({...a,text:`Скопировано`})}catch{r({...a,text:`Ошибка при копировании текста`})}};if(!n||!n[i[0]])return null;let l=n[i[0]];return(0,q.jsxs)(M,{children:[(0,q.jsx)(N,{children:(0,q.jsx)(w,{view:`clear`,size:`xs`,hasBackground:!0,pilled:!0,children:Object.entries(n).map(([e])=>(0,q.jsx)(P,{value:e,view:`primary`,pilled:!0,children:e},`label_${e}`))})}),(0,q.jsx)(S,{view:`clear`,size:`s`,stretching:`filled`,defaultActiveEventKey:[0],children:Object.entries(l).map(([e,t],n)=>(0,q.jsx)(R,{eventKey:n,type:`arrow`,title:(0,q.jsxs)(F,{children:[(0,q.jsxs)(I,{children:[e,`/`]}),(0,q.jsxs)(L,{className:`color`,children:[(0,q.jsx)(W,{disableShadow:!0}),`Color`]}),(0,q.jsx)(L,{children:`Tone`}),(0,q.jsx)(L,{children:`Opacity`}),(0,q.jsx)(L,{className:`hex`,children:`Hex`})]}),children:(0,q.jsx)(z,{children:Object.entries(t).map(([e,{states:t,...n}])=>n.value!==`undefined`&&(0,q.jsxs)(B,{children:[(0,q.jsx)(Y,{token:n.fullTokenName,tokenData:n,copyToClipboard:s},n.fullTokenName),t&&Object.keys(t).length>0&&(0,q.jsx)(V,{children:Object.entries(t).map(([e,t])=>(0,q.jsx)(Y,{token:e,tokenData:t,copyToClipboard:s,className:`state`,initialTokenName:n.fullTokenName+v(e)},e))})]}))})},e))})]})},Z={render:(e,t)=>(0,q.jsx)(D,{children:(0,q.jsx)(l,{defaultSelected:[`Default`],singleSelectedRequired:!0,children:(0,q.jsx)(X,{context:t})})})},Q=[`Default`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: (_, context) => <ToastProvider>
            <SegmentProvider defaultSelected={['Default']} singleSelectedRequired>
                <StoryDemoColor context={context} />
            </SegmentProvider>
        </ToastProvider>
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Default,Q as __namedExportsOrder,J as default};