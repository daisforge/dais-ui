import{j as t}from"./react-UEdzNlUe.js";import{e2 as o}from"./vendor-CZrWEE8O.js";import{M as i}from"./WithTooltip-KJL26V4Q-C1aG6Cgw.js";import{T as m}from"./TableContract.stories-Kuh_PyNW.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-BYa1eQWS.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./subRows.routes-yLroMzv5.js";import"./tableData-DKA5H0bF.js";import"./TableContract-C-RlKRnB.js";import"./ModalDFConfirmation-BbX-DUM_.js";import"./ModalDF-C_4BpWQt.js";import"./@salutejs/sdds-finai-Dacuv2JO.js";import"./@sddsjs/sdds_finai-CepF4cr1.js";import"./@salutejs/plasma-icons-6IHu7Q6a.js";import"./constants-HIhwMQet.js";import"./Container-B0v6G36R.js";import"./utils-3QWChMRE.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./Box-BoXglW4y.js";import"./Table-CYV8kAWC.js";import"./Switch-DwdlSVZv.js";import"./Collapse-BG7wtjwi.js";import"./react-data-grid-06a3LO_T.js";import"./TableTabs-DT2urjTB.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-BV6ufHO1.js";import"./sharedUiSearch-D_2mH4m0.js";import"./TextField-CWkckAX7.js";import"./sharedUtilsInputs-DeVwaUPF.js";import"./Typography-RYEsUaTh.js";import"./ListOfFilters-Vn958yV-.js";import"./FiltersActions-qHYLCuej.js";import"./IconButton-BHsr9_Lb.js";import"./Tooltip-BwYdRQ7n.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-gd-YJ9ET.js";import"./NumberFormat-ckeplbdI.js";import"./EmptyState-D_Ew9YUR.js";import"./unidentified@3x-B0PJlmJi.js";import"./MassActions-DBIRiT3L.js";import"./Autocomplete-Bt2SZVQA.js";import"./swr-DFnhrLMT.js";import"./Select-DzYH7CZ2.js";import"./ErrorPage-CrerwTrC.js";function n(e){const r={a:"a",code:"code",h1:"h1",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",...o(),...e.components};return t.jsxs(t.Fragment,{children:[t.jsx(i,{of:m,name:"Docs for frontend"}),`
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
