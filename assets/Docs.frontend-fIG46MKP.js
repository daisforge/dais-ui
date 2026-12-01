import{j as t}from"./react-DYHuXpTF.js";import{df as o}from"./vendor-CmnhtPHc.js";import{M as i}from"./WithTooltip-KJL26V4Q-D7BaHUXL.js";import{T as m}from"./TableContract.stories-hEa_TYhS.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CT-rZfBU.js";import"./styled-components-C4DFK53o.js";import"./@tanstack/react-virtual-CC0PM0aV.js";import"./preload-helper-DeA7wft2.js";import"./index-Cu4lwwaE.js";import"./index-BxzKS4Qb.js";import"./subRows.routes-BnFGKwnL.js";import"./tableData-DKA5H0bF.js";import"./TableContract-DmmB9hlt.js";import"./ModalDFConfirmation-B8UkYAFw.js";import"./ModalDF-AteVOiUY.js";import"./@salutejs/sdds-finai-BotaqEiZ.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./@salutejs/plasma-icons-Dp9xm7-8.js";import"./constants-YnncqoDz.js";import"./Container-CVAeiJO2.js";import"./utils-BFCYhYJk.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./Box-Dyn8hCEr.js";import"./Table-CF_Xgaba.js";import"./Switch-wUHnYpI1.js";import"./Collapse-B79YvYBo.js";import"./react-data-grid-D9Z46EKS.js";import"./TableTabs-Dc0pexMw.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-Dr4M5kRK.js";import"./sharedUiSearch-DRQ_ZfOs.js";import"./TextField-Ce_EyXXK.js";import"./sharedUtilsInputs-CEa5iGLJ.js";import"./Typography-DCCfD2Wr.js";import"./ListOfFilters-stZ8CIbQ.js";import"./FiltersActions-BAHtQVQl.js";import"./IconButton-DsujYJ0n.js";import"./Tooltip-DRBuHtF4.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-BCwlJP84.js";import"./NumberFormat-BmvnrXV9.js";import"./EmptyState-p_ZoPzqK.js";import"./unidentified@3x-iHLYaSSf.js";import"./MassActions-CsU7qrrw.js";import"./Autocomplete-DRdXVaow.js";import"./swr-BzR98h7s.js";import"./Select-BGy4m2CH.js";import"./ErrorPage-Di9XHT69.js";function n(e){const r={a:"a",code:"code",h1:"h1",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",...o(),...e.components};return t.jsxs(t.Fragment,{children:[t.jsx(i,{of:m,name:"Docs for frontend"}),`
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
