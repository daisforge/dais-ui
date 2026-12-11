import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-B2cKVrXo.js";import{Tn as a,wn as o}from"./vendor-B0eZlUT-.js";import{n as s,t as c}from"./Stories.stories-Ck0MJr1N.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`stories`,children:`Stories`}),`
`,(0,d.jsx)(t.p,{children:`Шаблонный движок сторей (как в Instagram): ряд триггеров-превью, по клику на который открывается полноэкранный вьюер с индикаторами прогресса, тап-навигацией, паузой и предзагрузкой ассетов. Компонент заложен под переиспользование разными командами.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Триггеры двух форм`}),` — круглые и прямоугольные (`,(0,d.jsx)(t.code,{children:`Stories.Preview`}),`), с состоянием «просмотрено» (градиентная обводка гаснет; контролируется снаружи — например, гасится сразу при первом открытии группы по `,(0,d.jsx)(t.code,{children:`onGroupChange`}),`).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Полноэкранный вьюер`}),` — индикаторы прогресса сверху; тап по левой/правой части баннера, боковые стрелки и клавиши ←/→ листают сегменты внутри группы, а на границе группы — переходят к соседней.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Пауза по удержанию`}),` — на pointer-событиях (мышь + тач/тачпад), с настраиваемым порогом.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Длительность на трёх уровнях`}),` — слайд → группа → компонент; любую под-сторю можно удлинить или укоротить персонально.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Асинхронная загрузка ассетов`}),` — спиннер на время загрузки + предзагрузка первого ассета по ховеру на триггер и остальных в фоне.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Ошибка загрузки`}),` — по умолчанию `,(0,d.jsx)(t.code,{children:`EmptyState`}),` (размер `,(0,d.jsx)(t.code,{children:`s`}),`, иконка загрузки) с текстом «Не удалось загрузить» и синей ссылкой-кнопкой «Обновить»; свой контент — через `,(0,d.jsx)(t.code,{children:`renderError`}),`, событие — `,(0,d.jsx)(t.code,{children:`onError`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Оверлей`}),` — включается/выключается, настраиваются цвет и `,(0,d.jsx)(t.code,{children:`zIndex`}),` (можно открывать поверх `,(0,d.jsx)(t.code,{children:`ModalDF`}),`).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Внешний API`}),` — controlled/uncontrolled пропсы, императивный `,(0,d.jsx)(t.code,{children:`ref`}),` и колбэки; детали — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-stories-api--docs`,children:`API`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`compound-компоненты`,children:`Compound-компоненты`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`Stories; // корень: стор, оверлей, вьюер, внешний API
Stories.Preview; // триггер (circle/rect); слайды группы передаются пропом slides
`})}),`
`,(0,d.jsx)(t.h2,{id:`использование`,children:`Использование`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { Button, Stories } from '@daisforge/ui';

<Stories defaultDuration={5000} onSlideChange={(group, slide) => {}}>
  <Stories.Preview
    title="Обновления"
    image={coverUrl}
    slides={[
      {
        src: slide1Url,
        footer: <Button size="s" stretching="filled" text="Подробнее" />,
      },
      { src: slide2Url, duration: 3000 },
      { src: slide3Url, objectFit: 'contain' },
    ]}
  />
</Stories>;
`})}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Гибрид компаунд + данные`}),` — триггеры пишутся как `,(0,d.jsx)(t.code,{children:`Stories.Preview`}),`, а сегменты передаются данными (`,(0,d.jsx)(t.code,{children:`slides`}),`). Это даёт свободную вёрстку триггеров и одновременно единый индекс для программного `,(0,d.jsx)(t.code,{children:`goTo(group, slide)`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Прогресс без ре-рендеров`}),` — заполнение индикатора тикает через `,(0,d.jsx)(t.code,{children:`requestAnimationFrame`}),` прямо в DOM (transform), в обход React; в стор уходят только дискретные события (смена сегмента/группы, пауза).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`object-fit per-слайд`}),` — по умолчанию `,(0,d.jsx)(t.code,{children:`cover`}),`, переопределяется на каждом сегменте.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[`Нижний слот `,(0,d.jsx)(t.code,{children:`footer`})]}),` — произвольный ReactNode на каждом сегменте (кнопка / текст / что угодно); потребитель сам задаёт вид и ширину.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Стрелки навигации`}),` — листают сегменты внутри группы, а на границе группы переходят к соседней (как тап и клавиши ←/→). Видимость — проп `,(0,d.jsx)(t.code,{children:`arrows`}),`: `,(0,d.jsx)(t.code,{children:`auto`}),` (по умолчанию — скрыты, если сегмент всего один), `,(0,d.jsx)(t.code,{children:`always`}),` (всегда), `,(0,d.jsx)(t.code,{children:`never`}),` (не показывать). Недоступную по направлению стрелку по умолчанию не рендерим (на первом/последнем сегменте) — управляется пропом `,(0,d.jsx)(t.code,{children:`hideDisabledArrows`}),` (по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`; `,(0,d.jsx)(t.code,{children:`false`}),` возвращает прежнее disabled-состояние).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Video`}),` — заложено в модель (`,(0,d.jsx)(t.code,{children:`slide.type`}),`), но пока не реализовано: сейчас поддерживаются картинки и GIF.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Конец сторей`}),` — после последнего сегмента последней группы вьюер закрывается и вызывается `,(0,d.jsx)(t.code,{children:`onComplete`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Ошибка на сегменте`}),` — автопереход останавливается (показывается error-state). Гашение «просмотрено» по `,(0,d.jsx)(t.code,{children:`onGroupChange`}),` (при открытии) на это не влияет; `,(0,d.jsx)(t.code,{children:`onGroupComplete`}),` (полный просмотр группы) сработает только при ручном пролистывании до конца.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Закрытие`}),` — крестик, `,(0,d.jsx)(t.code,{children:`Esc`}),` и клик по оверлею/вне контента.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-stories-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};