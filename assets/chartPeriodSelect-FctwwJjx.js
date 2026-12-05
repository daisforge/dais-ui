import{r as o,j as t}from"./react-DYHuXpTF.js";import{S as s}from"./Select-BpreL1WD.js";import{q as p}from"./styled-components-CLO3DtMU.js";const d=p.div`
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
`;function a({label:u,value:r,options:l,onChange:i}){const e=o.useRef(null);return t.jsx(d,{ref:e,children:t.jsx(s,{label:u,target:"button-like",size:"xs",view:"secondary",mode:"radio",items:[...l],value:r,onChange:n=>i(n),placement:"bottom",listWidth:"max-content",listMaxHeight:"240px",portal:e,flip:!0,shift:!0})})}try{a.displayName="ChartPeriodSelect",a.__docgenInfo={description:"Переключает период данных в шапке аналитической карточки.",displayName:"ChartPeriodSelect",props:{label:{defaultValue:null,description:"Доступное название выбора периода.",name:"label",required:!0,type:{name:"string"}},value:{defaultValue:null,description:"Выбранный диапазон данных.",name:"value",required:!0,type:{name:"string"}},options:{defaultValue:null,description:"",name:"options",required:!0,type:{name:"readonly { value: string; label: string; }[]"}},onChange:{defaultValue:null,description:"Приложение обновляет данные карточки при выборе диапазона.",name:"onChange",required:!0,type:{name:"(value: string) => void"}}}}}catch{}export{a as C};
