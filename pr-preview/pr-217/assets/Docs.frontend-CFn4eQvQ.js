import{j as t}from"./react-UEdzNlUe.js";import{df as o}from"./vendor-DBQTdBSO.js";import{M as i}from"./WithTooltip-KJL26V4Q-C5sYzWIX.js";import{T as m}from"./TableContract.stories-BR91mEqO.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-heZVaJrT.js";import"./@tanstack/react-virtual-zy3BDrqT.js";import"./preload-helper-DUkwVDNV.js";import"./index-Cu4lwwaE.js";import"./index-gkeHlKcH.js";import"./subRows.routes-BHQcUfKZ.js";import"./tableData-DKA5H0bF.js";import"./TableContract-C9QSZxM1.js";import"./ModalDFConfirmation-tnEH-7cV.js";import"./ModalDF-bDQX42C2.js";import"./@salutejs/sdds-finai-CvOd907Z.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./@salutejs/plasma-icons-C4dUV3zq.js";import"./constants-YnncqoDz.js";import"./Container-Stjx62-C.js";import"./utils-DROjJ96j.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./Box-yKO-emEq.js";import"./Table-B6e8UKSl.js";import"./Switch-D05dDasp.js";import"./Collapse-CXfEP7uf.js";import"./react-data-grid-G16pGRxz.js";import"./TableTabs-Bv5HZFyq.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-CcE3pqQe.js";import"./sharedUiSearch-Dor7m6nG.js";import"./TextField-BrFYVUL0.js";import"./sharedUtilsInputs-oAT4eNzA.js";import"./Typography-BFGkjbsY.js";import"./ListOfFilters-CKZafLiD.js";import"./FiltersActions-BK3QfGfI.js";import"./IconButton-CUFdsbxj.js";import"./Tooltip-B26MoNoU.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-CBRdE9gD.js";import"./NumberFormat--o2elbvh.js";import"./EmptyState-D6-HZS7k.js";import"./unidentified@3x-M304chOH.js";import"./MassActions-Do2fB2jn.js";import"./Autocomplete-CGOFlCTb.js";import"./swr-MKuXlEr_.js";import"./Select-BhDR8raz.js";import"./ErrorPage-DnQCW9ls.js";function n(e){const r={a:"a",code:"code",h1:"h1",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",...o(),...e.components};return t.jsxs(t.Fragment,{children:[t.jsx(i,{of:m,name:"Docs for frontend"}),`
`,t.jsx(r.h1,{id:"tablecontract",children:"TableContract"}),`
`,t.jsx(r.p,{children:`Стилизованный в рамках дизайн-системы компонент Table c возможностью конфигурации отображения полностью на бэкенд-е.
Имеет возможность гибко настраивать отображаемый вид.`}),`
`,t.jsx(r.h3,{id:"инструкция-по-использованию",children:"Инструкция по использованию:"}),`
`,t.jsxs(r.ol,{children:[`
`,t.jsxs(r.li,{children:["(Если еще не сделано) Установить в проект пакет библиотеки, тему глобально по (",t.jsx(r.a,{href:"http://df-storybook.sh5.dev-gen1-ds.dddddd.ru/?path=/docs/%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0-%D0%B8-%D0%B8%D1%81%D0%BF%D0%BE%D0%BB%D1%8C%D0%B7%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5--docs",rel:"nofollow",children:"инструкции"}),")."]}),`
`,t.jsx(r.li,{children:"Создать fetcher-функцию."}),`
`,t.jsx(r.li,{children:"Разместить компонент в нужной части страницы, передать fetcher-функцию."}),`
`]}),`
`,t.jsx(r.h3,{id:"пример-реализации",children:"Пример реализации:"}),`
`,t.jsx(r.pre,{children:t.jsx(r.code,{className:"language-tsx",children:`import { TableContract, type FetcherFunc } from '@daisforge/ui';

// 1) создать fetcher-функцию
const fetcher: FetcherFunc = async ({ params, ...rest }) =>
  fetch(\`\${STATIC_ENDPOINT}\${params ? \`?\${params}\` : ''}\`, rest).then((res) =>
    res.json(),
  );

function Page() {
  return (
    <div className="page-layout">
      <h2 className="page-title">Заголовок страницы</h2>
      {/* 2) Разместить компонент в нужной части страницы, передать
      fetcher-функцию */}
      <TableContract fetcher={fetcher} />
    </div>
  );
}
`})}),`
`,t.jsx(r.h3,{id:"описание-типа-fetcherfunc",children:"Описание типа FetcherFunc:"}),`
`,t.jsx(r.pre,{children:t.jsx(r.code,{className:"language-typescript",children:`export type FetcherFunc = (p: {
  /**
   * params - query параметры запроса, которые будут изменяться самой таблицей
   * в зависимости от того, какие фичи активированы.
   */
  params?: string;
  /**
   * method - метод запроса. Его тип основан на типе HTTP fetch.method.
   * Будет использоваться преимущественно GET.
   * @example GET | POST | PUT | PATCH | DELETE
   */
  method?: RequestInit['method'];
  /**
   * body - передаваемая полезная информация. Его тип основан на типе HTTP fetch.body.
   */
  body?: RequestInit['body'];
}) => ContractResponse | Promise<ContractResponse>;
`})})]})}function it(e={}){const{wrapper:r}={...o(),...e.components};return r?t.jsx(r,{...e,children:t.jsx(n,{...e})}):n(e)}export{it as default};
