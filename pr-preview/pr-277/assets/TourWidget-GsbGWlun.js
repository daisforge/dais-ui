import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DCyYL5AQ.js";import{vi as a,yi as o}from"./vendor-BkL9tTI9.js";import{n as s,t as c}from"./TourWidget.stories-XggT3pWD.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`tourwidget`,children:`TourWidget`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`TourWidget`}),` — локальная compound-обертка для карточки тура. Компонент отвечает за внешний вид, раскладку, фон, буллеты и пульсацию через mixin, но не управляет сценарием тура, переходами между шагами и позиционированием относительно target-элемента.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Две ориентации: `,(0,d.jsx)(t.code,{children:`vertical`}),` и `,(0,d.jsx)(t.code,{children:`horizontal`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Compound API: `,(0,d.jsx)(t.code,{children:`TourWidget.Header`}),`, `,(0,d.jsx)(t.code,{children:`TourWidget.Content`}),`, `,(0,d.jsx)(t.code,{children:`TourWidget.Footer`}),`, `,(0,d.jsx)(t.code,{children:`TourWidget.Bullets`}),`, `,(0,d.jsx)(t.code,{children:`TourWidget.Bullet`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Заголовок и описание сохраняют переводы строк `,(0,d.jsx)(t.code,{children:`\\n`}),` (`,(0,d.jsx)(t.code,{children:`white-space: pre-line`}),`); повторяющиеся пробелы схлопываются, автоматический перенос по ширине сохраняется.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Активный шаг передается в `,(0,d.jsx)(t.code,{children:`TourWidget`}),` через `,(0,d.jsx)(t.code,{children:`activeStepIndex`}),`, а `,(0,d.jsx)(t.code,{children:`Bullet`}),` читает его автоматически.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Content`}),` не фиксирует размер вложенного элемента и дает ему занять `,(0,d.jsx)(t.code,{children:`100%`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Корневой компонент и compound-части принимают `,(0,d.jsx)(t.code,{children:`className`}),` и `,(0,d.jsx)(t.code,{children:`style`}),` для локального переопределения стилей. Проп `,(0,d.jsx)(t.code,{children:`$css`}),` устарел — используйте `,(0,d.jsx)(t.code,{children:`className`}),` или `,(0,d.jsx)(t.code,{children:`style`}),`; `,(0,d.jsx)(t.code,{children:`$css`}),` и тип `,(0,d.jsx)(t.code,{children:`TourWidgetCss`}),` будут удалены в следующей major-версии.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Пульсация вынесена в класс `,(0,d.jsx)(t.code,{children:`utilityClassNames.tourPulse`}),` и применяется отдельно к target-элементу. Миксин `,(0,d.jsx)(t.code,{children:`tourPulseMixin`}),` и тип `,(0,d.jsx)(t.code,{children:`TourPulseMixinOptions`}),` устарели и будут удалены в следующей major-версии.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`рекомендации-по-размерам`,children:`Рекомендации по размерам`}),`
`,(0,d.jsx)(t.p,{children:`Рекомендуемая ширина карточки зависит от ориентации:`}),`
`,(0,d.jsxs)(t.p,{children:[`| Вариант                       | Минимальная ширина | Максимальная ширина |
| ----------------------------- | ------------------ | ------------------- |
| Горизонтальный (`,(0,d.jsx)(t.code,{children:`horizontal`}),`) | 480 px             | 720 px              |
| Вертикальный (`,(0,d.jsx)(t.code,{children:`vertical`}),`)     | 270 px             | 460 px              |`]}),`
`,(0,d.jsxs)(t.p,{children:[`Эти значения — рекомендации по дизайну. Компонент не устанавливает их автоматически; задавайте ширину и ограничения через `,(0,d.jsx)(t.code,{children:`style`}),` или `,(0,d.jsx)(t.code,{children:`className`}),` (`,(0,d.jsx)(t.code,{children:`width`}),`, `,(0,d.jsx)(t.code,{children:`minWidth`}),`, `,(0,d.jsx)(t.code,{children:`maxWidth`}),`).`]}),`
`,(0,d.jsx)(t.h2,{id:`использование`,children:`Использование`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { Box, Button, TourWidget, utilityClassNames } from '@daisforge/ui';
`})}),`
`,(0,d.jsx)(t.p,{children:`Базовая схема работы:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const [activeStepIndex, setActiveStepIndex] = useState(0);

<TourWidget activeStepIndex={activeStepIndex} style={{ width: '306px' }}>
  <TourWidget.Content>
    <Box as="img" src={imageSrc} alt="" width="100%" />
  </TourWidget.Content>
  <TourWidget.Header title="Title" description="Description" />
  <TourWidget.Footer>
    <TourWidget.Bullets count={steps.length} />
    <Button onClick={() => setActiveStepIndex((step) => step + 1)}>
      Далее
    </Button>
  </TourWidget.Footer>
</TourWidget>;
`})}),`
`,(0,d.jsx)(t.h2,{id:`compound-компоненты`,children:`Compound-компоненты`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`TourWidget.Header`}),` — выводит `,(0,d.jsx)(t.code,{children:`title`}),`, `,(0,d.jsx)(t.code,{children:`description`}),` и дополнительные `,(0,d.jsx)(t.code,{children:`children`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`TourWidget.Content`}),` — область под изображение, видео, иллюстрацию или любой ReactNode.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`TourWidget.Footer`}),` — произвольная зона для кнопок, ссылки пропуска и буллетов.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`TourWidget.Bullets`}),` — контейнер, который рисует массив буллетов по `,(0,d.jsx)(t.code,{children:`count`}),`; если буллетов больше семи, отображает окно максимум на 7 точек, прокручивает его по `,(0,d.jsx)(t.code,{children:`activeStepIndex`}),`, а крайние видимые точки уменьшаются до `,(0,d.jsx)(t.code,{children:`6px`}),`, когда за ними есть скрытые шаги.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`TourWidget.Bullet`}),` — низкоуровневый визуальный индикатор шага. Активность считается как `,(0,d.jsx)(t.code,{children:`active ?? index === activeStepIndex`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`правильная-композиция`,children:`Правильная композиция`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`TourWidget.Header`}),`, `,(0,d.jsx)(t.code,{children:`TourWidget.Content`}),` и `,(0,d.jsx)(t.code,{children:`TourWidget.Footer`}),` нужно вкладывать напрямую в `,(0,d.jsx)(t.code,{children:`TourWidget`}),`. Компонент использует эти части как слоты: так он понимает, есть ли в туре медиа-зона, и выбирает корректную раскладку для `,(0,d.jsx)(t.code,{children:`horizontal`}),` и `,(0,d.jsx)(t.code,{children:`vertical`}),`.`]}),`
`,(0,d.jsx)(t.p,{children:`Правильно:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TourWidget orientation="horizontal">
  <TourWidget.Content>
    <Box as="img" src={imageSrc} alt="" width="100%" />
  </TourWidget.Content>
  <TourWidget.Header title="Title" description="Description" />
  <TourWidget.Footer>
    <TourWidget.Bullets count={steps.length} />
  </TourWidget.Footer>
</TourWidget>
`})}),`
`,(0,d.jsx)(t.p,{children:`Если нужен свой wrapper для картинки, кнопок или текста, размещайте его внутри соответствующего slot-компонента.`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TourWidget orientation="horizontal">
  <TourWidget.Content>
    <MyImageWrapper>
      <Box as="img" src={imageSrc} alt="" />
    </MyImageWrapper>
  </TourWidget.Content>
  <TourWidget.Header>
    <MyHeaderContent />
  </TourWidget.Header>
  <TourWidget.Footer>
    <MyFooterContent />
  </TourWidget.Footer>
</TourWidget>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Не оборачивайте сам `,(0,d.jsx)(t.code,{children:`TourWidget.Content`}),` во внешний компонент. В таком случае `,(0,d.jsx)(t.code,{children:`TourWidget`}),` не сможет определить медиа-зону как свой прямой slot и горизонтальная раскладка будет работать как вариант без `,(0,d.jsx)(t.code,{children:`Content`}),`.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TourWidget orientation="horizontal">
  <MyContentWrapper>
    <TourWidget.Content>
      <Box as="img" src={imageSrc} alt="" />
    </TourWidget.Content>
  </MyContentWrapper>
  <TourWidget.Header title="Title" />
  <TourWidget.Footer />
</TourWidget>
`})}),`
`,(0,d.jsx)(t.h2,{id:`активный-шаг`,children:`Активный шаг`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`activeStepIndex`}),` хранится на корневом `,(0,d.jsx)(t.code,{children:`TourWidget`}),`. Внутри компонент создает локальный context, поэтому не нужно импортировать `,(0,d.jsx)(t.code,{children:`Provider`}),` или прокидывать `,(0,d.jsx)(t.code,{children:`active`}),` в каждый буллет.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TourWidget activeStepIndex={5}>
  <TourWidget.Footer>
    <TourWidget.Bullets count={10} />
  </TourWidget.Footer>
</TourWidget>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Для переключения шагов используйте свои кнопки или другой внешний контрол. `,(0,d.jsx)(t.code,{children:`TourWidget.Bullets`}),` не кликабельный и только отображает `,(0,d.jsx)(t.code,{children:`activeStepIndex`}),`.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TourWidget activeStepIndex={activeStepIndex}>
  <TourWidget.Footer>
    <TourWidget.Bullets count={10} />
    <Button onClick={() => setActiveStepIndex((step) => step + 1)}>
      Далее
    </Button>
  </TourWidget.Footer>
</TourWidget>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Если нужна полностью ручная раскладка или состояние отдельной точки, используйте низкоуровневый `,(0,d.jsx)(t.code,{children:`TourWidget.Bullet`}),` и передайте `,(0,d.jsx)(t.code,{children:`active`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`content`,children:`Content`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`TourWidget.Content`}),` не задает жесткий размер медиа. Размер определяет вложенная нода или стиль самого `,(0,d.jsx)(t.code,{children:`Content`}),`.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TourWidget.Content>
  <Box as="img" src={imageSrc} alt="" width="270px" height="270px" />
</TourWidget.Content>
`})}),`
`,(0,d.jsx)(t.h2,{id:`пульсация`,children:`Пульсация`}),`
`,(0,d.jsxs)(t.p,{children:[`Пульсация не встроена в `,(0,d.jsx)(t.code,{children:`TourWidget`}),`, потому что target-элемент и позиционирование тура контролируются снаружи. Для target используется класс `,(0,d.jsx)(t.code,{children:`utilityClassNames.tourPulse`}),` (`,(0,d.jsx)(t.code,{children:`df-tour-pulse`}),`) на позиционированном элементе поверх target.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { Box, utilityClassNames } from '@daisforge/ui';

<Box style={{ position: 'relative' }}>
  {children}
  <span
    className={utilityClassNames.tourPulse}
    style={{ position: 'absolute' }}
  />
</Box>;
`})}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию класс задаёт `,(0,d.jsx)(t.code,{children:`inset: -4px`}),`, `,(0,d.jsx)(t.code,{children:`border-radius: 16px`}),`, `,(0,d.jsx)(t.code,{children:`pointer-events: none`}),` и не добавляет заливку. Параметры — CSS-переменные на элементе или его предке: `,(0,d.jsx)(t.code,{children:`--df-tour-pulse-border-color`}),`, `,(0,d.jsx)(t.code,{children:`--df-tour-pulse-border-color-fade`}),`, `,(0,d.jsx)(t.code,{children:`--df-tour-pulse-shadow-color`}),`, `,(0,d.jsx)(t.code,{children:`--df-tour-pulse-shadow-color-fade`}),`, `,(0,d.jsx)(t.code,{children:`--df-tour-pulse-background-color`}),`, `,(0,d.jsx)(t.code,{children:`--df-tour-pulse-inset`}),`, `,(0,d.jsx)(t.code,{children:`--df-tour-pulse-border-radius`}),`, `,(0,d.jsx)(t.code,{children:`--df-tour-pulse-duration`}),`, `,(0,d.jsx)(t.code,{children:`--df-tour-pulse-timing-function`}),`, `,(0,d.jsx)(t.code,{children:`--df-tour-pulse-iteration-count`}),`, `,(0,d.jsx)(t.code,{children:`--df-tour-pulse-pointer-events`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Устаревший миксин `,(0,d.jsx)(t.code,{children:`tourPulseMixin`}),` (будет удалён в следующей major-версии) применяется в styled-компоненте:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import styled from 'styled-components';

const Target = styled(Box)\`
  position: relative;

  &::after {
    content: '';
    position: absolute;
    \${tourPulseMixin()}
  }
\`;
`})}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию `,(0,d.jsx)(t.code,{children:`tourPulseMixin`}),` сам задает `,(0,d.jsx)(t.code,{children:`inset: -4px`}),` и `,(0,d.jsx)(t.code,{children:`border-radius: 16px`}),` и не добавляет заливку на target.`]}),`
`,(0,d.jsx)(t.h2,{id:`темы`,children:`Темы`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`TourWidget`}),` автоматически использует глобальную тему приложения.`]}),`
`,(0,d.jsx)(t.h2,{id:`css-переменные`,children:`CSS-переменные`}),`
`,(0,d.jsxs)(t.p,{children:[`Для точечной настройки внешнего вида задайте CSS-переменные из `,(0,d.jsx)(t.code,{children:`tourWidgetTokens`}),` в `,(0,d.jsx)(t.code,{children:`style`}),` или в классе корня.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import {
  TourWidget,
  tourWidgetTokens,
} from '@daisforge/ui/components/TourWidget';

<TourWidget
  style={{
    [tourWidgetTokens.minWidth]: '0',
    [tourWidgetTokens.borderRadius]: '16px',
    [tourWidgetTokens.gradientFrameHeight]: '34%',
    [tourWidgetTokens.gradientFrameFade]: '56%',
  }}
/>;
`})}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`TourWidget`}),` не содержит positioner и не добавляет зависимость на `,(0,d.jsx)(t.code,{children:`floating-ui`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Компонент не хранит шаги и не переключает их сам, только отображает `,(0,d.jsx)(t.code,{children:`activeStepIndex`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`TourWidget.Bullet`}),` — это span-индикатор, а не интерактивная кнопка.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`TourWidget.Bullets`}),` — это div-viewport со сдвигающимся треком точек; при `,(0,d.jsx)(t.code,{children:`count > 7`}),` видны максимум семь буллетов.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-tourwidget-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};