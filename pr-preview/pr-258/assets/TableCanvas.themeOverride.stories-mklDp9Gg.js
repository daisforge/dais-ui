import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o,s}from"./tableData-DMob1pHF.js";import{n as c,t as l}from"./DocStoryTemplate-pxEygnhi.js";import{i as u,n as d,r as f,t as p}from"./TableCanvas-B3kS85Px.js";var m=n({ThemeOverrideBgAndCustomRender:()=>S,ThemeOverrideBgCell:()=>v,ThemeOverrideCustomRenderNoPadding:()=>b,ThemeOverridePadding:()=>y,ThemeOverrideSubRowsLvl:()=>x,__namedExportsOrder:()=>C,default:()=>_}),h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{a(),c(),d(),u(),h=t(r(),1),g=i(),_={title:`Локальные компоненты/TableCanvas/Theme Override`,parameters:{docs:{page:l}},tags:[`!autodocs`]},v={name:`Переопределение фона ячейки (bgCell)`,render:()=>{let[e]=(0,h.useState)(()=>o(0,10)),t=(0,h.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Задача`,themeOverride:({row:e})=>{if(Number(e.id)%2==0)return{bgCell:`rgba(46, 170, 220, 0.15)`}}},{key:`priority`,name:`Приоритет`},{key:`developer`,name:`Разработчик`}],[]);return(0,g.jsx)(f,{tableConfig:{containerStyle:{height:`400px`},rowSize:{default:`medium`,showInControl:!1}},columnConfig:t,rows:e})}},y={name:`Переопределение паддингов ячейки`,render:()=>{let[e]=(0,h.useState)(()=>o(0,10)),t=(0,h.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Задача (padding 32px)`,themeOverride:()=>({cellHorizontalPadding:32})},{key:`priority`,name:`Приоритет (стандартный)`},{key:`developer`,name:`Разработчик (padding 4px)`,themeOverride:()=>({cellHorizontalPadding:4})}],[]);return(0,g.jsx)(f,{tableConfig:{containerStyle:{height:`400px`},rowSize:{default:`medium`,showInControl:!1}},columnConfig:t,rows:e})}},b={name:`Кастомный renderCell без лишних паддингов`,render:()=>{let[e]=(0,h.useState)(()=>o(0,10)),t=({column:e,row:t,theme:n})=>{let r=String(t[e.key]??``);return(0,g.jsx)(p.Container,{padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},alignItems:`center`,children:(0,g.jsx)(p.Text,{children:r})})},n=(0,h.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Задача (дефолт)`},{key:`priority`,name:`Приоритет (renderCell)`,renderCell:t},{key:`developer`,name:`Разработчик (дефолт)`}],[]);return(0,g.jsx)(f,{tableConfig:{containerStyle:{height:`400px`},rowSize:{default:`small`,showInControl:!0}},columnConfig:n,rows:e})}},x={name:`Subrows: переопределение по уровню (lvl)`,render:()=>{let[e]=(0,h.useState)(()=>s()),t=(0,h.useMemo)(()=>[{key:`block`,name:`Блок / Трайб / Продукт`,subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return`block`;case 1:return`tribe`;case 2:return`product`;default:return`block`}},isColumnWithArrow:!0},themeOverride:(e,t)=>{if(t===1)return{bgCell:`rgba(46, 170, 220, 0.12)`};if(t===2)return{bgCell:`rgba(255, 170, 60, 0.18)`}}},{key:`q1`,name:`Q1 (padding override 64 — применяется на всех уровнях)`,contentFormat:`number`,subRow:{parentKeyAsDefault:!0},themeOverride:(e,t)=>({bgCell:t===0?`rgba(120, 200, 120, 0.12)`:t===1?`rgba(120, 200, 120, 0.20)`:`rgba(120, 200, 120, 0.30)`,cellHorizontalPadding:64})},{key:`q2`,name:`Q2`,contentFormat:`number`,subRow:{keyOfColumnInSubRow:`q2`}}],[]);return(0,g.jsx)(f,{tableConfig:{containerStyle:{height:`500px`},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},rowSize:{default:`medium`,showInControl:!1}},columnConfig:t,rows:e})}},S={name:`Фон + кастомный renderCell`,render:()=>{let[e]=(0,h.useState)(()=>o(0,10)),t=(0,h.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Задача`,themeOverride:({row:e})=>{let t=Number(e.id);if(t%3==0)return{bgCell:`rgba(255, 100, 100, 0.15)`};if(t%3==1)return{bgCell:`rgba(100, 255, 100, 0.15)`}},renderCell:({column:e,row:t,theme:n})=>{let r=String(t[e.key]??``);return(0,g.jsx)(p.Container,{padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},alignItems:`center`,children:(0,g.jsx)(p.Badge,{view:`accent`,text:r})})}},{key:`priority`,name:`Приоритет`}],[]);return(0,g.jsx)(f,{tableConfig:{containerStyle:{height:`400px`},rowSize:{default:`medium`,showInControl:!1}},columnConfig:t,rows:e})}},C=[`ThemeOverrideBgCell`,`ThemeOverridePadding`,`ThemeOverrideCustomRenderNoPadding`,`ThemeOverrideSubRowsLvl`,`ThemeOverrideBgAndCustomRender`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Переопределение фона ячейки (bgCell)',
  render: () => {
    const [rows] = useState<Row[]>(() => createRows(0, 10));
    const columnConfig = useMemo((): ColumnConfig<Row>[] => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Задача',
      themeOverride: ({
        row
      }) => {
        const id = Number(row.id);
        if (id % 2 === 0) {
          return {
            bgCell: 'rgba(46, 170, 220, 0.15)'
          };
        }
        return undefined;
      }
    }, {
      key: 'priority',
      name: 'Приоритет'
    }, {
      key: 'developer',
      name: 'Разработчик'
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '400px'
      },
      rowSize: {
        default: 'medium',
        showInControl: false
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Переопределение паддингов ячейки',
  render: () => {
    const [rows] = useState<Row[]>(() => createRows(0, 10));
    const columnConfig = useMemo((): ColumnConfig<Row>[] => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Задача (padding 32px)',
      themeOverride: () => ({
        cellHorizontalPadding: 32
      })
    }, {
      key: 'priority',
      name: 'Приоритет (стандартный)'
    }, {
      key: 'developer',
      name: 'Разработчик (padding 4px)',
      themeOverride: () => ({
        cellHorizontalPadding: 4
      })
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '400px'
      },
      rowSize: {
        default: 'medium',
        showInControl: false
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Кастомный renderCell без лишних паддингов',
  render: () => {
    const [rows] = useState<Row[]>(() => createRows(0, 10));
    const render: ColumnConfig<Row>['renderCell'] = ({
      column,
      row,
      theme
    }) => {
      const value = String(row[column.key as keyof Row] ?? '');
      return <Canvas.Container padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }} alignItems="center">
          <Canvas.Text>{value}</Canvas.Text>
        </Canvas.Container>;
    };
    const columnConfig = useMemo((): ColumnConfig<Row>[] => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Задача (дефолт)'
    }, {
      key: 'priority',
      name: 'Приоритет (renderCell)',
      renderCell: render
    }, {
      key: 'developer',
      name: 'Разработчик (дефолт)'
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '400px'
      },
      rowSize: {
        default: 'small',
        showInControl: true
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Subrows: переопределение по уровню (lvl)',
  render: () => {
    const [rows] = useState(() => createRowsTree());
    const columnConfig = useMemo((): ColumnConfig<TreeRow>[] => [{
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
        isColumnWithArrow: true
      },
      // На tree-колонке левый край считается формулой: padding + offset шеврона + offset по lvl.
      themeOverride: (_cellInfo, lvl) => {
        if (lvl === 1) return {
          bgCell: 'rgba(46, 170, 220, 0.12)'
        };
        if (lvl === 2) return {
          bgCell: 'rgba(255, 170, 60, 0.18)'
        };
        return undefined;
      }
    }, {
      key: 'q1',
      name: 'Q1 (padding override 64 — применяется на всех уровнях)',
      contentFormat: 'number',
      subRow: {
        parentKeyAsDefault: true
      },
      // На обычной колонке padding применяется ровно на всех уровнях.
      themeOverride: (_cellInfo, lvl) => ({
        bgCell: lvl === 0 ? 'rgba(120, 200, 120, 0.12)' : lvl === 1 ? 'rgba(120, 200, 120, 0.20)' : 'rgba(120, 200, 120, 0.30)',
        cellHorizontalPadding: 64
      })
    }, {
      key: 'q2',
      name: 'Q2',
      contentFormat: 'number',
      subRow: {
        keyOfColumnInSubRow: 'q2'
      }
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '500px'
      },
      subRows: {
        getSubRows: row => row?.subRows,
        rowKeyGetter: row => row.id
      },
      rowSize: {
        default: 'medium',
        showInControl: false
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Фон + кастомный renderCell',
  render: () => {
    const [rows] = useState<Row[]>(() => createRows(0, 10));
    const columnConfig = useMemo((): ColumnConfig<Row>[] => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Задача',
      themeOverride: ({
        row
      }) => {
        const id = Number(row.id);
        if (id % 3 === 0) {
          return {
            bgCell: 'rgba(255, 100, 100, 0.15)'
          };
        }
        if (id % 3 === 1) {
          return {
            bgCell: 'rgba(100, 255, 100, 0.15)'
          };
        }
        return undefined;
      },
      renderCell: ({
        column,
        row,
        theme
      }) => {
        const value = String(row[column.key as keyof Row] ?? '');
        return <Canvas.Container padding={{
          left: theme.cellHorizontalPadding,
          right: theme.cellHorizontalPadding
        }} alignItems="center">
                <Canvas.Badge view="accent" text={value} />
              </Canvas.Container>;
      }
    }, {
      key: 'priority',
      name: 'Приоритет'
    }], []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '400px'
      },
      rowSize: {
        default: 'medium',
        showInControl: false
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...S.parameters?.docs?.source}}}})))()}export{w as n,m as t};