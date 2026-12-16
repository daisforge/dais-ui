import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{$c as i,Ks as a,Lu as o,Ru as s,el as c,qs as l}from"./vendor-CD-QE7N3.js";import{a as u,o as d}from"./styled-components-BfWV8QfK.js";import{Ca as f,Ci as ee,Ha as p,Jr as m,Si as te,Ta as h,Ua as g,Yr as ne,da as re,dr as _,fi as v,ga as y,ja as b,mr as x,pi as S,pr as C,ua as w,vi as ie,yi as ae}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{Vd as oe,hA as T,rb as se,rk as ce}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as le}from"./icons-Wyrb_c0k.js";import{f as E,o as D,u as O}from"./constants-hzZtYMlZ.js";import{di as k,ui as A}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as j,t as M}from"./Box-CCbzQfiA.js";import{c as N,s as P}from"./Typography-D8heNIt1.js";import{n as F,t as I}from"./TextField-DBjJ2S_-.js";import{n as L,t as R}from"./storySourceDoc-CZAtbknf.js";import{n as z,t as B}from"./LeftPanel-C16K2mam.js";import{n as V,t as H}from"./Widget-2ya7SRO1.js";var U=t({LeftPanelExample:()=>Z,LeftPanelSlots:()=>J,__namedExportsOrder:()=>Q,default:()=>K}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{R(),g(),c(),j(),re(),ee(),ae(),S(),z(),ne(),l(),x(),s(),F(),b(),N(),V(),D(),le(),k(),W=n(),u(),G=r(),K={title:`Композиции/LeftPanel`,tags:[`!autodocs`],parameters:{docs:{toc:!0},layout:`fullscreen`},component:B},q=`
    import { useState } from 'react';
    import {
        IconGroupOutline,
    } from '@daisforge/ui/icons';
    import {
        Box,
        Button,
        H2,
        IconButton,
        LeftPanel,
        Widget,
    } from '@daisforge/ui';
    import type { LeftPanelSlotSizesProps } from '@daisforge/ui';
     import { br, s } from '@daisforge/ui/constants';
`,J={name:`LeftPanel со слотами`,...L({preCode:q}),render:()=>{let[e,t]=(0,W.useState)(!1),[n,r]=(0,W.useState)(360),i=e=>{t(e),r(e?void 0:360)};return(0,G.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:`#f5f5f5`},children:[(0,G.jsx)(B,{maxWidth:360,widthState:[n,r],onResize:e=>{r(e)},onToggleCollapse:i,collapseState:[e,t],expandedContent:(0,G.jsxs)(H,{$css:{overflow:`hidden`},children:[(0,G.jsx)(H.Header,{title:`Title`,$css:{overflow:`hidden`},bottomBlock:(0,G.jsx)(M,{style:{padding:E.x8,borderRadius:O.s,border:`1px solid ${A.surfaceInfo}`,color:A.surfaceInfo,backgroundColor:A.surfaceAccentMinor},children:(0,G.jsx)(y,{children:`Widget.Header bottomBlock`})})}),(0,G.jsx)(H.Content,{children:(0,G.jsx)(M,{style:{padding:E.x8,borderRadius:O.s,border:`1px solid ${A.surfaceInfo}`,color:A.surfaceInfo,backgroundColor:A.surfaceAccentMinor,height:`800px`},children:(0,G.jsx)(y,{children:`Widget.Content`})})}),(0,G.jsx)(H.Footer,{children:(0,G.jsx)(M,{style:{padding:E.x8,borderRadius:O.s,border:`1px solid ${A.surfaceInfo}`,color:A.surfaceInfo,width:`100%`,backgroundColor:A.surfaceAccentMinor},children:(0,G.jsx)(y,{children:`Widget.Footer`})})})]}),collapsedContent:({buttonSize:e})=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(v,{size:e,view:`accent`,style:{border:`1px solid ${A.surfaceInfo}`,backgroundColor:A.surfaceAccentMinor,color:A.surfaceInfo},children:(0,G.jsx)(T,{})}),(0,G.jsx)(v,{size:e,view:`accent`,style:{border:`1px solid ${A.surfaceInfo}`,backgroundColor:A.surfaceAccentMinor,color:A.surfaceInfo},children:(0,G.jsx)(T,{})}),(0,G.jsx)(v,{size:e,view:`accent`,style:{border:`1px solid ${A.surfaceInfo}`,backgroundColor:A.surfaceAccentMinor,color:A.surfaceInfo},children:(0,G.jsx)(T,{})})]}),collapsedFooterContent:({buttonSize:e})=>(0,G.jsx)(v,{size:e,view:`accent`,style:{border:`1px solid ${A.surfaceInfo}`,backgroundColor:A.surfaceAccentMinor,color:A.surfaceInfo},children:(0,G.jsx)(T,{})})}),(0,G.jsx)(`div`,{style:{flex:1,padding:E.x8,boxShadow:`var(--shadow-down-soft-s, 0px 4px 14px -4px #08080814,0px 1px 4px -1px #0000000A)`,backgroundColor:A.surfaceSolidCard,borderRadius:E.x8},children:(0,G.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`},children:[(0,G.jsx)(f,{style:{marginBottom:E.x8},children:`Контент`}),(0,G.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`},children:[n&&(0,G.jsxs)(h,{style:{marginRight:E.x8},children:[n,`px`]}),(0,G.jsx)(w,{onClick:()=>i(!e),children:`Открыть/Закрыть`})]})]})})]})}},Y=`
    import { useState } from 'react';
    import {
        IconHierarchy,
        IconSearch,
    } from '@daisforge/ui/icons';
    import {
        Box,
        Button,
        Dropdown,
        H2,
        IconButton,
        LeftPanel,
        LeftPanelProps,
        List,
        ListItem,
        SegmentGroup,
        SegmentItem,
        SegmentProvider,
        TextFieldSearch,
        Widget,
    } from '@daisforge/ui';
     import type { LeftPanelSlotSizesProps } from '@daisforge/ui';
     import { br, s } from '@daisforge/ui/constants';
     import styled from 'styled-components';

`,X=d(a)`
  & .cell-content {
    width: 100%;
  }
`,Z={name:`Example`,...L({preCode:Y}),render:()=>{let e=[{label:`label`,value:`label1`},{label:`label`,value:`label2`}],t=[{label:`Основной план`,value:`label1`},{label:`План блока`,value:`label2`},{label:`Персональный план`,value:`label3`},{label:`Журнал публикаций`,value:`label4`}],[n,r]=(0,W.useState)(!1),[s,c]=(0,W.useState)(360),l=(0,W.useRef)(null),u=e=>{r(e),c(e?void 0:360)},d=()=>{u(!1),requestAnimationFrame(()=>{l.current?.focus()})};return(0,G.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:`#f5f5f5`},children:[(0,G.jsx)(B,{maxWidth:360,widthState:[s,c],onToggleCollapse:u,collapseState:[n,r],expandedContent:({buttonSize:n})=>(0,G.jsxs)(H,{$css:{overflow:`hidden`},children:[(0,G.jsx)(H.Header,{title:`Title`,badge:{text:`badge`,size:`s`},$css:{overflow:`hidden`,columnGap:`56px !important`},subTitle:(0,G.jsx)(y,{children:`description`}),bottomBlock:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(o,{defaultSelected:[`item_0`],children:(0,G.jsx)(_,{style:{marginBottom:E.x8},hasBackground:!0,size:n,stretch:!0,children:e.map((e,t)=>(0,G.jsx)(C,{view:`secondary`,value:`item_${t}`,label:`Label ${t+1}`,size:n},`item:${t}`))})}),(0,G.jsxs)(`div`,{style:{display:`flex`,gap:E.x4},children:[(0,G.jsx)(I,{size:n,ref:l}),(0,G.jsx)(v,{size:n,view:`secondary`,style:{aspectRatio:`1 / 1`},children:(0,G.jsx)(T,{})}),(0,G.jsx)(v,{size:n,view:`secondary`,style:{aspectRatio:`1 / 1`},children:(0,G.jsx)(T,{})})]})]})}),(0,G.jsx)(H.Content,{children:(0,G.jsx)(m,{children:t.map((e,t)=>(0,G.jsx)(X,{children:(0,G.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,flexGrow:1},children:[(0,G.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,G.jsx)(P,{variant:`BodyM`,children:`Текст`}),(0,G.jsx)(ie,{size:`s`,view:`default`,children:(0,G.jsx)(se,{size:`xs`})})]}),(0,G.jsx)(p,{size:`s`,view:`clear`,stretching:`filled`,children:(0,G.jsx)(i,{type:`arrow`,title:`Короткий текст тут`,children:(0,G.jsx)(m,{view:`default`,size:`s`,variant:`tight`,children:(0,G.jsxs)(a,{children:[`Aaa +`,` `,t%2==0?`aaaaa aaaaaaaaa aaaaaaa aaaaaaaaa`.repeat(10):``]})})})})]})},e.value))})}),(0,G.jsx)(H.Footer,{children:(0,G.jsx)(w,{size:n,view:`secondary`,stretching:`filled`,children:`Какая-то кнопка`})})]}),collapsedContent:({buttonSize:e})=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(v,{size:e,view:`secondary`,onClick:d,children:(0,G.jsx)(oe,{})}),(0,G.jsx)(v,{size:e,view:`secondary`,children:(0,G.jsx)(T,{})}),(0,G.jsx)(v,{size:e,view:`secondary`,children:(0,G.jsx)(T,{})}),(0,G.jsx)(te,{items:t,portal:`document`,children:(0,G.jsx)(v,{size:e,view:`secondary`,children:(0,G.jsx)(ce,{})})})]}),collapsedFooterContent:({buttonSize:e})=>(0,G.jsx)(v,{size:e,view:`secondary`,children:(0,G.jsx)(T,{})})}),(0,G.jsx)(`div`,{style:{flex:1,padding:E.x8,boxShadow:`var(--shadow-down-soft-s, 0px 4px 14px -4px #08080814,0px 1px 4px -1px #0000000A)`,backgroundColor:A.surfaceSolidCard,borderRadius:E.x8},children:(0,G.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`},children:[(0,G.jsx)(f,{style:{marginBottom:E.x8},children:`Контент`}),(0,G.jsx)(w,{onClick:()=>u(!n),children:`Открыть/Закрыть`})]})})]})}},Q=[`LeftPanelSlots`,`LeftPanelExample`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'LeftPanel со слотами',
  ...storySourceDoc({
    preCode: preCodeSlots
  }),
  render: () => {
    // Состояние отвечает за открытие/закрытие панели
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [width, setWidth] = useState<number | undefined>(360);

    // Вызывается при переключении панели
    const handleToggle = (next: boolean) => {
      setIsCollapsed(next);
      if (next) {
        setWidth(undefined);
      } else {
        setWidth(360);
      }
    };

    // Вызывается для получения изменений ширины
    const handleResize = (width: number) => {
      setWidth(width);
    };
    return <div style={{
      height: '100vh',
      padding: '20px',
      display: 'flex',
      backgroundColor: '#f5f5f5'
    }}>
        <LeftPanel
      // Максимальная ширина
      maxWidth={360}
      // State для управления ширины
      widthState={[width, setWidth]}
      // Коллбэк, вызывается при смене состояния
      onResize={handleResize}
      // Коллбэк, вызывается при смене состояния
      onToggleCollapse={handleToggle}
      // Управление состоянием панели
      collapseState={[isCollapsed, setIsCollapsed]}
      // Slot для раскрытой панели (рекомендуется использовать widget)
      expandedContent={<Widget $css={{
        overflow: 'hidden'
      }}>
              {/* Заголовок виджета */}
              <Widget.Header title="Title" $css={{
          overflow: 'hidden'
        }} bottomBlock={<Box style={{
          padding: s.x8,
          borderRadius: br.s,
          border: \`1px solid \${surfaceInfo}\`,
          color: surfaceInfo,
          backgroundColor: surfaceAccentMinor
        }}>
                    <BodyS>Widget.Header bottomBlock</BodyS>
                  </Box>} />
              {/* Основной контент со скроллом */}
              <Widget.Content>
                <Box style={{
            padding: s.x8,
            borderRadius: br.s,
            border: \`1px solid \${surfaceInfo}\`,
            color: surfaceInfo,
            backgroundColor: surfaceAccentMinor,
            height: '800px'
          }}>
                  <BodyS>Widget.Content</BodyS>
                </Box>
              </Widget.Content>
              {/* Нижняя часть виджета */}
              <Widget.Footer>
                <Box style={{
            padding: s.x8,
            borderRadius: br.s,
            border: \`1px solid \${surfaceInfo}\`,
            color: surfaceInfo,
            width: '100%',
            backgroundColor: surfaceAccentMinor
          }}>
                  <BodyS>Widget.Footer</BodyS>
                </Box>
              </Widget.Footer>
            </Widget>}
      // Контент в свернутом состоянии
      collapsedContent={({
        buttonSize
      }: LeftPanelSlotSizesProps) => <>
              <IconButton size={buttonSize} view="accent" style={{
          border: \`1px solid \${surfaceInfo}\`,
          backgroundColor: surfaceAccentMinor,
          color: surfaceInfo
        }}>
                <IconGroupOutline />
              </IconButton>
              <IconButton size={buttonSize} view="accent" style={{
          border: \`1px solid \${surfaceInfo}\`,
          backgroundColor: surfaceAccentMinor,
          color: surfaceInfo
        }}>
                <IconGroupOutline />
              </IconButton>
              <IconButton size={buttonSize} view="accent" style={{
          border: \`1px solid \${surfaceInfo}\`,
          backgroundColor: surfaceAccentMinor,
          color: surfaceInfo
        }}>
                <IconGroupOutline />
              </IconButton>
            </>}
      // Нижняя часть в свернутом состоянии
      collapsedFooterContent={({
        buttonSize
      }: LeftPanelSlotSizesProps) => <IconButton size={buttonSize} view="accent" style={{
        border: \`1px solid \${surfaceInfo}\`,
        backgroundColor: surfaceAccentMinor,
        color: surfaceInfo
      }}>
              <IconGroupOutline />
            </IconButton>} />
        <div style={{
        flex: 1,
        padding: s.x8,
        boxShadow: 'var(--shadow-down-soft-s, 0px 4px 14px -4px #08080814,0px 1px 4px -1px #0000000A)',
        backgroundColor: surfaceSolidCard,
        borderRadius: s.x8
      }}>
          <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
            <H2 style={{
            marginBottom: s.x8
          }}>Контент</H2>
            {/* Кнопка управления панелью */}
            <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
              {width && <H4 style={{
              marginRight: s.x8
            }}>{width}px</H4>}
              <Button onClick={() => handleToggle(!isCollapsed)}>
                Открыть/Закрыть
              </Button>
            </div>
          </div>
        </div>
      </div>;
  }
}`,...J.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Example',
  ...storySourceDoc({
    preCode: preCodeExample
  }),
  render: () => {
    // Данные для кнопок
    const items = [{
      label: 'label',
      value: 'label1'
    }, {
      label: 'label',
      value: 'label2'
    }];

    // Данные для списка
    const contentItems = [{
      label: 'Основной план',
      value: 'label1'
    }, {
      label: 'План блока',
      value: 'label2'
    }, {
      label: 'Персональный план',
      value: 'label3'
    }, {
      label: 'Журнал публикаций',
      value: 'label4'
    }];

    // Состояние отвечает за открытие/закрытие панели
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [width, setWidth] = useState<number | undefined>(360);

    // Реф для поля поиска
    const searchRef = useRef<HTMLInputElement>(null);

    // Вызывается при переключении панели
    const handleToggle = (next: boolean) => {
      setIsCollapsed(next);
      if (next) {
        setWidth(undefined);
      } else {
        setWidth(360);
      }
    };

    // Открывает панель и фокусирует поле поиска
    const handleSearchClick = () => {
      handleToggle(false);
      requestAnimationFrame(() => {
        searchRef.current?.focus();
      });
    };
    return <div style={{
      height: '100vh',
      padding: '20px',
      display: 'flex',
      backgroundColor: '#f5f5f5'
    }}>
        <LeftPanel
      // Максимальная ширина
      maxWidth={360} widthState={[width, setWidth]}
      // Коллбэк, вызывается при смене состояния
      onToggleCollapse={handleToggle}
      // Управление состоянием панели
      collapseState={[isCollapsed, setIsCollapsed]}
      // Slot для раскрытой панели (рекомендуется использовать widget)
      expandedContent={({
        buttonSize
      }: LeftPanelSlotSizesProps) => <Widget $css={{
        overflow: 'hidden'
      }}>
              <Widget.Header title="Title" badge={{
          text: 'badge',
          size: 's'
        }} $css={{
          overflow: 'hidden',
          columnGap: '56px !important'
        }} subTitle={<BodyS>description</BodyS>} bottomBlock={<>
                    {/* Группа переключателей */}
                    <SegmentProvider defaultSelected={['item_0']}>
                      <SegmentGroup style={{
              marginBottom: s.x8
            }} hasBackground size={buttonSize} stretch>
                        {items.map((_, i) => <SegmentItem view="secondary"
              // eslint-disable-next-line @eslint-react/no-array-index-key
              key={\`item:\${i}\`} value={\`item_\${i}\`} label={\`Label \${i + 1}\`} size={buttonSize} />)}
                      </SegmentGroup>
                    </SegmentProvider>

                    <div style={{
            display: 'flex',
            gap: s.x4
          }}>
                      {/* Поле поиска и кнопки */}
                      <TextFieldSearch size={buttonSize} ref={searchRef} />
                      <IconButton size={buttonSize} view="secondary" style={{
              aspectRatio: '1 / 1'
            }}>
                        <IconGroupOutline />
                      </IconButton>
                      <IconButton size={buttonSize} view="secondary" style={{
              aspectRatio: '1 / 1'
            }}>
                        <IconGroupOutline />
                      </IconButton>
                    </div>
                  </>} />
              {/* Основной список */}
              <Widget.Content>
                <List>
                  {contentItems.map((item, index) => <FullWidthListItem key={item.value}>
                      <div style={{
                display: 'flex',
                flexDirection: 'column',
                flexGrow: 1
              }}>
                        <div style={{
                  display: 'flex',
                  justifyContent: 'space-between'
                }}>
                          <Typography variant="BodyM">Текст</Typography>
                          <EmbedIconButton size="s" view="default">
                            <IconPinFill size="xs" />
                          </EmbedIconButton>
                        </div>
                        <Accordion size="s" view="clear" stretching="filled">
                          <AccordionItem type="arrow" title="Короткий текст тут">
                            <List view="default" size="s" variant="tight">
                              <ListItem>
                                Aaa +{' '}
                                {index % 2 === 0 ? 'aaaaa aaaaaaaaa aaaaaaa aaaaaaaaa'.repeat(10) : ''}
                              </ListItem>
                            </List>
                          </AccordionItem>
                        </Accordion>
                      </div>
                    </FullWidthListItem>)}
                </List>
              </Widget.Content>
              {/* Нижняя часть виджета */}
              <Widget.Footer>
                <Button size={buttonSize} view="secondary" stretching="filled">
                  Какая-то кнопка
                </Button>
              </Widget.Footer>
            </Widget>}
      // Slot для контента закрытой панели
      collapsedContent={({
        buttonSize
      }: LeftPanelSlotSizesProps) => <>
              <IconButton size={buttonSize} view="secondary" onClick={handleSearchClick}>
                <IconSearch />
              </IconButton>
              <IconButton size={buttonSize} view="secondary">
                <IconGroupOutline />
              </IconButton>
              <IconButton size={buttonSize} view="secondary">
                <IconGroupOutline />
              </IconButton>
              <Dropdown items={contentItems} portal="document">
                <IconButton size={buttonSize} view="secondary">
                  <IconHierarchy />
                </IconButton>
              </Dropdown>
            </>}
      //   Slot для ниженй части закрытой панели
      collapsedFooterContent={({
        buttonSize
      }: LeftPanelSlotSizesProps) => <IconButton size={buttonSize} view="secondary">
              <IconGroupOutline />
            </IconButton>} />
        <div style={{
        flex: 1,
        padding: s.x8,
        boxShadow: 'var(--shadow-down-soft-s, 0px 4px 14px -4px #08080814,0px 1px 4px -1px #0000000A)',
        backgroundColor: surfaceSolidCard,
        borderRadius: s.x8
      }}>
          <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
            <H2 style={{
            marginBottom: s.x8
          }}>Контент</H2>
            {/* Кнопка управления панелью */}
            <Button onClick={() => handleToggle(!isCollapsed)}>
              Открыть/Закрыть
            </Button>
          </div>
        </div>
      </div>;
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,U as t};