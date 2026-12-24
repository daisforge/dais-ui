import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./EmptyState-DKKEfIec.js";var i=t({SizeL:()=>c,SizeM:()=>s,SizeS:()=>o,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={title:`Layout Organisms/EmptyState`,component:r,tags:[`!autodocs`]},o={args:{size:`s`,title:`Ничего не нашлось`,subtitle:`Попробуйте изменить или сбросить фильтры`,variant:`no-content`,buttons:[{type:`link`,props:{text:`Сбросить фильтры`,view:`accent`}}]},name:`Small (s)`},s={args:{size:`m`,title:`Ничего не нашлось`,subtitle:`Попробуйте изменить параметры поиска`,variant:`not-found`,buttons:[{type:`button`,props:{text:`Сбросить фильтры`,view:`secondary`}}]},name:`Medium (m)`},c={args:{size:`l`,title:`Отчётов пока нет`,variant:`no-content`,subtitle:`Здесь вы можете создавать отчёты и работать над ними   `,buttons:[{type:`button`,props:{text:`Обновить`,view:`secondary`}},{type:`button`,props:{text:`Создать отчёт`,view:`accent`}}],extraButton:{type:`link`,props:{text:`Справка`,view:`default`}}},name:`Large (l)`},l=[`SizeS`,`SizeM`,`SizeL`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    size: 's',
    title: 'Ничего не нашлось',
    subtitle: 'Попробуйте изменить или сбросить фильтры',
    variant: 'no-content',
    buttons: [{
      type: 'link',
      props: {
        text: 'Сбросить фильтры',
        view: 'accent'
      }
    }]
  },
  name: 'Small (s)'
}`,...o.parameters?.docs?.source},description:{story:`Компактный вариант (без иконки)`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'm',
    title: 'Ничего не нашлось',
    subtitle: 'Попробуйте изменить параметры поиска',
    variant: 'not-found',
    buttons: [{
      type: 'button',
      props: {
        text: 'Сбросить фильтры',
        view: 'secondary' // Кнопка secondary
      }
    }]
  },
  name: 'Medium (m)'
}`,...s.parameters?.docs?.source},description:{story:`Стандартный вариант с иконкой`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'l',
    title: 'Отчётов пока нет',
    variant: 'no-content',
    subtitle: 'Здесь вы можете создавать отчёты и работать над ними   ',
    buttons: [{
      type: 'button',
      props: {
        text: 'Обновить',
        view: 'secondary' // Первая кнопка secondary
      }
    }, {
      type: 'button',
      props: {
        text: 'Создать отчёт',
        view: 'accent' // Вторая кнопка accent
      }
    }],
    extraButton: {
      type: 'link',
      props: {
        text: 'Справка',
        view: 'default'
      }
    }
  },
  name: 'Large (l)'
}`,...c.parameters?.docs?.source},description:{story:`Расширенный вариант с несколькими действиями`,...c.parameters?.docs?.description}}}})))()}export{u as n,i as t};