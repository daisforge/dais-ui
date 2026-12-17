import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{n as i,t as a}from"./ErrorPage-BYYSZb0g.js";var o=t({CustomError:()=>x,Default:()=>l,S401:()=>u,S403:()=>d,S403WithTwoButtons:()=>f,S404:()=>p,S409:()=>m,S500:()=>h,S502:()=>g,S503:()=>_,S503WithStatusCode:()=>v,SUnknown:()=>y,SizeM:()=>w,SizeS:()=>T,UnknownError:()=>b,WithErrorId:()=>S,WithErrorIdNoButtons:()=>C,__namedExportsOrder:()=>E,default:()=>c}),s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{i(),n(),s=r(),c={title:`Layout Organisms/ErrorPage-Страницы ошибок`,tags:[`!autodocs`],excludeStories:[`CANVAS`],component:a,argTypes:{size:{control:`inline-radio`,options:[`s`,`m`,`l`],description:`Размерная сетка (по умолчанию l)`}}},l={name:`400`,args:{statusCode:400},render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},u={name:`401`,args:{statusCode:401},render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},d={args:{statusCode:403},name:`403`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},f={args:{statusCode:403,customStatuses:{403:{title:`Доступ к странице ограничен`,description:`Вы можете запросить право доступа в Друге или вернуться на главную страницу`,buttons:[{label:`Запросить доступ`,view:`secondary`},{label:`Вернуться назад`,view:`accent`}]}},buttonHandler:(e,t,n)=>{let r=n.currentTarget.textContent;alert(`Нажата кнопка "${r}" для статуса ${e} info ${t}`)}},name:`403 - Две кнопки`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},p={args:{statusCode:404},name:`404`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},m={args:{statusCode:409},name:`409`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},h={args:{statusCode:500},name:`500`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},g={args:{statusCode:502},name:`502`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},_={args:{statusCode:503},name:`503`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},v={args:{statusCode:503,showStatusCode:!0,customStatuses:{503:{title:(0,s.jsxs)(s.Fragment,{children:[`Сервис временно недоступен.`,(0,s.jsx)(`br`,{}),`Попробуйте зайти позже`]}),description:`Обновите страницу или зайдите позже`}}},name:`503 - с кодом ошибки`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},y={args:{statusCode:`unknown`},name:`Неизвестная ошибка - заполнение по умолчанию`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},b={args:{unknownStatus:{title:`Unknown Error`,description:`Unknown Error description`}},name:`Неизвестная ошибка - кастомное заполнение`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},x={args:{customStatuses:{501:{title:`Метод запроса не поддерживается сервером`,description:`Метод запроса не поддерживается сервером и поэтому он не может быть обработан.`,button:{label:`На главную`}},405:{title:`Метод запроса известен серверу`,description:`Метод запроса известен серверу, но не поддерживается целевым ресурсом. Например, API может не разрешать вызов DELETE для удаления ресурса.`}}},name:`Дополнительные статусы и их заполнение`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},S={args:{statusCode:500,errorId:`a1b2c3d4-e5f6-7890-abcd-ef1234567890`},name:`500 - с идентификатором ошибки`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},C={args:{statusCode:503,errorId:`err-timeout-xyz-9876`},name:`503 - идентификатор без кнопок`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},w={args:{statusCode:404,size:`m`},name:`Размер m`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},T={args:{statusCode:404,size:`s`},name:`Размер s`,render:e=>(0,s.jsx)(a,{...e,containerProps:{$css:{minHeight:600}}})},E=[`Default`,`S401`,`S403`,`S403WithTwoButtons`,`S404`,`S409`,`S500`,`S502`,`S503`,`S503WithStatusCode`,`SUnknown`,`UnknownError`,`CustomError`,`WithErrorId`,`WithErrorIdNoButtons`,`SizeM`,`SizeS`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '400',
  args: {
    statusCode: 400
  },
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...l.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: '401',
  args: {
    statusCode: 401
  },
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...u.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 403
  },
  name: '403',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...d.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 403,
    customStatuses: {
      403: {
        title: 'Доступ к странице ограничен',
        description: 'Вы можете запросить право доступа в Друге или вернуться на главную страницу',
        buttons: [
        // Используем buttons вместо button
        {
          label: 'Запросить доступ',
          view: 'secondary'
        }, {
          label: 'Вернуться назад',
          view: 'accent'
        }]
      }
    },
    buttonHandler: (statusCode, statusObj, e) => {
      const buttonText = e.currentTarget.textContent;
      // eslint-disable-next-line no-alert
      alert(\`Нажата кнопка "\${buttonText}" для статуса \${statusCode} info \${statusObj}\`);
    }
  },
  name: '403 - Две кнопки',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...f.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 404
  },
  name: '404',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...p.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 409
  },
  name: '409',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...m.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 500
  },
  name: '500',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...h.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 502
  },
  name: '502',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...g.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 503
  },
  name: '503',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,..._.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 503,
    showStatusCode: true,
    customStatuses: {
      503: {
        title: <>
            Сервис временно недоступен.
            <br />
            Попробуйте зайти позже
          </>,
        description: 'Обновите страницу или зайдите позже'
      }
    }
  },
  name: '503 - с кодом ошибки',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...v.parameters?.docs?.source},description:{story:`##### 503 с кодом ошибки в заголовке

Пример с \`showStatusCode\` и кастомным текстом для 503.

ℹ️ Для просмотра примера нажми \`Show code\`.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 'unknown'
  },
  name: 'Неизвестная ошибка - заполнение по умолчанию',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...y.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    unknownStatus: {
      title: 'Unknown Error',
      description: 'Unknown Error description'
    }
  },
  name: 'Неизвестная ошибка - кастомное заполнение',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...b.parameters?.docs?.source},description:{story:`#### Описание неизвестной ошибки.

ℹ️ Для просмотра примера нажми \`Show code\`.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    customStatuses: {
      501: {
        title: 'Метод запроса не поддерживается сервером',
        description: 'Метод запроса не поддерживается сервером и поэтому он не может быть обработан.',
        button: {
          label: 'На главную'
        }
      },
      405: {
        title: 'Метод запроса известен серверу',
        description: 'Метод запроса известен серверу, но не поддерживается целевым ресурсом. Например, API может не разрешать вызов DELETE для удаления ресурса.'
      }
    }
  },
  name: 'Дополнительные статусы и их заполнение',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...x.parameters?.docs?.source},description:{story:`#### В дополнение к существующим статусам можно добавлять свои статусы

ℹ️ Для просмотра примера нажми \`Show code\`.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 500,
    errorId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'
  },
  name: '500 - с идентификатором ошибки',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 503,
    errorId: 'err-timeout-xyz-9876'
  },
  name: '503 - идентификатор без кнопок',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 404,
    size: 'm'
  },
  name: 'Размер m',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...w.parameters?.docs?.source},description:{story:"#### Размер `m`\n\nПо умолчанию `size` = `l`. Компонент поддерживает также `m` и `s` —\nразмерная сетка та же, что у `EmptyState`, меняется изображение ошибки.\n\nℹ️ Для просмотра примера нажми `Show code`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    statusCode: 404,
    size: 's'
  },
  name: 'Размер s',
  render: args => <ErrorPage {...args} containerProps={{
    $css: {
      minHeight: 600
    }
  }} />
}`,...T.parameters?.docs?.source},description:{story:"#### Размер `s`\n\nℹ️ Для просмотра примера нажми `Show code`.",...T.parameters?.docs?.description}}}})))()}export{D as n,o as t};