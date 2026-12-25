import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{C as i,b as a,w as o,y as ee}from"./@sddsjs/sdds_finai-CKJNr741.js";import{$ as te,Aa as ne,Br as re,Jr as s,Vr as ie,et as ae,ka as oe,ui as se}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{Vd as ce,hA as le}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as ue}from"./icons-D_w98XEK.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{Vt as de,p as fe}from"./utils-DjTRGzcr.js";import{n as pe,t as me}from"./ViewportFrame-DURgw__u.js";import{n as he,t as ge}from"./PageTitle-co2jsLUb.js";import{n as c,r as _e,t as l}from"./Measure-ciDwMCl7.js";import{n as ve,t as ye}from"./LeftPanel-dUBJHeGy.js";import{n as be,t as u}from"./Layout-7dFqR_8S.js";import{n as xe,t as d}from"./PageLayout-X5B5BLSl.js";var Se=t({Columns:()=>U,ContentBlocks:()=>J,FrameContentBlocks:()=>q,FrameLeftPanelOff:()=>Z,FrameLeftPanelOn:()=>Q,FrameSpacing:()=>z,FrameV1_1:()=>k,FrameV2_1:()=>A,FrameV2_2:()=>j,FrameV3_1:()=>M,FrameV3_2:()=>N,FrameV3_3:()=>P,FrameV4_1:()=>F,FrameV4_2:()=>I,FrameV5_1:()=>L,LeftPanelWidth:()=>$,Playground:()=>R,SpacingLive:()=>V,TableBlock:()=>Y,__namedExportsOrder:()=>Be,default:()=>Ce}),f,p,Ce,m,h,g,_,we,Te,v,Ee,y,b,x,De,S,C,w,T,E,Oe,ke,Ae,D,O,k,A,j,M,N,P,F,I,L,je,R,Me,z,B,V,H,Ne,U,W,G,K,Pe,q,J,Fe,Ie,Le,Y,Re,X,Z,Q,ze,$,Be;function Ve(){return(Ve=e((()=>{ne(),ie(),ve(),he(),ae(),se(),ue(),be(),xe(),o(),a(),fe(),f=n(),_e(),pe(),p=r(),Ce={title:`Layout Organisms/Layout/Для дизайнеров`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},m=e=>`layout-organisms-layout-для-дизайнеров--${e}`,h=480,g=[[`V1_1`,`Одна колонка`,1],[`V2_1`,`Две колонки, основная слева`,2],[`V2_2`,`Две колонки, основная справа`,2],[`V3_1`,`Две колонки, справа узкая`,2],[`V3_2`,`Две колонки, слева узкая`,2],[`V3_3`,`Три колонки, центр шире`,3],[`V4_1`,`Две равные колонки`,2],[`V4_2`,`Три равные колонки`,3],[`V5_1`,`Фиксированная слева и центрированная`,2]],_=e=>g.find(([t])=>t===e)?.[1]??e,we=e=>g.find(([,t])=>t===e)?.[0]??`V1_1`,Te=e=>g.find(([t])=>t===e)?.[2]??1,v=e=>m(`frame-v-${e.slice(1).replace(`_`,`-`)}`),Ee={2560:`шире 1920 px`,1920:`Large`,1440:`Large`,1280:`Medium`,960:`Medium`},y=e=>`${e} px, ${Ee[e]}`,b=()=>de().down(`xl`),x=(e,t)=>({boxSizing:`border-box`,height:`100%`,padding:t??(e?12:16),borderRadius:e?12:16,backgroundColor:i.surfaceSolidCard,boxShadow:ee.shadowDownSoftS}),De=`
.lt-marks > div > span[aria-hidden="true"] > span + span {
  font-size: 18px !important;
  line-height: 26px !important;
  padding: 0 7px !important;
  border-radius: 6px !important;
}
`,S=({children:e})=>(0,p.jsxs)(`div`,{className:`lt-frame`,children:[(0,p.jsx)(`style`,{children:De}),e]}),C=()=>(0,p.jsx)(`div`,{className:`lt-header`,style:{position:`fixed`,top:0,left:0,right:0,zIndex:100,backgroundColor:i.surfaceSolidCard,boxShadow:ee.shadowDownSoftS},children:(0,p.jsx)(d,{paddingTop:0,paddingBottom:0,minHeight:0,children:(0,p.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,height:72},children:(0,p.jsx)(s,{style:{fontSize:20,fontWeight:600},children:`Header FinAI`})})})}),w=(0,p.jsx)(ge,{title:`Page Title`}),T=({children:e})=>(0,p.jsx)(s,{style:{fontSize:20,lineHeight:`28px`,fontWeight:600},children:e}),E=({height:e=40})=>(0,p.jsx)(`div`,{className:`lt-el`,style:{height:e,borderRadius:8,backgroundColor:i.surfaceSolidSecondary}}),Oe=e=>{let t=[],n=0,r=``;return e.trim().split(``).forEach(e=>{e===`(`&&(n+=1),e===`)`&&--n,e===` `&&n===0?(r&&t.push(r),r=``):r+=e}),r&&t.push(r),t.flatMap(e=>{let t=e.match(/^repeat\((\d+),\s*(.+)\)$/);return t?Array(Number(t[1])).fill(t[2]??``):[e]})},ke=({index:e})=>{let t=b(),n=(0,f.useRef)(null),[r,i]=(0,f.useState)(``);return(0,f.useLayoutEffect)(()=>{let t=n.current;if(!t)return;let r=()=>{let n=t.closest(`.layout__main`),r=n?Oe(getComputedStyle(n).getPropertyValue(`--pageLayout-container-grid-template-column`)):[],a=r[e%Math.max(r.length,1)]??``,o=Math.round(t.getBoundingClientRect().width);i(a.includes(`fr`)?`Fill · ${o} px`:`${o} px`)},a=new ResizeObserver(r);return a.observe(t),r(),()=>a.disconnect()},[e]),(0,p.jsx)(`div`,{ref:n,style:x(t),children:(0,p.jsx)(T,{children:r})})},Ae=e=>Array.from({length:Te(e)},(e,t)=>(0,p.jsx)(ke,{index:t},t)),D=({variant:e})=>(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(C,{}),(0,p.jsx)(d,{children:(0,p.jsx)(u,{variant:e,marginBottom:`0`,headerSlot:w,mainSlot:Ae(e)})})]}),O=e=>({name:`Окно: ${_(e)}`,parameters:{layout:`fullscreen`},render:()=>(0,p.jsx)(S,{children:(0,p.jsx)(D,{variant:e})})}),k=O(`V1_1`),A=O(`V2_1`),j=O(`V2_2`),M=O(`V3_1`),N=O(`V3_2`),P=O(`V3_3`),F=O(`V4_1`),I=O(`V4_2`),L=O(`V5_1`),je=[`2560 px`,`1920 px`,`1440 px`,`1280 px`,`960 px`],R={name:`Живая настройка`,args:{Раскладка:_(`V2_1`),"Ширина экрана":`1440 px`},argTypes:{Раскладка:{control:`select`,options:g.map(([,e])=>e),description:`Раскладка колонок контента`},"Ширина экрана":{control:`inline-radio`,options:je,description:`Ширина окна браузера`}},render:e=>{let t=parseInt(e[`Ширина экрана`],10);return(0,p.jsx)(me,{storyId:v(we(e.Раскладка)),width:t,height:h,caption:y(t)})}},Me=[{a:`&`,b:`.layout__root`,dir:`h`,tone:`outer`},{a:`.layout__root`,b:`&`,dir:`h`,tone:`outer`},{a:`.lt-header`,b:`.layout__header`,dir:`v`,tone:`outer`},{a:`.layout__main`,b:`&`,dir:`v`,tone:`outer`},{a:`.layout__header`,b:`.layout__main`,dir:`v`,tone:`inner`},{a:`.layout__item:nth-child(1)`,b:`.layout__item:nth-child(2)`,dir:`h`,tone:`inner`}],z={name:`Окно: отступы`,parameters:{layout:`fullscreen`},render:()=>(0,p.jsx)(S,{children:(0,p.jsx)(`div`,{className:`lt-marks`,children:(0,p.jsx)(l,{gaps:Me,children:(0,p.jsx)(D,{variant:`V2_1`})})})})},B=({storyId:e,widths:t,height:n=h})=>(0,p.jsx)(`div`,{style:{display:`grid`,gap:24},children:t.map(t=>(0,p.jsx)(me,{storyId:e,width:t,height:n,caption:y(t)},t))}),V={name:`Отступы на живом компоненте`,render:()=>(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(B,{storyId:m(`frame-spacing`),widths:[1440,1280]}),(0,p.jsx)(c,{})]})},H=({label:e,options:t,value:n,onChange:r})=>(0,p.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:8,marginBottom:20},children:[(0,p.jsx)(s,{style:{marginRight:4,fontWeight:600},children:e}),t.map(([e,t])=>(0,p.jsx)(oe,{size:`xs`,view:e===n?`accent`:`secondary`,onClick:()=>r(e),children:t},e))]}),Ne=()=>{let[e,t]=(0,f.useState)(`V2_1`);return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(H,{label:`Раскладка`,options:g.map(([e,t])=>[e,t]),value:e,onChange:t}),(0,p.jsx)(B,{storyId:v(e),widths:[1440,1280]})]})},U={name:`Колонки`,render:()=>(0,p.jsx)(Ne,{})},W=({title:e,count:t=3,left:n=!1})=>{let r=b(),i=r?12:16;return(0,p.jsx)(`div`,{className:`lt-marks`,style:{height:`100%`},children:(0,p.jsxs)(l,{style:x(r),gaps:[{a:`&`,b:`.lt-el`,dir:`v`},{a:`.lt-el`,b:`.lt-el + .lt-el`,dir:`v`},...n?[{a:`&`,b:`.lt-el + .lt-el`,dir:`h`}]:[]],children:[(0,p.jsx)(`div`,{style:{display:`grid`,gap:i},children:Array.from({length:t},(e,t)=>(0,p.jsx)(E,{height:t===0?56:40},t))}),(0,p.jsx)(`div`,{style:{marginTop:24},children:(0,p.jsx)(T,{children:e})})]})})},G=(0,p.jsxs)(`div`,{style:{display:`grid`,gap:12,padding:`64px 16px 16px`},children:[(0,p.jsx)(T,{children:`Left Panel`}),(0,p.jsx)(E,{}),(0,p.jsx)(E,{}),(0,p.jsx)(E,{})]}),K=({buttonSize:e})=>(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(re,{size:e,view:`secondary`,children:(0,p.jsx)(ce,{color:`inherit`})}),(0,p.jsx)(re,{size:e,view:`secondary`,children:(0,p.jsx)(le,{color:`inherit`})})]}),Pe=[{a:`.lt-left`,b:`.lt-center`,dir:`h`,tone:`outer`},{a:`.lt-center`,b:`.lt-right`,dir:`h`,tone:`outer`}],q={name:`Окно: блоки контента`,parameters:{layout:`fullscreen`},render:()=>(0,p.jsx)(S,{children:(0,p.jsx)(`div`,{className:`lt-marks`,children:(0,p.jsxs)(l,{gaps:Pe,children:[(0,p.jsx)(C,{}),(0,p.jsx)(d,{children:(0,p.jsx)(u,{variant:`V3_1`,marginBottom:`0`,headerSlot:w,mainSlot:[(0,p.jsxs)(`div`,{style:{display:`flex`,height:`100%`},children:[(0,p.jsx)(ye,{maxWidth:280,containerProps:{className:`lt-left`},expandedContent:G,collapsedContent:K}),(0,p.jsx)(`div`,{className:`lt-center`,style:{flex:1,minWidth:0},children:(0,p.jsx)(W,{title:`Center Block`,count:4,left:!0})})]},`main`),(0,p.jsx)(`div`,{className:`lt-right`,style:{height:`100%`},children:(0,p.jsx)(W,{title:`Right Panel`})},`right`)]})})]})})})},J={name:`Блоки контента`,render:()=>(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(B,{storyId:m(`frame-content-blocks`),widths:[1440,1280],height:560}),(0,p.jsx)(c,{})]})},Fe=[{id:`name`,label:`Название`},{id:`status`,label:`Статус`},{id:`date`,label:`Дата`},{id:`sum`,label:`Сумма`}],Ie=[{id:`1`,name:`Договор поставки`,status:`Активен`,date:`12.03.2026`,sum:`120 000`},{id:`2`,name:`Счёт на оплату`,status:`Оплачен`,date:`15.03.2026`,sum:`48 500`},{id:`3`,name:`Акт сверки`,status:`Черновик`,date:`18.03.2026`,sum:`0`}],Le=()=>{let e=b();return(0,p.jsxs)(`div`,{style:{maxWidth:720},children:[(0,p.jsx)(l,{style:{...x(e,8),width:`fit-content`},gaps:[{a:`&`,b:`.lt-table`,dir:`h`},{a:`&`,b:`.lt-table`,dir:`v`},{a:`.lt-table`,b:`&`,dir:`h`},{a:`.lt-table`,b:`&`,dir:`v`}],children:(0,p.jsx)(`div`,{className:`lt-table`,children:(0,p.jsx)(te,{view:`default`,size:`s`,borderVariant:`rows`,columns:Fe,data:Ie})})}),(0,p.jsx)(c,{})]})},Y={name:`Блок, где только таблица`,render:()=>(0,p.jsx)(Le,{})},Re=({children:e})=>{let t=(0,f.useRef)(null),[n,r]=(0,f.useState)();return(0,f.useLayoutEffect)(()=>{let e=t.current?.querySelector(`.lt-left`);if(!e)return;let n=()=>r(Math.round(e.getBoundingClientRect().width)),i=new ResizeObserver(n);return i.observe(e),n(),()=>i.disconnect()},[]),(0,p.jsxs)(`div`,{ref:t,style:{position:`relative`,display:`flex`,height:`100%`},children:[e,n?(0,p.jsx)(`span`,{"aria-hidden":`true`,style:{position:`absolute`,left:n/2,bottom:24,transform:`translateX(-50%)`,padding:`0 7px`,borderRadius:6,font:`500 18px/26px sans-serif`,color:`#fff`,backgroundColor:`rgb(31, 35, 40)`,whiteSpace:`nowrap`,pointerEvents:`none`,zIndex:20},children:n}):null]})},X=({collapsed:e})=>{let t=b(),n=(0,f.useState)(e);return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(C,{}),(0,p.jsx)(d,{children:(0,p.jsx)(u,{variant:`V1_1`,marginBottom:`0`,headerSlot:w,mainSlot:(0,p.jsxs)(Re,{children:[(0,p.jsx)(ye,{collapseState:n,containerProps:{className:`lt-left`},expandedContent:G,collapsedContent:K}),(0,p.jsx)(`div`,{style:{flex:1,minWidth:0},children:(0,p.jsx)(`div`,{style:x(t),children:(0,p.jsx)(T,{children:`Center Block`})})})]})})})]})},Z={name:`Окно: Left Panel, Collapsed=Off`,parameters:{layout:`fullscreen`},render:()=>(0,p.jsx)(S,{children:(0,p.jsx)(X,{collapsed:!1})})},Q={name:`Окно: Left Panel, Collapsed=On`,parameters:{layout:`fullscreen`},render:()=>(0,p.jsx)(S,{children:(0,p.jsx)(X,{collapsed:!0})})},ze=()=>{let[e,t]=(0,f.useState)(`off`);return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(H,{label:`Collapsed`,options:[[`off`,`Collapsed=Off`],[`on`,`Collapsed=On`]],value:e,onChange:t}),(0,p.jsx)(B,{storyId:m(`frame-left-panel-${e}`),widths:[1440,1280]})]})},$={name:`Ширина Left Panel`,render:()=>(0,p.jsx)(ze,{})},Be=[`FrameV1_1`,`FrameV2_1`,`FrameV2_2`,`FrameV3_1`,`FrameV3_2`,`FrameV3_3`,`FrameV4_1`,`FrameV4_2`,`FrameV5_1`,`Playground`,`FrameSpacing`,`SpacingLive`,`Columns`,`FrameContentBlocks`,`ContentBlocks`,`TableBlock`,`FrameLeftPanelOff`,`FrameLeftPanelOn`,`LeftPanelWidth`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`frameStory('V1_1')`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`frameStory('V2_1')`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`frameStory('V2_2')`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`frameStory('V3_1')`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`frameStory('V3_2')`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`frameStory('V3_3')`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`frameStory('V4_1')`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`frameStory('V4_2')`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`frameStory('V5_1')`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Живая настройка',
  args: {
    Раскладка: variantName('V2_1'),
    'Ширина экрана': '1440 px'
  },
  argTypes: {
    Раскладка: {
      control: 'select',
      options: VARIANTS.map(([, name]) => name),
      description: 'Раскладка колонок контента'
    },
    'Ширина экрана': {
      control: 'inline-radio',
      options: WIDTHS,
      description: 'Ширина окна браузера'
    }
  },
  render: args => {
    const width = parseInt(args['Ширина экрана'], 10);
    return <ViewportFrame storyId={variantFrameId(variantByName(args['Раскладка']))} width={width} height={FRAME_HEIGHT} caption={caption(width)} />;
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Окно: отступы',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <Frame>
      <div className="lt-marks">
        <Measure gaps={SPACING_GAPS}>
          <Page variant="V2_1" />
        </Measure>
      </div>
    </Frame>
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Отступы на живом компоненте',
  render: () => <>
      <Frames storyId={frameId('frame-spacing')} widths={[1440, 1280]} />
      <MeasureLegend />
    </>
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Колонки',
  render: () => <ColumnsDemo />
}`,...U.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Окно: блоки контента',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <Frame>
      <div className="lt-marks">
        <Measure gaps={BLOCK_GAPS}>
          <HeaderFinAI />
          <PageLayout>
            <Layout variant="V3_1" marginBottom="0" headerSlot={pageTitle} mainSlot={[<div key="main" style={{
            display: 'flex',
            height: '100%'
          }}>
                  <LeftPanel maxWidth={280} containerProps={{
              className: 'lt-left'
            }} expandedContent={panelContent} collapsedContent={panelCollapsed} />
                  <div className="lt-center" style={{
              flex: 1,
              minWidth: 0
            }}>
                    <BlockMeasure title="Center Block" count={4} left />
                  </div>
                </div>, <div key="right" className="lt-right" style={{
            height: '100%'
          }}>
                  <BlockMeasure title="Right Panel" />
                </div>]} />
          </PageLayout>
        </Measure>
      </div>
    </Frame>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Блоки контента',
  render: () => <>
      <Frames storyId={frameId('frame-content-blocks')} widths={[1440, 1280]} height={560} />
      <MeasureLegend />
    </>
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Блок, где только таблица',
  render: () => <TableBlockDemo />
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Окно: Left Panel, Collapsed=Off',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <Frame>
      <LeftPanelPage collapsed={false} />
    </Frame>
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Окно: Left Panel, Collapsed=On',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <Frame>
      <LeftPanelPage collapsed />
    </Frame>
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Ширина Left Panel',
  render: () => <LeftPanelDemo />
}`,...$.parameters?.docs?.source}}}})))()}export{R as a,Ve as c,$ as i,J as n,V as o,Se as r,Y as s,U as t};