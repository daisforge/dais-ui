import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-95noi-83.js";import{vi as a,yi as o}from"./vendor-DZLvcSuk.js";import{n as s,t as c}from"./PageLayout.stories-CCC44Sfw.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`pagelayout`,children:`PageLayout`}),`
`,(0,d.jsxs)(t.p,{children:[`Обёртка страницы микрофронта. Управляет отступом под fixed-шапку (`,(0,d.jsx)(t.code,{children:`padding-top`}),`), боковыми/нижними паддингами по брейкпоинтам и центрированием контента.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Отступ под fixed-шапку`}),` — `,(0,d.jsx)(t.code,{children:`padding-top`}),` по CSS-переменной `,(0,d.jsx)(t.code,{children:`--global-header-height`}),` (fallback 72px)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Отступ под PageAlert`}),` — к `,(0,d.jsx)(t.code,{children:`padding-top`}),` прибавляется `,(0,d.jsx)(t.code,{children:`--global-page-alert-height`}),` (fallback 0px), которую задаёт PageAlert с `,(0,d.jsx)(t.code,{children:`opened`}),`. Высота анимируется — отступ меняется вместе с ней`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Центрирование`}),` — `,(0,d.jsx)(t.code,{children:`max-width: 1920px`}),` + `,(0,d.jsx)(t.code,{children:`margin-inline: auto`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Адаптивные паддинги`}),` — боковые и нижние отступы меняются по брейкпоинтам`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`min-height: 100dvh`}),` — страница всегда занимает минимум один экран`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`display: flex`}),` — дочерний контент автоматически растягивается на всю высоту`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`типичные-композиции`,children:`Типичные композиции`}),`
`,(0,d.jsx)(t.h3,{id:`pagelayout--layout`,children:`PageLayout + Layout`}),`
`,(0,d.jsx)(t.p,{children:`Базовый сценарий — обёртка страницы с сеткой контента:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<PageLayout>
  <Layout variant="V1_1" headerSlot={...} mainSlot={...} />
</PageLayout>
`})}),`
`,(0,d.jsx)(t.h3,{id:`pagelayout--splitview`,children:`PageLayout + SplitView`}),`
`,(0,d.jsx)(t.p,{children:`SplitView внутри PageLayout. Sidebar ограничен шириной контейнера, не прижимается к краю viewport:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<PageLayout>
  <SplitView
    mainContent={
      <Layout variant="V1_1" headerSlot={...} mainSlot={...} />
    }
    sidebar={{ content: ..., isOpened: sidebarOpen }}
  />
</PageLayout>
`})}),`
`,(0,d.jsx)(t.h3,{id:`pagelayout--splitview--leftpanel`,children:`PageLayout + SplitView + LeftPanel`}),`
`,(0,d.jsxs)(t.p,{children:[`LeftPanel — часть `,(0,d.jsx)(t.code,{children:`mainSlot`}),` внутри Layout:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<PageLayout>
  <SplitView
    mainContent={
      <Layout
        variant="V1_1"
        headerSlot={...}
        mainSlot={
          <FlexContainer>
            <LeftPanel ... />
            <MainArea>контент</MainArea>
          </FlexContainer>
        }
      />
    }
    sidebar={{ content: ..., isOpened: sidebarOpen }}
  />
</PageLayout>
`})}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`PageLayout`}),` — это `,(0,d.jsx)(t.strong,{children:`viewport-level`}),` обёртка. Используйте как корневой контейнер страницы, внутри которого размещается `,(0,d.jsx)(t.code,{children:`Layout`}),` и другие композиционные компоненты`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`PageLayout`}),` отвечает за отступы от шапки, padding краёв и центрирование (`,(0,d.jsx)(t.code,{children:`max-width`}),`). Используется 1 раз на страницу`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Layout`}),` отвечает за колонки, гаттеры, хедер контента. Размещается внутри `,(0,d.jsx)(t.code,{children:`PageLayout`})]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов и CSS-переменных — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%B7%D0%B8%D1%86%D0%B8%D0%B8-pagelayout-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};