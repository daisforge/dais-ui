import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{Q4 as s}from"./@salutejs/plasma-icons-D6nxApOR.js";import{n as c}from"./icons-gKnaiuke.js";import{n as l,t as u}from"./Switch-BfPjcBEs.js";import{A as d,a as f,j as p,o as m}from"./TableGlide-GcoR4qLw.js";import{n as h,t as g}from"./storySourceDoc-CZAtbknf.js";import{n as _,t as v}from"./DocStoryTemplate-CdYuVrGN.js";import{i as y,n as b,r as x,t as S}from"./TableCanvas-DCcFcBis.js";import{n as C,t as w}from"./StoryHint-DH_h-Xvr.js";var T=n({GroupHeaderClick:()=>P,HeaderAlign:()=>N,Playground:()=>M,__namedExportsOrder:()=>F,default:()=>O}),E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{a(),_(),C(),g(),l(),b(),y(),p(),m(),c(),E=t(r(),1),D=i(),O={title:`Локальные компоненты/TableCanvas/ColumnsGrouping`,tags:[`!autodocs`],parameters:{docs:{page:v}}},k=`
import {
  Canvas,
  ColumnOrColumnGroupConfig,
  type GroupHeaderInfo,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';
`,A=o(0,40),j={id:``,tr:``},M={...h({preCode:k,previewSource:`shown`,type:`code`}),name:`Группировка (squash)`,render:()=>{let[e]=(0,E.useState)(o),[t,n]=(0,E.useState)(!0),r=(0,E.useState)(j),i=(0,E.useState)([]),a=(0,E.useMemo)(()=>[{key:`id`,name:`ID`,width:90,resizable:!0,sortingType:`numberSort`,filtering:{component:`input`,keyInFilterState:`id`,valueInRow:e=>String(e.id),filter:`startWith`}},{key:`metrics`,name:`Показатели`,children:[{key:`sales`,name:`Продажи`,children:[{key:`task`,name:`План`,width:150,resizable:!0},{key:`priority`,name:`Факт`,width:130,resizable:!0}]},{key:`grade`,name:`Оценка`,children:[{key:`issueType`,name:`Инд`,width:120,resizable:!0},{key:`developer`,name:`Кол`,width:120,resizable:!0},{key:`complete`,name:`Итог`,width:120,resizable:!0}]}]},{key:`pppp`,name:(0,D.jsx)(S.Container,{padding:{left:8,right:8},children:(0,D.jsx)(S.Text,{color:f.accentColor,font:d.bodyXSBold,children:`кастомный name`})}),children:[{key:`tr`,name:`TR`,width:130,resizable:!0,sortingType:`stringSort`,filtering:{component:`input`,keyInFilterState:`tr`,valueInRow:e=>e.tr,filter:`startWith`}}]}],[]);return(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:8,marginBottom:12},children:(0,D.jsx)(u,{checked:t,onChange:e=>n(e.target.checked),label:`columnsGrouping.squashEmptyCells`})}),(0,D.jsx)(x,{tableConfig:{containerStyle:{height:340},columnsGrouping:{squashEmptyCells:t},columnsControl:{enable:!0},resizableColumn:!0,sorting:{state:i},filtering:{state:r,clearedValue:j}},columnConfig:a,rows:e})]})}},N={...h({preCode:k,previewSource:`shown`,type:`code`}),name:`Выравнивание заголовка`,render:()=>(0,D.jsx)(x,{tableConfig:{containerStyle:{height:320}},columnConfig:[{key:`id`,name:`top-left`,width:200,squashedHeaderAlign:{horizontal:`left`,vertical:`top`}},{key:`deep`,name:`Глубокая`,children:[{key:`sub`,name:`Подгруппа`,children:[{key:`task`,name:`A`,width:110},{key:`priority`,name:`B`,width:110}]}]},{key:`shallow`,name:`bottom-right`,squashedHeaderAlign:{horizontal:`right`,vertical:`bottom`},children:[{key:`complete`,name:`C`,width:240}]}],rows:A})},P={...h({preCode:k,previewSource:`shown`,type:`code`}),name:`Клик по заголовку группы`,render:()=>{let[e]=(0,E.useState)(o),[t,n]=(0,E.useState)([]),r=e=>n(t=>[e,...t].slice(0,5)),i=({key:e,children:t})=>`группа «${e}», колонки: ${t.map(e=>e.key).join(`, `)}`,a=(0,E.useMemo)(()=>[{key:`id`,name:`ID`,width:90},{key:`work`,name:`Работа`,children:[{key:`task`,name:`Задача`,width:200},{key:`priority`,name:`Приоритет`,width:140}]},{key:`progress`,name:(0,D.jsxs)(S.Container,{direction:`row`,alignItems:`center`,gap:4,padding:{left:8,right:8},children:[(0,D.jsx)(S.Text,{font:d.bodyXSBold,children:`Прогресс`}),(0,D.jsx)(S.IconButton,{icon:(0,D.jsx)(s,{}),view:`clear`,buttonSize:`xs`,interaction:{selection:`keep`,cellClick:`stop`},onClick:()=>r(`кнопка в заголовке группы «Прогресс»`)})]}),children:[{key:`developer`,name:`Исполнитель`,width:160},{key:`complete`,name:`% Готовности`,width:140}]}],[]);return(0,D.jsxs)(`div`,{children:[(0,D.jsxs)(w,{children:[`Кликни по заголовку группы — придёт `,(0,D.jsx)(`code`,{children:`onGroupHeaderClicked`}),` `,`и выделятся её колонки. Правый клик —`,` `,(0,D.jsx)(`code`,{children:`onGroupHeaderContextMenu`}),`. Кнопка-звёздочка в группе «Прогресс» обрабатывает клик сама и группу не выделяет.`]}),(0,D.jsx)(`p`,{style:{minHeight:100,fontSize:13,marginBottom:8},children:t.length===0?`событий пока нет`:t.map((e,t)=>(0,D.jsx)(`span`,{style:{display:`block`},children:e},t))}),(0,D.jsx)(x,{tableConfig:{containerStyle:{height:400},rowMarkers:{startIndex:1},onGroupHeaderClicked:(e,t)=>r(`onGroupHeaderClicked: ${i(t)}`),onGroupHeaderContextMenu:(e,t,n)=>{n.preventDefault(),r(`onGroupHeaderContextMenu: ${i(t)}`)}},columnConfig:a,rows:e})]})}},F=[`Playground`,`HeaderAlign`,`GroupHeaderClick`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown',
    type: 'code'
  }),
  name: 'Группировка (squash)',
  render: () => {
    const [rows] = useState(createRows);
    const [squash, setSquash] = useState(true);
    const filteringStateAndSetter = useState(CLEARED_FILTERS);
    const sortingStateAndSetter = useState<readonly SortColumn[]>([]);
    const columnConfig = useMemo<ColumnOrColumnGroupConfig<Row>[]>(() => [
    // Одиночная колонка без группы: при squash её шапка тянется вверх.
    {
      key: 'id',
      name: 'ID',
      width: 90,
      resizable: true,
      sortingType: 'numberSort',
      filtering: {
        component: 'input',
        keyInFilterState: 'id',
        valueInRow: r => String(r.id),
        filter: 'startWith'
      }
    },
    // Глубокая группа (3 уровня) для реордера.
    {
      key: 'metrics',
      name: 'Показатели',
      children: [{
        key: 'sales',
        name: 'Продажи',
        children: [{
          key: 'task',
          name: 'План',
          width: 150,
          resizable: true
        }, {
          key: 'priority',
          name: 'Факт',
          width: 130,
          resizable: true
        }]
      }, {
        key: 'grade',
        name: 'Оценка',
        children: [{
          key: 'issueType',
          name: 'Инд',
          width: 120,
          resizable: true
        }, {
          key: 'developer',
          name: 'Кол',
          width: 120,
          resizable: true
        }, {
          key: 'complete',
          name: 'Итог',
          width: 120,
          resizable: true
        }]
      }]
    },
    // «Мелкая» группа с кастомным canvas-name: при squash тянется вниз
    // (под шапкой нет подгрупп, иначе была бы пустая полоса).
    {
      key: 'pppp',
      name: <Canvas.Container padding={{
        left: 8,
        right: 8
      }}>
              <Canvas.Text color={tableCanvasTheme.accentColor} font={tableCanvasFonts.bodyXSBold}>
                кастомный name
              </Canvas.Text>
            </Canvas.Container>,
      children: [{
        key: 'tr',
        name: 'TR',
        width: 130,
        resizable: true,
        sortingType: 'stringSort',
        filtering: {
          component: 'input',
          keyInFilterState: 'tr',
          valueInRow: r => r.tr,
          filter: 'startWith'
        }
      }]
    }], []);
    return <div>
        <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12
      }}>
          <Switch checked={squash} onChange={e => setSquash(e.target.checked)} label="columnsGrouping.squashEmptyCells" />
        </div>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: 340
        },
        columnsGrouping: {
          squashEmptyCells: squash
        },
        columnsControl: {
          enable: true
        },
        resizableColumn: true,
        sorting: {
          state: sortingStateAndSetter
        },
        filtering: {
          state: filteringStateAndSetter,
          clearedValue: CLEARED_FILTERS
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown',
    type: 'code'
  }),
  name: 'Выравнивание заголовка',
  render: () => {
    const columnConfig: ColumnOrColumnGroupConfig<Row>[] = [
    // Лист без группы: выравнивание на колонке. Имя короткое, колонка широкая,
    // чтобы было видно позицию текста.
    {
      key: 'id',
      name: 'top-left',
      width: 200,
      squashedHeaderAlign: {
        horizontal: 'left',
        vertical: 'top'
      }
    },
    // Глубокая группа задаёт третий уровень, чтобы соседняя группа стала «мелкой».
    {
      key: 'deep',
      name: 'Глубокая',
      children: [{
        key: 'sub',
        name: 'Подгруппа',
        children: [{
          key: 'task',
          name: 'A',
          width: 110
        }, {
          key: 'priority',
          name: 'B',
          width: 110
        }]
      }]
    },
    // Мелкая группа (сливается вниз): выравнивание на группе. Колонка широкая,
    // чтобы короткое имя было видно прижатым вниз-вправо.
    {
      key: 'shallow',
      name: 'bottom-right',
      squashedHeaderAlign: {
        horizontal: 'right',
        vertical: 'bottom'
      },
      children: [{
        key: 'complete',
        name: 'C',
        width: 240
      }]
    }];
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 320
      }
    }} columnConfig={columnConfig} rows={spanRows} />;
  }
}`,...N.parameters?.docs?.source},description:{story:`Выравнивание текста в слитой ячейке шапки через \`squashedHeaderAlign\` (horizontal:
left/center/right, vertical: top/center/bottom). Задаётся точечно на колонке (лист) и
на группе. Действует, когда шапка слита (squash включён по умолчанию).`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown',
    type: 'code'
  }),
  name: 'Клик по заголовку группы',
  render: () => {
    const [rows] = useState(createRows);
    const [log, setLog] = useState<string[]>([]);
    const pushLog = (message: string) => setLog(prev => [message, ...prev].slice(0, 5));
    const describeGroup = ({
      key,
      children
    }: GroupHeaderInfo<Row>) => \`группа «\${key}», колонки: \${children.map(child => child.key).join(', ')}\`;
    const columnConfig = useMemo<ColumnOrColumnGroupConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      width: 90
    }, {
      key: 'work',
      name: 'Работа',
      children: [{
        key: 'task',
        name: 'Задача',
        width: 200
      }, {
        key: 'priority',
        name: 'Приоритет',
        width: 140
      }]
    }, {
      key: 'progress',
      name: <Canvas.Container direction="row" alignItems="center" gap={4} padding={{
        left: 8,
        right: 8
      }}>
              <Canvas.Text font={tableCanvasFonts.bodyXSBold}>
                Прогресс
              </Canvas.Text>
              <Canvas.IconButton icon={<IconStar />} view="clear" buttonSize="xs" interaction={{
          selection: 'keep',
          cellClick: 'stop'
        }} onClick={() => pushLog('кнопка в заголовке группы «Прогресс»')} />
            </Canvas.Container>,
      children: [{
        key: 'developer',
        name: 'Исполнитель',
        width: 160
      }, {
        key: 'complete',
        name: '% Готовности',
        width: 140
      }]
    }], []);
    return <div>
        <StoryHint>
          Кликни по заголовку группы — придёт <code>onGroupHeaderClicked</code>{' '}
          и выделятся её колонки. Правый клик —{' '}
          <code>onGroupHeaderContextMenu</code>. Кнопка-звёздочка в группе
          «Прогресс» обрабатывает клик сама и группу не выделяет.
        </StoryHint>
        <p style={{
        minHeight: 100,
        fontSize: 13,
        marginBottom: 8
      }}>
          {log.length === 0 ? 'событий пока нет' : log.map((line, index) =>
        // eslint-disable-next-line @eslint-react/no-array-index-key
        <span key={index} style={{
          display: 'block'
        }}>
                  {line}
                </span>)}
        </p>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: 400
        },
        rowMarkers: {
          startIndex: 1
        },
        onGroupHeaderClicked: (_colIndex, group) => pushLog(\`onGroupHeaderClicked: \${describeGroup(group)}\`),
        onGroupHeaderContextMenu: (_colIndex, group, event) => {
          event.preventDefault();
          pushLog(\`onGroupHeaderContextMenu: \${describeGroup(group)}\`);
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...P.parameters?.docs?.source},description:{story:"Клик и контекстное меню по заголовку группы: `tableConfig.onGroupHeaderClicked` и\n`onGroupHeaderContextMenu` (во втором аргументе — `key` и `children` группы). Кнопка внутри заголовка\nгруппы с `interaction` получает клик сама: группа не выделяется, обработчик группы\nне вызывается.",...P.parameters?.docs?.description}}}})))()}export{I as n,T as t};