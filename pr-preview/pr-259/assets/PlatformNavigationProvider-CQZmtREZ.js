import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-DpUyW564.js";import{Tn as i,wn as a}from"./vendor-gP4HEvQ1.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Utils/Platform Navigation/Docs`}),`
`,(0,c.jsx)(t.h1,{id:`platformnavigationprovider`,children:`PlatformNavigationProvider`}),`
`,(0,c.jsx)(t.p,{children:`Используйте Platform Navigation для переходов между микрофронтами и на главную платформы. Для переходов между экранами одного микрофронта используйте его роутер.`}),`
`,(0,c.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Предоставляет хукам объект навигации оболочки.`}),`
`,(0,c.jsx)(t.li,{children:`Поддерживает переходы из обработчика и ссылки между сервисами.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Описание параметров и хуков — в разделе `,(0,c.jsx)(t.a,{href:`?path=/docs/utils-platform-navigation-api--docs`,children:`API`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`откуда-берётся-навигация`,children:`Откуда берётся навигация`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`root`}),` регистрирует микрофронты в Single-SPA и передаёт им объект `,(0,c.jsx)(t.code,{children:`navigation`}),` в `,(0,c.jsx)(t.code,{children:`customProps`}),`. Поле `,(0,c.jsx)(t.code,{children:`navigation.baseUrl`}),` содержит базовый путь платформы, который оболочка читает из HTML-элемента `,(0,c.jsx)(t.code,{children:`<base>`}),`. Маршруты сервисов находятся под `,(0,c.jsx)(t.code,{children:`/services/<mountPath>`}),` относительно этого базового пути.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`baseUrl`}),` и `,(0,c.jsx)(t.code,{children:`basename`}),` решают разные задачи. `,(0,c.jsx)(t.code,{children:`baseUrl`}),` относится ко всей платформе, а `,(0,c.jsx)(t.code,{children:`basename`}),` задаёт область роутера конкретного микрофронта. Рабочий стол в `,(0,c.jsx)(t.code,{children:`platform`}),` настраивает `,(0,c.jsx)(t.code,{children:`basename`}),` своего React Router из `,(0,c.jsx)(t.code,{children:`<base>`}),`. Карточки React-приложений используют `,(0,c.jsx)(t.code,{children:`Link`}),` этого роутера, а карточки с готовым адресом используют обычную ссылку `,(0,c.jsx)(t.code,{children:`<a>`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`подключение-в-микрофронте`,children:`Подключение в микрофронте`}),`
`,(0,c.jsxs)(t.p,{children:[`Оборачивайте ветку приложения, которая использует хуки навигации, в `,(0,c.jsx)(t.code,{children:`PlatformNavigationProvider`}),`. Передайте объект `,(0,c.jsx)(t.code,{children:`navigation`}),` из входных пропсов микрофронта. Провайдер даёт компонентам доступ к этому объекту через контекст.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`export function MicrofrontendRoot({
  navigation,
  children,
}: PropsWithChildren<{ navigation: PlatformNavigation }>) {
  return (
    <PlatformNavigationProvider navigation={navigation}>
      {children}
    </PlatformNavigationProvider>
  );
}
`})}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`usePlatformNavigation`}),` и `,(0,c.jsx)(t.code,{children:`usePlatformLink`}),` требуют провайдер. Если объект навигации уже доступен напрямую, например в функции-обработчике вне React, можно вызывать его методы напрямую.`]}),`
`,(0,c.jsx)(t.h2,{id:`переход-из-обработчика`,children:`Переход из обработчика`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`navigateToPlatformUrl(path)`}),` — переход по пути относительно корня платформы, например `,(0,c.jsx)(t.code,{children:`/services/tasks`}),`. Метод добавляет `,(0,c.jsx)(t.code,{children:`baseUrl`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`navigateToUrl(url)`}),` — переход по готовому адресу. Метод передаёт URL в Single-SPA как есть.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`navigateToHome()`}),` — переход на главную платформы без параметров запроса и фрагмента текущего URL.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Например, после завершения действия можно предложить открыть другой сервис или вернуться на рабочий стол:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`export function CompletionActions() {
  const navigation = usePlatformNavigation();

  return (
    <>
      <Button
        onClick={() => navigation.navigateToPlatformUrl('/services/tasks')}
      >
        Перейти к задачам
      </Button>
      <Button view="secondary" onClick={() => navigation.navigateToHome()}>
        На главную
      </Button>
    </>
  );
}
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Если приложение уже получило готовый адрес, вызовите `,(0,c.jsx)(t.code,{children:`navigation.navigateToUrl(url)`}),`. Путь с уже добавленным префиксом не передавайте в `,(0,c.jsx)(t.code,{children:`navigateToPlatformUrl`}),`, иначе префикс добавится второй раз.`]}),`
`,(0,c.jsx)(t.h2,{id:`когда-возможна-перезагрузка`,children:`Когда возможна перезагрузка`}),`
`,(0,c.jsxs)(t.p,{children:[`Single-SPA выполняет обычные переходы между сервисами в рамках текущего документа. При входе в изолированное приложение или выходе из него `,(0,c.jsx)(t.code,{children:`root`}),` может загрузить новый документ. Если после перехода нужны данные предыдущего экрана, передайте их через параметры маршрута или другое хранилище, которое переживает перезагрузку.`]}),`
`,(0,c.jsxs)(t.h2,{id:`useplatformlink--ссылка-на-другой-сервис`,children:[(0,c.jsx)(t.code,{children:`usePlatformLink`}),` — ссылка на другой сервис`]}),`
`,(0,c.jsxs)(t.p,{children:[`Используйте `,(0,c.jsx)(t.code,{children:`usePlatformLink`}),`, когда переход на другой экран платформы должен работать как обычная ссылка. Например, `,(0,c.jsx)(t.code,{children:`Button as="a"`}),` выглядит как кнопка, а браузер видит ссылку с адресом. Её можно скопировать через контекстное меню или открыть в новой вкладке. При обычном клике хук использует навигацию платформы, чтобы открыть нужный экран в текущей вкладке без перезагрузки страницы. Для переходов с участием изолированных приложений действуют условия перезагрузки, описанные выше.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Вызывайте `,(0,c.jsx)(t.code,{children:`usePlatformLink(path)`}),` внутри `,(0,c.jsx)(t.code,{children:`PlatformNavigationProvider`}),`. `,(0,c.jsx)(t.code,{children:`path`}),` — путь от корня платформы без `,(0,c.jsx)(t.code,{children:`baseUrl`}),`. Начальный слеш необязателен. В путь можно включить параметры запроса и фрагмент URL.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`href`}),` — адрес для нативной ссылки `,(0,c.jsx)(t.code,{children:`<a>`}),`. Например, при `,(0,c.jsx)(t.code,{children:`baseUrl = '/portal/'`}),` и `,(0,c.jsx)(t.code,{children:`path = '/services/tasks?view=mine#list'`}),` получится `,(0,c.jsx)(t.code,{children:`/portal/services/tasks?view=mine#list`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`onClick`}),` — обработчик обычного клика левой кнопкой. Он отменяет стандартный переход браузера и вызывает `,(0,c.jsx)(t.code,{children:`navigation.navigateToPlatformUrl(path)`}),`. Клики с модификаторами и средней кнопкой обрабатывает браузер.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`ссылка-в-текущей-вкладке-без-перезагрузки-страницы`,children:`Ссылка в текущей вкладке без перезагрузки страницы`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`export function TasksLink() {
  const link = usePlatformLink('/services/tasks?view=mine#list');

  return (
    <Button as="a" {...link}>
      Мои задачи
    </Button>
  );
}
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Если готовый URL уже есть, например для внешней ссылки, передайте его напрямую в `,(0,c.jsx)(t.code,{children:`href`}),`.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),a(),r()})))()}l();export{s as default};