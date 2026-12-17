import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Cf as a,Rl as o,wf as s,zl as c}from"./vendor-ByYvjtGj.js";import{C as l,w as u}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as d,Br as ee,Vr as f,aa as p,ia as m,it as h,ka as g,rt as te}from"./@salutejs/sdds-finai-M9TYV6FY.js";import{hj as ne,pO as re,pj as _}from"./@salutejs/plasma-icons-CCyjkcj2.js";import{n as v}from"./icons-hg0Z5PDh.js";import{f as y,o as ie,u as b}from"./constants-BE2HiUrz.js";import"./color-C4YDvKZV.js";import{n as x,t as ae}from"./storySourceDoc-CZAtbknf.js";import{n as oe,t as S}from"./PopupDF-DzENpPzw.js";var se=n({Playground:()=>J,Simple:()=>q,SizeL:()=>Q,__namedExportsOrder:()=>ve,default:()=>V});function ce({children:e}){return(0,k.jsx)(a,{children:(0,k.jsx)(o,{children:(0,k.jsx)(`div`,{style:H,children:e})})})}function C({children:e}){let t=(0,O.useRef)(null);return(0,k.jsx)(`div`,{ref:t,style:U,children:e(t)})}function le(){return(0,k.jsx)(`div`,{style:W,children:`subHeader`})}function w({size:e=`m`}){return(0,k.jsx)(`div`,{style:{height:K[e],display:`flex`,alignItems:`center`,padding:`0 8px`,border:`1px solid ${l.outlineAccent}`,background:l.surfaceAccentMinor,color:l.surfaceInfo,whiteSpace:`nowrap`,boxSizing:`border-box`},children:`rightBlock`})}function T(){return(0,k.jsx)(`div`,{style:G,children:`PopupDF.Body`})}function E({size:e=`m`}){let t=A[e],n=j[e];return(0,k.jsxs)(`div`,{style:{width:`100%`,display:`flex`,justifyContent:`flex-end`,alignItems:`center`,gap:M[e]},children:[(0,k.jsx)(te,{href:`/`,size:n,onClick:e=>e.preventDefault(),children:`LinkButton`}),(0,k.jsxs)(m,{mainAxisGap:y.x2,children:[(0,k.jsx)(g,{size:t,view:`secondary`,children:`Label`}),(0,k.jsx)(g,{size:t,view:`accent`,children:`Label`})]})]})}function ue({size:e=`m`,placement:t=`center`,offsetX:n=0,offsetY:r=0,showCloseButton:i=!0,showBackButton:a=!1,withSubHeader:o=!0,withRightBlock:s=!0,withBody:c=!0,withFooter:l=!0,draggable:u,resizable:d,resizableDisabled:ee=!1,resizableDirections:f,resizableHiddenIcons:p,resizableDefaultSize:m,resizableMinWidth:h,resizableMinHeight:te,resizableMaxWidth:ne,resizableMaxHeight:re,resizableIconSize:_}){let[v,y]=(0,O.useState)(!0),ie=d?{disabled:ee,directions:f,hiddenIcons:p,defaultSize:m,minWidth:h,minHeight:te,maxWidth:ne,maxHeight:re,iconSize:_}:void 0;return(0,k.jsx)(C,{children:d=>(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(g,{onClick:()=>y(!0),children:`Открыть PopupDF`}),(0,k.jsxs)(S,{opened:v,onToggle:y,frame:d,placement:t,offset:[n,r],size:e,draggable:u,resizable:ie,style:{width:`396px`},children:[(0,k.jsx)(S.Header,{title:`Title`,description:`Description`,subHeader:o?(0,k.jsx)(le,{}):void 0,rightBlock:s?(0,k.jsx)(w,{size:e}):void 0,showCloseButton:i,onBackButtonClick:a?()=>{}:void 0}),c&&(0,k.jsx)(S.Body,{children:(0,k.jsx)(T,{})}),l&&(0,k.jsx)(S.Footer,{children:(0,k.jsx)(E,{size:e})})]})]})})}function D(e){return(0,k.jsx)(ce,{children:e})}function de(){let[e,t]=(0,O.useState)(!1);return(0,k.jsx)(a,{children:(0,k.jsx)(o,{children:(0,k.jsx)(C,{children:n=>(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(g,{onClick:()=>t(!0),children:`Открыть PopupDF`}),(0,k.jsxs)(S,{opened:e,onToggle:t,frame:n,size:`m`,placement:`center`,style:{width:`396px`},children:[(0,k.jsx)(S.Header,{title:`Title`,description:`Description`,rightBlock:(0,k.jsx)(w,{})}),(0,k.jsx)(S.Body,{children:(0,k.jsx)(T,{})}),(0,k.jsx)(S.Footer,{children:(0,k.jsx)(E,{})})]})]})})})})}function fe(){let[e,t]=(0,O.useState)(!0),[n,r]=(0,O.useState)(!1),[i,s]=(0,O.useState)(!0),c=()=>{s(!1),window.setTimeout(()=>r(!0),30)},l=()=>{r(!1),window.setTimeout(()=>s(!0),320)},u=n?ne:_,d={width:n?`calc(100% - 48px)`:`${X}px`,height:n?`calc(100% - 48px)`:`${Z}px`,maxWidth:`100%`,maxHeight:`100%`,transition:`width ${Y}ms ease, height ${Y}ms ease`,display:`grid`,gridTemplateRows:`1fr`,gridTemplateColumns:`1fr`},f=(0,O.useRef)(null);return(0,k.jsx)(a,{children:(0,k.jsx)(o,{children:(0,k.jsx)(`div`,{style:pe,children:(0,k.jsxs)(`div`,{ref:f,style:me,children:[(0,k.jsx)(g,{onClick:()=>t(!0),children:`Открыть PopupDF`}),(0,k.jsxs)(S,{opened:e,onToggle:t,frame:f,size:`l`,placement:`center`,offset:[0,0],draggable:i,resizable:i?{defaultSize:{width:X,height:Z},minWidth:320,minHeight:220,iconSize:`s`}:!1,style:d,children:[(0,k.jsx)(S.Header,{title:`Заголовок PopupDF размера L`,description:`Body S. Двигай за шапку, тяни за угол, разворачивай кнопкой.`,subHeader:(0,k.jsxs)(`div`,{style:ge,children:[(0,k.jsx)(re,{size:`xs`}),(0,k.jsx)(`span`,{children:`Кастомный слот`})]}),rightBlock:(0,k.jsx)(ee,{size:`xs`,view:`secondary`,pin:`circle-circle`,title:n?`Свернуть`:`Развернуть`,onClick:()=>n?l():c(),children:(0,k.jsx)(u,{size:`xs`})})}),(0,k.jsx)(S.Body,{children:(0,k.jsx)(`div`,{style:he,children:`PopupDF.Body`})}),(0,k.jsx)(S.Footer,{children:(0,k.jsx)(E,{size:`l`})})]})]})})})})}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,pe,me,he,ge,_e,Q,ve;function $(){return($=e((()=>{ae(),d(),p(),f(),h(),c(),oe(),s(),ie(),v(),u(),O=t(r(),1),k=i(),A={l:`s`,m:`xs`,s:`xxs`},j={l:`s`,m:`xs`,s:`xxs`},M={l:y.x8,m:y.x6,s:y.x4},N=[`center`,`top`,`bottom`,`right`,`left`,`top-right`,`top-left`,`bottom-right`,`bottom-left`],P=[`top`,`top-right`,`right`,`bottom-right`,`bottom`,`bottom-left`,`left`,`top-left`],F=[`top-left`,`top-right`,`bottom-left`,`bottom-right`],I={control:!1,table:{disable:!0}},L={size:I,opened:I,defaultOpened:I,onToggle:I,placement:I,offset:I,offsetX:I,offsetY:I,frame:I,style:I,showCloseButton:I,showBackButton:I,withSubHeader:I,withRightBlock:I,withBody:I,withFooter:I,draggable:I,resizable:I,resizableDisabled:I,resizableDirections:I,resizableHiddenIcons:I,resizableDefaultSize:I,resizableMinWidth:I,resizableMinHeight:I,resizableMaxWidth:I,resizableMaxHeight:I,resizableIconSize:I},R=`import { useState } from 'react';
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
`,z=`${R}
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
}`,B=`${R}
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
}`,V={title:`Локальные компоненты/PopupDF`,component:S,tags:[`!autodocs`],parameters:{layout:`fullscreen`},argTypes:{size:{options:[`l`,`m`,`s`],control:{type:`inline-radio`}},placement:{options:N,control:{type:`select`}},offsetX:{control:`number`},offsetY:{control:`number`},showCloseButton:{control:`boolean`},showBackButton:{control:`boolean`},withSubHeader:{control:`boolean`},withRightBlock:{control:`boolean`},withBody:{control:`boolean`},withFooter:{control:`boolean`},draggable:{control:`boolean`},resizable:{control:`boolean`},resizableDisabled:{control:`boolean`},resizableDirections:{control:`check`,options:P},resizableHiddenIcons:{control:`check`,options:F},resizableDefaultSize:{control:`object`},resizableMinWidth:{control:`number`},resizableMinHeight:{control:`number`},resizableMaxWidth:{control:`number`},resizableMaxHeight:{control:`number`},resizableIconSize:{options:[`xs`,`s`,`m`],control:{type:`select`}}},args:{size:`m`,placement:`center`,offsetX:0,offsetY:0,showCloseButton:!0,showBackButton:!1,withSubHeader:!0,withRightBlock:!0,withBody:!0,withFooter:!0,draggable:!1,resizable:!1,resizableDisabled:!1,resizableDirections:void 0,resizableHiddenIcons:void 0,resizableIconSize:`s`,resizableDefaultSize:{width:300,height:180},resizableMinWidth:240,resizableMinHeight:120}},H={minHeight:`560px`,display:`flex`,alignItems:`flex-start`,justifyContent:`center`,padding:y.x16,backgroundColor:l.backgroundPrimary},U={position:`relative`,width:`100%`,maxWidth:`920px`,minHeight:`480px`,background:l.surfaceTransparentPositive,borderRadius:b.l,overflow:`hidden`,padding:y.x8},W={minHeight:`40px`,border:`1px solid ${l.outlineAccent}`,background:l.surfaceAccentMinor,display:`flex`,alignItems:`center`,color:l.surfaceInfo,padding:`10px 12px`},G={minHeight:`56px`,border:`1px solid ${l.outlineAccent}`,background:l.surfaceAccentMinor,display:`flex`,alignItems:`center`,justifyContent:`center`,color:l.surfaceInfo,padding:`12px`},K={l:`32px`,m:`32px`,s:`24px`},q={name:`Simple`,argTypes:L,args:{},parameters:{controls:{disable:!0,exclude:/.*/},docs:{controls:{exclude:/.*/}}},...x({code:z,previewSource:`shown`}),render:()=>D((0,k.jsx)(de,{}))},J={name:`Playground`,...x({code:B,previewSource:`shown`}),render:e=>D((0,k.jsx)(ue,{...e}))},Y=280,X=600,Z=600,pe={minHeight:`820px`,display:`flex`,alignItems:`flex-start`,justifyContent:`center`,padding:y.x16,backgroundColor:l.backgroundPrimary},me={position:`relative`,width:`100%`,maxWidth:`960px`,minHeight:`720px`,background:l.surfaceTransparentPositive,borderRadius:b.l,overflow:`hidden`,padding:y.x8},he={height:`100%`,boxSizing:`border-box`,border:`1px solid ${l.outlineAccent}`,background:l.surfaceAccentMinor,display:`flex`,alignItems:`center`,justifyContent:`center`,color:l.surfaceInfo,padding:`12px`},ge={height:`40px`,display:`flex`,alignItems:`center`,gap:`8px`,padding:`0 12px`,border:`1px solid ${l.outlineAccent}`,background:l.surfaceAccentMinor,color:l.surfaceInfo,boxSizing:`border-box`},_e=`import { useRef, useState } from 'react';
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
}`,Q={name:`Size L`,argTypes:L,args:{},parameters:{controls:{disable:!0,exclude:/.*/},docs:{controls:{exclude:/.*/}}},...x({code:_e,previewSource:`shown`}),render:()=>(0,k.jsx)(fe,{})},ve=[`Simple`,`Playground`,`SizeL`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}export{$ as n,se as t};