import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Ad as r,Dd as i,Ed as a,jd as o,jr as s,tn as c}from"./vendor-oMduCzsR.js";import{a as l,o as u}from"./styled-components-CMV6qvmi.js";import{Ai as d,Ba as f,Br as p,Oi as m,Vr as h,ji as g,ki as _,za as v}from"./@salutejs/sdds-finai-DtjNvnZB.js";import{Hy as y,R6 as b,Vy as x,z6 as S}from"./@salutejs/plasma-icons-D48lM5xF.js";import{i as C,n as w,r as T}from"./sddsFinaiStories-CIpJLyF2.js";var E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{w(),t(),S(),y(),c(),l(),f(),h(),g(),_(),i(),o(),E=n(),{sizes:D}=s(d),O=[`fixed`,`filled`,`auto`],k=[`top`,`center`,`bottom`],A=[`top`,`center`,`bottom`],j=[`none`,`icon`,`avatar`],M=[`none`,`icon`,`disclosure`,`iconButton`],N=(e,t)=>{let n={l:`l`,m:`m`,s:`s`,xs:`s`},r={l:t===`left`?`m`:`s`,m:`m`,s:`s`,xs:`xs`};return{avatarSize:n[e]||`s`,iconSize:r[e]||`s`,iconButtonSize:{l:`s`,m:`s`,s:`xs`,xs:`xs`}[e]||`s`}},P={title:`Data Display/Cell`,argTypes:{size:{options:D,control:{type:`select`}},stretching:{options:O,control:{type:`select`}},alignContentLeft:{options:k,control:{type:`select`}},alignContentRight:{options:A,control:{type:`select`}},contentLeft:{options:j,control:{type:`select`}},contentRight:{options:M,control:{type:`select`}}},tags:[`!autodocs`,`!test`],parameters:C(),decorators:T()},F=({option:e,size:t,side:n})=>{let{avatarSize:r,iconSize:i,iconButtonSize:a}=N(t,n);switch(e){case`icon`:return(0,E.jsx)(x,{color:`inherit`,size:i});case`avatar`:return(0,E.jsx)(v,{size:r,url:`https://avatars.githubusercontent.com/u/1813468?v=4`,name:`Иван Фадеев`});case`disclosure`:return(0,E.jsx)(b,{color:`inherit`,size:i});case`iconButton`:return(0,E.jsx)(p,{color:`inherit`,size:a,children:(0,E.jsx)(x,{color:`inherit`,size:i})});default:return}},I={args:{size:`m`,stretching:`filled`,disableLeftContent:!1,disableRightContent:!1,alignContentLeft:`center`,alignContentRight:`center`,title:`Title`,subtitle:`Subtitle`,label:`Label`,contentLeft:`avatar`,contentRight:`disclosure`},render:({contentLeft:e,contentRight:t,size:n=`m`,children:r,...i})=>(0,E.jsx)(m,{size:n,contentLeft:F({option:e,size:n,side:`left`}),contentRight:F({option:t,size:n,side:`right`}),...i})},L={args:{size:`m`,stretching:`filled`},render:({contentLeft:e,contentRight:t,size:n=`m`,...i})=>{let o=u.div`
            font-size: 12px;
            font-weight: 600;
            opacity: 0.5;
        `;return(0,E.jsx)(m,{contentLeft:F({option:e,size:n,side:`left`}),contentRight:F({option:t,size:n,side:`right`}),view:`default`,size:n,stretching:i.stretching,children:(0,E.jsxs)(a,{children:[(0,E.jsx)(r,{children:`Title`}),(0,E.jsx)(o,{children:`My styled Text`})]})})}},R=[`Default`,`WithContentTextboxCustom`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'm',
    stretching: 'filled',
    disableLeftContent: false,
    disableRightContent: false,
    alignContentLeft: 'center',
    alignContentRight: 'center',
    title: 'Title',
    subtitle: 'Subtitle',
    label: 'Label',
    contentLeft: 'avatar',
    contentRight: 'disclosure'
  },
  render: ({
    contentLeft,
    contentRight,
    size = 'm',
    children,
    ...args
  }: StoryProps) => {
    return <Cell size={size} contentLeft={getSideContent({
      option: contentLeft,
      size,
      side: 'left'
    })} contentRight={getSideContent({
      option: contentRight,
      size,
      side: 'right'
    })} {...args} />;
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'm',
    stretching: 'filled'
  },
  render: ({
    contentLeft,
    contentRight,
    size = 'm',
    ...args
  }: StoryProps) => {
    const MyStyledText = styled.div\`
            font-size: 12px;
            font-weight: 600;
            opacity: 0.5;
        \`;
    return <Cell contentLeft={getSideContent({
      option: contentLeft,
      size,
      side: 'left'
    })} contentRight={getSideContent({
      option: contentRight,
      size,
      side: 'right'
    })} view="default" size={size} stretching={args.stretching}>
                <CellTextbox>
                    <CellTextboxTitle>Title</CellTextboxTitle>
                    <MyStyledText>My styled Text</MyStyledText>
                </CellTextbox>
            </Cell>;
  }
}`,...L.parameters?.docs?.source}}}})))()}z();export{I as Default,L as WithContentTextboxCustom,R as __namedExportsOrder,P as default};