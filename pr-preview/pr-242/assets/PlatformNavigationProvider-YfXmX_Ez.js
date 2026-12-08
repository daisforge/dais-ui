import{j as n}from"./react-UEdzNlUe.js";import{e2 as s}from"./vendor-CZrWEE8O.js";import{M as o}from"./WithTooltip-KJL26V4Q-ykIPC0m4.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-CJcH1IIV.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";function r(i){const e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",ul:"ul",...s(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(o,{title:"Utils/Platform Navigation/Docs"}),`
`,n.jsx(e.h1,{id:"platformnavigationprovider",children:"PlatformNavigationProvider"}),`
`,n.jsx(e.p,{children:"Используйте Platform Navigation для переходов между микрофронтами и на главную платформы. Для переходов между экранами одного микрофронта используйте его роутер."}),`
`,n.jsx(e.h2,{id:"ключевые-особенности",children:"Ключевые особенности"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Предоставляет хукам объект навигации оболочки."}),`
`,n.jsx(e.li,{children:"Поддерживает переходы из обработчика и ссылки между сервисами."}),`
`]}),`
`,n.jsxs(e.p,{children:["Описание параметров и хуков — в разделе ",n.jsx(e.a,{href:"?path=/docs/utils-platform-navigation-api--docs",children:"API"}),"."]}),`
`,n.jsx(e.h2,{id:"откуда-берётся-навигация",children:"Откуда берётся навигация"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"root"})," регистрирует микрофронты в Single-SPA и передаёт им объект ",n.jsx(e.code,{children:"navigation"})," в ",n.jsx(e.code,{children:"customProps"}),". Поле ",n.jsx(e.code,{children:"navigation.baseUrl"})," содержит базовый путь платформы, который оболочка читает из HTML-элемента ",n.jsx(e.code,{children:"<base>"}),". Маршруты сервисов находятся под ",n.jsx(e.code,{children:"/services/<mountPath>"})," относительно этого базового пути."]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"baseUrl"})," и ",n.jsx(e.code,{children:"basename"})," решают разные задачи. ",n.jsx(e.code,{children:"baseUrl"})," относится ко всей платформе, а ",n.jsx(e.code,{children:"basename"})," задаёт область роутера конкретного микрофронта. Рабочий стол в ",n.jsx(e.code,{children:"platform"})," настраивает ",n.jsx(e.code,{children:"basename"})," своего React Router из ",n.jsx(e.code,{children:"<base>"}),". Карточки React-приложений используют ",n.jsx(e.code,{children:"Link"})," этого роутера, а карточки с готовым адресом используют обычную ссылку ",n.jsx(e.code,{children:"<a>"}),"."]}),`
`,n.jsx(e.h2,{id:"подключение-в-микрофронте",children:"Подключение в микрофронте"}),`
`,n.jsxs(e.p,{children:["Оборачивайте ветку приложения, которая использует хуки навигации, в ",n.jsx(e.code,{children:"PlatformNavigationProvider"}),". Передайте объект ",n.jsx(e.code,{children:"navigation"})," из входных пропсов микрофронта. Провайдер даёт компонентам доступ к этому объекту через контекст."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`export function MicrofrontendRoot({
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
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"usePlatformNavigation"})," и ",n.jsx(e.code,{children:"usePlatformLink"})," требуют провайдер. Если объект навигации уже доступен напрямую, например в функции-обработчике вне React, можно вызывать его методы напрямую."]}),`
`,n.jsx(e.h2,{id:"переход-из-обработчика",children:"Переход из обработчика"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"navigateToPlatformUrl(path)"})," — переход по пути относительно корня платформы, например ",n.jsx(e.code,{children:"/services/tasks"}),". Метод добавляет ",n.jsx(e.code,{children:"baseUrl"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"navigateToUrl(url)"})," — переход по готовому адресу. Метод передаёт URL в Single-SPA как есть."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"navigateToHome()"})," — переход на главную платформы без параметров запроса и фрагмента текущего URL."]}),`
`]}),`
`,n.jsx(e.p,{children:"Например, после завершения действия можно предложить открыть другой сервис или вернуться на рабочий стол:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`export function CompletionActions() {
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
`,n.jsxs(e.p,{children:["Если приложение уже получило готовый адрес, вызовите ",n.jsx(e.code,{children:"navigation.navigateToUrl(url)"}),". Путь с уже добавленным префиксом не передавайте в ",n.jsx(e.code,{children:"navigateToPlatformUrl"}),", иначе префикс добавится второй раз."]}),`
`,n.jsx(e.h2,{id:"когда-возможна-перезагрузка",children:"Когда возможна перезагрузка"}),`
`,n.jsxs(e.p,{children:["Single-SPA выполняет обычные переходы между сервисами в рамках текущего документа. При входе в изолированное приложение или выходе из него ",n.jsx(e.code,{children:"root"})," может загрузить новый документ. Если после перехода нужны данные предыдущего экрана, передайте их через параметры маршрута или другое хранилище, которое переживает перезагрузку."]}),`
`,n.jsxs(e.h2,{id:"useplatformlink--ссылка-на-другой-сервис",children:[n.jsx(e.code,{children:"usePlatformLink"})," — ссылка на другой сервис"]}),`
`,n.jsxs(e.p,{children:["Используйте ",n.jsx(e.code,{children:"usePlatformLink"}),", когда переход на другой экран платформы должен работать как обычная ссылка. Например, ",n.jsx(e.code,{children:'Button as="a"'})," выглядит как кнопка, а браузер видит ссылку с адресом. Её можно скопировать через контекстное меню или открыть в новой вкладке. При обычном клике хук использует навигацию платформы, чтобы открыть нужный экран в текущей вкладке без перезагрузки страницы. Для переходов с участием изолированных приложений действуют условия перезагрузки, описанные выше."]}),`
`,n.jsxs(e.p,{children:["Вызывайте ",n.jsx(e.code,{children:"usePlatformLink(path)"})," внутри ",n.jsx(e.code,{children:"PlatformNavigationProvider"}),". ",n.jsx(e.code,{children:"path"})," — путь от корня платформы без ",n.jsx(e.code,{children:"baseUrl"}),". Начальный слеш необязателен. В путь можно включить параметры запроса и фрагмент URL."]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"href"})," — адрес для нативной ссылки ",n.jsx(e.code,{children:"<a>"}),". Например, при ",n.jsx(e.code,{children:"baseUrl = '/portal/'"})," и ",n.jsx(e.code,{children:"path = '/services/tasks?view=mine#list'"})," получится ",n.jsx(e.code,{children:"/portal/services/tasks?view=mine#list"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"onClick"})," — обработчик обычного клика левой кнопкой. Он отменяет стандартный переход браузера и вызывает ",n.jsx(e.code,{children:"navigation.navigateToPlatformUrl(path)"}),". Клики с модификаторами и средней кнопкой обрабатывает браузер."]}),`
`]}),`
`,n.jsx(e.h3,{id:"ссылка-в-текущей-вкладке-без-перезагрузки-страницы",children:"Ссылка в текущей вкладке без перезагрузки страницы"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`export function TasksLink() {
  const link = usePlatformLink('/services/tasks?view=mine#list');

  return (
    <Button as="a" {...link}>
      Мои задачи
    </Button>
  );
}
`})}),`
`,n.jsxs(e.p,{children:["Если готовый URL уже есть, например для внешней ссылки, передайте его напрямую в ",n.jsx(e.code,{children:"href"}),"."]})]})}function g(i={}){const{wrapper:e}={...s(),...i.components};return e?n.jsx(e,{...i,children:n.jsx(r,{...i})}):r(i)}export{g as default};
