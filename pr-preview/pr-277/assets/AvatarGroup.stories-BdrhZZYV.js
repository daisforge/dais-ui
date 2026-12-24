import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Fa as r,Ia as i,La as a,Pa as o}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{i as s,n as c,r as l}from"./sddsFinaiStories-BKEZNytu.js";var u,d,f,p,m,h;function g(){return(g=e((()=>{c(),t(),a(),r(),u=n(),d={title:`Data Display/AvatarGroup`,component:o,tags:[`!autodocs`,`!test`],parameters:s(),decorators:l()},f={render:e=>(0,u.jsx)(o,{...e,children:[,,,,,].fill(!0).map(()=>(0,u.jsx)(i,{size:`xxl`,url:`https://avatars.githubusercontent.com/u/1813468?v=4`}))})},p={args:{totalCount:10,visibleCount:3},render:e=>{let t=e.totalCount;return(0,u.jsxs)(o,{...e,children:[Array(e.visibleCount).fill(!0).map((e,t)=>(0,u.jsx)(i,{size:`xxl`,customText:t+1})),t>e.visibleCount&&(0,u.jsx)(i,{size:`xxl`,customText:`+${t-e.visibleCount}`})]})}},m={render:e=>(0,u.jsx)(o,{...e,children:[,,,,,].fill(!0).map(()=>(0,u.jsx)(i,{role:`button`,tabIndex:0,focused:!0,size:`xxl`,url:`https://avatars.githubusercontent.com/u/1813468?v=4`}))})},h=[`Default`,`DynamicSize`,`Accessibility`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args: ComponentProps<typeof AvatarGroup>) => {
    return <AvatarGroup {...args}>
                {Array(5).fill(true).map(() => <Avatar size="xxl" url="https://avatars.githubusercontent.com/u/1813468?v=4" />)}
            </AvatarGroup>;
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    totalCount: 10,
    visibleCount: 3
  },
  render: (args: ComponentProps<typeof AvatarGroup>) => {
    const itemLength = args.totalCount;
    return <AvatarGroup {...args}>
                {Array(args.visibleCount).fill(true).map((_, index) => <Avatar size="xxl" customText={index + 1} />)}

                {itemLength > args.visibleCount && <Avatar size="xxl" customText={\`+\${itemLength - args.visibleCount}\`} />}
            </AvatarGroup>;
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args: ComponentProps<typeof AvatarGroup>) => {
    return <AvatarGroup {...args}>
                {Array(5).fill(true).map(() => <Avatar role="button" tabIndex={0} focused size="xxl" url="https://avatars.githubusercontent.com/u/1813468?v=4" />)}
            </AvatarGroup>;
  }
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Accessibility,f as Default,p as DynamicSize,h as __namedExportsOrder,d as default};