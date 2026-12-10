import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{a,f as o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{n as l,t as u}from"./DocStoryTemplate-pxEygnhi.js";import{i as d,n as f,r as p,t as m}from"./TableCanvas-B3kS85Px.js";var h=n({LazyLoadChildren:()=>k,SubRows:()=>b,__namedExportsOrder:()=>A,default:()=>v}),g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{o(),l(),c(),f(),d(),g=t(r(),1),_=i(),v={title:`Локальные компоненты/TableCanvas/SubRows`,tags:[`!autodocs`],parameters:{docs:{page:u}}},y=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,b={...s({preCode:y,previewSource:`shown`}),name:`Иерархичный вид`,render:()=>{let[e]=(0,g.useState)(()=>a()),t=(0,g.useMemo)(()=>[{key:`block`,name:`Блок / Трайб / Продукт`,subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return`block`;case 1:return`tribe`;default:return`product`}},isColumnWithArrow:!0,hideHeaderExpandAllArrow:!1}},{key:`blockActivity`,name:`Активность блока`},{key:` `,name:`Локация трайба`,subRow:{renderSubRowCell:(e,t)=>t===1?(0,_.jsx)(m.Container,{alignItems:`center`,padding:{left:8},style:{width:`100%`},children:(0,_.jsx)(m.Badge,{id:`kek`,text:e.row?.tribeZone,view:`accent`,size:`m`})}):``}},{key:`q1`,name:`Q1`,subRow:{parentKeyAsDefault:!0}},{key:`q2`,name:`Q2`,subRow:{keyOfColumnInSubRow:`q1`}},{key:`q3`,name:`Q3`,subRow:{keyOfColumnInSubRow:`q1`}},{key:`q4`,name:`Q4`,subRow:{keyOfColumnInSubRow:`q1`}}],[]);return(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`85vh`},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},rowSize:{showInControl:!0,default:`big`},fullScreenEnabled:!0,resizableColumn:!0},columnConfig:t,rows:e})}},x=10,S=[`Москва`,`Санкт-Петербург`,`Казань`,`Новосибирск`],C=(e,t)=>({id:`${e}-c-${t}`,kind:`child`,name:`Элемент ${t+1}`,activity:t%2==0?`Активен`:`Неактивен`,location:S[t%S.length],amount:`${(1e3+t*7).toLocaleString(`ru-RU`)} ₽`}),w=e=>{let t=e.loaded??0,n=e.total??0,r=Array.from({length:t},(t,n)=>C(e.id,n));return t<n&&r.push({id:`${e.id}-more`,kind:`loadMore`,parentId:e.id,activity:``,location:``,amount:``,loaded:t,total:n,isLoading:e.isLoading}),r},T=e=>{let t=[8,3][e]??124e3,n={id:`g-${e}`,kind:`group`,name:`Группа ${e+1}`,activity:`${t.toLocaleString(`ru-RU`)} элементов`,location:`—`,amount:`—`,total:t,loaded:Math.min(x,t),isLoading:!1};return n.subRows=w(n),n},E=e=>Array.from({length:e},(e,t)=>T(t)),D=[`name`,`activity`,`location`,`amount`],O=`
const STEP = 10; // сколько детей догружаем за клик
const COL_KEYS = ['name', 'activity', 'location', 'amount'];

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

  // Служебная строка каждой группы объединяется на все колонки. Строка ищется
  // по ключу среди раскрытых; у свёрнутой группы регион просто не рисуется.
  const regions = useMemo(
    () =>
      groups
        .filter((g) => g.loaded < g.total)
        .map((g) => ({ rowKeys: [\`\${g.id}-more\`], colKeys: COL_KEYS })),
    [groups],
  );

  const columns = useMemo(
    () => [
      {
        key: 'name',
        name: 'Группа / Элемент',
        renderCell: ({ row }) => row.name ?? '',
        // фон служебной строки
        themeOverride: ({ row, theme }) => (row.kind === 'loadMore' ? { bgCell: theme.bgZebraRow } : undefined),
        subRow: {
          isColumnWithArrow: true,
          renderSubRowCell: ({ row, theme }) => {
            if (row.kind !== 'loadMore') return row.name;
            const step = Math.min(STEP, row.total - row.loaded);
            return (
              <Canvas.Container
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                padding={{ right: 12 }}
                style={{ width: '100%', height: '100%' }}
              >
                {row.isLoading ? (
                  <Canvas.Text color={theme.textMedium}>Загрузка…</Canvas.Text>
                ) : (
                  <Canvas.Container alignItems="center" style={{ cursor: 'pointer', height: '100%' }} onClick={() => handleLoadMore(row.parentId)}>
                    <Canvas.Text color={theme.accentColor}>{\`Показать ещё \${step}\`}</Canvas.Text>
                  </Canvas.Container>
                )}
                <Canvas.Text color={theme.textMedium}>{\`Показано \${row.loaded} из \${row.total}\`}</Canvas.Text>
              </Canvas.Container>
            );
          },
        },
      },
      { key: 'activity', name: 'Активность', subRow: { keyOfColumnInSubRow: 'activity' } },
      { key: 'location', name: 'Локация', subRow: { keyOfColumnInSubRow: 'location' } },
      { key: 'amount', name: 'Сумма', subRow: { keyOfColumnInSubRow: 'amount' } },
    ],
    [handleLoadMore],
  );

  return (
    <TableCanvas
      tableConfig={{
        containerStyle: { height: 640 },
        appearance: { variant: 'clean' },
        subRows: { getSubRows: (r) => r.subRows, rowKeyGetter: (r) => r.id },
        mergeCells: { mergedCellsRegions: regions, rowKeyGetter: (r) => r.id },
      }}
      columnConfig={columns}
      rows={groups}
    />
  );
};
`,k={...s({preCode:y,code:O,type:`code`,previewSource:`shown`}),name:`Ленивая подгрузка детей группы`,render:()=>{let[e,t]=(0,g.useState)(()=>E(45)),[n,r]=(0,g.useState)(15),[i,a]=(0,g.useState)(1),o=(0,g.useMemo)(()=>e.slice((i-1)*n,i*n),[e,i,n]),s=(0,g.useCallback)(e=>{t(t=>t.map(t=>{if(t.id!==e)return t;let n={...t,isLoading:!0};return n.subRows=w(n),n})),setTimeout(()=>{t(t=>t.map(t=>{if(t.id!==e)return t;let n=Math.min((t.loaded??0)+x,t.total??0),r={...t,loaded:n,isLoading:!1};return r.subRows=w(r),r}))},700)},[]),c=(0,g.useMemo)(()=>o.filter(e=>(e.loaded??0)<(e.total??0)).map(e=>({rowKeys:[`${e.id}-more`],colKeys:D})),[o]),l=(0,g.useMemo)(()=>[{key:`name`,name:`Группа / Элемент`,minWidth:320,renderCell:({row:e})=>e.name??``,themeOverride:({row:e,theme:t})=>e.kind===`loadMore`?{bgCell:t.bgZebraRow}:void 0,subRow:{isColumnWithArrow:!0,renderSubRowCell:({row:e,theme:t})=>{let n=e;if(n.kind!==`loadMore`)return n.name??``;let r=n.loaded??0,i=n.total??0,a=Math.min(x,i-r);return(0,_.jsxs)(m.Container,{direction:`row`,alignItems:`center`,justifyContent:`space-between`,padding:{right:12},style:{width:`100%`,height:`100%`},children:[n.isLoading?(0,_.jsx)(m.Text,{color:t.textMedium,children:`Загрузка…`}):(0,_.jsx)(m.Container,{alignItems:`center`,style:{cursor:`pointer`,height:`100%`},onClick:()=>s(n.parentId),children:(0,_.jsx)(m.Text,{color:t.accentColor,children:`Показать ещё ${a}`})}),(0,_.jsx)(m.Text,{color:t.textMedium,children:`Показано ${r.toLocaleString(`ru-RU`)} из ${i.toLocaleString(`ru-RU`)}`})]})}}},{key:`activity`,name:`Активность`,minWidth:180,subRow:{keyOfColumnInSubRow:`activity`}},{key:`location`,name:`Локация`,minWidth:180,subRow:{keyOfColumnInSubRow:`location`}},{key:`amount`,name:`Сумма`,minWidth:160,subRow:{keyOfColumnInSubRow:`amount`}}],[s]);return(0,_.jsx)(p,{tableConfig:{containerStyle:{height:640},appearance:{variant:`clean`},subRows:{getSubRows:e=>e.subRows,rowKeyGetter:e=>e.id},mergeCells:{mergedCellsRegions:c,rowKeyGetter:e=>e.id},resizableColumn:!0,controlBlock:{show:!0},pagination:{count:e.length,perPage:n,value:i,responsiveSlots:!0,onChangePageValue(e,t){typeof e==`number`&&(a(e),t())},onChange(e,t,n){typeof e==`number`&&typeof t==`number`&&(a(e),r(t),n())}}},columnConfig:l,rows:o})}},A=[`SubRows`,`LazyLoadChildren`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Иерархичный вид',
  render: () => {
    // Разная глубина и число детей у строк — «рваная лестница» отступов
    const [rows] = useState(() => createRaggedRowsTree());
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
            default:
              return 'product';
          }
        },
        isColumnWithArrow: true,
        hideHeaderExpandAllArrow: false
      }
    }, {
      key: 'blockActivity',
      name: 'Активность блока'
    }, {
      key: ' ',
      name: 'Локация трайба',
      subRow: {
        renderSubRowCell: (props, lvl) => {
          if (lvl === 1) {
            return <Canvas.Container alignItems="center" padding={{
              left: 8
            }} style={{
              width: '100%'
            }}>
                    <Canvas.Badge id="kek" text={props.row?.tribeZone} view="accent" size="m" />
                  </Canvas.Container>;
          }
          return '';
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
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '85vh'
      },
      subRows: {
        getSubRows: row => row?.subRows,
        rowKeyGetter: row => row.id
      },
      // Отступ уровня зависит от размера строки: big 16/66/116,
      // medium 6/42/78, small 4/32/60 px
      rowSize: {
        showInControl: true,
        default: 'big'
      },
      fullScreenEnabled: true,
      resizableColumn: true
    }} columnConfig={columns} rows={rows} />;
  }
}`,...b.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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

    // Служебная строка каждой группы объединяется на все колонки.
    const regions = useMemo(() => pageRows.filter(g => (g.loaded ?? 0) < (g.total ?? 0)).map(g => ({
      rowKeys: [\`\${g.id}-more\`],
      colKeys: LAZY_COL_KEYS
    })), [pageRows]);
    const columns = useMemo((): readonly ColumnConfig<LazyRow>[] => [{
      key: 'name',
      name: 'Группа / Элемент',
      // Без width колонка растягивается на свободное место, minWidth — нижняя граница.
      minWidth: 320,
      renderCell: ({
        row
      }) => row.name ?? '',
      // Фон служебной строки.
      themeOverride: ({
        row,
        theme
      }) => row.kind === 'loadMore' ? {
        bgCell: theme.bgZebraRow
      } : undefined,
      subRow: {
        isColumnWithArrow: true,
        renderSubRowCell: ({
          row,
          theme
        }) => {
          const lazyRow = row as LazyRow;
          if (lazyRow.kind !== 'loadMore') {
            return lazyRow.name ?? '';
          }
          const loaded = lazyRow.loaded ?? 0;
          const total = lazyRow.total ?? 0;
          const step = Math.min(LAZY_STEP, total - loaded);
          return <Canvas.Container direction="row" alignItems="center" justifyContent="space-between" padding={{
            right: 12
          }} style={{
            width: '100%',
            height: '100%'
          }}>
                  {lazyRow.isLoading ? <Canvas.Text color={theme.textMedium}>
                      Загрузка…
                    </Canvas.Text> : <Canvas.Container alignItems="center" style={{
              cursor: 'pointer',
              height: '100%'
            }} onClick={() => handleLoadMore(lazyRow.parentId as string)}>
                      <Canvas.Text color={theme.accentColor}>
                        {\`Показать ещё \${step}\`}
                      </Canvas.Text>
                    </Canvas.Container>}
                  <Canvas.Text color={theme.textMedium}>
                    {\`Показано \${loaded.toLocaleString('ru-RU')} из \${total.toLocaleString('ru-RU')}\`}
                  </Canvas.Text>
                </Canvas.Container>;
        }
      }
    }, {
      key: 'activity',
      name: 'Активность',
      minWidth: 180,
      subRow: {
        keyOfColumnInSubRow: 'activity'
      }
    }, {
      key: 'location',
      name: 'Локация',
      minWidth: 180,
      subRow: {
        keyOfColumnInSubRow: 'location'
      }
    }, {
      key: 'amount',
      name: 'Сумма',
      minWidth: 160,
      subRow: {
        keyOfColumnInSubRow: 'amount'
      }
    }], [handleLoadMore]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 640
      },
      // «Чистый» вид: без линий сетки и рамок.
      appearance: {
        variant: 'clean'
      },
      subRows: {
        getSubRows: r => r.subRows,
        rowKeyGetter: r => r.id
      },
      mergeCells: {
        mergedCellsRegions: regions,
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
      }
    }} columnConfig={columns} rows={pageRows} />;
  }
}`,...k.parameters?.docs?.source},description:{story:`### Ленивая подгрузка детей группы («Показать ещё»)

Детей у группы может быть очень много, и грузить их все сразу нельзя. Таблица
ничего об этом не знает: подгрузка собирается из трёх штатных возможностей.

1. **Дерево.** \`subRows.getSubRows\` возвращает то, что потребитель сам положил в
   строку: загруженные дети плюс одна служебная строка \`loadMore\` в конце.
2. **Строка во всю ширину.** \`mergeCells.mergedCellsRegions\`: для каждой служебной
   строки задан регион на все колонки. Регион ищется по ключу среди раскрытых
   строк, у свёрнутой группы он просто не рисуется.
3. **Свой вид и клик.** \`renderSubRowCell\` для служебной строки возвращает
   \`Canvas.Container\` со ссылкой «Показать ещё N» и счётчиком
   «Показано X из Y». По клику потребитель догружает следующую порцию и
   пересобирает \`subRows\` группы. Когда всё загружено, служебная строка
   исчезает сама. Фон строки задаётся через \`themeOverride\`.

Вид чистый (\`appearance: { variant: 'clean' }\`), колонки без \`width\` растягиваются
на всю ширину.

Пагинация внизу работает по корневым строкам (группам), подгрузка — внутри
каждой группы независимо. Тот же приём для legacy Table — в разделе
Table / SubRows.`,...k.parameters?.docs?.description}}}})))()}export{j as n,h as t};