import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{_r as a,gr as o}from"./@salutejs/sdds-finai-BlpWBlIe.js";import{n as s,t as c}from"./Box-I9W48jZ0.js";import{n as l,t as u}from"./Collapse-BHjwQw8F.js";var d=n({Animation:()=>b,ClosedSize:()=>S,Default:()=>g,Duration:()=>y,Horizontal:()=>_,OpenedSize:()=>x,Unmount:()=>v,__namedExportsOrder:()=>C,default:()=>h}),f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{s(),a(),l(),f=t(r(),1),p=i(),m=e=>{let[t,n]=(0,f.useState)(!1);return(0,p.jsxs)(c,{display:`flex`,flexDirection:`column`,gap:16,children:[(0,p.jsx)(o,{onClick:()=>n(e=>!e),children:t?`Закрыть`:`Открыть`}),(0,p.jsx)(u,{isOpen:t,...e,children:(0,p.jsx)(o,{onClick:()=>n(e=>!e),children:t?`Закрыть`:`Открыть`})})]})},h={title:`Локальные компоненты/Collapse`,component:u,tags:[`!autodocs`]},g={name:`Collapse`,parameters:{docs:{source:{format:`dedent`,code:`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse isOpen={isOpen} {...args}>
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                `}}},render:e=>(0,p.jsx)(m,{...e})},_={args:{orientation:`horizontal`},name:`Горизонтальная ориентация`,parameters:{docs:{source:{format:`dedent`,code:`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse isOpen={isOpen} orientation={'horizontal'}>
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                `}}},render:e=>(0,p.jsx)(m,{...e})},v={args:{unMountOnClose:!0},name:`Unmount`,parameters:{docs:{source:{format:`dedent`,code:`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse isOpen={isOpen} unMountOnClose>
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                `}}},render:e=>(0,p.jsx)(m,{...e})},y={args:{duration:5},name:`Длительность анимации`,parameters:{docs:{source:{format:`dedent`,code:`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse isOpen={isOpen} duration={5}>
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                `}}},render:e=>(0,p.jsx)(m,{...e})},b={args:{animation:{open:`steps(3)`,close:`cubic-bezier(.29, 1.01, 1, -0.68)`},duration:2},name:`Тип анимации`,parameters:{docs:{source:{format:`dedent`,code:`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse
                                isOpen={isOpen}
                                duration={2}
                                animation={{
                                    open: 'steps(3)',
                                    close: 'cubic-bezier(.29, 1.01, 1, -0.68)',
                                }}
                            >
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                `}}},render:e=>(0,p.jsx)(m,{...e})},x={args:{sizeOnOpen:20},name:`Размер открытого контейнера`,parameters:{docs:{source:{format:`dedent`,code:`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse isOpen={isOpen} sizeOnOpen={20}>
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                `}}},render:e=>(0,p.jsx)(m,{...e})},S={args:{sizeOnClose:20},name:`Размер закрытого контейнера`,parameters:{docs:{source:{format:`dedent`,code:`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse isOpen={isOpen} sizeOnClose={20}>
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                `}}},render:e=>(0,p.jsx)(m,{...e})},C=[`Default`,`Horizontal`,`Unmount`,`Duration`,`Animation`,`OpenedSize`,`ClosedSize`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Collapse',
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse isOpen={isOpen} {...args}>
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                \`
      }
    }
  },
  render: args => <StoryRender {...args} />
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal'
  },
  name: 'Горизонтальная ориентация',
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse isOpen={isOpen} orientation={'horizontal'}>
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                \`
      }
    }
  },
  render: args => <StoryRender {...args} />
}`,..._.parameters?.docs?.source},description:{story:"Просом `orientation` можно задавать направление открытия/закрытия.\n\n#####ℹ️ Для просмотра примера нажми `Show code`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    unMountOnClose: true
  },
  name: 'Unmount',
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse isOpen={isOpen} unMountOnClose>
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                \`
      }
    }
  },
  render: args => <StoryRender {...args} />
}`,...v.parameters?.docs?.source},description:{story:"`unMountOnClose: true` - При закрытии элемента, элемент будет размонтирован\n\n#####ℹ️ Для просмотра примера нажми `Show code`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    duration: 5
  },
  name: 'Длительность анимации',
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse isOpen={isOpen} duration={5}>
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                \`
      }
    }
  },
  render: args => <StoryRender {...args} />
}`,...y.parameters?.docs?.source},description:{story:"Есть возможность задать длительность анимации `duration: number` в секундах.\nВ данном примере анимация длится 5 секунд\n\n#####ℹ️ Для просмотра примера нажми `Show code`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    animation: {
      open: 'steps(3)',
      close: 'cubic-bezier(.29, 1.01, 1, -0.68)'
    },
    duration: 2
  },
  name: 'Тип анимации',
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse
                                isOpen={isOpen}
                                duration={2}
                                animation={{
                                    open: 'steps(3)',
                                    close: 'cubic-bezier(.29, 1.01, 1, -0.68)',
                                }}
                            >
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                \`
      }
    }
  },
  render: args => <StoryRender {...args} />
}`,...b.parameters?.docs?.source},description:{story:"Есть возможность задать тип анимации (default - `linear`). [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/transition-timing-function)\n\n`animation?: TransitionTimingFunction | { open: TransitionTimingFunction, close: TransitionTimingFunction }`\n\nВ данном примере анимация раскрытия `steps(3)`, а анимация закрытия `cubic-bezier(.29, 1.01, 1, -0.68)`\n\n#####ℹ️ Для просмотра примера нажми `Show code`.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    sizeOnOpen: 20
  },
  name: 'Размер открытого контейнера',
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse isOpen={isOpen} sizeOnOpen={20}>
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                \`
      }
    }
  },
  render: args => <StoryRender {...args} />
}`,...x.parameters?.docs?.source},description:{story:"Есть возможность контролировать размер раскрытия контейнера `sizeOnOpen`.\nВ данном примере контейнер раскрывается на `20px`.\n\n*`Collapse` работает более корректно, когда установлен размер*\n\n#####ℹ️ Для просмотра примера нажми `Show code`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    sizeOnClose: 20
  },
  name: 'Размер закрытого контейнера',
  parameters: {
    docs: {
      source: {
        format: 'dedent',
        code: \`
                    import { Box, Button, Collapse } from '@daisforge/ui';

                    const [isOpen, setIsOpen] = useState(false);

                    return (
                        <Box display="flex" flexDirection="column" gap={16}>
                            <Button onClick={() => setIsOpen((p) => !p)}>
                                {isOpen ? 'Закрыть' : 'Открыть'}
                            </Button>
                            <Collapse isOpen={isOpen} sizeOnClose={20}>
                                <Button onClick={() => setIsOpen((p) => !p)}>
                                    {isOpen ? 'Закрыть' : 'Открыть'}
                                </Button>
                            </Collapse>
                        </Box>
                    );
                \`
      }
    }
  },
  render: args => <StoryRender {...args} />
}`,...S.parameters?.docs?.source},description:{story:"Есть возможность контролировать размер контейнера в закрытом состоянии `sizeOnClose`.\nВ данном примере контейнер недоскрывается на `20px`.\n\n#####ℹ️ Для просмотра примера нажми `Show code`.",...S.parameters?.docs?.description}}}})))()}export{w as n,d as t};