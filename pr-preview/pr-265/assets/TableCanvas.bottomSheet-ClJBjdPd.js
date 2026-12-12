import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-5hH29Vqu.js";import{Tn as a,wn as o}from"./vendor-BOmfsfUh.js";import{n as s,t as c}from"./TableCanvas.bottomSheet.stories-BLt78gL5.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`bottomsheet-tablecanvas`,children:`BottomSheet (TableCanvas)`}),`
`,(0,d.jsxs)(t.p,{children:[`Нижняя панель с произвольным React-контентом, например журналом событий. Задаётся через `,(0,d.jsx)(t.code,{children:`tableConfig.bottomSheetConfig`}),` и располагается под областью данных, над общей пагинацией, между левой и правой боковыми панелями.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`height`}),`, `,(0,d.jsx)(t.code,{children:`minHeight`}),` и `,(0,d.jsx)(t.code,{children:`maxHeight`}),` принимают число в пикселях или CSS-строку; по умолчанию `,(0,d.jsx)(t.code,{children:`height`}),` и `,(0,d.jsx)(t.code,{children:`minHeight`}),` равны 32px.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`height: 'auto'`}),` подстраивает панель под содержимое, а `,(0,d.jsx)(t.code,{children:`maxHeight`}),` ограничивает её высоту. При переполнении панель прокручивается.`]}),`
`,(0,d.jsx)(t.li,{children:`Содержимое, кнопку раскрытия и высоту открытой панели задаёт потребитель.`}),`
`,(0,d.jsx)(t.li,{children:`Панель работает вместе с Sidebar, пагинацией, выбором строк, массовыми действиями и полноэкранным режимом.`}),`
`,(0,d.jsx)(t.li,{children:`Collapse скрывает рабочую область и пагинацию, сохраняя размеры и состояние панелей.`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`использование`,children:`Использование`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { useState } from 'react';

function TableWithEventLog() {
  const [height, setHeight] = useState<string | number>(32);

  return (
    <TableCanvas
      rows={rows}
      columnConfig={columns}
      tableConfig={{
        containerStyle: { height: 620 },
        bottomSheetConfig: {
          height,
          minHeight: 32,
          content: (
            <EventLog onToggle={() => setHeight(height === 32 ? 220 : 32)} />
          ),
        },
      }}
    />
  );
}
`})}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsx)(t.h3,{id:`размеры-и-прокрутка`,children:`Размеры и прокрутка`}),`
`,(0,d.jsxs)(t.p,{children:[`Проценты в `,(0,d.jsx)(t.code,{children:`height`}),`, `,(0,d.jsx)(t.code,{children:`minHeight`}),` и `,(0,d.jsx)(t.code,{children:`maxHeight`}),` считаются от пространства, доступного строкам таблицы и BottomSheet. Блок управления, фильтры и пагинация в него не входят. Раскрытие не увеличивает внешний контейнер. Панель оставляет для области данных не менее 120px; если всё доступное пространство меньше 120px, высота панели равна нулю. `,(0,d.jsx)(t.code,{children:`maxHeight`}),` дополнительно ограничивает высоту, а `,(0,d.jsx)(t.code,{children:`minHeight`}),` не может превышать получившийся максимум.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Например, при высоте таблицы 620px, блоке управления 40px и пагинации 56px доступно `,(0,d.jsx)(t.code,{children:`620 − 40 − 56 = 524px`}),`. BottomSheet высотой 220px оставляет для области данных `,(0,d.jsx)(t.code,{children:`524 − 220 = 304px`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для высоты по содержимому передайте `,(0,d.jsx)(t.code,{children:`height: 'auto'`}),`. Панель растёт и уменьшается вместе с содержимым, а при достижении `,(0,d.jsx)(t.code,{children:`maxHeight`}),` или границы доступного пространства прокручивается. Содержимому в этом режиме не задавайте `,(0,d.jsx)(t.code,{children:`height: 100%`}),`: оно должно сохранять естественную высоту.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При фиксированной высоте прокрутку настраивают внутри `,(0,d.jsx)(t.code,{children:`content`}),`: задайте прокручиваемому блоку `,(0,d.jsx)(t.code,{children:`overflow: auto`}),` и `,(0,d.jsx)(t.code,{children:`minHeight: 0`}),`.`]}),`
`,(0,d.jsx)(t.h3,{id:`раскрытие`,children:`Раскрытие`}),`
`,(0,d.jsxs)(t.p,{children:[`Раскрытие задаётся изменением `,(0,d.jsx)(t.code,{children:`height`}),`, а кнопка раскрытия размещается в `,(0,d.jsx)(t.code,{children:`content`}),`. Чтобы убрать панель, передайте `,(0,d.jsx)(t.code,{children:`enabled: false`}),` или удалите `,(0,d.jsx)(t.code,{children:`bottomSheetConfig`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Изменение числовой или процентной высоты анимируется за 0.5 секунды. Плавный переход между фиксированной высотой и `,(0,d.jsx)(t.code,{children:`auto`}),` поддерживается в современных Chrome/Edge; в других браузерах высота может переключаться сразу. Добавление и удаление содержимого в режиме `,(0,d.jsx)(t.code,{children:`auto`}),` меняет высоту без отдельной анимации.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для плавного закрытия сохраняйте содержимое панели при изменении высоты. Не скрывайте его через `,(0,d.jsx)(t.code,{children:`hidden`}),` и не удаляйте условно. Закрытую часть содержимого исключайте из чтения скринридером через `,(0,d.jsx)(t.code,{children:`aria-hidden`}),` и из фокуса и взаимодействия через `,(0,d.jsx)(t.code,{children:`inert`}),`; кнопка раскрытия должна оставаться доступной.`]}),`
`,(0,d.jsx)(t.h3,{id:`совместная-работа-с-таблицей`,children:`Совместная работа с таблицей`}),`
`,(0,d.jsxs)(t.p,{children:[`При collapse область данных, обе боковые панели, BottomSheet и пагинация скрываются и исключаются из фокуса. После разворачивания сохраняются активные вкладки и размеры. Поддерживаются положения кнопки `,(0,d.jsx)(t.code,{children:`inside`}),` и `,(0,d.jsx)(t.code,{children:`above`}),`, а также полноэкранный режим.`]}),`
`,(0,d.jsxs)(t.p,{children:[`BottomSheet доступен в режиме строк. Error, empty state и skeleton сохраняют панель. Активный `,(0,d.jsx)(t.code,{children:`loadingOverlay`}),` заменяет всю таблицу вместе с Sidebar, BottomSheet и пагинацией.`]}),`
`,(0,d.jsx)(t.h2,{id:`примеры`,children:`Примеры`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Высота, стрелка и пагинация`}),` — минимальный пример раскрытия 32 ↔ 220px, высоты 35%, ограничения большой высоты и прокрутки журнала.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Высота по содержимому и maxHeight`}),` — раскрытие 32 ↔ `,(0,d.jsx)(t.code,{children:`auto`}),`, добавление и удаление сообщений, короткий и длинный журнал, ограничение высоты в пикселях и процентах. Переполнение прокручивается на самой панели.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Все возможности таблицы`}),` — совместная работа BottomSheet и обеих Sidebar с поиском, фильтрами, сортировкой, редактированием, выбором строк и ячеек, copy/paste/fill, итогами, настройками колонок и представления. Действия записываются в журнал.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В примере можно переключить плоские строки, группировку и дерево `,(0,d.jsx)(t.code,{children:`subRows`}),`, полный набор данных, страницы по 20 строк и локальную бесконечную загрузку. При группировке доступен только полный набор данных; страницы дерева формируются по верхним узлам.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Редактирование, вставка и заполнение доступны в плоском режиме, группировке со слиянием и дереве `,(0,d.jsx)(t.code,{children:`subRows`}),`. Группировка деревом и `,(0,d.jsx)(t.code,{children:`subRows`}),` со слиянием в этом примере доступны для просмотра и копирования.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-bottomsheet-api--docs`,children:`BottomSheet API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};