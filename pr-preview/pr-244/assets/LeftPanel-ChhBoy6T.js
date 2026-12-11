import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DOizNLf3.js";import{Tn as a,wn as o}from"./vendor-B45Q1Yhn.js";import{n as s,t as c}from"./LeftPanel.stories-De6-Uvib.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`leftpanel`,children:`LeftPanel`}),`
`,(0,d.jsx)(t.p,{children:`Выдвижная левая панель с анимацией открытия/закрытия и поддержкой ресайза.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Анимация сворачивания/разворачивания`}),`
`,(0,d.jsxs)(t.li,{children:[`Ресайз через разделитель (`,(0,d.jsx)(t.code,{children:`showResizeable`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Кнопка сворачивания (`,(0,d.jsx)(t.code,{children:`showToggleButton`}),`)`]}),`
`,(0,d.jsx)(t.li,{children:`Раздельный контент для развёрнутого и свёрнутого состояний`}),`
`,(0,d.jsxs)(t.li,{children:[`Управляемые состояния ширины и свёрнутости через пары из `,(0,d.jsx)(t.code,{children:`useState`})]}),`
`,(0,d.jsx)(t.li,{children:`Настраиваемые min/max ширина`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Для управления состоянием передайте `,(0,d.jsx)(t.code,{children:`collapseState`}),` и `,(0,d.jsx)(t.code,{children:`widthState`}),` — пары `,(0,d.jsx)(t.code,{children:`[value, setter]`}),` из `,(0,d.jsx)(t.code,{children:`useState`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`expandedContent`}),` отображается в развёрнутом состоянии, `,(0,d.jsx)(t.code,{children:`collapsedContent`}),` — в свёрнутом`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`collapsedFooterContent`}),` — дополнительный футер для свёрнутого состояния`]}),`
`,(0,d.jsxs)(t.li,{children:[`Слоты `,(0,d.jsx)(t.code,{children:`expandedContent`}),`, `,(0,d.jsx)(t.code,{children:`collapsedContent`}),` и `,(0,d.jsx)(t.code,{children:`collapsedFooterContent`}),` принимают `,(0,d.jsx)(t.code,{children:`ReactNode`}),` или callback с размерами для адаптива`]}),`
`,(0,d.jsxs)(t.li,{children:[`По умолчанию адаптив на viewport `,(0,d.jsx)(t.code,{children:`<= 1280px`}),` включен; временно отключить его можно через deprecated-проп `,(0,d.jsx)(t.code,{children:`disableMediaAdaptive`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`использование-адаптивных-слотов`,children:`Использование адаптивных слотов`}),`
`,(0,d.jsxs)(t.p,{children:[`Если слот не должен менять размеры, передавайте обычный `,(0,d.jsx)(t.code,{children:`ReactNode`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<LeftPanel
  expandedContent={<Widget />}
  collapsedContent={<IconButton size="s" view="secondary" />}
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Если внутри слота есть Button, IconButton, TextFieldSearch или Segment, которые должны уменьшаться на 1280px, передавайте callback и используйте `,(0,d.jsx)(t.code,{children:`buttonSize`}),` из аргумента:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<LeftPanel
  expandedContent={({ buttonSize }) => (
    <Widget>
      <Widget.Header
        bottomBlock={
          <>
            <TextFieldSearch size={buttonSize} />
            <SegmentGroup size={buttonSize}>
              <SegmentItem size={buttonSize} label="Label" value="label" />
            </SegmentGroup>
          </>
        }
      />
      <Widget.Footer>
        <Button size={buttonSize} view="secondary">
          Действие
        </Button>
      </Widget.Footer>
    </Widget>
  )}
  collapsedContent={({ buttonSize }) => (
    <IconButton size={buttonSize} view="secondary" />
  )}
/>
`})}),`
`,(0,d.jsx)(t.p,{children:`Размер, который приходит в callback:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{children:`buttonSize
| viewport <= 1280px | viewport > 1280px |
| xs                 | s                 |
`})}),`
`,(0,d.jsx)(t.p,{children:`Дефолтная ширина свёрнутой панели:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{children:`collapsed width
| viewport <= 1280px  | viewport > 1280px |
| 56px                | 72px              |
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`/docs/%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%B7%D0%B8%D1%86%D0%B8%D0%B8-leftpanel-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};