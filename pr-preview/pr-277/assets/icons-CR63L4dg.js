const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/icons-CTBMd2U2.js","assets/rolldown-runtime-DUjHZjTj.js","assets/@salutejs/plasma-icons-DoO0V_wL.js","assets/react-Gwvb4P4p.js","assets/styled-components-Ld94tcEN.js","assets/vendor-BkL9tTI9.js","assets/preload-helper-BElaLaIQ.js","assets/react-is-D4qLQ1E3.js","assets/@salutejs/plasma-typo-BjvlAeP5.js","assets/@tanstack/react-virtual-ChJDU4z7.js","assets/vendor-TOf7SfSX.css"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./preload-helper-BElaLaIQ.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{_ as a,f as o,l as s,u as c,v as l}from"./blocks-DCyYL5AQ.js";import{vi as u,yi as d}from"./vendor-BkL9tTI9.js";import{U as f,f as p}from"./utils-_JiChZG3.js";import{n as m,t as h}from"./TextField-DDPIiTI3.js";import{a as g,t as _}from"./styles-BI_PaZkX.js";var v,y,b,x,S;function C(){return(C=e((()=>{l(),m(),_(),p(),v=r(),y=i(),t(),b=({children:e})=>(0,y.jsx)(s,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr 1fr`},children:e}),x=(0,v.memo)(({icons:e})=>(0,y.jsx)(b,{children:e.map(e=>{let t=e[1];return(0,y.jsx)(c,{name:e[0],children:(0,y.jsx)(t,{})},e[0])})})),S=()=>{let[e,t]=(0,v.useState)([]);(0,v.useEffect)(()=>{n(()=>import(`./icons-CTBMd2U2.js`).then(e=>(e.n(),e.t)).then(e=>{let n=(Object.entries(e)??[])?.filter(e=>![`IconOldRoot`,`IconRoot`,`Icon`,`iconSectionsSet`,`iconOldSectionsSet`,`iconSectionsSetScalable`].includes(e[0])&&typeof e[1]==`function`);t(n)}),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]))},[]);let[r,i]=(0,v.useState)(``),a=f(r,1200),o=(0,v.useMemo)(()=>{if(!a)return e;let t=a.toLowerCase();return e.filter(([e])=>e.toLowerCase().includes(t))},[e,a]);return e?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(g,{}),(0,y.jsx)(`h2`,{children:`Пример использования основных свойств`}),(0,y.jsx)(b,{children:e.length>5&&[e[1],e[2],e[3]].map((e,t)=>{let n=e,r=n[1],i=[{size:`xs`,color:`red`},{size:`s`,color:`green`},{size:`m`,color:`blue`}];return(0,y.jsxs)(`div`,{children:[(0,y.jsxs)(`div`,{style:{marginBottom:`16px`},children:[(0,y.jsx)(`div`,{children:`size="${i[t]?.size}"`}),(0,y.jsx)(`div`,{children:`color="${i[t]?.color}"`})]}),(0,y.jsx)(c,{name:n[0],children:(0,y.jsx)(r,{...i[t]})},n[0])]},n[0])})}),(0,y.jsx)(`br`,{}),(0,y.jsx)(`div`,{children:(0,y.jsxs)(`h2`,{style:{display:`flex`,gap:16,justifyContent:`space-between`,alignItems:`center`,textWrap:`nowrap`,paddingBlock:12},children:[`Все иконки`,(0,y.jsx)(h,{style:{width:`100%`},value:r,onChange:e=>{i(e.target.value??``)}})]})}),(0,y.jsx)(x,{icons:o})]}):(0,y.jsx)(`h3`,{children:`Загрузка иконок...`})}})))()}function w(e){let t={a:`a`,code:`code`,h3:`h3`,hr:`hr`,pre:`pre`,...d(),...e.components};return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(o,{parameters:{layout:`centered`},title:`Images/Icons`}),`
`,(0,E.jsx)(a,{children:`Icons`}),`
`,(0,E.jsxs)(t.h3,{id:`более-удобный-поиск-иконки-в-документации-sdds-ссылка-на-документацию`,children:[`Более удобный поиск иконки в документации SDDS `,(0,E.jsx)(t.a,{href:`https://plasma.sberdevices.ru/icons/`,rel:`nofollow`,children:`(ссылка на документацию)`})]}),`
`,(0,E.jsx)(t.hr,{}),`
`,(0,E.jsx)(t.h3,{id:`использование`,children:`Использование`}),`
`,(0,E.jsx)(t.pre,{children:(0,E.jsx)(t.code,{className:`language-js`,children:`import { NeededIcon } from '@daisforge/ui/icons';
`})}),`
`,(0,E.jsx)(t.pre,{children:(0,E.jsx)(t.code,{className:`language-jsx`,children:`<NeededIcon size="s" color="inherit" />
`})}),`
`,(0,E.jsx)(t.hr,{}),`
`,(0,E.jsx)(t.h3,{id:`пропсы`,children:`Пропсы`}),`
`,(0,E.jsx)(t.pre,{children:(0,E.jsx)(t.code,{className:`language-js`,children:`type Props = {
  // размер иконки
  size?: 'xs' | 's' | 'm',
  // цвет иконки
  color?: string,
  // css класс
  className?: string,
};
`})}),`
`,(0,E.jsx)(S,{})]})}function T(e={}){let{wrapper:t}={...d(),...e.components};return t?(0,E.jsx)(t,{...e,children:(0,E.jsx)(w,{...e})}):w(e)}var E;function D(){return(D=e((()=>{E=i(),u(),l(),r(),C()})))()}D();export{T as default};