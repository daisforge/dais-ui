import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{Ot as s,kt as c}from"./@salutejs/sdds-finai-B3psDhW-.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-ChMYwOjz.js";import{i as p,r as m}from"./TableCanvas-RDaTgdsf.js";var h=n({GroupHeaderRowHeight:()=>C,Playground:()=>S,__namedExportsOrder:()=>w,default:()=>v}),g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{a(),d(),u(),c(),p(),g=t(r(),1),_=i(),v={title:`Локальные компоненты/TableCanvas/HeaderRowHeight`,tags:[`!autodocs`],parameters:{docs:{page:f}}},y=`
import {
  ColumnOrColumnGroupConfig,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';
`,b=o(0,40),x=[{key:`id`,name:`ID`,width:90},{key:`metrics`,name:`Показатели`,children:[{key:`work`,name:`Работа`,children:[{key:`task`,name:`Задача`,width:180},{key:`priority`,name:`Приоритет`,width:140}]},{key:`progress`,name:`Прогресс`,children:[{key:`developer`,name:`Исполнитель`,width:160},{key:`complete`,name:`% Готовности`,width:140}]}]}],S={...l({preCode:y,previewSource:`shown`,type:`code`}),name:`Высота шапки (3 уровня)`,render:()=>{let[e,t]=(0,g.useState)(33),n=(0,g.useMemo)(()=>e*3,[e]);return(0,_.jsxs)(`div`,{children:[(0,_.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:16,marginBottom:16,maxWidth:520},children:[(0,_.jsx)(`div`,{style:{flex:1},children:(0,_.jsx)(s,{value:e,onChange:t,min:24,max:96,step:1})}),(0,_.jsxs)(`span`,{style:{whiteSpace:`nowrap`},children:[`headerRowHeight: `,e,`px`]}),(0,_.jsxs)(`span`,{style:{whiteSpace:`nowrap`,opacity:.7},children:[`итог: `,e,` × `,3,` = `,n,`px`]})]}),(0,_.jsx)(m,{tableConfig:{containerStyle:{height:420},headerRowHeight:e},columnConfig:x,rows:b})]})}},C={...l({preCode:y,previewSource:`shown`,type:`code`}),name:`Своя высота групповых заголовков (groupHeaderRowHeight)`,render:()=>{let[e,t]=(0,g.useState)(56),[n,r]=(0,g.useState)(28),i=e+n*2;return(0,_.jsxs)(`div`,{children:[(0,_.jsxs)(`div`,{style:{maxWidth:360,marginBottom:16},children:[(0,_.jsxs)(`div`,{children:[`headerRowHeight (листовой ряд): `,e,`px`]}),(0,_.jsx)(s,{value:e,onChange:t,min:24,max:96,step:1}),(0,_.jsxs)(`div`,{style:{marginTop:12},children:[`groupHeaderRowHeight (каждый уровень групп): `,n,`px`]}),(0,_.jsx)(s,{value:n,onChange:r,min:20,max:96,step:1})]}),(0,_.jsxs)(`p`,{style:{opacity:.7,marginBottom:12},children:[`итог: `,e,` + `,n,` × `,2,` =`,` `,i,`px`]}),(0,_.jsx)(m,{tableConfig:{containerStyle:{height:420},headerRowHeight:e,groupHeaderRowHeight:n},columnConfig:x,rows:b})]})}},w=[`Playground`,`GroupHeaderRowHeight`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown',
    type: 'code'
  }),
  name: 'Высота шапки (3 уровня)',
  render: () => {
    const [headerRowHeight, setHeaderRowHeight] = useState<number>(33);

    // 2 уровня групп + листовой ряд => всего 3 уровня.
    const levels = 3;
    const total = useMemo(() => headerRowHeight * levels, [headerRowHeight]);
    return <div>
        <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        marginBottom: 16,
        maxWidth: 520
      }}>
          <div style={{
          flex: 1
        }}>
            <Slider value={headerRowHeight} onChange={setHeaderRowHeight} min={24} max={96} step={1} />
          </div>
          <span style={{
          whiteSpace: 'nowrap'
        }}>
            headerRowHeight: {headerRowHeight}px
          </span>
          <span style={{
          whiteSpace: 'nowrap',
          opacity: 0.7
        }}>
            итог: {headerRowHeight} × {levels} = {total}px
          </span>
        </div>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: 420
        },
        headerRowHeight
      }} columnConfig={threeLevelColumns} rows={rows} />
      </div>;
  }
}`,...S.parameters?.docs?.source},description:{story:`Ползунок динамически меняет \`tableConfig.headerRowHeight\` на
объединённой шапке в 3 уровня (2 уровня групп + листовой ряд). Значение
применяется к каждому уровню одновременно, поэтому итоговая высота шапки
равна headerRowHeight * (1 + число уровней групп).`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown',
    type: 'code'
  }),
  name: 'Своя высота групповых заголовков (groupHeaderRowHeight)',
  render: () => {
    const [headerRowHeight, setHeaderRowHeight] = useState<number>(56);
    const [groupHeaderRowHeight, setGroupHeaderRowHeight] = useState<number>(28);

    // 2 уровня групп над листовым рядом.
    const groupLevels = 2;
    const total = headerRowHeight + groupHeaderRowHeight * groupLevels;
    return <div>
        <div style={{
        maxWidth: 360,
        marginBottom: 16
      }}>
          <div>headerRowHeight (листовой ряд): {headerRowHeight}px</div>
          <Slider value={headerRowHeight} onChange={setHeaderRowHeight} min={24} max={96} step={1} />
          <div style={{
          marginTop: 12
        }}>
            groupHeaderRowHeight (каждый уровень групп): {groupHeaderRowHeight}
            px
          </div>
          <Slider value={groupHeaderRowHeight} onChange={setGroupHeaderRowHeight} min={20} max={96} step={1} />
        </div>
        <p style={{
        opacity: 0.7,
        marginBottom: 12
      }}>
          итог: {headerRowHeight} + {groupHeaderRowHeight} × {groupLevels} ={' '}
          {total}px
        </p>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: 420
        },
        headerRowHeight,
        groupHeaderRowHeight
      }} columnConfig={threeLevelColumns} rows={rows} />
      </div>;
  }
}`,...C.parameters?.docs?.source},description:{story:`\`tableConfig.groupHeaderRowHeight\` задаёт высоту уровней объединённых заголовков
отдельно от листового ряда: нижний ряд можно сделать выше (например, под перенос
названий колонок), а группы над ним оставить компактными.`,...C.parameters?.docs?.description}}}})))()}export{T as n,h as t};