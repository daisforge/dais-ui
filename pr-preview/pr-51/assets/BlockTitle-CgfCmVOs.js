import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-BjrNWTpJ.js";import{Tn as a,wn as o}from"./vendor-WiLXCmgM.js";import{n as s,t as c}from"./BlockTitle.stories-DgepvpgH.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`blocktitle`,children:`BlockTitle`}),`
`,(0,d.jsx)(t.p,{children:`Компонент заголовка блока с поддержкой слотов для дополнительных элементов и кнопки «назад».`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Настраиваемый размер заголовка через вариант типографики (`,(0,d.jsx)(t.code,{children:`titleSize`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Описание под заголовком (`,(0,d.jsx)(t.code,{children:`description`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Слоты: `,(0,d.jsx)(t.code,{children:`titleLeftSlot`}),`, `,(0,d.jsx)(t.code,{children:`titleRightSlot`}),`, `,(0,d.jsx)(t.code,{children:`topSlot`}),`, `,(0,d.jsx)(t.code,{children:`rightSlot`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Настройка тултипа обрезанного заголовка (ширина, позиция) через `,(0,d.jsx)(t.code,{children:`titleTooltipProps`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Кнопка «назад» через `,(0,d.jsx)(t.code,{children:`onBackButtonClick`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомизация контейнера через `,(0,d.jsx)(t.code,{children:`containerProps`}),` (Box с `,(0,d.jsx)(t.code,{children:`$css`}),`)`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`compound-компоненты`,children:`Compound-компоненты`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`BlockTitle.UsefulKnowledgeButton`}),` — кнопка «Полезно знать» для `,(0,d.jsx)(t.code,{children:`rightSlot`}),`. `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-usefulknowledgebutton--docs`,children:`Документация компонента`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Компонент можно стилизовать: обернув в `,(0,d.jsx)(t.code,{children:`styled`}),`, используя `,(0,d.jsx)(t.code,{children:`$css`}),` в `,(0,d.jsx)(t.code,{children:`containerProps`}),`, или используя объект `,(0,d.jsx)(t.code,{children:`blockTitleClassNames`}),` для обращения к подэлементам`]}),`
`,(0,d.jsxs)(t.li,{children:[`Слоты `,(0,d.jsx)(t.code,{children:`titleLeftSlot`}),`, `,(0,d.jsx)(t.code,{children:`titleRightSlot`}),`, `,(0,d.jsx)(t.code,{children:`topSlot`}),`, `,(0,d.jsx)(t.code,{children:`rightSlot`}),` принимают `,(0,d.jsx)(t.code,{children:`ReactNode`}),` или callback с размерами для адаптива`]}),`
`,(0,d.jsxs)(t.li,{children:[`По умолчанию адаптив на viewport `,(0,d.jsx)(t.code,{children:`<= 1280px`}),` включен; временно отключить его можно через deprecated-проп `,(0,d.jsx)(t.code,{children:`disableMediaAdaptive`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`тултип-заголовка`,children:`Тултип заголовка`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`title`}),` оборачивается в `,(0,d.jsx)(t.code,{children:`TypographyWithAutoTooltip`}),`: если текст не помещается в две строки, при наведении показывается тултип с полным заголовком. По умолчанию ширина тултипа не ограничена, поэтому длинный заголовок вытягивается в одну строку. Ограничить ширину и задать позицию можно через `,(0,d.jsx)(t.code,{children:`titleTooltipProps`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<BlockTitle
  title="Очень длинный заголовок страницы"
  titleTooltipProps={{ maxWidth: '300px', placement: 'bottom-start' }}
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`titleTooltipProps`}),` принимает пропсы `,(0,d.jsx)(t.code,{children:`Tooltip`}),` (кроме `,(0,d.jsx)(t.code,{children:`text`}),`, `,(0,d.jsx)(t.code,{children:`target`}),`, `,(0,d.jsx)(t.code,{children:`trigger`}),`, `,(0,d.jsx)(t.code,{children:`opened`}),`, которыми управляет сам компонент): `,(0,d.jsx)(t.code,{children:`maxWidth`}),`, `,(0,d.jsx)(t.code,{children:`minWidth`}),`, `,(0,d.jsx)(t.code,{children:`placement`}),`, `,(0,d.jsx)(t.code,{children:`view`}),`, `,(0,d.jsx)(t.code,{children:`offset`}),`, `,(0,d.jsx)(t.code,{children:`mouseEnterDelay`}),` и другие.`]}),`
`,(0,d.jsx)(t.h2,{id:`использование-адаптивных-слотов`,children:`Использование адаптивных слотов`}),`
`,(0,d.jsxs)(t.p,{children:[`Если слот не должен менять размеры, передавайте обычный `,(0,d.jsx)(t.code,{children:`ReactNode`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<BlockTitle title="Title" titleRightSlot={<IconPlasma size="s" />} />
`})}),`
`,(0,d.jsx)(t.p,{children:`Если в слоте есть иконка, Badge или кнопки, передавайте callback и используйте размеры из аргумента:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<BlockTitle
  title="Страница"
  titleSize="H4"
  titleRightSlot={({ titleBadgeSize }) => (
    <Badge size={titleBadgeSize} view="default" text="Label" />
  )}
  rightSlot={({ buttonSize, actionIconSize }) => (
    <div style={{ display: 'flex', gap: s.x4 }}>
      <IconButton size={buttonSize} view="secondary">
        <IconDotsVerticalCenteredOutline
          size={actionIconSize}
          color="inherit"
        />
      </IconButton>
      <Button size={buttonSize} view="secondary">
        Label
      </Button>
      <Button size={buttonSize} view="accent">
        Label
      </Button>
    </div>
  )}
/>
`})}),`
`,(0,d.jsx)(t.p,{children:`Размеры, которые приходят в callback (в зависимости от viewport):`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{children:`| Поле                                         | <= 1280px | > 1280px |
| -------------------------------------------- | --------- | -------- |
| buttonSize                                   | xs        | s        |
| actionIconSize                               | xs        | s        |
| titleIconSize (для H4/H5)                    | xs        | s        |
| titleBadgeSize (для H4/H5)                   | s         | m        |
| titleIconSize (для остальных)                | s         | s        |
| titleBadgeSize (для остальных)               | m         | m        |
`})}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%B7%D0%B8%D1%86%D0%B8%D0%B8-blocktitle-api--docs`,children:`BlockTitle API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};