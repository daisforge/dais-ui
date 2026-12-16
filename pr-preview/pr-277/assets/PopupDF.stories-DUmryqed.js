import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{cp as a,lp as o,vd as s,yd as c}from"./vendor-CD-QE7N3.js";import{Xr as l,Zr as u,_i as d,da as f,fi as p,gi as ee,pi as m,ua as h}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{hj as g,pO as te,pj as ne}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as re}from"./icons-Wyrb_c0k.js";import{f as _,o as v,u as y}from"./constants-hzZtYMlZ.js";import{di as b,ui as x}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as S,t as ie}from"./storySourceDoc-CZAtbknf.js";import{n as ae,t as C}from"./PopupDF-CR1Pj0Ki.js";var oe=n({Playground:()=>J,Simple:()=>q,SizeL:()=>Q,__namedExportsOrder:()=>ve,default:()=>V});function se({children:e}){return(0,A.jsx)(a,{children:(0,A.jsx)(s,{children:(0,A.jsx)(`div`,{style:H,children:e})})})}function w({children:e}){let t=(0,k.useRef)(null);return(0,A.jsx)(`div`,{ref:t,style:U,children:e(t)})}function ce(){return(0,A.jsx)(`div`,{style:W,children:`subHeader`})}function T({size:e=`m`}){return(0,A.jsx)(`div`,{style:{height:K[e],display:`flex`,alignItems:`center`,padding:`0 8px`,border:`1px solid ${x.outlineAccent}`,background:x.surfaceAccentMinor,color:x.surfaceInfo,whiteSpace:`nowrap`,boxSizing:`border-box`},children:`rightBlock`})}function E(){return(0,A.jsx)(`div`,{style:G,children:`PopupDF.Body`})}function D({size:e=`m`}){let t=j[e],n=M[e];return(0,A.jsxs)(`div`,{style:{width:`100%`,display:`flex`,justifyContent:`flex-end`,alignItems:`center`,gap:N[e]},children:[(0,A.jsx)(l,{href:`/`,size:n,onClick:e=>e.preventDefault(),children:`LinkButton`}),(0,A.jsxs)(ee,{mainAxisGap:_.x2,children:[(0,A.jsx)(h,{size:t,view:`secondary`,children:`Label`}),(0,A.jsx)(h,{size:t,view:`accent`,children:`Label`})]})]})}function le({size:e=`m`,placement:t=`center`,offsetX:n=0,offsetY:r=0,showCloseButton:i=!0,showBackButton:a=!1,withSubHeader:o=!0,withRightBlock:s=!0,withBody:c=!0,withFooter:l=!0,draggable:u,resizable:d,resizableDisabled:f=!1,resizableDirections:p,resizableHiddenIcons:ee,resizableDefaultSize:m,resizableMinWidth:g,resizableMinHeight:te,resizableMaxWidth:ne,resizableMaxHeight:re,resizableIconSize:_}){let[v,y]=(0,k.useState)(!0),b=d?{disabled:f,directions:p,hiddenIcons:ee,defaultSize:m,minWidth:g,minHeight:te,maxWidth:ne,maxHeight:re,iconSize:_}:void 0;return(0,A.jsx)(w,{children:d=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(h,{onClick:()=>y(!0),children:`Открыть PopupDF`}),(0,A.jsxs)(C,{opened:v,onToggle:y,frame:d,placement:t,offset:[n,r],size:e,draggable:u,resizable:b,style:{width:`396px`},children:[(0,A.jsx)(C.Header,{title:`Title`,description:`Description`,subHeader:o?(0,A.jsx)(ce,{}):void 0,rightBlock:s?(0,A.jsx)(T,{size:e}):void 0,showCloseButton:i,onBackButtonClick:a?()=>{}:void 0}),c&&(0,A.jsx)(C.Body,{children:(0,A.jsx)(E,{})}),l&&(0,A.jsx)(C.Footer,{children:(0,A.jsx)(D,{size:e})})]})]})})}function O(e){return(0,A.jsx)(se,{children:e})}function ue(){let[e,t]=(0,k.useState)(!1);return(0,A.jsx)(a,{children:(0,A.jsx)(s,{children:(0,A.jsx)(w,{children:n=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(h,{onClick:()=>t(!0),children:`Открыть PopupDF`}),(0,A.jsxs)(C,{opened:e,onToggle:t,frame:n,size:`m`,placement:`center`,style:{width:`396px`},children:[(0,A.jsx)(C.Header,{title:`Title`,description:`Description`,rightBlock:(0,A.jsx)(T,{})}),(0,A.jsx)(C.Body,{children:(0,A.jsx)(E,{})}),(0,A.jsx)(C.Footer,{children:(0,A.jsx)(D,{})})]})]})})})})}function de(){let[e,t]=(0,k.useState)(!0),[n,r]=(0,k.useState)(!1),[i,o]=(0,k.useState)(!0),c=()=>{o(!1),window.setTimeout(()=>r(!0),30)},l=()=>{r(!1),window.setTimeout(()=>o(!0),320)},u=n?g:ne,d={width:n?`calc(100% - 48px)`:`${X}px`,height:n?`calc(100% - 48px)`:`${Z}px`,maxWidth:`100%`,maxHeight:`100%`,transition:`width ${Y}ms ease, height ${Y}ms ease`,display:`grid`,gridTemplateRows:`1fr`,gridTemplateColumns:`1fr`},f=(0,k.useRef)(null);return(0,A.jsx)(a,{children:(0,A.jsx)(s,{children:(0,A.jsx)(`div`,{style:pe,children:(0,A.jsxs)(`div`,{ref:f,style:me,children:[(0,A.jsx)(h,{onClick:()=>t(!0),children:`Открыть PopupDF`}),(0,A.jsxs)(C,{opened:e,onToggle:t,frame:f,size:`l`,placement:`center`,offset:[0,0],draggable:i,resizable:i?{defaultSize:{width:X,height:Z},minWidth:320,minHeight:220,iconSize:`s`}:!1,style:d,children:[(0,A.jsx)(C.Header,{title:`Заголовок PopupDF размера L`,description:`Body S. Двигай за шапку, тяни за угол, разворачивай кнопкой.`,subHeader:(0,A.jsxs)(`div`,{style:ge,children:[(0,A.jsx)(te,{size:`xs`}),(0,A.jsx)(`span`,{children:`Кастомный слот`})]}),rightBlock:(0,A.jsx)(p,{size:`xs`,view:`secondary`,pin:`circle-circle`,title:n?`Свернуть`:`Развернуть`,onClick:()=>n?l():c(),children:(0,A.jsx)(u,{size:`xs`})})}),(0,A.jsx)(C.Body,{children:(0,A.jsx)(`div`,{style:he,children:`PopupDF.Body`})}),(0,A.jsx)(C.Footer,{children:(0,A.jsx)(D,{size:`l`})})]})]})})})})}var k,A,j,M,N,P,F,I,L,R,z,fe,B,V,H,U,W,G,K,q,J,Y,X,Z,pe,me,he,ge,_e,Q,ve;function $(){return($=e((()=>{ie(),f(),d(),m(),u(),c(),ae(),o(),v(),re(),b(),k=t(r(),1),A=i(),j={l:`s`,m:`xs`,s:`xxs`},M={l:`s`,m:`xs`,s:`xxs`},N={l:_.x8,m:_.x6,s:_.x4},P=[`center`,`top`,`bottom`,`right`,`left`,`top-right`,`top-left`,`bottom-right`,`bottom-left`],F=[`top`,`top-right`,`right`,`bottom-right`,`bottom`,`bottom-left`,`left`,`top-left`],I=[`top-left`,`top-right`,`bottom-left`,`bottom-right`],L={control:!1,table:{disable:!0}},R={size:L,opened:L,defaultOpened:L,onToggle:L,placement:L,offset:L,offsetX:L,offsetY:L,frame:L,style:L,showCloseButton:L,showBackButton:L,withSubHeader:L,withRightBlock:L,withBody:L,withFooter:L,draggable:L,resizable:L,resizableDisabled:L,resizableDirections:L,resizableHiddenIcons:L,resizableDefaultSize:L,resizableMinWidth:L,resizableMinHeight:L,resizableMaxWidth:L,resizableMaxHeight:L,resizableIconSize:L},z=`import { useState } from 'react';
import {
  Button,
  Flow,
  LinkButton,
  PopupDF,
  PopupProvider,
  SSRProvider,
} from '@daisforge/ui';

// Контент футера — обычные кнопки, которые вы кладёте в PopupDF.Footer
function FooterActions() {
  return (
    <Flow mainAxisGap={8}>
      <LinkButton href="/" size="xs">
        LinkButton
      </LinkButton>
      <Button size="xs" view="secondary">
        Отмена
      </Button>
      <Button size="xs" view="accent">
        Применить
      </Button>
    </Flow>
  );
}
`,fe=`${z}
function Example() {
  const [opened, setOpened] = useState(false);

  // SSRProvider и PopupProvider обычно уже подключены на уровне приложения
  return (
    <SSRProvider>
      <PopupProvider>
        <Button onClick={() => setOpened(true)}>Открыть PopupDF</Button>
        <PopupDF
          opened={opened}
          onToggle={setOpened}
          size="m"
          placement="center"
          style={{ width: '396px' }}
        >
          <PopupDF.Header
            title="Title"
            description="Description"
            rightBlock={
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {/* кастомный контент слева от крестика, ширина не ограничена */}
              </div>
            }
          />
          <PopupDF.Body>Контент попапа</PopupDF.Body>
          <PopupDF.Footer>
            <FooterActions />
          </PopupDF.Footer>
        </PopupDF>
      </PopupProvider>
    </SSRProvider>
  );
}`,B=`${z}
function Example() {
  const [opened, setOpened] = useState(true);

  return (
    <SSRProvider>
      <PopupProvider>
        <Button onClick={() => setOpened(true)}>Открыть PopupDF</Button>
        <PopupDF
          opened={opened}
          onToggle={setOpened}
          size="m"
          placement="center"
          offset={[0, 0]}
          draggable
          resizable={{ minWidth: 240, minHeight: 120, iconSize: 's' }}
          style={{ width: '396px' }}
        >
          <PopupDF.Header
            title="Title"
            description="Description"
            rightBlock={
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {/* кастомный контент слева от крестика, ширина не ограничена */}
              </div>
            }
            showCloseButton
          />
          <PopupDF.Body>Контент попапа</PopupDF.Body>
          <PopupDF.Footer>
            <FooterActions />
          </PopupDF.Footer>
        </PopupDF>
      </PopupProvider>
    </SSRProvider>
  );
}`,V={title:`Локальные компоненты/PopupDF`,component:C,tags:[`!autodocs`],parameters:{layout:`fullscreen`},argTypes:{size:{options:[`l`,`m`,`s`],control:{type:`inline-radio`}},placement:{options:P,control:{type:`select`}},offsetX:{control:`number`},offsetY:{control:`number`},showCloseButton:{control:`boolean`},showBackButton:{control:`boolean`},withSubHeader:{control:`boolean`},withRightBlock:{control:`boolean`},withBody:{control:`boolean`},withFooter:{control:`boolean`},draggable:{control:`boolean`},resizable:{control:`boolean`},resizableDisabled:{control:`boolean`},resizableDirections:{control:`check`,options:F},resizableHiddenIcons:{control:`check`,options:I},resizableDefaultSize:{control:`object`},resizableMinWidth:{control:`number`},resizableMinHeight:{control:`number`},resizableMaxWidth:{control:`number`},resizableMaxHeight:{control:`number`},resizableIconSize:{options:[`xs`,`s`,`m`],control:{type:`select`}}},args:{size:`m`,placement:`center`,offsetX:0,offsetY:0,showCloseButton:!0,showBackButton:!1,withSubHeader:!0,withRightBlock:!0,withBody:!0,withFooter:!0,draggable:!1,resizable:!1,resizableDisabled:!1,resizableDirections:void 0,resizableHiddenIcons:void 0,resizableIconSize:`s`,resizableDefaultSize:{width:300,height:180},resizableMinWidth:240,resizableMinHeight:120}},H={minHeight:`560px`,display:`flex`,alignItems:`flex-start`,justifyContent:`center`,padding:_.x16,backgroundColor:x.backgroundPrimary},U={position:`relative`,width:`100%`,maxWidth:`920px`,minHeight:`480px`,background:x.surfaceTransparentPositive,borderRadius:y.l,overflow:`hidden`,padding:_.x8},W={minHeight:`40px`,border:`1px solid ${x.outlineAccent}`,background:x.surfaceAccentMinor,display:`flex`,alignItems:`center`,color:x.surfaceInfo,padding:`10px 12px`},G={minHeight:`56px`,border:`1px solid ${x.outlineAccent}`,background:x.surfaceAccentMinor,display:`flex`,alignItems:`center`,justifyContent:`center`,color:x.surfaceInfo,padding:`12px`},K={l:`32px`,m:`32px`,s:`24px`},q={name:`Simple`,argTypes:R,args:{},parameters:{controls:{disable:!0,exclude:/.*/},docs:{controls:{exclude:/.*/}}},...S({code:fe,previewSource:`shown`}),render:()=>O((0,A.jsx)(ue,{}))},J={name:`Playground`,...S({code:B,previewSource:`shown`}),render:e=>O((0,A.jsx)(le,{...e}))},Y=280,X=600,Z=600,pe={minHeight:`820px`,display:`flex`,alignItems:`flex-start`,justifyContent:`center`,padding:_.x16,backgroundColor:x.backgroundPrimary},me={position:`relative`,width:`100%`,maxWidth:`960px`,minHeight:`720px`,background:x.surfaceTransparentPositive,borderRadius:y.l,overflow:`hidden`,padding:_.x8},he={height:`100%`,boxSizing:`border-box`,border:`1px solid ${x.outlineAccent}`,background:x.surfaceAccentMinor,display:`flex`,alignItems:`center`,justifyContent:`center`,color:x.surfaceInfo,padding:`12px`},ge={height:`40px`,display:`flex`,alignItems:`center`,gap:`8px`,padding:`0 12px`,border:`1px solid ${x.outlineAccent}`,background:x.surfaceAccentMinor,color:x.surfaceInfo,boxSizing:`border-box`},_e=`import { useRef, useState } from 'react';
import {
  Button,
  IconButton,
  LinkButton,
  PopupDF,
  PopupProvider,
  SSRProvider,
} from '@daisforge/ui';
import { IconFullscreenOff, IconFullscreenOn } from '@daisforge/ui/icons';

// Разворот на весь экран собираем сами из пропсов PopupDF:
// сначала выключаем resizable и draggable, чтобы попап вернулся к обычному
// размеру, затем следующим тиком плавно растим его до краёв frame.
function Example() {
  const frameRef = useRef(null);
  const [opened, setOpened] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [interactive, setInteractive] = useState(true);

  const expand = () => {
    setInteractive(false);
    window.setTimeout(() => setFullscreen(true), 30);
  };

  const collapse = () => {
    setFullscreen(false);
    window.setTimeout(() => setInteractive(true), 320);
  };

  const IconFullS = fullscreen ? IconFullscreenOff : IconFullscreenOn;

  const sizeStyle = {
    width: fullscreen ? 'calc(100% - 48px)' : '600px',
    height: fullscreen ? 'calc(100% - 48px)' : '600px',
    maxWidth: '100%',
    maxHeight: '100%',
    transition: 'width 280ms ease, height 280ms ease',
    // grid тянет карточку на всю заданную высоту, иначе внешний узел Popup
    // сжимается по контенту и height не применяется (600 даёт только ширину).
    display: 'grid',
    gridTemplateRows: '1fr',
    gridTemplateColumns: '1fr',
  };

  return (
    <SSRProvider>
      <PopupProvider>
        {/* frame — контейнер, внутри которого живёт и разворачивается попап */}
        <div ref={frameRef} style={{ position: 'relative', minHeight: 720 }}>
          <PopupDF
            opened={opened}
            onToggle={setOpened}
            frame={frameRef}
            size="l"
            placement="center"
            draggable={interactive}
            resizable={
              interactive
                ? {
                    // стартовый размер контейнера при включённом resizable
                    defaultSize: { width: 600, height: 600 },
                    minWidth: 320,
                    minHeight: 220,
                    iconSize: 's',
                  }
                : false
            }
            style={sizeStyle}
          >
            <PopupDF.Header
              title="Заголовок PopupDF размера L"
              description="Body S. Двигай за шапку, тяни за угол, разворачивай кнопкой."
              subHeader={
                <div style={{ height: 40, display: 'flex', alignItems: 'center' }}>
                  Кастомный слот
                </div>
              }
              rightBlock={
                <IconButton
                  size="xs"
                  view="secondary"
                  pin="circle-circle"
                  title={fullscreen ? 'Свернуть' : 'Развернуть'}
                  onClick={() => (fullscreen ? collapse() : expand())}
                >
                  <IconFullS size="xs" />
                </IconButton>
              }
            />
            {/* высота 100%, чтобы контент тела рос при ресайзе попапа */}
            <PopupDF.Body>
              <div style={{ height: '100%' }}>Контент попапа</div>
            </PopupDF.Body>
            <PopupDF.Footer>
              {/* LinkButton отделён от группы кнопок отступом 16px (L) */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                <LinkButton href="/" size="s">
                  LinkButton
                </LinkButton>
                <div style={{ display: 'flex', gap: 4 }}>
                  <Button size="s" view="secondary">
                    Отмена
                  </Button>
                  <Button size="s" view="accent">
                    Применить
                  </Button>
                </div>
              </div>
            </PopupDF.Footer>
          </PopupDF>
        </div>
      </PopupProvider>
    </SSRProvider>
  );
}`,Q={name:`Size L`,argTypes:R,args:{},parameters:{controls:{disable:!0,exclude:/.*/},docs:{controls:{exclude:/.*/}}},...S({code:_e,previewSource:`shown`}),render:()=>(0,A.jsx)(de,{})},ve=[`Simple`,`Playground`,`SizeL`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Simple',
  argTypes: simpleArgTypes,
  args: {},
  parameters: {
    controls: {
      disable: true,
      exclude: /.*/
    },
    docs: {
      controls: {
        exclude: /.*/
      }
    }
  },
  ...storySourceDoc({
    code: simpleCode,
    previewSource: 'shown'
  }),
  render: () => renderInStage(<PopupDFSimpleExample />)
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  ...storySourceDoc({
    code: playgroundCode,
    previewSource: 'shown'
  }),
  render: args => renderInStage(<PopupDFPlaygroundExample {...args} />)
}`,...J.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Size L',
  argTypes: simpleArgTypes,
  args: {},
  parameters: {
    controls: {
      disable: true,
      exclude: /.*/
    },
    docs: {
      controls: {
        exclude: /.*/
      }
    }
  },
  ...storySourceDoc({
    code: sizeLCode,
    previewSource: 'shown'
  }),
  render: () => <PopupDFSizeLExample />
}`,...Q.parameters?.docs?.source}}}})))()}export{$ as n,oe as t};