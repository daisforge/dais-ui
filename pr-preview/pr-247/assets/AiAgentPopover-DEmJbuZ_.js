import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DGhozW34.js";import{Tn as a,wn as o}from"./vendor-CG32sp_e.js";import{n as s,t as c}from"./AiAgentPopover.stories-LBtEBiHO.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`aiagentpopover`,children:`AiAgentPopover`}),`
`,(0,d.jsxs)(t.p,{children:[`Обёртка над `,(0,d.jsx)(t.a,{href:`https://plasma.sberdevices.ru/sdds-finai/components/popover/`,rel:`nofollow`,children:`SDDS Popover`}),` — компонент для отображения контекстного попапа рядом с элементом.
Используется, например, для показа AI-ассистента или справочной информации.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Гибкое позиционирование с автоматической коррекцией (`,(0,d.jsx)(t.code,{children:`calculatePlacement`}),`, `,(0,d.jsx)(t.code,{children:`calculateOffset`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Режим перетаскивания (`,(0,d.jsx)(t.code,{children:`draggable`}),`) с порогом срабатывания и границами`]}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомные anchor-точки для точного размещения (`,(0,d.jsx)(t.code,{children:`defaultPosition`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Автосохранение позиции в localStorage (`,(0,d.jsx)(t.code,{children:`useStorage`}),`)`]}),`
`,(0,d.jsx)(t.li,{children:`Resizable-режим с автоматическим позиционированием иконки ресайза`}),`
`,(0,d.jsxs)(t.li,{children:[`Контролируемый стейт видимости через `,(0,d.jsx)(t.code,{children:`opened`}),` / `,(0,d.jsx)(t.code,{children:`onToggle`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`Режим перетаскивания (draggable)`})}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<AiAgentPopover draggable dragBoundary={{ top: 20, bottom: 20 }}>
  Контент попапа
</AiAgentPopover>
`})}),`
`,(0,d.jsx)(t.p,{children:`Особенности работы:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Порог срабатывания (5px) - предотвращает случайные срабатывания при клике`}),`
`,(0,d.jsx)(t.li,{children:`Границы перемещения - ограничиваются областью окна с учетом dragBoundary`}),`
`,(0,d.jsx)(t.li,{children:`Игнор кликов - при активации ignoreToggleOnDrag не открывает popover после перетаскивания`}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Автоматические расчеты`}),` `,(0,d.jsx)(t.code,{children:`calculatePlacement`}),` и `,(0,d.jsx)(t.code,{children:`calculateOffset`})]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<AiAgentPopover
  calculatePlacement={false}
  calculateOffset={false}
  placement="bottom-right"
>
  Контент попапа с выключенными расчётами В данном примере, несмотря на
  использования кастомного значения placement, корректировка offset работать не
  будет, так как ее отключили. calculatePlacement также не будет работать,
  потому сама опция выключена, к тому же нет draggable режима.
</AiAgentPopover>
`})}),`
`,(0,d.jsx)(t.p,{children:`Особенности работы:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`calculatePlacement и calculateOffset включены по умолчанию`}),`
`,(0,d.jsx)(t.li,{children:`calculatePlacement используется в режиме draggable. Процесс вычисления нужного значения placement происходит в момент перетаскивания target. Фича делит экран на 6 секторов. Для каждого сектора свой placement. 1 - bottom-left, 2 - bottom, 3 - bottom-right, 4 - top-right, 5 - top, 6 - top-left. Если в момент вычисления placement контент popover выходит за границы экрана, то будет применено значение auto, корректировки offset в таком случае не будет и popover будет вести себя стандартно, как ведет себя атомарный компонент.`}),`
`,(0,d.jsx)(t.li,{children:`calculateOffset необходим для вычисления правильного (с точки зрения дизайн-макетов) значения offset для каждого кастомного значения placement (bottom-left, bottom-right, top-left, top-right).`}),`
`]}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`Кастомные позиции`})}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`// Вариант 1: Координаты
<AiAgentPopover defaultPosition={{ x: 200, y: 200 }} />

// Вариант 2: Кастомное размещение
<AiAgentPopover defaultPosition="bottom-left" />

// Вариант 3: Нужные кастомные значения, но чтобы popover открывался вниз со смещением влево
<AiAgentPopover defaultPosition={{ x: 200, y: 200 }} placement="bottom-left" />
`})}),`
`,(0,d.jsx)(t.p,{children:`Логика расчёта:`}),`
`,(0,d.jsx)(t.p,{children:`defaultPosition может быть как объектом с координатами, так и строковым значением (как кастомные placement). Если вы выбираете defaultPosition как строковую позицию (top-left, top-right, bottom-left, bottom-right), то target элемент popover встанет в нужную заранее подготовленную позицию. Такое поведение актуально, если НЕ активирован useStorage (иначе позиция берется из localStorage) и НЕ заданы значения dragBoundary, которые не позволяют ему там находиться и НЕ используется positionState (внешний [стейт, сеттер] позиции)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`Resizable-режим`})}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`// Вариант 1: Дефолтная конфигурация — иконка ресайза позиционируется автоматически
<AiAgentPopover draggable resizable>
  Контент попапа
</AiAgentPopover>

// Вариант 2: Callback — получаем текущий placement, переопределяем нужные поля
<AiAgentPopover
  draggable
  resizable={(placement) => ({
    defaultSize: { width: 300, height: 200 },
    minWidth: 250,
    maxWidth: 600,
  })}
>
  Контент попапа
</AiAgentPopover>
`})}),`
`,(0,d.jsx)(t.p,{children:`Особенности работы:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Проп `,(0,d.jsx)(t.code,{children:`resizable`}),` принимает `,(0,d.jsx)(t.code,{children:`boolean`}),` или callback-функцию `,(0,d.jsx)(t.code,{children:`(placement) => Partial<AiAgentPopoverResizableConfig>`})]}),`
`,(0,d.jsxs)(t.li,{children:[`При `,(0,d.jsx)(t.code,{children:`resizable={true}`}),` иконка ресайза (`,(0,d.jsx)(t.code,{children:`IconResizeCorneredFill`}),`) автоматически позиционируется в угол, диагонально противоположный target-элементу, в зависимости от текущего placement:`,`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`bottom-right`}),` / `,(0,d.jsx)(t.code,{children:`bottom`}),` → иконка в правом нижнем углу`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`bottom-left`}),` → иконка в левом нижнем углу`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`top-right`}),` / `,(0,d.jsx)(t.code,{children:`top`}),` → иконка в правом верхнем углу`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`top-left`}),` → иконка в левом верхнем углу`]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(t.li,{children:[`Иконка автоматически отзеркаливается (`,(0,d.jsx)(t.code,{children:`scaleX`}),`/`,(0,d.jsx)(t.code,{children:`scaleY`}),`) для корректного визуального отображения в каждом углу`]}),`
`,(0,d.jsxs)(t.li,{children:[`При передаче callback-функции результат мержится с дефолтной конфигурацией — можно переопределить только нужные поля (`,(0,d.jsx)(t.code,{children:`defaultSize`}),`, `,(0,d.jsx)(t.code,{children:`minWidth`}),`, `,(0,d.jsx)(t.code,{children:`icons`}),`, `,(0,d.jsx)(t.code,{children:`hiddenIcons`}),` и т.д.)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Свойства `,(0,d.jsx)(t.code,{children:`onResizeStart`}),` и `,(0,d.jsx)(t.code,{children:`onResizeEnd`}),` передаются отдельными пропсами, как и раньше`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`Рекомендации по использованию`})}),`
`,(0,d.jsx)(t.p,{children:`Оптимальные параметры для AI-ассистента:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<AiAgentPopover
  draggable
  useStorage="your-custom-key-for-local-storage"
  defaultPosition="bottom-right"
  dragBoundary={{ bottom: 10, right: 10, top: 10, left: 10 }}
>
 <div style={{ minWidth: '224px' }}>
  <H3>AI Assistant</H3>
  <BodyS style={{ margin: '8px 0', color: textSecondary }}>
    Пример содержимого AI-ассистента
  </BodyS>
  <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
    <Button
      size="s"
      view="secondary"
      onClick={onClose}
      style={{ flexGrow: 1 }}
    >
      Отмена
    </Button>
    <Button size="s" view="accent" style={{ flexGrow: 1 }}>
      Применить
    </Button>
  </div>
  </div>
<AiAgentPopover />
`})}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`Отключение автоматики:`})}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<AiAgentPopover
  calculatePlacement={false}
  calculateOffset={false}
  placement="right"
  offset={[10, 20]}
>
 <div style={{ minWidth: '224px' }}>
  <H3>AI Assistant</H3>
  <BodyS style={{ margin: '8px 0', color: textSecondary }}>
    Пример содержимого AI-ассистента
  </BodyS>
  <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
    <Button
      size="s"
      view="secondary"
      onClick={onClose}
      style={{ flexGrow: 1 }}
    >
      Отмена
    </Button>
    <Button size="s" view="accent" style={{ flexGrow: 1 }}>
      Применить
    </Button>
  </div>
  </div>
<AiAgentPopover />
`})}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`Контролирование стейта видимости снаружи:`})}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`function Example() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '50px' }}>
      <AiAgentPopover
        draggable
        opened={isOpen}
        onToggle={setIsOpen}
        defaultPosition="bottom-right"
        useStorage="custom-key-for-local-storage"
      >
        <PopoverContent onClose={() => setIsOpen(false)} />
      </AiAgentPopover>
    </div>
  );
}
`})}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-aiagentpopover-api--docs`,children:`AiAgentPopover API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};