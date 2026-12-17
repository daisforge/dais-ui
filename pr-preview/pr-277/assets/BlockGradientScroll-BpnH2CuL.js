import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,p as i,r as a,v as o}from"./blocks-DCyYL5AQ.js";import{vi as s,yi as c}from"./vendor-BkL9tTI9.js";import{a as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./BlockGradientScroll.stories-CrGrTj3S.js";function g(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...c(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(n,{of:h,name:`Docs`}),`
`,(0,v.jsx)(t.h1,{id:`blockgradientscroll`,children:`BlockGradientScroll`}),`
`,(0,v.jsx)(t.p,{children:`Градиент-индикатор скролла — визуальная подсказка пользователю, что контент можно скроллить.`}),`
`,(0,v.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsx)(t.li,{children:`Автоматически появляется при наличии скролла`}),`
`,(0,v.jsx)(t.li,{children:`Плавно исчезает при достижении конца`}),`
`,(0,v.jsx)(t.li,{children:`Доступен как компонент и как миксин для styled-components`}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[`Основано на CSS `,(0,v.jsx)(t.code,{children:`animation-timeline`}),` — `,(0,v.jsx)(t.a,{href:`https://caniuse.com/?search=animation-timeline`,rel:`nofollow`,children:`поддержка браузеров`})]}),`
`,(0,v.jsxs)(t.li,{children:[`Тема определяется один раз в момент создания компонента/стилей (`,(0,v.jsx)(t.code,{children:`getActiveTheme()`}),`), при переключении темы градиент не обновится автоматически`]}),`
`,(0,v.jsxs)(t.li,{children:[`Компонент автоматически получает padding через `,(0,v.jsx)(t.code,{children:`getComputedStyle`}),` — prop не нужен`]}),`
`,(0,v.jsx)(t.li,{children:`Миксин принимает padding и сам применяет его к контейнеру — дублирование не требуется`}),`
`,(0,v.jsxs)(t.li,{children:[`Variant `,(0,v.jsx)(t.code,{children:`white`}),` (default) — белый/тёмный фон; `,(0,v.jsx)(t.code,{children:`gray`}),` — серый фон`]}),`
`,(0,v.jsxs)(t.li,{children:[`Проп `,(0,v.jsx)(t.code,{children:`$css`}),` устарел — используйте `,(0,v.jsx)(t.code,{children:`className`}),` или `,(0,v.jsx)(t.code,{children:`style`}),`; `,(0,v.jsx)(t.code,{children:`$css`}),` будет удалён в следующей major-версии`]}),`
`,(0,v.jsxs)(t.li,{children:[`Миксин `,(0,v.jsx)(t.code,{children:`BlockGradientScrollMixin`}),` и тип `,(0,v.jsx)(t.code,{children:`BlockGradientScrollOptions`}),` устарели — используйте компонент или класс `,(0,v.jsx)(t.code,{children:`utilityClassNames.blockGradientScroll`}),`; миксин будет удалён в следующей major-версии`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`экспорты`,children:`Экспорты`}),`
`,(0,v.jsx)(t.h3,{id:`компонент`,children:`Компонент`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`BlockGradientScroll`}),` — React-компонент (`,(0,v.jsx)(t.code,{children:`@daisforge/ui`}),`)`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`BlockGradientScrollProps`}),` — Тип пропсов (`,(0,v.jsx)(t.code,{children:`@daisforge/ui`}),`)`]}),`
`]}),`
`,(0,v.jsx)(t.h3,{id:`css-класс`,children:`CSS-класс`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`utilityClassNames.blockGradientScroll`}),` — класс `,(0,v.jsx)(t.code,{children:`df-block-gradient-scroll`}),` (`,(0,v.jsx)(t.code,{children:`@daisforge/ui`}),`): тема берётся из `,(0,v.jsx)(t.code,{children:`data-theme`}),` на `,(0,v.jsx)(t.code,{children:`<html>`}),`, отступы — переменные `,(0,v.jsx)(t.code,{children:`--block-gradient-top`}),`, `,(0,v.jsx)(t.code,{children:`--block-gradient-right`}),`, `,(0,v.jsx)(t.code,{children:`--block-gradient-bottom`}),`, `,(0,v.jsx)(t.code,{children:`--block-gradient-left`}),` (константы `,(0,v.jsx)(t.code,{children:`BLOCK_GRADIENT_VAR_*`}),`)`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`utilityClassNames.blockGradientScrollGray`}),` — модификатор `,(0,v.jsx)(t.code,{children:`df-block-gradient-scroll--gray`}),`, как `,(0,v.jsx)(t.code,{children:`variant: 'gray'`})]}),`
`]}),`
`,(0,v.jsx)(t.h3,{id:`миксин-устарел`,children:`Миксин (устарел)`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`BlockGradientScrollMixin`}),` — Основной миксин (`,(0,v.jsx)(t.code,{children:`@daisforge/ui/mixins`}),`). `,(0,v.jsx)(t.strong,{children:`Устарел`}),`: используйте компонент или класс `,(0,v.jsx)(t.code,{children:`utilityClassNames.blockGradientScroll`}),`, будет удалён в следующей major-версии`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`BlockGradientScrollPadding`}),` — Тип для padding (`,(0,v.jsx)(t.code,{children:`@daisforge/ui/mixins`}),`)`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`BlockGradientScrollVariant`}),` — Тип для variant (`,(0,v.jsx)(t.code,{children:`@daisforge/ui/mixins`}),`)`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`BlockGradientScrollOptions`}),` — Тип опций миксина (`,(0,v.jsx)(t.code,{children:`@daisforge/ui/mixins`}),`)`]}),`
`]}),`
`,(0,v.jsx)(t.h3,{id:`внутренние-для-кастомизации`,children:`Внутренние (для кастомизации)`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`blockGradientScrollContainerStyles`}),` — Базовые стили контейнера`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`blockGradientScrollAfterStyles`}),` — Стили псевдоэлемента ::after`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`blockGradientScrollKeyframes`}),` — Keyframes анимации`]}),`
`]}),`
`,(0,v.jsx)(t.hr,{}),`
`,(0,v.jsx)(t.h2,{id:`использование`,children:`Использование`}),`
`,(0,v.jsx)(t.h3,{id:`компонент-1`,children:`Компонент`}),`
`,(0,v.jsxs)(t.p,{children:[`Компонент `,(0,v.jsx)(t.strong,{children:`автоматически`}),` получает padding'и из ваших стилей — просто укажите их в `,(0,v.jsx)(t.code,{children:`style`}),` или `,(0,v.jsx)(t.code,{children:`className`}),`:`]}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`
// Компонент сам определит padding из style
<BlockGradientScroll
variant="white"
style={{
  maxHeight: 300,
  overflowY: 'auto',
  padding: 24,
  background: '#ffffff',
}}
>
{children}
</BlockGradientScroll>
`}),`
`,(0,v.jsx)(t.h3,{id:`css-класс-1`,children:`CSS-класс`}),`
`,(0,v.jsxs)(t.p,{children:[`Класс задаёт padding контейнера из переменных `,(0,v.jsx)(t.code,{children:`--block-gradient-*`}),`, они же растягивают градиент:`]}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`
import { utilityClassNames } from '@daisforge/ui';

<div
className={utilityClassNames.blockGradientScroll}
style={{
  maxHeight: 300,
  overflowY: 'auto',
  '--block-gradient-top': '24px',
  '--block-gradient-right': '24px',
  '--block-gradient-bottom': '24px',
  '--block-gradient-left': '24px',
} as React.CSSProperties}
>
{children}
</div>
`}),`
`,(0,v.jsx)(t.h3,{id:`миксин-устарел-1`,children:`Миксин (устарел)`}),`
`,(0,v.jsxs)(t.p,{children:[`Миксин `,(0,v.jsx)(t.strong,{children:`сам применяет padding`}),` к контейнеру — не нужно дублировать:`]}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`
// Миксин сам применит padding: 24px ко всем сторонам
const Box = styled.div\`
max-height: 300px;
overflow-y: auto;
background: #ffffff;

\${BlockGradientScrollMixin({ padding: 24, variant: 'white' })}
\`;
`}),`
`,(0,v.jsx)(t.hr,{}),`
`,(0,v.jsx)(t.h2,{id:`примеры`,children:`Примеры`}),`
`,(0,v.jsx)(t.h3,{id:`1-базовый-компонент`,children:`1. Базовый компонент`}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`
import { BlockGradientScroll } from '@daisforge/ui';

// Padding автоматически подхватывается из style

<BlockGradientScroll
variant="white"
style={{
  maxHeight: 300,
  overflowY: 'auto',
  padding: 24,
  background: '#ffffff',
}}
>
<Item />
<Item />
<Item />
</BlockGradientScroll>
`}),`
`,(0,v.jsx)(a,{of:d}),`
`,(0,v.jsx)(t.h3,{id:`2-миксин-styled-components`,children:`2. Миксин (styled-components)`}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`
import { BlockGradientScrollMixin } from '@daisforge/ui/mixins';
import styled from 'styled-components';

// Миксин сам применяет padding — дублирование не нужно
const ScrollableBox = styled.div\`
max-height: 300px;
overflow-y: auto;
background: #ffffff;

\${BlockGradientScrollMixin({ padding: 24, variant: 'white' })}
\`;

<ScrollableBox>
<Item />
<Item />
</ScrollableBox>
`}),`
`,(0,v.jsx)(a,{of:p}),`
`,(0,v.jsx)(t.h3,{id:`3-мало-контента--градиент-скрыт`,children:`3. Мало контента — градиент скрыт`}),`
`,(0,v.jsxs)(t.p,{children:[`Если контент помещается без скролла, градиент автоматически скрыт (`,(0,v.jsx)(t.code,{children:`opacity: 0`}),`).`]}),`
`,(0,v.jsx)(a,{of:l}),`
`,(0,v.jsx)(t.h3,{id:`4-несколько-контейнеров`,children:`4. Несколько контейнеров`}),`
`,(0,v.jsxs)(t.p,{children:[`Каждый контейнер работает независимо благодаря `,(0,v.jsx)(t.code,{children:`scroll-timeline`}),`.`]}),`
`,(0,v.jsx)(a,{of:u}),`
`,(0,v.jsx)(t.h3,{id:`5-способы-стилизации`,children:`5. Способы стилизации`}),`
`,(0,v.jsxs)(t.p,{children:[`Компонент поддерживает три способа кастомизации: `,(0,v.jsx)(t.code,{children:`style`}),`, `,(0,v.jsx)(t.code,{children:`className`}),` и устаревший `,(0,v.jsx)(t.code,{children:`$css`}),` (будет удалён в следующей major-версии).`]}),`
`,(0,v.jsx)(a,{of:f}),`
`,(0,v.jsxs)(t.blockquote,{children:[`
`,(0,v.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,v.jsx)(t.a,{href:`?path=/docs/organisms-blockgradientscroll-api--docs`,children:`BlockGradientScroll API`})]}),`
`]}),`
`,(0,v.jsx)(r,{})]})}function _(e={}){let{wrapper:t}={...c(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=t(),s(),o(),m()})))()}y();export{_ as default};