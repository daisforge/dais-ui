import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Lo as i,Ro as a,fa as o,nl as ee,pa as s,rl as c}from"./vendor-BW9MNfFy.js";import{a as l,o as u}from"./styled-components-Bjgjcwps.js";import{C as d,w as f}from"./@sddsjs/sdds_finai-CKJNr741.js";import{A as p,Gr as m,H as h,Ht as g,Jn as te,Na as _,Pa as ne,Qr as v,V as y,Vt as b,Wr as x,Xn as S,Zn as re,ai as C,gi as ie,hi as ae,k as oe,mi as se,si as ce}from"./@salutejs/sdds-finai-kbLcfHy0.js";import{Vd as le,hA as w,rb as T,rk as E}from"./@salutejs/plasma-icons-CbvY0Td7.js";import{n as D}from"./icons-CgGdryk1.js";import{f as O,o as k,u as A}from"./constants-BE2HiUrz.js";import"./color-C4YDvKZV.js";import{n as j,t as M}from"./Box-eVwSWqfh.js";import{c as N,s as P}from"./Typography-D3V3S-vc.js";import{n as F,t as I}from"./TextField-DsFxiITo.js";import{n as L,t as R}from"./storySourceDoc-CZAtbknf.js";import{n as z,t as B}from"./LeftPanel-BHtGXhF1.js";import{n as V,t as H}from"./Widget-C1vAx0vA.js";var U=t({LeftPanelExample:()=>Z,LeftPanelSlots:()=>J,__namedExportsOrder:()=>Q,default:()=>K}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{R(),g(),a(),j(),ne(),ie(),p(),m(),z(),h(),s(),re(),c(),F(),se(),N(),V(),k(),D(),f(),W=n(),l(),G=r(),K={title:`Композиции/LeftPanel`,tags:[`!autodocs`],parameters:{docs:{toc:!0},layout:`fullscreen`},component:B},q=`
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
`,J={name:`LeftPanel со слотами`,...L({preCode:q}),render:()=>{let[e,t]=(0,W.useState)(!1),[n,r]=(0,W.useState)(360),i=e=>{t(e),r(e?void 0:360)};return(0,G.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:`#f5f5f5`},children:[(0,G.jsx)(B,{maxWidth:360,widthState:[n,r],onResize:e=>{r(e)},onToggleCollapse:i,collapseState:[e,t],expandedContent:(0,G.jsxs)(H,{$css:{overflow:`hidden`},children:[(0,G.jsx)(H.Header,{title:`Title`,$css:{overflow:`hidden`},bottomBlock:(0,G.jsx)(M,{style:{padding:O.x8,borderRadius:A.s,border:`1px solid ${d.surfaceInfo}`,color:d.surfaceInfo,backgroundColor:d.surfaceAccentMinor},children:(0,G.jsx)(v,{children:`Widget.Header bottomBlock`})})}),(0,G.jsx)(H.Content,{children:(0,G.jsx)(M,{style:{padding:O.x8,borderRadius:A.s,border:`1px solid ${d.surfaceInfo}`,color:d.surfaceInfo,backgroundColor:d.surfaceAccentMinor,height:`800px`},children:(0,G.jsx)(v,{children:`Widget.Content`})})}),(0,G.jsx)(H.Footer,{children:(0,G.jsx)(M,{style:{padding:O.x8,borderRadius:A.s,border:`1px solid ${d.surfaceInfo}`,color:d.surfaceInfo,width:`100%`,backgroundColor:d.surfaceAccentMinor},children:(0,G.jsx)(v,{children:`Widget.Footer`})})})]}),collapsedContent:({buttonSize:e})=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(x,{size:e,view:`accent`,style:{border:`1px solid ${d.surfaceInfo}`,backgroundColor:d.surfaceAccentMinor,color:d.surfaceInfo},children:(0,G.jsx)(w,{})}),(0,G.jsx)(x,{size:e,view:`accent`,style:{border:`1px solid ${d.surfaceInfo}`,backgroundColor:d.surfaceAccentMinor,color:d.surfaceInfo},children:(0,G.jsx)(w,{})}),(0,G.jsx)(x,{size:e,view:`accent`,style:{border:`1px solid ${d.surfaceInfo}`,backgroundColor:d.surfaceAccentMinor,color:d.surfaceInfo},children:(0,G.jsx)(w,{})})]}),collapsedFooterContent:({buttonSize:e})=>(0,G.jsx)(x,{size:e,view:`accent`,style:{border:`1px solid ${d.surfaceInfo}`,backgroundColor:d.surfaceAccentMinor,color:d.surfaceInfo},children:(0,G.jsx)(w,{})})}),(0,G.jsx)(`div`,{style:{flex:1,padding:O.x8,boxShadow:`var(--shadow-down-soft-s, 0px 4px 14px -4px #08080814,0px 1px 4px -1px #0000000A)`,backgroundColor:d.surfaceSolidCard,borderRadius:O.x8},children:(0,G.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`},children:[(0,G.jsx)(C,{style:{marginBottom:O.x8},children:`Контент`}),(0,G.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`},children:[n&&(0,G.jsxs)(ce,{style:{marginRight:O.x8},children:[n,`px`]}),(0,G.jsx)(_,{onClick:()=>i(!e),children:`Открыть/Закрыть`})]})]})})]})}},Y=`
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

`,X=u(o)`
  & .cell-content {
    width: 100%;
  }
`,Z={name:`Example`,...L({preCode:Y}),render:()=>{let e=[{label:`label`,value:`label1`},{label:`label`,value:`label2`}],t=[{label:`Основной план`,value:`label1`},{label:`План блока`,value:`label2`},{label:`Персональный план`,value:`label3`},{label:`Журнал публикаций`,value:`label4`}],[n,r]=(0,W.useState)(!1),[a,s]=(0,W.useState)(360),c=(0,W.useRef)(null),l=e=>{r(e),s(e?void 0:360)},u=()=>{l(!1),requestAnimationFrame(()=>{c.current?.focus()})};return(0,G.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:`#f5f5f5`},children:[(0,G.jsx)(B,{maxWidth:360,widthState:[a,s],onToggleCollapse:l,collapseState:[n,r],expandedContent:({buttonSize:n})=>(0,G.jsxs)(H,{$css:{overflow:`hidden`},children:[(0,G.jsx)(H.Header,{title:`Title`,badge:{text:`badge`,size:`s`},$css:{overflow:`hidden`,columnGap:`56px !important`},subTitle:(0,G.jsx)(v,{children:`description`}),bottomBlock:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(ee,{defaultSelected:[`item_0`],children:(0,G.jsx)(te,{style:{marginBottom:O.x8},hasBackground:!0,size:n,stretch:!0,children:e.map((e,t)=>(0,G.jsx)(S,{view:`secondary`,value:`item_${t}`,label:`Label ${t+1}`,size:n},`item:${t}`))})}),(0,G.jsxs)(`div`,{style:{display:`flex`,gap:O.x4},children:[(0,G.jsx)(I,{size:n,ref:c}),(0,G.jsx)(x,{size:n,view:`secondary`,style:{aspectRatio:`1 / 1`},children:(0,G.jsx)(w,{})}),(0,G.jsx)(x,{size:n,view:`secondary`,style:{aspectRatio:`1 / 1`},children:(0,G.jsx)(w,{})})]})]})}),(0,G.jsx)(H.Content,{children:(0,G.jsx)(y,{children:t.map((e,t)=>(0,G.jsx)(X,{children:(0,G.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,flexGrow:1},children:[(0,G.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,G.jsx)(P,{variant:`BodyM`,children:`Текст`}),(0,G.jsx)(oe,{size:`s`,view:`default`,children:(0,G.jsx)(T,{size:`xs`})})]}),(0,G.jsx)(b,{size:`s`,view:`clear`,stretching:`filled`,children:(0,G.jsx)(i,{type:`arrow`,title:`Короткий текст тут`,children:(0,G.jsx)(y,{view:`default`,size:`s`,variant:`tight`,children:(0,G.jsxs)(o,{children:[`Aaa +`,` `,t%2==0?`aaaaa aaaaaaaaa aaaaaaa aaaaaaaaa`.repeat(10):``]})})})})]})},e.value))})}),(0,G.jsx)(H.Footer,{children:(0,G.jsx)(_,{size:n,view:`secondary`,stretching:`filled`,children:`Какая-то кнопка`})})]}),collapsedContent:({buttonSize:e})=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(x,{size:e,view:`secondary`,onClick:u,children:(0,G.jsx)(le,{})}),(0,G.jsx)(x,{size:e,view:`secondary`,children:(0,G.jsx)(w,{})}),(0,G.jsx)(x,{size:e,view:`secondary`,children:(0,G.jsx)(w,{})}),(0,G.jsx)(ae,{items:t,portal:`document`,children:(0,G.jsx)(x,{size:e,view:`secondary`,children:(0,G.jsx)(E,{})})})]}),collapsedFooterContent:({buttonSize:e})=>(0,G.jsx)(x,{size:e,view:`secondary`,children:(0,G.jsx)(w,{})})}),(0,G.jsx)(`div`,{style:{flex:1,padding:O.x8,boxShadow:`var(--shadow-down-soft-s, 0px 4px 14px -4px #08080814,0px 1px 4px -1px #0000000A)`,backgroundColor:d.surfaceSolidCard,borderRadius:O.x8},children:(0,G.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`},children:[(0,G.jsx)(C,{style:{marginBottom:O.x8},children:`Контент`}),(0,G.jsx)(_,{onClick:()=>l(!n),children:`Открыть/Закрыть`})]})})]})}},Q=[`LeftPanelSlots`,`LeftPanelExample`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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