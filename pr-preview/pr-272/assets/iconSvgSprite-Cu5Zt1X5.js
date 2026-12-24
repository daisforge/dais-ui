import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{_ as n,f as r,v as i}from"./blocks-BEgF7ds0.js";import{vi as a,yi as o}from"./vendor-CMEBp4W4.js";function s(e){let t={a:`a`,code:`code`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(r,{parameters:{layout:`centered`},title:`Images/IconSvgSprite`}),`
`,(0,l.jsx)(n,{children:`IconSvgSprite`}),`
`,(0,l.jsx)(t.h3,{id:`компонент-для-отрисовки-svg-спрайтов`,children:`Компонент для отрисовки SVG спрайтов`}),`
`,(0,l.jsx)(t.hr,{}),`
`,(0,l.jsx)(t.h4,{id:`использование`,children:`Использование`}),`
`,(0,l.jsxs)(t.p,{children:[`В `,(0,l.jsx)(t.code,{children:`iconUrl`}),` передается url `,(0,l.jsx)(t.code,{children:`https://cdn.dddd.ru/FileWithSprites.svg`}),` на файл содержащий спрайты иконок и ссылка на необходимую иконку `,(0,l.jsx)(t.code,{children:`#IconId`}),`.
Используется в finai-admin, finai-header, finai-platform.
Для этих микрофронтов url к картинке приходит в формате `,(0,l.jsx)(t.code,{children:`/pl/static-res/finai_icons/sprite-{size}-1.svg#IconAvatar-{size}`}),`,
в которых плейсхолдер `,(0,l.jsx)(t.code,{children:`{size}`}),` в компоненте заменяется пропсом `,(0,l.jsx)(t.code,{children:`size`}),`. При отсутствии плейсхолдеров будет использоваться исходный url к спрайту.`]}),`
`,(0,l.jsx)(t.pre,{children:(0,l.jsx)(t.code,{className:`language-jsx`,children:`import { IconSvgSprite } from '@daisforge/ui';

<IconSvgSprite iconUrl="https://cdn.dddd.ru/FileWithSprites.svg#IconId" />;
`})}),`
`,(0,l.jsx)(t.h3,{id:`пропсы`,children:`Пропсы`}),`
`,(0,l.jsx)(t.pre,{children:(0,l.jsx)(t.code,{className:`language-js`,children:`type Props = {
  // url иконки
  iconUrl: string,
  // размер иконки, default = 's'
  size?: 'xs' | 's' | 'm',
  // цвет иконки
  color?: string,
  // css класс
  className?: string
};
`})}),`
`,(0,l.jsx)(t.h3,{id:`механизм-работы-svg-спрайтов`,children:`Механизм работы SVG спрайтов`}),`
`,(0,l.jsxs)(t.p,{children:[`Документация `,(0,l.jsx)(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/SVG/Element/symbol`,rel:`nofollow`,children:`<symbol>`}),` `,(0,l.jsx)(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/SVG/Element/use`,rel:`nofollow`,children:`<use>`})]}),`
`,(0,l.jsxs)(t.ul,{children:[`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`<symbol id="Icon-1">`}),` - определяем иконку внутри тэга `,(0,l.jsx)(t.code,{children:`symbol`}),`, атрибут `,(0,l.jsx)(t.code,{children:`id`}),` используется в качестве ссылки на иконку`]}),`
`]}),`
`,(0,l.jsx)(t.pre,{children:(0,l.jsx)(t.code,{className:`language-svg`,children:`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" style="display: none;" ... >
  <symbol id="Icon1" width="100%" viewBox="0 0 24 24" ... >
    <g><path ... </g>
  </symbol>
  <symbol id="Icon2" width="100%" viewBox="0 0 24 24" ... >
     <g><path ... </g>
  </symbol>
</svg>
`})}),`
`,(0,l.jsxs)(t.ul,{children:[`
`,(0,l.jsxs)(t.li,{children:[`Используем иконку с помощью тэга `,(0,l.jsx)(t.code,{children:`<use>`})]}),`
`]}),`
`,(0,l.jsx)(t.pre,{children:(0,l.jsx)(t.code,{className:`language-svg`,children:`<svg width="100%" viewBox="0 0 16 16" ... >
  <use xlinkHref="https://cdn.dddd.ru/FileWithSprites.svg#Icon1" />
</svg>

`})})]})}function c(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,l.jsx)(t,{...e,children:(0,l.jsx)(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=t(),a(),i()})))()}u();export{c as default};