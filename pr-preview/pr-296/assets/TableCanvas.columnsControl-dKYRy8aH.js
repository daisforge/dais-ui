import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-N6TN7eO5.js";import{vi as a,yi as o}from"./vendor-BpXYzSAx.js";import{n as s,t as c}from"./TableCanvas.columnsControl.stories-DLiKhOvg.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`columnscontrol-tablecanvas`,children:`ColumnsControl (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.columnsControl`})}),`
`,(0,d.jsx)(t.p,{children:`Настройка колонок таблицы: скрытие, закрепление, изменение порядка (через Aside-панель и drag в header).`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Активация через `,(0,d.jsx)(t.code,{children:`enable: true`}),` — включает все подфичи по умолчанию`]}),`
`,(0,d.jsxs)(t.li,{children:[`Скрытие колонок через свитчи в Aside (`,(0,d.jsx)(t.code,{children:`hiding`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Закрепление колонок (`,(0,d.jsx)(t.code,{children:`pinning`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Перетаскивание колонок в Aside (`,(0,d.jsx)(t.code,{children:`reorderingAside`}),`) и через header (`,(0,d.jsx)(t.code,{children:`reorderingHeader`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Дефолтные состояния при первом рендере (`,(0,d.jsx)(t.code,{children:`pinnedDefault`}),`, `,(0,d.jsx)(t.code,{children:`hiddenDefault`}),`, `,(0,d.jsx)(t.code,{children:`orderDefault`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Управление скрытыми колонками извне (`,(0,d.jsx)(t.code,{children:`hiddenState`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Переопределение названий колонок в Aside (`,(0,d.jsx)(t.code,{children:`columnsLabel`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Колбэк при применении настроек (`,(0,d.jsx)(t.code,{children:`onConfirm`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Синий индикатор скрытых столбцов в шапке (`,(0,d.jsx)(t.code,{children:`hiddenColumnsIndicator`}),`)`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`подфичи`,children:`Подфичи`}),`
`,(0,d.jsxs)(t.p,{children:[`Каждая подфича по умолчанию наследует значение `,(0,d.jsx)(t.code,{children:`enable`}),`. Можно отключить отдельно:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`hiding`})}),` — скрытие/показ колонок через свитчи. `,(0,d.jsx)(t.code,{children:`disableHiding`}),` исключает конкретные колонки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`pinning`})}),` — закрепление колонок слева. `,(0,d.jsx)(t.code,{children:`disablePinning`}),` исключает конкретные колонки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`reorderingAside`})}),` — drag-and-drop порядка колонок в Aside-панели`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`reorderingHeader`})}),` — при включённом `,(0,d.jsx)(t.code,{children:`columnsControl`}),` значение `,(0,d.jsx)(t.code,{children:`true`}),` сохраняет прежний перенос отдельных колонок, а объект включает `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-headerdrag--docs`,children:`перенос колонок и групп`}),` с превью. Объект `,(0,d.jsx)(t.code,{children:`HeaderDragConfig`}),` задаёт правила, `,(0,d.jsx)(t.code,{children:`false`}),` отключает перенос в шапке. Если поле пропущено, сохраняется прежний перенос отдельных колонок. `,(0,d.jsx)(t.code,{children:`onReorderingHeader`}),` сообщает о новом порядке после встроенной перестановки.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`дефолтные-состояния`,children:`Дефолтные состояния`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`pinnedDefault`})}),` — массив ключей колонок, закреплённых при первом рендере`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`hiddenDefault`})}),` — массив ключей скрытых колонок при первом рендере`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`orderDefault`})}),` — порядок при первом рендере. Если поле пропущено, берётся из `,(0,d.jsx)(t.code,{children:`orderForReset`}),` или из `,(0,d.jsx)(t.code,{children:`columnConfig`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`orderForReset`})}),` — порядок по кнопке «Сбросить порядок». Если поле пропущено, сброс возвращает порядок из `,(0,d.jsx)(t.code,{children:`orderDefault`}),` или из `,(0,d.jsx)(t.code,{children:`columnConfig`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`сохранение-порядка-колонок`,children:`Сохранение порядка колонок`}),`
`,(0,d.jsxs)(t.p,{children:[`Передайте сохранённые ключи в `,(0,d.jsx)(t.code,{children:`columnsControl.orderDefault`}),`, а исходный порядок продукта — в `,(0,d.jsx)(t.code,{children:`columnsControl.orderForReset`}),`. При первом запуске без сохранённых настроек таблица использует `,(0,d.jsx)(t.code,{children:`orderForReset`}),`, и кнопка сброса неактивна.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`columnsControl: {
  enable: true,
  orderDefault: savedOrder,
  orderForReset: originalOrder,
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Таблица сама управляет дальнейшими перестановками. Для записи настроек используйте
`,(0,d.jsx)(t.code,{children:`onConfirm`}),` при применении изменений в панели и `,(0,d.jsx)(t.code,{children:`onReorderingHeader`}),` при переносе заголовка.
`,(0,d.jsx)(t.code,{children:`onConfirm.order`}),` содержит ключи пользовательских колонок, а `,(0,d.jsx)(t.code,{children:`onReorderingHeader.newOrder`}),` может
содержать служебные ключи. Если сохраняете оба события в один ключ, отфильтруйте служебные колонки
перед записью, сохраняя ключи пользовательских колонок, в том числе ключи режима «Ключ».`]}),`
`,(0,d.jsxs)(t.p,{children:[`В истории «Сохранённый порядок колонок» поменяйте местами «Модель» и «Версия расчёта»,
затем перезагрузите страницу. Штатная кнопка «Сбросить порядок» сразу доступна.
Нажмите её, чтобы вернуться к исходному порядку, переданному в `,(0,d.jsx)(t.code,{children:`orderForReset`}),`. В истории включён режим
`,(0,d.jsx)(t.code,{children:`instant`}),`. В режиме `,(0,d.jsx)(t.code,{children:`confirm`}),` подтвердите сброс кнопкой «Применить».`]}),`
`,(0,d.jsx)(t.h2,{id:`управление-скрытыми-колонками-извне-hiddenstate`,children:`Управление скрытыми колонками извне (hiddenState)`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`hiddenDefault`}),` читается только при первом рендере. Если набор скрытых колонок зависит от состояния страницы, например часть колонок нужна только в режиме редактирования, список хранится у продукта и передаётся парой `,(0,d.jsx)(t.code,{children:`hiddenState: [hidden, setHidden]`}),`, как значение и сеттер из `,(0,d.jsx)(t.code,{children:`useState`}),`.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Таблица показывает и прячет колонки по этому значению и не пересоздаётся: прокрутка, выделение, закрепление и порядок колонок сохраняются.`}),`
`,(0,d.jsxs)(t.li,{children:[`Свитчи в Aside, индикатор скрытых столбцов, меню закрепления и сеттеры в `,(0,d.jsx)(t.code,{children:`onConfirm`}),` пишут через переданный сеттер, так что продукт всегда видит актуальный список.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Когда `,(0,d.jsx)(t.code,{children:`hiddenState`}),` передан, `,(0,d.jsx)(t.code,{children:`hiddenDefault`}),` не читается. При `,(0,d.jsx)(t.code,{children:`hiding: false`}),` скрытие выключено целиком: видны все колонки, значение `,(0,d.jsx)(t.code,{children:`hiddenState`}),` не применяется. По умолчанию `,(0,d.jsx)(t.code,{children:`hiding`}),` равен `,(0,d.jsx)(t.code,{children:`enable`}),`, поэтому без `,(0,d.jsx)(t.code,{children:`enable: true`}),` скрытие тоже не работает.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Сеттер должен принимать и значение, и функцию от прежнего значения, как сеттер из `,(0,d.jsx)(t.code,{children:`useState`}),`. Если состояние лежит в сторе, нужна обёртка, которая это умеет.`]}),`
`,(0,d.jsx)(t.li,{children:`Если скрыть колонку, по которой отсортированы строки, сортировка снимается.`}),`
`,(0,d.jsx)(t.li,{children:`Свои колонки удобно менять функциональным сеттером: тогда колонки, которые скрыл пользователь, остаются скрытыми.`}),`
`,(0,d.jsxs)(t.li,{children:[`Если показ зависит от режима редактирования, меняйте режим и `,(0,d.jsx)(t.code,{children:`hiddenState`}),` в одном обработчике, тогда таблица перерисуется один раз.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Колонку с парой key/text обозначайте исходным ключом из `,(0,d.jsx)(t.code,{children:`columnConfig`}),`: он скрывает обе колонки пары, в том числе в режиме «Ключ», где на экране видна колонка второго ключа. Второй ключ без исходного пару не скрывает. Таблица пишет в список только исходный ключ, а `,(0,d.jsx)(t.code,{children:`onConfirm.hidden`}),` отдаёт оба ключа пары; такой список тоже снимается одним исходным ключом.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Массив держите в `,(0,d.jsx)(t.code,{children:`useState`}),`, а не создавайте заново на каждом рендере.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Не копируйте `,(0,d.jsx)(t.code,{children:`hidden`}),` из `,(0,d.jsx)(t.code,{children:`onConfirm`}),` обратно в `,(0,d.jsx)(t.code,{children:`hiddenState`}),`: состояние уже обновлено через сеттер, повторная запись даст лишнюю перерисовку.`]}),`
`,(0,d.jsxs)(t.li,{children:[`В режиме `,(0,d.jsx)(t.code,{children:`confirm`}),` изменение `,(0,d.jsx)(t.code,{children:`hiddenState`}),` при открытой панели сбрасывает её неприменённые правки скрытия, как и закрепление из шапки.`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Смена скрытых колонок только отфильтровывает готовые колонки: они не собираются заново, а строки не пересортировываются, если скрытая колонка не участвует в сортировке.`}),`
`,(0,d.jsx)(t.p,{children:`Пример — стори «ColumnsControl: управление скрытыми столбцами извне».`}),`
`,(0,d.jsx)(t.h2,{id:`onconfirm`,children:`onConfirm`}),`
`,(0,d.jsxs)(t.p,{children:[`Callback вызывается при нажатии «Применить» в Aside. Получает текущее состояние (`,(0,d.jsx)(t.code,{children:`pinned`}),`, `,(0,d.jsx)(t.code,{children:`order`}),`, `,(0,d.jsx)(t.code,{children:`hidden`}),`, `,(0,d.jsx)(t.code,{children:`changed`}),`) и сеттеры для программного управления состоянием.`]}),`
`,(0,d.jsx)(t.h2,{id:`режим-применения-applymode`,children:`Режим применения (applyMode)`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`confirm`})}),` (по умолчанию) — панель копит изменения локально, внизу кнопки «Отменить» и «Применить». В таблицу и в `,(0,d.jsx)(t.code,{children:`onConfirm`}),` изменения уходят только по кнопке «Применить».`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`instant`})}),` — кнопок нет. Каждое действие в панели (свитч видимости, пин, перенос, «открепить все», «сбросить порядок», «включить все столбцы») сразу меняет таблицу и вызывает `,(0,d.jsx)(t.code,{children:`onConfirm`}),` с тем же контрактом, что и кнопка «Применить». Поле `,(0,d.jsx)(t.code,{children:`changed`}),` описывает разницу с предыдущим применённым состоянием. Изменения вне панели (пин в шапке, перенос заголовка, раскрытие скрытых столбцов, запись в `,(0,d.jsx)(t.code,{children:`hiddenState`}),`) `,(0,d.jsx)(t.code,{children:`onConfirm`}),` не вызывают. Если сеттер продукта отказал или записал не то, что передала панель (например, обрезал список), `,(0,d.jsx)(t.code,{children:`onConfirm`}),` тоже не вызывается.`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Пример — стори «Мгновенное применение».`}),`
`,(0,d.jsx)(t.h2,{id:`индикатор-скрытых-столбцов-hiddencolumnsindicator`,children:`Индикатор скрытых столбцов (hiddenColumnsIndicator)`}),`
`,(0,d.jsx)(t.p,{children:`Когда между двумя видимыми колонками спрятаны столбцы, на границе в шапке вместо обычного бордера рисуется толстая синяя полосатая линия. Так пользователь видит, что тут есть скрытый промежуток, и может быстро его раскрыть.`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Фича `,(0,d.jsx)(t.strong,{children:`нативная`}),`: включается сама вместе с `,(0,d.jsx)(t.code,{children:`hiding`}),`. Отдельно управляется флагом `,(0,d.jsx)(t.code,{children:`hiddenColumnsIndicator`}),` (по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),` при активном `,(0,d.jsx)(t.code,{children:`hiding`}),`). Отключается `,(0,d.jsx)(t.code,{children:`hiddenColumnsIndicator: false`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Одна полоса на весь промежуток`}),`: сколько бы столбцов ни было скрыто подряд, линия одна. Двойной клик раскрывает сразу весь промежуток.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Наведение`}),` на линию показывает тултип «Дважды нажмите, чтобы развернуть».`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Ресайз`}),` соседней колонки за эту же границу работает как обычно (тянем перетаскиванием), меняется только двойной клик: он раскрывает промежуток вместо автосайза. Если полоса высокая, тянуть за ресайз можно по всей её высоте, а не только в листовом ряду.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Края таблицы`}),`: если скрыт первый или последний столбец, линия прижимается к левому или правому краю.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Сгруппированная шапка`}),`: фича относится только к колонкам, сами группы не скрываются, а высота полосы подстраивается под то, что скрыто. Если спрятаны только листья внутри групп, полоса низкая (в листовом ряду). Если среди скрытых есть большая колонка верхнего уровня, полоса тянется вверх на всю высоту шапки. Высоту дополнительно ограничивает общая группа видимых соседей: пока они под одной группой, полоса не поднимается выше её низа.`]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`onhiddencolumnsindicatorexpand`,children:`onHiddenColumnsIndicatorExpand`}),`
`,(0,d.jsxs)(t.p,{children:[`Колбэк-уведомление о раскрытии промежутка двойным кликом. Само раскрытие (снятие скрытия) делает обёртка; колбэк нужен, чтобы продукт мог подписаться на это событие. В него приходит объект с полями: `,(0,d.jsx)(t.code,{children:`keys`}),` (ключи раскрываемых столбцов), `,(0,d.jsx)(t.code,{children:`leftKey`}),` и `,(0,d.jsx)(t.code,{children:`rightKey`}),` (видимые соседи слева и справа от линии, `,(0,d.jsx)(t.code,{children:`undefined`}),` на краю таблицы).`]}),`
`,(0,d.jsxs)(t.p,{children:[`Срабатывает `,(0,d.jsx)(t.strong,{children:`только`}),` на двойной клик по линии индикатора. Обычное изменение видимости через панель настройки колонок (Aside) или контекстное меню продукта его не вызывает: для этих сценариев есть общий стейт скрытых колонок и `,(0,d.jsx)(t.code,{children:`onConfirm`}),`.`]}),`
`,(0,d.jsx)(t.p,{children:`Примеры: стори «ColumnsControl: индикатор скрытых столбцов» и рядом (по бокам, выключен, в группе, в скваш-колонках).`}),`
`,(0,d.jsx)(t.h2,{id:`меню-закрепления-в-контрл-блоке-pinningmenu`,children:`Меню закрепления в контрл-блоке (pinningMenu)`}),`
`,(0,d.jsxs)(t.p,{children:[`Когда включено `,(0,d.jsx)(t.code,{children:`pinning`}),`, в правой зоне иконок контрл-блока автоматически появляется нативная кнопка-иконка (пин + шеврон) — быстрый доступ к закреплению выбранных колонок, дополняющий Aside-панель. Задаётся через `,(0,d.jsx)(t.code,{children:`controlBlock.pinningMenu`}),`.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Фича `,(0,d.jsx)(t.strong,{children:`нативная`}),`: появляется сама при активном `,(0,d.jsx)(t.code,{children:`pinning`}),`, отдельно включать не нужно. Отключается `,(0,d.jsx)(t.code,{children:`controlBlock.pinningMenu.enable: false`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Размеры`}),` завязаны на размер контрл-блока (`,(0,d.jsx)(t.code,{children:`controlBlock.size`}),`) — в компактном (`,(0,d.jsx)(t.code,{children:`xs`}),`) ужимается вместе с остальными иконками.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Участвует в `,(0,d.jsx)(t.strong,{children:`компрессии`}),`: при нехватке места уезжает в overflow-меню `,(0,d.jsx)(t.code,{children:`…`}),` вложенным подменю.`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Пункты меню:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Стандартные (из коробки):`}),` «Открепить всё» и «Закрепить столбцы».`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Свои пункты`}),` — через `,(0,d.jsx)(t.code,{children:`pinningMenu.items`}),` (напр. «Закрепить строки», «Закрепить шапку»). Порядок задаётся `,(0,d.jsx)(t.code,{children:`order`}),` (у нативных: `,(0,d.jsx)(t.code,{children:`Открепить всё`}),` = 100, `,(0,d.jsx)(t.code,{children:`Закрепить столбцы`}),` = 200), разделитель после пункта — `,(0,d.jsx)(t.code,{children:`dividerAfter`}),`. Совпадение `,(0,d.jsx)(t.code,{children:`value`}),` с нативным = переопределение.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Состояние и иконку продуктовых пунктов `,(0,d.jsx)(t.strong,{children:`контролирует продукт`}),` (иконка — `,(0,d.jsx)(t.code,{children:`ReactNode`}),` или функция от `,(0,d.jsx)(t.code,{children:`rowSize`}),`, может отражать состояние).`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Левая иконка (кнопка-действие):`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Синеет, когда среди `,(0,d.jsx)(t.strong,{children:`видимых`}),` колонок есть хотя бы одна закреплённая (скрыли видимость закреплённой — снова обычный цвет).`]}),`
`,(0,d.jsx)(t.li,{children:`Tooltip и действие зависят от выделения: нет выделения — подсказка выбрать колонки; выбраны незакреплённые — «Закрепить»; выбраны только закреплённые — «Открепить».`}),`
`,(0,d.jsxs)(t.li,{children:[`После закрепления выделение `,(0,d.jsx)(t.strong,{children:`переезжает`}),` за колонками (закреплённые уезжают влево), соседние сливаются без разделителей.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Клик по действию закрепления `,(0,d.jsx)(t.strong,{children:`без выделенных колонок`}),` шлёт событие в `,(0,d.jsx)(t.code,{children:`tableConfig.notifications`}),` (`,(0,d.jsx)(t.code,{children:`type: 'pin'`}),`, `,(0,d.jsx)(t.code,{children:`code: 'no-selection'`}),`) — продукт показывает свою подсказку. Подробнее — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-notifications--docs`,children:`Notifications`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Пример добавления своих пунктов — в стори «ColumnsControl: доп. пункты меню закрепления».`}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-columnscontrol-api--docs`,children:`ColumnsControl API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};