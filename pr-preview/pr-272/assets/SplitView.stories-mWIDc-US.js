import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{a as s,o as c}from"./styled-components-CTV80WJk.js";import{C as l,w as u}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as d,Ba as f,Br as p,Na as m,Pa as h,Vr as g,_n as _,aa as v,bn as y,hn as b,ia as x,ka as S,ma as ee,pa as te,ti as C,ui as w,xn as T,za as E}from"./@salutejs/sdds-finai-DwTdXJ_r.js";import{_V as D,hV as O,xy as k}from"./@salutejs/plasma-icons-BBsFzns9.js";import{n as A}from"./icons-Bixa9zGV.js";import{c as j,m as M}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{Vt as N,p as P}from"./utils-7488CHyu.js";import{n as F,t as I}from"./Table-CoF9y5SG.js";import{n as L,t as R}from"./getFuncAsString-Bt_8KaIq.js";import{n as z,t as B}from"./storySourceDoc-CZAtbknf.js";import{n as V,t as H}from"./Widget-n3-nOc_6.js";import{n as U,t as W}from"./SplitView-DVNitwbs.js";var ne=n({SplitViewStory:()=>X,SplitViewWithTabsStory:()=>Z,__namedExportsOrder:()=>Q,default:()=>Y});function G({rows:e,setOpenedTask:t}){let n=(0,K.useMemo)(()=>[{key:`id`,name:`id`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,q.jsx)(I,{tableConfig:{containerStyle:{height:700},onCellClick({row:e}){t(e)}},columnConfig:n,rows:e})}var K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{a(),L(),B(),f(),h(),d(),ee(),v(),g(),U(),F(),_(),T(),w(),V(),j(),A(),u(),P(),K=t(r(),1),s(),q=i(),J=c.div`
  position: sticky;
  top: 0;
  height: 72px;
  padding-top: 16px;
  margin-top: -16px;
  background-color: teal;
  z-index: 1;
`,Y={title:`Layout Organisms/SplitView`,parameters:{docs:{toc:!0}},tags:[`!autodocs`],component:W},X={name:`SplitView`,...z({previewSource:`shown`,preCode:`
import { createRows, type Row } from './tableData';
import {
  Avatar,
  SplitView,
  backgroundPrimary,
  Badge,
  Button,
  ColumnConfig,
  Flow,
  H2,
  IconButton,
  s,
  Table,
  Widget,
} from '@daisforge/ui';
import { IconChevronLeft, IconChevronRight } from '@daisforge/ui/icons';
import type { SplitViewSlotSizesProps } from '@daisforge/ui';
import { useBreakpoint } from '@ui-kit/utils';
import React, { useMemo, useState } from 'react';


${R(`packages/storybook/src/stories/SplitView/SplitView.stories.tsx`,`SplitViewTableComponent`)}


    `}),render:()=>{let[e]=(0,K.useState)(o),[t,n]=(0,K.useState)(null),[r,i]=(0,K.useState)(!1),[a,s]=(0,K.useState)(!1),{down:c}=N(),u=c(`xl`)?530:void 0,d=e=>{n(e),i(!0)},f=()=>{s(e=>!e)},h=()=>{s(!1),i(!1),setTimeout(()=>{n(null)},300)};return(0,q.jsxs)(`div`,{style:{backgroundColor:l.backgroundPrimary},children:[(0,q.jsx)(J,{children:`Header FinAI`}),(0,q.jsx)(W,{$css:{marginInline:-16,paddingLeft:16},mainContent:(0,q.jsxs)(`div`,{style:{paddingBlock:M.x12},children:[(0,q.jsx)(C,{style:{paddingBlock:M.x8},children:`Основной контент`}),(0,q.jsx)(G,{rows:e,setOpenedTask:d})]}),sidebar:{isOpened:r,isFullScreened:a,minWidthPx:u,paddingLeftOnClosed:16,content:({avatarSize:e})=>(0,q.jsxs)(H,{containerType:a?`modal`:`splitView`,children:[(0,q.jsx)(H.Header,{onClose:h,fullScreened:a,toggleFullScreened:f,title:`Обработка документов по ${t?.id}`,titleLeftSlot:(0,q.jsx)(E,{size:e,name:t?.task??``}),rightBlock:(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(H.IconButtonDots,{size:`xs`,iconSize:`xs`,iconOrientation:`vertical`,dropdownProps:{items:[{label:`label 1`,value:`1`},{label:`label 2`,value:`2`}]}}),(0,q.jsx)(H.Divider,{}),(0,q.jsxs)(x,{mainAxisGap:M.x2,children:[(0,q.jsx)(p,{view:`secondary`,size:`xs`,children:(0,q.jsx)(D,{size:`xs`})}),(0,q.jsx)(p,{view:`secondary`,size:`xs`,children:(0,q.jsx)(O,{size:`xs`})})]})]}),badge:{text:`Бейдж`},bottomBlock:(0,q.jsxs)(`div`,{style:{display:`flex`,gap:M.x2},children:[(0,q.jsx)(m,{size:`s`,transparent:!0,view:`accent`,text:`В работе`}),(0,q.jsx)(m,{size:`s`,transparent:!0,view:`negative`,text:`2-й раз`})]})}),(0,q.jsx)(H.Content,{children:(0,q.jsx)(`div`,{style:{height:`2000px`,backgroundColor:`goldenrod`},children:(0,q.jsx)(`span`,{style:{position:`absolute`,right:0,width:`4px`,backgroundColor:`teal`}})})}),(0,q.jsx)(H.Footer,{leftBlock:(0,q.jsxs)(x,{mainAxisGap:M.x4,children:[(0,q.jsx)(S,{text:`Кнопка 1`,size:`xs`,view:`secondary`}),(0,q.jsx)(H.IconButtonDots,{size:`xs`})]}),rightBlock:(0,q.jsxs)(x,{mainAxisGap:M.x4,children:[(0,q.jsx)(S,{text:`Кнопка`,size:`xs`,view:`secondary`}),(0,q.jsx)(S,{text:`Главная кнопка`,size:`xs`,view:`accent`})]})})]})}})]})}},Z={name:`SplitView + Tabs Icon Vertical`,...z({previewSource:`shown`,preCode:`
import { createRows, type Row } from './tableData';
import {
  Avatar,
  SplitView,
  backgroundPrimary,
  Badge,
  Button,
  ColumnConfig,
  Divider,
  Flow,
  H2,
  IconButton,
  IconTabItem,
  s,
  Table,
  Tabs,
  Widget,
} from '@daisforge/ui';
import { IconChevronLeft, IconChevronRight, IconPlasma } from '@daisforge/ui/icons';
import type { SplitViewSlotSizesProps } from '@daisforge/ui';
import { useBreakpoint } from '@ui-kit/utils';
import React, { useMemo, useState } from 'react';


${R(`packages/storybook/src/stories/SplitView/SplitView.stories.tsx`,`SplitViewTableComponent`)}


    `}),render:()=>{let[e]=(0,K.useState)(o),[t,n]=(0,K.useState)(null),[r,i]=(0,K.useState)(!1),[a,s]=(0,K.useState)(!1),[c,u]=(0,K.useState)(0),{down:d}=N(),f=d(`xl`)?530:void 0,h=[0,1,2,3,4],g=e=>{n(e),i(!0)},_=()=>{s(e=>!e)},v=()=>{s(!1),i(!1),setTimeout(()=>{n(null)},300)};return(0,q.jsxs)(`div`,{style:{backgroundColor:l.backgroundPrimary},children:[(0,q.jsx)(J,{children:`Header FinAI`}),(0,q.jsx)(W,{$css:{marginInline:-16,paddingLeft:16},mainContent:(0,q.jsxs)(`div`,{style:{paddingBlock:M.x12},children:[(0,q.jsx)(C,{style:{paddingBlock:M.x8},children:`Основной контент`}),(0,q.jsx)(G,{rows:e,setOpenedTask:g})]}),sidebar:{isOpened:r,isFullScreened:a,minWidthPx:f,paddingLeftOnClosed:16,content:({avatarSize:e})=>(0,q.jsxs)(`div`,{style:{display:`flex`,height:`100%`},children:[(0,q.jsx)(y,{orientation:`vertical`,size:`s`,view:`divider`,style:{alignSelf:`flex-start`,paddingTop:M.x8},children:h.map((e,t)=>(0,q.jsx)(b,{selected:t===c,onClick:()=>u(t),orientation:`vertical`,view:`divider`,size:`s`,tabIndex:0,style:{padding:`${M.x4} 10px ${M.x3} 10px`},children:(0,q.jsx)(k,{color:`inherit`})},`tab:${e}`))}),(0,q.jsx)(te,{orientation:`vertical`}),(0,q.jsxs)(H,{containerType:a?`modal`:`splitView`,style:{flex:1,minWidth:0},children:[(0,q.jsx)(H.Header,{onClose:v,fullScreened:a,toggleFullScreened:_,title:`Обработка документов по ${t?.id}`,titleLeftSlot:(0,q.jsx)(E,{size:e,name:t?.task??``}),rightBlock:(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(H.IconButtonDots,{size:`xs`,iconSize:`xs`,iconOrientation:`vertical`,dropdownProps:{items:[{label:`label 1`,value:`1`},{label:`label 2`,value:`2`}]}}),(0,q.jsx)(H.Divider,{}),(0,q.jsxs)(x,{mainAxisGap:M.x2,children:[(0,q.jsx)(p,{view:`secondary`,size:`xs`,children:(0,q.jsx)(D,{size:`xs`})}),(0,q.jsx)(p,{view:`secondary`,size:`xs`,children:(0,q.jsx)(O,{size:`xs`})})]})]}),badge:{text:`Бейдж`},bottomBlock:(0,q.jsxs)(`div`,{style:{display:`flex`,gap:M.x2},children:[(0,q.jsx)(m,{size:`s`,transparent:!0,view:`accent`,text:`В работе`}),(0,q.jsx)(m,{size:`s`,transparent:!0,view:`negative`,text:`2-й раз`})]})}),(0,q.jsx)(H.Content,{children:(0,q.jsxs)(`div`,{style:{height:`2000px`,backgroundColor:`goldenrod`},children:[`Кастомный слот — Tab `,c+1]})}),(0,q.jsx)(H.Footer,{leftBlock:(0,q.jsxs)(x,{mainAxisGap:M.x4,children:[(0,q.jsx)(S,{text:`Кнопка 1`,size:`xs`,view:`secondary`}),(0,q.jsx)(H.IconButtonDots,{size:`xs`})]}),rightBlock:(0,q.jsxs)(x,{mainAxisGap:M.x4,children:[(0,q.jsx)(S,{text:`Кнопка`,size:`xs`,view:`secondary`}),(0,q.jsx)(S,{text:`Главная кнопка`,size:`xs`,view:`accent`})]})})]})]})}})]})}},Q=[`SplitViewStory`,`SplitViewWithTabsStory`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'SplitView',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode: \`
import { createRows, type Row } from './tableData';
import {
  Avatar,
  SplitView,
  backgroundPrimary,
  Badge,
  Button,
  ColumnConfig,
  Flow,
  H2,
  IconButton,
  s,
  Table,
  Widget,
} from '@daisforge/ui';
import { IconChevronLeft, IconChevronRight } from '@daisforge/ui/icons';
import type { SplitViewSlotSizesProps } from '@daisforge/ui';
import { useBreakpoint } from '@ui-kit/utils';
import React, { useMemo, useState } from 'react';


\${getFuncAsString('packages/storybook/src/stories/SplitView/SplitView.stories.tsx', 'SplitViewTableComponent')}


    \`
  }),
  render: () => {
    const [rows] = useState(createRows);
    const [openedTask, setOpenedTask] = useState<Row | null>(null);
    const [sidebarIsOpened, setSidebarIsOpened] = useState(false);
    const [sidebarIsFullScreened, setSidebarIsFullScreened] = useState(false);
    const {
      down
    } = useBreakpoint();
    const sidebarMinWidthPx = down('xl') ? 530 : undefined;
    const openTaskSidebar = (row: Row) => {
      setOpenedTask(row);
      setSidebarIsOpened(true);
    };
    const toggleFullScreen = () => {
      setSidebarIsFullScreened(prev => !prev);
    };
    const onSidebarEsc = () => {
      setSidebarIsFullScreened(false);
      setSidebarIsOpened(false);
      setTimeout(() => {
        setOpenedTask(null);
      }, 300);
    };
    return <div style={{
      backgroundColor: backgroundPrimary
    }}>
        <StoryHeader>Header FinAI</StoryHeader>

        <SplitView
      // стилизация для примера
      $css={{
        marginInline: -16,
        paddingLeft: 16
      }} mainContent={<div style={{
        paddingBlock: s.x12
      }}>
              <H2 style={{
          paddingBlock: s.x8
        }}>Основной контент</H2>
              <SplitViewTableComponent rows={rows} setOpenedTask={openTaskSidebar} />
            </div>} sidebar={{
        isOpened: sidebarIsOpened,
        isFullScreened: sidebarIsFullScreened,
        minWidthPx: sidebarMinWidthPx,
        // стилизация для примера
        paddingLeftOnClosed: 16,
        content: ({
          avatarSize
        }: SplitViewSlotSizesProps) => <Widget containerType={sidebarIsFullScreened ? 'modal' : 'splitView'}>
                <Widget.Header onClose={onSidebarEsc} fullScreened={sidebarIsFullScreened} toggleFullScreened={toggleFullScreen} title={\`Обработка документов по \${openedTask?.id}\`} titleLeftSlot={<Avatar size={avatarSize} name={openedTask?.task ?? ''} />} rightBlock={<>
                      <Widget.IconButtonDots size="xs" iconSize="xs" iconOrientation="vertical" dropdownProps={{
              items: [{
                label: 'label 1',
                value: '1'
              }, {
                label: 'label 2',
                value: '2'
              }]
            }} />
                      <Widget.Divider />
                      <Flow mainAxisGap={s.x2}>
                        <IconButton view="secondary" size="xs">
                          <IconChevronLeft size="xs" />
                        </IconButton>
                        <IconButton view="secondary" size="xs">
                          <IconChevronRight size="xs" />
                        </IconButton>
                      </Flow>
                    </>} badge={{
            text: 'Бейдж'
          }} bottomBlock={<div style={{
            display: 'flex',
            gap: s.x2
          }}>
                      <Badge size="s" transparent view="accent" text="В работе" />
                      <Badge size="s" transparent view="negative" text="2-й раз" />
                    </div>} />

                <Widget.Content>
                  <div style={{
              height: '2000px',
              backgroundColor: 'goldenrod'
            }}>
                    <span style={{
                position: 'absolute',
                right: 0,
                width: '4px',
                backgroundColor: 'teal'
              }} />
                  </div>
                </Widget.Content>

                <Widget.Footer leftBlock={<Flow mainAxisGap={s.x4}>
                      <Button text="Кнопка 1" size="xs" view="secondary" />
                      <Widget.IconButtonDots size="xs" />
                    </Flow>} rightBlock={<Flow mainAxisGap={s.x4}>
                      <Button text="Кнопка" size="xs" view="secondary" />
                      <Button text="Главная кнопка" size="xs" view="accent" />
                    </Flow>} />
              </Widget>
      }} />
      </div>;
  }
}`,...X.parameters?.docs?.source},description:{story:`Кликните на любую ячейку таблицы для открытия SplitView.

#####ℹ️ Для просмотра примера нажми \`Show code\`.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'SplitView + Tabs Icon Vertical',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode: \`
import { createRows, type Row } from './tableData';
import {
  Avatar,
  SplitView,
  backgroundPrimary,
  Badge,
  Button,
  ColumnConfig,
  Divider,
  Flow,
  H2,
  IconButton,
  IconTabItem,
  s,
  Table,
  Tabs,
  Widget,
} from '@daisforge/ui';
import { IconChevronLeft, IconChevronRight, IconPlasma } from '@daisforge/ui/icons';
import type { SplitViewSlotSizesProps } from '@daisforge/ui';
import { useBreakpoint } from '@ui-kit/utils';
import React, { useMemo, useState } from 'react';


\${getFuncAsString('packages/storybook/src/stories/SplitView/SplitView.stories.tsx', 'SplitViewTableComponent')}


    \`
  }),
  render: () => {
    const [rows] = useState(createRows);
    const [openedTask, setOpenedTask] = useState<Row | null>(null);
    const [sidebarIsOpened, setSidebarIsOpened] = useState(false);
    const [sidebarIsFullScreened, setSidebarIsFullScreened] = useState(false);
    const [activeTab, setActiveTab] = useState(0);
    const {
      down
    } = useBreakpoint();
    const sidebarMinWidthPx = down('xl') ? 530 : undefined;
    const tabItems = [0, 1, 2, 3, 4];
    const openTaskSidebar = (row: Row) => {
      setOpenedTask(row);
      setSidebarIsOpened(true);
    };
    const toggleFullScreen = () => {
      setSidebarIsFullScreened(prev => !prev);
    };
    const onSidebarEsc = () => {
      setSidebarIsFullScreened(false);
      setSidebarIsOpened(false);
      setTimeout(() => {
        setOpenedTask(null);
      }, 300);
    };
    return <div style={{
      backgroundColor: backgroundPrimary
    }}>
        <StoryHeader>Header FinAI</StoryHeader>

        <SplitView $css={{
        marginInline: -16,
        paddingLeft: 16
      }} mainContent={<div style={{
        paddingBlock: s.x12
      }}>
              <H2 style={{
          paddingBlock: s.x8
        }}>Основной контент</H2>
              <SplitViewTableComponent rows={rows} setOpenedTask={openTaskSidebar} />
            </div>} sidebar={{
        isOpened: sidebarIsOpened,
        isFullScreened: sidebarIsFullScreened,
        minWidthPx: sidebarMinWidthPx,
        paddingLeftOnClosed: 16,
        content: ({
          avatarSize
        }: SplitViewSlotSizesProps) => <div style={{
          display: 'flex',
          height: '100%'
        }}>
                {/* Tabs Icon Vertical S — СЛЕВА */}
                <Tabs orientation="vertical" size="s" view="divider" style={{
            alignSelf: 'flex-start',
            paddingTop: s.x8
          }}>
                  {tabItems.map((id, i) => <IconTabItem key={\`tab:\${id}\`} selected={i === activeTab} onClick={() => setActiveTab(i)} orientation="vertical" view="divider" size="s" tabIndex={0} style={{
              padding: \`\${s.x4} 10px \${s.x3} 10px\`
            }}>
                      <IconPlasma color="inherit" />
                    </IconTabItem>)}
                </Tabs>

                {/* Divider вертикальный между табами и Widget */}
                <Divider orientation="vertical" />

                {/* Основной контент Widget — СПРАВА */}
                <Widget containerType={sidebarIsFullScreened ? 'modal' : 'splitView'} style={{
            flex: 1,
            minWidth: 0
          }}>
                  <Widget.Header onClose={onSidebarEsc} fullScreened={sidebarIsFullScreened} toggleFullScreened={toggleFullScreen} title={\`Обработка документов по \${openedTask?.id}\`} titleLeftSlot={<Avatar size={avatarSize} name={openedTask?.task ?? ''} />} rightBlock={<>
                        <Widget.IconButtonDots size="xs" iconSize="xs" iconOrientation="vertical" dropdownProps={{
                items: [{
                  label: 'label 1',
                  value: '1'
                }, {
                  label: 'label 2',
                  value: '2'
                }]
              }} />
                        <Widget.Divider />
                        <Flow mainAxisGap={s.x2}>
                          <IconButton view="secondary" size="xs">
                            <IconChevronLeft size="xs" />
                          </IconButton>
                          <IconButton view="secondary" size="xs">
                            <IconChevronRight size="xs" />
                          </IconButton>
                        </Flow>
                      </>} badge={{
              text: 'Бейдж'
            }} bottomBlock={<div style={{
              display: 'flex',
              gap: s.x2
            }}>
                        <Badge size="s" transparent view="accent" text="В работе" />
                        <Badge size="s" transparent view="negative" text="2-й раз" />
                      </div>} />

                  <Widget.Content>
                    <div style={{
                height: '2000px',
                backgroundColor: 'goldenrod'
              }}>
                      Кастомный слот — Tab {activeTab + 1}
                    </div>
                  </Widget.Content>

                  <Widget.Footer leftBlock={<Flow mainAxisGap={s.x4}>
                        <Button text="Кнопка 1" size="xs" view="secondary" />
                        <Widget.IconButtonDots size="xs" />
                      </Flow>} rightBlock={<Flow mainAxisGap={s.x4}>
                        <Button text="Кнопка" size="xs" view="secondary" />
                        <Button text="Главная кнопка" size="xs" view="accent" />
                      </Flow>} />
                </Widget>
              </div>
      }} />
      </div>;
  }
}`,...Z.parameters?.docs?.source},description:{story:`SplitView с вертикальными иконочными табами справа.
При включении табов контентная часть sidebar уменьшается.
Используется компонент Tabs/Icon/Vertical/Tabs S + Divider.

#####ℹ️ Для просмотра примера нажми \`Show code\`.`,...Z.parameters?.docs?.description}}}})))()}export{$ as n,ne as t};