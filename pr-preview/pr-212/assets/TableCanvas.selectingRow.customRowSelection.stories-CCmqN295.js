import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{n as o,t as s}from"./storySourceDoc-CZAtbknf.js";import{n as c,t as l}from"./DocStoryTemplate-CvJ-Enyb.js";import{i as u,r as d}from"./TableCanvas-Cy-YQGlK.js";var f=t({CustomRowSelection:()=>_,CustomRowSelectionWithDisabledAndHidden:()=>v,__namedExportsOrder:()=>y,default:()=>h}),p,m,h,g,_,v,y;function b(){return(b=e((()=>{i(),c(),s(),u(),p=n(),m=r(),h={title:`Локальные компоненты/TableCanvas/SelectingRow/Ручная настройка выбор строк`,tags:[`!autodocs`],parameters:{docs:{page:l}}},g=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,_={...o({preCode:g,previewSource:`shown`}),name:`Независимый выбор строк в иерархии`,render:()=>{let[e]=(0,p.useState)(a),t=(0,p.useMemo)(()=>[{key:`id`,name:`ID`,subRow:{keyOfColumnInSubRow:`id`,isColumnWithArrow:!0},resizable:!0},{key:`issueType`,name:`issue`,subRow:{keyOfColumnInSubRow:`issueType`}},{key:`developer`,name:`Developer`}],[]),n=(0,p.useState)(()=>new Set);return(0,m.jsx)(d,{tableConfig:{containerStyle:{height:`700px`},resizableColumn:!0,subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},selecting:{state:n,rowKeyGetter:e=>e.id,selectingRules:{levels:[1,2]},showDefault:!0,summaryChecked:{checked({allRowsInLevels:e,selectedRowsIds:t}){return t.size>0&&e.length===t.size},indeterminate({checkedAll:e,allRowsInLevels:t,selectedRowsIds:n}){return!e&&n.size>0&&n.size<t.length},getCountOfChecked({selectedRowsIds:e}){return e.size},onChange({checkedAll:e,setSelectedRowsIds:t,allRowsInLevels:n,rowKeyGetter:r}){t(e?new Set:new Set(n.map(e=>r(e))))}},rowGetStates({row:e,selectedRows:t,rowKeyGetter:n,setSelectedRows:r,isRowSelectedCalculated:i}){return{checked:t.has(n(e)),indeterminate:!1,onChange(){r(t=>{let r=new Set(t);return r[i?`delete`:`add`](n(e)),r})}}}}},columnConfig:t,rows:e})}},v={...o({preCode:g,previewSource:`shown`}),name:`Ручная настройка выбора строк с учетом disabled, hidden строк`,render:()=>{let[e]=(0,p.useState)(a),t=(0,p.useMemo)(()=>[{key:`id`,name:`ID`,subRow:{keyOfColumnInSubRow:`id`,isColumnWithArrow:!0},resizable:!0},{key:`issueType`,name:`issue`,subRow:{keyOfColumnInSubRow:`issueType`}},{key:`developer`,name:`Developer`}],[]),n=(0,p.useState)(()=>new Set);return(0,m.jsx)(d,{tableConfig:{containerStyle:{height:`700px`},resizableColumn:!0,subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},selecting:{state:n,rowKeyGetter:e=>e.id+e.issueType,selectingRules:{levels:[1,2,3]},showDefault:!0,summaryChecked:{checked({selectedRowsIds:e,getAllRowsInfo:t}){let{notHidden:n}=t();return e.size>0&&n.length===e.size},indeterminate({checkedAll:e,allRowsInLevels:t,selectedRowsIds:n}){return!e&&n.size>0&&n.size<t.length},getCountOfChecked({selectedRowsIds:e}){return e.size},onChange({checkedAll:e,clearButtonClicked:t,setSelectedRowsIds:n,getAllRowsInfo:r}){console.log(`========clearButtonClicked:`,t);let{notDisabledAndNotHidden:i,notDisabledAndNotHiddenAreSelected:a}=r();n(e?new Set:e=>{let t=a,n=new Set(e);return i.forEach(e=>{n[t?`delete`:`add`](e)}),n})}},rowGetStates({isRowSelectedCalculated:e,getRowChildrenInfo:t,isHaveCheckboxCalculated:n,rowKeyGetter:r,selectedRows:i,row:a,setSelectedRows:o}){if(!n)return{showCheckbox:!1};let s=t(),c=!!s.all.length,l=s.notHidden,u=s.selected,d=c?!!l.length&&l.length===u.length:e;return{checked:d,indeterminate:c&&!d&&s.someChildrenIsSelected,onChange({getRowParentsInfo:e}){let{all:n,selected:s,notDisabledAndNotHidden:c,notHidden:l,someChildrenIsSelected:u}=t(),d=r(a),f=i.has(d),p=!!n.length,m=p?u&&s.length>=l.length:f;o(t=>{let n=new Set(t);if(!p)n[m?`delete`:`add`](r(a));else{let e=c.every(e=>t.has(e));c.forEach(t=>{n[e?`delete`:`add`](t)}),n[l.every(e=>n.has(e))?`add`:`delete`](d)}let{shouldBeSelected:i,shouldNotBeSelected:o}=e().getShouldBeSelectedInfo(n);return i.forEach(e=>n.add(e)),o.forEach(e=>n.delete(e)),n})}}},rowCheckboxDisabled:e=>e.id.toString().endsWith(`0001`),rowShowCheckbox:e=>e.id!==2}},columnConfig:t,rows:e})}},y=[`CustomRowSelection`,`CustomRowSelectionWithDisabledAndHidden`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Независимый выбор строк в иерархии',
  render: () => {
    const [rows] = useState(createRows);
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      subRow: {
        keyOfColumnInSubRow: 'id',
        isColumnWithArrow: true
      },
      resizable: true
    }, {
      key: 'issueType',
      name: 'issue',
      subRow: {
        keyOfColumnInSubRow: 'issueType'
      }
    }, {
      key: 'developer',
      name: 'Developer'
    }], []);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '700px'
      },
      resizableColumn: true,
      subRows: {
        getSubRows: row => row?.subRows,
        rowKeyGetter: row => row.id
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: r => r.id,
        selectingRules: {
          levels: [1, 2]
        },
        showDefault: true,
        summaryChecked: {
          checked({
            allRowsInLevels,
            selectedRowsIds
          }) {
            return selectedRowsIds.size > 0 && allRowsInLevels.length === selectedRowsIds.size;
          },
          indeterminate({
            checkedAll,
            allRowsInLevels,
            selectedRowsIds
          }) {
            return !checkedAll && selectedRowsIds.size > 0 && selectedRowsIds.size < allRowsInLevels.length;
          },
          getCountOfChecked({
            selectedRowsIds
          }) {
            return selectedRowsIds.size;
          },
          onChange({
            checkedAll,
            setSelectedRowsIds,
            allRowsInLevels,
            rowKeyGetter
          }) {
            if (!checkedAll) {
              setSelectedRowsIds(new Set(...[allRowsInLevels.map(r => rowKeyGetter(r))]));
            } else {
              setSelectedRowsIds(new Set());
            }
          }
        },
        rowGetStates({
          row,
          selectedRows,
          rowKeyGetter,
          setSelectedRows,
          isRowSelectedCalculated
        }) {
          return {
            checked: selectedRows.has(rowKeyGetter(row)),
            indeterminate: false,
            onChange() {
              setSelectedRows(prev => {
                const newV = new Set(prev);
                newV[isRowSelectedCalculated ? 'delete' : 'add'](rowKeyGetter(row));
                return newV;
              });
            }
          };
        }
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Ручная настройка выбора строк с учетом disabled, hidden строк',
  render: () => {
    const [rows] = useState(createRows);
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      subRow: {
        keyOfColumnInSubRow: 'id',
        isColumnWithArrow: true
      },
      resizable: true
    }, {
      key: 'issueType',
      name: 'issue',
      subRow: {
        keyOfColumnInSubRow: 'issueType'
      }
    }, {
      key: 'developer',
      name: 'Developer'
    }], []);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const rowShowCheckbox = (r: Row) => r.id !== 2;
    const rowCheckboxDisabled = (r: Row) => r.id.toString().endsWith('0001');
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '700px'
      },
      resizableColumn: true,
      subRows: {
        getSubRows: row => row?.subRows,
        rowKeyGetter: row => row.id
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: r => r.id + r.issueType,
        selectingRules: {
          levels: [1, 2, 3]
        },
        showDefault: true,
        summaryChecked: {
          checked({
            selectedRowsIds,
            getAllRowsInfo
          }) {
            const {
              notHidden
            } = getAllRowsInfo();
            return selectedRowsIds.size > 0 && notHidden.length === selectedRowsIds.size;
          },
          indeterminate({
            checkedAll,
            allRowsInLevels,
            selectedRowsIds
          }) {
            return !checkedAll && selectedRowsIds.size > 0 && selectedRowsIds.size < allRowsInLevels.length;
          },
          getCountOfChecked({
            selectedRowsIds
          }) {
            return selectedRowsIds.size;
          },
          onChange({
            checkedAll,
            clearButtonClicked,
            setSelectedRowsIds,
            getAllRowsInfo
          }) {
            // eslint-disable-next-line no-console
            console.log('========clearButtonClicked:', clearButtonClicked);
            const {
              notDisabledAndNotHidden,
              notDisabledAndNotHiddenAreSelected
            } = getAllRowsInfo();
            if (checkedAll) {
              setSelectedRowsIds(new Set());
              return;
            }
            setSelectedRowsIds(prevSelecteds => {
              const needToDelete = notDisabledAndNotHiddenAreSelected;
              const newSelecteds = new Set(prevSelecteds);
              notDisabledAndNotHidden.forEach(rKey => {
                newSelecteds[needToDelete ? 'delete' : 'add'](rKey);
              });
              return newSelecteds;
            });
          }
        },
        rowGetStates({
          isRowSelectedCalculated,
          getRowChildrenInfo,
          isHaveCheckboxCalculated,
          rowKeyGetter,
          selectedRows,
          row,
          setSelectedRows
        }) {
          if (!isHaveCheckboxCalculated) return {
            showCheckbox: false
          };
          const rowInfo = getRowChildrenInfo();
          const hasChildren = !!rowInfo.all.length;
          const allVisible = rowInfo.notHidden;
          const allSelected = rowInfo.selected;
          const checked = !hasChildren ? isRowSelectedCalculated : !!allVisible.length && allVisible.length === allSelected.length;
          return {
            checked,
            indeterminate: hasChildren && !checked && rowInfo.someChildrenIsSelected,
            onChange({
              getRowParentsInfo
            }) {
              const {
                all,
                selected,
                notDisabledAndNotHidden,
                notHidden,
                someChildrenIsSelected
              } = getRowChildrenInfo();
              const rowKey = rowKeyGetter(row);
              const rowIsChecked = selectedRows.has(rowKey);
              const hasChildren = !!all.length;
              const checked = !hasChildren ? rowIsChecked : someChildrenIsSelected && selected.length >= notHidden.length;
              setSelectedRows(prevSelecteds => {
                const newSelecteds = new Set(prevSelecteds);
                // обработка самой строки если она без дочерних строк
                if (!hasChildren) {
                  newSelecteds[checked ? 'delete' : 'add'](rowKeyGetter(row));
                } else {
                  // обработка дочерних строк
                  // не полагаемся на checked, чтобы обработать логику выбора сразу при checked и indeterminate
                  const needToAdd = notDisabledAndNotHidden.every(rKey => prevSelecteds.has(rKey));
                  notDisabledAndNotHidden.forEach(rKey => {
                    newSelecteds[needToAdd ? 'delete' : 'add'](rKey);
                  });

                  // обработка самой строки. Проверка всех детей для того, чтобы определить выбирать ли текущую строку
                  const rowChidlrenSelectedAll = notHidden.every(rKey => newSelecteds.has(rKey));
                  newSelecteds[rowChidlrenSelectedAll ? 'add' : 'delete'](rowKey);
                }

                // обработка родительских строк
                const {
                  shouldBeSelected,
                  shouldNotBeSelected
                } = getRowParentsInfo().getShouldBeSelectedInfo(newSelecteds);
                shouldBeSelected.forEach(rKey => newSelecteds.add(rKey));
                shouldNotBeSelected.forEach(rKey => newSelecteds.delete(rKey));
                return newSelecteds;
              });
            }
          };
        },
        rowCheckboxDisabled,
        rowShowCheckbox
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,f as t};