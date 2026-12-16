import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{cp as a,lp as o,vd as s,yd as c}from"./vendor-CD-QE7N3.js";import{fi as l,pi as u}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{$O as d,Cd as f,Ld as p,Li as m,Q4 as h,UP as g,YB as _,dH as ee,lT as te,pG as v,sd as y}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as b}from"./icons-Wyrb_c0k.js";import{f as x,o as S,u as C}from"./constants-DhAaGV54.js";import{ci as w,di as T,li as E,ui as D}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./gradient-C4YDvKZV.js";import{c as O,s as k}from"./Typography-RIwfx9gX.js";import{n as A,t as j}from"./getFuncAsString-Rye0TSNA.js";import{n as M,t as N}from"./storySourceDoc-CZAtbknf.js";import{i as ne,n as P,r as F,t as I}from"./AiAgentPopup-CAcwLgvc.js";var L=n({Playground:()=>Z,Simple:()=>X,__namedExportsOrder:()=>Q,default:()=>Y});function R(){let[e,t]=(0,W.useState)([{text:`Привет! Я AI-помощник. Это сообщение помечено data-no-drag: текст в нём можно выделять, перетаскивание с него не начинается.`},{text:`А за свободные места, включая просветы между сообщениями, окно можно перетащить. Растянуть за угол с иконкой, закрыть крестиком.`},{text:`Окно не заезжает на серый сайдбар слева: левая граница перетаскивания (dragBoundary) равна его ширине.`},{text:`Иконки слева в окне открывают разделы: история, задачи, календарь. Из раздела назад к иконкам ведёт крестик. Избранное выключено, внизу настройки и корзина: она очищает чат без открытия раздела.`},{text:`Поле ввода авторастёт: набери несколько строк через Shift+Enter, свечение поднимется вместе с верхним краем поля.`},{text:`Закрытие окна размонтирует контент, поэтому в реальном чате состояние держат снаружи.`},{text:`Анализирую ваш запрос…`,system:!0}]),[n,r]=(0,W.useState)(``);return{messages:e,draft:n,setDraft:r,send:()=>{n.trim()&&(t(e=>[...e,{text:n.trim()}]),r(``))},clear:()=>t([])}}function z(e){let t={display:`flex`,flexDirection:`column`,gap:8,padding:12,height:`100%`,overflow:`auto`};return[{key:`history`,icon:(0,G.jsx)(d,{size:`s`}),title:`История`,content:(0,G.jsxs)(`div`,{style:t,children:[(0,G.jsx)(k,{variant:`BodyS`,children:`Вчера: вопросы по таблицам`}),(0,G.jsx)(k,{variant:`BodyS`,children:`2 дня назад: настройка форм`}),(0,G.jsx)(k,{variant:`BodyS`,children:`Неделю назад: обзор дашбордов`})]})},{key:`tasks`,icon:(0,G.jsx)(g,{size:`s`}),title:`Задачи`,content:(0,G.jsxs)(`div`,{style:t,children:[(0,G.jsx)(k,{variant:`BodyS`,children:`Проверить отчёт`}),(0,G.jsx)(k,{variant:`BodyS`,children:`Согласовать макет`})]})},{key:`calendar`,icon:(0,G.jsx)(v,{size:`s`}),title:`Календарь`,content:(0,G.jsxs)(`div`,{style:t,children:[(0,G.jsx)(k,{variant:`BodyS`,children:`Сегодня: созвон в 15:00`}),(0,G.jsx)(k,{variant:`BodyS`,children:`Завтра: демо в 12:00`})]})},{key:`favorites`,icon:(0,G.jsx)(h,{size:`s`}),title:`Избранное`,disabled:!0,content:(0,G.jsx)(`div`,{style:t,children:(0,G.jsx)(k,{variant:`BodyS`,children:`Избранных ответов пока нет`})})},{key:`settings`,icon:(0,G.jsx)(y,{size:`s`}),title:`Настройки`,placement:`bottom`,content:(0,G.jsx)(`div`,{style:t,children:(0,G.jsx)(k,{variant:`BodyS`,children:`Язык ответов: русский`})})},{key:`clear`,icon:(0,G.jsx)(m,{size:`s`}),placement:`bottom`,onClick:e}]}function B({onClose:e}){let t={display:`flex`,alignItems:`center`},n={display:`flex`,alignItems:`center`,justifyContent:`center`,width:40,height:40};return(0,G.jsxs)(`div`,{style:{...t,justifyContent:`space-between`},children:[(0,G.jsxs)(`div`,{style:t,children:[(0,G.jsx)(`span`,{style:n,children:(0,G.jsx)(p,{size:`s`,color:w.textAccentGradient})}),(0,G.jsx)(k,{variant:`BodyM`,bold:!0,children:`AI-Chat`})]}),(0,G.jsxs)(`div`,{style:t,children:[(0,G.jsx)(l,{size:`s`,view:`clear`,children:(0,G.jsx)(te,{size:`s`})}),(0,G.jsx)(l,{size:`s`,view:`clear`,onClick:e,children:(0,G.jsx)(_,{size:`s`})})]})]})}function V({messages:e,draft:t,glow:n,onDraftChange:r,onSend:i,onClose:a}){let o={flex:`1 1 auto`,minHeight:0,overflow:`auto`,display:`flex`,flexDirection:`column`,gap:`8px`,marginTop:`12px`},s={background:D.surfaceAccentMinor,borderRadius:C.s,padding:`10px 12px`,color:D.textPrimary},c={padding:`0 12px`,color:D.textInfo};return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(B,{onClose:a}),(0,G.jsx)(`div`,{style:o,children:e.map((e,t)=>(0,G.jsx)(k,{variant:`BodyS`,style:e.system?c:s,"data-no-drag":!0,children:e.text},t))}),(0,G.jsx)(F,{glow:n,placeholder:`Спросите что-нибудь`,value:t,onChange:e=>r(e.target.value),rightSlot:(0,G.jsx)(l,{size:`xs`,view:`clear`,onClick:i,children:(0,G.jsx)(f,{size:`s`,color:w.textAccentGradient})})})]})}function H({sidebarRef:e,targetRef:t,onToggle:n}){return(0,G.jsx)(`div`,{ref:e,style:{display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,padding:x.x2,background:D.surfaceTransparentSecondary},children:(0,G.jsx)(`span`,{ref:t,children:(0,G.jsx)(l,{size:`s`,view:`clear`,onClick:n,children:(0,G.jsx)(ee,{size:`s`})})})})}function U(e){let[t,n]=(0,W.useState)(0);return(0,W.useLayoutEffect)(()=>{let t=e.current;if(!t)return;let r=()=>n(t.offsetWidth);r();let i=new ResizeObserver(r);return i.observe(t),()=>i.disconnect()},[e]),t}var W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{A(),N(),ne(),P(),u(),c(),o(),O(),S(),b(),T(),E(),W=t(r(),1),G=i(),K=`import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  AiAgentInput,
  AiAgentPopup,
  backgroundPrimary,
  IconButton,
  PopupProvider,
  SSRProvider,
  surfaceAccentMinor,
  surfaceTransparentSecondary,
  textAccentGradient,
  textInfo,
  textPrimary,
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
  IconSendOutline,
  IconSettingsOutline,
  IconStar,
  IconTrashOutline,
} from '@daisforge/ui/icons';

type ChatMessage = { text: string; system?: boolean };

${j(`packages/storybook/src/stories/AiAgentPopup/AiAgentPopup.stories.tsx`,`useChat`)}

${j(`packages/storybook/src/stories/AiAgentPopup/AiAgentPopup.stories.tsx`,`getLeftPanelItems`)}

${j(`packages/storybook/src/stories/AiAgentPopup/AiAgentPopup.stories.tsx`,`ChatHeader`)}

${j(`packages/storybook/src/stories/AiAgentPopup/AiAgentPopup.stories.tsx`,`ChatContent`)}

${j(`packages/storybook/src/stories/AiAgentPopup/AiAgentPopup.stories.tsx`,`Sidebar`)}

${j(`packages/storybook/src/stories/AiAgentPopup/AiAgentPopup.stories.tsx`,`useSidebarWidth`)}

`,q={control:!1,table:{disable:!0}},J={opened:q,frame:q,targetRef:q,targetGap:q,defaultPosition:q,positionState:q,onPositionChange:q,draggable:q,dragBoundary:q,dragIgnoreSelector:q,useStorage:q,resizable:q,defaultSize:q,onSizeChange:q,leftPanel:q,glow:q},Y={title:`Локальные компоненты/AiAgentPopup`,component:I,tags:[`!autodocs`],parameters:{layout:`fullscreen`},argTypes:{targetRef:q,frame:q,positionState:q,onPositionChange:q,onSizeChange:q,opened:q,leftPanel:q,draggable:{control:`boolean`},resizable:{control:`boolean`},useStorage:{control:`boolean`},glow:{control:`boolean`,description:`Свечение поля ввода (проп AiAgentInput в примере)`},targetGap:{control:`number`},dragIgnoreSelector:{control:`text`},defaultPosition:{control:`object`},defaultSize:{control:`object`},dragBoundary:{control:`object`,description:`Отступы от краёв. В примере left отсчитывается от правого края сайдбара`}},args:{draggable:!0,resizable:!0,useStorage:!1,glow:!0,targetGap:12,defaultSize:{width:680,height:540},dragBoundary:{top:8,right:8,bottom:8,left:0}}},X={name:`Simple`,argTypes:J,args:{},parameters:{controls:{disable:!0,exclude:/.*/},docs:{controls:{exclude:/.*/}}},...M({preCode:K,previewSource:`shown`,type:`code`}),render(){let e=(0,W.useRef)(null),t=(0,W.useRef)(null),n=(0,W.useRef)(null),r=U(e),[i,o]=(0,W.useState)(!0),[c,l]=(0,W.useState)(null),u=R();return(0,G.jsx)(a,{children:(0,G.jsx)(s,{children:(0,G.jsxs)(`div`,{ref:n,style:{position:`relative`,display:`flex`,height:`100vh`,minHeight:640,overflow:`hidden`,backgroundColor:D.backgroundPrimary},children:[(0,G.jsx)(H,{sidebarRef:e,targetRef:t,onToggle:()=>o(!i)}),(0,G.jsx)(I,{opened:i,targetRef:t,frame:n,defaultSize:{width:680,height:540},dragBoundary:{top:8,right:8,bottom:8,left:r},leftPanel:{items:z(u.clear),activeKey:c,onActiveKeyChange:l},children:(0,G.jsx)(V,{glow:!0,messages:u.messages,draft:u.draft,onDraftChange:u.setDraft,onSend:u.send,onClose:()=>o(!1)})})]})})})}},Z={name:`Playground`,...M({preCode:K,previewSource:`shown`,type:`code`}),render:({glow:e,dragBoundary:t,...n})=>{let r=(0,W.useRef)(null),i=(0,W.useRef)(null),o=(0,W.useRef)(null),c=U(r),[l,u]=(0,W.useState)(!0),[d,f]=(0,W.useState)(null),p=R();return(0,G.jsx)(a,{children:(0,G.jsx)(s,{children:(0,G.jsxs)(`div`,{ref:o,style:{position:`relative`,display:`flex`,height:`100vh`,minHeight:640,overflow:`hidden`,backgroundColor:D.backgroundPrimary},children:[(0,G.jsx)(H,{sidebarRef:r,targetRef:i,onToggle:()=>u(!l)}),(0,G.jsx)(I,{...n,opened:l,targetRef:i,frame:o,dragBoundary:{...t,left:c+(t?.left??0)},leftPanel:{items:z(p.clear),activeKey:d,onActiveKeyChange:f},children:(0,G.jsx)(V,{glow:e,messages:p.messages,draft:p.draft,onDraftChange:p.setDraft,onSend:p.send,onClose:()=>u(!1)})})]})})})}},Q=[`Simple`,`Playground`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
            items: getLeftPanelItems(chat.clear),
            activeKey: activeSection,
            onActiveKeyChange: setActiveSection
          }}>
              <ChatContent glow messages={chat.messages} draft={chat.draft} onDraftChange={chat.setDraft} onSend={chat.send} onClose={() => setOpened(false)} />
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
            items: getLeftPanelItems(chat.clear),
            activeKey: activeSection,
            onActiveKeyChange: setActiveSection
          }}>
              <ChatContent glow={glow} messages={chat.messages} draft={chat.draft} onDraftChange={chat.setDraft} onSend={chat.send} onClose={() => setOpened(false)} />
            </AiAgentPopup>
          </div>
        </PopupProvider>
      </SSRProvider>;
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,L as t};