import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-Cbdoa_vV.js";import{vi as i,yi as a}from"./vendor-oMduCzsR.js";import{n as o,t as s}from"./TypeSourceViewer-BtzlBS6x.js";function c(e){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,...a(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Organisms/AiAgentPopup/API`}),`
`,(0,u.jsx)(t.h1,{id:`aiagentpopup-api`,children:`AiAgentPopup API`}),`
`,(0,u.jsx)(t.h2,{id:`aiagentpopupprops`,children:`AiAgentPopupProps`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/AiAgentPopup/AiAgentPopup.types.ts`,typeName:`AiAgentPopupProps`}),`
`,(0,u.jsxs)(t.blockquote,{children:[`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`AiAgentPopup`}),` наследует базовые пропсы `,(0,u.jsx)(t.code,{children:`Popup`}),` из `,(0,u.jsx)(t.code,{children:`sdds-finai`}),`, кроме `,(0,u.jsx)(t.code,{children:`placement`}),`,
`,(0,u.jsx)(t.code,{children:`offset`}),`, `,(0,u.jsx)(t.code,{children:`draggable`}),` и `,(0,u.jsx)(t.code,{children:`resizable`}),`: позицией и ресайзом компонент управляет сам
через собственные пропсы.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`aiagentpopupposition`,children:`AiAgentPopupPosition`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/AiAgentPopup/AiAgentPopup.types.ts`,typeName:`AiAgentPopupPosition`}),`
`,(0,u.jsxs)(t.blockquote,{children:[`
`,(0,u.jsx)(t.p,{children:`Координаты левого верхнего угла окна относительно экрана, в px.`}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`aiagentpopuppositionstate`,children:`AiAgentPopupPositionState`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/AiAgentPopup/AiAgentPopup.types.ts`,typeName:`AiAgentPopupPositionState`}),`
`,(0,u.jsxs)(t.blockquote,{children:[`
`,(0,u.jsxs)(t.p,{children:[`Пара для полного внешнего управления позицией, как у `,(0,u.jsx)(t.code,{children:`useState`}),`. Если передана
в `,(0,u.jsx)(t.code,{children:`positionState`}),`, компонент не хранит позицию сам и не сохраняет её в localStorage.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`aiagentpopuptargetgap`,children:`AiAgentPopupTargetGap`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/AiAgentPopup/AiAgentPopup.types.ts`,typeName:`AiAgentPopupTargetGap`}),`
`,(0,u.jsxs)(t.blockquote,{children:[`
`,(0,u.jsxs)(t.p,{children:[`Отступ окна от `,(0,u.jsx)(t.code,{children:`targetRef`}),`. Число задаёт отступ только по горизонтали, объект с
полями `,(0,u.jsx)(t.code,{children:`x`}),` и `,(0,u.jsx)(t.code,{children:`y`}),` — смещение по обеим осям от правого верхнего угла таргета: `,(0,u.jsx)(t.code,{children:`y`}),` больше
нуля опускает окно, меньше нуля поднимает.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`aiagentpopupsize`,children:`AiAgentPopupSize`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/AiAgentPopup/AiAgentPopup.types.ts`,typeName:`AiAgentPopupSize`}),`
`,(0,u.jsx)(t.h2,{id:`aiagentpopupdragboundary`,children:`AiAgentPopupDragBoundary`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/AiAgentPopup/AiAgentPopup.types.ts`,typeName:`AiAgentPopupDragBoundary`}),`
`,(0,u.jsxs)(t.blockquote,{children:[`
`,(0,u.jsx)(t.p,{children:`Отступы от краёв экрана. Учитываются при перетаскивании, при ресайзе и при вычислении
начальной позиции.`}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`aiagentpopupresizableconfig`,children:`AiAgentPopupResizableConfig`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/AiAgentPopup/AiAgentPopup.types.ts`,typeName:`AiAgentPopupResizableConfig`}),`
`,(0,u.jsxs)(t.blockquote,{children:[`
`,(0,u.jsxs)(t.p,{children:[`Конфигурация ресайза атомарного `,(0,u.jsx)(t.code,{children:`Popup`}),`. В `,(0,u.jsx)(t.code,{children:`resizable`}),` можно передать её частично:
не заданные поля компонент заполняет своими значениями (активный угол по положению
окна, DF-иконка, минимум 360x360, пределы по краям экрана).`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`aiagentinputprops`,children:`AiAgentInputProps`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/AiAgentPopup/AiAgentPopup.types.ts`,typeName:`AiAgentInputProps`}),`
`,(0,u.jsxs)(t.blockquote,{children:[`
`,(0,u.jsxs)(t.p,{children:[`Поле ввода чата с овальным свечением позади. Наследует пропсы `,(0,u.jsx)(t.code,{children:`TextArea`}),`, кроме
`,(0,u.jsx)(t.code,{children:`contentRight`}),`: правая часть поля задаётся через `,(0,u.jsx)(t.code,{children:`rightSlot`}),`.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`aiagentleftpanelprops`,children:`AiAgentLeftPanelProps`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/AiAgentPopup/AiAgentPopup.types.ts`,typeName:`AiAgentLeftPanelProps`}),`
`,(0,u.jsxs)(t.blockquote,{children:[`
`,(0,u.jsxs)(t.p,{children:[`Левая панель окна: полоса иконок-разделов. Открытый раздел задаётся `,(0,u.jsx)(t.code,{children:`activeKey`}),`
(управляемо) или `,(0,u.jsx)(t.code,{children:`defaultActiveKey`}),`; смена приходит в `,(0,u.jsx)(t.code,{children:`onActiveKeyChange`}),` (ключ раздела
или `,(0,u.jsx)(t.code,{children:`null`}),` при закрытии).`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`aiagentleftpanelitem`,children:`AiAgentLeftPanelItem`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/AiAgentPopup/AiAgentPopup.types.ts`,typeName:`AiAgentLeftPanelItem`}),`
`,(0,u.jsxs)(t.blockquote,{children:[`
`,(0,u.jsxs)(t.p,{children:[`Пункт левой панели. Раздел: `,(0,u.jsx)(t.code,{children:`icon`}),` в полосе, `,(0,u.jsx)(t.code,{children:`title`}),` и `,(0,u.jsx)(t.code,{children:`content`}),` в раскрытом разделе.
Шапку с иконкой, заголовком и кнопкой закрытия со стрелкой компонент рисует сам; наполнение раздела
под шапкой задаёт потребитель. Кнопка-действие: `,(0,u.jsx)(t.code,{children:`icon`}),` и `,(0,u.jsx)(t.code,{children:`onClick`}),` без `,(0,u.jsx)(t.code,{children:`content`}),`,
раздел не открывается. У обоих видов есть `,(0,u.jsx)(t.code,{children:`placement`}),` (сверху или снизу полосы) и
`,(0,u.jsx)(t.code,{children:`disabled`}),`.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`aiagentleftpanelsectionitem`,children:`AiAgentLeftPanelSectionItem`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/AiAgentPopup/AiAgentPopup.types.ts`,typeName:`AiAgentLeftPanelSectionItem`}),`
`,(0,u.jsx)(t.h2,{id:`aiagentleftpanelactionitem`,children:`AiAgentLeftPanelActionItem`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/AiAgentPopup/AiAgentPopup.types.ts`,typeName:`AiAgentLeftPanelActionItem`})]})}function l(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),i(),r(),o()})))()}d();export{l as default};