import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Xs as a,Zs as ee}from"./vendor-BkL9tTI9.js";import{a as te,o}from"./styled-components-Ld94tcEN.js";import{Ci as ne,Jr as re,Si as s,Yr as ie,_i as ae,da as oe,fi as c,gi as l,pi as se,ua as u}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{Vd as d,hA as f,rk as ce}from"./@salutejs/plasma-icons-DoO0V_wL.js";import{n as le}from"./icons-CTBMd2U2.js";import{di as ue,ui as de}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as fe,t as pe}from"./Box-DcxK8lxb.js";import{n as me,t as he}from"./TextField-DDPIiTI3.js";import{n as ge,t as p}from"./getFuncAsString-CisVH8gG.js";import{n as m,t as _e}from"./storySourceDoc-CZAtbknf.js";import{n as ve,t as h}from"./LeftPanel-C4vrbTfd.js";import{n as ye,t as g}from"./Widget-Doqkr6hU.js";import{n as be,t as xe}from"./PageTitle-B5_-_Ey2.js";import{a as Se,i as _}from"./Layout-B7WtekRD.js";import{n as Ce,t as v}from"./SplitView-D75m3oNp.js";import{n as we,t as y}from"./PageLayout-BFuZFXqO.js";var Te=n({Basic:()=>L,ForMicroFrontHeader:()=>Z,FullComboLongContent:()=>Y,LeftPanelWithSplitView:()=>q,SplitViewWithLongContent:()=>U,WithLeftPanel:()=>G,WithLongContent:()=>z,WithSplitView:()=>V,WithTwoColumns:()=>R,__namedExportsOrder:()=>Q,default:()=>I});function Ee(){let[e,t]=(0,b.useState)(!0);return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(T,{children:[`Шапка микрофронта (fixed)`,(0,x.jsx)(u,{size:`xs`,view:e?`secondary`:`accent`,onClick:()=>t(e=>!e),children:e?`Закрыть сайдбар`:`Открыть сайдбар`})]}),(0,x.jsx)(y,{children:(0,x.jsx)(v,{insidePageLayout:!0,mainContent:(0,x.jsx)(_,{variant:`V1_1`,marginTop:`0`,marginBottom:`0`,paddingTop:`16px`,headerSlot:A,mainSlot:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(E,{children:`Основной контент. SplitView с insidePageLayout компенсирует padding-inline PageLayout через отрицательный margin-right.`}),(0,x.jsx)(E,{children:`Ещё один блок`})]})}),sidebar:{content:(0,x.jsxs)(k,{children:[(0,x.jsxs)(g,{children:[(0,x.jsx)(g.Header,{title:`Детали`}),(0,x.jsx)(g.Content,{children:`Информация о записи`})]}),(0,x.jsxs)(g,{children:[(0,x.jsx)(g.Header,{title:`Действия`}),(0,x.jsx)(g.Content,{children:(0,x.jsxs)(l,{mainAxisGap:8,orientation:`vertical`,children:[(0,x.jsx)(u,{size:`s`,view:`accent`,stretching:`filled`,children:`Утвердить`}),(0,x.jsx)(u,{size:`s`,view:`secondary`,stretching:`filled`,children:`Отклонить`})]})})]})]}),isOpened:e,defaultWidthPercent:30}})})]})}function De(){let[e,t]=(0,b.useState)(!0);return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(T,{children:[`Шапка микрофронта (fixed)`,(0,x.jsxs)(u,{size:`xs`,view:`secondary`,onClick:()=>t(e=>!e),children:[e?`Скрыть`:`Показать`,` сайдбар`]})]}),(0,x.jsx)(y,{children:(0,x.jsx)(v,{insidePageLayout:!0,mainContent:(0,x.jsx)(_,{variant:`V1_1`,marginTop:`0`,marginBottom:`0`,paddingTop:`16px`,headerSlot:A,mainSlot:(0,x.jsx)(P,{count:25})}),sidebar:{content:(0,x.jsx)(k,{children:(0,x.jsxs)(g,{children:[(0,x.jsx)(g.Header,{title:`Фильтры`}),(0,x.jsx)(g.Content,{children:`Sticky sidebar — не скроллится вместе с основным контентом`})]})}),isOpened:e,defaultWidthPercent:25}})})]})}function Oe(){let[e,t]=(0,b.useState)(!1),[n,r]=(0,b.useState)(280);return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(T,{children:`Шапка микрофронта (fixed)`}),(0,x.jsx)(y,{children:(0,x.jsx)(_,{variant:`V1_1`,marginBottom:`0`,headerSlot:A,mainSlot:(0,x.jsxs)(D,{children:[(0,x.jsx)(h,{collapseState:[e,t],widthState:[n,r],maxWidth:360,expandedContent:(0,x.jsx)(M,{}),collapsedContent:(0,x.jsx)(N,{}),collapsedFooterContent:(0,x.jsx)(c,{size:`s`,view:`secondary`,children:(0,x.jsx)(f,{})})}),(0,x.jsxs)(O,{children:[(0,x.jsx)(E,{children:`Контент страницы «Дашборд»`}),(0,x.jsx)(E,{style:{marginTop:12},children:`LeftPanel сворачивается / разворачивается. Layout адаптируется.`}),(0,x.jsx)(E,{style:{marginTop:12},children:`Дополнительный блок контента`}),(0,x.jsx)(E,{style:{marginTop:12},children:`Ещё один блок для демонстрации высоты`})]})]})})})]})}function ke(){let[e,t]=(0,b.useState)(!1),[n,r]=(0,b.useState)(260),[i,a]=(0,b.useState)(!0);return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(T,{children:[`Шапка микрофронта (fixed)`,(0,x.jsx)(u,{size:`xs`,view:i?`secondary`:`accent`,onClick:()=>a(e=>!e),children:i?`Скрыть детали`:`Показать детали`})]}),(0,x.jsx)(y,{children:(0,x.jsx)(v,{insidePageLayout:!0,mainContent:(0,x.jsx)(_,{variant:`V1_1`,marginTop:`0`,marginBottom:`0`,paddingTop:`16px`,style:{height:`100%`},headerSlot:A,mainSlot:(0,x.jsxs)(D,{children:[(0,x.jsx)(h,{collapseState:[e,t],widthState:[n,r],maxWidth:360,expandedContent:(0,x.jsx)(M,{}),collapsedContent:(0,x.jsx)(N,{}),collapsedFooterContent:(0,x.jsx)(c,{size:`s`,view:`secondary`,children:(0,x.jsx)(f,{})})}),(0,x.jsxs)(O,{children:[(0,x.jsx)(E,{children:`Таблица или список записей. Выбор записи открывает панель деталей справа через SplitView.`}),(0,x.jsx)(E,{style:{marginTop:12},children:`Ещё один блок контента`})]})]})}),sidebar:{content:(0,x.jsxs)(k,{children:[(0,x.jsxs)(g,{children:[(0,x.jsx)(g.Header,{title:`Детали записи`}),(0,x.jsxs)(g.Content,{children:[(0,x.jsx)(`p`,{children:`ID: 12345`}),(0,x.jsx)(`p`,{children:`Статус: Активна`}),(0,x.jsx)(`p`,{children:`Дата: 15.03.2026`})]})]}),(0,x.jsxs)(g,{children:[(0,x.jsx)(g.Header,{title:`Действия`}),(0,x.jsx)(g.Content,{children:(0,x.jsxs)(l,{mainAxisGap:8,orientation:`vertical`,children:[(0,x.jsx)(u,{size:`s`,view:`accent`,stretching:`filled`,children:`Редактировать`}),(0,x.jsx)(u,{size:`s`,view:`secondary`,stretching:`filled`,children:`Архивировать`})]})})]})]}),isOpened:i,defaultWidthPercent:30}})})]})}function Ae(){let[e,t]=(0,b.useState)(!1),[n,r]=(0,b.useState)(260),[i,a]=(0,b.useState)(!0);return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(T,{children:[`Шапка микрофронта (fixed)`,(0,x.jsx)(u,{size:`xs`,view:`secondary`,onClick:()=>a(e=>!e),children:i?`Скрыть`:`Показать`})]}),(0,x.jsx)(y,{children:(0,x.jsx)(v,{insidePageLayout:!0,mainContent:(0,x.jsx)(_,{variant:`V1_1`,marginTop:`0`,marginBottom:`0`,paddingTop:`16px`,style:{height:`100%`},headerSlot:A,mainSlot:(0,x.jsxs)(D,{children:[(0,x.jsx)(h,{collapseState:[e,t],widthState:[n,r],maxWidth:360,expandedContent:(0,x.jsx)(M,{}),collapsedContent:(0,x.jsx)(N,{}),collapsedFooterContent:(0,x.jsx)(c,{size:`s`,view:`secondary`,children:(0,x.jsx)(f,{})})}),(0,x.jsx)(O,{children:(0,x.jsx)(P,{count:20})})]})}),sidebar:{content:(0,x.jsx)(k,{children:(0,x.jsxs)(g,{children:[(0,x.jsx)(g.Header,{title:`Sticky sidebar`}),(0,x.jsx)(g.Content,{children:`Этот sidebar остаётся на месте при прокрутке основного контента.`})]})}),isOpened:i,defaultWidthPercent:25}})})]})}var b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ge(),_e(),fe(),oe(),ne(),ae(),se(),ve(),ie(),ee(),be(),Ce(),me(),ye(),le(),Se(),we(),ue(),b=t(r(),1),te(),x=i(),S=72,C=o.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  --global-header-height: ${S}px;
  background: ${de.surfaceSolidCard};
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
`,w=o.div`
  display: flex;
  align-items: center;
  height: ${S}px;
  font-size: 14px;
  gap: 12px;
`,T=({children:e})=>(0,x.jsx)(C,{children:(0,x.jsx)(y,{paddingTop:0,paddingBottom:0,minHeight:0,children:(0,x.jsx)(w,{children:e})})}),E=o(pe)`
  background: ${({$bg:e})=>e??`#f0f0f0`};
  border-radius: 8px;
  padding: 16px;
  min-height: 120px;
`,D=o.div`
  display: flex;
  height: 100%;
`,O=o.div`
  flex: 1;
  min-width: 0;
`,k=o.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,A=(0,x.jsx)(xe,{breadcrumbs:{items:[{title:`Главная`,href:`#`},{title:`Раздел`}]},title:`Заголовок страницы`,subtitle:`Описание страницы или подзаголовок`,titleSlot:(0,x.jsx)(u,{size:`xs`,view:`secondary`,children:`Действие`}),rightSlot:(0,x.jsxs)(l,{mainAxisGap:8,children:[(0,x.jsx)(u,{size:`s`,view:`secondary`,children:`Отмена`}),(0,x.jsx)(u,{size:`s`,view:`accent`,children:`Сохранить`})]})}),j=[{label:`Дашборд`,value:`dashboard`},{label:`Аналитика`,value:`analytics`},{label:`Отчёты`,value:`reports`},{label:`Справочники`,value:`references`},{label:`Журнал операций`,value:`journal`},{label:`Пользователи`,value:`users`},{label:`Роли и доступы`,value:`roles`},{label:`Настройки`,value:`settings`}],M=()=>(0,x.jsxs)(g,{$css:{overflow:`hidden`},children:[(0,x.jsx)(g.Header,{title:`Навигация`,$css:{overflow:`hidden`},bottomBlock:(0,x.jsx)(he,{})}),(0,x.jsx)(g.Content,{children:(0,x.jsx)(re,{children:j.map(e=>(0,x.jsx)(a,{children:e.label},e.value))})}),(0,x.jsx)(g.Footer,{children:(0,x.jsx)(u,{view:`secondary`,stretching:`filled`,size:`s`,children:`Все разделы`})})]}),N=()=>(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(c,{size:`s`,view:`secondary`,children:(0,x.jsx)(d,{})}),(0,x.jsx)(c,{size:`s`,view:`secondary`,children:(0,x.jsx)(f,{})}),(0,x.jsx)(s,{items:j,portal:`document`,children:(0,x.jsx)(c,{size:`s`,view:`secondary`,children:(0,x.jsx)(ce,{})})})]}),P=({count:e=15})=>(0,x.jsx)(x.Fragment,{children:Array.from({length:e},(e,t)=>(0,x.jsxs)(E,{style:{marginBottom:12},children:[`Блок контента #`,t+1]},t))}),F=`
    import { useState } from 'react';
    import {
        IconGroupOutline,
        IconHierarchy,
        IconSearch,
    } from '@daisforge/ui/icons';
    import {
        Button,
        Dropdown,
        IconButton,
        Layout,
        LeftPanel,
        List,
        ListItem,
        PageLayout,
        PageTitle,
        SplitView,
        TextFieldSearch,
        Widget,
    } from '@daisforge/ui';
    import styled from 'styled-components';

    const FlexContainer = styled.div\`
      display: flex;
      height: 100%;
    \`;

    const MainArea = styled.div\`
      flex: 1;
      min-width: 0;
    \`;
`,I={title:`Layout Organisms/PageLayout`,component:y,tags:[`!autodocs`],parameters:{layout:`fullscreen`,docs:{toc:!0}}},L={name:`Базовый`,...m({preCode:F}),render:()=>(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(T,{children:`Шапка микрофронта (fixed)`}),(0,x.jsx)(y,{children:(0,x.jsx)(_,{variant:`V1_1`,marginBottom:`0`,headerSlot:A,mainSlot:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(E,{children:`Основной контент`}),(0,x.jsx)(E,{children:`Ещё один блок контента`})]})})})]})},R={name:`Двухколоночная раскладка`,...m({preCode:F}),render:()=>(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(T,{children:`Шапка микрофронта (fixed)`}),(0,x.jsx)(y,{children:(0,x.jsx)(_,{variant:`V2_1`,marginBottom:`0`,headerSlot:A,mainSlot:[(0,x.jsx)(E,{$bg:`#dfffdf`,children:`Левая колонка (основная)`},`left`),(0,x.jsx)(E,{$bg:`#dfdfff`,children:`Правая колонка`},`right`)]})})]})},z={name:`Страничный скролл`,...m({preCode:F}),render:()=>(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(T,{children:`Шапка микрофронта (fixed)`}),(0,x.jsx)(y,{children:(0,x.jsx)(_,{variant:`V1_1`,marginBottom:`0`,headerSlot:A,mainSlot:(0,x.jsx)(P,{count:20})})})]})},B=`${F}
${p(`packages/storybook/src/stories/PageLayout/PageLayout.stories.tsx`,`WithSplitViewTemplate`)}
`,V={name:`SplitView (toggle sidebar)`,...m({previewSource:`shown`,code:B}),render:Ee},H=`${F}
${p(`packages/storybook/src/stories/PageLayout/PageLayout.stories.tsx`,`SplitViewLongContentTemplate`)}
`,U={name:`SplitView + длинный контент`,...m({previewSource:`shown`,code:H}),render:De},W=`${F}
${p(`packages/storybook/src/stories/PageLayout/PageLayout.stories.tsx`,`WithLeftPanelTemplate`)}
`,G={name:`LeftPanel + Layout`,...m({previewSource:`shown`,code:W}),render:Oe},K=`${F}
${p(`packages/storybook/src/stories/PageLayout/PageLayout.stories.tsx`,`LeftPanelWithSplitViewTemplate`)}
`,q={name:`LeftPanel + SplitView`,...m({previewSource:`shown`,code:K}),render:ke},J=`${F}
${p(`packages/storybook/src/stories/PageLayout/PageLayout.stories.tsx`,`FullComboLongTemplate`)}
`,Y={name:`LeftPanel + SplitView + скролл`,...m({previewSource:`shown`,code:J}),render:Ae},X=o.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 72px;
`,Z={name:`Для шапки микрофронта`,...m({preCode:F,previewSource:`shown`}),render:()=>(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(C,{children:(0,x.jsx)(y,{paddingTop:0,paddingBottom:0,minHeight:0,children:(0,x.jsxs)(X,{children:[(0,x.jsx)(`span`,{style:{fontWeight:600},children:`Логотип`}),(0,x.jsxs)(l,{mainAxisGap:8,children:[(0,x.jsx)(u,{size:`s`,view:`secondary`,children:`Раздел 1`}),(0,x.jsx)(u,{size:`s`,view:`secondary`,children:`Раздел 2`}),(0,x.jsx)(u,{size:`s`,view:`accent`,children:`Профиль`})]})]})})}),(0,x.jsx)(y,{children:(0,x.jsx)(_,{variant:`V1_1`,marginBottom:`0`,headerSlot:A,mainSlot:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(E,{children:[`Основной контент страницы. Шапка сверху обёрнута в PageLayout с paddingTop=`,`{0}`,`, paddingBottom=`,`{0}`,` и minHeight=`,`{0}`,`.`]}),(0,x.jsx)(E,{children:`Ещё один блок контента`}),(0,x.jsx)(E,{children:`Третий блок`})]})})})]})},Q=[`Basic`,`WithTwoColumns`,`WithLongContent`,`WithSplitView`,`SplitViewWithLongContent`,`WithLeftPanel`,`LeftPanelWithSplitView`,`FullComboLongContent`,`ForMicroFrontHeader`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Базовый',
  ...storySourceDoc({
    preCode
  }),
  render: () => <>
      <FakeHeader>Шапка микрофронта (fixed)</FakeHeader>
      <PageLayout>
        <Layout variant="V1_1" marginBottom="0" headerSlot={DefaultPageHeader} mainSlot={<>
              <ContentBlock>Основной контент</ContentBlock>
              <ContentBlock>Ещё один блок контента</ContentBlock>
            </>} />
      </PageLayout>
    </>
}`,...L.parameters?.docs?.source},description:{story:"##### Базовый пример\n\n`PageLayout` + `Layout V1_1` + имитация fixed-шапки микрофронта.\nШапка задаёт CSS-переменную `--global-header-height`, `PageLayout`\nавтоматически подхватывает её для `padding-top`.\n\nℹ️ Для просмотра примера нажми `Show code`.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Двухколоночная раскладка',
  ...storySourceDoc({
    preCode
  }),
  render: () => <>
      <FakeHeader>Шапка микрофронта (fixed)</FakeHeader>
      <PageLayout>
        <Layout variant="V2_1" marginBottom="0" headerSlot={DefaultPageHeader} mainSlot={[<ContentBlock key="left" $bg="#dfffdf">
              Левая колонка (основная)
            </ContentBlock>, <ContentBlock key="right" $bg="#dfdfff">
              Правая колонка
            </ContentBlock>]} />
      </PageLayout>
    </>
}`,...R.parameters?.docs?.source},description:{story:"##### Двухколоночная раскладка\n\n`PageLayout` + `Layout V2_1` — основная колонка слева, дополнительная справа.\n\nℹ️ Для просмотра примера нажми `Show code`.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Страничный скролл',
  ...storySourceDoc({
    preCode
  }),
  render: () => <>
      <FakeHeader>Шапка микрофронта (fixed)</FakeHeader>
      <PageLayout>
        <Layout variant="V1_1" marginBottom="0" headerSlot={DefaultPageHeader} mainSlot={<LongContentBlocks count={20} />} />
      </PageLayout>
    </>
}`,...z.parameters?.docs?.source},description:{story:"##### Страничный скролл\n\nДлинный контент внутри `PageLayout`. `min-height: 100dvh` обеспечивает\nкорректную работу скролла страницы.\n\nℹ️ Для просмотра примера нажми `Show code`.",...z.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'SplitView (toggle sidebar)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: withSplitViewCode
  }),
  render: WithSplitViewTemplate
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'SplitView + длинный контент',
  ...storySourceDoc({
    previewSource: 'shown',
    code: splitViewLongContentCode
  }),
  render: SplitViewLongContentTemplate
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'LeftPanel + Layout',
  ...storySourceDoc({
    previewSource: 'shown',
    code: withLeftPanelCode
  }),
  render: WithLeftPanelTemplate
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'LeftPanel + SplitView',
  ...storySourceDoc({
    previewSource: 'shown',
    code: leftPanelWithSplitViewCode
  }),
  render: LeftPanelWithSplitViewTemplate
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'LeftPanel + SplitView + скролл',
  ...storySourceDoc({
    previewSource: 'shown',
    code: fullComboLongCode
  }),
  render: FullComboLongTemplate
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Для шапки микрофронта',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => <>
      <FixedHeaderWrapper>
        <PageLayout paddingTop={0} paddingBottom={0} minHeight={0}>
          <MicroFrontHeaderContent>
            <span style={{
            fontWeight: 600
          }}>Логотип</span>
            <Flow mainAxisGap={8}>
              <Button size="s" view="secondary">
                Раздел 1
              </Button>
              <Button size="s" view="secondary">
                Раздел 2
              </Button>
              <Button size="s" view="accent">
                Профиль
              </Button>
            </Flow>
          </MicroFrontHeaderContent>
        </PageLayout>
      </FixedHeaderWrapper>
      <PageLayout>
        <Layout variant="V1_1" marginBottom="0" headerSlot={DefaultPageHeader} mainSlot={<>
              <ContentBlock>
                Основной контент страницы. Шапка сверху обёрнута в PageLayout с
                paddingTop={'{0}'}, paddingBottom={'{0}'} и minHeight={'{0}'}.
              </ContentBlock>
              <ContentBlock>Ещё один блок контента</ContentBlock>
              <ContentBlock>Третий блок</ContentBlock>
            </>} />
      </PageLayout>
    </>
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,Te as t};