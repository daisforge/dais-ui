import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{_ as n,f as r,v as i}from"./blocks-N6TN7eO5.js";import{vi as a,yi as o}from"./vendor-BpXYzSAx.js";import{i as s,n as c,r as l,t as u}from"./storiesUtils.TableCanvas-C0hjx49Q.js";import{n as d,t as f}from"./CustomArgTypes-Z6HtLp0w.js";function p(e){let t={a:`a`,code:`code`,em:`em`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(r,{parameters:{layout:`centered`},title:`Organisms/TableCanvas`}),`
`,(0,h.jsx)(n,{children:`TableCanvas`}),`
`,(0,h.jsx)(t.h3,{id:`компонент-для-отрисовки-табличных-данных`,children:`Компонент для отрисовки табличных данных`}),`
`,(0,h.jsx)(t.p,{children:`Единый инструмент для отображения данных, имеющий набор фичей. Любой продукт сможет использовать таблицу для достижения своих целей.`}),`
`,(0,h.jsx)(t.hr,{}),`
`,(0,h.jsx)(t.h4,{id:`в-основе-html-canvas`,children:`В основе HTML-canvas`}),`
`,(0,h.jsxs)(t.p,{children:[`В основе `,(0,h.jsx)(t.code,{children:`TableCanvas`}),` используется html `,(0,h.jsx)(t.code,{children:`canvas`}),` для обеспечения плавной непрерывной отрисовки контента.
В связи с этим, необходимо учитывать особенности во время отрисовки canvas-ячеек. К canvas-ячейкам относятся ячейки шапки, основных данных, итоговых данных.`]}),`
`,(0,h.jsx)(t.hr,{}),`
`,(0,h.jsx)(t.h4,{id:`перенос-колонок-и-групп`,children:`Перенос колонок и групп`}),`
`,(0,h.jsxs)(t.p,{children:[`Передайте `,(0,h.jsx)(t.code,{children:`columnsControl: { enable: true, reorderingHeader: { enable: true } }`}),`, чтобы менять порядок колонок за ручку в шапке. Можно связать соседние колонки и задать свои места вставки.`]}),`
`,(0,h.jsxs)(t.p,{children:[(0,h.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-headerdrag--docs`,children:`Примеры переноса`}),` · `,(0,h.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-headerdrag-api--docs`,children:`API HeaderDrag`})]}),`
`,(0,h.jsx)(t.hr,{}),`
`,(0,h.jsx)(t.h4,{id:`миграция-с-table`,children:`Миграция с Table`}),`
`,(0,h.jsx)(t.p,{children:`Основа API TableCanvas унаследована от API Table для легкой миграции и переиспользования протестированных решений на основе Table.`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`TableProps`}),` и `,(0,h.jsx)(t.code,{children:`TableProps.tableConfig`}),` обратно совместимы на 95+% c API Table (на основе имеющихся в TableCanvas фичей)`]}),`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`TableProps.columnConfig`}),` - претерпел изменения в связи с особенностями рендера на `,(0,h.jsx)(t.code,{children:`canvas`}),`.`]}),`
`]}),`
`,(0,h.jsxs)(t.p,{children:[`В `,(0,h.jsx)(t.code,{children:`TableProps.columnConfig`}),` обновлены свойства `,(0,h.jsx)(t.code,{children:`renderHeaderCell, renderCell, renderSummaryCell`}),`, теперь:`]}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsx)(t.li,{children:`они должны быть функциями, которые возвращают Canvas-элементы (импортировать из директории TableCanvas. Примеры: Canvas.Button,Canvas.Badge и тд.).`}),`
`,(0,h.jsx)(t.li,{children:`в них нельзя использовать компоненты, только Canvas-элементы.`}),`
`,(0,h.jsx)(t.li,{children:`В них нельзя вызывать хуки, это функции рендера - не компоненты.`}),`
`,(0,h.jsxs)(t.li,{children:[`если нужны данные для ячеек, то передаем данные либо в `,(0,h.jsx)(t.code,{children:`headerContextValue`}),`, либо в `,(0,h.jsx)(t.code,{children:`rowContextValue`}),`. И получаем через `,(0,h.jsx)(t.code,{children:`args`}),` функции.`]}),`
`]}),`
`,(0,h.jsx)(t.hr,{}),`
`,(0,h.jsx)(t.p,{children:(0,h.jsx)(t.em,{children:`*С более подробной документацией по фичам можно ознакомиться точечно в разделе каждой фичи (в боковом меню)`})}),`
`,(0,h.jsx)(t.hr,{}),`
`,(0,h.jsx)(t.h4,{id:`импорт`,children:`Импорт`}),`
`,(0,h.jsxs)(t.p,{children:[`Типы, хуки и компоненты, связанные с `,(0,h.jsx)(t.code,{children:`TableCanvas`}),`, необходимо импортировать из папки компонента:`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-ts`,children:`import {
  ColumnConfig,
  TableCanvas,
  useHeaderContext,
  SIZES,
} from '@daisforge/ui/components/TableCanvas';
`})}),`
`,(0,h.jsxs)(t.p,{children:[`Остальные компоненты (`,(0,h.jsx)(t.code,{children:`Badge`}),`, `,(0,h.jsx)(t.code,{children:`Button`}),`, `,(0,h.jsx)(t.code,{children:`Switch`}),` и т.д.) импортируются как обычно — из корня пакета:`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-ts`,children:`import { Badge, Button, Switch } from '@daisforge/ui';
`})}),`
`,(0,h.jsxs)(t.p,{children:[`Иконки — из `,(0,h.jsx)(t.code,{children:`/icons`}),`:`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-ts`,children:`import { IconSber, IconPlus } from '@daisforge/ui/icons';
`})}),`
`,(0,h.jsx)(t.hr,{}),`
`,(0,h.jsx)(t.h3,{id:`api`,children:`API`}),`
`,(0,h.jsx)(t.h4,{id:`tableprops`,children:`TableProps`}),`
`,(0,h.jsx)(f,{hideColumnDefault:!0,hideHeader:!0,boxShadowNone:!0,of:c}),`
`,(0,h.jsx)(`br`,{}),`
`,(0,h.jsx)(t.h4,{id:`tablepropstableconfig`,children:`TableProps.tableConfig`}),`
`,(0,h.jsx)(f,{hideColumnDefault:!0,hideHeader:!0,boxShadowNone:!0,of:l}),`
`,(0,h.jsx)(`br`,{}),`
`,(0,h.jsx)(t.h4,{id:`tablepropscolumnconfig`,children:`TableProps.columnConfig`}),`
`,(0,h.jsx)(f,{hideColumnDefault:!0,hideHeader:!0,boxShadowNone:!0,of:u})]})}function m(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=t(),a(),i(),d(),s()})))()}g();export{m as default};