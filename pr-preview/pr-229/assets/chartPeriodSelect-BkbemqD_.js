import{r as o,b as t}from"./react-UEdzNlUe.js";import{S as s}from"./Select-B5vX9RFd.js";import{q as d}from"./styled-components-CxzYahXk.js";const c=d.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);

  /* Временная форма из макета. Заменить переменные публичным API атомарного Select,
     когда команда SDDS добавит настройку капсулы и её внутренних отступов. */
  [role='combobox'] {
    --plasma-select-border-radius: 999px;
    --plasma-select-button-padding: 10px;
    --plasma-select-target-height: calc(
      var(--plasma-select-font-line-height, 16px) + 8px
    );
  }
`;function r({label:u,value:a,options:i,onChange:l}){const e=o.useRef(null);return t.jsxDEV(c,{ref:e,children:t.jsxDEV(s,{label:u,target:"button-like",size:"xs",view:"secondary",mode:"radio",items:[...i],value:a,onChange:n=>l(n),placement:"bottom",listWidth:"max-content",listMaxHeight:"240px",portal:e,flip:!0,shift:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect.tsx",lineNumber:17,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect.tsx",lineNumber:16,columnNumber:5},this)}try{r.displayName="ChartPeriodSelect",r.__docgenInfo={description:"Переключает период данных в шапке аналитической карточки.",displayName:"ChartPeriodSelect",props:{label:{defaultValue:null,description:"Доступное название выбора периода.",name:"label",required:!0,type:{name:"string"}},value:{defaultValue:null,description:"Выбранный диапазон данных.",name:"value",required:!0,type:{name:"string"}},options:{defaultValue:null,description:"",name:"options",required:!0,type:{name:"readonly { value: string; label: string; }[]"}},onChange:{defaultValue:null,description:"Приложение обновляет данные карточки при выборе диапазона.",name:"onChange",required:!0,type:{name:"(value: string) => void"}}}}}catch{}export{r as C};
