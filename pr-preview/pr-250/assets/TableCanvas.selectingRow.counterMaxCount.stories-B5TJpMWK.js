import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{n as l,t as u}from"./DocStoryTemplate-BtMPQhPX.js";import{i as d,r as f}from"./TableCanvas-CI-rC2C1.js";var p=n({CounterMaxCount:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=e((()=>{a(),l(),c(),d(),m=t(r(),1),h=i(),g={title:`Локальные компоненты/TableCanvas/SelectingRow/CounterMaxCount`,tags:[`!autodocs`],parameters:{docs:{page:u}}},_=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
`,v={...s({preCode:_,previewSource:`shown`,type:`code`}),name:`Ограничение счётчика (99+)`,render:()=>{let[e]=(0,m.useState)(()=>o()),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Задача`},{key:`priority`,name:`Приоритет`}],[]),n=(0,m.useState)(()=>new Set(e.map(e=>e.id)));return(0,h.jsx)(f,{tableConfig:{containerStyle:{height:`700px`},selecting:{state:n,rowKeyGetter:e=>e.id,summaryCounterMaxCount:99},controlBlock:{massActionPanel:{buttons:[{type:`button`,text:`Экспорт`,view:`secondary`,onClick:()=>alert(`Экспорт выбранных строк`)}]}}},columnConfig:t,rows:e})}},y=[`CounterMaxCount`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown',
    type: 'code'
  }),
  name: 'Ограничение счётчика (99+)',
  render: () => {
    const [rows] = useState(() => createRows()); // 200 строк

    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Задача'
    }, {
      key: 'priority',
      name: 'Приоритет'
    }], []);

    // Изначально выбираем все строки, чтобы счётчик сразу показал «99+».
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set(rows.map(r => r.id)));
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '700px'
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: r => r.id,
        // 👇 то, ради чего пример: при > 99 выбранных счётчик покажет «99+»
        summaryCounterMaxCount: 99
      },
      controlBlock: {
        massActionPanel: {
          buttons: [{
            type: 'button',
            text: 'Экспорт',
            view: 'secondary',
            onClick: () => alert('Экспорт выбранных строк')
          }]
        }
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...v.parameters?.docs?.source},description:{story:`tableConfig.selecting.summaryCounterMaxCount ограничивает отображаемое число в
счётчике выбранных строк. Здесь выбрано 200 строк, а maxCount = 99 — счётчик
(и в шапке, и в панели массовых действий) показывает «99+». Снимите часть
выделения, чтобы увидеть точное число, когда оно станет ≤ 99.`,...v.parameters?.docs?.description}}}})))()}export{b as n,p as t};