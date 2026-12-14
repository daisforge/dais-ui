import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{_ as n,f as r,v as i}from"./blocks-DGhozW34.js";import{Tn as a,wn as o}from"./vendor-CG32sp_e.js";import{n as s,t as c}from"./StoriesUtils-ChMPtFfC.js";import{i as l,r as u}from"./TableCanvas-BHFXycF2.js";import{n as d,t as f}from"./CustomArgTypes-C34kQxSI.js";function p(e){let t={code:`code`,em:`em`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(r,{parameters:{layout:`centered`},title:`Локальные компоненты/TableCanvas`}),`
`,(0,h.jsx)(n,{children:`TableCanvas`}),`
`,(0,h.jsx)(t.h3,{id:`компонент-для-отрисовки-табличных-данных`,children:`Компонент для отрисовки табличных данных`}),`
`,(0,h.jsx)(t.p,{children:`Единый инструмент для отображения данных, имеющий набор фичей. Любой продукт сможет использовать таблицу для достижения своих целей.`}),`
`,(0,h.jsx)(t.hr,{}),`
`,(0,h.jsx)(t.h4,{id:`в-основе-html-canvas`,children:`В основе HTML-canvas`}),`
`,(0,h.jsxs)(t.p,{children:[`В основе `,(0,h.jsx)(t.code,{children:`TableCanvas`}),` используется html `,(0,h.jsx)(t.code,{children:`canvas`}),` для обеспечения плавной непрерывной отрисовки контента.
В связи с этим, необходимо учитывать особенности во время отрисовки canvas-ячеек. К canvas-ячейкам относятся ячейки шапки, основных данных, итоговых данных.`]}),`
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
`,(0,h.jsx)(f,{hideColumnDefault:!0,hideHeader:!0,boxShadowNone:!0,of:u}),`
`,(0,h.jsx)(`br`,{}),`
`,(0,h.jsx)(t.h4,{id:`tablepropstableconfig`,children:`TableProps.tableConfig`}),`
`,(0,h.jsx)(f,{hideColumnDefault:!0,hideHeader:!0,boxShadowNone:!0,of:s}),`
`,(0,h.jsx)(`br`,{}),`
`,(0,h.jsx)(t.h4,{id:`tablepropscolumnconfig`,children:`TableProps.columnConfig`}),`
`,(0,h.jsx)(f,{hideColumnDefault:!0,hideHeader:!0,boxShadowNone:!0,of:c}),`
`,(0,h.jsx)(t.h2,{id:`диагностика-иконок-ячеек`,children:`Диагностика иконок ячеек`}),`
`,(0,h.jsx)(t.p,{children:`Чтобы снять редкий дефект на холодном старте, задайте конфигурацию до первого рендера. Запись включается заново при каждой загрузке страницы. Когда дефект виден, оставьте страницу открытой и выгрузите текущую запись. Наводить мышь на иконку или щёлкать по ней не требуется.`}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-tsx`,children:`<TableCanvas
  rows={rows}
  columnConfig={columns}
  tableConfig={{ debug: { icons: true, label: 'statuses' } }}
/>
`})}),`
`,(0,h.jsx)(t.p,{children:`В консоли DevTools выберите экземпляр по подписи и идентификатору. Подпись задаёт приложение, идентификатор назначается при подключении. Если открытие DevTools обычно меняет размер таблицы, держите инструменты в отдельном окне до перезагрузок.`}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-js`,children:`const dbg = window.tableCanvasDebug;
dbg.list();
`})}),`
`,(0,h.jsx)(t.p,{children:`Подставьте идентификатор из списка. Одна команда остановит запись и скачает JSON. Чтобы скопировать тот же отчёт в буфер, используйте вторую команду в Chromium DevTools.`}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-js`,children:`dbg.download('table-1');
copy(await dbg.exportReady('table-1'));
`})}),`
`,(0,h.jsxs)(t.p,{children:[`Один JSON содержит версию формата, параметры масштаба, словарь источников SVG, копии RGBA и историю событий по таблице. Числа в полях `,(0,h.jsx)(t.code,{children:`first`}),`, `,(0,h.jsx)(t.code,{children:`lastRead`}),` и `,(0,h.jsx)(t.code,{children:`pixels`}),` ссылаются на элементы массива `,(0,h.jsx)(t.code,{children:`pixels`}),`. Каждый элемент хранит размеры и RGBA в base64 в порядке строк. Одинаковые пиксели хранятся один раз. Оригинальный SVG относится к вариантам, доступным обёртке. Для внешнего URL в отчёте будет пометка. В отчёт могут попасть SVG приложения и пиксели ячейки в прямоугольнике иконки.`]}),`
`,(0,h.jsxs)(t.p,{children:[`В отчёте формата 3 поле `,(0,h.jsx)(t.code,{children:`source`}),` содержит доступный SVG, переданный декодеру. `,(0,h.jsx)(t.code,{children:`first`}),` — первая выборка спрайта после его использования в ячейке. На первом рисовании диагностика записывает координаты и порядок команд. Чтение растров откладывается, чтобы таблица успела использовать спрайт в обычном кадре. Между созданием и первой выборкой изображение уже могло измениться.`]}),`
`,(0,h.jsxs)(t.p,{children:[`Сравните `,(0,h.jsx)(t.code,{children:`first`}),` с двумя контрольными растрами. Для `,(0,h.jsx)(t.code,{children:`controls.sameImage`}),` повторно рисуется тот же декодированный Image. Для `,(0,h.jsx)(t.code,{children:`controls.freshDecode`}),` создаётся новый Image из тех же байтов SVG. Если в маске прозрачности обнаружено заметное расхождение, диагностика сохраняет обе выборки в `,(0,h.jsx)(t.code,{children:`alphaMismatch`}),` и пишет предупреждение в консоль. Одинаковое повреждение в рабочем и контрольных растрах такое сравнение пропустит. Поэтому при видимом дефекте выгрузите отчёт, даже если предупреждения нет.`]}),`
`,(0,h.jsxs)(t.p,{children:[`Поля `,(0,h.jsx)(t.code,{children:`lastRead`}),` и `,(0,h.jsx)(t.code,{children:`firstChangedRead`}),` помогают проверить, изменился ли спрайт при последующем использовании. Для ячейки смотрите `,(0,h.jsx)(t.code,{children:`cell-draw`}),`, `,(0,h.jsx)(t.code,{children:`after-command`}),` и `,(0,h.jsx)(t.code,{children:`batch-end`}),` по адресу и кадру. Пиксели ячейки включают фон. При остановке сохраняются уже наблюдавшиеся данные. Выгрузка дожидается начатых контрольных декодирований. Для сравнения полезен второй отчёт с исправной иконкой при тех же теме, размере и DPR.`]}),`
`,(0,h.jsxs)(t.p,{children:[`На одну таблицу с активной диагностикой выделяется служебный canvas 128 × 128 вне DOM. Он переиспользуется для чтения копий и контрольных растров. Копирование тоже может повлиять на время кадра. Запись ограничена 2048 последними событиями, 256 ресурсами и бюджетом 4 МиБ для сохраняемых строк и растров. Первые события (`,(0,h.jsx)(t.code,{children:`milestones`}),`) сохраняются отдельно. Если диагностика подключилась после создания спрайта, `,(0,h.jsx)(t.code,{children:`first`}),` содержит `,(0,h.jsx)(t.code,{children:`creation-not-observed`}),`. Первую доступную выборку из прогретого кэша ищите в `,(0,h.jsx)(t.code,{children:`firstCacheSample`}),`. Экранные слои браузера и собственные иконки Glide находятся за пределами этой трассы.`]}),`
`,(0,h.jsx)(t.p,{children:`Чтобы проверить спрайты с оптимизацией чтения, выполните в консоли страницы`}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-js`,children:`localStorage.setItem('tableCanvas.iconRendering', 'sprite-cpu');
location.reload();
`})}),`
`,(0,h.jsxs)(t.p,{children:[`В режиме `,(0,h.jsx)(t.code,{children:`sprite-cpu`}),` таблица запрашивает `,(0,h.jsx)(t.code,{children:`willReadFrequently: true`}),` при создании спрайта. Браузер сам выбирает, использовать CPU или GPU. Для сравнения с прямой отрисовкой замените `,(0,h.jsx)(t.code,{children:`sprite-cpu`}),` на `,(0,h.jsx)(t.code,{children:`decoded-svg`}),` в команде выше и снова перезагрузите страницу. В этом режиме загрузчик Glide передаёт изображение в ячейку напрямую. Пока изображение загружается, таблица может показать доступный спрайт.`]}),`
`,(0,h.jsxs)(t.p,{children:[`Все таблицы используют один режим до перезагрузки страницы. Через `,(0,h.jsx)(t.code,{children:`localStorage.removeItem('tableCanvas.iconRendering')`}),` и перезагрузку можно вернуть штатный режим `,(0,h.jsx)(t.code,{children:`sprite`}),`. Если браузер ограничивает доступ к хранилищу, таблица также использует `,(0,h.jsx)(t.code,{children:`sprite`}),`. Запись отчёта включается отдельно через `,(0,h.jsx)(t.code,{children:`tableConfig.debug.icons`}),`.`]}),`
`,(0,h.jsxs)(t.p,{children:[`В JSON сравните запрошенный режим `,(0,h.jsx)(t.code,{children:`requestedIconRendering`}),` с `,(0,h.jsx)(t.code,{children:`iconRendering`}),`. Отчёт показывает `,(0,h.jsx)(t.code,{children:`sprite-cpu`}),`, только если браузер подтвердил `,(0,h.jsx)(t.code,{children:`willReadFrequently: true`}),` у всех наблюдавшихся спрайтов. Иначе при таком запросе в отчёте останется `,(0,h.jsx)(t.code,{children:`sprite`}),`. Для отдельной иконки проверьте `,(0,h.jsx)(t.code,{children:`resources[].willReadFrequently`}),` или событие `,(0,h.jsx)(t.code,{children:`sprite-drawn`}),`. Значение `,(0,h.jsx)(t.code,{children:`null`}),` означает, что браузер не сообщил атрибут.`]})]})}function m(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=t(),o(),i(),d(),l()})))()}g();export{m as default};