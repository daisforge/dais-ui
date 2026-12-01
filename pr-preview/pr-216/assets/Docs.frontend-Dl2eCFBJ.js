import{j as t}from"./react-UEdzNlUe.js";import{df as o}from"./vendor-yeW7oXin.js";import{M as i}from"./WithTooltip-KJL26V4Q-BN7ttQZd.js";import{T as m}from"./TableContract.stories-CJ6VcXgO.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-D4vVH3N7.js";import"./@tanstack/react-virtual-k7j9O0lm.js";import"./preload-helper-CVOa3qb-.js";import"./index-Cu4lwwaE.js";import"./index-6DL4hqtk.js";import"./subRows.routes-DNgay2vK.js";import"./tableData-DKA5H0bF.js";import"./TableContract-9foz4iXQ.js";import"./ModalDFConfirmation-GNEjMzUn.js";import"./ModalDF-CERiGPMc.js";import"./@salutejs/sdds-finai-DUy8IOES.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./@salutejs/plasma-icons-NKH8deR9.js";import"./constants-YnncqoDz.js";import"./Container-7YLjh6iN.js";import"./utils-IliT7xpE.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./Box-DwdMmXL-.js";import"./Table-B2dDLr3j.js";import"./Switch-BfLSPwFs.js";import"./Collapse-Dew92NnE.js";import"./react-data-grid-CXwckb3k.js";import"./TableTabs-DXMPM5v0.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-CITBN-NI.js";import"./sharedUiSearch-DUyAdj49.js";import"./TextField-BOaQ5ohb.js";import"./sharedUtilsInputs-rghe0Up6.js";import"./Typography-BHSeS4oq.js";import"./ListOfFilters-CzTP49l4.js";import"./FiltersActions-BgWiUhQf.js";import"./IconButton-DFBtAXFH.js";import"./Tooltip-kaJ8bg7k.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-Cp30oXDh.js";import"./NumberFormat-B5oHeQdp.js";import"./EmptyState-VaF_okIL.js";import"./unidentified@3x-DU6t-2hP.js";import"./MassActions-CszMdsyg.js";import"./Autocomplete-DqpiqKxr.js";import"./swr-DjLuUVvH.js";import"./Select-B_RtL_ad.js";import"./ErrorPage-BCtDpJQ2.js";function n(e){const r={a:"a",code:"code",h1:"h1",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",...o(),...e.components};return t.jsxs(t.Fragment,{children:[t.jsx(i,{of:m,name:"Docs for frontend"}),`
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
