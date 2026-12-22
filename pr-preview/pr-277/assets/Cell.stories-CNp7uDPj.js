import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Bf as r,If as i,Lf as a,Vf as o,jr as s,tn as c}from"./vendor-BkL9tTI9.js";import{a as l,o as u}from"./styled-components-Ld94tcEN.js";import{Gt as d,Ia as f,Kt as p,La as m,Xi as h,Zi as g,fi as _,pi as v}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{Sy as y,X3 as b,Z3 as x,xy as S}from"./@salutejs/plasma-icons-DoO0V_wL.js";import{i as C,n as w,r as T}from"./sddsFinaiStories-D43s2NIM.js";var E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{w(),t(),x(),y(),c(),l(),m(),v(),p(),g(),a(),o(),E=n(),{sizes:D}=s(d),O=[`fixed`,`filled`,`auto`],k=[`top`,`center`,`bottom`],A=[`top`,`center`,`bottom`],j=[`none`,`icon`,`avatar`],M=[`none`,`icon`,`disclosure`,`iconButton`],N=(e,t)=>{let n={l:`l`,m:`m`,s:`s`,xs:`s`},r={l:t===`left`?`m`:`s`,m:`m`,s:`s`,xs:`xs`};return{avatarSize:n[e]||`s`,iconSize:r[e]||`s`,iconButtonSize:{l:`s`,m:`s`,s:`xs`,xs:`xs`}[e]||`s`}},P={title:`Data Display/Cell`,argTypes:{size:{options:D,control:{type:`select`}},stretching:{options:O,control:{type:`select`}},alignContentLeft:{options:k,control:{type:`select`}},alignContentRight:{options:A,control:{type:`select`}},contentLeft:{options:j,control:{type:`select`}},contentRight:{options:M,control:{type:`select`}}},tags:[`!autodocs`,`!test`],parameters:C(),decorators:T()},F=({option:e,size:t,side:n})=>{let{avatarSize:r,iconSize:i,iconButtonSize:a}=N(t,n);switch(e){case`icon`:return(0,E.jsx)(S,{color:`inherit`,size:i});case`avatar`:return(0,E.jsx)(f,{size:r,url:`https://avatars.githubusercontent.com/u/1813468?v=4`,name:`Иван Фадеев`});case`disclosure`:return(0,E.jsx)(b,{color:`inherit`,size:i});case`iconButton`:return(0,E.jsx)(_,{color:`inherit`,size:a,children:(0,E.jsx)(S,{color:`inherit`,size:i})});default:return}},I={args:{size:`m`,stretching:`filled`,disableLeftContent:!1,disableRightContent:!1,alignContentLeft:`center`,alignContentRight:`center`,title:`Title`,subtitle:`Subtitle`,label:`Label`,contentLeft:`avatar`,contentRight:`disclosure`},render:({contentLeft:e,contentRight:t,size:n=`m`,children:r,...i})=>(0,E.jsx)(h,{size:n,contentLeft:F({option:e,size:n,side:`left`}),contentRight:F({option:t,size:n,side:`right`}),...i})},L={args:{size:`m`,stretching:`filled`},render:({contentLeft:e,contentRight:t,size:n=`m`,...a})=>{let o=u.div`
            font-size: 12px;
            font-weight: 600;
            opacity: 0.5;
        `;return(0,E.jsx)(h,{contentLeft:F({option:e,size:n,side:`left`}),contentRight:F({option:t,size:n,side:`right`}),view:`default`,size:n,stretching:a.stretching,children:(0,E.jsxs)(i,{children:[(0,E.jsx)(r,{children:`Title`}),(0,E.jsx)(o,{children:`My styled Text`})]})})}},R=[`Default`,`WithContentTextboxCustom`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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