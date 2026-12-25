import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{n as a,t as o}from"./storySourceDoc-CZAtbknf.js";import{i as s,r as c}from"./TableCanvas-ovQ0UaOj.js";import{i as l,n as u,t as d}from"./visual-helpers-BeT2xRWH.js";var f=n({CustomEmptyState:()=>A,DefaultEmptyState:()=>O,EmptyStateWithControlBlockAndPagination:()=>N,FullContentEmptyStateWithoutHeaders:()=>M,GroupedColumnsEmptyState:()=>j,HorizontalScrollEmptyState:()=>k,__namedExportsOrder:()=>P,default:()=>E});function p(e,t){let[n,r]=(0,m.useState)(!0),[i,a]=(0,m.useState)(e);return(0,m.useEffect)(()=>{r(!0),a(e);let n=setTimeout(()=>{a(t),r(!1)},x);return()=>{clearTimeout(n)}},[t,e]),{columnConfig:i,isLoading:n}}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{o(),s(),m=t(r(),1),u(),h=i(),{expect:g,fireEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b=700,x=1200,S=[],C=[{key:`id`,name:`ID`},{key:`name`,name:`Сотрудник`},{key:`status`,name:`Статус`},{key:`team`,name:`Команда`}],w=[{key:`employee-group`,name:`Сотрудник`,children:[{key:`id`,name:`ID`},{key:`name`,name:`ФИО`}]},{key:`meta-group`,name:`Статус и команда`,children:[{key:`status`,name:`Статус`},{key:`team`,name:`Команда`}]}],T=[],E={title:`Organisms/TableCanvas/EmptyState`,tags:[`!autodocs`],parameters:{docs:{description:{component:`Все demo-сценарии специально проходят через loading, чтобы в Storybook не было промежуточного broken-image кадра у EmptyState.`}}}},D=`
import type { EmptyStateProps } from '@daisforge/ui';
import {
  ColumnOrColumnGroupConfig,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';
import React, { ReactNode, useEffect, useState } from 'react';

type Row = {
  id: string;
  name: string;
  status: string;
  team: string;
};

type EmptyStateStoryConfig =
  {
    enabled: boolean;
    custom?: ReactNode;
  } & Partial<EmptyStateProps>;

const TABLE_HEIGHT = 480;
const LOADING_DELAY_MS = 1200;
const EMPTY_ROWS: Row[] = [];

const flatColumnConfig: readonly ColumnOrColumnGroupConfig<Row>[] = [
  { key: 'id', name: 'ID' },
  { key: 'name', name: 'Сотрудник' },
  { key: 'status', name: 'Статус' },
  { key: 'team', name: 'Команда' },
];

const groupedColumnConfig: readonly ColumnOrColumnGroupConfig<Row>[] = [
  {
    key: 'employee-group',
    name: 'Сотрудник',
    children: [
      { key: 'id', name: 'ID' },
      { key: 'name', name: 'ФИО' },
    ],
  },
  {
    key: 'meta-group',
    name: 'Статус и команда',
    children: [
      { key: 'status', name: 'Статус' },
      { key: 'team', name: 'Команда' },
    ],
  },
];

const emptyColumns: readonly ColumnOrColumnGroupConfig<Row>[] = [];

function useLoadingColumns(
  initialColumns: readonly ColumnOrColumnGroupConfig<Row>[],
  finalColumns: readonly ColumnOrColumnGroupConfig<Row>[]
) {
  const [isLoading, setIsLoading] = useState(true);
  const [columnConfig, setColumnConfig] = useState(initialColumns);

  useEffect(() => {
    setIsLoading(true);
    setColumnConfig(initialColumns);

    const timeoutId = setTimeout(() => {
      setColumnConfig(finalColumns);
      setIsLoading(false);
    }, LOADING_DELAY_MS);

    return () => clearTimeout(timeoutId);
  }, [finalColumns, initialColumns]);

  return { columnConfig, isLoading };
}
`,O={play:l(`Нет данных по заданным параметрам`),name:`Default Empty State`,...a({preCode:D,previewSource:`shown`}),render:()=>{let{columnConfig:e,isLoading:t}=p(C,C);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:b},isLoading:{boolean:t,skeletonRowsCount:5},loadingOverlay:{active:t,subtitle:`Имитируем загрузку перед переходом к emptyState.`},emptyState:t?void 0:{enabled:!0}},columnConfig:e,rows:S})}},k={name:`Горизонтальная прокрутка без строк`,...a({preCode:D,previewSource:`shown`}),render:()=>{let{columnConfig:e,isLoading:t}=p(C,C);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:460,maxWidth:680},rowHeight:`auto`,loadingOverlay:{active:t},emptyState:{enabled:!0}},columnConfig:e.map(e=>({...e,width:260})),rows:S})},play:async({canvasElement:e})=>{let t=`Нет данных по заданным параметрам`;await l(t)({canvasElement:e});let n=await d(e);await v(()=>{if(g(n.scrollWidth).toBeGreaterThan(n.clientWidth),n.offsetHeight>n.clientHeight){let{left:t,top:r}=n.getBoundingClientRect(),i=e.ownerDocument.elementFromPoint(t+n.clientWidth/2,r+(n.offsetHeight+n.clientHeight)/2);g(i).toBe(n)}}),_.wheel(y(e).getByText(t),{deltaX:n.scrollWidth}),await v(()=>g(n.scrollLeft).toBe(n.scrollWidth-n.clientWidth))}},A={play:l(`Нет заявок для выбранного периода`),name:`Custom Empty State`,...a({preCode:D,previewSource:`shown`}),render:()=>{let{columnConfig:e,isLoading:t}=p(C,C);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:b},isLoading:{boolean:t,skeletonRowsCount:5},loadingOverlay:{active:t,subtitle:`Сначала показываем loading, затем кастомный emptyState.`},emptyState:t?void 0:{enabled:!0,title:`Нет заявок для выбранного периода`,subtitle:`Измените фильтры или создайте новую заявку.`,variant:`no-content`,buttons:[{type:`button`,props:{children:`Создать заявку`,view:`accent`,onClick:()=>void 0}}]}},columnConfig:e,rows:S})}},j={play:l(`Нет результатов по выбранным фильтрам`),name:`Grouped Columns Empty State`,...a({preCode:D,previewSource:`shown`}),render:()=>{let{columnConfig:e,isLoading:t}=p(w,w);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:b},isLoading:{boolean:t,skeletonRowsCount:5},loadingOverlay:{active:t,subtitle:`Проверяем переход loading -> emptyState при группировке колонок.`},emptyState:t?void 0:{enabled:!0,title:`Нет результатов по выбранным фильтрам`,subtitle:`Grouped headers остаются видимыми, а empty state отображается ниже шапки таблицы.`,variant:`not-result`}},columnConfig:e,rows:S})}},M={play:l(`Не удалось получить схему таблицы`),name:`Full Content Empty State Without Headers`,...a({preCode:D,previewSource:`shown`}),render:()=>{let{columnConfig:e,isLoading:t}=p(T,T);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:b},isLoading:{boolean:t,skeletonRowsCount:5},loadingOverlay:{active:t,subtitle:`Сначала ждём схему колонок с бэкенда, затем показываем full-content emptyState.`},emptyState:t?void 0:{enabled:!0,title:`Не удалось получить схему таблицы`,subtitle:`Колонки не пришли с бэкенда, поэтому после loading emptyState занимает всю content-область без заголовков.`,variant:`not-result`}},columnConfig:e,rows:S})}},N={play:l(`Нет записей на текущей странице`),name:`Empty State With Control Block And Pagination`,...a({preCode:D,previewSource:`shown`}),render:()=>{let{columnConfig:e,isLoading:t}=p(C,C),[n,r]=(0,m.useState)(1),[i,a]=(0,m.useState)(20);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:b},rowSize:{default:`big`,showInControl:!0},controlBlock:{rightSideInner:[{text:`Экспорт`,view:`linkAccent`,onClick:()=>void 0}]},pagination:{count:48,perPage:i,value:n,responsiveSlots:!0,onChangePageValue(e,t){typeof e==`number`&&(r(e),t())},async onChange(e,t,n){typeof e==`number`&&typeof t==`number`&&(r(e),a(t),n())}},isLoading:{boolean:t,skeletonRowsCount:5},loadingOverlay:{active:t,subtitle:`Сначала показываем loading, затем проверяем emptyState в окружении control block и pagination.`},emptyState:t?void 0:{enabled:!0,title:`Нет записей на текущей странице`,subtitle:`Проверяем, что состояние не ломает control block, пагинацию и настройку размера строк.`,variant:`not-result`}},columnConfig:e,rows:S})}},P=[`DefaultEmptyState`,`HorizontalScrollEmptyState`,`CustomEmptyState`,`GroupedColumnsEmptyState`,`FullContentEmptyStateWithoutHeaders`,`EmptyStateWithControlBlockAndPagination`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  play: waitForCanvasState('Нет данных по заданным параметрам'),
  name: 'Default Empty State',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const {
      columnConfig,
      isLoading
    } = useLoadingColumns(flatColumnConfig, flatColumnConfig);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: TABLE_HEIGHT
      },
      isLoading: {
        boolean: isLoading,
        skeletonRowsCount: 5
      },
      loadingOverlay: {
        active: isLoading,
        subtitle: 'Имитируем загрузку перед переходом к emptyState.'
      },
      emptyState: isLoading ? undefined : {
        enabled: true
      }
    }} columnConfig={columnConfig} rows={EMPTY_ROWS} />;
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Горизонтальная прокрутка без строк',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const {
      columnConfig,
      isLoading
    } = useLoadingColumns(flatColumnConfig, flatColumnConfig);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 460,
        maxWidth: 680
      },
      rowHeight: 'auto',
      loadingOverlay: {
        active: isLoading
      },
      emptyState: {
        enabled: true
      }
    }} columnConfig={columnConfig.map(column => ({
      ...column,
      width: 260
    }))} rows={EMPTY_ROWS} />;
  },
  play: async ({
    canvasElement
  }) => {
    const title = 'Нет данных по заданным параметрам';
    await waitForCanvasState(title)({
      canvasElement
    });
    const scroller = await getGridTarget(canvasElement);
    await waitFor(() => {
      expect(scroller.scrollWidth).toBeGreaterThan(scroller.clientWidth);
      // В системах с наложенной полосой прокрутки она не занимает места.
      if (scroller.offsetHeight > scroller.clientHeight) {
        const {
          left,
          top
        } = scroller.getBoundingClientRect();
        const target = canvasElement.ownerDocument.elementFromPoint(left + scroller.clientWidth / 2, top + (scroller.offsetHeight + scroller.clientHeight) / 2);
        expect(target).toBe(scroller);
      }
    });
    fireEvent.wheel(within(canvasElement).getByText(title), {
      deltaX: scroller.scrollWidth
    });
    await waitFor(() => expect(scroller.scrollLeft).toBe(scroller.scrollWidth - scroller.clientWidth));
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  play: waitForCanvasState('Нет заявок для выбранного периода'),
  name: 'Custom Empty State',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const {
      columnConfig,
      isLoading
    } = useLoadingColumns(flatColumnConfig, flatColumnConfig);
    const emptyState: EmptyStateStoryConfig = {
      enabled: true,
      title: 'Нет заявок для выбранного периода',
      subtitle: 'Измените фильтры или создайте новую заявку.',
      variant: 'no-content',
      buttons: [{
        type: 'button',
        props: {
          children: 'Создать заявку',
          view: 'accent',
          onClick: () => undefined
        }
      }]
    };
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: TABLE_HEIGHT
      },
      isLoading: {
        boolean: isLoading,
        skeletonRowsCount: 5
      },
      loadingOverlay: {
        active: isLoading,
        subtitle: 'Сначала показываем loading, затем кастомный emptyState.'
      },
      emptyState: isLoading ? undefined : emptyState
    }} columnConfig={columnConfig} rows={EMPTY_ROWS} />;
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  play: waitForCanvasState('Нет результатов по выбранным фильтрам'),
  name: 'Grouped Columns Empty State',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const {
      columnConfig,
      isLoading
    } = useLoadingColumns(groupedColumnConfig, groupedColumnConfig);
    const emptyState: EmptyStateStoryConfig = {
      enabled: true,
      title: 'Нет результатов по выбранным фильтрам',
      subtitle: 'Grouped headers остаются видимыми, а empty state отображается ниже шапки таблицы.',
      variant: 'not-result'
    };
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: TABLE_HEIGHT
      },
      isLoading: {
        boolean: isLoading,
        skeletonRowsCount: 5
      },
      loadingOverlay: {
        active: isLoading,
        subtitle: 'Проверяем переход loading -> emptyState при группировке колонок.'
      },
      emptyState: isLoading ? undefined : emptyState
    }} columnConfig={columnConfig} rows={EMPTY_ROWS} />;
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  play: waitForCanvasState('Не удалось получить схему таблицы'),
  name: 'Full Content Empty State Without Headers',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const {
      columnConfig,
      isLoading
    } = useLoadingColumns(emptyColumns, emptyColumns);
    const emptyState: EmptyStateStoryConfig = {
      enabled: true,
      title: 'Не удалось получить схему таблицы',
      subtitle: 'Колонки не пришли с бэкенда, поэтому после loading emptyState занимает всю content-область без заголовков.',
      variant: 'not-result'
    };
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: TABLE_HEIGHT
      },
      isLoading: {
        boolean: isLoading,
        skeletonRowsCount: 5
      },
      loadingOverlay: {
        active: isLoading,
        subtitle: 'Сначала ждём схему колонок с бэкенда, затем показываем full-content emptyState.'
      },
      emptyState: isLoading ? undefined : emptyState
    }} columnConfig={columnConfig} rows={EMPTY_ROWS} />;
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  play: waitForCanvasState('Нет записей на текущей странице'),
  name: 'Empty State With Control Block And Pagination',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const {
      columnConfig,
      isLoading
    } = useLoadingColumns(flatColumnConfig, flatColumnConfig);
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(20);
    const emptyState: EmptyStateStoryConfig = {
      enabled: true,
      title: 'Нет записей на текущей странице',
      subtitle: 'Проверяем, что состояние не ломает control block, пагинацию и настройку размера строк.',
      variant: 'not-result'
    };
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: TABLE_HEIGHT
      },
      rowSize: {
        default: 'big',
        showInControl: true
      },
      controlBlock: {
        rightSideInner: [{
          text: 'Экспорт',
          view: 'linkAccent',
          onClick: () => undefined
        }]
      },
      pagination: {
        count: 48,
        perPage,
        value: currentPage,
        responsiveSlots: true,
        onChangePageValue(page, scrollToTop) {
          if (typeof page === 'number') {
            setCurrentPage(page);
            scrollToTop();
          }
        },
        async onChange(page, nextPerPage, scrollToTop) {
          if (typeof page === 'number' && typeof nextPerPage === 'number') {
            setCurrentPage(page);
            setPerPage(nextPerPage);
            scrollToTop();
          }
        }
      },
      isLoading: {
        boolean: isLoading,
        skeletonRowsCount: 5
      },
      loadingOverlay: {
        active: isLoading,
        subtitle: 'Сначала показываем loading, затем проверяем emptyState в окружении control block и pagination.'
      },
      emptyState: isLoading ? undefined : emptyState
    }} columnConfig={columnConfig} rows={EMPTY_ROWS} />;
  }
}`,...N.parameters?.docs?.source}}}})))()}export{F as n,f as t};