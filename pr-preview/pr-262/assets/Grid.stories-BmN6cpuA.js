import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Ds as r,Es as i,Os as a,Ts as o,qr as s,tn as c}from"./vendor-DZLvcSuk.js";import{a as l,o as u}from"./styled-components-CA__n7K-.js";import{na as d,ra as f}from"./@salutejs/sdds-finai-CG5qVxYs.js";import{i as p,n as m,r as h}from"./sddsFinaiStories-CMYK3j3Y.js";var g,_,v,y,b,x;function S(){return(S=e((()=>{m(),t(),c(),l(),i(),f(),a(),g=n(),_={title:`Layout/Grid`,decorators:h([s]),tags:[`!autodocs`,`!test`],parameters:p()},v=u.div`
    height: 10rem;
    width: 100%;
    background: #f5f5dc;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--inverse-text-primary);
`,y={args:{colsCount:6},render:({colsCount:e})=>(0,g.jsx)(d,{children:(0,g.jsx)(r,{children:Array(e).fill(!0).map((t,n)=>(0,g.jsx)(o,{size:1,children:(0,g.jsx)(v,{children:n+1})},e+n))})})},b={render:()=>(0,g.jsx)(d,{view:`default`,children:(0,g.jsxs)(r,{children:[(0,g.jsx)(o,{smallM:{size:1},mediumS:{size:2},mediumM:{size:3,offset:1},largeS:{size:4,offset:1},largeM:{size:5,offset:2},children:(0,g.jsx)(v,{children:`1`})}),(0,g.jsx)(o,{smallM:{size:1,offset:1},mediumS:{size:2,offset:1},mediumM:{size:4},largeS:{size:4,offset:3},largeM:{size:5,offset:1},children:(0,g.jsx)(v,{children:`2`})}),(0,g.jsx)(o,{smallM:{size:1},mediumS:{size:2,offset:1},mediumM:{size:2,offset:2},largeS:{size:3,offset:4},largeM:{size:6,offset:3},children:(0,g.jsx)(v,{children:`3`})})]})})},x=[`Default`,`CustomColsPosition`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    colsCount: 6
  },
  render: ({
    colsCount
  }) => <Grid>
            <Row>
                {Array(colsCount).fill(true).map((_, i) => <Col size={1} key={colsCount + i}>
                            <StyledContent>{i + 1}</StyledContent>
                        </Col>)}
            </Row>
        </Grid>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <Grid view="default">
            <Row>
                <Col smallM={{
        size: 1
      }} mediumS={{
        size: 2
      }} mediumM={{
        size: 3,
        offset: 1
      }} largeS={{
        size: 4,
        offset: 1
      }} largeM={{
        size: 5,
        offset: 2
      }}>
                    <StyledContent>1</StyledContent>
                </Col>
                <Col smallM={{
        size: 1,
        offset: 1
      }} mediumS={{
        size: 2,
        offset: 1
      }} mediumM={{
        size: 4
      }} largeS={{
        size: 4,
        offset: 3
      }} largeM={{
        size: 5,
        offset: 1
      }}>
                    <StyledContent>2</StyledContent>
                </Col>
                <Col smallM={{
        size: 1
      }} mediumS={{
        size: 2,
        offset: 1
      }} mediumM={{
        size: 2,
        offset: 2
      }} largeS={{
        size: 3,
        offset: 4
      }} largeM={{
        size: 6,
        offset: 3
      }}>
                    <StyledContent>3</StyledContent>
                </Col>
            </Row>
        </Grid>
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as CustomColsPosition,y as Default,x as __namedExportsOrder,_ as default};