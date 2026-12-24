import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-k__jeCK3.js";import{vi as a,yi as o}from"./vendor-uFc9SfBD.js";import{n as s,t as c}from"./PageAlert.stories-RdFaCQG7.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`pagealert`,children:`PageAlert`}),`
`,(0,d.jsx)(t.p,{children:`Информационный баннер платформы. Размещается под хедером на всю ширину страницы и сообщает о статусе сервиса: сбое, плановых работах, успешном событии.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Шесть видов `,(0,d.jsx)(t.code,{children:`view`}),`: `,(0,d.jsx)(t.code,{children:`info`}),`, `,(0,d.jsx)(t.code,{children:`positive`}),`, `,(0,d.jsx)(t.code,{children:`negative`}),`, `,(0,d.jsx)(t.code,{children:`warning`}),`, `,(0,d.jsx)(t.code,{children:`custom`}),` и `,(0,d.jsx)(t.code,{children:`newYear`}),`. Вид задаёт фон и иконку, отдельно их не настроить`]}),`
`,(0,d.jsxs)(t.li,{children:[`Заголовок (`,(0,d.jsx)(t.code,{children:`title`}),`) и описание (`,(0,d.jsx)(t.code,{children:`description`}),`) выводятся в одну строку стилем `,(0,d.jsx)(t.code,{children:`BodyM`}),`. Заголовок выделен полужирным. Нужен хотя бы один из двух текстов`]}),`
`,(0,d.jsxs)(t.li,{children:[`Кнопка закрытия показывается, если передан `,(0,d.jsx)(t.code,{children:`onClose`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`opened`}),` включает управление показом: алерт задаёт высоту в CSS-переменной `,(0,d.jsx)(t.code,{children:`--global-page-alert-height`}),` на `,(0,d.jsx)(t.code,{children:`html`}),` и плавно открывается и закрывается`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`custom`}),` — без иконки, фон — изображение из `,(0,d.jsx)(t.code,{children:`image`}),`: URL, массив картинок по медиа-запросам или свой элемент`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`newYear`}),` — готовый новогодний баннер: иллюстрация встроена, ничего настраивать не нужно. По умолчанию идёт снег, `,(0,d.jsx)(t.code,{children:`snow={false}`}),` его выключает`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Алерт сам не скрывается и не хранит состояние: показом управляет приложение. По `,(0,d.jsx)(t.code,{children:`onClose`}),` передайте `,(0,d.jsx)(t.code,{children:`opened={false}`}),` или уберите алерт из разметки`]}),`
`,(0,d.jsx)(t.li,{children:`Позицию задаёт приложение: алерт ставится сразу под хедером, без отступа сверху, и игнорирует боковые отступы страницы 32px`}),`
`,(0,d.jsx)(t.li,{children:`Высота алерта по макету — 48px при любом шрифте браузера. Текст в одну строку и центрирован по вертикали`}),`
`,(0,d.jsxs)(t.li,{children:[`Для `,(0,d.jsx)(t.code,{children:`title`}),` и `,(0,d.jsx)(t.code,{children:`description`}),` вместе ориентируйтесь на 118 символов при ширине 1280px и 190 при 1920px. Сколько текста поместится, зависит от ширины символов и места, которое занимают иконка и кнопка закрытия. Если текст не помещается, он обрезается многоточием. Полный текст доступен в подсказке: она не шире 320px и переносит текст на строки, поэтому не выходит за окно`]}),`
`,(0,d.jsx)(t.li,{children:`Если заголовок и описание не помещаются в строку, место делится между ними поровну. Тот, кому хватает меньше половины, виден целиком, а остаток достаётся соседу. Без описания заголовок занимает всю строку`}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`negative`}),` и `,(0,d.jsx)(t.code,{children:`warning`}),` получают `,(0,d.jsx)(t.code,{children:`role="alert"`}),` — скринридер зачитывает их сразу. Остальные виды — `,(0,d.jsx)(t.code,{children:`role="status"`}),`. Роль можно переопределить пропом `,(0,d.jsx)(t.code,{children:`role`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`custom`}),` используется только по согласованию с дизайн-системой и командой уведомлений. Изображения экспортируются в ×2: на ретина-экранах ×1 выглядит размыто. Для веба экспорт лучше сконвертировать в WebP`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`управление-показом`,children:`Управление показом`}),`
`,(0,d.jsxs)(t.p,{children:[`С `,(0,d.jsx)(t.code,{children:`opened`}),` алерт остаётся в разметке, а показ переключается пропом:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<PageAlert
  opened={opened}
  view="warning"
  title="Плановые работы"
  onClose={() => setOpened(false)}
/>
`})}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Алерт задаёт на `,(0,d.jsx)(t.code,{children:`html`}),` CSS-переменную `,(0,d.jsx)(t.code,{children:`--global-page-alert-height`}),`: `,(0,d.jsx)(t.code,{children:`48px`}),` у открытого, `,(0,d.jsx)(t.code,{children:`0px`}),` у закрытого. Переменная наследуется, поэтому доступна всей странице. `,(0,d.jsx)(t.code,{children:`PageLayout`}),` с отступом по умолчанию прибавляет её к `,(0,d.jsx)(t.code,{children:`padding-top`}),`, `,(0,d.jsx)(t.code,{children:`SplitView`}),` — к отступу sticky-сайдбара. Свою вёрстку сдвигайте так же: `,(0,d.jsx)(t.code,{children:`calc(var(--global-header-height, 72px) + var(--global-page-alert-height, 0px))`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Смена `,(0,d.jsx)(t.code,{children:`opened`}),` анимируется за 300 мс: переменная зарегистрирована как `,(0,d.jsx)(t.code,{children:`<length>`}),` и меняется плавно. Алерт и всё, что зависит от переменной, движутся вместе. После закрытия алерт не рендерится`]}),`
`,(0,d.jsxs)(t.li,{children:[`Первый показ — без анимации. При `,(0,d.jsx)(t.code,{children:`prefers-reduced-motion: reduce`}),` высота меняется сразу`]}),`
`,(0,d.jsxs)(t.li,{children:[`При размонтировании алерт удаляет переменную с `,(0,d.jsx)(t.code,{children:`html`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Если приложение перепишет `,(0,d.jsx)(t.code,{children:`style`}),` у `,(0,d.jsx)(t.code,{children:`html`}),` целиком, алерт вернёт переменную`]}),`
`,(0,d.jsxs)(t.li,{children:[`Алерт всегда 48px, поэтому отступы страницы совпадают с ним и при увеличенном шрифте браузера. Шапка и алерт стоят поверх страницы (`,(0,d.jsx)(t.code,{children:`position: fixed`}),`), иначе высота алерта учтётся дважды: в потоке и в отступе. Пример — story «Отступы PageLayout и SplitView»`]}),`
`,(0,d.jsxs)(t.li,{children:[`Без `,(0,d.jsx)(t.code,{children:`opened`}),` переменная не задаётся — поведение прежнее. Переменной управляет один алерт на странице: два алерта с `,(0,d.jsx)(t.code,{children:`opened`}),` перезапишут значение друг друга`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`newyear`,children:`NewYear`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`view="newYear"`}),` — новогодний баннер из коробки: достаточно `,(0,d.jsx)(t.code,{children:`opened`}),` и `,(0,d.jsx)(t.code,{children:`onClose`}),`.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<PageAlert view="newYear" opened={opened} onClose={() => setOpened(false)} />
`})}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Заголовок по умолчанию — «Команда FinAI поздравляет вас с Новым годом!». Переданный `,(0,d.jsx)(t.code,{children:`title`}),` его заменяет`]}),`
`,(0,d.jsxs)(t.li,{children:[`На экранах уже 1600px между элементами иллюстрации для текста остаётся около 410px. Для своего `,(0,d.jsx)(t.code,{children:`title`}),` без описания ориентируйтесь на 45 символов и проверяйте, не перекрывает ли текст снеговика. Если добавляете `,(0,d.jsx)(t.code,{children:`description`}),`, сократите заголовок — даже со стандартным поздравлением описание может попасть на иллюстрацию`]}),`
`,(0,d.jsx)(t.li,{children:`Высота 48px, как у остальных видов. Иллюстрация показана в своём размере и не шире PageLayout (1920px). Всё, что шире, — заливка цветом неба иллюстрации`}),`
`,(0,d.jsxs)(t.li,{children:[`Картинку выбирает браузер через `,(0,d.jsx)(t.code,{children:`<picture>`}),` и медиа-запрос, без JS: до 1599px — иллюстрация под 1280, с 1600px — под 1920. Загружается только одна`]}),`
`,(0,d.jsxs)(t.li,{children:[`Между этими ширинами края иллюстрации обрезаются или открывают заливку — не больше 160px с каждой стороны. Края растворяются в заливке через `,(0,d.jsx)(t.code,{children:`mask-image`}),`, поэтому обрезанный декор не обрывается и не ложится под крестик`]}),`
`,(0,d.jsx)(t.li,{children:`Иллюстрации встроены в пакет, CDN не нужен`}),`
`,(0,d.jsxs)(t.li,{children:[`По умолчанию идёт снег, `,(0,d.jsx)(t.code,{children:`snow={false}`}),` его выключает. Три слоя снежинок разного размера и скорости сдвигаются через `,(0,d.jsx)(t.code,{children:`transform`}),` — анимация идёт на GPU без перерисовки и JS. Снег падает около минуты после показа и останавливается: постоянная анимация нагружала бы CPU на машинах без аппаратного ускорения и трафик удалённых рабочих столов. У краёв снег растворяется, как иллюстрация. При `,(0,d.jsx)(t.code,{children:`prefers-reduced-motion: reduce`}),` снег неподвижен. У остальных видов `,(0,d.jsx)(t.code,{children:`snow`}),` игнорируется`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`фон-в-custom`,children:`Фон в Custom`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`custom`}),` — свой баннер. `,(0,d.jsx)(t.code,{children:`image`}),` принимает строку, массив источников или React-элемент:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Строка`}),` — URL картинки. Баннер заполняется библиотечным `,(0,d.jsx)(t.code,{children:`Image`}),`: картинка сохраняет пропорции, обрезается по краям и центрируется`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Массив`}),` `,(0,d.jsx)(t.code,{children:`PageAlertImageSource[]`}),` — картинки под разные ширины экрана. Рисуется как `,(0,d.jsx)(t.code,{children:`<picture>`}),`: браузер берёт первый источник, чей `,(0,d.jsx)(t.code,{children:`media`}),` совпал. Источник без `,(0,d.jsx)(t.code,{children:`media`}),` — запасной, ставьте его последним. Для экспорта ×2 укажите дескриптор: `,(0,d.jsx)(t.code,{children:`banner.webp 2x`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Элемент`}),` — отрисовывается в слое фона как есть, со своими пропсами и стилями`]}),`
`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { PageAlert } from '@daisforge/ui';

<PageAlert
  view="custom"
  title="Плановые работы"
  image={[
    { media: '(min-width: 1600px)', srcSet: \`\${banner1920} 2x\` },
    { srcSet: \`\${banner1280} 2x\` },
  ]}
/>;
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Отдельных пропов для подгонки и позиции картинки нет: стили задаются через `,(0,d.jsx)(t.code,{children:`className`}),` или `,(0,d.jsx)(t.code,{children:`imageClassName`}),`. Класс слоя фона — `,(0,d.jsx)(t.code,{children:`pageAlertClassNames.image`}),`, картинка внутри — `,(0,d.jsx)(t.code,{children:`img`}),`. Так настраивают заливку, `,(0,d.jsx)(t.code,{children:`object-fit`}),`, `,(0,d.jsx)(t.code,{children:`object-position`}),`, `,(0,d.jsx)(t.code,{children:`mask-image`}),`. Цвета и размеры берите из токенов:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { PageAlert, pageAlertClassNames } from '@daisforge/ui';
import { breakPoints, s } from '@daisforge/ui/constants';
import { onLightSurfaceInfoMinor } from '@daisforge/ui/tokens';
import styled from 'styled-components';

const Banner = styled(PageAlert)\`
  background-color: \${onLightSurfaceInfoMinor}; /* заливка по бокам */

  .\${pageAlertClassNames.image} img {
    max-width: \${breakPoints.xl}px; /* ширина PageLayout */
    margin-inline: auto;
    object-fit: none; /* картинка в своём размере */
    mask-image: linear-gradient(
      to right,
      transparent \${s.x32},
      #000 \${s.x60},
      #000 calc(100% - \${s.x60}),
      transparent calc(100% - \${s.x32})
    );
  }
\`;
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Слой занимает всю площадь баннера под текстом и кнопкой. Он скрыт от скринридеров (`,(0,d.jsx)(t.code,{children:`aria-hidden`}),`) и предназначен только для декора, поэтому `,(0,d.jsx)(t.code,{children:`alt`}),` картинке не нужен: для своего `,(0,d.jsx)(t.code,{children:`<img>`}),` оставьте `,(0,d.jsx)(t.code,{children:`alt=""`}),`. Если в картинке есть смысл, передайте его текстом в `,(0,d.jsx)(t.code,{children:`title`}),` или `,(0,d.jsx)(t.code,{children:`description`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`базовый-пример`,children:`Базовый пример`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { PageAlert } from '@daisforge/ui';
import { useState } from 'react';

const [opened, setOpened] = useState(true);

return (
  <PageAlert
    opened={opened}
    view="warning"
    title="Плановые работы"
    description="Сервис будет недоступен 10 августа с 9:00 до 10:00 мск"
    onClose={() => setOpened(false)}
  />
);
`})}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/layout-organisms-pagealert-api--docs`,children:`PageAlert API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};