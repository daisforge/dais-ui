import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Ur as r,Wn as i,tn as a}from"./vendor-oMduCzsR.js";import{Ba as o,Ii as s,Li as c,Ri as l,za as u,zi as d}from"./@salutejs/sdds-finai-DtjNvnZB.js";import{i as f,n as p,r as m}from"./sddsFinaiStories-B7ptgqi4.js";var h,g,_,v,y,b,x;function S(){return(S=e((()=>{p(),t(),a(),o(),d(),c(),h=n(),g={m:`1.5rem`,s:`1rem`,xs:`0.75rem`,xxs:`0.75rem`,"28xs":`0.75rem`,"16xxs":`0.75rem`},{meta:_,Default:v}=i({component:s,componentConfig:l,additionalArgTypes:{...r({contentLeftType:{name:`contentLeftType`,control:{type:`select`},options:[`icon`,`avatar`],if:{arg:`enableContentLeft`}}}),customColor:{control:`color`},customBackgroundColor:{control:`color`}}}),y={..._,title:`Data Display/Chip`,tags:[`!autodocs`,`!test`],parameters:f(_.parameters),decorators:m(_.decorators)},b={...v,render:({contentLeftType:e,size:t,...n})=>{let r=g[t]||`1rem`,i=n.enableContentLeft&&e===`avatar`?(0,h.jsx)(u,{style:{width:r,height:r},name:`Иван Фадеев`,url:`https://avatars.githubusercontent.com/u/1813468?v=4`}):void 0;return v.render({...n,size:t,...i?{contentLeft:i}:{}})}},x=[`Default`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...DefaultStory,
  render: ({
    contentLeftType,
    size,
    ...args
  }: any) => {
    const contentSize = contentSizeMapper[size] || '1rem';
    const contentLeft = args.enableContentLeft && contentLeftType === 'avatar' ? <Avatar style={{
      width: contentSize,
      height: contentSize
    }} name="Иван Фадеев" url="https://avatars.githubusercontent.com/u/1813468?v=4" /> : undefined;
    return DefaultStory.render({
      ...args,
      size,
      ...(contentLeft ? {
        contentLeft
      } : {})
    });
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as Default,x as __namedExportsOrder,y as default};