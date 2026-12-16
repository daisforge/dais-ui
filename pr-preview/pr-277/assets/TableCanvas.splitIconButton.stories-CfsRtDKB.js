import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{Q4 as s,qP as c,tm as l}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as u}from"./icons-Wyrb_c0k.js";import{di as d,ui as f}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as p,t as m}from"./storySourceDoc-CZAtbknf.js";import{F as h,P as g,i as _,r as v}from"./TableCanvas-BcULSkLV.js";var y=n({AsCustomFeatures:()=>T,__namedExportsOrder:()=>E,default:()=>S}),b,x,S,C,w,T,E;function D(){return(D=e((()=>{a(),m(),h(),_(),u(),d(),b=t(r(),1),x=i(),S={title:`Локальные компоненты/TableCanvas/ControlBlock/SplitIconButton`,tags:[`!autodocs`]},C=`import {
  ColumnConfig,
  SplitIconButton,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';`,w=()=>(0,x.jsx)(g,{icon:(0,x.jsx)(l,{size:`s`}),chevronSize:`xs`,size:`m`,onIconClick:()=>alert(`Скопировать`),onChevronClick:()=>alert(`Дополнительно`)}),T={...p({preCode:C,previewSource:`shown`}),name:`SplitIconButton как кастомные фичи ControlBlock`,render:()=>{let[e]=(0,b.useState)(o),t=(0,b.useMemo)(()=>[{key:`id`,name:`ID`,resizable:!0},{key:`task`,name:`Task`,resizable:!0},{key:`priority`,name:`Priority`,resizable:!0},{key:`developer`,name:`Developer`,resizable:!0}],[]),[n,r]=(0,b.useState)(`important`),i=[{value:`important`,label:`Важное`},{value:`urgent`,label:`Срочное`},{value:`later`,label:`На потом`}],a=e=>({contentLeft:(0,x.jsx)(`span`,{style:{display:`inline-flex`,visibility:n===e?`visible`:`hidden`},children:(0,x.jsx)(c,{size:`s`,color:f.textInfo})})}),u=i.map(e=>({...e,...a(e.value)})),[d,p]=(0,b.useState)(`csv`),m=[{value:`csv`,label:`CSV`},{value:`xlsx`,label:`Excel`},{value:`pdf`,label:`PDF`}];return(0,x.jsx)(v,{tableConfig:{containerStyle:{height:`60vh`},fullScreenEnabled:!0,rowSize:{default:`big`,showInControl:!0},searching:{enabled:!0},controlBlock:{show:!0,size:`m`,customFeatures:[{value:`label`,CustomIconRender:()=>(0,x.jsx)(g,{icon:(0,x.jsx)(s,{size:`s`}),chevronSize:`xs`,size:`m`,items:u,onItemSelect:e=>r(String(e.value)),onIconClick:()=>alert(`Клик по иконке метки`)}),canBeCompressedInToolsMenu:!0,details:{type:`select`,label:`Метка`,value:n,options:u,onChange:r,icon:()=>(0,x.jsx)(s,{size:`s`})}},{value:`export`,CustomIconRender:()=>(0,x.jsx)(g,{icon:(0,x.jsx)(l,{size:`s`}),chevronSize:`xs`,size:`m`,items:m,onItemSelect:e=>p(String(e.value)),onIconClick:()=>alert(`Клик по иконке экспорта`)}),canBeCompressedInToolsMenu:!0,details:{type:`select`,label:`Экспорт`,value:d,options:m,onChange:p,icon:()=>(0,x.jsx)(l,{size:`s`})}},{value:`copy`,CustomIconRender:w}]}},columnConfig:t,rows:e})}},E=[`AsCustomFeatures`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'SplitIconButton как кастомные фичи ControlBlock',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      resizable: true
    }, {
      key: 'task',
      name: 'Task',
      resizable: true
    }, {
      key: 'priority',
      name: 'Priority',
      resizable: true
    }, {
      key: 'developer',
      name: 'Developer',
      resizable: true
    }], []);

    // Фича "Метка": один и тот же контент пунктов и в панели (items), и в
    // свёрнутом виде (details.options). Синюю галочку активного пункта рисует
    // сам разработчик через contentLeft — библиотека её не навязывает.
    const [label, setLabel] = useState('important');
    const LABELS = [{
      value: 'important',
      label: 'Важное'
    }, {
      value: 'urgent',
      label: 'Срочное'
    }, {
      value: 'later',
      label: 'На потом'
    }];
    const withCheck = (value: string) => ({
      contentLeft: <span style={{
        display: 'inline-flex',
        visibility: label === value ? 'visible' : 'hidden'
      }}>
          <IconDone size="s" color={textInfo} />
        </span>
    });
    const labelItems = LABELS.map(o => ({
      ...o,
      ...withCheck(o.value)
    }));

    // Фича "Экспорт": пункты без галочек — просто список форматов.
    const [fmt, setFmt] = useState('csv');
    const FORMATS = [{
      value: 'csv',
      label: 'CSV'
    }, {
      value: 'xlsx',
      label: 'Excel'
    }, {
      value: 'pdf',
      label: 'PDF'
    }];

    // Фича "Копирование": шеврон без дропдауна (items не заданы) —
    // обе кнопки работают как обычные действия.
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '60vh'
      },
      // Поиск + rowSize + fullScreen, чтобы можно было сузить окно и
      // увидеть компрессию фич в overflow-дропдаун.
      fullScreenEnabled: true,
      rowSize: {
        default: 'big',
        showInControl: true
      },
      searching: {
        enabled: true
      },
      controlBlock: {
        show: true,
        size: 'm',
        customFeatures: [{
          value: 'label',
          // Панель: SplitIconButton с выбором метки и галочкой.
          // CustomIconRender получает только контекст таблицы, а кнопке нужен
          // setLabel из render: наверх модуля её не вынести
          // eslint-disable-next-line @eslint-react/no-nested-component-definitions
          CustomIconRender: () => <SplitIconButton icon={<IconStar size="s" />} chevronSize="xs" size="m" items={labelItems} onItemSelect={item => setLabel(String(item.value))} onIconClick={() => alert('Клик по иконке метки')} />,
          canBeCompressedInToolsMenu: true,
          // Свёрнутый вид: тот же выбор как select с галочкой в contentLeft.
          details: {
            type: 'select',
            label: 'Метка',
            value: label,
            options: labelItems,
            onChange: setLabel,
            icon: () => <IconStar size="s" />
          }
        }, {
          value: 'export',
          // eslint-disable-next-line @eslint-react/no-nested-component-definitions -- нужен setFmt из render
          CustomIconRender: () => <SplitIconButton icon={<IconSb size="s" />} chevronSize="xs" size="m" items={FORMATS} onItemSelect={item => setFmt(String(item.value))} onIconClick={() => alert('Клик по иконке экспорта')} />,
          canBeCompressedInToolsMenu: true,
          details: {
            type: 'select',
            label: 'Экспорт',
            value: fmt,
            options: FORMATS,
            onChange: setFmt,
            icon: () => <IconSb size="s" />
          }
        }, {
          value: 'copy',
          // Без items: шеврон становится обычной кнопкой (onChevronClick).
          CustomIconRender: CopySplitButton
        }]
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...T.parameters?.docs?.source},description:{story:`Несколько SplitIconButton как кастомные фичи ControlBlock. Включены поиск,
rowSize и полноэкранный режим — сузьте окно, чтобы сработала компрессия:
фичи уедут в overflow-дропдаун ("…"), и там их свёрнутый вид описывается
через details фичи (например select с галочкой активного пункта).`,...T.parameters?.docs?.description}}}})))()}export{D as n,y as t};