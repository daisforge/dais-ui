import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DCyYL5AQ.js";import{vi as a,yi as o}from"./vendor-BkL9tTI9.js";import{n as s,t as c}from"./SplitView.stories-FQp_TZ7N.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`splitview`,children:`SplitView`}),`
`,(0,d.jsx)(t.p,{children:`Контейнер с возможностью разделения основного контента и дополнительного в боковом меню.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Resize через разделитель между контентами (зажатие и движение курсора)`}),`
`,(0,d.jsx)(t.li,{children:`Полноэкранный режим для sidebar`}),`
`,(0,d.jsx)(t.li,{children:`Скрытие sidebar полностью`}),`
`,(0,d.jsx)(t.li,{children:`Гибкая настройка ширины sidebar в процентах и пикселях`}),`
`,(0,d.jsxs)(t.li,{children:[`Колбек `,(0,d.jsx)(t.code,{children:`onResize`}),` для отслеживания размеров`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`css-переменные`,children:`CSS-переменные`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`--main-width`}),` — ширина основного блока`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`--separator-width`}),` — ширина разделителя`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`--sidebar-width`}),` — ширина sidebar`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`--sidebar-width-in-px`}),` — ширина sidebar в пикселях`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Объект `,(0,d.jsx)(t.code,{children:`splitViewClassNames`}),` доступен для импорта. Включает классы: `,(0,d.jsx)(t.code,{children:`container`}),`, `,(0,d.jsx)(t.code,{children:`separator`}),`, `,(0,d.jsx)(t.code,{children:`separatorButton`}),`, `,(0,d.jsx)(t.code,{children:`mainBlock`}),`, `,(0,d.jsx)(t.code,{children:`sidebarBlock`}),` и другие`]}),`
`,(0,d.jsx)(t.li,{children:`Как контентный заполнитель для sidebar рекомендуется использовать компонент Widget с его compound-компонентами`}),`
`,(0,d.jsxs)(t.li,{children:[`При использовании внутри PageLayout установите `,(0,d.jsx)(t.code,{children:`insidePageLayout={true}`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`sidebar.content`}),` принимает `,(0,d.jsx)(t.code,{children:`ReactNode`}),` или callback с размерами для адаптива`]}),`
`,(0,d.jsxs)(t.li,{children:[`По умолчанию адаптив на viewport `,(0,d.jsx)(t.code,{children:`<= 1280px`}),` включен; временно отключить его можно через deprecated-проп `,(0,d.jsx)(t.code,{children:`disableMediaAdaptive`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Проп `,(0,d.jsx)(t.code,{children:`$css`}),` устарел — используйте `,(0,d.jsx)(t.code,{children:`className`}),` или `,(0,d.jsx)(t.code,{children:`style`}),` корня; `,(0,d.jsx)(t.code,{children:`$css`}),` будет удалён в следующей major-версии`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`использование-адаптивного-sidebarcontent`,children:`Использование адаптивного sidebar.content`}),`
`,(0,d.jsxs)(t.p,{children:[`Если контент sidebar не должен менять размеры, передавайте обычный `,(0,d.jsx)(t.code,{children:`ReactNode`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<SplitView
  mainContent={<Content />}
  sidebar={{
    isOpened: true,
    content: <Widget />,
  }}
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Если внутри sidebar есть Avatar, который должен уменьшаться на 1280px, передавайте callback и используйте `,(0,d.jsx)(t.code,{children:`avatarSize`}),` из аргумента:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<SplitView
  mainContent={<Content />}
  sidebar={{
    isOpened: true,
    content: ({ avatarSize }) => (
      <Widget>
        <Widget.Header
          title="Заголовок"
          titleLeftSlot={<Avatar size={avatarSize} name="User" />}
        />
      </Widget>
    ),
  }}
/>
`})}),`
`,(0,d.jsx)(t.p,{children:`Размер, который приходит в callback:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{children:`avatarSize
| viewport <= 1280px  | viewport > 1280px |
| m                   | l                 |
`})}),`
`,(0,d.jsx)(t.p,{children:`Дефолтный min-width sidebar:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{children:`sidebar min-width
| viewport <= 1280px | viewport > 1280px |
| 440px              | 600px             |
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`/docs/layout-organisms-splitview-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};