import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,o as i}from"./styled-components-CP4U3poo.js";import{n as a,t as o}from"./Select-V4EnOMsB.js";var s;function c(){return(c=e((()=>{r(),s=i.div`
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
`})))()}function l({label:e,value:t,options:n,onChange:r}){let i=(0,u.useRef)(null);return(0,d.jsx)(s,{ref:i,children:(0,d.jsx)(o,{label:e,target:`button-like`,size:`xs`,view:`secondary`,mode:`radio`,items:[...n],value:t,onChange:e=>r(e),placement:`bottom`,listWidth:`max-content`,listMaxHeight:`240px`,portal:i,flip:!0,shift:!0})})}var u,d;function f(){return(f=e((()=>{a(),u=t(),c(),d=n()})))()}export{f as n,l as t};