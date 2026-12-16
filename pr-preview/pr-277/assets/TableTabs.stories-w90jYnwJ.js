import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Su as a,xu as o}from"./vendor-CD-QE7N3.js";import{f as s,o as c}from"./tableData-DMob1pHF.js";import{di as l,ui as u}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as d,t as f}from"./Table-Dw9KtY75.js";import{n as p,t as m}from"./TableTabs-DtPCHYyJ.js";import{n as h,t as g}from"./DocStoryTemplate-PVNXzlvq.js";import{i as _,r as v}from"./TableCanvas-BCc5JcYc.js";var y=n({BasicWithTable:()=>C,BasicWithTableCanvas:()=>w,FillAvailableHeightWithTableCanvas:()=>T,MixedTableAndCanvas:()=>E,__namedExportsOrder:()=>D,default:()=>S}),b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{s(),h(),a(),d(),_(),p(),l(),b=t(r(),1),x=i(),S={title:`Локальные компоненты/TableTabs`,tags:[`!autodocs`],parameters:{docs:{page:g,toc:!0}}},C={name:`Table в табах`,render:()=>{let[e]=(0,b.useState)(c),t=(0,b.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]),[n,r]=(0,b.useState)(`1`);return(0,x.jsxs)(m,{activeTabIdState:[n,r],tabs:[{tabId:`1`,label:`Таб 1`},{tabId:`2`,label:`Таб 2`},{tabId:`3`,label:`Скелетон`}],children:[(0,x.jsx)(m.TabPanel,{tabId:`1`,children:(0,x.jsx)(f,{tableConfig:{containerStyle:{height:700}},columnConfig:t,rows:e})}),(0,x.jsx)(m.TabPanel,{tabId:`2`,children:(0,x.jsx)(f,{tableConfig:{containerStyle:{height:700}},columnConfig:t,rows:e})}),(0,x.jsx)(m.TabPanel,{tabId:`3`,children:(0,x.jsx)(o,{width:`100%`,height:600})})]})}},w={name:`TableCanvas в табах`,render:()=>{let[e]=(0,b.useState)(c),t=(0,b.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`}],[]),[n,r]=(0,b.useState)(`1`);return(0,x.jsxs)(m,{activeTabIdState:[n,r],tabs:[{tabId:`1`,label:`Таб 1`},{tabId:`2`,label:`Таб 2`},{tabId:`3`,label:`Скелетон`}],children:[(0,x.jsx)(m.TabPanel,{tabId:`1`,children:(0,x.jsx)(v,{tableConfig:{containerStyle:{height:700},fullScreenEnabled:!0},columnConfig:t,rows:e})}),(0,x.jsx)(m.TabPanel,{tabId:`2`,children:(0,x.jsx)(v,{tableConfig:{containerStyle:{height:700},fullScreenEnabled:!0},columnConfig:t,rows:e})}),(0,x.jsx)(m.TabPanel,{tabId:`3`,children:(0,x.jsx)(o,{width:`100%`,height:600})})]})}},T={name:`TableCanvas без заданого статичного размера, на доступную высоту`,render:()=>{let[e]=(0,b.useState)(c),t=(0,b.useMemo)(()=>[{key:`id`,name:`ID`,width:90},{key:`task`,name:`Title`,width:280},{key:`priority`,name:`Priority`,width:160},{key:`issueType`,name:`Issue Type`,width:160},{key:`developer`,name:`Developer`}],[]),[n,r]=(0,b.useState)(`all`);return(0,x.jsxs)(`div`,{style:{height:760,padding:24,boxSizing:`border-box`,display:`flex`,flexDirection:`column`,gap:16,minHeight:0,background:u.surfaceInfo},children:[(0,x.jsxs)(`div`,{style:{flexShrink:0,display:`flex`,flexDirection:`column`,gap:8},children:[(0,x.jsx)(`div`,{style:{fontSize:28,fontWeight:600,lineHeight:`36px`,color:u.surfaceSolidCard},children:`Реестр документов`}),(0,x.jsx)(`div`,{style:{fontSize:14,lineHeight:`20px`,color:u.surfaceSolidCard},children:`Пример композиции, в которой TableTabs занимает доступную высоту страницы, а TableCanvas и sidebar остаются внутри своей области.`})]}),(0,x.jsxs)(m,{activeTabIdState:[n,r],tabs:[{tabId:`all`,label:`Все документы`},{tabId:`drafts`,label:`Черновики`}],tabsAndPanelsContainerCss:{display:`flex`,flexDirection:`column`,flex:1,minHeight:0,minWidth:0,width:`100%`,"& .rdg__tabs-container":{flexShrink:0},"& .rdg__tab-panel":{display:`flex`,flexDirection:`column`,flex:1,minHeight:0,minWidth:0,width:`100%`,overflow:`hidden`}},children:[(0,x.jsx)(m.TabPanel,{tabId:`all`,unmountOnClose:!1,children:(0,x.jsx)(v,{tableConfig:{containerStyle:{height:`100%`},fullScreenEnabled:!0,columnsControl:{enable:!0}},columnConfig:t,rows:e})}),(0,x.jsx)(m.TabPanel,{tabId:`drafts`,unmountOnClose:!1,children:(0,x.jsx)(v,{tableConfig:{containerStyle:{height:`100%`},fullScreenEnabled:!0,columnsControl:{enable:!0}},columnConfig:t,rows:e.slice(0,40)})})]})]})}},E={name:`Table + TableCanvas`,render:()=>{let[e]=(0,b.useState)(c),t=(0,b.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]),n=(0,b.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`}],[]),[r,i]=(0,b.useState)(`table`);return(0,x.jsxs)(m,{activeTabIdState:[r,i],tabs:[{tabId:`table`,label:`Table (обычная)`},{tabId:`canvas`,label:`TableCanvas (канвасная)`}],children:[(0,x.jsx)(m.TabPanel,{tabId:`table`,children:(0,x.jsx)(f,{tableConfig:{containerStyle:{height:700},fullScreenEnabled:!0},columnConfig:t,rows:e})}),(0,x.jsx)(m.TabPanel,{tabId:`canvas`,children:(0,x.jsx)(v,{tableConfig:{containerStyle:{height:700},fullScreenEnabled:!0},columnConfig:n,rows:e})}),(0,x.jsx)(m.TabPanel,{tabId:`canvas1`,children:(0,x.jsx)(`div`,{children:`test`})})]})}},D=[`BasicWithTable`,`BasicWithTableCanvas`,`FillAvailableHeightWithTableCanvas`,`MixedTableAndCanvas`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Table в табах',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    const [activeTabId, setActiveTabId] = useState('1');
    return <TableTabs activeTabIdState={[activeTabId, setActiveTabId]} tabs={[{
      tabId: '1',
      label: 'Таб 1'
    }, {
      tabId: '2',
      label: 'Таб 2'
    }, {
      tabId: '3',
      label: 'Скелетон'
    }]}>
        <TableTabs.TabPanel tabId="1">
          <Table tableConfig={{
          containerStyle: {
            height: 700
          }
        }} columnConfig={columnConfig} rows={rows} />
        </TableTabs.TabPanel>
        <TableTabs.TabPanel tabId="2">
          <Table tableConfig={{
          containerStyle: {
            height: 700
          }
        }} columnConfig={columnConfig} rows={rows} />
        </TableTabs.TabPanel>
        <TableTabs.TabPanel tabId="3">
          <RectSkeleton width="100%" height={600} />
        </TableTabs.TabPanel>
      </TableTabs>;
  }
}`,...C.parameters?.docs?.source},description:{story:`##### Базовый пример

Несколько обычных таблиц (\`Table\`) в табах.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'TableCanvas в табах',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly CanvasColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'developer',
      name: 'Developer'
    }], []);
    const [activeTabId, setActiveTabId] = useState('1');
    return <TableTabs activeTabIdState={[activeTabId, setActiveTabId]} tabs={[{
      tabId: '1',
      label: 'Таб 1'
    }, {
      tabId: '2',
      label: 'Таб 2'
    }, {
      tabId: '3',
      label: 'Скелетон'
    }]}>
        <TableTabs.TabPanel tabId="1">
          <TableCanvas tableConfig={{
          containerStyle: {
            height: 700
          },
          fullScreenEnabled: true
        }} columnConfig={columnConfig} rows={rows} />
        </TableTabs.TabPanel>
        <TableTabs.TabPanel tabId="2">
          <TableCanvas tableConfig={{
          containerStyle: {
            height: 700
          },
          fullScreenEnabled: true
        }} columnConfig={columnConfig} rows={rows} />
        </TableTabs.TabPanel>
        <TableTabs.TabPanel tabId="3">
          <RectSkeleton width="100%" height={600} />
        </TableTabs.TabPanel>
      </TableTabs>;
  }
}`,...w.parameters?.docs?.source},description:{story:`##### TableCanvas в табах

Несколько канвасных таблиц (\`TableCanvas\`) в табах.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'TableCanvas без заданого статичного размера, на доступную высоту',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly CanvasColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      width: 90
    }, {
      key: 'task',
      name: 'Title',
      width: 280
    }, {
      key: 'priority',
      name: 'Priority',
      width: 160
    }, {
      key: 'issueType',
      name: 'Issue Type',
      width: 160
    }, {
      key: 'developer',
      name: 'Developer'
    }], []);
    const [activeTabId, setActiveTabId] = useState('all');
    return <div style={{
      height: 760,
      padding: 24,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      minHeight: 0,
      background: surfaceInfo
    }}>
        <div style={{
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }}>
          <div style={{
          fontSize: 28,
          fontWeight: 600,
          lineHeight: '36px',
          color: surfaceSolidCard
        }}>
            Реестр документов
          </div>
          <div style={{
          fontSize: 14,
          lineHeight: '20px',
          color: surfaceSolidCard
        }}>
            Пример композиции, в которой TableTabs занимает доступную высоту
            страницы, а TableCanvas и sidebar остаются внутри своей области.
          </div>
        </div>

        <TableTabs activeTabIdState={[activeTabId, setActiveTabId]} tabs={[{
        tabId: 'all',
        label: 'Все документы'
      }, {
        tabId: 'drafts',
        label: 'Черновики'
      }]} tabsAndPanelsContainerCss={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
        minWidth: 0,
        width: '100%',
        '& .rdg__tabs-container': {
          flexShrink: 0
        },
        '& .rdg__tab-panel': {
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minHeight: 0,
          minWidth: 0,
          width: '100%',
          overflow: 'hidden'
        }
      }}>
          <TableTabs.TabPanel tabId="all" unmountOnClose={false}>
            <TableCanvas tableConfig={{
            containerStyle: {
              height: '100%'
            },
            fullScreenEnabled: true,
            columnsControl: {
              enable: true
            }
          }} columnConfig={columnConfig} rows={rows} />
          </TableTabs.TabPanel>

          <TableTabs.TabPanel tabId="drafts" unmountOnClose={false}>
            <TableCanvas tableConfig={{
            containerStyle: {
              height: '100%'
            },
            fullScreenEnabled: true,
            columnsControl: {
              enable: true
            }
          }} columnConfig={columnConfig} rows={rows.slice(0, 40)} />
          </TableTabs.TabPanel>
        </TableTabs>
      </div>;
  }
}`,...T.parameters?.docs?.source},description:{story:`##### TableTabs в колонке, если не задан статичный размер для таблицы

Сценарий для страниц, где над табами есть дополнительный
контент и не задан статичный размер таблицы(px, рассчитан через calc),
а область с панелями должна занять всё оставшееся пространство.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Table + TableCanvas',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    const canvasColumnConfig = useMemo<readonly CanvasColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'developer',
      name: 'Developer'
    }], []);
    const [activeTabId, setActiveTabId] = useState('table');
    return <TableTabs activeTabIdState={[activeTabId, setActiveTabId]} tabs={[{
      tabId: 'table',
      label: 'Table (обычная)'
    }, {
      tabId: 'canvas',
      label: 'TableCanvas (канвасная)'
    }]}>
        <TableTabs.TabPanel tabId="table">
          <Table tableConfig={{
          containerStyle: {
            height: 700
          },
          fullScreenEnabled: true
        }} columnConfig={columnConfig} rows={rows} />
        </TableTabs.TabPanel>
        <TableTabs.TabPanel tabId="canvas">
          <TableCanvas tableConfig={{
          containerStyle: {
            height: 700
          },
          fullScreenEnabled: true
        }} columnConfig={canvasColumnConfig} rows={rows} />
        </TableTabs.TabPanel>
        <TableTabs.TabPanel tabId="canvas1">
          <div>test</div>
        </TableTabs.TabPanel>
      </TableTabs>;
  }
}`,...E.parameters?.docs?.source},description:{story:"##### Table + TableCanvas\n\nДемонстрация использования общего компонента `TableTabs` с двумя разными\nтаблицами: обычной `Table` и канвасной `TableCanvas`. Оба компонента\nкорректно подхватывают контекст табов.",...E.parameters?.docs?.description}}}})))()}export{O as n,y as t};