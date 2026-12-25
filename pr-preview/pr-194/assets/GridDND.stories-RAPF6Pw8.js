import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{h as r,i}from"./iframe-DPaPw2ek.js";import{n as a,t as o}from"./react-Gwvb4P4p.js";import{el as s,tl as c}from"./vendor-DIr9kBUf.js";import{Aa as l,Kn as u,Wn as d,_n as f,aa as p,bn as m,gn as h,ia as g,ka as _,qn as v,xn as y}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{i as b,r as x}from"./ListOfFilters-DGBpNDsO.js";import{n as ee,t as S}from"./Switch-CDi7ESP9.js";import{n as C,t as w}from"./AnalyticalWidget-B3EG_dKI.js";import{n as te,t as T}from"./GridDND-B1PcigjY.js";import{n as ne,t as re}from"./storySourceDoc-CZAtbknf.js";import{a as E,c as D,i as O,l as k,r as A,s as j,t as M}from"./utils--F3YgTAq.js";import{n as ie}from"./AnalyticalWidgetInfoAboutAdaptive-B3B3XBVu.js";var N;function P(){return(P=e((()=>{N=(e,t=200)=>{let n;return(...r)=>{clearTimeout(n),n=setTimeout(()=>{e(...r)},t)}}})))()}var F,I,L;function R(){return(R=e((()=>{C(),p(),x(),v(),c(),f(),y(),F=t(a(),1),j(),I=o(),L=({id:e,onRemove:t})=>{let[n,r]=(0,F.useReducer)(E,M),i=k(`blocks`,10),a=k(`tribes`,15),o=k(`allocation`,10),c=[,,,].fill(0),l=[,,,,,,].fill(0),[f,p]=(0,F.useState)(0),{filterList:_,filterListOpened:v}=b({filters:n,options:{blocks:i,tribes:a,allocation:o,filterButton:O,dotsButton:A},updateFilters:(e,t)=>r({[e]:t}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},year:{label:`Год`,clearedValue:null},filterButton:{label:`Фильтр`,clearedValue:``},dotsButton:{label:`Меню`,clearedValue:``}}}),y=_.map((e,t)=>`groupLabel`in e?e.items.map((e,n)=>({text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key${t}-${n}-${e.label}`})):{text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key${t}-${e.label}`}).flat();return(0,I.jsx)(s,{children:(0,I.jsx)(w,{$css:{height:`100%`,maxWidth:`unset !important`,width:`100% !important`},size:`l`,headerSlot:(0,I.jsx)(w.Header,{title:`Заголовок S${e.toString().split(``).reverse().slice(0,3).join(``)}`,badge:`S${e.toString().split(``).reverse().slice(0,2).join(``)}`,subtitle:`Подзаголовок`,href:`/`,rightSlot:(0,I.jsx)(g,{alignment:`center`,mainAxisGap:`8px`,style:{flexWrap:`nowrap`},children:(0,I.jsx)(d,{hasBackground:!0,size:`xs`,children:c.map((e,t)=>(0,I.jsx)(u,{value:`item_${t}`,label:`Label${t+1}`,size:`xs`,view:`secondary`},`item:${t}`))})}),infoTooltipText:`Info`}),topSlot:y.length>0&&(0,I.jsx)(g,{orientation:`vertical`,mainAxisGap:8,children:(0,I.jsx)(w.Chips,{opened:v,isWrapped:!0,gap:`wide`,isCommonChipStyles:!1,chips:y})}),middleSlot:(0,I.jsx)(m,{view:`divider`,orientation:`horizontal`,size:`xs`,children:l.map((e,t)=>(0,I.jsx)(h,{view:`divider`,orientation:`horizontal`,size:`xs`,selected:t===f,tabIndex:0,onClick:()=>p(t),children:`Tab ${t+1}`},t))}),contentSlot:(0,I.jsx)(`div`,{style:{minHeight:`fit-content`},children:D()})})})};try{L.displayName=`WidgetL`,L.__docgenInfo={description:``,displayName:`WidgetL`,filePath:`packages/storybook/src/stories/AnalyticalWidget/components/WidgetL.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AnalyticalWidget/components/WidgetL.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!0,tags:{},type:{name:`string | number`}},onRemove:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AnalyticalWidget/components/WidgetL.tsx`,name:`TypeLiteral`}],description:``,name:`onRemove`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}var z,B,V;function H(){return(H=e((()=>{C(),p(),x(),v(),c(),z=t(a(),1),j(),B=o(),V=({id:e,onRemove:t})=>{let[n,r]=(0,z.useReducer)(E,M),i=k(`blocks`,10),a=k(`tribes`,15),o=k(`allocation`,10),c=[,,,].fill(0),{filterList:l,filterListOpened:f}=b({filters:n,options:{blocks:i,tribes:a,allocation:o,filterButton:O,dotsButton:A},updateFilters:(e,t)=>r({[e]:t}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},year:{label:`Год`,clearedValue:null},filterButton:{label:`Фильтр`,clearedValue:``},dotsButton:{label:`Меню`,clearedValue:``}}}),p=l.map((e,t)=>`groupLabel`in e?e.items.map((e,n)=>({text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key${t}-${n}-${e.label}`})):{text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key-${t}-${e.label}`}).flat();return(0,B.jsx)(s,{defaultSelected:[`item_0`],children:(0,B.jsx)(w,{$css:{height:`100%`,maxWidth:`unset !important`,width:`100% !important`},size:`m`,headerSlot:(0,B.jsx)(w.Header,{title:`Заголовок S${e.toString().split(``).reverse().slice(0,3).join(``)}`,badge:`S${e.toString().split(``).reverse().slice(0,2).join(``)}`,subtitle:`Подзаголовок`,rightSlot:(0,B.jsx)(g,{alignment:`center`,mainAxisGap:`8px`,style:{flexWrap:`nowrap`},children:(0,B.jsx)(d,{hasBackground:!0,size:`xs`,children:c.map((e,t)=>(0,B.jsx)(u,{value:`item_${t}`,label:`Label${t+1}`,size:`xs`,view:`secondary`},`item:${t}`))})}),infoTooltipText:`Info`,href:`/`}),topSlot:p.length>0&&(0,B.jsx)(g,{orientation:`vertical`,mainAxisGap:8,children:(0,B.jsx)(w.Chips,{opened:f,isWrapped:!0,gap:`wide`,isCommonChipStyles:!1,chips:p})}),contentSlot:(0,B.jsx)(`div`,{style:{height:`fit-content`},children:D()}),classes:{topSlot:`myCustomClassForTopSlot`,middleSlot:`myCustomClassForMiddleSlot`,contentSlot:`myCustomClassForContentSlot`,root:`myCustomClassForRoot`}})})};try{V.displayName=`WidgetM`,V.__docgenInfo={description:``,displayName:`WidgetM`,filePath:`packages/storybook/src/stories/AnalyticalWidget/components/WidgetM.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AnalyticalWidget/components/WidgetM.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!0,tags:{},type:{name:`string | number`}},onRemove:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AnalyticalWidget/components/WidgetM.tsx`,name:`TypeLiteral`}],description:``,name:`onRemove`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}var U,W,G;function K(){return(K=e((()=>{C(),p(),x(),c(),U=t(a(),1),j(),W=o(),G=({id:e,onRemove:t})=>{let[n,r]=(0,U.useReducer)(E,M),i=k(`blocks`,10),a=k(`tribes`,15),o=k(`allocation`,10),{filterList:c,filterListOpened:l}=b({filters:n,options:{blocks:i,tribes:a,allocation:o,filterButton:O,dotsButton:A},updateFilters:(e,t)=>r({[e]:t}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},year:{label:`Год`,clearedValue:null},filterButton:{label:`Фильтр`,clearedValue:``},dotsButton:{label:`Меню`,clearedValue:``}}}),u=c.map((e,t)=>`groupLabel`in e?e.items.map((e,n)=>({text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key${t}-${n}-${e.label}`})):{text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key-${t}-${e.label}`}).flat();return(0,W.jsx)(s,{defaultSelected:[`item_0`],children:(0,W.jsx)(w,{$css:{height:`100%`,maxWidth:`unset !important`,width:`100% !important`},size:`s`,headerSlot:(0,W.jsx)(w.Header,{title:`Заголовок S${e.toString().split(``).reverse().slice(0,2).join(``)}`,badge:`S${e.toString().split(``).reverse().slice(0,2).join(``)}`,subtitle:`Подзаголовок`,infoTooltipText:`Info`,href:`/`}),topSlot:u.length>0&&(0,W.jsx)(g,{orientation:`vertical`,mainAxisGap:8,children:(0,W.jsx)(w.Chips,{opened:l,isWrapped:!0,gap:`wide`,isCommonChipStyles:!1,chips:u})}),contentSlot:(0,W.jsx)(`div`,{style:{height:`fit-content`},children:D()}),classes:{topSlot:`myCustomClassForTopSlot`,middleSlot:`myCustomClassForMiddleSlot`,contentSlot:`myCustomClassForContentSlot`,root:`myCustomClassForRoot`}})})};try{G.displayName=`WidgetS`,G.__docgenInfo={description:``,displayName:`WidgetS`,filePath:`packages/storybook/src/stories/AnalyticalWidget/components/WidgetS.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AnalyticalWidget/components/WidgetS.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!0,tags:{},type:{name:`string | number`}},onRemove:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AnalyticalWidget/components/WidgetS.tsx`,name:`TypeLiteral`}],description:``,name:`onRemove`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}function q(){return(q=e((()=>{ie(),R(),H(),K()})))()}var ae=n({DragDelay:()=>Z,GridDNDClassic:()=>Q,SelfResize:()=>$,__namedExportsOrder:()=>ce,default:()=>X}),J,Y,X,oe,Z,Q,se,$,ce;function le(){return(le=e((()=>{i(),re(),C(),l(),te(),ee(),J=t(a(),1),P(),q(),j(),Y=o(),X={title:`Organisms/GridDND`,component:T,tags:[`!autodocs`],parameters:{layout:`fullscreen`,msw:{handlers:[...r.handlers]}}},oe=`
import { GridDND } from '@daisforge/ui';

`,Z={name:`Задержка активации D&D (dragActivationDelay)`,render(){let e=(0,J.useRef)(null),[t]=(0,J.useState)([{id:`w1`,type:`m`},{id:`w2`,type:`s`},{id:`w3`,type:`s`},{id:`w4`,type:`m`},{id:`w5`,type:`s`}]),n=(0,J.useCallback)((e,t)=>(0,Y.jsxs)(T.ItemWrapper,{item:e,actionsSlot:(0,Y.jsx)(w.DotsIconButton,{absolute:!0,dropdownProps:{items:[{label:`Удалить`,value:`Удалить`}],onItemSelect(){t()}}}),children:[e.type===`s`&&(0,Y.jsx)(G,{id:e.id,onRemove:t}),e.type===`m`&&(0,Y.jsx)(V,{id:e.id,onRemove:t})]}),[]);return(0,Y.jsxs)(`div`,{children:[(0,Y.jsx)(`div`,{style:{marginBottom:12,color:`#666`,fontSize:14},children:`Зажмите карточку на 500мс для активации перетаскивания. Обводка появится только у зажатой карточки.`}),(0,Y.jsx)(`div`,{style:{width:1200,background:`lightGray`},children:(0,Y.jsx)(T,{ref:e,items:t,isDraggable:!0,dragActivationDelay:500,compactType:`horizontal`,children:n,onLayoutChange:(e,t,n)=>{console.debug(`Layout changed:`,e,n)}})})]})}},Q={name:`GridDND Classic`,...ne({preCode:oe}),render(){let e=(0,J.useRef)(null),[t,n]=(0,J.useState)([]),[i,a]=(0,J.useState)(1660),[o,s]=(0,J.useState)(!0),[c,l]=(0,J.useState)(!0),[u,d]=(0,J.useState)(!0),[f,p]=(0,J.useState)(`horizontal`),m=(0,J.useCallback)((e,t)=>(0,Y.jsxs)(T.ItemWrapper,{item:e,actionsSlot:(0,Y.jsx)(w.DotsIconButton,{absolute:!0,dropdownProps:{items:[{label:`Удалить`,value:`Удалить`}],onItemSelect(e){e.value?.toString().toLowerCase()===`удалить`&&t()}}}),children:[e.type===`s`&&(0,Y.jsx)(G,{id:e.id,onRemove:t}),e.type===`m`&&(0,Y.jsx)(V,{id:e.id,onRemove:t}),e.type===`l`&&(0,Y.jsx)(L,{id:e.id,onRemove:t})]}),[]),h=()=>{let t=e.current?.api.getOrder()||[];e.current?.api.setOrder([...t].reverse())},g=(0,J.useCallback)(async e=>{try{console.log(`💾 Saving items to server:`,e),await fetch(r.ENDPOINTS.PUT_ITEMS,{method:`PUT`,headers:{"Content-Type":`application/json`},body:JSON.stringify({items:e})}),console.log(`✅ Items saved successfully`)}catch(e){console.error(`❌ Failed to save items:`,e)}},[]),v=(0,J.useCallback)(N(e=>{g(e)},800),[g]);return(0,J.useEffect)(()=>{(async()=>{try{let e=await(await fetch(r.ENDPOINTS.GET_ITEMS)).json();n(e.items)}catch(e){console.error(`Failed to fetch items:`,e)}finally{l(!1)}})()},[]),c?(0,Y.jsx)(`div`,{children:`Loading...`}):(0,Y.jsxs)(`div`,{children:[(0,Y.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`center`,marginBottom:12},children:[(0,Y.jsxs)(`span`,{children:[`Width: `,i,`px`]}),(0,Y.jsx)(`input`,{type:`range`,min:600,max:1890,step:10,value:i,onChange:e=>a(+e.target.value)}),(0,Y.jsx)(S,{onChange:e=>s(e.target.checked),label:`Activate DND`,checked:o}),(0,Y.jsx)(S,{onChange:e=>d(e.target.checked),label:`Activate Smart Compact`,checked:u}),(0,Y.jsx)(S,{onChange:e=>p(e.target.checked?`vertical`:null),label:`Activate Compact Type Vertical`,checked:f===`vertical`}),(0,Y.jsx)(S,{onChange:e=>p(e.target.checked?`horizontal`:null),label:`Activate Compact Type Horizontal`,checked:f===`horizontal`})]}),(0,Y.jsxs)(`div`,{style:{marginBottom:`30px`,display:`flex`,gap:`8px`},children:[(0,Y.jsx)(_,{onClick:()=>{console.debug(e.current?.api.getOrderDetailed())},children:`Get Order Detail`}),(0,Y.jsx)(_,{onClick:()=>console.debug(`Current layout:`,e.current?.api.getOrder()),children:`Get Order`}),(0,Y.jsx)(_,{onClick:()=>console.debug(`Current template area:`,e.current?.api.getCurrentLayout()),children:`Get Current Layout`}),(0,Y.jsx)(_,{onClick:()=>console.debug(`All template areas:`,e.current?.api.getAllLayouts()),children:`Get All Layouts`}),(0,Y.jsx)(_,{onClick:()=>{let t=prompt(`Enter id`),n=prompt(`Enter type (s, m, l)`);t&&n&&e.current&&(n===`s`||n===`m`||n===`l`)&&e.current?.api.addItem({id:t,type:n})},children:`+ Add widget`}),(0,Y.jsx)(_,{onClick:()=>h(),children:`Reorder`})]}),(0,Y.jsx)(`div`,{style:{width:i,background:`lightGray`},children:(0,Y.jsx)(T,{ref:e,items:t,compactType:`horizontal`,smartCompact:u,children:m,onItemsChange:e=>console.debug(`📦 Template Items changed:`,e),onLayoutChange:(e,t,n)=>{console.group(`📐 Template Layout changed:`),console.debug(`Layout:`,e),console.debug(`All areas:`,t),console.debug(`Meta:`,n),n.itemsOrderTyped&&(console.debug(`🔄 Items order changed, saving...`),v(n.itemsOrderTyped)),console.groupEnd()},onBreakpointChange:(e,t)=>{console.group(`📱 Template Breakpoint changed:`),console.debug(`Breakpoint:`,e),console.debug(`Layout:`,t),console.groupEnd()},isDraggable:o})})]})}},se=({id:e,type:t,onResize:n,onRemove:r})=>{let[i,a]=(0,J.useState)(0);return(0,Y.jsx)(w,{$css:{height:`100%`,maxWidth:`unset !important`,width:`100% !important`},size:t,headerSlot:(0,Y.jsx)(w.Header,{title:`Виджет ${e}`,badge:t.toUpperCase(),subtitle:`Самоизменяемый размер`,infoTooltipText:`Кнопки внутри меняют type через onResize`,href:`/`}),contentSlot:(0,Y.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,height:`fit-content`},children:[(0,Y.jsxs)(`div`,{className:`grid-dnd__no-drag`,style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,Y.jsxs)(_,{size:`xs`,onClick:()=>a(e=>e+1),children:[`Counter: `,i]}),(0,Y.jsx)(_,{size:`xs`,view:`secondary`,disabled:t===`s`,onClick:()=>n(`s`),children:`→ S`}),(0,Y.jsx)(_,{size:`xs`,view:`secondary`,disabled:t===`m`,onClick:()=>n(`m`),children:`→ M`}),(0,Y.jsx)(_,{size:`xs`,view:`secondary`,disabled:t===`l`,onClick:()=>n(`l`),children:`→ L`}),(0,Y.jsx)(_,{size:`xs`,view:`negative`,onClick:r,children:`Remove`})]}),(0,Y.jsx)(`div`,{children:D()})]})})},$={name:`Самоизменение типа виджета (через onResize)`,render(){let e=(0,J.useRef)(null),[t]=(0,J.useState)([{id:`w1`,type:`s`},{id:`w2`,type:`s`},{id:`w3`,type:`m`},{id:`w4`,type:`s`},{id:`w5`,type:`s`},{id:`w6`,type:`s`}]),n=(0,J.useCallback)((e,t,n)=>(0,Y.jsx)(T.ItemWrapper,{item:e,children:(0,Y.jsx)(se,{id:e.id,type:e.type,onResize:n,onRemove:t})}),[]);return(0,Y.jsxs)(`div`,{style:{padding:12},children:[(0,Y.jsxs)(`div`,{style:{marginBottom:12,color:`#444`,fontSize:13},children:[`Зажми карточку на 500мс — активируется D&D. Кнопки «→ S/M/L» внутри виджета вызывают `,(0,Y.jsx)(`code`,{children:`onResize(type)`}),` (3-й аргумент render-prop, пре-каррирован к `,(0,Y.jsx)(`code`,{children:`cfg.id`}),`). GridDND через`,(0,Y.jsx)(`code`,{children:` api.setItemType `}),` меняет размер и делает reflow. Счётчик не сбрасывается — React-инстансы не размонтируются.`]}),(0,Y.jsx)(`div`,{style:{width:1200,background:`lightGray`},children:(0,Y.jsx)(T,{ref:e,items:t,isDraggable:!0,dragActivationDelay:500,compactType:`horizontal`,children:n,onItemsChange:e=>console.debug(`📦 items`,e),onLayoutChange:(e,t,n)=>console.debug(`📐 layout`,e,n)})})]})}},ce=[`DragDelay`,`GridDNDClassic`,`SelfResize`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Задержка активации D&D (dragActivationDelay)',
  render() {
    const gridRef = useRef<GridDNDRef>(null);
    const [items] = useState<GridDNDItems[]>([{
      id: 'w1',
      type: 'm'
    }, {
      id: 'w2',
      type: 's'
    }, {
      id: 'w3',
      type: 's'
    }, {
      id: 'w4',
      type: 'm'
    }, {
      id: 'w5',
      type: 's'
    }]);
    const renderItem = useCallback((item: GridDNDItemConfig, onRemove: () => void) => <GridDND.ItemWrapper item={item} actionsSlot={<AnalyticalWidget.DotsIconButton absolute dropdownProps={{
      items: [{
        label: 'Удалить',
        value: 'Удалить'
      }],
      onItemSelect() {
        onRemove();
      }
    }} />}>
          {item.type === 's' && <WidgetS id={item.id} onRemove={onRemove} />}
          {item.type === 'm' && <WidgetM id={item.id} onRemove={onRemove} />}
        </GridDND.ItemWrapper>, []);
    return <div>
        <div style={{
        marginBottom: 12,
        color: '#666',
        fontSize: 14
      }}>
          Зажмите карточку на 500мс для активации перетаскивания. Обводка
          появится только у зажатой карточки.
        </div>
        <div style={{
        width: 1200,
        background: 'lightGray'
      }}>
          <GridDND ref={gridRef} items={items} isDraggable dragActivationDelay={500} compactType="horizontal"
        // eslint-disable-next-line @eslint-react/jsx-no-children-prop
        children={renderItem} onLayoutChange={(layout, _allAreas, meta) => {
          console.debug('Layout changed:', layout, meta);
        }} />
        </div>
      </div>;
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'GridDND Classic',
  ...storySourceDoc({
    preCode
  }),
  render() {
    const gridRef = useRef<GridDNDRef>(null);
    const [items, setItems] = useState<GridDNDItems[]>([]);
    const [width, setWidth] = useState(1660);
    const [drag, setDrag] = useState(true);
    const [loading, setLoading] = useState(true);
    const [smartCompact, setSmartCompact] = useState(true);
    const [compactType, setCompactType] = useState<'vertical' | 'horizontal' | null>('horizontal');
    const renderItem = useCallback((item: GridDNDItemConfig, onRemove: () => void) => <GridDND.ItemWrapper item={item} actionsSlot={<AnalyticalWidget.DotsIconButton absolute dropdownProps={{
      items: [{
        label: 'Удалить',
        value: 'Удалить'
      }],
      onItemSelect(m) {
        if (m.value?.toString().toLowerCase() === 'удалить') onRemove();
      }
    }} />}>
          {item.type === 's' && <WidgetS id={item.id} onRemove={onRemove} />}
          {item.type === 'm' && <WidgetM id={item.id} onRemove={onRemove} />}
          {item.type === 'l' && <WidgetL id={item.id} onRemove={onRemove} />}
        </GridDND.ItemWrapper>, []);
    const handleReorder = () => {
      const currentOrder = gridRef.current?.api.getOrder() || [];
      // Перевернуть порядок
      gridRef.current?.api.setOrder([...currentOrder].reverse());
    };
    const saveItems = useCallback(async (newItems: GridDNDItems[]) => {
      try {
        console.log('💾 Saving items to server:', newItems);
        await fetch(gridDndRoutes.ENDPOINTS.PUT_ITEMS, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            items: newItems
          })
        });
        console.log('✅ Items saved successfully');
      } catch (error) {
        console.error('❌ Failed to save items:', error);
      }
    }, []);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedSave = useCallback(debounce((newItems: GridDNDItems[]) => {
      saveItems(newItems);
    }, 800), [saveItems]);

    // Загрузка initial items с сервера
    useEffect(() => {
      const fetchInitialItems = async () => {
        try {
          const response = await fetch(gridDndRoutes.ENDPOINTS.GET_ITEMS);
          const data = await response.json();
          setItems(data.items);
        } catch (error) {
          console.error('Failed to fetch items:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchInitialItems();
    }, []);
    if (loading) {
      return <div>Loading...</div>;
    }
    return <div>
        <div style={{
        display: 'flex',
        gap: 8,
        alignItems: 'center',
        marginBottom: 12
      }}>
          <span>Width: {width}px</span>
          <input type="range" min={600} max={1890} step={10} value={width} onChange={e => setWidth(+e.target.value)} />
          <Switch onChange={e => setDrag(e.target.checked)} label="Activate DND" checked={drag} />
          <Switch onChange={e => setSmartCompact(e.target.checked)} label="Activate Smart Compact" checked={smartCompact} />
          <Switch onChange={e => setCompactType(e.target.checked ? 'vertical' : null)} label="Activate Compact Type Vertical" checked={compactType === 'vertical'} />
          <Switch onChange={e => setCompactType(e.target.checked ? 'horizontal' : null)} label="Activate Compact Type Horizontal" checked={compactType === 'horizontal'} />
        </div>
        <div style={{
        marginBottom: '30px',
        display: 'flex',
        gap: '8px'
      }}>
          <Button onClick={() => {
          console.debug(gridRef.current?.api.getOrderDetailed());
        }}>
            Get Order Detail
          </Button>
          <Button onClick={() => console.debug('Current layout:', gridRef.current?.api.getOrder())}>
            Get Order
          </Button>
          <Button onClick={() => console.debug('Current template area:', gridRef.current?.api.getCurrentLayout())}>
            Get Current Layout
          </Button>
          <Button onClick={() => console.debug('All template areas:', gridRef.current?.api.getAllLayouts())}>
            Get All Layouts
          </Button>
          <Button onClick={() => {
          const id = prompt('Enter id');
          const type = prompt('Enter type (s, m, l)');
          if (!id || !type || !gridRef.current || type !== 's' && type !== 'm' && type !== 'l') return;
          gridRef.current?.api.addItem({
            id,
            type
          });
        }}>
            + Add widget
          </Button>
          <Button onClick={() => handleReorder()}>Reorder</Button>
        </div>

        <div style={{
        width,
        background: 'lightGray'
      }}>
          <GridDND ref={gridRef} items={items} compactType="horizontal" smartCompact={smartCompact}
        // eslint-disable-next-line @eslint-react/jsx-no-children-prop
        children={renderItem} onItemsChange={items => console.debug('📦 Template Items changed:', items)} onLayoutChange={(layout, allAreas, meta) => {
          console.group('📐 Template Layout changed:');
          console.debug('Layout:', layout);
          console.debug('All areas:', allAreas);
          console.debug('Meta:', meta);
          if (meta.itemsOrderTyped) {
            console.debug('🔄 Items order changed, saving...');
            debouncedSave(meta.itemsOrderTyped);
          }
          console.groupEnd();
        }} onBreakpointChange={(breakpoint: string, layout: unknown) => {
          console.group('📱 Template Breakpoint changed:');
          console.debug('Breakpoint:', breakpoint);
          console.debug('Layout:', layout);
          console.groupEnd();
        }} isDraggable={drag} />
        </div>
      </div>;
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Самоизменение типа виджета (через onResize)',
  render() {
    const gridRef = useRef<GridDNDRef>(null);
    const [items] = useState<GridDNDItems[]>([{
      id: 'w1',
      type: 's'
    }, {
      id: 'w2',
      type: 's'
    }, {
      id: 'w3',
      type: 'm'
    }, {
      id: 'w4',
      type: 's'
    }, {
      id: 'w5',
      type: 's'
    }, {
      id: 'w6',
      type: 's'
    }]);
    const renderItem = useCallback((item: GridDNDItemConfig, onRemove: () => void, onResize: (type: 's' | 'm' | 'l') => void) => <GridDND.ItemWrapper item={item}>
          <ResizableAnalyticalWidget id={item.id} type={item.type} onResize={onResize} onRemove={onRemove} />
        </GridDND.ItemWrapper>, []);
    return <div style={{
      padding: 12
    }}>
        <div style={{
        marginBottom: 12,
        color: '#444',
        fontSize: 13
      }}>
          Зажми карточку на 500мс — активируется D&D. Кнопки «→ S/M/L» внутри
          виджета вызывают <code>onResize(type)</code> (3-й аргумент
          render-prop, пре-каррирован к <code>cfg.id</code>). GridDND через
          <code> api.setItemType </code> меняет размер и делает reflow. Счётчик
          не сбрасывается — React-инстансы не размонтируются.
        </div>
        <div style={{
        width: 1200,
        background: 'lightGray'
      }}>
          <GridDND ref={gridRef} items={items} isDraggable dragActivationDelay={500} compactType="horizontal"
        // eslint-disable-next-line @eslint-react/jsx-no-children-prop
        children={renderItem} onItemsChange={next => console.debug('📦 items', next)} onLayoutChange={(layout, _all, meta) => console.debug('📐 layout', layout, meta)} />
        </div>
      </div>;
  }
}`,...$.parameters?.docs?.source}}}})))()}export{le as n,ae as t};