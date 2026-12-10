import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,p as r,v as i}from"./blocks-B-Q7Ffnm.js";import{Tn as a,wn as o}from"./vendor-D1oX4N9v.js";function s(e){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(n,{title:`Как работать с MCP`}),`
`,(0,l.jsx)(`div`,{className:`sb-container`,children:(0,l.jsxs)(`div`,{className:`sb-section-title`,children:[(0,l.jsx)(t.h1,{id:`как-работать-с-mcp`,children:`Как работать с MCP`}),(0,l.jsxs)(t.p,{children:[(0,l.jsx)(t.code,{children:`@daisforge/ui-mcp`}),` — MCP-сервер для `,(0,l.jsx)(t.code,{children:`@daisforge/ui`}),`. Работает по stdio и даёт кодовому агенту точные пропсы, типы, категории (wrapper/composition/standalone/form), примеры кода и фичи по всем компонентам библиотеки — а не только по тем, что описаны в этом Storybook. Для графиков есть отдельное руководство: агент по данным выбирает готовую карточку и её место в сетке дашборда.`]}),(0,l.jsx)(t.p,{children:`Данные лежат в самом пакете, поэтому сеть в рантайме не нужна. Требуется Node.js 20 или новее.`})]})}),`
`,(0,l.jsx)(`div`,{className:`sb-container`,children:(0,l.jsxs)(`div`,{className:`sb-section-title`,children:[(0,l.jsx)(t.h1,{id:`быстрый-старт`,children:`Быстрый старт`}),(0,l.jsx)(t.p,{children:`Если агент умеет запускать MCP-серверы по stdio одной командой, достаточно указать:`}),(0,l.jsx)(r,{language:`bash`,dark:!0,format:!1,code:`npx -y @daisforge/ui-mcp`}),(0,l.jsxs)(t.p,{children:[`Если агент просит `,(0,l.jsx)(t.code,{children:`command`}),` и `,(0,l.jsx)(t.code,{children:`args`}),` отдельно — такой конфиг (обычно `,(0,l.jsx)(t.code,{children:`.mcp.json`}),` в корне проекта):`]}),(0,l.jsx)(r,{language:`json`,dark:!0,format:`dedent`,code:`
      {
        "mcpServers": {
          "daisforge-ui": {
            "command": "npx",
            "args": ["-y", "@daisforge/ui-mcp"]
          }
        }
      }
    `}),(0,l.jsxs)(t.p,{children:[`Надёжнее — поставить сервер в проект рядом с библиотекой и запускать по локальному пути. Так он не зависит от того, с каким рабочим каталогом клиент его стартует, и всегда видит вашу версию `,(0,l.jsx)(t.code,{children:`@daisforge/ui`}),`:`]}),(0,l.jsx)(r,{language:`bash`,dark:!0,format:!1,code:`npm install -D @daisforge/ui-mcp`}),(0,l.jsx)(r,{language:`json`,dark:!0,format:`dedent`,code:`
      {
        "mcpServers": {
          "daisforge-ui": {
            "command": "node",
            "args": ["node_modules/@daisforge/ui-mcp/dist/server.js"]
          }
        }
      }
    `}),(0,l.jsx)(t.p,{children:`Никаких флагов и параметров у сервера нет: версия библиотеки определяется автоматически — см. «Откуда берутся данные».`})]})}),`
`,(0,l.jsx)(`div`,{className:`sb-container`,children:(0,l.jsxs)(`div`,{className:`sb-section-title`,children:[(0,l.jsx)(t.h1,{id:`какие-инструменты-доступны-агенту`,children:`Какие инструменты доступны агенту`}),(0,l.jsxs)(t.p,{children:[`При подключении сервер сам подсказывает агенту, с чего начать: графики и дашборды — `,(0,l.jsx)(t.code,{children:`get_chart_guide`}),`, остальной интерфейс — `,(0,l.jsx)(t.code,{children:`search_components`}),`, установка — `,(0,l.jsx)(t.code,{children:`get_installation_guide`}),`. Вызывать для этого ничего не нужно.`]}),(0,l.jsx)(t.p,{children:`MCP-сервер отдаёт агенту двенадцать инструментов:`}),(0,l.jsxs)(t.ul,{children:[`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`get_chart_guide`}),` — руководство по графикам: какую карточку взять под вопрос и форму данных (`,(0,l.jsx)(t.code,{children:`TrendCard`}),`, `,(0,l.jsx)(t.code,{children:`PeriodPlanCard`}),`, `,(0,l.jsx)(t.code,{children:`AreaPlanCard`}),`, `,(0,l.jsx)(t.code,{children:`DonutCard`}),`, `,(0,l.jsx)(t.code,{children:`ShareBarsCard`}),`, `,(0,l.jsx)(t.code,{children:`TreemapCard`}),`, `,(0,l.jsx)(t.code,{children:`KpiCard`}),`), её режимы, пропсы, типы данных, пример и слот в сетке `,(0,l.jsx)(t.code,{children:`GridDND`}),`. Аргумент `,(0,l.jsx)(t.code,{children:`section: "common"`}),` отдаёт общие пропсы карточек и правила текста.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`list_components`}),` — список компонентов с фильтрами по типу (wrapper/composition/standalone/form), категории и scope. По умолчанию показывает только самостоятельные компоненты: слоты вроде `,(0,l.jsx)(t.code,{children:`DrawerDFHeader`}),` и служебные примитивы скрыты, `,(0,l.jsx)(t.code,{children:`role: "all"`}),` снимает фильтр. Если всё не поместилось в ответ, агент дозапрашивает остаток через `,(0,l.jsx)(t.code,{children:`limit`}),`/`,(0,l.jsx)(t.code,{children:`offset`}),`.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`search_components`}),` — поиск по свободному запросу на русском или английском сразу по трём сущностям: компоненты, их фичи и типы. Ищет и по тексту определения типа, поэтому находит нужное имя, когда оно заранее неизвестно («отрисовать свою ячейку» → `,(0,l.jsx)(t.code,{children:`CellContent`}),`/`,(0,l.jsx)(t.code,{children:`ColumnConfig`}),`).`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`get_component`}),` — компактная карточка: тип, категория, подсказка, готовый `,(0,l.jsx)(t.code,{children:`importStatement`}),`, имена пропсов, compound-части, список фичей.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`get_component_props`}),` — полные пропсы: собственные плюс унаследованные от атомарного компонента `,(0,l.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`. Аргумент `,(0,l.jsx)(t.code,{children:`part`}),` — для compound-частей, например `,(0,l.jsx)(t.code,{children:`Header`}),` у `,(0,l.jsx)(t.code,{children:`DrawerDF`}),`.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`get_component_examples`}),` — примеры кода компонента. Без `,(0,l.jsx)(t.code,{children:`title`}),` отдаёт список заголовков и первый пример, с `,(0,l.jsx)(t.code,{children:`title`}),` — конкретный.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`get_type`}),` — разворачивает именованный тип из текста пропса. `,(0,l.jsx)(t.code,{children:`get_component_props`}),` покажет только имя (`,(0,l.jsx)(t.code,{children:`columnConfig: readonly ColumnConfig<Row>[]`}),`), а этот инструмент отдаёт само определение и готовый импорт.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`list_features`}),` — список фичей компонента. Особенно актуально для `,(0,l.jsx)(t.code,{children:`TableCanvas`}),` и `,(0,l.jsx)(t.code,{children:`Table`}),`: у них десятки фичей вроде `,(0,l.jsx)(t.code,{children:`Filtering`}),`, `,(0,l.jsx)(t.code,{children:`Sorting`}),`, `,(0,l.jsx)(t.code,{children:`CopyPasteFill`}),`, до которых иначе не добраться.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`get_feature`}),` — документация и API конкретной фичи.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`get_feature_examples`}),` — примеры кода конкретной фичи.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`list_categories`}),` — категории каталога с количеством компонентов по типам. Аргументов не принимает.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:`get_installation_guide`}),` — установка пакета, подключение стилей и токенов, использование компонентов и иконок. Аргументов не принимает.`]}),`
`]})]})}),`
`,(0,l.jsx)(`div`,{className:`sb-container`,children:(0,l.jsxs)(`div`,{className:`sb-section-title`,children:[(0,l.jsx)(t.h1,{id:`откуда-берутся-данные`,children:`Откуда берутся данные`}),(0,l.jsxs)(t.p,{children:[`Каталог компонентов собирается из исходников `,(0,l.jsx)(t.code,{children:`@daisforge/ui`}),` на релизе и попадает сразу в два места, поэтому сервер ищет его по трём уровням, в таком порядке:`]}),(0,l.jsxs)(t.ul,{children:[`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.strong,{children:`workspace`}),` — каталог из монорепозитория, если сервер запущен внутри него. У потребителей библиотеки не встречается.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.strong,{children:`installed`}),` — данные из установленной у вас версии `,(0,l.jsx)(t.code,{children:`@daisforge/ui`}),`. Основной случай: пропсы гарантированно соответствуют именно вашей версии.`]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.strong,{children:`bundled`}),` — запасной каталог, вшитый в сам `,(0,l.jsx)(t.code,{children:`@daisforge/ui-mcp`}),`. Включается, если библиотека не установлена, её версия вышла до появления встроенных данных или каталог в ней неполный (так было в 1.14.0).`]}),`
`]}),(0,l.jsxs)(t.p,{children:[`Когда сервер отвечает не из установленной библиотеки, он честно добавляет к ответу поле `,(0,l.jsx)(t.code,{children:`dataVersionNotice`}),` — например, что данные соответствуют одной версии `,(0,l.jsx)(t.code,{children:`@daisforge/ui`}),`, а у вас установлена другая, и в пропсах возможны расхождения. Если агент это упомянул — обновите `,(0,l.jsx)(t.code,{children:`@daisforge/ui`}),`.`]})]})}),`
`,(0,l.jsx)(`div`,{className:`sb-container`,children:(0,l.jsxs)(`div`,{className:`sb-section-title`,children:[(0,l.jsx)(t.h1,{id:`что-можно-спрашивать-у-агента`,children:`Что можно спрашивать у агента`}),(0,l.jsx)(t.p,{children:`Формулировать можно свободно, называть инструменты не нужно — агент выберет их сам:`}),(0,l.jsxs)(t.ul,{children:[`
`,(0,l.jsxs)(t.li,{children:[`Какие пропсы есть у `,(0,l.jsx)(t.code,{children:`DrawerDF`}),` и как собрать его из compound-частей?`]}),`
`,(0,l.jsxs)(t.li,{children:[`Покажи примеры использования `,(0,l.jsx)(t.code,{children:`TableCanvas`})]}),`
`,(0,l.jsxs)(t.li,{children:[`Какие фичи поддерживает `,(0,l.jsx)(t.code,{children:`TableCanvas`}),` и как включить фильтрацию?`]}),`
`,(0,l.jsx)(t.li,{children:`Нужна таблица с редактированием ячеек и копипастом как в Excel — что взять?`}),`
`,(0,l.jsxs)(t.li,{children:[`Что такое `,(0,l.jsx)(t.code,{children:`ColumnConfig`}),` и откуда его импортировать?`]}),`
`,(0,l.jsx)(t.li,{children:`Сделай дашборд продаж: выручка по месяцам с планом, доля каналов и средний чек`}),`
`,(0,l.jsx)(t.li,{children:`Какие компоненты есть в категории «Формы»?`}),`
`,(0,l.jsxs)(t.li,{children:[`Как подключить `,(0,l.jsx)(t.code,{children:`@daisforge/ui`}),` и глобальные стили в новый проект?`]}),`
`]}),(0,l.jsx)(t.p,{children:`Последний вопрос особенно полезен в начале работы: агент прочитает гайд по установке и сразу расставит импорты правильно.`})]})}),`
`,(0,l.jsx)(`style`,{children:`
.sb-container {
  margin-bottom: 48px;
}

.sb-section-title {
  margin-bottom: 32px;
}
`})]})}function c(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,l.jsx)(t,{...e,children:(0,l.jsx)(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=t(),o(),i()})))()}u();export{c as default};