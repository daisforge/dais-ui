import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{t as n}from"./react-Gwvb4P4p.js";import{C as r,w as ee}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as te,Jr as i,ka as a,ui as o}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{dy as s}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as c}from"./icons-D_w98XEK.js";import{c as l,m as u}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as d,t as f}from"./EmptyState-C7ZO6oGe.js";import{n as p,t as m}from"./DocPair-mLINfgkj.js";import{n as h,t as g}from"./emptyStateImages-CzhRxSnd.js";import{n as _,t as v}from"./PageTitle-co2jsLUb.js";import{n as y,r as b,t as x}from"./Measure-ciDwMCl7.js";var S=t({Background:()=>Z,ButtonsL:()=>q,Illustrations:()=>V,LeftBlockButtons:()=>X,LinkInM:()=>G,LinkInS:()=>K,PairAccent:()=>W,PairLeftBlock:()=>Y,Playground:()=>P,SizeL:()=>z,SizeM:()=>R,SizeS:()=>L,SpacingLive:()=>I,Subtitle:()=>H,WhenButton:()=>U,__namedExportsOrder:()=>Q,default:()=>w}),C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{te(),d(),_(),o(),l(),c(),ee(),p(),b(),h(),C=n(),w={title:`Layout Organisms/EmptyState/Для дизайнеров`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}},msw:{handlers:g}}},T=({children:e})=>(0,C.jsx)(i,{style:{color:r.textSecondary,marginBottom:u.x8},children:e}),E={padding:u.x16,borderRadius:u.x8,backgroundColor:r.surfaceSolidCard},D=e=>({display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(${e}px, 1fr))`,gap:u.x12}),O=(e,t=!1)=>({type:`button`,props:{text:e,view:`accent`,contentLeft:t?(0,C.jsx)(s,{color:`inherit`}):void 0}}),k=e=>({type:`button`,props:{text:e,view:`secondary`}}),A=(e,t=`accent`)=>({type:`link`,props:{text:e,view:t}}),j=[[`no-content`,`Нет контента`],[`not-found`,`Ничего не найдено`],[`loading`,`Загрузка`],[`life-circle`,`Жизненный цикл`],[`need-access`,`Нужен доступ`],[`no-access`,`Нет доступа`],[`success`,`Успех`]],M=Object.fromEntries(j),N=(e,t)=>t===0?[]:e===`S`?[A(`Создать отчёт`)]:e===`M`?[k(`Создать отчёт`)]:t===2?[k(`Обновить`),O(`Создать отчёт`)]:[O(`Создать отчёт`)],P={name:`Живая настройка`,args:{Size:`M`,"3D Icon":`no-content`,Title:`Отчётов пока нет`,Subtitle:!0,Buttons:1,"Extra button":!1},argTypes:{Size:{control:`inline-radio`,options:[`S`,`M`,`L`],description:`Размер Empty State`},"3D Icon":{control:{type:`select`,labels:M},options:j.map(([e])=>e),description:`Иллюстрация над заголовком`},Title:{control:`text`,description:`Заголовок`},Subtitle:{control:`boolean`,description:`Описание под заголовком`},Buttons:{control:`inline-radio`,options:[0,1,2],description:`Число кнопок. Две кнопки только в L. Уровень кнопки по размеру: S Accent Link, M Secondary Basic, L Accent Basic`},"Extra button":{control:`boolean`,description:`Дополнительная кнопка под рядом кнопок, только в L`,if:{arg:`Size`,eq:`L`}}},render:e=>(0,C.jsx)(f,{size:e.Size.toLowerCase(),variant:e[`3D Icon`],title:e.Title,subtitle:e.Subtitle?`Здесь вы можете создавать отчёты и работать над ними`:void 0,buttons:N(e.Size,e.Buttons),extraButton:e.Size===`L`&&e[`Extra button`]?A(`Справка`,`default`):void 0})},F=[{a:`.emptyState__icon`,b:`.emptyState__title`,dir:`v`},{a:`.emptyState__title`,b:`.emptyState__subtitle`,dir:`v`},{a:`.emptyState__subtitle`,b:`.emptyState__buttons`,dir:`v`},{a:`.emptyState__buttons > :first-child`,b:`.emptyState__buttons > :nth-child(2)`,dir:`h`},{a:`.emptyState__buttons`,b:`.emptyState__extraButton`,dir:`v`}],I={name:`Отступы на живом компоненте`,render:()=>(0,C.jsxs)(`div`,{style:{display:`grid`,gap:u.x24},children:[(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`S`}),(0,C.jsx)(x,{gaps:F,children:(0,C.jsx)(f,{size:`s`,variant:`no-content`,title:`Пока ничего нет`,subtitle:`Когда появятся, вы найдёте их здесь`,buttons:[A(`Создать отчёт`)]})})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`M`}),(0,C.jsx)(x,{gaps:F,children:(0,C.jsx)(f,{size:`m`,variant:`no-content`,title:`Отчётов пока нет`,subtitle:`Здесь вы можете создавать отчёты и работать над ними`,buttons:[k(`Создать отчёт`)]})})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`L`}),(0,C.jsx)(x,{gaps:F,children:(0,C.jsx)(f,{size:`l`,variant:`no-content`,title:`Отчётов пока нет`,subtitle:`Здесь вы можете создавать отчёты и работать над ними`,buttons:[k(`Обновить`),O(`Создать отчёт`)],extraButton:A(`Справка`,`default`)})})]}),(0,C.jsx)(y,{})]})},L={name:`S`,render:()=>(0,C.jsx)(`div`,{style:{...E,maxWidth:360},children:(0,C.jsx)(f,{size:`s`,variant:`no-content`,title:`Пока ничего нет`})})},R={name:`M`,render:()=>(0,C.jsx)(f,{size:`m`,variant:`no-content`,title:`[Отчётов] пока нет`,subtitle:`Когда появятся, вы найдёте их здесь`})},z={name:`L`,render:()=>(0,C.jsx)(f,{size:`l`,variant:`no-content`,title:`[Отчётов] пока нет`,subtitle:`Когда появятся, вы найдёте их здесь`})},B=({items:e})=>(0,C.jsx)(`div`,{style:D(150),children:e.map(([e,t])=>(0,C.jsx)(`div`,{style:{textAlign:`center`},children:(0,C.jsx)(f,{size:`s`,variant:e,title:t})},e))}),V={name:`3D Icon`,render:()=>(0,C.jsxs)(`div`,{style:{display:`grid`,gap:u.x24},children:[(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`3D Icon, размер S`}),(0,C.jsx)(B,{items:j})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`Одна иллюстрация в размерах S, M и L`}),(0,C.jsx)(`div`,{style:{display:`flex`,alignItems:`flex-end`,gap:u.x24,flexWrap:`wrap`},children:[`s`,`m`,`l`].map(e=>(0,C.jsx)(f,{size:e,variant:`no-content`},e))})]})]})},H={name:`Subtitle`,render:()=>(0,C.jsxs)(`div`,{style:D(300),children:[(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`Subtitle включён`}),(0,C.jsx)(f,{size:`m`,variant:`no-content`,title:`Отчётов пока нет`,subtitle:`Когда появятся, вы найдёте их здесь`})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`Subtitle выключен`}),(0,C.jsx)(f,{size:`m`,variant:`no-content`,title:`Отчётов пока нет`})]})]})},U={name:`Когда нужна кнопка`,render:()=>(0,C.jsxs)(`div`,{style:D(280),children:[(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`Кнопка нужна: пользователь может создать отчёт`}),(0,C.jsx)(f,{size:`m`,variant:`no-content`,title:`Отчётов пока нет`,subtitle:`Здесь вы можете создавать отчёты и работать над ними`,buttons:[k(`Создать отчёт`)]})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`Кнопка не нужна: пользователь не может повлиять на пустое состояние`}),(0,C.jsx)(f,{size:`m`,variant:`success`,title:`Отчётов пока нет`,subtitle:`Когда появятся, вы найдёте их здесь`})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`Кнопка не нужна: контент добавляют на других страницах`}),(0,C.jsx)(f,{size:`m`,variant:`no-content`,title:`Избранных сервисов пока нет`,subtitle:`Добавляйте сервисы в избранное с помощью кнопки «Добавить в избранное»`})]})]})},W={name:`Пара: Accent Basic Button`,render:()=>(0,C.jsx)(m,{goodText:`Accent Basic Button в Empty State L`,badText:`Accent Basic Button в Empty State M`,good:(0,C.jsx)(f,{size:`l`,variant:`no-content`,title:`[Справочников] пока нет`,subtitle:`Здесь вы можете [создавать справочники] и работать над ними`,buttons:[O(`[Создать справочник]`,!0)]}),bad:(0,C.jsx)(f,{size:`m`,variant:`no-content`,title:`Отчётов пока нет`,subtitle:`Здесь вы можете создавать отчёты и работать над ними`,buttons:[O(`Создать отчёт`)]})})},G={name:`Accent Link Button в M`,render:()=>(0,C.jsxs)(`div`,{style:{display:`grid`,gap:u.x24},children:[(0,C.jsx)(v,{title:`Отчёты`,rightSlot:({buttonSize:e})=>(0,C.jsx)(a,{size:e,view:`accent`,children:`Создать отчёт`})}),(0,C.jsx)(`div`,{style:E,children:(0,C.jsx)(f,{size:`m`,variant:`no-content`,title:`Отчётов пока нет`,subtitle:`Здесь вы можете создавать отчёты и работать над ними`,buttons:[A(`Создать отчёт`)]})})]})},K={name:`Accent Link Button в S`,render:()=>(0,C.jsx)(`div`,{style:{...E,maxWidth:360},children:(0,C.jsx)(f,{size:`s`,variant:`no-content`,title:`Пока ничего нет`,buttons:[A(`Создать отчёт`)]})})},q={name:`Кнопки в L`,render:()=>(0,C.jsx)(f,{size:`l`,variant:`no-content`,title:`Отчётов пока нет`,subtitle:`Здесь вы можете создавать отчёты и работать над ними`,buttons:[k(`Обновить`),O(`Создать отчёт`)],extraButton:A(`Справка`,`default`)})},J=({title:e,children:t,style:n})=>(0,C.jsxs)(`div`,{style:{...E,display:`flex`,flexDirection:`column`,...n},children:[e?(0,C.jsx)(i,{style:{fontWeight:600,marginBottom:u.x8},children:e}):null,(0,C.jsx)(`div`,{style:{flex:1,display:`flex`},children:t})]}),Y={name:`Пара: пустой левый блок`,render:()=>(0,C.jsx)(m,{goodText:`Одно Empty State M на всю контентную часть страницы`,badText:`Пустое состояние и в левом, и в центральном блоке`,good:(0,C.jsx)(J,{style:{minHeight:420},children:(0,C.jsx)(f,{size:`m`,centered:!0,variant:`no-content`,title:`[Справочников] пока нет`,subtitle:`Когда появятся, вы найдёте их здесь`})}),bad:(0,C.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`140px 1fr`,gap:u.x8,minHeight:420},children:[(0,C.jsx)(J,{title:`Справочники`,children:(0,C.jsx)(f,{size:`s`,centered:!0,variant:`no-content`,title:`Пока ничего нет`})}),(0,C.jsx)(J,{children:(0,C.jsx)(f,{size:`m`,centered:!0,variant:`no-content`,title:`[Справочников] пока нет`,subtitle:`Когда появятся, вы найдёте их здесь`})})]})})},X={name:`Пустой левый блок: с кнопкой и без`,render:()=>(0,C.jsxs)(`div`,{style:D(320),children:[(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`Пользователь может добавить контент`}),(0,C.jsx)(f,{size:`m`,variant:`no-content`,title:`[Справочников] пока нет`,subtitle:`Здесь вы можете [создавать справочники] и работать над ними`,buttons:[k(`[Создать справочник]`)]})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`Пользователь не может добавить контент`}),(0,C.jsx)(f,{size:`m`,variant:`no-content`,title:`[Справочников] пока нет`,subtitle:`Когда появятся, вы найдёте их здесь`})]})]})},Z={name:`Фон под Empty State`,render:()=>(0,C.jsxs)(`div`,{style:D(320),children:[(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`На сером фоне страницы`}),(0,C.jsx)(`div`,{style:{padding:u.x16,borderRadius:u.x8,backgroundColor:r.backgroundPrimary,border:`1px solid rgba(8, 8, 8, 0.12)`,minHeight:520,display:`flex`},children:(0,C.jsx)(f,{size:`m`,centered:!0,variant:`no-content`,title:`[Справочников] пока нет`,subtitle:`Здесь вы можете [создавать справочники] и работать над ними`,buttons:[k(`[Создать справочник]`)]})})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(T,{children:`В белом блоке`}),(0,C.jsx)(`div`,{style:{...E,minHeight:520,display:`flex`},children:(0,C.jsx)(f,{size:`m`,centered:!0,variant:`no-content`,title:`[Справочников] пока нет`,subtitle:`Здесь вы можете [создавать справочники] и работать над ними`,buttons:[k(`[Создать справочник]`)]})})]})]})},Q=[`Playground`,`SpacingLive`,`SizeS`,`SizeM`,`SizeL`,`Illustrations`,`Subtitle`,`WhenButton`,`PairAccent`,`LinkInM`,`LinkInS`,`ButtonsL`,`PairLeftBlock`,`LeftBlockButtons`,`Background`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Живая настройка',
  args: {
    Size: 'M',
    '3D Icon': 'no-content',
    Title: 'Отчётов пока нет',
    Subtitle: true,
    Buttons: 1,
    'Extra button': false
  },
  argTypes: {
    Size: {
      control: 'inline-radio',
      options: ['S', 'M', 'L'],
      description: 'Размер Empty State'
    },
    '3D Icon': {
      control: {
        type: 'select',
        labels: LABELS
      },
      options: ILLUSTRATIONS.map(([v]) => v),
      description: 'Иллюстрация над заголовком'
    },
    Title: {
      control: 'text',
      description: 'Заголовок'
    },
    Subtitle: {
      control: 'boolean',
      description: 'Описание под заголовком'
    },
    Buttons: {
      control: 'inline-radio',
      options: [0, 1, 2],
      description: 'Число кнопок. Две кнопки только в L. Уровень кнопки по размеру: S Accent Link, M Secondary Basic, L Accent Basic'
    },
    'Extra button': {
      control: 'boolean',
      description: 'Дополнительная кнопка под рядом кнопок, только в L',
      if: {
        arg: 'Size',
        eq: 'L'
      }
    }
  },
  render: args => <EmptyState size={args.Size.toLowerCase() as 's' | 'm' | 'l'} variant={args['3D Icon']} title={args.Title} subtitle={args.Subtitle ? 'Здесь вы можете создавать отчёты и работать над ними' : undefined} buttons={buttonsFor(args.Size, args.Buttons)} extraButton={args.Size === 'L' && args['Extra button'] ? link('Справка', 'default') : undefined} />
}`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Отступы на живом компоненте',
  render: () => <div style={{
    display: 'grid',
    gap: s.x24
  }}>
      <div>
        <Caption>S</Caption>
        <Measure gaps={spacingGaps}>
          <EmptyState size="s" variant="no-content" title="Пока ничего нет" subtitle="Когда появятся, вы найдёте их здесь" buttons={[link('Создать отчёт')]} />
        </Measure>
      </div>
      <div>
        <Caption>M</Caption>
        <Measure gaps={spacingGaps}>
          <EmptyState size="m" variant="no-content" title="Отчётов пока нет" subtitle="Здесь вы можете создавать отчёты и работать над ними" buttons={[secondary('Создать отчёт')]} />
        </Measure>
      </div>
      <div>
        <Caption>L</Caption>
        <Measure gaps={spacingGaps}>
          <EmptyState size="l" variant="no-content" title="Отчётов пока нет" subtitle="Здесь вы можете создавать отчёты и работать над ними" buttons={[secondary('Обновить'), accent('Создать отчёт')]} extraButton={link('Справка', 'default')} />
        </Measure>
      </div>
      <MeasureLegend />
    </div>
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'S',
  render: () => <div style={{
    ...card,
    maxWidth: 360
  }}>
      <EmptyState size="s" variant="no-content" title="Пока ничего нет" />
    </div>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'M',
  render: () => <EmptyState size="m" variant="no-content" title="[Отчётов] пока нет" subtitle="Когда появятся, вы найдёте их здесь" />
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'L',
  render: () => <EmptyState size="l" variant="no-content" title="[Отчётов] пока нет" subtitle="Когда появятся, вы найдёте их здесь" />
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: '3D Icon',
  render: () => <div style={{
    display: 'grid',
    gap: s.x24
  }}>
      <div>
        <Caption>3D Icon, размер S</Caption>
        <IllustrationGrid items={ILLUSTRATIONS} />
      </div>
      <div>
        <Caption>Одна иллюстрация в размерах S, M и L</Caption>
        <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: s.x24,
        flexWrap: 'wrap'
      }}>
          {(['s', 'm', 'l'] as const).map(size => <EmptyState key={size} size={size} variant="no-content" />)}
        </div>
      </div>
    </div>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Subtitle',
  render: () => <div style={grid(300)}>
      <div>
        <Caption>Subtitle включён</Caption>
        <EmptyState size="m" variant="no-content" title="Отчётов пока нет" subtitle="Когда появятся, вы найдёте их здесь" />
      </div>
      <div>
        <Caption>Subtitle выключен</Caption>
        <EmptyState size="m" variant="no-content" title="Отчётов пока нет" />
      </div>
    </div>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Когда нужна кнопка',
  render: () => <div style={grid(280)}>
      <div>
        <Caption>Кнопка нужна: пользователь может создать отчёт</Caption>
        <EmptyState size="m" variant="no-content" title="Отчётов пока нет" subtitle="Здесь вы можете создавать отчёты и работать над ними" buttons={[secondary('Создать отчёт')]} />
      </div>
      <div>
        <Caption>Кнопка не нужна: пользователь не может повлиять на пустое состояние</Caption>
        <EmptyState size="m" variant="success" title="Отчётов пока нет" subtitle="Когда появятся, вы найдёте их здесь" />
      </div>
      <div>
        <Caption>Кнопка не нужна: контент добавляют на других страницах</Caption>
        <EmptyState size="m" variant="no-content" title="Избранных сервисов пока нет" subtitle="Добавляйте сервисы в избранное с помощью кнопки «Добавить в избранное»" />
      </div>
    </div>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Пара: Accent Basic Button',
  render: () => <DocPair goodText="Accent Basic Button в Empty State L" badText="Accent Basic Button в Empty State M" good={<EmptyState size="l" variant="no-content" title="[Справочников] пока нет" subtitle="Здесь вы можете [создавать справочники] и работать над ними" buttons={[accent('[Создать справочник]', true)]} />} bad={<EmptyState size="m" variant="no-content" title="Отчётов пока нет" subtitle="Здесь вы можете создавать отчёты и работать над ними" buttons={[accent('Создать отчёт')]} />} />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Accent Link Button в M',
  render: () => <div style={{
    display: 'grid',
    gap: s.x24
  }}>
      <PageTitle title="Отчёты" rightSlot={({
      buttonSize
    }: {
      buttonSize: 's' | 'xs';
    }) => <Button size={buttonSize} view="accent">
            Создать отчёт
          </Button>} />
      <div style={card}>
        <EmptyState size="m" variant="no-content" title="Отчётов пока нет" subtitle="Здесь вы можете создавать отчёты и работать над ними" buttons={[link('Создать отчёт')]} />
      </div>
    </div>
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Accent Link Button в S',
  render: () => <div style={{
    ...card,
    maxWidth: 360
  }}>
      <EmptyState size="s" variant="no-content" title="Пока ничего нет" buttons={[link('Создать отчёт')]} />
    </div>
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Кнопки в L',
  render: () => <EmptyState size="l" variant="no-content" title="Отчётов пока нет" subtitle="Здесь вы можете создавать отчёты и работать над ними" buttons={[secondary('Обновить'), accent('Создать отчёт')]} extraButton={link('Справка', 'default')} />
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Пара: пустой левый блок',
  render: () => <DocPair goodText="Одно Empty State M на всю контентную часть страницы" badText="Пустое состояние и в левом, и в центральном блоке" good={<Block style={{
    minHeight: 420
  }}>
          <EmptyState size="m" centered variant="no-content" title="[Справочников] пока нет" subtitle="Когда появятся, вы найдёте их здесь" />
        </Block>} bad={<div style={{
    display: 'grid',
    gridTemplateColumns: '140px 1fr',
    gap: s.x8,
    minHeight: 420
  }}>
          <Block title="Справочники">
            <EmptyState size="s" centered variant="no-content" title="Пока ничего нет" />
          </Block>
          <Block>
            <EmptyState size="m" centered variant="no-content" title="[Справочников] пока нет" subtitle="Когда появятся, вы найдёте их здесь" />
          </Block>
        </div>} />
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Пустой левый блок: с кнопкой и без',
  render: () => <div style={grid(320)}>
      <div>
        <Caption>Пользователь может добавить контент</Caption>
        <EmptyState size="m" variant="no-content" title="[Справочников] пока нет" subtitle="Здесь вы можете [создавать справочники] и работать над ними" buttons={[secondary('[Создать справочник]')]} />
      </div>
      <div>
        <Caption>Пользователь не может добавить контент</Caption>
        <EmptyState size="m" variant="no-content" title="[Справочников] пока нет" subtitle="Когда появятся, вы найдёте их здесь" />
      </div>
    </div>
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Фон под Empty State',
  render: () => <div style={grid(320)}>
      <div>
        <Caption>На сером фоне страницы</Caption>
        <div style={{
        padding: s.x16,
        borderRadius: s.x8,
        backgroundColor: backgroundPrimary,
        border: '1px solid rgba(8, 8, 8, 0.12)',
        minHeight: 520,
        display: 'flex'
      }}>
          <EmptyState size="m" centered variant="no-content" title="[Справочников] пока нет" subtitle="Здесь вы можете [создавать справочники] и работать над ними" buttons={[secondary('[Создать справочник]')]} />
        </div>
      </div>
      <div>
        <Caption>В белом блоке</Caption>
        <div style={{
        ...card,
        minHeight: 520,
        display: 'flex'
      }}>
          <EmptyState size="m" centered variant="no-content" title="[Справочников] пока нет" subtitle="Здесь вы можете [создавать справочники] и работать над ними" buttons={[secondary('[Создать справочник]')]} />
        </div>
      </div>
    </div>
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as _,X as a,W as c,z as d,R as f,U as g,H as h,V as i,Y as l,I as m,q as n,G as o,L as p,S as r,K as s,Z as t,P as u};