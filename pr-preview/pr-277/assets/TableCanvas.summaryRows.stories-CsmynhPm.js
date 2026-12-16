import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{da as s,ga as c,ja as l,ua as u}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{f as d,o as f}from"./constants-hzZtYMlZ.js";import{di as p,ui as m}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as h,t as g}from"./storySourceDoc-CZAtbknf.js";import{n as _,t as v}from"./DocStoryTemplate-PVNXzlvq.js";import{i as y,n as b,r as x,t as S}from"./TableCanvas-BLlN94wV.js";var C=n({SummaryRows:()=>M,SummaryRowsOnChange:()=>z,__namedExportsOrder:()=>B,default:()=>A}),w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{a(),_(),g(),s(),b(),y(),l(),f(),p(),w=t(r(),1),T=i(),{expect:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={title:`Локальные компоненты/TableCanvas/SummaryRows`,parameters:{docs:{page:v}},tags:[`!autodocs`]},j=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,M={...h({preCode:j,previewSource:`shown`}),render:()=>{let[e]=(0,w.useState)(o),t=[{type:`bottom`,values:[{columnId:`id`,value:`Итого`},{columnId:`task`,value:`Всего тасков ${e.length}`},{columnId:`priority`,value:`Средних приоритетов ${e.filter(e=>e.priority===`Medium`).length}`}]}],n=(0,w.useCallback)(e=>e.row.values.find(t=>t.columnId===e.column.key)?.value??``,[]),r=(0,w.useMemo)(()=>[{key:`id`,name:`ID`,renderSummaryCell:n},{key:`task`,name:`Title`,renderSummaryCell:n},{key:`priority`,name:`Priority`,renderSummaryCell:e=>{let{row:t,theme:r}=e;return(0,T.jsx)(S.Container,{padding:{left:r.cellHorizontalPadding,right:r.cellHorizontalPadding},children:(0,T.jsx)(S.Text,{color:t.type===`top`?`red`:`orange`,children:n(e)})})}},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[n]);return(0,T.jsx)(x,{tableConfig:{containerStyle:{height:`700px`},summaryRows:{showDefault:!0,showInControl:!0}},columnConfig:r,bottomSummaryRows:t,rows:e})}},N=`storybook:table-canvas:summary-rows`,P=200,F={settingsTab:`summary-rows-settings-tab`,switch:`summary-rows-switch`,remount:`summary-rows-remount`,reset:`summary-rows-reset`,log:`summary-rows-log`},I=()=>{try{return localStorage.getItem(N)!==`false`}catch{return!0}},L=e=>e.querySelector(`table[aria-rowcount]`)?.getAttribute(`aria-rowcount`)===`202`,R=async({canvasElement:e,step:t})=>{let n=k(e),r=()=>localStorage.getItem(N),i=async()=>{n.queryByTestId(F.switch)||await D.click(await n.findByTestId(F.settingsTab));let e=await n.findByTestId(F.switch),t=e.closest(`[data-table-sidebar]`);if(!t)throw Error(`Не найдена панель настроек таблицы`);await O(()=>E(t.getAnimations({subtree:!0}).some(e=>e.playState===`running`)).toBe(!1)),await D.click(k(e).getByText(`Итоговые строки`))};await t(`Сброс сохранённого выбора`,async()=>{await D.click(await n.findByTestId(F.reset)),await O(()=>E(L(e)).toBe(!0),{timeout:5e3}),await E(r()).toBeNull(),await E(n.getByTestId(F.log)).toHaveTextContent(`onChange ещё не вызывался`)}),await t(`Выключение тогла вызывает onChange(false)`,async()=>{await i(),await O(()=>E(L(e)).toBe(!1)),await E(n.getByTestId(F.log)).toHaveTextContent(`onChange: false`),await E(r()).toBe(`false`)}),await t(`После перемонтирования выбор восстановлен, onChange не вызывается`,async()=>{await D.click(n.getByTestId(F.remount)),await O(()=>E(n.getByTestId(F.log)).toHaveTextContent(`onChange ещё не вызывался`)),await O(()=>E(e.querySelector(`table[aria-rowcount]`)).not.toBeNull()),await E(L(e)).toBe(!1)}),await t(`Включение тогла вызывает onChange(true)`,async()=>{await i(),await O(()=>E(L(e)).toBe(!0)),await E(n.getByTestId(F.log)).toHaveTextContent(`onChange: true`),await E(r()).toBe(`true`)}),await t(`Итоговая строка остаётся после закрытия настроек`,async()=>{await D.click(n.getByTitle(`Закрыть`)),await O(()=>E(n.queryByText(`Итоговые строки`)).not.toBeInTheDocument()),await E(L(e)).toBe(!0)})},z={name:`Сохранение выбора (onChange)`,...h({preCode:j,previewSource:`shown`}),play:R,render:()=>{let[e]=(0,w.useState)(()=>o(void 0,P)),[t,n]=(0,w.useState)(0),[r,i]=(0,w.useState)(I),[a,s]=(0,w.useState)([]),l=[{type:`bottom`,values:[{columnId:`id`,value:`Итого`},{columnId:`task`,value:`Всего тасков ${e.length}`}]}],f=(0,w.useMemo)(()=>[{key:`id`,name:`ID`,renderSummaryCell:e=>e.row.values.find(t=>t.columnId===e.column.key)?.value??``},{key:`task`,name:`Title`,renderSummaryCell:e=>e.row.values.find(t=>t.columnId===e.column.key)?.value??``},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`}],[]),p=e=>{try{localStorage.setItem(N,String(e))}catch{}s(t=>[...t,e])},h=()=>{i(I()),s([]),n(e=>e+1)};return(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:d.x4},children:[(0,T.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:d.x4},children:[(0,T.jsx)(u,{size:`xs`,view:`secondary`,onClick:h,"data-testid":F.remount,children:`Перемонтировать таблицу`}),(0,T.jsx)(u,{size:`xs`,view:`secondary`,onClick:()=>{try{localStorage.removeItem(N)}catch{}h()},"data-testid":F.reset,children:`Сбросить сохранённый выбор`}),(0,T.jsx)(c,{color:m.textSecondary,"data-testid":F.log,children:a.length?`onChange: ${a.join(`, `)}`:`onChange ещё не вызывался`})]}),(0,T.jsx)(x,{tableConfig:{containerStyle:{height:`600px`},summaryRows:{showDefault:r,showInControl:!0,onChange:p,domMetadata:{dataAttributes:{"data-testid":F.switch}}},sidebarConfig:{defaultTabs:[{id:`tableSettings`,domMetadata:{dataAttributes:{"data-testid":F.settingsTab}}}]}},columnConfig:f,bottomSummaryRows:l,rows:e},t)]})}},B=[`SummaryRows`,`SummaryRowsOnChange`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const bottomSummaryRowsData: TSummaryRowData[] = [{
      type: 'bottom',
      values: [{
        columnId: 'id',
        value: 'Итого'
      }, {
        columnId: 'task',
        value: \`Всего тасков \${rows.length}\`
      }, {
        columnId: 'priority',
        value: \`Средних приоритетов \${rows.filter(el => el.priority === 'Medium').length}\`
      }]
    }];
    const renderCommonSummaryCell = useCallback((props: SummaryCellInfoGlideInstance<Row, TSummaryRowData>) => props.row.values.find(el => el.columnId === props.column.key)?.value ?? '', []);
    const columnConfig = useMemo<readonly ColumnConfig<Row, TSummaryRowData>[]>(() => [{
      key: 'id',
      name: 'ID',
      renderSummaryCell: renderCommonSummaryCell
    }, {
      key: 'task',
      name: 'Title',
      renderSummaryCell: renderCommonSummaryCell
    }, {
      key: 'priority',
      name: 'Priority',
      renderSummaryCell: props => {
        const {
          row,
          theme
        } = props;
        return <Canvas.Container padding={{
          left: theme.cellHorizontalPadding,
          right: theme.cellHorizontalPadding
        }}>
                <Canvas.Text color={row.type === 'top' ? 'red' : 'orange'}>
                  {renderCommonSummaryCell(props)}
                </Canvas.Text>
              </Canvas.Container>;
      }
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'complete',
      name: '% Complete'
    }], [renderCommonSummaryCell]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '700px'
      },
      summaryRows: {
        showDefault: true,
        showInControl: true
      }
    }} columnConfig={columnConfig} bottomSummaryRows={bottomSummaryRowsData} rows={rows} />;
  }
}`,...M.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Сохранение выбора (onChange)',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  play: playSummaryRowsOnChange,
  render: () => {
    const [rows] = useState(() => createRows(undefined, ROWS_COUNT));
    // showDefault читается только при монтировании, поэтому для применения
    // сохранённого значения перемонтируем таблицу через key
    const [tableKey, setTableKey] = useState(0);
    const [showDefault, setShowDefault] = useState(readSavedSummaryRows);
    const [log, setLog] = useState<boolean[]>([]);
    const bottomSummaryRowsData: TSummaryRowData[] = [{
      type: 'bottom',
      values: [{
        columnId: 'id',
        value: 'Итого'
      }, {
        columnId: 'task',
        value: \`Всего тасков \${rows.length}\`
      }]
    }];
    const columnConfig = useMemo<readonly ColumnConfig<Row, TSummaryRowData>[]>(() => [{
      key: 'id',
      name: 'ID',
      renderSummaryCell: props => props.row.values.find(el => el.columnId === props.column.key)?.value ?? ''
    }, {
      key: 'task',
      name: 'Title',
      renderSummaryCell: props => props.row.values.find(el => el.columnId === props.column.key)?.value ?? ''
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }], []);
    const handleSummaryRowsChange = (checked: boolean) => {
      try {
        localStorage.setItem(SUMMARY_ROWS_STORAGE_KEY, String(checked));
      } catch {
        // localStorage недоступен — просто не сохраняем
      }
      setLog(prev => [...prev, checked]);
    };

    // Имитация перезагрузки страницы: читаем сохранённое значение
    // и монтируем таблицу заново
    const handleRemount = () => {
      setShowDefault(readSavedSummaryRows());
      setLog([]);
      setTableKey(prev => prev + 1);
    };
    const handleReset = () => {
      try {
        localStorage.removeItem(SUMMARY_ROWS_STORAGE_KEY);
      } catch {
        // localStorage недоступен
      }
      handleRemount();
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: s.x4
    }}>
        <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: s.x4
      }}>
          <Button size="xs" view="secondary" onClick={handleRemount} data-testid={TEST_ID.remount}>
            Перемонтировать таблицу
          </Button>
          <Button size="xs" view="secondary" onClick={handleReset} data-testid={TEST_ID.reset}>
            Сбросить сохранённый выбор
          </Button>
          <BodyS color={textSecondary} data-testid={TEST_ID.log}>
            {log.length ? \`onChange: \${log.join(', ')}\` : 'onChange ещё не вызывался'}
          </BodyS>
        </div>
        <TableCanvas key={tableKey} tableConfig={{
        containerStyle: {
          height: '600px'
        },
        summaryRows: {
          showDefault,
          showInControl: true,
          onChange: handleSummaryRowsChange,
          domMetadata: {
            dataAttributes: {
              'data-testid': TEST_ID.switch
            }
          }
        },
        sidebarConfig: {
          defaultTabs: [{
            id: 'tableSettings',
            domMetadata: {
              dataAttributes: {
                'data-testid': TEST_ID.settingsTab
              }
            }
          }]
        }
      }} columnConfig={columnConfig} bottomSummaryRows={bottomSummaryRowsData} rows={rows} />
      </div>;
  }
}`,...z.parameters?.docs?.source}}}})))()}export{V as n,C as t};