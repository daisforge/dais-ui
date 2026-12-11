import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{n as a,t as o}from"./storySourceDoc-CZAtbknf.js";import{i as s,r as c}from"./TableCanvas-fUG7lRzn.js";import{r as l,t as u}from"./visual-helpers-DNC6ew7i.js";var d=n({CustomErrorState:()=>w,DefaultErrorState:()=>C,ErrorStateWithControlBlockAndPagination:()=>D,FullContentErrorStateWithoutHeaders:()=>E,GroupedColumnsErrorState:()=>T,__namedExportsOrder:()=>O,default:()=>x});function f(e,t){let[n,r]=(0,p.useState)(!0),[i,a]=(0,p.useState)(e);return(0,p.useEffect)(()=>{r(!0),a(e);let n=setTimeout(()=>{a(t),r(!1)},g);return()=>{clearTimeout(n)}},[t,e]),{columnConfig:i,isLoading:n}}var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{o(),s(),p=t(r(),1),u(),m=i(),h=700,g=1200,_=[],v=[{key:`id`,name:`ID`},{key:`name`,name:`Сотрудник`},{key:`status`,name:`Статус`},{key:`team`,name:`Команда`}],y=[{key:`employee-group`,name:`Сотрудник`,children:[{key:`id`,name:`ID`},{key:`name`,name:`ФИО`}]},{key:`meta-group`,name:`Статус и команда`,children:[{key:`status`,name:`Статус`},{key:`team`,name:`Команда`}]}],b=[],x={title:`Локальные компоненты/TableCanvas/ErrorState`,tags:[`!autodocs`],parameters:{docs:{description:{component:`Все demo-сценарии специально проходят через loading, чтобы в Storybook не было промежуточного broken-image кадра у ErrorPage/EmptyState.`}}}},S=`
import type { ErrorPageProps } from '@daisforge/ui';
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

type ErrorStateStoryConfig =
  {
    enabled: boolean;
    custom?: ReactNode;
  } & Partial<ErrorPageProps>;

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
`,C={play:l(`Не удалось загрузить данные`),name:`Default Error State`,...a({preCode:S,previewSource:`shown`}),render:()=>{let{columnConfig:e,isLoading:t}=f(v,v);return(0,m.jsx)(c,{tableConfig:{containerStyle:{height:h},isLoading:{boolean:t,skeletonRowsCount:5},loadingOverlay:{active:t,subtitle:`Имитируем запрос перед переходом к errorState.`},errorState:t?void 0:{enabled:!0}},columnConfig:e,rows:_})}},w={play:l(`Не удалось получить актуальные данные`),name:`Custom Error State`,...a({preCode:S,previewSource:`shown`}),render:()=>{let{columnConfig:e,isLoading:t}=f(v,v);return(0,m.jsx)(c,{tableConfig:{containerStyle:{height:h},isLoading:{boolean:t,skeletonRowsCount:5},loadingOverlay:{active:t,subtitle:`Сначала показываем loading, затем кастомный errorState.`},errorState:t?void 0:{enabled:!0,statusCode:503,customStatuses:{503:{title:`Не удалось получить актуальные данные`,description:`Проверьте подключение или повторите попытку позже.`,button:{label:`Повторить`,view:`accent`}}},buttonHandler:()=>void 0}},columnConfig:e,rows:_})}},T={play:l(`Сервис временно недоступен`),name:`Grouped Columns Error State`,...a({preCode:S,previewSource:`shown`}),render:()=>{let{columnConfig:e,isLoading:t}=f(y,y);return(0,m.jsx)(c,{tableConfig:{containerStyle:{height:h},isLoading:{boolean:t,skeletonRowsCount:5},loadingOverlay:{active:t,subtitle:`Проверяем переход loading -> errorState при группировке колонок.`},errorState:t?void 0:{enabled:!0,statusCode:502,customStatuses:{502:{title:`Сервис временно недоступен`,description:`Grouped headers остаются на месте, а ошибка показывается только в контентной области.`}}}},columnConfig:e,rows:_})}},E={play:l(`Не удалось получить схему таблицы`),name:`Full Content Error State Without Headers`,...a({preCode:S,previewSource:`shown`}),render:()=>{let{columnConfig:e,isLoading:t}=f(b,b);return(0,m.jsx)(c,{tableConfig:{containerStyle:{height:h},isLoading:{boolean:t,skeletonRowsCount:5},loadingOverlay:{active:t,subtitle:`Сначала ждём схему колонок с бэкенда, затем показываем full-content errorState.`},errorState:t?void 0:{enabled:!0,unknownStatus:{title:`Не удалось получить схему таблицы`,description:`Колонки не пришли с бэкенда, поэтому после loading errorState занимает всю content-область без заголовков.`}}},columnConfig:e,rows:_})}},D={play:l(`Не удалось получить список сотрудников`),name:`Error State With Control Block And Pagination`,...a({preCode:S,previewSource:`shown`}),render:()=>{let{columnConfig:e,isLoading:t}=f(v,v),[n,r]=(0,p.useState)(1),[i,a]=(0,p.useState)(20);return(0,m.jsx)(c,{tableConfig:{containerStyle:{height:h},rowSize:{default:`big`,showInControl:!0},controlBlock:{rightSideInner:[{text:`Экспорт`,view:`linkAccent`,onClick:()=>void 0}]},pagination:{count:48,perPage:i,value:n,responsiveSlots:!0,onChangePageValue(e,t){typeof e==`number`&&(r(e),t())},async onChange(e,t,n){typeof e==`number`&&typeof t==`number`&&(r(e),a(t),n())}},isLoading:{boolean:t,skeletonRowsCount:5},loadingOverlay:{active:t,subtitle:`Сначала показываем loading, затем проверяем errorState в окружении control block и pagination.`},errorState:t?void 0:{enabled:!0,statusCode:503,customStatuses:{503:{title:`Не удалось получить список сотрудников`,description:`Проверяем, что errorState не ломает control block, пагинацию и настройку размера строк.`,button:{label:`Повторить`,view:`accent`}}},buttonHandler:()=>void 0}},columnConfig:e,rows:_})}},O=[`DefaultErrorState`,`CustomErrorState`,`GroupedColumnsErrorState`,`FullContentErrorStateWithoutHeaders`,`ErrorStateWithControlBlockAndPagination`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  play: waitForCanvasState('Не удалось загрузить данные'),
  name: 'Default Error State',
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
        subtitle: 'Имитируем запрос перед переходом к errorState.'
      },
      errorState: isLoading ? undefined : {
        enabled: true
      }
    }} columnConfig={columnConfig} rows={EMPTY_ROWS} />;
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: waitForCanvasState('Не удалось получить актуальные данные'),
  name: 'Custom Error State',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const {
      columnConfig,
      isLoading
    } = useLoadingColumns(flatColumnConfig, flatColumnConfig);
    const errorState: ErrorStateStoryConfig = {
      enabled: true,
      statusCode: 503,
      customStatuses: {
        503: {
          title: 'Не удалось получить актуальные данные',
          description: 'Проверьте подключение или повторите попытку позже.',
          button: {
            label: 'Повторить',
            view: 'accent'
          }
        }
      },
      buttonHandler: () => undefined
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
        subtitle: 'Сначала показываем loading, затем кастомный errorState.'
      },
      errorState: isLoading ? undefined : errorState
    }} columnConfig={columnConfig} rows={EMPTY_ROWS} />;
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  play: waitForCanvasState('Сервис временно недоступен'),
  name: 'Grouped Columns Error State',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const {
      columnConfig,
      isLoading
    } = useLoadingColumns(groupedColumnConfig, groupedColumnConfig);
    const errorState: ErrorStateStoryConfig = {
      enabled: true,
      statusCode: 502,
      customStatuses: {
        502: {
          title: 'Сервис временно недоступен',
          description: 'Grouped headers остаются на месте, а ошибка показывается только в контентной области.'
        }
      }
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
        subtitle: 'Проверяем переход loading -> errorState при группировке колонок.'
      },
      errorState: isLoading ? undefined : errorState
    }} columnConfig={columnConfig} rows={EMPTY_ROWS} />;
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  play: waitForCanvasState('Не удалось получить схему таблицы'),
  name: 'Full Content Error State Without Headers',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const {
      columnConfig,
      isLoading
    } = useLoadingColumns(emptyColumns, emptyColumns);
    const errorState: ErrorStateStoryConfig = {
      enabled: true,
      unknownStatus: {
        title: 'Не удалось получить схему таблицы',
        description: 'Колонки не пришли с бэкенда, поэтому после loading errorState занимает всю content-область без заголовков.'
      }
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
        subtitle: 'Сначала ждём схему колонок с бэкенда, затем показываем full-content errorState.'
      },
      errorState: isLoading ? undefined : errorState
    }} columnConfig={columnConfig} rows={EMPTY_ROWS} />;
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  play: waitForCanvasState('Не удалось получить список сотрудников'),
  name: 'Error State With Control Block And Pagination',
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
    const errorState: ErrorStateStoryConfig = {
      enabled: true,
      statusCode: 503,
      customStatuses: {
        503: {
          title: 'Не удалось получить список сотрудников',
          description: 'Проверяем, что errorState не ломает control block, пагинацию и настройку размера строк.',
          button: {
            label: 'Повторить',
            view: 'accent'
          }
        }
      },
      buttonHandler: () => undefined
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
        subtitle: 'Сначала показываем loading, затем проверяем errorState в окружении control block и pagination.'
      },
      errorState: isLoading ? undefined : errorState
    }} columnConfig={columnConfig} rows={EMPTY_ROWS} />;
  }
}`,...D.parameters?.docs?.source}}}})))()}export{k as n,d as t};