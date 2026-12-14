import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gr as r,Wn as i,tn as a}from"./vendor-BW9MNfFy.js";import{Bi as o,Hi as s,Ua as c,Ui as l,Vi as u,Wa as d}from"./@salutejs/sdds-finai-kbLcfHy0.js";import{i as f,n as p,r as m}from"./sddsFinaiStories-DoOjmMB-.js";var h,g,_,v,y,b,x;function S(){return(S=e((()=>{p(),t(),a(),d(),u(),l(),h=n(),g={m:`1.5rem`,s:`1rem`,xs:`0.75rem`,xxs:`0.75rem`,"28xs":`0.75rem`,"16xxs":`0.75rem`},{meta:_,Default:v}=i({component:o,componentConfig:s,additionalArgTypes:{...r({contentLeftType:{name:`contentLeftType`,control:{type:`select`},options:[`icon`,`avatar`],if:{arg:`enableContentLeft`}}}),customColor:{control:`color`},customBackgroundColor:{control:`color`}}}),y={..._,title:`Data Display/Chip`,tags:[`!autodocs`,`!test`],parameters:f(_.parameters),decorators:m(_.decorators)},b={...v,render:({contentLeftType:e,size:t,...n})=>{let r=g[t]||`1rem`,i=n.enableContentLeft&&e===`avatar`?(0,h.jsx)(c,{style:{width:r,height:r},name:`Иван Фадеев`,url:`https://avatars.githubusercontent.com/u/1813468?v=4`}):void 0;return v.render({...n,size:t,...i?{contentLeft:i}:{}})}},x=[`Default`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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