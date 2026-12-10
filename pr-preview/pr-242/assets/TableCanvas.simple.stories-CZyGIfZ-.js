import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{FV as o,Q4 as s,ZK as c,a1 as l}from"./@salutejs/plasma-icons-BrQbcQGo.js";import{n as u}from"./icons-CAAdzuyP.js";import{n as d,t as f}from"./storySourceDoc-CZAtbknf.js";import{n as p,t as m}from"./DocStoryTemplate-DtBX4fe7.js";import{i as h,n as g,r as _,t as v}from"./TableCanvas-BFtBXYpl.js";var y,b,x,S,C,w;function T(){return(T=e((()=>{i(),p(),f(),g(),h(),u(),y=t(n(),1),b=r(),x={title:`Локальные компоненты/TableCanvas/SimpleTable`,tags:[`!autodocs`],parameters:{docs:{page:m}}},S=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,C={...d({preCode:S,previewSource:`shown`}),name:`Simple Table`,render:()=>{let[e]=(0,y.useState)(a),[t,n]=(0,y.useState)(!0),r=(0,y.useState)({id:``,task:``,priority:`All`,issueType:[],complete:``,date:``,globalFilter:``}),i=(0,y.useCallback)(e=>e.hovered.rowHover?{bgCell:e.theme.bgHeader}:{},[]),u=(0,y.useMemo)(()=>[{key:`id`,name:`id`,themeOverride:i,renderHeaderCell:({theme:e})=>(0,b.jsxs)(v.Container,{direction:`row`,alignItems:`center`,gap:8,padding:{left:e.cellHorizontalPadding,right:e.cellHorizontalPadding},children:[(0,b.jsxs)(v.Container,{position:`relative`,children:[(0,b.jsx)(v.Icon,{icon:(0,b.jsx)(o,{})}),(0,b.jsx)(v.Icon,{position:`absolute`,top:-5,right:-5,icon:(0,b.jsx)(c,{color:`#d70101`,size:`xs`})})]}),(0,b.jsxs)(v.Container,{position:`relative`,children:[(0,b.jsx)(v.Icon,{icon:(0,b.jsx)(l,{})}),(0,b.jsx)(v.Icon,{position:`absolute`,top:-5,right:-5,icon:(0,b.jsx)(c,{color:`#d70101`,size:`xs`})})]})]}),renderCell:({theme:e})=>(0,b.jsxs)(v.Container,{direction:`row`,alignItems:`center`,justifyContent:`space-between`,gap:8,padding:{left:e.cellHorizontalPadding,right:e.cellHorizontalPadding},children:[(0,b.jsxs)(v.Container,{position:`relative`,children:[(0,b.jsx)(v.Icon,{icon:(0,b.jsx)(o,{})}),(0,b.jsx)(v.Icon,{position:`absolute`,top:-5,right:-5,icon:(0,b.jsx)(c,{color:`#d70101`,size:`xs`})})]}),(0,b.jsxs)(v.Container,{position:`relative`,children:[(0,b.jsx)(v.Icon,{icon:(0,b.jsx)(l,{})}),(0,b.jsx)(v.Icon,{position:`absolute`,top:-5,right:-5,icon:(0,b.jsx)(c,{color:`#d70101`,size:`xs`})})]})]})},{key:`task`,name:`Title`,themeOverride:i,minWidth:200,width:250,renderCell:({row:e,theme:t})=>(0,b.jsxs)(v.Container,{direction:`row`,alignItems:`center`,justifyContent:`space-between`,gap:8,wrap:`wrap`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},style:{width:`100%`},children:[(0,b.jsxs)(v.Container,{direction:`column`,gap:2,children:[(0,b.jsx)(v.Text,{font:t.baseFontStyle,color:t.accentFg,style:{flexGrow:1},children:e.task??`—`}),(0,b.jsx)(v.Text,{font:t.baseFontStyle,color:t.textHeader,style:{flexGrow:1},children:e.priority??`—`})]}),(0,b.jsx)(v.Button,{portalHoverEnabled:!0,variant:`secondary`,onClick:()=>console.log(`Подробнее по сотруднику`,e.complete),children:`Подробнее`})]})},{key:`priority`,name:`Priority`,sortingType:`stringSort`,themeOverride:i,filtering:{component:`select`,selectOptions:{type:`constant`,options:[{value:`All`,text:`All`},{value:`High`,text:`High`},{value:`Critical`,text:`Critical`},{value:`Medium`,text:`Medium`},{value:`Low`,text:`Low`}]},keyInFilterState:`priority`,valueInRow:e=>e.priority,filter:{typeOfValue:`single`,filteringType:(e,t)=>e===`All`||t===e}}},{key:`issueType`,name:`Issue Type`,themeOverride:i,filtering:{component:`input`,filter:`includes`,valueInRow:e=>`${e.task} ${e.id}`,keyInFilterState:`task`}},{key:`complete`,name:`% Complete`,themeOverride:i}],[i]),d=(0,y.useState)([]);return(0,b.jsx)(_,{tableConfig:{containerStyle:{height:`60vh`},rowSize:{default:`big`,showInControl:!0},highlightActiveType:`row`,fullScreenEnabled:!0,controlBlock:{customFeatures:[{value:`favorite`,label:`Удалить из избранного`,Icon:s,onClick:()=>{},mandatory:!0,details:{type:`switch`,label:`В избранном`,checked:t,onChange:e=>n(e.target.checked)}}]},filtering:{state:r,filtersInfo:{id:{label:`id`,clearedValue:``},task:{label:`task`,clearedValue:``},priority:{label:`Some Label`,clearedValue:`All`},issueType:{label:`issueType`,clearedValue:[]},complete:{label:`complete`,clearedValue:``},date:{label:`Дата`,clearedValue:``},globalFilter:{label:`Global filter`,clearedValue:``}}},sorting:{state:d}},columnConfig:u,rows:e})}},w=[`SimpleTable`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Simple Table',
  render: () => {
    const [rows] = useState(createRows);
    const [isFavorite, setIsFavorite] = useState(true);
    const filteringStateAndSetter = useState({
      id: '',
      task: '',
      priority: 'All',
      issueType: [],
      complete: '',
      date: '',
      globalFilter: ''
    });
    const themeOverride = useCallback<NonNullable<ColumnConfig<Row>['themeOverride']>>(cellInfo => {
      if (cellInfo.hovered.rowHover) {
        return {
          bgCell: cellInfo.theme.bgHeader
        };
      }
      return {};
    }, []);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'id',
      themeOverride,
      renderHeaderCell: ({
        theme
      }) => <Canvas.Container direction="row" alignItems="center" gap={8} padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }}>
              <Canvas.Container position="relative">
                <Canvas.Icon icon={<IconChevronCircleDownFill />} />
                <Canvas.Icon position="absolute" top={-5} right={-5} icon={<IconBrightness0Fill color="#d70101" size="xs" />} />
              </Canvas.Container>
              <Canvas.Container position="relative">
                <Canvas.Icon icon={<IconAddOutline />} />
                <Canvas.Icon position="absolute" top={-5} right={-5} icon={<IconBrightness0Fill color="#d70101" size="xs" />} />
              </Canvas.Container>
            </Canvas.Container>,
      renderCell: ({
        theme
      }) => <Canvas.Container direction="row" alignItems="center" justifyContent="space-between" gap={8} padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }}>
              <Canvas.Container position="relative">
                <Canvas.Icon icon={<IconChevronCircleDownFill />} />
                <Canvas.Icon position="absolute" top={-5} right={-5} icon={<IconBrightness0Fill color="#d70101" size="xs" />} />
              </Canvas.Container>
              <Canvas.Container position="relative">
                <Canvas.Icon icon={<IconAddOutline />} />
                <Canvas.Icon position="absolute" top={-5} right={-5} icon={<IconBrightness0Fill color="#d70101" size="xs" />} />
              </Canvas.Container>
            </Canvas.Container>
    }, {
      key: 'task',
      name: 'Title',
      themeOverride,
      minWidth: 200,
      width: 250,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container direction="row" alignItems="center" justifyContent="space-between" gap={8} wrap="wrap" padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }} style={{
        width: '100%'
      }}>
              <Canvas.Container direction="column" gap={2}>
                <Canvas.Text font={theme.baseFontStyle} color={theme.accentFg} style={{
            flexGrow: 1
          }}>
                  {row.task ?? '—'}
                </Canvas.Text>
                <Canvas.Text font={theme.baseFontStyle} color={theme.textHeader} style={{
            flexGrow: 1
          }}>
                  {row.priority ?? '—'}
                </Canvas.Text>
              </Canvas.Container>
              <Canvas.Button portalHoverEnabled variant="secondary" onClick={() =>
        // eslint-disable-next-line no-console
        console.log('Подробнее по сотруднику', row.complete)}>
                Подробнее
              </Canvas.Button>
            </Canvas.Container>
    }, {
      key: 'priority',
      name: 'Priority',
      sortingType: 'stringSort',
      themeOverride,
      filtering: {
        component: 'select',
        selectOptions: {
          type: 'constant',
          options: [{
            value: 'All',
            text: 'All'
          }, {
            value: 'High',
            text: 'High'
          }, {
            value: 'Critical',
            text: 'Critical'
          }, {
            value: 'Medium',
            text: 'Medium'
          }, {
            value: 'Low',
            text: 'Low'
          }]
        },
        keyInFilterState: 'priority',
        valueInRow: r => r.priority,
        filter: {
          typeOfValue: 'single',
          filteringType: (fv, rv) => fv !== 'All' ? rv === fv : true
        }
      }
    }, {
      key: 'issueType',
      name: 'Issue Type',
      themeOverride,
      filtering: {
        component: 'input',
        filter: 'includes',
        valueInRow: r => \`\${r.task} \${r.id}\`,
        keyInFilterState: 'task'
      }
    }, {
      key: 'complete',
      name: '% Complete',
      themeOverride
    }], [themeOverride]);
    const sortingStateAndSetter = useState<readonly SortColumn[]>([]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      rowSize: {
        default: 'big',
        showInControl: true
      },
      highlightActiveType: 'row',
      fullScreenEnabled: true,
      controlBlock: {
        customFeatures: [
        // Обязательная кастомная фича
        {
          value: 'favorite',
          label: 'Удалить из избранного',
          Icon: IconStar,
          onClick: () => {},
          mandatory: true,
          details: {
            type: 'switch',
            label: 'В избранном',
            checked: isFavorite,
            onChange: e => setIsFavorite(e.target.checked)
          }
        }]
      },
      filtering: {
        state: filteringStateAndSetter,
        filtersInfo: {
          id: {
            label: 'id',
            clearedValue: ''
          },
          task: {
            label: 'task',
            clearedValue: ''
          },
          priority: {
            label: 'Some Label',
            clearedValue: 'All'
          },
          issueType: {
            label: 'issueType',
            clearedValue: []
          },
          complete: {
            label: 'complete',
            clearedValue: ''
          },
          date: {
            label: 'Дата',
            clearedValue: ''
          },
          globalFilter: {
            label: 'Global filter',
            clearedValue: ''
          }
        }
      },
      sorting: {
        state: sortingStateAndSetter
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as SimpleTable,w as __namedExportsOrder,x as default};