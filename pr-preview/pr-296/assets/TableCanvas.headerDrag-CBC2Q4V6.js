import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-N6TN7eO5.js";import{vi as a,yi as o}from"./vendor-BpXYzSAx.js";import{n as s,t as c}from"./TableCanvas.headerDrag.stories-BZyxhaTf.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`перенос-колонок-и-групп`,children:`Перенос колонок и групп`}),`
`,(0,d.jsxs)(t.p,{children:[`Перестановка меняет порядок колонок внутри таблицы. Для изменения структуры отчёта приложение может принять перенос и передать обновлённый `,(0,d.jsx)(t.code,{children:`columnConfig`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Лист сохраняет принадлежность к группе. Группа переносится вместе с дочерними колонками.`}),`
`,(0,d.jsx)(t.li,{children:`Связанные соседи перемещаются одним блоком даже без общего заголовка.`}),`
`,(0,d.jsx)(t.li,{children:`Состав блока, снимок и приглушение настраиваются отдельно.`}),`
`,(0,d.jsx)(t.li,{children:`Вертикальная линия показывает место между столбцами, горизонтальная — место между уровнями.`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`базовый-пример`,children:`Базовый пример`}),`
`,(0,d.jsxs)(t.p,{children:[`Для включения передайте `,(0,d.jsx)(t.code,{children:`tableConfig={{ headerDrag: {} }}`}),`. Потяните за иконку слева от названия. Движение на 4 пикселя начинает перенос сразу. Если держать мышь неподвижно, превью появится через `,(0,d.jsx)(t.code,{children:`startDelayMs`}),` (по умолчанию 200 мс). За текст перенос не начинается. Синяя линия показывает место вставки. Esc отменяет перенос. Отпускание вне шапки по умолчанию отменяет перенос.`]}),`
`,(0,d.jsx)(t.p,{children:`Таблица запоминает порядок по уникальным ключам на время жизни компонента. Отдельная колонка сохраняет принадлежность к своей группе даже при вставке между колонками другой группы. Если поставить «Оценку» между планом и фактом затрат, над «Оценкой» появится ещё один заголовок «Аудитория». При возврате колонки в исходный блок соседние части группы снова объединяются.`}),`
`,(0,d.jsxs)(t.p,{children:[`За иконку группы перемещается непрерывный блок под этим заголовком. Менять местами можно группы одного родителя, в том числе группы верхнего уровня. Закреплённые колонки недоступны для захвата. Непрерывность группы определяется после закрепления и скрытия. Например, если между двумя её листьями стоял другой столбец, а затем его закрепили слева, оба листа снова видны вместе и переносятся одной ветвью. Вставка на тот же видимый стык не меняет сохранённый порядок и не вызывает `,(0,d.jsx)(t.code,{children:`onMove`}),`.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { TableCanvas } from '@daisforge/ui';

<TableCanvas
  rows={[{ city: 'Москва', plan: 125, fact: 134 }]}
  columnConfig={[
    { key: 'city', name: 'Город' },
    { key: 'plan', name: 'План' },
    { key: 'fact', name: 'Факт' },
  ]}
  tableConfig={{
    headerDrag: {
      disabledKeys: ['city'],
      rules: { plan: { before: ['fact'], after: ['fact'] } },
    },
  }}
/>;
`})}),`
`,(0,d.jsxs)(t.p,{children:[`У каждого ключа в `,(0,d.jsx)(t.code,{children:`rules`}),` перечисляются допустимые места до и после других ключей. Для остальных источников действуют обычные правила. Для динамической проверки служит `,(0,d.jsx)(t.code,{children:`canDrop`}),`, для уведомления после переноса — `,(0,d.jsx)(t.code,{children:`onMove`}),`. Оба получают объект с полями `,(0,d.jsx)(t.code,{children:`sourceKey`}),`, `,(0,d.jsx)(t.code,{children:`targetKey`}),`, `,(0,d.jsx)(t.code,{children:`side`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`связанные-колонки`,children:`Связанные колонки`}),`
`,(0,d.jsxs)(t.p,{children:[`Передайте ключи соседних листьев в `,(0,d.jsx)(t.code,{children:`linkedColumns`}),`. Участники перемещаются в текущем порядке за любую доступную ручку. Внутренние стыки закрыты для вставки. Если группа целиком совпадает со связкой, за лист переносится блок с общим заголовком. Общий родитель необязателен. Чтобы скрыть ручку у части блока, используйте `,(0,d.jsx)(t.code,{children:`canDrag`}),`. Ключ в `,(0,d.jsx)(t.code,{children:`disabledKeys`}),` запрещает перенос всей связки.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import type { HeaderDragConfig } from '@daisforge/ui';

const headerDrag: HeaderDragConfig = {
  linkedColumns: [
    ['city', 'team'],
    ['salesPlan', 'salesFact'],
  ],
};
`})}),`
`,(0,d.jsx)(t.p,{children:`Перечисляйте существующие ключи, не разделяйте блок другими колонками и границей закрепления. Не используйте пересекающиеся связки. Таблица не меняет исходный порядок при включении настройки.`}),`
`,(0,d.jsx)(t.h2,{id:`три-этапа-переноса`,children:`Три этапа переноса`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Захват.`}),` `,(0,d.jsx)(t.code,{children:`canDrag(key)`}),` отвечает за доступность ручки. `,(0,d.jsx)(t.code,{children:`resolveDrag(source)`}),` при старте возвращает ключи листьев захваченного фрагмента, `,(0,d.jsx)(t.code,{children:`'header'`}),` для одного узла или `,(0,d.jsx)(t.code,{children:`null`}),` для отказа. По умолчанию берётся весь блок. Если выбрана часть детей, в снимке останутся только они и их общие заголовки. Приглушаются соответствующие участки таблицы. Вариант `,(0,d.jsx)(t.code,{children:`'header'`}),` требует `,(0,d.jsx)(t.code,{children:`onDrop`}),`, поскольку судьбу дочерних элементов определяет приложение.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Наведение.`}),` `,(0,d.jsx)(t.code,{children:`resolveTarget`}),` получает состав `,(0,d.jsx)(t.code,{children:`item`}),`, заголовок под указателем `,(0,d.jsx)(t.code,{children:`hover`}),`, стандартную цель `,(0,d.jsx)(t.code,{children:`candidate`}),`, координаты в долях ячейки `,(0,d.jsx)(t.code,{children:`pointer`}),` и её границы `,(0,d.jsx)(t.code,{children:`bounds`}),` в CSS-пикселях окна. Верните `,(0,d.jsx)(t.code,{children:`candidate`}),`, цель с `,(0,d.jsx)(t.code,{children:`header: hover`}),` или `,(0,d.jsx)(t.code,{children:`null`}),`. Для вставки рядом выберите `,(0,d.jsx)(t.code,{children:`before`}),` или `,(0,d.jsx)(t.code,{children:`after`}),`. Для вложения с обработчиком `,(0,d.jsx)(t.code,{children:`onDrop`}),` выберите `,(0,d.jsx)(t.code,{children:`inside`}),` — под заголовком появится горизонтальная линия. При переносе ветви линия по умолчанию идёт от уровня назначения до листьев. В самой цели можно уточнить `,(0,d.jsx)(t.code,{children:`indicator`}),`. Проверки выполняются синхронно и повторяются при отпускании.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Применение.`}),` Без `,(0,d.jsx)(t.code,{children:`onDrop`}),` таблица сама меняет порядок. Подписаться на результат можно через `,(0,d.jsx)(t.code,{children:`onMove`}),`. В нём доступны `,(0,d.jsx)(t.code,{children:`origin`}),`, состав, ключи источника и назначения, сторона, `,(0,d.jsx)(t.code,{children:`previousOrder`}),` и `,(0,d.jsx)(t.code,{children:`nextOrder`}),`. При переданном `,(0,d.jsx)(t.code,{children:`onDrop({ item, target })`}),` порядок и структура целиком определяются приложением через `,(0,d.jsx)(t.code,{children:`columnConfig`}),`. Пока конфигурация не изменится, таблица останется на месте. Для запроса, подтверждения или сброса фильтров используйте этот обработчик. Во время ожидания можно установить `,(0,d.jsx)(t.code,{children:`enabled: false`}),`. Отмена жеста не вызывает `,(0,d.jsx)(t.code,{children:`onDrop`}),` и `,(0,d.jsx)(t.code,{children:`onMove`}),`.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если приложение заменило `,(0,d.jsx)(t.code,{children:`resolveDrag`}),` во время жеста, при следующей проверке цели таблица один раз проверит новую функцию. Если та вернула `,(0,d.jsx)(t.code,{children:`null`}),`, изменила состав или режим захвата, прежняя операция отменяется. Эквивалентная функция сохраняет перенос. Для обновления правил передавайте новую функцию и избегайте побочных эффектов в ней.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Обычная вставка `,(0,d.jsx)(t.code,{children:`before`}),` или `,(0,d.jsx)(t.code,{children:`after`}),` не может использовать часть переносимого блока как опору даже с `,(0,d.jsx)(t.code,{children:`onDrop`}),`. Чтобы изменить уровень без изменения порядка листьев, используйте подходящую внешнюю цель. У способа ввода нет влияния на доступность опор. Скрытый целиком состав или снимок недоступен. Закреплённая колонка не может быть опорой пользовательской линии.`]}),`
`,(0,d.jsx)(t.p,{children:`Пример частичного переноса с внутренним применением порядка.`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import type { HeaderDragConfig } from '@daisforge/ui';

const headerDrag: HeaderDragConfig = {
  resolveDrag: (source) =>
    source.key === 'sales' ? ['salesPlan'] : source.leafKeys,
  resolveTarget: ({ item, candidate }) => {
    if (item.source.key === 'sales' && candidate?.header.key !== 'costs')
      return null;
    return candidate;
  },
};
`})}),`
`,(0,d.jsxs)(t.p,{children:[`В Controls примера с группами можно изменить масштаб снимка, интенсивность приглушения и высоту линии. `,(0,d.jsx)(t.code,{children:`preview: 'header'`}),` показывает только родительскую ячейку, `,(0,d.jsx)(t.code,{children:`preview: 'branch'`}),` включает дочерние элементы. Состав переносимой группы от этого не меняется.`]}),`
`,(0,d.jsx)(t.h2,{id:`правая-панель`,children:`Правая панель`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`При `,(0,d.jsx)(t.code,{children:`columnsControl.enable: true`}),` список листьев и шапка используют один порядок. `,(0,d.jsx)(t.code,{children:`disabledKeys`}),`, `,(0,d.jsx)(t.code,{children:`rules`}),`, `,(0,d.jsx)(t.code,{children:`canDrag`}),` и `,(0,d.jsx)(t.code,{children:`canDrop`}),` проверяются в обоих местах. При ограничениях сброс порядка недоступен. `,(0,d.jsx)(t.code,{children:`onMove`}),` и настройки оформления не скрывают панель.`]}),`
`,(0,d.jsxs)(t.li,{children:[`В `,(0,d.jsx)(t.code,{children:`applyMode: 'instant'`}),` перестановка из списка применяется сразу. В режиме `,(0,d.jsx)(t.code,{children:`'confirm'`}),` сначала нужно применить или отменить черновик порядка. До этого захват из шапки приостановлен. Если в черновике уже закреплена часть новой связки, снимите это закрепление или отмените изменения. Пока конфликт не устранён, таблица не применяет черновик.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Если передать `,(0,d.jsx)(t.code,{children:`resolveDrag`}),` или `,(0,d.jsx)(t.code,{children:`resolveTarget`}),`, список не может воспроизвести геометрию шапки и выбор группы. Перетаскивание и сброс в списке отключаются. Скрытие и закрепление остаются, если они настроены.`]}),`
`,(0,d.jsxs)(t.li,{children:[`При `,(0,d.jsx)(t.code,{children:`onDrop`}),` встроенный раздел «Столбцы» скрывается. Остальные настройки, фильтры и вкладки приложения сохраняются. Если доступных разделов больше нет, правая панель исчезает.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`перенос-между-уровнями`,children:`Перенос между уровнями`}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`resolveDrag`}),` можно вернуть объект. Поле `,(0,d.jsx)(t.code,{children:`leafKeys`}),` задаёт состав, `,(0,d.jsx)(t.code,{children:`preview`}),` выбирает снимок одной ячейки (`,(0,d.jsx)(t.code,{children:`'header'`}),`), ветви (`,(0,d.jsx)(t.code,{children:`'branch'`}),`) или заголовков одного уровня по ключам. `,(0,d.jsx)(t.code,{children:`dimmed`}),` перечисляет области приглушения независимо от снимка. Каждая область задаётся первым и последним заголовками одного уровня включительно. Укажите `,(0,d.jsx)(t.code,{children:`scope`}),` равным `,(0,d.jsx)(t.code,{children:`'level'`}),` для одного ряда, `,(0,d.jsx)(t.code,{children:`'branch'`}),` до низа шапки или `,(0,d.jsx)(t.code,{children:`'columns'`}),` до низа таблицы. Пустой массив отключает приглушение. Для повторяющихся фрагментов используйте `,(0,d.jsx)(t.code,{children:`{ key, leafKey }`}),` вместо строки.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import type { HeaderDragConfig } from '@daisforge/ui';

const headerDrag: HeaderDragConfig = {
  canDrag: (key) => key === 'year',
  resolveDrag: () => ({
    preview: 'header',
    dimmed: [{ from: 'year', to: 'year2025', scope: 'level' }],
  }),
  resolveTarget: ({ hit }) =>
    hit.edges.includes('top')
      ? {
          kind: 'custom',
          action: 'createLevel',
          line: { edge: 'top', span: 'table' },
        }
      : null,
  onDrop: ({ target }) => {
    if (target.kind === 'custom') console.log(target.action);
  },
};
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Для пользовательского действия нужны `,(0,d.jsx)(t.code,{children:`resolveTarget`}),` и `,(0,d.jsx)(t.code,{children:`onDrop`}),`. Укажите свой идентификатор `,(0,d.jsx)(t.code,{children:`action`}),`. Задайте ключ опорного заголовка в `,(0,d.jsx)(t.code,{children:`anchor`}),` или опустите его для линии у края шапки. Для `,(0,d.jsx)(t.code,{children:`edge`}),` сверху и снизу (`,(0,d.jsx)(t.code,{children:`top`}),`, `,(0,d.jsx)(t.code,{children:`bottom`}),`) линия горизонтальная. Для левого и правого края (`,(0,d.jsx)(t.code,{children:`left`}),`, `,(0,d.jsx)(t.code,{children:`right`}),`) она вертикальная. `,(0,d.jsx)(t.code,{children:`span`}),` задаёт длину по опорной ячейке (`,(0,d.jsx)(t.code,{children:`cell`}),`), по ширине таблицы (`,(0,d.jsx)(t.code,{children:`table`}),`), по высоте шапки (`,(0,d.jsx)(t.code,{children:`header`}),`), до нижнего края ветви (`,(0,d.jsx)(t.code,{children:`branch`}),`) или по интервалу `,(0,d.jsx)(t.code,{children:`{ from, to }`}),`. Размеры рассчитывает движок. Проверки пользовательских действий задавайте в `,(0,d.jsx)(t.code,{children:`resolveTarget`}),`, стандартные `,(0,d.jsx)(t.code,{children:`rules`}),` и `,(0,d.jsx)(t.code,{children:`canDrop`}),` относятся к обычным целям.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Верхняя и боковые зоны у края занимают 12 пикселей. `,(0,d.jsx)(t.code,{children:`hit.edges`}),` может содержать две стороны в углу. Над пустой частью шапки и снаружи `,(0,d.jsx)(t.code,{children:`hover`}),` отсутствует. Для сброса снаружи явно верните `,(0,d.jsx)(t.code,{children:`{ kind: 'outside', action: 'hide' }`}),` при `,(0,d.jsx)(t.code,{children:`hit.kind === 'outside'`}),`. Над данными жест отменяется. Приложение само выбирает, что сделать при отпускании. Не обновляйте состояние во время вычисления цели.`]}),`
`,(0,d.jsx)(t.h2,{id:`превью-широкой-группы`,children:`Превью широкой группы`}),`
`,(0,d.jsx)(t.p,{children:`Когда часть группы скрыта за краем таблицы, превью показывает всю ветвь с её пользовательскими заголовками. Попробуйте потянуть «Аудиторию» в узкой таблице. В превью появится и «Оценка» со звездой. Размер превью ограничен 480 × 160 пикселями и доступным местом в окне. Чем шире группа, тем мельче подписи.`}),`
`,(0,d.jsx)(t.p,{children:`В модальном окне и на полном экране превью следует за мышью поверх таблицы. У правого и нижнего краёв оно меняет сторону. Если отпустить кнопку над затемнённым фоном, порядок сохранится. Во время переноса Esc отменяет жест и оставляет окно открытым.`}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsx)(t.p,{children:`Жест запускается мышью. При удержании без движения появляется только превью. Для вставки сдвиньте указатель минимум на 4 пикселя. Изменение связок или порядка в процессе жеста отменяет прежнюю цель. Нельзя захватить блок с закреплённой колонкой. В правой панели индивидуальное закрепление участника связки недоступно.`}),`
`,(0,d.jsx)(t.h2,{id:`клавиатура`,children:`Клавиатура`}),`
`,(0,d.jsxs)(t.p,{children:[`Переведите фокус на таблицу и нажмите `,(0,d.jsx)(t.strong,{children:`Alt + M`}),` (физическая клавиша M). Выберите колонку или группу, заголовок назначения и позицию. Для выбора доступны только разрешённые источники. Если группа разделена другой колонкой, в списках к названию каждого фрагмента добавляется подпись его первого видимого листа. При совпадении подписей в скобках указан номер колонки в сетке. Пустая подпись листа заменяется на «Колонка N». Нажмите «Переместить» для проверки и применения или Esc для отмены. Если перестановка недоступна, окно останется открытым. Пока вы удерживаете ручку переноса мышью, контекстное меню шапки и ячеек недоступно. После Esc меню снова открывается. Для внешнего действия требуется дополнительное подтверждение.`]}),`
`,(0,d.jsx)(t.h2,{id:`обратная-связь`,children:`Обратная связь`}),`
`,(0,d.jsxs)(t.p,{children:[`Возвращайте `,(0,d.jsx)(t.code,{children:`null`}),` для тихой отмены. Результат `,(0,d.jsx)(t.code,{children:`{ kind: 'reject', reason: 'Лимит групп' }`}),` убирает линию и вызывает `,(0,d.jsx)(t.code,{children:`onReject({ item, reason })`}),` один раз при отпускании или при попытке применения с клавиатуры. При наведении сообщение не отправляется. Для внешнего действия можно указать `,(0,d.jsx)(t.code,{children:`label`}),`, например `,(0,d.jsx)(t.code,{children:`{ kind: 'outside', action: 'hide', label: 'Скрыть колонку' }`}),`. Если подписи нет, используется «За пределами таблицы».`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.a,{href:`?path=/story/organisms-tablecanvas-headerdrag--attribute`,children:`Отделение атрибута и отказ`}),` показывает возврат в группу, отказ с причиной, скрытие и отмену скрытия. `,(0,d.jsx)(t.a,{href:`?path=/story/organisms-tablecanvas-headerdrag--stress`,children:`Нагрузочный стенд`}),` позволяет менять число листьев от 16 до 10 000 и сравнивать таблицу с включённым и выключенным переносом.`]}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-headerdrag-api--docs`,children:`Типы и параметры HeaderDrag`})}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};