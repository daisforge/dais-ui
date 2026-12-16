import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,n as a,o}from"./styled-components-BfWV8QfK.js";import{di as s,ni as c,ri as l,ui as u}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{n as d,t as f}from"./Box-CCbzQfiA.js";import{n as p,t as m}from"./EmptyState-Dfw6EkHe.js";var h;function g(){return(g=e((()=>{h={contentContainer:`error-page__content-container`,title:`error-page__title`,description:`error-page__description`,"navigate-btn":`error-page__navigate-btn`,"error-id":`error-page__error-id`}})))()}var _,v,y,b;function x(){return(x=e((()=>{_=r(),v={toMain:{label:`На главную`},leaveRequest:{label:`Оставить заявку`},null:null},y={400:{type:`Bad request`,title:`Не удалось загрузить страницу`,description:`Возможно, в ссылке опечатка. Проверьте и попробуйте снова`,button:v.toMain},401:{type:`Unauthorized`,title:`Не удаётся войти`,description:`Проверьте логин и пароль или попробуйте снова`,button:v.leaveRequest},403:{type:`Forbidden`,title:`Доступ к FinAI ограничен`,description:`Вы можете запросить право доступа в Друге`},404:{type:`Not found`,title:`Такой страницы нет`,description:(0,_.jsxs)(_.Fragment,{children:[`Возможно, она удалена или в ссылке опечатка. `,(0,_.jsx)(`br`,{}),` Вы можете вернуться на главную и посмотреть другие страницы`]}),button:v.toMain},409:{type:`Conflict`,title:`Конфликт запросов`,description:(0,_.jsxs)(_.Fragment,{children:[`Невозможно выполнить запрос — он противоречит текущей версии сервиса.`,(0,_.jsx)(`br`,{}),`Обновите страницу и попробуйте снова`]})},500:{type:`Internal server error`,title:`Страница недоступна`,description:(0,_.jsx)(_.Fragment,{children:`Произошла техническая ошибка, попробуйте зайти позже`}),button:v.toMain},502:{type:`Bad gateway`,title:`Не удалось загрузить страницу`,description:`Обновите страницу или попробуйте зайти позже`,button:v.toMain},503:{type:`Service unavailable`,title:`На FinAI проводятся технические работы`,description:`Обновите страницу или зайдите позже`}},b={type:`Unknown`,title:`Похоже страница недоступна`,description:`Попробуйте обновить страницу.`}})))()}var S,C;function w(){return(w=e((()=>{d(),s(),l(),i(),g(),S=o(f)`
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  & .${h.contentContainer} {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    /* max-width: 562px; */

    & .${h.title} {
      /* margin-bottom: 16px; */
      color: ${()=>u.textPrimary};
    }
    & .${h.description} {
      color: ${()=>u.textSecondary};
    }

    & .${h[`navigate-btn`]} {
      /* margin-top: 32px; */
    }
  }
`,C=o.p`
  ${()=>a(c.bodyM)};
  color: ${()=>u.textSecondary};
  margin: 0;
  padding: 0;
  text-align: center;
  margin-top: ${({$hasButtons:e})=>e?`60px`:`0px`};
`})))()}var T,E,D;function O(){return(O=e((()=>{p(),T=t(n(),1),g(),x(),w(),E=r(),D=e=>{let{statusCode:t,buttonHandler:n,unknownStatus:r,customStatuses:i,containerProps:a,showStatusCode:o=!1,errorId:s,size:c=`l`}=e,l={...y,...i},u=typeof t==`number`&&l[t]||(r??b),{title:d,description:f,button:p,buttons:g}=u,_=[...p?.label?[p]:[],...g?.filter(e=>e.label)||[]],v=typeof t==`number`,x=(0,T.useCallback)(()=>{if(typeof t==`number`){let e=t.toString();if([`400`,`401`,`403`,`404`,`409`,`500`,`502`,`503`].includes(e))return e}return`unidentified`},[t])();return(0,E.jsx)(S,{...a,children:(0,E.jsxs)(`div`,{className:h.contentContainer,children:[(0,E.jsx)(m,{size:c,variant:x,title:o&&v?(0,E.jsxs)(E.Fragment,{children:[t,`: `,d]}):d,subtitle:f,buttons:_.map((e,r)=>({type:`button`,props:{view:e.view||`accent`,onClick:e=>n?.(t,u,e),children:e.label,key:r}})),classes:{buttons:h[`navigate-btn`],title:h.title,subtitle:h.description}}),s&&(0,E.jsxs)(C,{className:h[`error-id`],$hasButtons:_.length>0,children:[`Идентификатор ошибки: `,s]})]})})}})))()}export{x as a,b as i,O as n,h as o,y as r,g as s,D as t};