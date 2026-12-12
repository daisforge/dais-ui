import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{d as a,f as o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{n as l,t as u}from"./DocStoryTemplate-DGB1LQPc.js";import{i as d,r as f}from"./TableCanvas-DsR8F9vE.js";var p=n({PaginationTable:()=>v,PaginationTableFixedSlots:()=>y,__namedExportsOrder:()=>b,default:()=>g}),m,h,g,_,v,y,b;function x(){return(x=e((()=>{o(),l(),c(),d(),m=t(r(),1),h=i(),g={title:`Локальные компоненты/TableCanvas/Pagination`,tags:[`!autodocs`],parameters:{docs:{page:u}}},_=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,v={name:`Таблица с пагинацией`,...s({preCode:_,previewSource:`shown`}),render:()=>{let[e,t]=(0,m.useState)(20),[n,r]=(0,m.useState)(1),[i,o]=(0,m.useState)([]),s=(0,m.useMemo)(()=>[{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,m.useEffect)(()=>{(async()=>{let t=await a({page:n,perPage:e,total:300});o(t)})()},[n,e]),(0,h.jsx)(f,{tableConfig:{containerStyle:{height:700},collapsing:{enableCollapse:!0},pagination:{count:300,perPage:e,value:n,responsiveSlots:!0,onChangePageValue(e,t){typeof e==`number`&&(r(e),t())},async onChange(e,n,i){typeof e==`number`&&typeof n==`number`&&(r(e),t(n),i())}}},columnConfig:s,rows:i})}},y={name:`Таблица с фиксированным количеством slots`,...s({preCode:_,previewSource:`shown`}),render:()=>{let[e,t]=(0,m.useState)(20),[n,r]=(0,m.useState)(1),[i,o]=(0,m.useState)([]),s=(0,m.useMemo)(()=>[{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,m.useEffect)(()=>{(async()=>{let t=await a({page:n,perPage:e,total:300});o(t)})()},[n,e]),(0,h.jsx)(f,{tableConfig:{containerStyle:{height:700},pagination:{count:300,slots:9,perPage:e,onChangePageValue(e,t){typeof e==`number`&&(r(e),t())},async onChange(e,n,i){typeof e==`number`&&typeof n==`number`&&(r(e),t(n),i())}}},columnConfig:s,rows:i})}},b=[`PaginationTable`,`PaginationTableFixedSlots`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Таблица с пагинацией',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const total = 300;
    const [perPage, setPerPage] = useState(20);
    const [currentPage, setCurrentPage] = useState(1);
    const [rows, setRows] = useState<Row[]>([]);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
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

    // Загрузка данных при монтировании и при изменении страницы/perPage
    useEffect(() => {
      const loadData = async () => {
        const data = await getPaginationDataAsync({
          page: currentPage,
          perPage,
          total
        });
        setRows(data);
      };
      loadData();
    }, [currentPage, perPage]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 700
      },
      collapsing: {
        enableCollapse: true
      },
      pagination: {
        count: total,
        perPage,
        value: currentPage,
        // Важно указать, при активации responsiveSlots
        responsiveSlots: true,
        onChangePageValue(page, scrollToTop) {
          if (typeof page === 'number') {
            setCurrentPage(page);
            scrollToTop();
          }
        },
        async onChange(page, perPage, scrollToTop) {
          if (typeof page === 'number' && typeof perPage === 'number') {
            setCurrentPage(page);
            setPerPage(perPage);
            scrollToTop();
          }
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Таблица с фиксированным количеством slots',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const total = 300;
    const [perPage, setPerPage] = useState(20);
    const [currentPage, setCurrentPage] = useState(1);
    const [rows, setRows] = useState<Row[]>([]);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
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
    useEffect(() => {
      const loadData = async () => {
        const data = await getPaginationDataAsync({
          page: currentPage,
          perPage,
          total
        });
        setRows(data);
      };
      loadData();
    }, [currentPage, perPage]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 700
      },
      pagination: {
        count: total,
        slots: 9,
        perPage,
        onChangePageValue(page, scrollToTop) {
          if (typeof page === 'number') {
            setCurrentPage(page);
            scrollToTop();
          }
        },
        async onChange(page, perPage, scrollToTop) {
          if (typeof page === 'number' && typeof perPage === 'number') {
            setCurrentPage(page);
            setPerPage(perPage);
            scrollToTop();
          }
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...y.parameters?.docs?.source}}}})))()}export{x as n,p as t};