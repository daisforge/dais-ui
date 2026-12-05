import{r as l,j as s}from"./react-DYHuXpTF.js";import{E as x,dd as f,dM as T,dN as g}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{q as h}from"./styled-components-CLO3DtMU.js";import{g as F}from"./sharedUtilsInputs-CyKJ_Y13.js";import{O as S}from"./@salutejs/sdds-finai-D91-XRRK.js";import{q as u}from"./@salutejs/plasma-icons-B7SY6gSV.js";const o=l.forwardRef(({disabled:e,readOnly:r,contentRight:d,size:t="s",value:a,onClear:c,...n},p)=>s.jsx(S,{...n,ref:p,size:t,value:a,disabled:e,readOnly:r,contentRight:F({disabled:e,readOnly:r,value:a,onClear:c,size:t,contentRight:d})}));o.displayName="TextField";try{o.displayName="TextField",o.__docgenInfo={description:"",displayName:"TextField",props:{}}}catch{}const i=h(o)`
  && {
    .input-wrapper {
      background: ${()=>f};
      box-shadow: none;
    }

    &:not([readonly]) .input-wrapper:hover {
      background: ${()=>T};
    }

    &:not([readonly]) .input-wrapper:active {
      background: ${()=>g};
    }
  }
`,_=l.forwardRef(({placeholder:e="Поиск",size:r="s",value:d,onChange:t,handlerClear:a,onClear:c,disabled:n,readOnly:p,...y},m)=>s.jsx(i,{ref:m,value:d,placeholder:e,size:r,onChange:t,disabled:n,readOnly:p,contentLeft:s.jsx(u,{color:x,size:r}),onClear:c??a,...y}));_.displayName="TextFieldSearch";try{i.displayName="StyledTextField",i.__docgenInfo={description:"",displayName:"StyledTextField",props:{}}}catch{}try{_.displayName="TextFieldSearch",_.__docgenInfo={description:"",displayName:"TextFieldSearch",props:{}}}catch{}export{_ as T,o as a};
