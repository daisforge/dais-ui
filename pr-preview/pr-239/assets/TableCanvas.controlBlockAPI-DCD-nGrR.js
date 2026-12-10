import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-D6YT14Rt.js";import{Tn as i,wn as a}from"./vendor-CjiLN_Yx.js";import{n as o,t as s}from"./TypeSourceViewer-Bp_zEqtQ.js";import{n as c,t as l}from"./getTypeAsString-Bz2EmRkO.js";function u(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(n,{title:`Локальные компоненты/TableCanvas/ControlBlock/API`}),`
`,(0,f.jsx)(t.h1,{id:`controlblock-api`,children:`ControlBlock API`}),`
`,(0,f.jsx)(t.h2,{id:`controlblockconfig`,children:`ControlBlockConfig`}),`
`,(0,f.jsx)(s,{filePath:`packages/ui-kit/src/components/TableCanvas/types/table-config.type.ts`,typeName:`ControlBlockConfig`,language:`ts`}),`
`,(0,f.jsx)(t.h2,{id:`controlblockbuttonprops`,children:`ControlBlockButtonProps`}),`
`,(0,f.jsx)(t.pre,{children:(0,f.jsx)(t.code,{className:`language-ts`,children:`export const controlButtonDefaultProps = {
  size: 's',
  view: 'linkDefault',
} as const;
`})}),`
`,(0,f.jsx)(s,{filePath:`packages/ui-kit/src/components/TableCanvas/widgets/control-block/control-block-button.types.tsx`,typeName:`ButtonProps`,language:`ts`,postSource:`
${l(`packages\\ui-kit\\src\\components\\TableCanvas\\widgets\\control-block\\control-block-button.types.tsx`,`LinkButtonProps`)} \n
${l(`packages\\ui-kit\\src\\components\\TableCanvas\\widgets\\control-block\\control-block-button.types.tsx`,`LinkButtonView`)} \n
${l(`packages\\ui-kit\\src\\components\\TableCanvas\\widgets\\control-block\\control-block-button.types.tsx`,`ControlBlockButtonProps`)} \n
`}),`
`,(0,f.jsx)(t.h2,{id:`featureitem-v20`,children:`FeatureItem (v2.0)`}),`
`,(0,f.jsxs)(t.p,{children:[`Кастомная фича в `,(0,f.jsx)(t.code,{children:`tableConfig.controlBlock.customFeatures`}),`. Иконку в панели задают через `,(0,f.jsx)(t.code,{children:`Icon`}),` или `,(0,f.jsx)(t.code,{children:`CustomIconRender`}),`, поведение в дропдауне — через `,(0,f.jsx)(t.code,{children:`details`}),`. Флаги `,(0,f.jsx)(t.code,{children:`mandatory`}),` и `,(0,f.jsx)(t.code,{children:`canBeCompressedInToolsMenu`}),` ставятся здесь же, на фиче.`]}),`
`,(0,f.jsx)(s,{filePath:`packages/ui-kit/src/components/TableCanvas/widgets/control-block/types.ts`,typeName:`FeatureItem`,language:`ts`}),`
`,(0,f.jsx)(t.h2,{id:`featuredetails`,children:`FeatureDetails`}),`
`,(0,f.jsxs)(t.p,{children:[`Поле `,(0,f.jsx)(t.code,{children:`details`}),` у фичи (`,(0,f.jsx)(t.code,{children:`customFeatures[].details`}),`). Описывает, как фича выглядит в overflow-дропдауне (троеточие), куда она уезжает при компрессии. Раньше отвечал за правый сайдбар, имя сохранено для обратной совместимости.`]}),`
`,(0,f.jsx)(s,{filePath:`packages/ui-kit/src/components/TableCanvas/widgets/control-block/types.ts`,typeName:`FeatureDetails`,language:`ts`}),`
`,(0,f.jsx)(t.h2,{id:`featureiconrender`,children:`FeatureIconRender`}),`
`,(0,f.jsxs)(t.p,{children:[`Тип иконки в `,(0,f.jsx)(t.code,{children:`details.icon`}),` (для `,(0,f.jsx)(t.code,{children:`details`}),` типа `,(0,f.jsx)(t.code,{children:`button`}),` и `,(0,f.jsx)(t.code,{children:`select`}),`). Либо готовый узел, либо функция от контекста рендера. Функция нужна, чтобы подстроить размер иконки в дропдауне.`]}),`
`,(0,f.jsx)(s,{filePath:`packages/ui-kit/src/components/TableCanvas/widgets/control-block/types.ts`,typeName:`FeatureIconRender`,language:`ts`}),`
`,(0,f.jsx)(t.h2,{id:`dropdownrenderctx`,children:`DropdownRenderCtx`}),`
`,(0,f.jsxs)(t.p,{children:[`Контекст, который получают кастомные рендеры иконок (`,(0,f.jsx)(t.code,{children:`CustomIconRender`}),`, `,(0,f.jsx)(t.code,{children:`details.icon`}),` как функция, `,(0,f.jsx)(t.code,{children:`dropdownIconRender`}),` у кнопок). По нему потребитель сам подбирает размер иконки.`]}),`
`,(0,f.jsx)(s,{filePath:`packages/ui-kit/src/components/TableCanvas/widgets/control-block/types.ts`,typeName:`DropdownRenderCtx`,language:`ts`})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),a(),r(),o(),c()})))()}p();export{d as default};