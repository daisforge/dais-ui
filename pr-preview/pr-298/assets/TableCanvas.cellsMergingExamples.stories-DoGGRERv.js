import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{c as a,f as o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{i as l,r as u}from"./TableCanvas-_ivZxqtv.js";import{n as d,t as f}from"./StoryHint-CVqxGVHy.js";var p=n({GroupingMerged:()=>X,Showcase:()=>V,SubRowsMerged:()=>J,__namedExportsOrder:()=>Z,default:()=>g}),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{o(),d(),c(),l(),m=t(r(),1),h=i(),g={title:`Organisms/TableCanvas/CellsMerging`,tags:[`!autodocs`],parameters:{docs:{description:{component:`Большой пример потребителя: иерархические данные с объединёнными ячейками и весь
набор фич сразу — пагинация, сортировка, фильтры, поиск, resize, закрепление,
чекбоксы, размер строки, настройка колонок, fullscreen, редактирование.

Потребитель владеет деревом (дивизион / управление / команда / сотрудник),
разворачивает его в строки-листья и кладёт путь предков в поля-ключи
(divPath / unitPath / teamPath). Колонки-предки объединяются по этим ключам
через mergeByCellValues, поэтому одинаковые имена в разных ветках не сливаются.

Пагинация, сортировка, фильтры и поиск помечены manual и считаются здесь же
(эмуляция бэка). Таблица рисует полученную страницу и объединяет ячейки.

Закрепление колонок и группы шапки включены вместе: по умолчанию группы
отключают закрепление, явный columnsControl.pinning: true включает его
обратно. Группы стоят только над показателями, чтобы шапка групп не
пересекала границу закреплённой области.

Сортируются листья внутри команды, порядок команд не меняется — поэтому блоки
не рассыпаются. Сортировка самих колонок иерархии (блоками) пока не реализована.`}}}},_=``,v=[{name:`Розничный бизнес`,units:[{name:`Управление продаж`,teams:[`Команда Север`,`Команда Юг`]},{name:`Управление сервиса`,teams:[`Команда Онлайн`,`Команда Офис`]}]},{name:`Корпоративный бизнес`,units:[{name:`Управление КИБ`,teams:[`Команда Крупные`,`Команда СМБ`]},{name:`Управление факторинга`,teams:[`Команда Экспорт`]}]},{name:`Цифровые платформы`,units:[{name:`Управление разработки`,teams:[`Команда Мобайл`,`Команда Веб`]},{name:`Управление данных`,teams:[`Команда ML`]}]}],y=[`Иванов`,`Петрова`,`Сидоров`,`Кузнецова`,`Смирнов`,`Попова`,`Волков`,`Соколова`,`Морозов`,`Лебедева`,`Козлов`,`Новикова`],b=()=>{let e=a(7),t=(t,n)=>Math.round((t+e()*(n-t))/1e3)*1e3,n=0;return v.map((r,i)=>({id:`dv${i}`,division:r.name,subRows:r.units.map((r,a)=>({id:`dv${i}u${a}`,unit:r.name,subRows:r.teams.map((r,o)=>({id:`dv${i}u${a}t${o}`,team:r,subRows:Array.from({length:12+Math.floor(e()*16)},()=>{let r=t(6e5,24e5),i={id:`e${n}`,employee:`${y[n%y.length]} ${n+1}`,plan:r,fact:Math.round(r*(.55+e()*.7)/1e3)*1e3,conversion:Math.round((12+e()*48)*10)/10,avgCheck:t(3e3,6e4)};return n+=1,i})}))}))}))},x=(e,t={})=>{let n=[];return e.forEach(e=>{let r={division:e.division??t.division,unit:e.unit??t.unit,team:e.team??t.team};if(e.subRows?.length)n.push(...x(e.subRows,r));else{let t=r.division??``,i=r.unit??``,a=r.team??``;n.push({id:e.id,division:t,unit:i,team:a,employee:e.employee??``,plan:e.plan??0,fact:e.fact??0,conversion:e.conversion??0,avgCheck:e.avgCheck??0,divPath:t,unitPath:[t,i].join(_),teamPath:[t,i,a].join(_)})}}),n},S=b(),C=x(S),w={employee:``,plan:``,fact:``,conversion:`Все`,avgCheck:``},T=e=>{let t=Number(e);return e.trim()!==``&&Number.isFinite(t)?t:null},E=(e,t)=>{let{query:n,filters:r,sort:i,page:a,perPage:o}=t,s=[...e],c=n.trim().toLowerCase();c&&(s=s.filter(e=>[e.employee,e.team,e.unit,e.division].some(e=>e.toLowerCase().includes(c))||[e.plan,e.fact,e.avgCheck].some(e=>String(e).includes(c))));let l=r.employee.trim().toLowerCase();l&&(s=s.filter(e=>e.employee.toLowerCase().includes(l)));let u=T(r.plan);u!==null&&(s=s.filter(e=>e.plan>=u));let d=T(r.fact);d!==null&&(s=s.filter(e=>e.fact>=d));let f=T(r.avgCheck);f!==null&&(s=s.filter(e=>e.avgCheck>=f)),r.conversion===`low`?s=s.filter(e=>e.conversion<20):r.conversion===`mid`?s=s.filter(e=>e.conversion>=20&&e.conversion<=40):r.conversion===`high`&&(s=s.filter(e=>e.conversion>40));let p=i[0];if(p){let{columnKey:e,direction:t}=p,n=t===`ASC`?1:-1,r=new Map;s.forEach(e=>{let t=r.get(e.teamPath);t?t.push(e):r.set(e.teamPath,[e])}),r.forEach(t=>{t.sort((t,r)=>{let i=t[e],a=r[e];return typeof i==`number`&&typeof a==`number`?(i-a)*n:String(i).localeCompare(String(a))*n})}),s=Array.from(r.values()).flat()}let m=s.length,h=(a-1)*o;return{pageRows:s.slice(h,h+o),total:m}},D=(e,t)=>[e.employee??``,t.division,t.unit,t.team,String(e.plan??``),String(e.fact??``),String(e.conversion??``),String(e.avgCheck??``)].join(` `).toLowerCase(),O=(e,t)=>{let n=t.employee.trim().toLowerCase();if(n&&!(e.employee??``).toLowerCase().includes(n))return!1;let r=T(t.plan);if(r!==null&&(e.plan??0)<r)return!1;let i=T(t.fact);if(i!==null&&(e.fact??0)<i)return!1;let a=T(t.avgCheck);if(a!==null&&(e.avgCheck??0)<a)return!1;let o=e.conversion??0;return!(t.conversion===`low`&&!(o<20)||t.conversion===`mid`&&!(o>=20&&o<=40)||t.conversion===`high`&&!(o>40))},k=e=>e.division??e.unit??e.team??``,A=(e,t)=>{let{query:n,filters:r,sort:i,page:a,perPage:o}=t,s=n.trim().toLowerCase(),c=i[0],l=c?.columnKey,u=c?.direction===`ASC`?1:-1,d=[`employee`,`plan`,`fact`,`conversion`,`avgCheck`],f=[`division`,`unit`,`team`],p=!!l&&d.includes(l),m=!!l&&f.includes(l),h=(e,t)=>{let n=[];return e.forEach(e=>{let i={division:e.division??t.division,unit:e.unit??t.unit,team:e.team??t.team},a=e.subRows??[];if(a.length>0&&!a[0]?.subRows){let t=a.filter(e=>s&&!D(e,i).includes(s)?!1:O(e,r));if(p&&(t=[...t].sort((e,t)=>{let n=e[l],r=t[l];return typeof n==`number`&&typeof r==`number`?(n-r)*u:String(n??``).localeCompare(String(r??``))*u})),!t.length)return;n.push({...e,subRows:t})}else if(a.length){let t=h(a,i);if(!t.length)return;n.push({...e,subRows:t})}}),m&&(l===`division`&&n[0]?.division!==void 0||l===`unit`&&n[0]?.unit!==void 0||l===`team`&&n[0]?.team!==void 0)&&n.sort((e,t)=>k(e).localeCompare(k(t))*u),n},g=h(e,{division:``,unit:``,team:``}),_=g.length,v=(a-1)*o;return{pageTree:g.slice(v,v+o),totalDivisions:_}},j=()=>{let[e,t]=(0,m.useState)(C),[n,r]=(0,m.useState)(``),[i,a]=(0,m.useState)(w),[o,s]=(0,m.useState)([]),[c,l]=(0,m.useState)(1),[u,d]=(0,m.useState)(20),[f,p]=(0,m.useState)(()=>new Set),h=(0,m.useRef)(null);(0,m.useEffect)(()=>{l(1)},[n,i,o]);let{pageRows:g,total:_}=(0,m.useMemo)(()=>E(e,{query:n,filters:i,sort:o,page:c,perPage:u}),[e,n,i,o,c,u]);return{pageRows:g,shared:{containerStyle:{height:`78vh`},resizableColumn:!0,fullScreenEnabled:!0,rowMarkers:{startIndex:1},rowSize:{default:`medium`,showInControl:!0},selecting:{state:[f,p],rowKeyGetter:e=>e.id,showDefault:!0,showInControl:!0},editing:{emptyCellPlaceholder:!0,rowKeyGetter:e=>e.id,onRowsChange:e=>{let n=new Map(e.map(e=>[e.id,e]));t(e=>e.map(e=>n.get(e.id)??e))},onEnableEditing(t){h.current=e,t()},onCancel(e){h.current&&t(h.current),e()},onSave(e){h.current=null,e()}},mergeCells:{mergeByCellValues:[{colKey:`division`,value:e=>e.divPath},{colKey:`unit`,value:e=>e.unitPath},{colKey:`team`,value:e=>e.teamPath}]},searching:{enabled:!0,manualSearching:!0,showSearchBlock:!0,placeholder:`Поиск по сотруднику, команде, сумме`,searchQueryState:[n,r]},sorting:{state:[o,s],manualSorting:!0},filtering:{state:[i,a],manualFiltering:!0,filtersInfo:{employee:{label:`Сотрудник`,clearedValue:``},plan:{label:`План (минимум)`,clearedValue:``},fact:{label:`Факт (минимум)`,clearedValue:``},conversion:{label:`Конверсия`,clearedValue:`Все`},avgCheck:{label:`Средний чек (минимум)`,clearedValue:``}}},pagination:{count:_,perPage:u,value:c,responsiveSlots:!0,onChangePageValue(e,t){typeof e==`number`&&(l(e),t())},onChange(e,t,n){typeof t==`number`&&t!==u?(d(t),l(1)):typeof e==`number`&&l(e),n()}}},flow:{total:_,perPage:u,page:c,query:n,sort:o,filters:i,selected:f.size}}},M={key:`division`,name:`Дивизион`,width:190,rowsGrouping:{columnGroupLabel:`Дивизион`}},N={key:`unit`,name:`Управление`,width:210,rowsGrouping:{columnGroupLabel:`Управление`}},P={key:`team`,name:`Команда`,width:180,rowsGrouping:{columnGroupLabel:`Команда`},editingCell:{component:`inputString`}},F={key:`employee`,name:`Сотрудник`,width:220,sortingType:`stringSort`,searching:{valueInRow:e=>e.employee},filtering:{component:`input`,filter:`includes`,keyInFilterState:`employee`,valueInRow:e=>e.employee}},I={key:`plan`,name:`План`,width:150,contentFormat:`number`,editingCell:{component:`inputNumber`},sortingType:`numberSort`,searching:{valueInRow:e=>e.plan},filtering:{component:`input`,filter:`includes`,keyInFilterState:`plan`,valueInRow:e=>e.plan}},L={key:`fact`,name:`Факт`,width:150,contentFormat:`number`,editingCell:{component:`inputNumber`},sortingType:`numberSort`,searching:{valueInRow:e=>e.fact},filtering:{component:`input`,filter:`includes`,keyInFilterState:`fact`,valueInRow:e=>e.fact}},R={key:`conversion`,name:`Конверсия, %`,width:175,contentFormat:`number`,editingCell:{component:`inputNumber`},sortingType:`numberSort`,filtering:{component:`select`,keyInFilterState:`conversion`,valueInRow:e=>e.conversion,selectOptions:{type:`constant`,options:[{value:`Все`,text:`Все`},{value:`low`,text:`до 20%`},{value:`mid`,text:`20-40%`},{value:`high`,text:`выше 40%`}]},filter:{typeOfValue:`single`,filteringType:(e,t)=>{let n=Number(t);return e===`low`?n<20:e===`mid`?n>=20&&n<=40:e!==`high`||n>40}}}},z={key:`avgCheck`,name:`Средний чек`,width:185,contentFormat:`number`,editingCell:{component:`inputNumber`},sortingType:`numberSort`,filtering:{component:`input`,filter:`includes`,keyInFilterState:`avgCheck`,valueInRow:e=>e.avgCheck}},B=`
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  type ColumnConfig,
  type ColumnOrColumnGroupConfig,
  type SortColumn,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

// Строка-лист: сотрудник, показатели и путь предков, продублированный в строке.
// Ключи пути (divPath/unitPath/teamPath) учитывают предков — по ним
// объединяются колонки-предки, одинаковые имена в разных ветках не сливаются.
type Row = {
  id: string;
  division: string;
  unit: string;
  team: string;
  employee: string;
  plan: number;
  fact: number;
  divPath: string;
  unitPath: string;
  teamPath: string;
};

// Оргструктура «от бэка»: дивизион -> управление -> команда -> сотрудники.
const ORG = [
  {
    name: 'Розничный бизнес',
    units: [
      { name: 'Управление продаж', teams: ['Команда Север', 'Команда Юг'] },
      { name: 'Управление сервиса', teams: ['Команда Онлайн'] },
    ],
  },
  {
    name: 'Корпоративный бизнес',
    units: [
      { name: 'Управление КИБ', teams: ['Команда Крупные', 'Команда СМБ'] },
    ],
  },
];
const SURNAMES = ['Иванов', 'Петрова', 'Сидоров', 'Кузнецова', 'Смирнов'];

const buildRows = (): Row[] => {
  const out: Row[] = [];
  let g = 0;
  for (const div of ORG) {
    for (const unit of div.units) {
      for (const team of unit.teams) {
        // По 12 сотрудников в команде — крупные блоки под merge и пагинацию.
        for (let i = 0; i < 12; i += 1) {
          const plan = 600000 + ((g * 37) % 18) * 100000;
          out.push({
            id: \`e\${g}\`,
            division: div.name,
            unit: unit.name,
            team,
            employee: \`\${SURNAMES[g % SURNAMES.length]} \${g + 1}\`,
            plan,
            fact: Math.round(plan * 0.8),
            divPath: div.name,
            unitPath: [div.name, unit.name].join('/'),
            teamPath: [div.name, unit.name, team].join('/'),
          });
          g += 1;
        }
      }
    }
  }
  return out;
};

const DATA: readonly Row[] = buildRows();

type Filters = { employee: string; plan: string };
const CLEARED_FILTERS: Filters = { employee: '', plan: '' };

// Эмуляция бэка: поиск -> фильтры -> сортировка внутри команды -> срез страницы.
const selectPage = (
  all: readonly Row[],
  params: {
    query: string;
    filters: Filters;
    sort: readonly SortColumn[];
    page: number;
    perPage: number;
  },
): { pageRows: Row[]; total: number } => {
  const { query, filters, sort, page, perPage } = params;
  let data = [...all];

  // Глобальный поиск: строка ищется по тексту всей иерархии.
  const q = query.trim().toLowerCase();
  if (q) {
    data = data.filter((r) =>
      [r.employee, r.team, r.unit, r.division].some((v) =>
        v.toLowerCase().includes(q),
      ),
    );
  }

  // Колоночные фильтры: подстрока по сотруднику и минимум по плану.
  const emp = filters.employee.trim().toLowerCase();
  if (emp) data = data.filter((r) => r.employee.toLowerCase().includes(emp));
  const minPlan = Number(filters.plan);
  if (filters.plan.trim() !== '' && Number.isFinite(minPlan)) {
    data = data.filter((r) => r.plan >= minPlan);
  }

  // Сортировка ВНУТРИ команды: строки одной команды остаются соседними,
  // порядок блоков команд сохраняется — объединения не рассыпаются.
  const primary = sort[0];
  if (primary) {
    const dir = primary.direction === 'ASC' ? 1 : -1;
    const groups = new Map<string, Row[]>();
    data.forEach((r) => {
      const arr = groups.get(r.teamPath);
      if (arr) arr.push(r);
      else groups.set(r.teamPath, [r]);
    });
    groups.forEach((arr) =>
      arr.sort((a, b) => {
        const av = a[primary.columnKey as keyof Row];
        const bv = b[primary.columnKey as keyof Row];
        if (typeof av === 'number' && typeof bv === 'number') {
          return (av - bv) * dir;
        }
        return String(av).localeCompare(String(bv)) * dir;
      }),
    );
    data = Array.from(groups.values()).flat();
  }

  const total = data.length;
  const start = (page - 1) * perPage;
  return { pageRows: data.slice(start, start + perPage), total };
};

// Колонки иерархии без групповой шапки (мы их закрепляем), показатели — под ней.
const colDivision: ColumnConfig<Row> = {
  key: 'division',
  name: 'Дивизион',
  width: 190,
};
const colUnit: ColumnConfig<Row> = {
  key: 'unit',
  name: 'Управление',
  width: 210,
};
const colTeam: ColumnConfig<Row> = {
  key: 'team',
  name: 'Команда',
  width: 180,
  // Правка объединённой ячейки записывается во все строки блока,
  // и весь блок показывает новое имя.
  editingCell: { component: 'inputString' },
};
const colEmployee: ColumnConfig<Row> = {
  key: 'employee',
  name: 'Сотрудник',
  width: 220,
  sortingType: 'stringSort',
  searching: { valueInRow: (r) => r.employee },
  filtering: {
    component: 'input',
    filter: 'includes',
    keyInFilterState: 'employee',
    valueInRow: (r) => r.employee,
  },
};
const colPlan: ColumnConfig<Row> = {
  key: 'plan',
  name: 'План',
  width: 150,
  contentFormat: 'number',
  editingCell: { component: 'inputNumber' },
  sortingType: 'numberSort',
  filtering: {
    component: 'input',
    filter: 'includes',
    keyInFilterState: 'plan',
    valueInRow: (r) => r.plan,
  },
};
const colFact: ColumnConfig<Row> = {
  key: 'fact',
  name: 'Факт',
  width: 150,
  contentFormat: 'number',
  editingCell: { component: 'inputNumber' },
  sortingType: 'numberSort',
};

const columnConfig: ColumnOrColumnGroupConfig<Row>[] = [
  colDivision,
  colUnit,
  colTeam,
  colEmployee,
  {
    key: 'results',
    name: 'Результаты за квартал',
    children: [colPlan, colFact],
  },
];

export const Example = () => {
  // Полный «серверный» набор в стейте — чтобы поддержать редактирование.
  const [allRows, setAllRows] = useState<readonly Row[]>(DATA);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Filters>(CLEARED_FILTERS);
  const [sort, setSort] = useState<readonly SortColumn[]>([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(20);
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(
    new Set(),
  );
  // Снимок для отмены редактирования.
  const savedRowsRef = useRef<readonly Row[] | null>(null);

  // Любое изменение выборки возвращает на первую страницу.
  useEffect(() => {
    setPage(1);
  }, [query, filters, sort]);

  const { pageRows, total } = useMemo(
    () => selectPage(allRows, { query, filters, sort, page, perPage }),
    [allRows, query, filters, sort, page, perPage],
  );

  // Правки прилетают на ТЕКУЩУЮ страницу; вливаем их обратно в полный набор.
  const handleRowsChange = (updatedPage: readonly Row[]) => {
    const byId = new Map(updatedPage.map((r) => [r.id, r]));
    setAllRows((prev) => prev.map((r) => byId.get(r.id) ?? r));
  };

  return (
    <TableCanvas
      tableConfig={{
        containerStyle: { height: '78vh' },
        resizableColumn: true,
        fullScreenEnabled: true,
        rowMarkers: { startIndex: 1 },
        rowSize: { default: 'medium', showInControl: true },
        columnsGrouping: { squashEmptyCells: true },
        columnsControl: {
          enable: true,
          // Группы шапки по умолчанию отключают закрепление колонок,
          // явный pinning: true включает его обратно.
          pinning: true,
          pinnedDefault: ['division', 'unit', 'team', 'employee'],
        },
        // Объединение колонок-предков по ключу пути.
        mergeCells: {
          mergeByCellValues: [
            { colKey: 'division', value: (r) => r.divPath },
            { colKey: 'unit', value: (r) => r.unitPath },
            { colKey: 'team', value: (r) => r.teamPath },
          ],
        },
        // Ключ строки должен быть стабильным между страницами: по нему живут
        // выделение и возврат правок.
        selecting: {
          state: [selectedIds, setSelectedIds],
          rowKeyGetter: (r) => r.id,
          showDefault: true,
          showInControl: true,
        },
        editing: {
          emptyCellPlaceholder: true,
          rowKeyGetter: (r) => r.id,
          onRowsChange: handleRowsChange,
          onEnableEditing: (enable) => {
            savedRowsRef.current = allRows;
            enable();
          },
          onCancel: (disable) => {
            if (savedRowsRef.current) setAllRows(savedRowsRef.current);
            disable();
          },
          onSave: (disable) => {
            savedRowsRef.current = null;
            disable();
          },
        },
        // Поиск/сортировка/фильтрация/пагинация — manual: считает потребитель.
        searching: {
          enabled: true,
          manualSearching: true,
          showSearchBlock: true,
          placeholder: 'Поиск по сотруднику, команде',
          searchQueryState: [query, setQuery],
        },
        sorting: { state: [sort, setSort], manualSorting: true },
        filtering: {
          state: [filters, setFilters],
          manualFiltering: true,
          filtersInfo: {
            employee: { label: 'Сотрудник', clearedValue: '' },
            plan: { label: 'План (минимум)', clearedValue: '' },
          },
        },
        pagination: {
          count: total,
          perPage,
          value: page,
          responsiveSlots: true,
          onChangePageValue: (nextPage, scrollToTop) => {
            if (typeof nextPage === 'number') {
              setPage(nextPage);
              scrollToTop();
            }
          },
          onChange: (nextPage, nextPerPage, scrollToTop) => {
            // Смена «показывать по» возвращает на первую страницу, чтобы не
            // оказаться за пределами уменьшившегося числа страниц.
            if (typeof nextPerPage === 'number' && nextPerPage !== perPage) {
              setPerPage(nextPerPage);
              setPage(1);
            } else if (typeof nextPage === 'number') {
              setPage(nextPage);
            }
            scrollToTop();
          },
        },
      }}
      columnConfig={columnConfig}
      rows={pageRows}
    />
  );
};
`,V={name:`mergeByCellValues: пример с серверными данными`,...s({code:B,type:`code`,previewSource:`shown`}),render:()=>{let{pageRows:e,shared:t}=j(),n=[M,N,P,F,{key:`results`,name:`Результаты за квартал`,children:[{key:`sales`,name:`Продажи`,children:[I,L]},{key:`eff`,name:`Эффективность`,children:[R,z]}]}];return(0,h.jsxs)(`div`,{children:[(0,h.jsx)(f,{children:`Полный пример: страницы, поиск, сортировку и фильтры готовит «сервер» (здесь он эмулируется), таблица рисует полученную страницу и сливает колонки иерархии.`}),(0,h.jsx)(u,{tableConfig:{...t,columnsGrouping:{squashEmptyCells:!0},columnsControl:{enable:!0,pinning:!0,pinnedDefault:[`division`,`unit`,`team`,`employee`]}},columnConfig:n,rows:e})]})}},H=()=>{let[e,t]=(0,m.useState)(()=>new Set);return{selectedIds:e,setSelectedIds:t,commonConfig:{containerStyle:{height:`74vh`},resizableColumn:!0,fullScreenEnabled:!0,rowMarkers:{startIndex:1},rowSize:{default:`medium`,showInControl:!0},columnsGrouping:{squashEmptyCells:!0},columnsControl:{enable:!0}}}},U=(e,t,n)=>({key:e,name:t,width:n,contentFormat:`number`,editingCell:{component:`inputNumber`},sortingType:`numberSort`,searching:{valueInRow:t=>t[e]??0},filtering:{component:`input`,filter:`includes`,keyInFilterState:e,valueInRow:t=>t[e]??0}}),W=[{key:`division`,name:`Дивизион`,width:190,sortingType:`stringSort`},{key:`unit`,name:`Управление`,width:210,sortingType:`stringSort`},{key:`team`,name:`Команда`,width:170,sortingType:`stringSort`},{key:`employee`,name:`Сотрудник`,width:220,sortingType:`stringSort`,searching:{valueInRow:e=>e.employee??``},filtering:{component:`input`,filter:`includes`,keyInFilterState:`employee`,valueInRow:e=>e.employee??``}},{key:`results`,name:`Результаты за квартал`,children:[{key:`sales`,name:`Продажи`,children:[U(`plan`,`План`,150),U(`fact`,`Факт`,150)]},{key:`eff`,name:`Эффективность`,children:[U(`conversion`,`Конверсия, %`,175),U(`avgCheck`,`Средний чек`,185)]}]}],G=(e,t)=>e.map(e=>{if(e.subRows?.length)return{...e,subRows:G(e.subRows,t)};let n=t.get(e.id);return n?{...e,...n}:e}),K=[M,N,P,F,{key:`results`,name:`Результаты за квартал`,children:[{key:`sales`,name:`Продажи`,children:[I,L]},{key:`eff`,name:`Эффективность`,children:[R,z]}]}],q=`
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  type ColumnConfig,
  type SortColumn,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

// Узел дерева: узлы-предки несут своё поле (division/unit/team), листья — строки с показателями.
type Node = {
  id: string;
  division?: string;
  unit?: string;
  team?: string;
  employee?: string;
  plan?: number;
  fact?: number;
  subRows?: Node[];
};

const ORG = [
  {
    name: 'Розничный бизнес',
    units: [
      { name: 'Управление продаж', teams: ['Команда Север', 'Команда Юг'] },
      { name: 'Управление сервиса', teams: ['Команда Онлайн'] },
    ],
  },
  {
    name: 'Корпоративный бизнес',
    units: [
      { name: 'Управление КИБ', teams: ['Команда Крупные', 'Команда СМБ'] },
    ],
  },
];
const SURNAMES = ['Иванов', 'Петрова', 'Сидоров', 'Кузнецова', 'Смирнов'];

// Дерево «от бэка»: дивизион -> управление -> команда -> сотрудники (листья).
let g = 0;
const TREE: Node[] = ORG.map((div, di) => ({
  id: \`dv\${di}\`,
  division: div.name,
  subRows: div.units.map((unit, ui) => ({
    id: \`dv\${di}u\${ui}\`,
    unit: unit.name,
    subRows: unit.teams.map((teamName, ti) => ({
      id: \`dv\${di}u\${ui}t\${ti}\`,
      team: teamName,
      subRows: Array.from({ length: 12 }, () => {
        const plan = 600000 + ((g * 37) % 18) * 100000;
        const leaf: Node = {
          id: \`e\${g}\`,
          employee: \`\${SURNAMES[g % SURNAMES.length]} \${g + 1}\`,
          plan,
          fact: Math.round(plan * 0.8),
        };
        g += 1;
        return leaf;
      }),
    })),
  })),
}));

type Filters = { employee: string; plan: string; fact: string };
const CLEARED_FILTERS: Filters = { employee: '', plan: '', fact: '' };
const parseMin = (s: string): number | null => {
  const n = Number(s);
  return s.trim() !== '' && Number.isFinite(n) ? n : null;
};

// Поиск/фильтры/сортировка считаются по дереву: лист остаётся, если проходит
// поиск и фильтры; пустые ветки вырезаем. Сортировка показателей идёт внутри команды
// (блоки целые), сортировка колонок иерархии переставляет ветки уровня по имени.
const selectTreePage = (
  tree: readonly Node[],
  params: {
    query: string;
    filters: Filters;
    sort: readonly SortColumn[];
    page: number;
    perPage: number;
  },
): { pageTree: Node[]; totalDivisions: number } => {
  const { query, filters, sort, page, perPage } = params;
  const q = query.trim().toLowerCase();
  const primary = sort[0];
  const sortKey = primary?.columnKey;
  const dir = primary?.direction === 'ASC' ? 1 : -1;
  const measureKeys = ['employee', 'plan', 'fact'];
  const hierarchyKeys = ['division', 'unit', 'team'];
  const sortByMeasure = !!sortKey && measureKeys.includes(sortKey);
  const sortByHierarchy = !!sortKey && hierarchyKeys.includes(sortKey);

  const nodeName = (n: Node) => n.division ?? n.unit ?? n.team ?? '';

  const walk = (
    nodes: readonly Node[],
    anc: { division: string; unit: string; team: string },
  ): Node[] => {
    const out: Node[] = [];
    nodes.forEach((n) => {
      const nextAnc = {
        division: n.division ?? anc.division,
        unit: n.unit ?? anc.unit,
        team: n.team ?? anc.team,
      };
      const children = n.subRows ?? [];
      const childrenAreLeaves = children.length > 0 && !children[0]?.subRows;

      if (childrenAreLeaves) {
        // Уровень команды: отбираем листья по поиску и фильтрам.
        let leaves = children.filter((leaf) => {
          const text = [
            leaf.employee ?? '',
            nextAnc.division,
            nextAnc.unit,
            nextAnc.team,
            String(leaf.plan ?? ''),
            String(leaf.fact ?? ''),
          ]
            .join(' ')
            .toLowerCase();
          if (q && !text.includes(q)) return false;
          const emp = filters.employee.trim().toLowerCase();
          if (emp && !(leaf.employee ?? '').toLowerCase().includes(emp)) {
            return false;
          }
          const minPlan = parseMin(filters.plan);
          if (minPlan !== null && (leaf.plan ?? 0) < minPlan) return false;
          const minFact = parseMin(filters.fact);
          if (minFact !== null && (leaf.fact ?? 0) < minFact) return false;
          return true;
        });
        // Сортировка показателей: только внутри команды, порядок блоков не меняется.
        if (sortByMeasure) {
          leaves = [...leaves].sort((a, b) => {
            const av = a[sortKey as keyof Node];
            const bv = b[sortKey as keyof Node];
            if (typeof av === 'number' && typeof bv === 'number') {
              return (av - bv) * dir;
            }
            return String(av ?? '').localeCompare(String(bv ?? '')) * dir;
          });
        }
        if (!leaves.length) return;
        out.push({ ...n, subRows: leaves });
      } else if (children.length) {
        // Промежуточный уровень: сначала обрабатываем детей, пустые ветки гасим.
        const kept = walk(children, nextAnc);
        if (!kept.length) return;
        out.push({ ...n, subRows: kept });
      }
    });

    // Сортировка колонки иерархии: переставляем только тот уровень,
    if (sortByHierarchy) {
    // чьё поле выбрано для сортировки.
      const levelMatches =
        (sortKey === 'division' && out[0]?.division !== undefined) ||
        (sortKey === 'unit' && out[0]?.unit !== undefined) ||
        (sortKey === 'team' && out[0]?.team !== undefined);
      if (levelMatches) {
        out.sort((a, b) => nodeName(a).localeCompare(nodeName(b)) * dir);
      }
    }
    return out;
  };

  const filtered = walk(tree, { division: '', unit: '', team: '' });
  const totalDivisions = filtered.length;
  const start = (page - 1) * perPage;
  return { pageTree: filtered.slice(start, start + perPage), totalDivisions };
};

const columns: readonly ColumnConfig<Node>[] = [
  // Колонки иерархии: sortingType включает стрелку, по ней переставляем ветки.
  { key: 'division', name: 'Дивизион', width: 190, sortingType: 'stringSort' },
  { key: 'unit', name: 'Управление', width: 210, sortingType: 'stringSort' },
  { key: 'team', name: 'Команда', width: 170, sortingType: 'stringSort' },
  {
    key: 'employee',
    name: 'Сотрудник',
    width: 220,
    sortingType: 'stringSort',
    searching: { valueInRow: (r) => r.employee ?? '' },
    filtering: {
      component: 'input',
      filter: 'includes',
      keyInFilterState: 'employee',
      valueInRow: (r) => r.employee ?? '',
    },
  },
  {
    key: 'plan',
    name: 'План',
    width: 150,
    contentFormat: 'number',
    editingCell: { component: 'inputNumber' },
    sortingType: 'numberSort',
    filtering: {
      component: 'input',
      filter: 'includes',
      keyInFilterState: 'plan',
      valueInRow: (r) => r.plan ?? 0,
    },
  },
  {
    key: 'fact',
    name: 'Факт',
    width: 150,
    contentFormat: 'number',
    editingCell: { component: 'inputNumber' },
    sortingType: 'numberSort',
    filtering: {
      component: 'input',
      filter: 'includes',
      keyInFilterState: 'fact',
      valueInRow: (r) => r.fact ?? 0,
    },
  },
];

// Правки показателей листа записываем обратно в дерево, лист находим по id.
const updateTreeLeaves = (
  nodes: readonly Node[],
  byId: Map<string, Node>,
): Node[] =>
  nodes.map((n) => {
    if (n.subRows?.length) {
      return { ...n, subRows: updateTreeLeaves(n.subRows, byId) };
    }
    const upd = byId.get(n.id);
    return upd ? { ...n, ...upd } : n;
  });

export const Example = () => {
  const [tree, setTree] = useState<readonly Node[]>(TREE);
  // Снимок дерева для отмены редактирования.
  const beforeEditRef = useRef(tree);
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(
    new Set(),
  );
  // Поиск/сортировка/фильтры — manual, считаются по дереву в selectTreePage.
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Filters>(CLEARED_FILTERS);
  const [sort, setSort] = useState<readonly SortColumn[]>([]);
  // Пагинация по верхним блокам (дивизионам): потребитель владеет деревом и
  // отдаёт страницу целых поддеревьев — блоки не рвутся на границе страницы.
  // Единица «показывать по» — дивизион, поэтому список свой: perPageList.
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(1);

  // Любое изменение выборки возвращает на первую страницу.
  useEffect(() => {
    setPage(1);
  }, [query, filters, sort]);

  const { pageTree, totalDivisions } = useMemo(
    () => selectTreePage(tree, { query, filters, sort, page, perPage }),
    [tree, query, filters, sort, page, perPage],
  );

  return (
    <TableCanvas
      tableConfig={{
        containerStyle: { height: '74vh' },
        resizableColumn: true,
        fullScreenEnabled: true,
        rowMarkers: { startIndex: 1 },
        rowSize: { default: 'medium', showInControl: true },
        columnsControl: { enable: true },
        // Поиск/сортировка/фильтры — manual: считает потребитель по дереву.
        searching: {
          enabled: true,
          manualSearching: true,
          showSearchBlock: true,
          placeholder: 'Поиск по сотруднику, команде, сумме',
          searchQueryState: [query, setQuery],
        },
        sorting: { state: [sort, setSort], manualSorting: true },
        filtering: {
          state: [filters, setFilters],
          manualFiltering: true,
          filtersInfo: {
            employee: { label: 'Сотрудник', clearedValue: '' },
            plan: { label: 'План (минимум)', clearedValue: '' },
            fact: { label: 'Факт (минимум)', clearedValue: '' },
          },
        },
        pagination: {
          // count — число дивизионов после фильтра, а не число строк.
          count: totalDivisions,
          perPage,
          // Свой список «показывать по»: единица здесь — дивизион, а не строка.
          perPageList: [1, 2],
          value: page,
          responsiveSlots: true,
          onChangePageValue: (nextPage, scrollToTop) => {
            if (typeof nextPage === 'number') {
              setPage(nextPage);
              scrollToTop();
            }
          },
          onChange: (nextPage, nextPerPage, scrollToTop) => {
            if (typeof nextPerPage === 'number' && nextPerPage !== perPage) {
              setPerPage(nextPerPage);
              setPage(1);
            } else if (typeof nextPage === 'number') {
              setPage(nextPage);
            }
            scrollToTop();
          },
        },
        selecting: {
          state: [selectedIds, setSelectedIds],
          rowKeyGetter: (r) => r.id,
          showDefault: true,
          showInControl: true,
        },
        editing: {
          emptyCellPlaceholder: true,
          rowKeyGetter: (r) => r.id,
          onRowsChange: (updated) => {
            const byId = new Map(updated.map((r) => [r.id, r]));
            setTree((prev) => updateTreeLeaves(prev, byId));
          },
          onEnableEditing: (enable) => {
            beforeEditRef.current = tree;
            enable();
          },
          onCancel: (disable) => {
            setTree(beforeEditRef.current);
            disable();
          },
          onSave: (disable) => {
            disable();
          },
        },
        // Структуру задаёт дерево потребителя; колонки уровней сливаются по
        // границам групп, чекбокс и индекс — один на дивизион.
        subRows: {
          getSubRows: (row) => row?.subRows,
          rowKeyGetter: (row) => row.id,
          view: 'merged',
          mergedColumns: ['division', 'unit', 'team'],
        },
      }}
      columnConfig={columns}
      rows={pageTree as Node[]}
    />
  );
};
`,J={name:`subRows: дерево с пагинацией`,...s({code:q,type:`code`,previewSource:`shown`}),render:()=>{let{selectedIds:e,setSelectedIds:t,commonConfig:n}=H(),[r,i]=(0,m.useState)(S),a=(0,m.useRef)(r),[o,s]=(0,m.useState)(``),[c,l]=(0,m.useState)(w),[d,p]=(0,m.useState)([]),[g,_]=(0,m.useState)(1),[v,y]=(0,m.useState)(2);(0,m.useEffect)(()=>{_(1)},[o,c,d]);let{pageTree:b,totalDivisions:x}=(0,m.useMemo)(()=>A(r,{query:o,filters:c,sort:d,page:g,perPage:v}),[r,o,c,d,g,v]);return(0,h.jsxs)(`div`,{children:[(0,h.jsx)(f,{children:`Поиск, сортировка и фильтры включены и считаются на стороне примера: дерево фильтруется целиком, сортировка показателей идёт внутри команд, страницы — по оставшимся дивизионам.`}),(0,h.jsx)(u,{tableConfig:{...n,searching:{enabled:!0,manualSearching:!0,showSearchBlock:!0,placeholder:`Поиск по сотруднику, команде, сумме`,searchQueryState:[o,s]},sorting:{state:[d,p],manualSorting:!0},filtering:{state:[c,l],manualFiltering:!0,filtersInfo:{employee:{label:`Сотрудник`,clearedValue:``},plan:{label:`План (минимум)`,clearedValue:``},fact:{label:`Факт (минимум)`,clearedValue:``},conversion:{label:`Конверсия`,clearedValue:`Все`},avgCheck:{label:`Средний чек (минимум)`,clearedValue:``}}},pagination:{count:x,perPage:v,perPageList:[1,2,3],value:g,responsiveSlots:!0,onChangePageValue(e,t){typeof e==`number`&&(_(e),t())},onChange(e,t,n){typeof t==`number`&&t!==v?(y(t),_(1)):typeof e==`number`&&_(e),n()}},selecting:{state:[e,t],rowKeyGetter:e=>e.id,showDefault:!0,showInControl:!0},editing:{emptyCellPlaceholder:!0,rowKeyGetter:e=>e.id,onRowsChange:e=>{let t=new Map(e.map(e=>[e.id,e]));i(e=>G(e,t))},onEnableEditing:e=>{a.current=r,e()},onCancel:e=>{i(a.current),e()},onSave:e=>{e()}},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id,view:`merged`,mergedColumns:[`division`,`unit`,`team`]}},columnConfig:W,rows:b})]})}},Y=`
import { useRef, useState } from 'react';
import {
  type ColumnConfig,
  type SortColumn,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

// Плоские листья на входе, дерево строит сама таблица по groupByState.
type Row = {
  id: string;
  division: string;
  unit: string;
  team: string;
  employee: string;
  plan: number;
  fact: number;
};

const ORG = [
  {
    name: 'Розничный бизнес',
    units: [
      { name: 'Управление продаж', teams: ['Команда Север', 'Команда Юг'] },
      { name: 'Управление сервиса', teams: ['Команда Онлайн'] },
    ],
  },
  {
    name: 'Корпоративный бизнес',
    units: [
      { name: 'Управление КИБ', teams: ['Команда Крупные', 'Команда СМБ'] },
    ],
  },
];
const SURNAMES = ['Иванов', 'Петрова', 'Сидоров', 'Кузнецова', 'Смирнов'];

const buildRows = (): Row[] => {
  const out: Row[] = [];
  let g = 0;
  for (const div of ORG) {
    for (const unit of div.units) {
      for (const team of unit.teams) {
        for (let i = 0; i < 12; i += 1) {
          const plan = 600000 + ((g * 37) % 18) * 100000;
          out.push({
            id: \`e\${g}\`,
            division: div.name,
            unit: unit.name,
            team,
            employee: \`\${SURNAMES[g % SURNAMES.length]} \${g + 1}\`,
            plan,
            fact: Math.round(plan * 0.8),
          });
          g += 1;
        }
      }
    }
  }
  return out;
};

const DATA: readonly Row[] = buildRows();

// columnGroupLabel делает колонку доступной в селекторе группировки
// (кнопка groupButton).
const columns: readonly ColumnConfig<Row>[] = [
  {
    key: 'division',
    name: 'Дивизион',
    width: 190,
    rowsGrouping: { columnGroupLabel: 'Дивизион' },
  },
  {
    key: 'unit',
    name: 'Управление',
    width: 210,
    rowsGrouping: { columnGroupLabel: 'Управление' },
  },
  {
    key: 'team',
    name: 'Команда',
    width: 180,
    rowsGrouping: { columnGroupLabel: 'Команда' },
  },
  {
    key: 'employee',
    name: 'Сотрудник',
    width: 220,
    sortingType: 'stringSort',
    searching: { valueInRow: (r) => r.employee },
    filtering: {
      component: 'input',
      filter: 'includes',
      keyInFilterState: 'employee',
      valueInRow: (r) => r.employee,
    },
  },
  {
    key: 'plan',
    name: 'План',
    width: 150,
    contentFormat: 'number',
    editingCell: { component: 'inputNumber' },
    sortingType: 'numberSort',
    filtering: {
      component: 'input',
      filter: 'includes',
      keyInFilterState: 'plan',
      valueInRow: (r) => r.plan,
    },
  },
  {
    key: 'fact',
    name: 'Факт',
    width: 150,
    contentFormat: 'number',
    editingCell: { component: 'inputNumber' },
    sortingType: 'numberSort',
    filtering: {
      component: 'input',
      filter: 'includes',
      keyInFilterState: 'fact',
      valueInRow: (r) => r.fact,
    },
  },
];

export const Example = () => {
  const [rows, setRows] = useState<readonly Row[]>(DATA);
  // Снимок строк для отмены редактирования.
  const beforeEditRef = useRef(rows);
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(
    new Set(),
  );
  // Порядок ключей задаёт порядок уровней: сначала дивизион, внутри него
  // управление, внутри — команда.
  const groupByState = useState<string[]>(['division', 'unit', 'team']);
  const sortState = useState<readonly SortColumn[]>([]);
  // В стейте должен быть ключ каждого фильтра из колонок. Фильтр без своего
  // ключа получит пустое значение и может отсеять все строки.
  const filteringState = useState<{
    employee: string;
    plan: string;
    fact: string;
  }>({
    employee: '',
    plan: '',
    fact: '',
  });

  // Пагинации здесь нет: чтобы собрать группы, таблице нужны все строки сразу.
  return (
    <TableCanvas
      tableConfig={{
        containerStyle: { height: '74vh' },
        resizableColumn: true,
        fullScreenEnabled: true,
        rowMarkers: { startIndex: 1 },
        rowSize: { default: 'medium', showInControl: true },
        columnsControl: { enable: true },
        // Встроенные (не manual) поиск/сортировка/фильтры: считает сама таблица
        // на входных листьях до сборки групп.
        searching: {
          enabled: true,
          showSearchBlock: true,
          placeholder: 'Поиск по сотруднику, команде, сумме',
        },
        sorting: { state: sortState },
        filtering: {
          state: filteringState,
          filtersInfo: {
            employee: { label: 'Сотрудник', clearedValue: '' },
            plan: { label: 'План (минимум)', clearedValue: '' },
            fact: { label: 'Факт (минимум)', clearedValue: '' },
          },
        },
        selecting: {
          state: [selectedIds, setSelectedIds],
          rowKeyGetter: (r) => r.id,
          showDefault: true,
          showInControl: true,
        },
        editing: {
          emptyCellPlaceholder: true,
          rowKeyGetter: (r) => r.id,
          onRowsChange: (updated) => setRows(updated as Row[]),
          onEnableEditing: (enable) => {
            beforeEditRef.current = rows;
            enable();
          },
          onCancel: (disable) => {
            setRows(beforeEditRef.current);
            disable();
          },
          onSave: (disable) => {
            disable();
          },
        },
        rowsGrouping: {
          view: 'merged',
          groupByState,
          rowKeyGetter: (r) => r.id,
          // Селектор группировки в блоке управления: пользователь сам выбирает,
          // по каким колонкам группировать.
          groupButton: {},
          // Гасим сортировку у группирующих колонок, чтобы она не конфликтовала
          // с порядком групп.
          disableGroupColumnsSort: true,
        },
      }}
      columnConfig={columns}
      rows={rows as Row[]}
    />
  );
};
`,X={name:`rowsGrouping: группировка пользователем`,...s({code:Y,type:`code`,previewSource:`shown`}),render:()=>{let{selectedIds:e,setSelectedIds:t,commonConfig:n}=H(),[r,i]=(0,m.useState)(C),a=(0,m.useRef)(r),o=(0,m.useState)([`division`,`unit`,`team`]),s=(0,m.useState)([]),c=(0,m.useState)({...w});return(0,h.jsxs)(`div`,{children:[(0,h.jsx)(f,{children:`Встроенные поиск, сортировка и фильтры работают как обычно — данные фильтруются и сортируются до сборки групп; сортировка по группирующим колонкам отключена. Пагинации нет: чтобы собрать группы, таблице нужны все строки сразу.`}),(0,h.jsx)(u,{tableConfig:{...n,searching:{enabled:!0,showSearchBlock:!0,placeholder:`Поиск по сотруднику, команде, сумме`},sorting:{state:s},filtering:{state:c,filtersInfo:{employee:{label:`Сотрудник`,clearedValue:``},plan:{label:`План (минимум)`,clearedValue:``},fact:{label:`Факт (минимум)`,clearedValue:``},conversion:{label:`Конверсия`,clearedValue:`Все`},avgCheck:{label:`Средний чек (минимум)`,clearedValue:``}}},selecting:{state:[e,t],rowKeyGetter:e=>e.id,showDefault:!0,showInControl:!0},editing:{emptyCellPlaceholder:!0,rowKeyGetter:e=>e.id,onRowsChange:e=>i(e),onEnableEditing:e=>{a.current=r,e()},onCancel:e=>{i(a.current),e()},onSave:e=>{e()}},rowsGrouping:{view:`merged`,groupByState:o,rowKeyGetter:e=>e.id,groupButton:{},disableGroupColumnsSort:!0}},columnConfig:K,rows:r})]})}},Z=[`Showcase`,`SubRowsMerged`,`GroupingMerged`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'mergeByCellValues: пример с серверными данными',
  ...storySourceDoc({
    code: SHOWCASE_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    const {
      pageRows,
      shared
    } = useShowcase();

    // Колонки иерархии без групповой шапки (мы их закрепляем), показатели — под 3-уровневой шапкой
    // (Результаты -> Продажи -> План/Факт). Группы только над показателями, чтобы шапка
    // групп не пересекала границу закреплённой области.
    const columnConfig: ColumnOrColumnGroupConfig<LeafRow>[] = [colDivision, colUnit, colTeam, colEmployee, {
      key: 'results',
      name: 'Результаты за квартал',
      children: [{
        key: 'sales',
        name: 'Продажи',
        children: [colPlan, colFact]
      }, {
        key: 'eff',
        name: 'Эффективность',
        children: [colConversion, colAvgCheck]
      }]
    }];
    return <div>
        <StoryHint>
          Полный пример: страницы, поиск, сортировку и фильтры готовит «сервер»
          (здесь он эмулируется), таблица рисует полученную страницу и сливает
          колонки иерархии.
        </StoryHint>
        <TableCanvas tableConfig={{
        ...shared,
        columnsGrouping: {
          squashEmptyCells: true
        },
        columnsControl: {
          enable: true,
          // Группы шапки по умолчанию отключают закрепление — включаем явно.
          pinning: true,
          pinnedDefault: ['division', 'unit', 'team', 'employee']
        }
      }} columnConfig={columnConfig} rows={pageRows} />
      </div>;
  }
}`,...V.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'subRows: дерево с пагинацией',
  ...storySourceDoc({
    code: SUB_ROWS_MERGED_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    const {
      selectedIds,
      setSelectedIds,
      commonConfig
    } = useBuiltinFeatures();
    const [tree, setTree] = useState<readonly ShowcaseNode[]>(TREE);
    const beforeEditRef = useRef(tree);
    // Поиск, сортировка и фильтры — manual (как в плоской стори), но считаются по
    // дереву в selectTreePage.
    const [query, setQuery] = useState('');
    const [filters, setFilters] = useState<Filters>(CLEARED_FILTERS);
    const [sort, setSort] = useState<readonly SortColumn[]>([]);
    // Пагинация по верхним блокам (дивизионам): потребитель владеет деревом и
    // отдаёт страницу целых поддеревьев — блоки не рвутся на границе страницы.
    // Единица «показывать по» — дивизион, поэтому список свой: perPageList.
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(2);

    // Любое изменение выборки возвращает на первую страницу.
    useEffect(() => {
      setPage(1);
    }, [query, filters, sort]);
    const {
      pageTree,
      totalDivisions
    } = useMemo(() => selectTreePage(tree, {
      query,
      filters,
      sort,
      page,
      perPage
    }), [tree, query, filters, sort, page, perPage]);
    return <div>
        <StoryHint>
          Поиск, сортировка и фильтры включены и считаются на стороне примера:
          дерево фильтруется целиком, сортировка показателей идёт внутри команд,
          страницы — по оставшимся дивизионам.
        </StoryHint>
        <TableCanvas tableConfig={{
        ...commonConfig,
        searching: {
          enabled: true,
          manualSearching: true,
          showSearchBlock: true,
          placeholder: 'Поиск по сотруднику, команде, сумме',
          searchQueryState: [query, setQuery]
        },
        sorting: {
          state: [sort, setSort],
          manualSorting: true
        },
        filtering: {
          state: [filters, setFilters],
          manualFiltering: true,
          filtersInfo: {
            employee: {
              label: 'Сотрудник',
              clearedValue: ''
            },
            plan: {
              label: 'План (минимум)',
              clearedValue: ''
            },
            fact: {
              label: 'Факт (минимум)',
              clearedValue: ''
            },
            conversion: {
              label: 'Конверсия',
              clearedValue: 'Все'
            },
            avgCheck: {
              label: 'Средний чек (минимум)',
              clearedValue: ''
            }
          }
        },
        pagination: {
          count: totalDivisions,
          perPage,
          // Свой список «показывать по»: единица здесь — дивизион, а не строка.
          perPageList: [1, 2, 3],
          value: page,
          responsiveSlots: true,
          onChangePageValue(nextPage, scrollToTop) {
            if (typeof nextPage === 'number') {
              setPage(nextPage);
              scrollToTop();
            }
          },
          onChange(nextPage, nextPerPage, scrollToTop) {
            if (typeof nextPerPage === 'number' && nextPerPage !== perPage) {
              setPerPage(nextPerPage);
              setPage(1);
            } else if (typeof nextPage === 'number') {
              setPage(nextPage);
            }
            scrollToTop();
          }
        },
        selecting: {
          state: [selectedIds, setSelectedIds],
          rowKeyGetter: r => r.id,
          showDefault: true,
          showInControl: true
        },
        editing: {
          emptyCellPlaceholder: true,
          rowKeyGetter: r => r.id,
          onRowsChange: updated => {
            const byId = new Map(updated.map(r => [r.id, r]));
            setTree(prev => updateTreeLeaves(prev, byId));
          },
          onEnableEditing: enable => {
            beforeEditRef.current = tree;
            enable();
          },
          onCancel: disable => {
            setTree(beforeEditRef.current);
            disable();
          },
          onSave: disable => {
            disable();
          }
        },
        subRows: {
          getSubRows: row => row?.subRows,
          rowKeyGetter: row => row.id,
          view: 'merged',
          mergedColumns: ['division', 'unit', 'team']
        }
      }} columnConfig={NODE_COLUMNS} rows={pageTree as ShowcaseNode[]} />
      </div>;
  }
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'rowsGrouping: группировка пользователем',
  ...storySourceDoc({
    code: GROUPING_MERGED_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    const {
      selectedIds,
      setSelectedIds,
      commonConfig
    } = useBuiltinFeatures();
    const [rows, setRows] = useState<readonly LeafRow[]>(DATA);
    const beforeEditRef = useRef(rows);
    const groupByState = useState<string[]>(['division', 'unit', 'team']);
    const sortState = useState<readonly SortColumn[]>([]);
    // Ключи стейта обязаны покрывать все фильтры колонок: селект «Конверсия»
    // без своего ключа получил бы пустое значение и отсеял бы все строки.
    const filteringState = useState<Filters>({
      ...CLEARED_FILTERS
    });
    return <div>
        <StoryHint>
          Встроенные поиск, сортировка и фильтры работают как обычно — данные
          фильтруются и сортируются до сборки групп; сортировка по группирующим
          колонкам отключена. Пагинации нет: чтобы собрать группы, таблице нужны
          все строки сразу.
        </StoryHint>
        <TableCanvas tableConfig={{
        ...commonConfig,
        // Встроенные (не manual) поиск/сортировка/фильтры: считает сама
        // таблица на входных листьях ДО сборки групп.
        searching: {
          enabled: true,
          showSearchBlock: true,
          placeholder: 'Поиск по сотруднику, команде, сумме'
        },
        sorting: {
          state: sortState
        },
        filtering: {
          state: filteringState,
          filtersInfo: {
            employee: {
              label: 'Сотрудник',
              clearedValue: ''
            },
            plan: {
              label: 'План (минимум)',
              clearedValue: ''
            },
            fact: {
              label: 'Факт (минимум)',
              clearedValue: ''
            },
            conversion: {
              label: 'Конверсия',
              clearedValue: 'Все'
            },
            avgCheck: {
              label: 'Средний чек (минимум)',
              clearedValue: ''
            }
          }
        },
        selecting: {
          state: [selectedIds, setSelectedIds],
          rowKeyGetter: r => r.id,
          showDefault: true,
          showInControl: true
        },
        editing: {
          emptyCellPlaceholder: true,
          rowKeyGetter: r => r.id,
          onRowsChange: updated => setRows(updated as LeafRow[]),
          onEnableEditing: enable => {
            beforeEditRef.current = rows;
            enable();
          },
          onCancel: disable => {
            setRows(beforeEditRef.current);
            disable();
          },
          onSave: disable => {
            disable();
          }
        },
        rowsGrouping: {
          view: 'merged',
          groupByState,
          rowKeyGetter: r => r.id,
          // Селектор группировки в блоке управления: пользователь сам выбирает,
          // по каким колонкам группировать (Дивизион/Управление/Команда).
          groupButton: {},
          // Гасим сортировку у группирующих колонок, чтобы она не конфликтовала
          // с порядком групп.
          disableGroupColumnsSort: true
        }
      }} columnConfig={LEAF_COLUMNS} rows={rows as LeafRow[]} />
      </div>;
  }
}`,...X.parameters?.docs?.source}}}})))()}export{Q as a,p as i,V as n,J as r,X as t};