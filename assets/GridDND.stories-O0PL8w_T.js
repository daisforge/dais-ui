import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,p as i}from"./iframe-rrQW55Mi.js";import{n as a,t as o}from"./react-Gwvb4P4p.js";import{$o as s,Qo as c}from"./vendor-DzpQI87D.js";import{It as l,Lt as u,Pt as d,_r as f,bt as p,gr as m,ir as h,rr as g,vt as _,xt as v,yt as y}from"./@salutejs/sdds-finai-B2M8t0QP.js";import{i as b,r as x}from"./ListOfFilters-BdX7sn0f.js";import{n as ee,t as S}from"./Switch-YZ8QTqw3.js";import{n as te,t as ne}from"./storySourceDoc-CZAtbknf.js";import{n as C,t as w}from"./AnalyticalWidget-Dv2cx9xM.js";import{a as T,c as E,i as D,l as O,r as k,s as A,t as j}from"./utils-CKufnrQ8.js";import{n as re}from"./AnalyticalWidgetInfoAboutAdaptive-pN-cbnPy.js";import{n as ie,t as M}from"./GridDND-jx7tKgno.js";var N;function P(){return(P=e((()=>{N=(e,t=200)=>{let n;return(...r)=>{clearTimeout(n),n=setTimeout(()=>{e(...r)},t)}}})))()}var F,I,L;function ae(){return(ae=e((()=>{C(),h(),x(),u(),s(),y(),v(),F=t(a(),1),A(),I=o(),L=({id:e,onRemove:t})=>{let[n,r]=(0,F.useReducer)(T,j),i=O(`blocks`,10),a=O(`tribes`,15),o=O(`allocation`,10),s=[,,,].fill(0),u=[,,,,,,].fill(0),[f,m]=(0,F.useState)(0),{filterList:h,filterListOpened:v}=b({filters:n,options:{blocks:i,tribes:a,allocation:o,filterButton:D,dotsButton:k},updateFilters:(e,t)=>r({[e]:t}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},year:{label:`Год`,clearedValue:null},filterButton:{label:`Фильтр`,clearedValue:``},dotsButton:{label:`Меню`,clearedValue:``}}}),y=h.map((e,t)=>`groupLabel`in e?e.items.map((e,n)=>({text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key${t}-${n}-${e.label}`})):{text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key${t}-${e.label}`}).flat();return(0,I.jsx)(c,{children:(0,I.jsx)(w,{$css:{height:`100%`,maxWidth:`unset !important`,width:`100% !important`},size:`l`,headerSlot:(0,I.jsx)(w.Header,{title:`Заголовок S${e.toString().split(``).reverse().slice(0,3).join(``)}`,badge:`S${e.toString().split(``).reverse().slice(0,2).join(``)}`,subtitle:`Подзаголовок`,href:`/`,rightSlot:(0,I.jsx)(g,{alignment:`center`,mainAxisGap:`8px`,style:{flexWrap:`nowrap`},children:(0,I.jsx)(d,{hasBackground:!0,size:`xs`,children:s.map((e,t)=>(0,I.jsx)(l,{value:`item_${t}`,label:`Label${t+1}`,size:`xs`,view:`secondary`},`item:${t}`))})}),infoTooltipText:`Info`}),topSlot:y.length>0&&(0,I.jsx)(g,{orientation:`vertical`,mainAxisGap:8,children:(0,I.jsx)(w.Chips,{opened:v,isWrapped:!0,gap:`wide`,isCommonChipStyles:!1,chips:y})}),middleSlot:(0,I.jsx)(p,{view:`divider`,orientation:`horizontal`,size:`xs`,children:u.map((e,t)=>(0,I.jsx)(_,{view:`divider`,orientation:`horizontal`,size:`xs`,selected:t===f,tabIndex:0,onClick:()=>m(t),children:`Tab ${t+1}`},t))}),contentSlot:(0,I.jsx)(`div`,{style:{minHeight:`fit-content`},children:E()})})})};try{L.displayName=`WidgetL`,L.__docgenInfo={description:``,displayName:`WidgetL`,filePath:`packages/storybook/src/stories/AnalyticalWidget/components/WidgetL.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AnalyticalWidget/components/WidgetL.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!0,tags:{},type:{name:`string | number`}},onRemove:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AnalyticalWidget/components/WidgetL.tsx`,name:`TypeLiteral`}],description:``,name:`onRemove`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}var oe,R,z;function B(){return(B=e((()=>{C(),h(),x(),u(),s(),oe=t(a(),1),A(),R=o(),z=({id:e,onRemove:t})=>{let[n,r]=(0,oe.useReducer)(T,j),i=O(`blocks`,10),a=O(`tribes`,15),o=O(`allocation`,10),s=[,,,].fill(0),{filterList:u,filterListOpened:f}=b({filters:n,options:{blocks:i,tribes:a,allocation:o,filterButton:D,dotsButton:k},updateFilters:(e,t)=>r({[e]:t}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},year:{label:`Год`,clearedValue:null},filterButton:{label:`Фильтр`,clearedValue:``},dotsButton:{label:`Меню`,clearedValue:``}}}),p=u.map((e,t)=>`groupLabel`in e?e.items.map((e,n)=>({text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key${t}-${n}-${e.label}`})):{text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key-${t}-${e.label}`}).flat();return(0,R.jsx)(c,{defaultSelected:[`item_0`],children:(0,R.jsx)(w,{$css:{height:`100%`,maxWidth:`unset !important`,width:`100% !important`},size:`m`,headerSlot:(0,R.jsx)(w.Header,{title:`Заголовок S${e.toString().split(``).reverse().slice(0,3).join(``)}`,badge:`S${e.toString().split(``).reverse().slice(0,2).join(``)}`,subtitle:`Подзаголовок`,rightSlot:(0,R.jsx)(g,{alignment:`center`,mainAxisGap:`8px`,style:{flexWrap:`nowrap`},children:(0,R.jsx)(d,{hasBackground:!0,size:`xs`,children:s.map((e,t)=>(0,R.jsx)(l,{value:`item_${t}`,label:`Label${t+1}`,size:`xs`,view:`secondary`},`item:${t}`))})}),infoTooltipText:`Info`,href:`/`}),topSlot:p.length>0&&(0,R.jsx)(g,{orientation:`vertical`,mainAxisGap:8,children:(0,R.jsx)(w.Chips,{opened:f,isWrapped:!0,gap:`wide`,isCommonChipStyles:!1,chips:p})}),contentSlot:(0,R.jsx)(`div`,{style:{height:`fit-content`},children:E()}),classes:{topSlot:`myCustomClassForTopSlot`,middleSlot:`myCustomClassForMiddleSlot`,contentSlot:`myCustomClassForContentSlot`,root:`myCustomClassForRoot`}})})};try{z.displayName=`WidgetM`,z.__docgenInfo={description:``,displayName:`WidgetM`,filePath:`packages/storybook/src/stories/AnalyticalWidget/components/WidgetM.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AnalyticalWidget/components/WidgetM.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!0,tags:{},type:{name:`string | number`}},onRemove:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AnalyticalWidget/components/WidgetM.tsx`,name:`TypeLiteral`}],description:``,name:`onRemove`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}var V,H,U;function W(){return(W=e((()=>{C(),h(),x(),s(),V=t(a(),1),A(),H=o(),U=({id:e,onRemove:t})=>{let[n,r]=(0,V.useReducer)(T,j),i=O(`blocks`,10),a=O(`tribes`,15),o=O(`allocation`,10),{filterList:s,filterListOpened:l}=b({filters:n,options:{blocks:i,tribes:a,allocation:o,filterButton:D,dotsButton:k},updateFilters:(e,t)=>r({[e]:t}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},year:{label:`Год`,clearedValue:null},filterButton:{label:`Фильтр`,clearedValue:``},dotsButton:{label:`Меню`,clearedValue:``}}}),u=s.map((e,t)=>`groupLabel`in e?e.items.map((e,n)=>({text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key${t}-${n}-${e.label}`})):{text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key-${t}-${e.label}`}).flat();return(0,H.jsx)(c,{defaultSelected:[`item_0`],children:(0,H.jsx)(w,{$css:{height:`100%`,maxWidth:`unset !important`,width:`100% !important`},size:`s`,headerSlot:(0,H.jsx)(w.Header,{title:`Заголовок S${e.toString().split(``).reverse().slice(0,2).join(``)}`,badge:`S${e.toString().split(``).reverse().slice(0,2).join(``)}`,subtitle:`Подзаголовок`,infoTooltipText:`Info`,href:`/`}),topSlot:u.length>0&&(0,H.jsx)(g,{orientation:`vertical`,mainAxisGap:8,children:(0,H.jsx)(w.Chips,{opened:l,isWrapped:!0,gap:`wide`,isCommonChipStyles:!1,chips:u})}),contentSlot:(0,H.jsx)(`div`,{style:{height:`fit-content`},children:E()}),classes:{topSlot:`myCustomClassForTopSlot`,middleSlot:`myCustomClassForMiddleSlot`,contentSlot:`myCustomClassForContentSlot`,root:`myCustomClassForRoot`}})})};try{U.displayName=`WidgetS`,U.__docgenInfo={description:``,displayName:`WidgetS`,filePath:`packages/storybook/src/stories/AnalyticalWidget/components/WidgetS.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AnalyticalWidget/components/WidgetS.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!0,tags:{},type:{name:`string | number`}},onRemove:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/AnalyticalWidget/components/WidgetS.tsx`,name:`TypeLiteral`}],description:``,name:`onRemove`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}function G(){return(G=e((()=>{re(),ae(),B(),W()})))()}var se=n({DragDelay:()=>X,GridDNDClassic:()=>Z,SelfResize:()=>$,__namedExportsOrder:()=>ce,default:()=>J}),K,q,J,Y,X,Z,Q,$,ce;function le(){return(le=e((()=>{r(),ne(),C(),f(),ie(),ee(),K=t(a(),1),P(),G(),A(),q=o(),J={title:`Локальные компоненты/GridDND`,component:M,tags:[`!autodocs`],parameters:{layout:`fullscreen`,msw:{handlers:[...i.handlers]}}},Y=`
import { GridDND } from '@daisforge/ui';

`,X={name:`Задержка активации D&D (dragActivationDelay)`,render(){let e=(0,K.useRef)(null),[t]=(0,K.useState)([{id:`w1`,type:`m`},{id:`w2`,type:`s`},{id:`w3`,type:`s`},{id:`w4`,type:`m`},{id:`w5`,type:`s`}]),n=(0,K.useCallback)((e,t)=>(0,q.jsxs)(M.ItemWrapper,{item:e,actionsSlot:(0,q.jsx)(w.DotsIconButton,{absolute:!0,dropdownProps:{items:[{label:`Удалить`,value:`Удалить`}],onItemSelect(){t()}}}),children:[e.type===`s`&&(0,q.jsx)(U,{id:e.id,onRemove:t}),e.type===`m`&&(0,q.jsx)(z,{id:e.id,onRemove:t})]}),[]);return(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`div`,{style:{marginBottom:12,color:`#666`,fontSize:14},children:`Зажмите карточку на 500мс для активации перетаскивания. Обводка появится только у зажатой карточки.`}),(0,q.jsx)(`div`,{style:{width:1200,background:`lightGray`},children:(0,q.jsx)(M,{ref:e,items:t,isDraggable:!0,dragActivationDelay:500,compactType:`horizontal`,children:n,onLayoutChange:(e,t,n)=>{console.debug(`Layout changed:`,e,n)}})})]})}},Z={name:`GridDND Classic`,...te({preCode:Y}),render(){let e=(0,K.useRef)(null),[t,n]=(0,K.useState)([]),[r,a]=(0,K.useState)(1660),[o,s]=(0,K.useState)(!0),[c,l]=(0,K.useState)(!0),[u,d]=(0,K.useState)(!0),[f,p]=(0,K.useState)(`horizontal`),h=(0,K.useCallback)((e,t)=>(0,q.jsxs)(M.ItemWrapper,{item:e,actionsSlot:(0,q.jsx)(w.DotsIconButton,{absolute:!0,dropdownProps:{items:[{label:`Удалить`,value:`Удалить`}],onItemSelect(e){e.value?.toString().toLowerCase()===`удалить`&&t()}}}),children:[e.type===`s`&&(0,q.jsx)(U,{id:e.id,onRemove:t}),e.type===`m`&&(0,q.jsx)(z,{id:e.id,onRemove:t}),e.type===`l`&&(0,q.jsx)(L,{id:e.id,onRemove:t})]}),[]),g=()=>{let t=e.current?.api.getOrder()||[];e.current?.api.setOrder([...t].reverse())},_=(0,K.useCallback)(async e=>{try{console.log(`💾 Saving items to server:`,e),await fetch(i.ENDPOINTS.PUT_ITEMS,{method:`PUT`,headers:{"Content-Type":`application/json`},body:JSON.stringify({items:e})}),console.log(`✅ Items saved successfully`)}catch(e){console.error(`❌ Failed to save items:`,e)}},[]),v=(0,K.useCallback)(N(e=>{_(e)},800),[_]);return(0,K.useEffect)(()=>{(async()=>{try{let e=await(await fetch(i.ENDPOINTS.GET_ITEMS)).json();n(e.items)}catch(e){console.error(`Failed to fetch items:`,e)}finally{l(!1)}})()},[]),c?(0,q.jsx)(`div`,{children:`Loading...`}):(0,q.jsxs)(`div`,{children:[(0,q.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`center`,marginBottom:12},children:[(0,q.jsxs)(`span`,{children:[`Width: `,r,`px`]}),(0,q.jsx)(`input`,{type:`range`,min:600,max:1890,step:10,value:r,onChange:e=>a(+e.target.value)}),(0,q.jsx)(S,{onChange:e=>s(e.target.checked),label:`Activate DND`,checked:o}),(0,q.jsx)(S,{onChange:e=>d(e.target.checked),label:`Activate Smart Compact`,checked:u}),(0,q.jsx)(S,{onChange:e=>p(e.target.checked?`vertical`:null),label:`Activate Compact Type Vertical`,checked:f===`vertical`}),(0,q.jsx)(S,{onChange:e=>p(e.target.checked?`horizontal`:null),label:`Activate Compact Type Horizontal`,checked:f===`horizontal`})]}),(0,q.jsxs)(`div`,{style:{marginBottom:`30px`,display:`flex`,gap:`8px`},children:[(0,q.jsx)(m,{onClick:()=>{console.debug(e.current?.api.getOrderDetailed())},children:`Get Order Detail`}),(0,q.jsx)(m,{onClick:()=>console.debug(`Current layout:`,e.current?.api.getOrder()),children:`Get Order`}),(0,q.jsx)(m,{onClick:()=>console.debug(`Current template area:`,e.current?.api.getCurrentLayout()),children:`Get Current Layout`}),(0,q.jsx)(m,{onClick:()=>console.debug(`All template areas:`,e.current?.api.getAllLayouts()),children:`Get All Layouts`}),(0,q.jsx)(m,{onClick:()=>{let t=prompt(`Enter id`),n=prompt(`Enter type (s, m, l)`);t&&n&&e.current&&(n===`s`||n===`m`||n===`l`)&&e.current?.api.addItem({id:t,type:n})},children:`+ Add widget`}),(0,q.jsx)(m,{onClick:()=>g(),children:`Reorder`})]}),(0,q.jsx)(`div`,{style:{width:r,background:`lightGray`},children:(0,q.jsx)(M,{ref:e,items:t,compactType:`horizontal`,smartCompact:u,children:h,onItemsChange:e=>console.debug(`📦 Template Items changed:`,e),onLayoutChange:(e,t,n)=>{console.group(`📐 Template Layout changed:`),console.debug(`Layout:`,e),console.debug(`All areas:`,t),console.debug(`Meta:`,n),n.itemsOrderTyped&&(console.debug(`🔄 Items order changed, saving...`),v(n.itemsOrderTyped)),console.groupEnd()},onBreakpointChange:(e,t)=>{console.group(`📱 Template Breakpoint changed:`),console.debug(`Breakpoint:`,e),console.debug(`Layout:`,t),console.groupEnd()},isDraggable:o})})]})}},Q=({id:e,type:t,onResize:n,onRemove:r})=>{let[i,a]=(0,K.useState)(0);return(0,q.jsx)(w,{$css:{height:`100%`,maxWidth:`unset !important`,width:`100% !important`},size:t,headerSlot:(0,q.jsx)(w.Header,{title:`Виджет ${e}`,badge:t.toUpperCase(),subtitle:`Самоизменяемый размер`,infoTooltipText:`Кнопки внутри меняют type через onResize`,href:`/`}),contentSlot:(0,q.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,height:`fit-content`},children:[(0,q.jsxs)(`div`,{className:`grid-dnd__no-drag`,style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,q.jsxs)(m,{size:`xs`,onClick:()=>a(e=>e+1),children:[`Counter: `,i]}),(0,q.jsx)(m,{size:`xs`,view:`secondary`,disabled:t===`s`,onClick:()=>n(`s`),children:`→ S`}),(0,q.jsx)(m,{size:`xs`,view:`secondary`,disabled:t===`m`,onClick:()=>n(`m`),children:`→ M`}),(0,q.jsx)(m,{size:`xs`,view:`secondary`,disabled:t===`l`,onClick:()=>n(`l`),children:`→ L`}),(0,q.jsx)(m,{size:`xs`,view:`negative`,onClick:r,children:`Remove`})]}),(0,q.jsx)(`div`,{children:E()})]})})},$={name:`Самоизменение типа виджета (через onResize)`,render(){let e=(0,K.useRef)(null),[t]=(0,K.useState)([{id:`w1`,type:`s`},{id:`w2`,type:`s`},{id:`w3`,type:`m`},{id:`w4`,type:`s`},{id:`w5`,type:`s`},{id:`w6`,type:`s`}]),n=(0,K.useCallback)((e,t,n)=>(0,q.jsx)(M.ItemWrapper,{item:e,children:(0,q.jsx)(Q,{id:e.id,type:e.type,onResize:n,onRemove:t})}),[]);return(0,q.jsxs)(`div`,{style:{padding:12},children:[(0,q.jsxs)(`div`,{style:{marginBottom:12,color:`#444`,fontSize:13},children:[`Зажми карточку на 500мс — активируется D&D. Кнопки «→ S/M/L» внутри виджета вызывают `,(0,q.jsx)(`code`,{children:`onResize(type)`}),` (3-й аргумент render-prop, пре-каррирован к `,(0,q.jsx)(`code`,{children:`cfg.id`}),`). GridDND через`,(0,q.jsx)(`code`,{children:` api.setItemType `}),` меняет размер и делает reflow. Счётчик не сбрасывается — React-инстансы не размонтируются.`]}),(0,q.jsx)(`div`,{style:{width:1200,background:`lightGray`},children:(0,q.jsx)(M,{ref:e,items:t,isDraggable:!0,dragActivationDelay:500,compactType:`horizontal`,children:n,onItemsChange:e=>console.debug(`📦 items`,e),onLayoutChange:(e,t,n)=>console.debug(`📐 layout`,e,n)})})]})}},ce=[`DragDelay`,`GridDNDClassic`,`SelfResize`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}export{le as n,se as t};