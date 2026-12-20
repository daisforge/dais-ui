import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-By2atGcw.js";import{vi as a,yi as o}from"./vendor-Bs65oWD2.js";import{n as s,t as c}from"./TableCanvas.rowInstruments.stories-BscksqsQ.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`инструменты-строки`,children:`Инструменты строки`}),`
`,(0,d.jsx)(t.p,{children:`При наведении на строку TableCanvas показывает кнопку у правого края видимой области данных. Она перекрывает содержимое крайней ячейки. Ширина колонок и координаты выделения при появлении кнопки сохраняются.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Задайте `,(0,d.jsx)(t.code,{children:`tableConfig.rowInstruments.getRowInstrument`}),`. Функция получает запись `,(0,d.jsx)(t.code,{children:`row`}),`, индекс `,(0,d.jsx)(t.code,{children:`rowIdx`}),` в текущем представлении и ключ `,(0,d.jsx)(t.code,{children:`rowKey`}),`. Индекс отсчитывается с нуля.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Возвращайте один из трёх вариантов. `,(0,d.jsx)(t.code,{children:`items`}),` открывает меню, `,(0,d.jsx)(t.code,{children:`onClick`}),` выполняет команду, `,(0,d.jsx)(t.code,{children:`renderContent`}),` открывает Popover. Для архивной или недоступной записи можно вернуть `,(0,d.jsx)(t.code,{children:`null`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Пустой список или все скрытые пункты убирают кнопку. Один видимый пункт остаётся в меню. Для прямого действия задайте `,(0,d.jsx)(t.code,{children:`onClick`}),` и доступную подпись `,(0,d.jsx)(t.code,{children:`label`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`В правом сайдбаре в разделе «Общие» есть переключатель «Инструменты в строках». По умолчанию действия включены. Для выключенного начального состояния задайте `,(0,d.jsx)(t.code,{children:`defaultEnabled: false`}),`, для скрытия переключателя — `,(0,d.jsx)(t.code,{children:`showInControl: false`}),`. Передайте `,(0,d.jsx)(t.code,{children:`enabled: [value, setValue]`}),` для управления из приложения. Логическое значение `,(0,d.jsx)(t.code,{children:`enabled`}),` фиксирует режим и скрывает переключатель.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`ключ-записи-и-управление-действиями`,children:`Ключ записи и управление действиями`}),`
`,(0,d.jsxs)(t.p,{children:[`Если строки можно сортировать, фильтровать или обновлять, задайте `,(0,d.jsx)(t.code,{children:`rowInstruments.rowKeyGetter`}),` с уникальным ключом записи. Без него таблица последовательно проверяет поля `,(0,d.jsx)(t.code,{children:`id`}),` и `,(0,d.jsx)(t.code,{children:`key`}),`, затем использует индекс. Настройка `,(0,d.jsx)(t.code,{children:`selecting.rowKeyGetter`}),` относится к чекбоксам.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`enabled`}),` управляет доступностью инструментов для всей таблицы. Меню открывает и закрывает сама таблица. Для уведомлений используйте `,(0,d.jsx)(t.code,{children:`onOpen`}),` и `,(0,d.jsx)(t.code,{children:`onClose`}),` в объекте, который возвращает `,(0,d.jsx)(t.code,{children:`getRowInstrument`}),`. Если действие временно недоступно, задайте `,(0,d.jsx)(t.code,{children:`disabled: true`}),`, чтобы сохранить кнопку в строке.`]}),`
`,(0,d.jsx)(t.h2,{id:`пример`,children:`Пример`}),`
`,(0,d.jsxs)(t.p,{children:[`Передайте объект `,(0,d.jsx)(t.code,{children:`rowInstruments`}),` в `,(0,d.jsx)(t.code,{children:`tableConfig`}),`. В этом примере для черновика кнопка сразу копирует ID. Для остальных записей та же команда доступна через меню.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { IconCopyOutline } from '@daisforge/ui/icons';
import type { RowInstrumentsConfig } from '@daisforge/ui/components/TableCanvas';

type Row = { id: string; draft: boolean };

const rowInstruments: RowInstrumentsConfig<Row> = {
  rowKeyGetter: (row) => row.id,
  getRowInstrument: ({ row }) => {
    const copy = () => navigator.clipboard.writeText(row.id);
    if (row.draft) {
      return { label: 'Копировать ID', icon: IconCopyOutline, onClick: copy };
    }
    return {
      items: [{ value: 'copy', label: 'Копировать ID', onItemSelect: copy }],
      dropdownProps: { placement: 'bottom-end' },
    };
  },
};
`})}),`
`,(0,d.jsx)(t.h2,{id:`стандартное-меню`,children:`Стандартное меню`}),`
`,(0,d.jsxs)(t.p,{children:[`Для пункта доступны иконки, разделители, вложенные пункты и `,(0,d.jsx)(t.code,{children:`view: 'negative'`}),` для опасного действия. Общий `,(0,d.jsx)(t.code,{children:`dropdownProps.onItemSelect`}),` имеет приоритет над обработчиком пункта. Через `,(0,d.jsx)(t.code,{children:`dropdownProps.renderItem`}),` можно заменить содержимое пунктов.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`dropdownProps`}),` позволяет настроить положение (`,(0,d.jsx)(t.code,{children:`placement`}),`, `,(0,d.jsx)(t.code,{children:`offset`}),`), ширину и высоту списка (`,(0,d.jsx)(t.code,{children:`listWidth`}),`, `,(0,d.jsx)(t.code,{children:`listMaxHeight`}),`), закрытие после выбора (`,(0,d.jsx)(t.code,{children:`closeOnSelect`}),`), содержимое до и после списка (`,(0,d.jsx)(t.code,{children:`beforeList`}),`, `,(0,d.jsx)(t.code,{children:`afterList`}),`). Размер, портал и состояние открытия контролирует таблица. Полный пример с иконками, разделителем и красным пунктом удаления есть в `,(0,d.jsx)(t.a,{href:`?path=/story/tablecanvas-row-instruments--demo`,children:`демо меню`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`своё-окно-и-кнопка`,children:`Своё окно и кнопка`}),`
`,(0,d.jsxs)(t.p,{children:[`Для своего окна верните `,(0,d.jsx)(t.code,{children:`renderContent: ({ close, portalRef }) => …`}),`. Вызывайте `,(0,d.jsx)(t.code,{children:`close()`}),` после завершения действия. Для вложенного `,(0,d.jsx)(t.code,{children:`Dropdown`}),` укажите `,(0,d.jsx)(t.code,{children:`portal={portalRef}`}),`, чтобы список открылся в слое этой таблицы, в том числе в полноэкранном режиме. В `,(0,d.jsx)(t.code,{children:`popoverProps`}),` доступны `,(0,d.jsx)(t.code,{children:`placement`}),`, `,(0,d.jsx)(t.code,{children:`offset`}),`, `,(0,d.jsx)(t.code,{children:`hasTail`}),`, `,(0,d.jsx)(t.code,{children:`flip`}),`, `,(0,d.jsx)(t.code,{children:`shift`}),` и `,(0,d.jsx)(t.code,{children:`resizable`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Вместо стандартного троеточия выберите один способ оформления — компонент `,(0,d.jsx)(t.code,{children:`icon`}),`, функцию `,(0,d.jsx)(t.code,{children:`renderIcon`}),` или `,(0,d.jsx)(t.code,{children:`renderButton`}),`. В `,(0,d.jsx)(t.code,{children:`renderIcon`}),` приходят размер и цвет иконки. В `,(0,d.jsx)(t.code,{children:`renderButton`}),` доступны `,(0,d.jsx)(t.code,{children:`size`}),`, `,(0,d.jsx)(t.code,{children:`opened`}),` и `,(0,d.jsx)(t.code,{children:`buttonProps`}),`. Передайте все `,(0,d.jsx)(t.code,{children:`buttonProps`}),` вместе с `,(0,d.jsx)(t.code,{children:`ref`}),` на кнопку, чтобы работали фокус, клавиатура и позиционирование окна.`]}),`
`,(0,d.jsx)(t.h2,{id:`выделение-и-фокус`,children:`Выделение и фокус`}),`
`,(0,d.jsxs)(t.p,{children:[`Наведение и переход по `,(0,d.jsx)(t.code,{children:`Alt+F10`}),` сохраняют выделение. При открытии окна или выполнении команды `,(0,d.jsx)(t.code,{children:`cellsSelection`}),` сбрасывается, включая выбор по шапке и нумерации. Отметки чекбоксами и активная строка сохраняются. Пока окно открыто, исходная строка остаётся подсвеченной, если включён `,(0,d.jsx)(t.code,{children:`hoverEffects.row`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Нажмите `,(0,d.jsx)(t.code,{children:`Enter`}),` или `,(0,d.jsx)(t.code,{children:`Space`}),` на кнопке для активации. Стрелки, `,(0,d.jsx)(t.code,{children:`Home`}),`, `,(0,d.jsx)(t.code,{children:`End`}),`, `,(0,d.jsx)(t.code,{children:`PageUp`}),` и `,(0,d.jsx)(t.code,{children:`PageDown`}),` перемещают фокус в списке без прокрутки таблицы. Для возврата из подменю `,(0,d.jsx)(t.code,{children:`items`}),` нажмите `,(0,d.jsx)(t.code,{children:`ArrowLeft`}),`. `,(0,d.jsx)(t.code,{children:`Escape`}),` закрывает всё меню строки и возвращает фокус на кнопку. Если внутри своего Popover вы открыли отдельный Dropdown, первый `,(0,d.jsx)(t.code,{children:`Escape`}),` закроет только этот список, следующий — сам Popover. Нажмите `,(0,d.jsx)(t.code,{children:`Escape`}),` на кнопке, чтобы вернуть фокус в таблицу. Прокрутка закрывает окно и скрывает кнопку на 500 мс с момента последнего сдвига.`]}),`
`,(0,d.jsx)(t.h2,{id:`размеры`,children:`Размеры`}),`
`,(0,d.jsxs)(t.p,{children:[`| `,(0,d.jsx)(t.code,{children:`rowSize`}),` | Ширина подложки | EmbedIconButton | Dropdown |
| --- | --- | --- | --- |
| `,(0,d.jsx)(t.code,{children:`small`}),` | 24 px | `,(0,d.jsx)(t.code,{children:`s`}),` | `,(0,d.jsx)(t.code,{children:`xs`}),` |
| `,(0,d.jsx)(t.code,{children:`medium`}),` | 32 px | `,(0,d.jsx)(t.code,{children:`s`}),` | `,(0,d.jsx)(t.code,{children:`s`}),` |
| `,(0,d.jsx)(t.code,{children:`big`}),` | 48 px | `,(0,d.jsx)(t.code,{children:`m`}),` | `,(0,d.jsx)(t.code,{children:`m`}),` |`]}),`
`,(0,d.jsxs)(t.p,{children:[`При заданном `,(0,d.jsx)(t.code,{children:`rowHeight`}),` ширина и размеры кнопки и меню по-прежнему зависят от `,(0,d.jsx)(t.code,{children:`rowSize`}),`. Подложка занимает всю высоту строки и целиком реагирует на клик. Меню открывается рядом с кнопкой в центре строки даже при увеличенной высоте. При частичной видимости строки центр кнопки остаётся в центре полной строки, как у чекбокса и номера.`]}),`
`,(0,d.jsx)(t.h2,{id:`примеры-в-storybook`,children:`Примеры в Storybook`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/story/tablecanvas-row-instruments--demo`,children:`Меню действий строки`}),` использует стандартный Dropdown. Наведите курсор на строку и нажмите троеточие справа. «Редактировать» меняет название задачи, «Дублировать» вставляет копию сразу под оригиналом. «Удалить строку» отделено разделителем и выделено красным вместе с иконкой корзины.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/story/tablecanvas-row-instruments--merged-cells`,children:`Объединённые ячейки`}),` объединяют одинаковые значения в колонках «Подразделение» и «Ответственный». Наведите курсор на разные строки одной группы. Меню относится к конкретной задаче.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/story/tablecanvas-row-instruments--tall-rows`,children:`Высокие строки`}),` чередуют высоты 80, 144 и 240 px. Прокрутите таблицу, чтобы сравнить положение кнопки, номера и чекбокса, когда часть строки скрыта.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/story/tablecanvas-row-instruments--variants`,children:`Одиночное действие и Popover`}),` показывает разные варианты для отдельных записей. У A-03 нет действий, A-06 увеличивает счётчик, A-07 открывает меню, A-08 показывает свою кнопку. В A-01 можно открыть вложенный список «Другие действия». Включите «Чекбоксы строк», чтобы проверить сохранение отметок при сбросе выделения.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/story/tablecanvas-row-instruments--interactions`,children:`Проверка двух таблиц`}),` демонстрирует независимость меню и счётчиков.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-rowinstruments-api--docs`,children:`RowInstruments API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};