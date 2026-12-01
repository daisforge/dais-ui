import{_ as s}from"./preload-helper-Dk-h54hj.js";const{global:_}=__STORYBOOK_MODULE_GLOBAL__;var a=Object.entries(_.TAGS_OPTIONS??{}).reduce((e,r)=>{let[t,o]=r;return o.excludeFromDocsStories&&(e[t]=!0),e},{}),l={docs:{renderer:async()=>{let{DocsRenderer:e}=await s(()=>import("./DocsRenderer-K4EAMTCU-CKJJ5MDh.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]));return new e},stories:{filter:e=>{var r;return(e.tags||[]).filter(t=>a[t]).length===0&&!((r=e.parameters.docs)!=null&&r.disable)}}}};export{l as parameters};
function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = ["assets/DocsRenderer-K4EAMTCU-CKJJ5MDh.js","assets/preload-helper-Dk-h54hj.js","assets/react-UEdzNlUe.js","assets/_commonjsHelpers-BosuxZz1.js","assets/react-18-ZGVnhRh2.js","assets/vendor-DBQTdBSO.js","assets/tslib-DoU9Jm1N.js","assets/_commonjs-dynamic-modules-TDtrdbi3.js","assets/react-is-CJ4CjPIR.js","assets/styled-components-heZVaJrT.js","assets/@tanstack/react-virtual-zy3BDrqT.js","assets/vendor-CwzC1fIw.css","assets/WithTooltip-KJL26V4Q-BP5cywVF.js","assets/index-Cu4lwwaE.js","assets/index-gkeHlKcH.js"]
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}
