import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gr as r,qr as i,tn as a}from"./vendor-g6smMG3v.js";import{a as o,o as s}from"./styled-components-BfunP8t0.js";import{aa as c,ia as l}from"./@salutejs/sdds-finai-C_qRi51q.js";import{i as u,n as d,r as f}from"./sddsFinaiStories-Cu4Nn2Y8.js";var p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{d(),t(),a(),o(),c(),p=n(),m=[`vertical`,`horizontal`],h=[`start`,`center`,`end`,`spaceBetween`,`spaceAround`],g=[`start`,`center`,`end`],_=[100,32,171,74,179,55],v=[10,50,45,33,14,55],y=s(l)`
    background: var(--surface-transparent-primary);
    border-radius: 0.5rem;
`,b=s.div`
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    background: #aab1e9;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: content-box;
`,x={title:`Layout/Flow`,component:l,decorators:f([i]),argTypes:{itemsCount:{control:{type:`number`}},containerWidth:{control:{type:`text`}},containerHeight:{control:{type:`text`}},orientation:{options:m,control:{type:`select`}},arrangement:{options:h,control:{type:`select`}},alignment:{options:g,control:{type:`select`}},mainAxisGap:{control:{type:`text`}},crossAxisGap:{control:{type:`text`}},itemsPerLine:{control:{type:`text`}},minColWidth:{control:{type:`text`}},...r([`minColWidth`])},tags:[`!autodocs`,`!test`],parameters:u()},S={args:{containerWidth:`450px`,containerHeight:`200px`,orientation:`horizontal`,arrangement:`start`,alignment:`start`,mainAxisGap:`10`,crossAxisGap:`10`,itemsPerLine:``,itemsCount:6},render:({itemsCount:e,containerWidth:t,containerHeight:n,...r})=>{let i=!!r.itemsPerLine;return(0,p.jsx)(y,{...r,style:{width:t,height:n},children:Array(e).fill(null).map((e,t)=>(0,p.jsx)(b,{style:i?{minWidth:_[t%_.length],minHeight:v[t%v.length]}:{width:_[t%_.length],height:v[t%v.length]},children:t+1},t))})}},C=[`Default`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    containerWidth: '450px',
    containerHeight: '200px',
    orientation: 'horizontal',
    arrangement: 'start',
    alignment: 'start',
    mainAxisGap: '10',
    crossAxisGap: '10',
    itemsPerLine: '',
    itemsCount: 6
  },
  render: ({
    itemsCount,
    containerWidth,
    containerHeight,
    ...args
  }: ComponentProps<typeof Flow>) => {
    const hasLines = Boolean(args.itemsPerLine);
    return <FlowCustom {...args} style={{
      width: containerWidth,
      height: containerHeight
    }}>
                {new Array(itemsCount).fill(null).map((width, index) => <Item key={index} style={hasLines ? {
        minWidth: widths[index % widths.length],
        minHeight: heights[index % heights.length]
      } : {
        width: widths[index % widths.length],
        height: heights[index % heights.length]
      }}>
                        {index + 1}
                    </Item>)}
            </FlowCustom>;
  }
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as Default,C as __namedExportsOrder,x as default};