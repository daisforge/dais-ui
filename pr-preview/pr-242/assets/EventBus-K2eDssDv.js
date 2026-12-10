import{j as n}from"./react-UEdzNlUe.js";import{e2 as s}from"./vendor-CZrWEE8O.js";import{M as o}from"./WithTooltip-KJL26V4Q-ykIPC0m4.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-CJcH1IIV.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";function r(t){const e={code:"code",h1:"h1",p:"p",pre:"pre",...s(),...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(o,{title:"Utils/EventBus/Docs"}),`
`,n.jsx(e.h1,{id:"подключение-eventbus-в-микрофронте",children:"Подключение EventBus в микрофронте"}),`
`,n.jsx(e.p,{children:"EventBus — общая шина событий для обмена сообщениями между микрофронтами платформы."}),`
`,n.jsxs(e.p,{children:["Оболочка ",n.jsx(e.code,{children:"root"})," передаёт экземпляр шины как ",n.jsx(e.code,{children:"eventBusInstance"})," в ",n.jsx(e.code,{children:"customProps"})," при регистрации микрофронта в Single-SPA. Возьмите ",n.jsx(e.code,{children:"eventBusInstance"})," из входных пропсов и один раз передайте его в ",n.jsx(e.code,{children:"EventBusProvider"})," в корне React-приложения. Компоненты внутри провайдера получат доступ к общей шине."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`export function MicrofrontendRoot({
  eventBusInstance,
  children,
}: PropsWithChildren<{ eventBusInstance: EventBus }>) {
  return (
    <EventBusProvider busInstance={eventBusInstance}>
      {children}
    </EventBusProvider>
  );
}
`})})]})}function B(t={}){const{wrapper:e}={...s(),...t.components};return e?n.jsx(e,{...t,children:n.jsx(r,{...t})}):r(t)}export{B as default};
