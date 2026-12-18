import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Df as a,Hl as o,Of as s,Ul as c}from"./vendor-CZkz-WQo.js";import{C as l,S as u,w as d,x as f}from"./@sddsjs/sdds_finai-CKJNr741.js";import{A as p,Br as m,Vr as h,Xt as ee,Yt as g,k as _}from"./@salutejs/sdds-finai-C9oX88W1.js";import{$O as v,Ld as y,Li as b,Q4 as te,Td as ne,UP as re,YB as ie,dH as x,dc as S,lT as C,pG as w,sd as T}from"./@salutejs/plasma-icons-vWbb3KAy.js";import{n as E}from"./icons-CG--WEgm.js";import{c as D,f as ae,m as oe}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import"./gradient-C4YDvKZV.js";import{o as O,s as se}from"./Typography-BlTjZLJ9.js";import{n as k,t as A}from"./getFuncAsString-C0xa3ZMg.js";import{n as j,t as M}from"./storySourceDoc-CZAtbknf.js";import{i as N,n as P,r as F,t as I}from"./AiAgentPopup--LHJkgsC.js";var L=n({Playground:()=>Z,Simple:()=>X,__namedExportsOrder:()=>Q,default:()=>Y});function R(){let e=`Анализирую ваш запрос…`,[t,n]=(0,W.useState)([{text:`Привет! Я AI-помощник. Это сообщение помечено data-no-drag: текст в нём можно выделять, перетаскивание с него не начинается.`},{text:`А за свободные места, включая просветы между сообщениями, окно можно перетащить. Растянуть за угол с иконкой, закрыть крестиком.`},{text:`Окно не заезжает на серый сайдбар слева: левая граница перетаскивания (dragBoundary) равна его ширине.`},{text:`Иконки слева в окне открывают разделы: история, задачи, календарь. Из раздела назад к иконкам ведёт стрелка. Избранное выключено, внизу настройки и корзина: она очищает чат без открытия раздела.`},{text:`Поле ввода авторастёт: набери несколько строк через Shift+Enter, свечение поднимется вместе с верхним краем поля.`},{text:`Закрытие окна размонтирует контент, поэтому в реальном чате состояние держат снаружи.`},{text:`Поиск в полосе слева фокусирует поле ввода. Отправка показывает остановку ответа.`}]),[r,i]=(0,W.useState)(``),[a,o]=(0,W.useState)(!1),s=(0,W.useRef)(null);return(0,W.useEffect)(()=>()=>{s.current!==null&&window.clearTimeout(s.current)},[]),{messages:t,draft:r,setDraft:i,send:()=>{if(!r.trim()||a)return;let t=r.trim();n(n=>[...n,{text:t},{text:e,system:!0}]),i(``),o(!0),s.current=window.setTimeout(()=>{s.current=null,o(!1),n(n=>[...n.filter(t=>!(t.system&&t.text===e)),{text:`Демо-ответ на запрос: «${t}»`}])},2500)},stop:()=>{s.current!==null&&(window.clearTimeout(s.current),s.current=null),o(!1),n(t=>[...t.filter(t=>!(t.system&&t.text===e)),{text:`Ответ остановлен`,system:!0}])},clear:()=>{s.current!==null&&(window.clearTimeout(s.current),s.current=null),o(!1),n([])},isResponding:a}}function z(e,t){let n={position:`absolute`,width:1,height:1,padding:0,margin:-1,overflow:`hidden`,clip:`rect(0, 0, 0, 0)`,whiteSpace:`nowrap`,border:0},r={display:`flex`,flexDirection:`column`,gap:8,padding:12,height:`100%`,overflow:`auto`};return[{key:`search`,icon:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(y,{size:`s`,color:f.textAccentGradient}),(0,G.jsx)(`span`,{style:n,children:`Поиск`})]}),onClick:t},{key:`history`,icon:(0,G.jsx)(v,{size:`s`}),title:`История`,content:(0,G.jsxs)(`div`,{style:r,children:[(0,G.jsx)(O,{variant:`BodyS`,children:`Вчера: вопросы по таблицам`}),(0,G.jsx)(O,{variant:`BodyS`,children:`2 дня назад: настройка форм`}),(0,G.jsx)(O,{variant:`BodyS`,children:`Неделю назад: обзор дашбордов`})]})},{key:`tasks`,icon:(0,G.jsx)(re,{size:`s`}),title:`Задачи`,content:(0,G.jsxs)(`div`,{style:r,children:[(0,G.jsx)(O,{variant:`BodyS`,children:`Проверить отчёт`}),(0,G.jsx)(O,{variant:`BodyS`,children:`Согласовать макет`})]})},{key:`calendar`,icon:(0,G.jsx)(w,{size:`s`}),title:`Календарь`,content:(0,G.jsxs)(`div`,{style:r,children:[(0,G.jsx)(O,{variant:`BodyS`,children:`Сегодня: созвон в 15:00`}),(0,G.jsx)(O,{variant:`BodyS`,children:`Завтра: демо в 12:00`})]})},{key:`favorites`,icon:(0,G.jsx)(te,{size:`s`}),title:`Избранное`,disabled:!0,content:(0,G.jsx)(`div`,{style:r,children:(0,G.jsx)(O,{variant:`BodyS`,children:`Избранных ответов пока нет`})})},{key:`settings`,icon:(0,G.jsx)(T,{size:`s`}),title:`Настройки`,placement:`bottom`,content:(0,G.jsx)(`div`,{style:r,children:(0,G.jsx)(O,{variant:`BodyS`,children:`Язык ответов: русский`})})},{key:`clear`,icon:(0,G.jsx)(b,{size:`s`}),placement:`bottom`,onClick:e}]}function B({onClose:e}){let t={display:`flex`,alignItems:`center`};return(0,G.jsxs)(`div`,{style:{...t,justifyContent:`space-between`},children:[(0,G.jsx)(O,{variant:`BodyM`,bold:!0,children:`Dialog Name`}),(0,G.jsxs)(`div`,{style:t,children:[(0,G.jsx)(m,{size:`s`,view:`clear`,children:(0,G.jsx)(C,{size:`s`})}),(0,G.jsx)(m,{size:`s`,view:`clear`,onClick:e,children:(0,G.jsx)(ie,{size:`s`})})]})]})}function V({messages:e,draft:t,glow:n,isResponding:r,inputRef:i,onDraftChange:a,onSend:o,onStop:s,onClose:c}){let u={flex:`1 1 auto`,minHeight:0,overflow:`auto`,display:`flex`,flexDirection:`column`,gap:`8px`,marginTop:`12px`},d={background:l.surfaceAccentMinor,borderRadius:ae.s,padding:`10px 12px`,color:l.textPrimary},p={padding:`0 12px`,color:l.textInfo};return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(B,{onClose:c}),(0,G.jsx)(`div`,{style:u,children:e.map((e,t)=>(0,G.jsx)(O,{variant:`BodyS`,style:e.system?p:d,"data-no-drag":!0,children:e.text},t))}),(0,G.jsx)(F,{ref:i,glow:n,placeholder:`Спросите что-нибудь`,value:t,onChange:e=>a(e.target.value),rightSlot:(0,G.jsx)(g,{trigger:`hover`,placement:`top`,text:r?`Остановить ответ`:`Отправить запрос`,target:(0,G.jsx)(_,{size:`m`,view:`gradient`,"aria-label":r?`Остановить ответ`:`Отправить запрос`,onClick:r?s:o,style:{width:32,height:32},children:r?(0,G.jsx)(S,{size:`s`,color:f.textAccentGradient}):(0,G.jsx)(ne,{size:`s`,color:f.textAccentGradient})})})})]})}function H({sidebarRef:e,targetRef:t,onToggle:n}){return(0,G.jsx)(`div`,{ref:e,style:{display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,padding:oe.x2,background:l.surfaceTransparentSecondary},children:(0,G.jsx)(`span`,{ref:t,children:(0,G.jsx)(m,{size:`s`,view:`clear`,onClick:n,children:(0,G.jsx)(x,{size:`s`})})})})}function U(e){let[t,n]=(0,W.useState)(0);return(0,W.useLayoutEffect)(()=>{let t=e.current;if(!t)return;let r=()=>n(t.offsetWidth);r();let i=new ResizeObserver(r);return i.observe(t),()=>i.disconnect()},[e]),t}var W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{k(),M(),N(),P(),p(),h(),c(),s(),ee(),se(),D(),E(),d(),u(),W=t(r(),1),G=i(),K=`import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AiAgentInput,
  AiAgentPopup,
  backgroundPrimary,
  EmbedIconButton,
  IconButton,
  PopupProvider,
  SSRProvider,
  surfaceAccentMinor,
  surfaceTransparentSecondary,
  textAccentGradient,
  textInfo,
  textPrimary,
  Tooltip,
  Typography,
} from '@daisforge/ui';
import type { AiAgentLeftPanelItem } from '@daisforge/ui';
import { br, s } from '@daisforge/ui/constants';
import {
  IconCalendarEventOutline,
  IconCatalogOutline,
  IconClose,
  IconDoneCircleOutline,
  IconHistory,
  IconMessageAddOutline,
  IconSearchAIOutline,
  IconSendFill,
  IconSettingsOutline,
  IconStar,
  IconStopFill,
  IconTrashOutline,
} from '@daisforge/ui/icons';

type ChatMessage = { text: string; system?: boolean };

${A(`packages/storybook/src/stories/AiAgentPopup/AiAgentPopup.stories.tsx`,`useChat`)}

${A(`packages/storybook/src/stories/AiAgentPopup/AiAgentPopup.stories.tsx`,`getLeftPanelItems`)}

${A(`packages/storybook/src/stories/AiAgentPopup/AiAgentPopup.stories.tsx`,`ChatHeader`)}

${A(`packages/storybook/src/stories/AiAgentPopup/AiAgentPopup.stories.tsx`,`ChatContent`)}

${A(`packages/storybook/src/stories/AiAgentPopup/AiAgentPopup.stories.tsx`,`Sidebar`)}

${A(`packages/storybook/src/stories/AiAgentPopup/AiAgentPopup.stories.tsx`,`useSidebarWidth`)}

`,q={control:!1,table:{disable:!0}},J={opened:q,frame:q,targetRef:q,targetGap:q,defaultPosition:q,positionState:q,onPositionChange:q,draggable:q,dragBoundary:q,dragIgnoreSelector:q,useStorage:q,resizable:q,defaultSize:q,onSizeChange:q,leftPanel:q,glow:q},Y={title:`Organisms/AiAgentPopup`,component:I,tags:[`!autodocs`],parameters:{layout:`fullscreen`},argTypes:{targetRef:q,frame:q,positionState:q,onPositionChange:q,onSizeChange:q,opened:q,leftPanel:q,draggable:{control:`boolean`},resizable:{control:`boolean`},useStorage:{control:`boolean`},glow:{control:`boolean`,description:`Свечение поля ввода (проп AiAgentInput в примере)`},targetGap:{control:`number`},dragIgnoreSelector:{control:`text`},defaultPosition:{control:`object`},defaultSize:{control:`object`},dragBoundary:{control:`object`,description:`Отступы от краёв. В примере left отсчитывается от правого края сайдбара`}},args:{draggable:!0,resizable:!0,useStorage:!1,glow:!0,targetGap:12,defaultSize:{width:680,height:540},dragBoundary:{top:8,right:8,bottom:8,left:0}}},X={name:`Simple`,argTypes:J,args:{},parameters:{controls:{disable:!0,exclude:/.*/},docs:{controls:{exclude:/.*/}}},...j({preCode:K,previewSource:`shown`,type:`code`}),render(){let e=(0,W.useRef)(null),t=(0,W.useRef)(null),n=(0,W.useRef)(null),r=(0,W.useRef)(null),i=U(e),[s,c]=(0,W.useState)(!0),[u,d]=(0,W.useState)(null),f=R();return(0,G.jsx)(a,{children:(0,G.jsx)(o,{children:(0,G.jsxs)(`div`,{ref:n,style:{position:`relative`,display:`flex`,height:`100vh`,minHeight:640,overflow:`hidden`,backgroundColor:l.backgroundPrimary},children:[(0,G.jsx)(H,{sidebarRef:e,targetRef:t,onToggle:()=>c(!s)}),(0,G.jsx)(I,{opened:s,targetRef:t,frame:n,defaultSize:{width:680,height:540},dragBoundary:{top:8,right:8,bottom:8,left:i},leftPanel:{items:z(f.clear,()=>r.current?.querySelector(`textarea`)?.focus()),activeKey:u,onActiveKeyChange:d},children:(0,G.jsx)(V,{glow:!0,messages:f.messages,draft:f.draft,isResponding:f.isResponding,inputRef:r,onDraftChange:f.setDraft,onSend:f.send,onStop:f.stop,onClose:()=>c(!1)})})]})})})}},Z={name:`Playground`,...j({preCode:K,previewSource:`shown`,type:`code`}),render:({glow:e,dragBoundary:t,...n})=>{let r=(0,W.useRef)(null),i=(0,W.useRef)(null),s=(0,W.useRef)(null),c=(0,W.useRef)(null),u=U(r),[d,f]=(0,W.useState)(!0),[p,m]=(0,W.useState)(null),h=R();return(0,G.jsx)(a,{children:(0,G.jsx)(o,{children:(0,G.jsxs)(`div`,{ref:s,style:{position:`relative`,display:`flex`,height:`100vh`,minHeight:640,overflow:`hidden`,backgroundColor:l.backgroundPrimary},children:[(0,G.jsx)(H,{sidebarRef:r,targetRef:i,onToggle:()=>f(!d)}),(0,G.jsx)(I,{...n,opened:d,targetRef:i,frame:s,dragBoundary:{...t,left:u+(t?.left??0)},leftPanel:{items:z(h.clear,()=>c.current?.querySelector(`textarea`)?.focus()),activeKey:p,onActiveKeyChange:m},children:(0,G.jsx)(V,{glow:e,messages:h.messages,draft:h.draft,isResponding:h.isResponding,inputRef:c,onDraftChange:h.setDraft,onSend:h.send,onStop:h.stop,onClose:()=>f(!1)})})]})})})}},Q=[`Simple`,`Playground`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Simple',
  argTypes: mainArgTypes,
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
    preCode,
    previewSource: 'shown',
    type: 'code'
  }),
  render() {
    const sidebarRef = useRef<HTMLDivElement>(null);
    const targetRef = useRef<HTMLSpanElement>(null);
    // frame нужен только в стори: изолирует окно в рамках примера, чтобы
    // примеры на странице документации не мешали друг другу. В продуктовом
    // коде frame не передавайте, окно живёт поверх всей страницы
    const frameRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLDivElement>(null);
    const sidebarWidth = useSidebarWidth(sidebarRef);
    const [opened, setOpened] = useState(true);
    // Открытый раздел левой панели, null: видна полоса иконок
    const [activeSection, setActiveSection] = useState<string | null>(null);
    const chat = useChat();

    // SSRProvider и PopupProvider обычно уже подключены на уровне приложения
    return <SSRProvider>
        <PopupProvider>
          <div ref={frameRef} style={{
          position: 'relative',
          display: 'flex',
          height: '100vh',
          minHeight: 640,
          overflow: 'hidden',
          backgroundColor: backgroundPrimary
        }}>
            <Sidebar sidebarRef={sidebarRef} targetRef={targetRef} onToggle={() => setOpened(!opened)} />
            <AiAgentPopup opened={opened} targetRef={targetRef} frame={frameRef}
          // Пока окно не умеет само расширяться при открытии раздела,
          // стартуем шире размера по умолчанию
          defaultSize={{
            width: 680,
            height: 540
          }} dragBoundary={{
            top: 8,
            right: 8,
            bottom: 8,
            left: sidebarWidth
          }} leftPanel={{
            items: getLeftPanelItems(chat.clear, () => inputRef.current?.querySelector('textarea')?.focus()),
            activeKey: activeSection,
            onActiveKeyChange: setActiveSection
          }}>
              <ChatContent glow messages={chat.messages} draft={chat.draft} isResponding={chat.isResponding} inputRef={inputRef} onDraftChange={chat.setDraft} onSend={chat.send} onStop={chat.stop} onClose={() => setOpened(false)} />
            </AiAgentPopup>
          </div>
        </PopupProvider>
      </SSRProvider>;
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown',
    type: 'code'
  }),
  render: ({
    glow,
    dragBoundary,
    ...popupArgs
  }) => {
    const sidebarRef = useRef<HTMLDivElement>(null);
    const targetRef = useRef<HTMLSpanElement>(null);
    // frame нужен только в стори, в продуктовом коде его не передавайте
    const frameRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLDivElement>(null);
    const sidebarWidth = useSidebarWidth(sidebarRef);
    const [opened, setOpened] = useState(true);
    const [activeSection, setActiveSection] = useState<string | null>(null);
    const chat = useChat();
    return <SSRProvider>
        <PopupProvider>
          <div ref={frameRef} style={{
          position: 'relative',
          display: 'flex',
          height: '100vh',
          minHeight: 640,
          overflow: 'hidden',
          backgroundColor: backgroundPrimary
        }}>
            <Sidebar sidebarRef={sidebarRef} targetRef={targetRef} onToggle={() => setOpened(!opened)} />
            <AiAgentPopup {...popupArgs} opened={opened} targetRef={targetRef} frame={frameRef}
          // left в dragBoundary отсчитывается от правого края сайдбара
          dragBoundary={{
            ...dragBoundary,
            left: sidebarWidth + (dragBoundary?.left ?? 0)
          }} leftPanel={{
            items: getLeftPanelItems(chat.clear, () => inputRef.current?.querySelector('textarea')?.focus()),
            activeKey: activeSection,
            onActiveKeyChange: setActiveSection
          }}>
              <ChatContent glow={glow} messages={chat.messages} draft={chat.draft} isResponding={chat.isResponding} inputRef={inputRef} onDraftChange={chat.setDraft} onSend={chat.send} onStop={chat.stop} onClose={() => setOpened(false)} />
            </AiAgentPopup>
          </div>
        </PopupProvider>
      </SSRProvider>;
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,L as t};