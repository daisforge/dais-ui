import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-D6YT14Rt.js";import{Tn as a,wn as o}from"./vendor-CjiLN_Yx.js";import{n as s,t as c}from"./GridDND.stories-CHuyJyVw.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`griddnd`,children:`GridDND`}),`
`,(0,d.jsx)(t.p,{children:`Компонент для создания адаптивных сеток с поддержкой перетаскивания элементов и автоматическим переносом между брейкпоинтами.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Единый пропс `,(0,d.jsx)(t.code,{children:`items`}),` как источник истины (без сложной инициализации)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Три типа виджетов: `,(0,d.jsx)(t.code,{children:`s`}),` (1x1), `,(0,d.jsx)(t.code,{children:`m`}),` (2x1), `,(0,d.jsx)(t.code,{children:`l`}),` (2x2) с автоматической адаптацией`]}),`
`,(0,d.jsxs)(t.li,{children:[`Мутации через `,(0,d.jsx)(t.code,{children:`ref.api`}),`: добавление, удаление, смена типа, переупорядочивание`]}),`
`,(0,d.jsx)(t.li,{children:`Кастомные брейкпоинты и колонки`}),`
`,(0,d.jsxs)(t.li,{children:[`Алгоритм `,(0,d.jsx)(t.code,{children:`packByItemsOrder`}),` для предсказуемого размещения`]}),`
`,(0,d.jsx)(t.li,{children:`Drag Handle и No-Drag Zones через CSS-классы`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`быстрый-старт`,children:`Быстрый старт`}),`
`,(0,d.jsx)(t.h3,{id:`базовое-использование`,children:`Базовое использование`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { GridDND } from '@daisforge/ui';

const MyGrid = () => (
  <GridDND
    items={[
      { id: 'widget-1', type: 's' },
      { id: 'widget-2', type: 'm' },
      { id: 'widget-3', type: 'l' },
    ]}
  >
    {(item, onRemove) => (
      <div key={item.id}>
        <h3>Виджет {item.id}</h3>
        <button onClick={onRemove}>Удалить</button>
      </div>
    )}
  </GridDND>
);
`})}),`
`,(0,d.jsx)(t.h3,{id:`единый-источник-истины`,children:`Единый источник истины`}),`
`,(0,d.jsxs)(t.p,{children:[`Пропс `,(0,d.jsx)(t.code,{children:`items`}),` передаётся `,(0,d.jsx)(t.strong,{children:`один раз`}),` — это начальный снимок (порядок + типы).
Все runtime-мутации идут через `,(0,d.jsx)(t.code,{children:`ref.api.*`}),`. После маунта изменения `,(0,d.jsx)(t.code,{children:`items`}),`
в props игнорируются — это сделано специально, чтобы не было гонок с
пользовательскими действиями (D&D, add/remove).`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`// ПРАВИЛЬНО — передаём один раз при маунте
<GridDND items={initialItems} />

// НЕПРАВИЛЬНО — изменения после маунта не подхватятся
<GridDND items={dynamicItems} />
`})}),`
`,(0,d.jsxs)(t.h3,{id:`мутации-через-refapi`,children:[`Мутации через `,(0,d.jsx)(t.code,{children:`ref.api`})]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Добавить`}),` — `,(0,d.jsx)(t.code,{children:`api.addItem({ id, type }, index?)`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Удалить`}),` — `,(0,d.jsx)(t.code,{children:`api.removeItem(id)`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Изменить type`}),` — `,(0,d.jsx)(t.code,{children:`api.setItemType(id, 's' | 'm' | 'l')`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Переупорядочить`}),` — `,(0,d.jsx)(t.code,{children:`api.setOrder(ids)`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Получить состояние`}),` — `,(0,d.jsx)(t.code,{children:`api.getOrder()`}),`, `,(0,d.jsx)(t.code,{children:`api.getOrderDetailed()`}),`, `,(0,d.jsx)(t.code,{children:`api.getCurrentLayout()`}),`, `,(0,d.jsx)(t.code,{children:`api.getAllLayouts()`})]}),`
`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const gridRef = useRef<GridDNDRef>(null);

// Пример: «вырастить» виджет w1 до L
gridRef.current?.api.setItemType('w1', 'l');
`})}),`
`,(0,d.jsx)(t.h3,{id:`для-виджета-который-сам-меняет-свой-размер`,children:`Для виджета, который сам меняет свой размер`}),`
`,(0,d.jsxs)(t.p,{children:[`Render-prop получает 3 аргумента: `,(0,d.jsx)(t.code,{children:`(item, onRemove, onResize)`}),`. Функции
`,(0,d.jsx)(t.code,{children:`onRemove`}),` и `,(0,d.jsx)(t.code,{children:`onResize`}),` уже пре-каррированы к `,(0,d.jsx)(t.code,{children:`item.id`}),` — под капотом вызывают
`,(0,d.jsx)(t.code,{children:`api.removeItem(id)`}),` и `,(0,d.jsx)(t.code,{children:`api.setItemType(id, type)`}),` соответственно.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<GridDND items={initialItems}>
  {(item, onRemove, onResize) => (
    <GridDND.ItemWrapper item={item}>
      <MyWidget
        type={item.type}
        onResize={onResize} // onResize('l') — виджет сам себя растит
        onRemove={onRemove}
      />
    </GridDND.ItemWrapper>
  )}
</GridDND>
`})}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Важно: React-ключ по `,(0,d.jsx)(t.code,{children:`item.id`}),` стабилен, поэтому при `,(0,d.jsx)(t.code,{children:`setItemType`}),`/reflow
`,(0,d.jsx)(t.strong,{children:`React-инстанс виджета не размонтируется`}),` — внутренний `,(0,d.jsx)(t.code,{children:`useState`}),`,
ссылки, фокусы сохраняются. Визуально меняется только размер ячейки.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`типы-виджетов-и-размеры`,children:`Типы виджетов и размеры`}),`
`,(0,d.jsx)(t.p,{children:`Компонент поддерживает три типа виджетов:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`'s'`}),` (small) - 1x1 ячейка`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`'m'`}),` (medium) - 2x1 ячейки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`'l'`}),` (large) - 2x2 ячейки`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Размеры автоматически адаптируются под количество колонок в брейкпоинте.`}),`
`,(0,d.jsx)(t.h2,{id:`адаптивность-и-брейкпоинты`,children:`Адаптивность и брейкпоинты`}),`
`,(0,d.jsx)(t.h3,{id:`стандартные-брейкпоинты`,children:`Стандартные брейкпоинты`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`{
  lg: 1857,  // 6 колонок
  md: 1377,  // 6 колонок
  sm: 1145,  // 5 колонок
  xs: 913,   // 4 колонки
  xxs: 0     // 4 колонки
}
`})}),`
`,(0,d.jsx)(t.h3,{id:`кастомные-брейкпоинты`,children:`Кастомные брейкпоинты`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<GridDND
  breakpoints={{ desktop: 1440, tablet: 1024, mobile: 768 }}
  cols={{ desktop: 8, tablet: 6, mobile: 4 }}
  rowHeights={{ desktop: 200, tablet: 150, mobile: 100 }}
/>
`})}),`
`,(0,d.jsx)(t.h2,{id:`алгоритмы-размещения`,children:`Алгоритмы размещения`}),`
`,(0,d.jsx)(t.h3,{id:`1-алгоритм-packbyitemsorder`,children:`1. Алгоритм packByItemsOrder`}),`
`,(0,d.jsx)(t.p,{children:`Основной алгоритм размещения элементов в порядке их следования:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`// Псевдокод алгоритма
function packByItemsOrder(order, sizes, cols) {
  // 1. Создаётся виртуальная сетка для отслеживания занятых ячеек
  // 2. Для каждого элемента в порядке order:
  // - Определяются размеры элемента (w x h)
  // - Поиск начинается с текущей "границы чтения" (fy, fx)
  // - Сначала проверяется текущая строка fy, начиная с позиции fx
  // - Если не помещается - ищется ниже, начиная со строки fy+1
  // 3. Найденное место занимается в виртуальной сетке
  // 4. "Граница чтения" обновляется для следующего элемента
}
`})}),`
`,(0,d.jsx)(t.p,{children:`Ключевые особенности алгоритма:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Сохраняет порядок чтения (слева направо, сверху вниз)`}),`
`,(0,d.jsx)(t.li,{children:`После перехода на новую строку возврат к предыдущим строкам невозможен`}),`
`,(0,d.jsx)(t.li,{children:`Оптимизирован для минимального количества "дырок" в сетке`}),`
`,(0,d.jsx)(t.li,{children:`Гарантирует предсказуемое расположение при изменении порядка элементов`}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`2-алгоритм-первого-подходящего-места-placerectfirstfit`,children:`2. Алгоритм первого подходящего места (placeRectFirstFit)`}),`
`,(0,d.jsx)(t.p,{children:`При добавлении новых элементов используется алгоритм First Fit:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Создается виртуальная карта занятых ячеек`}),`
`,(0,d.jsx)(t.li,{children:`Поиск ведется от стартовой позиции (0,0 по умолчанию)`}),`
`,(0,d.jsx)(t.li,{children:`Находится первое свободное место нужного размера`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`управление-перетаскиванием`,children:`Управление перетаскиванием`}),`
`,(0,d.jsx)(t.h3,{id:`drag-handle`,children:`Drag Handle`}),`
`,(0,d.jsxs)(t.p,{children:[`Для создания области перетаскивания добавьте класс `,(0,d.jsx)(t.code,{children:`grid-dnd__drag-handle`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<div className="grid-dnd__drag-handle">Перетаскивайте за эту область</div>
`})}),`
`,(0,d.jsx)(t.h3,{id:`no-drag-zones`,children:`No-Drag Zones`}),`
`,(0,d.jsxs)(t.p,{children:[`Чтобы запретить перетаскивание за определенные элементы, используйте класс `,(0,d.jsx)(t.code,{children:`grid-dnd__no-drag`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<button className="grid-dnd__no-drag">
  Эта кнопка не будет запускать перетаскивание
</button>
`})}),`
`,(0,d.jsx)(t.h3,{id:`кастомные-handles`,children:`Кастомные handles`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<GridDND draggableHandle=".my-drag-handle">
  <div className="my-drag-handle">Перетаскивайте меня</div>
</GridDND>
`})}),`
`,(0,d.jsx)(t.h3,{id:`конфигурация-отступов`,children:`Конфигурация отступов`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<GridDND
  margin={[16, 16]} // Отступы между элементами [x, y]
  containerPadding={[24, 24]} // Внутренние отступы контейнера
/>
`})}),`
`,(0,d.jsx)(t.h3,{id:`настройка-поведения`,children:`Настройка поведения`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<GridDND
  isDraggable={true} // Включить перетаскивание
  isResizable={false} // Отключить изменение размера
  preventCollision={true} // Предотвращать пересечения
  compactType="vertical" // Тип сжатия: 'vertical', 'horizontal', null
  verticalCompact={true} // Вертикальное сжатие
/>
`})}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-griddnd-api--docs`,children:`GridDND API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};