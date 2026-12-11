import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-CuDsc-c9.js";import{Tn as i,wn as a}from"./vendor-ByV3uNCx.js";function o(e){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Utils/EventBus/Docs`}),`
`,(0,c.jsx)(t.h1,{id:`подключение-eventbus-в-микрофронте`,children:`Подключение EventBus в микрофронте`}),`
`,(0,c.jsx)(t.p,{children:`EventBus — общая шина событий для обмена сообщениями между микрофронтами платформы.`}),`
`,(0,c.jsxs)(t.p,{children:[`Оболочка `,(0,c.jsx)(t.code,{children:`root`}),` передаёт экземпляр шины как `,(0,c.jsx)(t.code,{children:`eventBusInstance`}),` в `,(0,c.jsx)(t.code,{children:`customProps`}),` при регистрации микрофронта в Single-SPA. Возьмите `,(0,c.jsx)(t.code,{children:`eventBusInstance`}),` из входных пропсов и один раз передайте его в `,(0,c.jsx)(t.code,{children:`EventBusProvider`}),` в корне React-приложения. Компоненты внутри провайдера получат доступ к общей шине.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`export function MicrofrontendRoot({
  eventBusInstance,
  children,
}: PropsWithChildren<{ eventBusInstance: EventBus }>) {
  return (
    <EventBusProvider busInstance={eventBusInstance}>
      {children}
    </EventBusProvider>
  );
}
`})})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),a(),r()})))()}l();export{s as default};