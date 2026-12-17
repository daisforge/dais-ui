import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,s as o}from"./tableData-DMob1pHF.js";import{a as s,o as c}from"./styled-components-DIz-DQhX.js";import{Na as l,Pa as u,it as d,rt as f}from"./@salutejs/sdds-finai-DSdQcM4J.js";import{n as p,t as m}from"./Table-DwmAqitC.js";import{n as h,t as g}from"./storySourceDoc-CZAtbknf.js";import{n as _,t as v}from"./DocStoryTemplate-fejPYGna.js";var y=n({LazyLoadChildren:()=>F,SubRows:()=>w,__namedExportsOrder:()=>I,default:()=>S}),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{a(),_(),g(),u(),d(),p(),b=t(r(),1),s(),x=i(),S={title:`Локальные компоненты/Table/SubRows`,tags:[`!autodocs`],parameters:{docs:{page:v}}},C=`
import React, { useMemo, useState } from 'react';
import { Badge, ColumnConfig, Table } from '@daisforge/ui';
`,w={...h({preCode:C,previewSource:`shown`}),name:`Иерархичный вид`,render:()=>{let[e]=(0,b.useState)(()=>o()),t=(0,b.useMemo)(()=>[{key:`block`,name:`Блок / Трайб / Продукт`,subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return`block`;case 1:return`tribe`;case 2:return`product`;default:return`block`}},isColumnWithArrow:!0,hideHeaderExpandAllArrow:!1},resizable:!0},{key:`blockActivity`,name:`Активность блока`},{key:``,minWidth:170,name:`Локация трайба`,subRow:{renderSubRowCell:(e,t)=>t===1?(0,x.jsx)(l,{view:`accent`,size:`m`,children:e.row?.tribeZone}):null}},{key:`q1`,name:`Q1`,subRow:{parentKeyAsDefault:!0}},{key:`q2`,name:`Q2`,subRow:{keyOfColumnInSubRow:`q1`}},{key:`q3`,name:`Q3`,subRow:{keyOfColumnInSubRow:`q1`}},{key:`q4`,name:`Q4`,subRow:{keyOfColumnInSubRow:`q1`}}],[]);return(0,x.jsx)(m,{tableConfig:{containerStyle:{height:`700px`},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},resizableColumn:!0},columnConfig:t,rows:e})}},T=10,E=[`Москва`,`Санкт-Петербург`,`Казань`,`Новосибирск`],D=(e,t)=>({id:`${e}-c-${t}`,kind:`child`,name:`Элемент ${t+1}`,activity:t%2==0?`Активен`:`Неактивен`,location:E[t%E.length],amount:`${(1e3+t*7).toLocaleString(`ru-RU`)} ₽`}),O=e=>{let t=e.loaded??0,n=e.total??0,r=Array.from({length:t},(t,n)=>D(e.id,n));return t<n&&r.push({id:`${e.id}-more`,kind:`loadMore`,parentId:e.id,activity:``,location:``,amount:``,loaded:t,total:n,isLoading:e.isLoading}),r},k=e=>{let t=[8,3][e]??124e3,n={id:`g-${e}`,kind:`group`,name:`Группа ${e+1}`,activity:`${t.toLocaleString(`ru-RU`)} элементов`,location:`—`,amount:`—`,total:t,loaded:Math.min(T,t),isLoading:!1};return n.subRows=O(n),n},A=e=>Array.from({length:e},(e,t)=>k(t)),j=4,M=c.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--text-secondary);
`,N=({row:e,onLoadMore:t})=>{let n=e.loaded??0,r=e.total??0,i=Math.min(T,r-n);return(0,x.jsxs)(M,{children:[e.isLoading?(0,x.jsx)(`span`,{children:`Загрузка…`}):(0,x.jsxs)(f,{size:`s`,view:`accent`,onClick:()=>t(e.parentId),children:[`Показать ещё `,i]}),(0,x.jsxs)(`span`,{children:[`Показано `,n.toLocaleString(`ru-RU`),` из`,` `,r.toLocaleString(`ru-RU`)]})]})},P=`
const STEP = 10; // сколько детей догружаем за клик
const COLS = 4; // число колонок — на столько растягиваем служебную строку

// Дети группы для таблицы: загруженные + служебная строка «Показать ещё», пока есть что грузить.
const buildSubRows = (group) => {
  const children = Array.from({ length: group.loaded }, (_, i) => makeChild(group.id, i));
  if (group.loaded < group.total) {
    children.push({ id: \`\${group.id}-more\`, kind: 'loadMore', parentId: group.id, ...group });
  }
  return children;
};

export const Example = () => {
  const [groups, setGroups] = useState(createGroups);

  // Догрузка следующей пачки детей: сначала состояние загрузки, потом «ответ сервера».
  const handleLoadMore = useCallback((groupId) => {
    setGroups((prev) => prev.map((g) => (g.id === groupId ? withSubRows({ ...g, isLoading: true }) : g)));
    setTimeout(() => {
      setGroups((prev) =>
        prev.map((g) =>
          g.id === groupId
            ? withSubRows({ ...g, loaded: Math.min(g.loaded + STEP, g.total), isLoading: false })
            : g,
        ),
      );
    }, 700);
  }, []);

  const columns = useMemo(
    () => [
      {
        key: 'name',
        name: 'Группа / Элемент',
        // служебная строка занимает все колонки
        colSpan: (args) => (args.type === 'ROW' && args.row.kind === 'loadMore' ? COLS : undefined),
        cellClass: (row) => (row.kind === 'loadMore' ? 'df-load-more' : undefined),
        renderCell: ({ row }) => row.name,
        subRow: {
          isColumnWithArrow: true,
          renderSubRowCell: ({ row }) =>
            row.kind === 'loadMore' ? <LoadMoreRow row={row} onLoadMore={handleLoadMore} /> : row.name,
        },
      },
      { key: 'activity', name: 'Активность', subRow: { keyOfColumnInSubRow: 'activity' } },
      { key: 'location', name: 'Локация', subRow: { keyOfColumnInSubRow: 'location' } },
      { key: 'amount', name: 'Сумма', subRow: { keyOfColumnInSubRow: 'amount' } },
    ],
    [handleLoadMore],
  );

  return (
    <Table
      tableConfig={{
        containerStyle: { height: 640 },
        subRows: { getSubRows: (r) => r.subRows, rowKeyGetter: (r) => r.id },
        // фон объединённой строки «Показать ещё»
        css: \`
          & .rdg-cell.df-load-more { background: var(--surface-transparent-secondary); }
          & .rdg-cell.df-load-more .cell-content.cell-subrow { width: 100%; }
        \`,
      }}
      columnConfig={columns}
      rows={groups}
    />
  );
};
`,F={...h({preCode:C,code:P,type:`code`,previewSource:`shown`}),name:`Ленивая подгрузка детей группы`,render:()=>{let[e,t]=(0,b.useState)(()=>A(45)),[n,r]=(0,b.useState)(15),[i,a]=(0,b.useState)(1),o=(0,b.useMemo)(()=>e.slice((i-1)*n,i*n),[e,i,n]),s=(0,b.useCallback)(e=>{t(t=>t.map(t=>{if(t.id!==e)return t;let n={...t,isLoading:!0};return n.subRows=O(n),n})),setTimeout(()=>{t(t=>t.map(t=>{if(t.id!==e)return t;let n=Math.min((t.loaded??0)+T,t.total??0),r={...t,loaded:n,isLoading:!1};return r.subRows=O(r),r}))},700)},[]),c=(0,b.useMemo)(()=>[{key:`name`,name:`Группа / Элемент`,minWidth:280,resizable:!0,colSpan:e=>e.type===`ROW`&&e.row.kind===`loadMore`?j:void 0,cellClass:e=>e.kind===`loadMore`?`df-load-more`:void 0,renderCell:e=>e.row.name,subRow:{isColumnWithArrow:!0,renderSubRowCell:e=>{let t=e.row;return t.kind===`loadMore`?(0,x.jsx)(N,{row:t,onLoadMore:s}):t.name}}},{key:`activity`,name:`Активность`,minWidth:160,subRow:{keyOfColumnInSubRow:`activity`}},{key:`location`,name:`Локация`,minWidth:160,subRow:{keyOfColumnInSubRow:`location`}},{key:`amount`,name:`Сумма`,minWidth:140,subRow:{keyOfColumnInSubRow:`amount`}}],[s]);return(0,x.jsx)(m,{tableConfig:{containerStyle:{height:640},subRows:{getSubRows:e=>e.subRows,rowKeyGetter:e=>e.id},resizableColumn:!0,controlBlock:{show:!0},pagination:{count:e.length,perPage:n,value:i,responsiveSlots:!0,onChangePageValue(e,t){typeof e==`number`&&(a(e),t())},onChange(e,t,n){typeof e==`number`&&typeof t==`number`&&(a(e),r(t),n())}},css:`
            & .rdg-cell.df-load-more {
              background: var(--surface-transparent-secondary);
            }
            & .rdg-cell.df-load-more .cell-content.cell-subrow {
              width: 100%;
            }
          `},columnConfig:c,rows:o})}},I=[`SubRows`,`LazyLoadChildren`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Иерархичный вид',
  render: () => {
    const [rows] = useState(() => createRowsTree());
    const columns = useMemo((): readonly ColumnConfig<TreeRow>[] => [{
      key: 'block',
      name: 'Блок / Трайб / Продукт',
      subRow: {
        keyOfColumnInSubRow: lvl => {
          switch (lvl) {
            case 0:
              return 'block';
            case 1:
              return 'tribe';
            case 2:
              return 'product';
            default:
              return 'block';
          }
        },
        isColumnWithArrow: true,
        hideHeaderExpandAllArrow: false
      },
      resizable: true
    }, {
      key: 'blockActivity',
      name: 'Активность блока'
    }, {
      key: '',
      minWidth: 170,
      name: 'Локация трайба',
      subRow: {
        renderSubRowCell: (props, lvl) => {
          if (lvl === 1) {
            return <Badge view="accent" size="m">
                    {props.row?.tribeZone}
                  </Badge>;
          }
          return null;
        }
      }
    }, {
      key: 'q1',
      name: 'Q1',
      subRow: {
        parentKeyAsDefault: true
      }
    }, {
      key: 'q2',
      name: 'Q2',
      subRow: {
        keyOfColumnInSubRow: 'q1'
      }
    }, {
      key: 'q3',
      name: 'Q3',
      subRow: {
        keyOfColumnInSubRow: 'q1'
      }
    }, {
      key: 'q4',
      name: 'Q4',
      subRow: {
        keyOfColumnInSubRow: 'q1'
      }
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      subRows: {
        getSubRows: row => row?.subRows,
        rowKeyGetter: row => row.id
      },
      resizableColumn: true
    }} columnConfig={columns} rows={rows} />;
  }
}`,...w.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    code: LAZY_LOAD_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  name: 'Ленивая подгрузка детей группы',
  render: () => {
    const [allGroups, setAllGroups] = useState<LazyRow[]>(() => createLazyGroups(45));
    const [perPage, setPerPage] = useState(15);
    const [currentPage, setCurrentPage] = useState(1);

    // Пагинация по корневым строкам (группам).
    const pageRows = useMemo(() => allGroups.slice((currentPage - 1) * perPage, currentPage * perPage), [allGroups, currentPage, perPage]);

    // Догрузка следующей пачки детей группы: сначала состояние загрузки на
    // служебной строке, потом имитация ответа сервера.
    const handleLoadMore = useCallback((groupId: string) => {
      setAllGroups(prev => prev.map(g => {
        if (g.id !== groupId) return g;
        const loading = {
          ...g,
          isLoading: true
        };
        loading.subRows = buildLazySubRows(loading);
        return loading;
      }));
      setTimeout(() => {
        setAllGroups(prev => prev.map(g => {
          if (g.id !== groupId) return g;
          const loaded = Math.min((g.loaded ?? 0) + LAZY_STEP, g.total ?? 0);
          const next = {
            ...g,
            loaded,
            isLoading: false
          };
          next.subRows = buildLazySubRows(next);
          return next;
        }));
      }, 700);
    }, []);
    const columns = useMemo((): readonly ColumnConfig<LazyRow>[] => [{
      key: 'name',
      name: 'Группа / Элемент',
      minWidth: 280,
      resizable: true,
      // Служебная строка занимает все колонки.
      colSpan: args => args.type === 'ROW' && (args.row as LazyRow).kind === 'loadMore' ? LAZY_COLS : undefined,
      // Класс для фона служебной строки, стили в tableConfig.css.
      cellClass: row => (row as LazyRow).kind === 'loadMore' ? 'df-load-more' : undefined,
      renderCell: props => (props.row as LazyRow).name,
      subRow: {
        isColumnWithArrow: true,
        renderSubRowCell: props => {
          const row = props.row as LazyRow;
          if (row.kind === 'loadMore') {
            return <LoadMoreRow row={row} onLoadMore={handleLoadMore} />;
          }
          return row.name;
        }
      }
    }, {
      key: 'activity',
      name: 'Активность',
      minWidth: 160,
      subRow: {
        keyOfColumnInSubRow: 'activity'
      }
    }, {
      key: 'location',
      name: 'Локация',
      minWidth: 160,
      subRow: {
        keyOfColumnInSubRow: 'location'
      }
    }, {
      key: 'amount',
      name: 'Сумма',
      minWidth: 140,
      subRow: {
        keyOfColumnInSubRow: 'amount'
      }
    }], [handleLoadMore]);
    return <Table tableConfig={{
      containerStyle: {
        height: 640
      },
      subRows: {
        getSubRows: r => r.subRows,
        rowKeyGetter: r => r.id
      },
      resizableColumn: true,
      controlBlock: {
        show: true
      },
      pagination: {
        count: allGroups.length,
        perPage,
        value: currentPage,
        responsiveSlots: true,
        onChangePageValue(page, scrollToTop) {
          if (typeof page === 'number') {
            setCurrentPage(page);
            scrollToTop();
          }
        },
        onChange(page, pp, scrollToTop) {
          if (typeof page === 'number' && typeof pp === 'number') {
            setCurrentPage(page);
            setPerPage(pp);
            scrollToTop();
          }
        }
      },
      // Фон объединённой строки «Показать ещё» на всю ширину.
      css: \`
            & .rdg-cell.df-load-more {
              background: var(--surface-transparent-secondary);
            }
            & .rdg-cell.df-load-more .cell-content.cell-subrow {
              width: 100%;
            }
          \`
    }} columnConfig={columns} rows={pageRows} />;
  }
}`,...F.parameters?.docs?.source},description:{story:`### Ленивая подгрузка детей группы («Показать ещё»)

Детей у группы может быть очень много, и грузить их все сразу нельзя. Таблица
ничего об этом не знает: подгрузка собирается из трёх штатных возможностей.

1. **Дерево.** \`subRows.getSubRows\` возвращает то, что потребитель сам положил в
   строку: загруженные дети плюс одна служебная строка \`loadMore\` в конце.
2. **Строка во всю ширину.** \`colSpan\` первой колонки для служебной строки
   возвращает число колонок, и ячейка растягивается на всю строку.
3. **Свой вид и клик.** \`renderSubRowCell\` для служебной строки рисует кнопку
   «Показать ещё N» и счётчик «Показано X из Y». По клику потребитель догружает
   следующую порцию и пересобирает \`subRows\` группы. Когда всё загружено,
   служебная строка исчезает сама.

Пагинация внизу работает по корневым строкам (группам), подгрузка — внутри
каждой группы независимо. Тот же приём для TableCanvas — в разделе
TableCanvas / SubRows.`,...F.parameters?.docs?.description}}}})))()}export{L as n,y as t};