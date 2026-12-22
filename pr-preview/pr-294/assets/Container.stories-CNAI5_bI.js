import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Kr as i,ui as a}from"./@salutejs/sdds-finai-Ba3_Iuwe.js";import{n as o,t as s}from"./Box-B0WBoX7p.js";import{n as c,t as l}from"./Container-D8WvpX38.js";var u=t({Default:()=>p,Split:()=>h,SplitFixedFluid:()=>v,SplitThreeEqualColumns:()=>g,SplitWideCenterColumn:()=>_,Stretch:()=>m,__namedExportsOrder:()=>y,default:()=>f}),d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{o(),a(),c(),n(),d=r(),f={title:`Layout Organisms/Container`,component:l,tags:[`!autodocs`],decorators:[e=>(0,d.jsx)(s,{height:200,children:(0,d.jsx)(e,{})})],argTypes:{children:{description:`Контент контейнера. В split-режиме принимает массив из 2 или 3 элементов
      (для view '1/1/1' и '1/3/1' требуется 3 элемента)`,table:{defaultValue:{summary:`undefined`},type:{summary:`ReactNode | [ReactElement, ReactElement] | [ReactElement, ReactElement, ReactElement]`}}},stretch:{description:`Растянуть контейнер на все доступное пространство`,table:{defaultValue:{summary:`false`}}},split:{description:`Разделить контейнер на колонки.
                
 В \`children\` при этом нужно передать массив элементов:
                
 - 2 элемента для view: '30/70', '20/80', '70/30', '80/20', 'fixed-fluid'
                
 - 3 элемента для view: '1/1/1', '1/3/1'`,table:{defaultValue:{summary:`false`}}},view:{options:[`30/70`,`20/80`,`70/30`,`80/20`,`1/1/1`,`1/3/1`,`fixed-fluid`],control:{type:`select`},description:`Варианты отображения колонок:
            
 - '30/70', '20/80', '70/30', '80/20' - две колонки с разным соотношением
            
 - '1/1/1' - три равные колонки
            
 - '1/3/1' - две узкие колонки по бокам (20%) и широкая в центре (60%)
            
 - 'fixed-fluid' - фиксированная левая колонка и гибкая правая
            
 Можно задать только когда \`split === true\``,table:{defaultValue:{summary:`30/70`}}},className:{description:`prop для задания class-а`,table:{defaultValue:{summary:`undefined`},type:{summary:`string | undefined`}}},css:{description:`prop для задания стилей`,table:{type:{summary:`CSSObject | string | undefined`},defaultValue:{summary:`undefined`}}},fixedWidth:{description:`Ширина фиксированной колонки (только для view='fixed-fluid')`,table:{type:{summary:`string | undefined`},defaultValue:{summary:`288px`}},if:{arg:`view`,eq:`fixed-fluid`}}}},p={name:`Контейнер`,args:{children:(0,d.jsx)(s,{height:`100%`,background:`#ffdfdf`,children:(0,d.jsx)(i,{children:`Some content in container`})})},parameters:{docs:{source:{format:`dedent`,code:`
                    import { BodyL, Box, Container } from '@daisforge/ui';

                    <Box height={200}>
                        <Container>
                            <Box height="100%" background="#ffdfdf">
                               <BodyL>Some content in container</BodyL>
                            </Box>
                        </Container>
                    </Box>
                `}}}},m={args:{children:(0,d.jsx)(s,{height:`100%`,background:`#ffdfdf`}),stretch:!0},name:`Растянуть`,parameters:{docs:{source:{format:`dedent`,code:`
                import { BodyL, Box, Container } from '@daisforge/ui';

                <Box height={200}>
                    <Container stretch>
                        <Box height="100%" background="#ffdfdf" />
                    </Container>
                </Box>
            `}}}},h={args:{children:[(0,d.jsx)(s,{height:`100%`,background:`#ffdfdf`},`left`),(0,d.jsx)(s,{height:`100%`,background:`#dfffdf`},`right`)],stretch:!0,split:!0,view:`30/70`},name:`Сплит (30/70)`,parameters:{docs:{source:{format:`dedent`,code:`
                import { Box, Container } from '@daisforge/ui';

                <Box height={200}>
                    <Container stretch split view="30/70">
                        <Box height="100%" background="#ffdfdf" />
                        <Box height="100%" background="#dfffdf" />
                    </Container>
                </Box>
            `}}}},g={args:{children:[(0,d.jsx)(s,{height:`100%`,background:`#ffdfdf`},`left`),(0,d.jsx)(s,{height:`100%`,background:`#dfffdf`},`center`),(0,d.jsx)(s,{height:`100%`,background:`#dfdfff`},`right`)],stretch:!0,split:!0,view:`1/1/1`},name:`Сплит (1/1/1)`,parameters:{docs:{source:{format:`dedent`,code:`
                import { Box, Container } from '@daisforge/ui';

                <Box height={200}>
                    <Container stretch split view="1/1/1">
                        <Box height="100%" background="#ffdfdf" />
                        <Box height="100%" background="#dfffdf" />
                        <Box height="100%" background="#dfdfff" />
                    </Container>
                </Box>
            `}}}},_={args:{children:[(0,d.jsx)(s,{height:`100%`,background:`#ffdfdf`},`left`),(0,d.jsx)(s,{height:`100%`,background:`#dfffdf`},`center`),(0,d.jsx)(s,{height:`100%`,background:`#dfdfff`},`right`)],stretch:!0,split:!0,view:`1/3/1`},name:`Сплит (1/3/1)`,parameters:{docs:{source:{format:`dedent`,code:`
                import { Box, Container } from '@daisforge/ui';

                <Box height={400}>
                    <Container stretch split view="1/3/1">
                        <Box height="100%" background="#ffdfdf" />
                        <Box height="100%" background="#dfffdf" />
                        <Box height="100%" background="#dfdfff" />
                    </Container>
                </Box>
            `}}}},v={args:{children:[(0,d.jsx)(s,{height:`100%`,background:`#ffdfdf`},`left`),(0,d.jsx)(s,{height:`100%`,background:`#dfffdf`},`right`)],stretch:!0,split:!0,view:`fixed-fluid`,fixedWidth:`300px`},name:`Сплит (fixed-fluid)`,parameters:{docs:{source:{format:`dedent`,code:`
                import { Box, Container } from '@daisforge/ui';

                <Box height={200}>
                    <Container stretch split view="fixed-fluid" >
                        <Box height="100%" background="#ffdfdf" />
                        <Box height="100%" background="#dfffdf" />
                    </Container>
                </Box>
            `}}}},y=[`Default`,`Stretch`,`Split`,`SplitThreeEqualColumns`,`SplitWideCenterColumn`,`SplitFixedFluid`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Контейнер',
  args: {
    children: <Box height="100%" background="#ffdfdf">
        <BodyL>Some content in container</BodyL>
      </Box>
  },
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                    import { BodyL, Box, Container } from '@daisforge/ui';

                    <Box height={200}>
                        <Container>
                            <Box height="100%" background="#ffdfdf">
                               <BodyL>Some content in container</BodyL>
                            </Box>
                        </Container>
                    </Box>
                \`
      }
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    children: <Box height="100%" background="#ffdfdf" />,
    stretch: true
  },
  name: 'Растянуть',
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                import { BodyL, Box, Container } from '@daisforge/ui';

                <Box height={200}>
                    <Container stretch>
                        <Box height="100%" background="#ffdfdf" />
                    </Container>
                </Box>
            \`
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Box key="left" height="100%" background="#ffdfdf" />, <Box key="right" height="100%" background="#dfffdf" />],
    stretch: true,
    split: true,
    view: '30/70'
  },
  name: 'Сплит (30/70)',
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                import { Box, Container } from '@daisforge/ui';

                <Box height={200}>
                    <Container stretch split view="30/70">
                        <Box height="100%" background="#ffdfdf" />
                        <Box height="100%" background="#dfffdf" />
                    </Container>
                </Box>
            \`
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Box key="left" height="100%" background="#ffdfdf" />, <Box key="center" height="100%" background="#dfffdf" />, <Box key="right" height="100%" background="#dfdfff" />],
    stretch: true,
    split: true,
    view: '1/1/1'
  },
  name: 'Сплит (1/1/1)',
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                import { Box, Container } from '@daisforge/ui';

                <Box height={200}>
                    <Container stretch split view="1/1/1">
                        <Box height="100%" background="#ffdfdf" />
                        <Box height="100%" background="#dfffdf" />
                        <Box height="100%" background="#dfdfff" />
                    </Container>
                </Box>
            \`
      }
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Box key="left" height="100%" background="#ffdfdf" />, <Box key="center" height="100%" background="#dfffdf" />, <Box key="right" height="100%" background="#dfdfff" />],
    stretch: true,
    split: true,
    view: '1/3/1'
  },
  name: 'Сплит (1/3/1)',
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                import { Box, Container } from '@daisforge/ui';

                <Box height={400}>
                    <Container stretch split view="1/3/1">
                        <Box height="100%" background="#ffdfdf" />
                        <Box height="100%" background="#dfffdf" />
                        <Box height="100%" background="#dfdfff" />
                    </Container>
                </Box>
            \`
      }
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Box key="left" height="100%" background="#ffdfdf" />, <Box key="right" height="100%" background="#dfffdf" />],
    stretch: true,
    split: true,
    view: 'fixed-fluid',
    fixedWidth: '300px'
  },
  name: 'Сплит (fixed-fluid)',
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                import { Box, Container } from '@daisforge/ui';

                <Box height={200}>
                    <Container stretch split view="fixed-fluid" >
                        <Box height="100%" background="#ffdfdf" />
                        <Box height="100%" background="#dfffdf" />
                    </Container>
                </Box>
            \`
      }
    }
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,u as t};