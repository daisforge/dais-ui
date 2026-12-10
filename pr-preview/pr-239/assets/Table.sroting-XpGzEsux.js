import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-D6YT14Rt.js";import{Tn as a,wn as o}from"./vendor-CjiLN_Yx.js";import{n as s,t as c}from"./Table.sorting.stories-iOTZUaIL.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`sorting`,children:`Sorting`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Сортировка по колонкам`}),`
`,(0,d.jsx)(t.li,{children:`Строковый, числовой и кастомный компаратор`}),`
`,(0,d.jsx)(t.li,{children:`Ручная сортировка для серверных сценариев`}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Компонент `,(0,d.jsx)(t.code,{children:`Table`}),` поддерживает сортировку данных по колонкам.`]}),`
`,(0,d.jsx)(t.h2,{id:`быстрый-старт`,children:`Быстрый старт`}),`
`,(0,d.jsx)(t.p,{children:`Для включения сортировки необходимо:`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Передать `,(0,d.jsx)(t.code,{children:`sorting`}),` в `,(0,d.jsx)(t.code,{children:`tableConfig`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Указать `,(0,d.jsx)(t.code,{children:`sortingType`}),` в конфигурации колонок`]}),`
`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const sortingState = useState<readonly SortColumn[]>([]);

<Table
  tableConfig={{
    sorting: {
      state: sortingState,
    },
  }}
  columnConfig={[
    { key: 'name', name: 'Название', sortingType: 'stringSort' },
    { key: 'amount', name: 'Сумма', sortingType: 'numberSort' },
  ]}
  rows={rows}
/>;
`})}),`
`,(0,d.jsx)(t.h2,{id:`стратегии-сортировки`,children:`Стратегии сортировки`}),`
`,(0,d.jsxs)(`table`,{children:[(0,d.jsx)(`thead`,{children:(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`th`,{children:`sortingType`}),(0,d.jsx)(`th`,{children:`Когда использовать`}),(0,d.jsx)(`th`,{children:`Пример данных`})]})}),(0,d.jsxs)(`tbody`,{children:[(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:(0,d.jsx)(`code`,{children:`stringSort`})}),(0,d.jsx)(`td`,{children:`Текстовые поля, названия, описания`}),(0,d.jsx)(`td`,{children:(0,d.jsxs)(t.p,{children:[(0,d.jsx)(`code`,{children:`"Яблоко"`}),`, `,(0,d.jsx)(`code`,{children:`"Apple"`}),`, `,(0,d.jsx)(`code`,{children:`"100 дней"`})]})})]}),(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:(0,d.jsx)(`code`,{children:`numberSort`})}),(0,d.jsx)(`td`,{children:`Числа, ID, коды (даже строковые)`}),(0,d.jsx)(`td`,{children:(0,d.jsxs)(t.p,{children:[(0,d.jsx)(`code`,{children:`"42"`}),`, `,(0,d.jsx)(`code`,{children:`"1 000"`}),`, `,(0,d.jsx)(`code`,{children:`"3,14"`})]})})]}),(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:(0,d.jsx)(`code`,{children:`Comparator<Row>`})}),(0,d.jsx)(`td`,{children:`Кастомная логика (enum-приоритеты, даты, и т.д.)`}),(0,d.jsx)(`td`,{children:(0,d.jsx)(`code`,{children:`Critical → High → Medium → Low`})})]})]})]}),`
`,(0,d.jsx)(t.h3,{id:`stringsort`,children:`stringSort`}),`
`,(0,d.jsx)(t.p,{children:`Строковое сравнение с учётом русской локали.`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Строковые числа сортируются как числа: `,(0,d.jsx)(t.code,{children:`"2" < "10"`}),` (не посимвольно)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Регистр не влияет: `,(0,d.jsx)(t.code,{children:`"яблоко"`}),` = `,(0,d.jsx)(t.code,{children:`"Яблоко"`})]}),`
`,(0,d.jsx)(t.li,{children:`Пустые значения всегда внизу`}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Порядок символов при ASC (локаль `,(0,d.jsx)(t.code,{children:`'ru'`}),`):`]}),`
`,(0,d.jsxs)(`table`,{children:[(0,d.jsx)(`thead`,{children:(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`th`,{children:`Порядок`}),(0,d.jsx)(`th`,{children:`Категория`}),(0,d.jsx)(`th`,{children:`Пример`})]})}),(0,d.jsxs)(`tbody`,{children:[(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:`1`}),(0,d.jsx)(`td`,{children:`Спецсимволы`}),(0,d.jsx)(`td`,{children:(0,d.jsxs)(t.p,{children:[(0,d.jsx)(`code`,{children:`"#tag"`}),`, `,(0,d.jsx)(`code`,{children:`"@user"`}),`, `,(0,d.jsx)(`code`,{children:`"-"`})]})})]}),(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:`2`}),(0,d.jsx)(`td`,{children:`Цифры`}),(0,d.jsx)(`td`,{children:(0,d.jsxs)(t.p,{children:[(0,d.jsx)(`code`,{children:`"31.10"`}),`, `,(0,d.jsx)(`code`,{children:`"100"`})]})})]}),(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:`3`}),(0,d.jsx)(`td`,{children:`Кириллица`}),(0,d.jsx)(`td`,{children:(0,d.jsxs)(t.p,{children:[(0,d.jsx)(`code`,{children:`"Авто"`}),`, `,(0,d.jsx)(`code`,{children:`"Яблоко"`})]})})]}),(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:`4`}),(0,d.jsx)(`td`,{children:`Латиница`}),(0,d.jsx)(`td`,{children:(0,d.jsxs)(t.p,{children:[(0,d.jsx)(`code`,{children:`"Apple"`}),`, `,(0,d.jsx)(`code`,{children:`"MYCHANGE"`})]})})]}),(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:`—`}),(0,d.jsx)(`td`,{children:`Пустые`}),(0,d.jsx)(`td`,{children:`Всегда внизу`})]})]})]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsx)(t.p,{children:`Порядок между кириллицей и латиницей определяется русской локалью браузера — кириллица
идёт первой.`}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`numbersort`,children:`numberSort`}),`
`,(0,d.jsx)(t.p,{children:`Числовое сравнение с поддержкой локальных форматов.`}),`
`,(0,d.jsxs)(`table`,{children:[(0,d.jsx)(`thead`,{children:(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`th`,{children:`Входное значение`}),(0,d.jsx)(`th`,{children:`Результат`})]})}),(0,d.jsxs)(`tbody`,{children:[(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:(0,d.jsx)(`code`,{children:`"42"`})}),(0,d.jsx)(`td`,{children:(0,d.jsx)(`code`,{children:`42`})})]}),(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:(0,d.jsx)(`code`,{children:`"1 000"`})}),(0,d.jsx)(`td`,{children:(0,d.jsxs)(t.p,{children:[(0,d.jsx)(`code`,{children:`1000`}),` (пробелы-разделители)`]})})]}),(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:(0,d.jsx)(`code`,{children:`"3,14"`})}),(0,d.jsx)(`td`,{children:(0,d.jsxs)(t.p,{children:[(0,d.jsx)(`code`,{children:`3.14`}),` (запятая как десятичный)`]})})]}),(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:(0,d.jsxs)(t.p,{children:[(0,d.jsx)(`code`,{children:`"abc"`}),`, `,(0,d.jsx)(`code`,{children:`""`})]})}),(0,d.jsx)(`td`,{children:`Уходят вниз`})]})]})]}),`
`,(0,d.jsx)(t.h3,{id:`кастомный-компаратор`,children:`Кастомный компаратор`}),`
`,(0,d.jsxs)(t.p,{children:[`Функция `,(0,d.jsx)(t.code,{children:`(a: Row, b: Row) => number`}),`. Направление (ASC/DESC) применяется автоматически.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`{
  key: 'priority',
  name: 'Приоритет',
  sortingType: (a, b) => {
    const order = { Critical: 0, High: 1, Medium: 2, Low: 3 };
    return (order[a.priority] ?? 99) - (order[b.priority] ?? 99);
  },
}
`})}),`
`,(0,d.jsx)(t.h2,{id:`направление-сортировки`,children:`Направление сортировки`}),`
`,(0,d.jsx)(t.p,{children:`Клик по заголовку переключает направление циклически:`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`нет сортировки → ASC (↓) → DESC (↑) → нет сортировки`})}),`
`,(0,d.jsxs)(`table`,{children:[(0,d.jsx)(`thead`,{children:(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`th`,{children:`Иконка`}),(0,d.jsx)(`th`,{children:`Направление`}),(0,d.jsx)(`th`,{children:`Описание`})]})}),(0,d.jsxs)(`tbody`,{children:[(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:`↓`}),(0,d.jsx)(`td`,{children:`ASC`}),(0,d.jsx)(`td`,{children:`По возрастанию (от меньшего к большему)`})]}),(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:`↑`}),(0,d.jsx)(`td`,{children:`DESC`}),(0,d.jsx)(`td`,{children:`По убыванию (от большего к меньшему)`})]}),(0,d.jsxs)(`tr`,{children:[(0,d.jsx)(`td`,{children:`↕`}),(0,d.jsx)(`td`,{children:`—`}),(0,d.jsx)(`td`,{children:`Сортировка не активна`})]})]})]}),`
`,(0,d.jsxs)(t.p,{children:[`Пустые значения (`,(0,d.jsx)(t.code,{children:`null`}),`, `,(0,d.jsx)(t.code,{children:`undefined`}),`, `,(0,d.jsx)(t.code,{children:`""`}),`, строка из пробелов) всегда остаются внизу, независимо от направления.`]}),`
`,(0,d.jsx)(t.h2,{id:`серверная-сортировка`,children:`Серверная сортировка`}),`
`,(0,d.jsxs)(t.p,{children:[`Если сортировка выполняется на бэкенде, включите `,(0,d.jsx)(t.code,{children:`manualSorting`}),`. Таблица не будет сортировать данные сама, но будет обновлять `,(0,d.jsx)(t.code,{children:`state`}),` при кликах по заголовкам.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const [sortColumns, setSortColumns] = useState<readonly SortColumn[]>([]);

// Реагируем на изменение sortColumns и делаем запрос на сервер
useEffect(() => {
  fetchData({ sort: sortColumns });
}, [sortColumns]);

<Table
  tableConfig={{
    sorting: {
      state: [sortColumns, setSortColumns],
      manualSorting: true,
    },
  }}
  ...
/>
`})}),`
`,(0,d.jsx)(t.h2,{id:`api`,children:`API`}),`
`,(0,d.jsxs)(t.p,{children:[`Подробное описание типов доступно в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-table-sorting-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};