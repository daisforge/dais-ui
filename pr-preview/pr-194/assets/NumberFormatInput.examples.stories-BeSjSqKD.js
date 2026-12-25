import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Jr as i,ui as a}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{pO as o,xy as s}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as c}from"./icons-D_w98XEK.js";import{c as l,m as u}from"./constants-Cjw5XkPR.js";import{n as d,t as f}from"./DocPair-mLINfgkj.js";import{n as p,t as m}from"./EdgeMeasure-CnkrPZSp.js";import{n as h,t as g}from"./NumberFormatAmount-CPG_l1aY.js";var _=t({ContentExample:()=>H,Decimal:()=>W,LabelExample:()=>P,LeadingZeros:()=>K,MaxLength:()=>J,Negative:()=>G,OptionalExample:()=>F,PairHint:()=>L,Paste:()=>q,Playground:()=>O,RequiredExample:()=>I,SpacingLive:()=>N,States:()=>V,TextBeforeAfter:()=>U,ValueExample:()=>R,ViewExample:()=>z,__namedExportsOrder:()=>Y,default:()=>b}),v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{h(),a(),l(),c(),v=n(),d(),p(),y=r(),b={title:`Organisms/NumberFormatAmount/Для дизайнеров`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},x=`1234567.89`,S=({initial:e=x,clear:t=!0,width:n=300,...r})=>{let[i,a]=(0,v.useState)(e);return(0,y.jsx)(`div`,{style:{width:n,maxWidth:`100%`},children:(0,y.jsx)(g,{size:`s`,thousandSeparator:` `,decimalSeparator:`.`,decimalScale:2,placeholder:`Сумма`,...r,value:i,onChange:e=>a(e?.target?.value??``),onClear:t?()=>a(``):void 0})})},C=({width:e=300,...t})=>(0,y.jsx)(`div`,{style:{width:e,maxWidth:`100%`},children:(0,y.jsx)(g,{size:`s`,thousandSeparator:` `,placeholder:`Сумма`,...t})}),w=e=>(0,y.jsx)(s,{size:e===`s`?`s`:`xs`,color:`inherit`}),T=({children:e})=>(0,y.jsx)(i,{style:{marginBottom:u.x4},children:e}),E=(e=220)=>({display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(${e}px, 1fr))`,gap:u.x8,alignItems:`start`}),D=({caption:e,children:t})=>(0,y.jsxs)(`div`,{children:[(0,y.jsx)(T,{children:e}),t]}),O={name:`Живая настройка`,args:{Size:`s`,Label:!0,"Title Caption":!1,Optional:!1,Required:!1,"Has Hint":!1,Value:`Filled`,View:`default`,Disabled:!1,ReadOnly:!1,LeftIcon:!1,Clear:!0,RightIcon:!1,HintInner:!1,HintOuter:!1,TB:!1,TA:!1,"Left caption":!0,"Разделитель дробной части":`.`,"Знаков после разделителя":2},argTypes:{Size:{control:`inline-radio`,options:[`s`,`xs`],description:`Размер: 40 S или 32 XS`},Label:{control:`boolean`,description:`Заголовок Title над полем`},"Title Caption":{control:`boolean`,description:`Подпись справа над полем`,if:{arg:`Label`,truthy:!0}},Optional:{control:`boolean`,description:`Пометка необязательного поля`,if:{arg:`Label`,truthy:!0}},Required:{control:`boolean`,description:`Красная точка обязательного поля`},"Has Hint":{control:`boolean`,description:`Иконка подсказки у Title`,if:{arg:`Label`,truthy:!0}},Value:{control:`inline-radio`,options:[`Empty`,`Filled`],description:`Пустое поле или с числом`},View:{control:`inline-radio`,options:[`default`,`positive`,`negative`,`warning`],description:`Цвет поля и подписи под ним`},Disabled:{control:`boolean`,description:`Поле недоступно`},ReadOnly:{control:`boolean`,description:`Только чтение`},LeftIcon:{control:`boolean`,description:`Иконка слева`},Clear:{control:`boolean`,description:`Крестик очистки, когда в поле есть число`},RightIcon:{control:`boolean`,description:`Иконка справа`},HintInner:{control:`boolean`,description:`Подсказка внутри поля, когда Label выключен`,if:{arg:`Label`,truthy:!1}},HintOuter:{control:`boolean`,description:`Подсказка справа от поля, когда Label выключен`,if:{arg:`Label`,truthy:!1}},TB:{control:`boolean`,description:`Текст до значения`},TA:{control:`boolean`,description:`Текст после значения`},"Left caption":{control:`boolean`,description:`Подпись под полем`},"Разделитель дробной части":{control:`inline-radio`,options:[`.`,`,`],description:`Точка или запятая. Настраивает разработчик`},"Знаков после разделителя":{control:{type:`number`,min:0,max:6},description:`Сколько знаков помещается после разделителя. Настраивает разработчик`}},render:e=>{let t=e.Label?e[`Has Hint`]:e.HintInner||e.HintOuter;return(0,y.jsx)(S,{initial:e.Value===`Filled`?x:``,size:e.Size,label:e.Label?`Title`:void 0,titleCaption:e.Label&&e[`Title Caption`]?`Title Caption`:void 0,optional:e.Label&&e.Optional,required:e.Required,hasRequiredIndicator:e.Required,hintText:t?`Подсказка`:void 0,hintTargetPlacement:!e.Label&&e.HintInner?`inner`:`outer`,view:e.View,disabled:e.Disabled,readOnly:e.ReadOnly,contentLeft:e.LeftIcon?w(e.Size):void 0,contentRight:e.RightIcon?w(e.Size):void 0,clear:e.Clear,textBefore:e.TB?`TB`:void 0,textAfter:e.TA?`TA`:void 0,leftHelper:e[`Left caption`]?`Left caption`:void 0,decimalSeparator:e[`Разделитель дробной части`],decimalScale:e[`Знаков после разделителя`],width:340},[e.Value,e.Clear,e[`Разделитель дробной части`],e[`Знаков после разделителя`]].join(`-`))}},k=`.input-wrapper`,A=[{a:`label`,ae:`bottom`,b:k,be:`top`},{a:k,ae:`top`,b:k,be:`bottom`,aside:!0},{a:k,ae:`bottom`,b:`.nf-helper`,be:`top`},{a:k,ae:`left`,b:`.nf-left`,be:`left`},{a:`.nf-left`,ae:`right`,b:`input`,be:`left`},{a:`.nf-right`,ae:`right`,b:k,be:`right`}],j=[{a:k,ae:`left`,b:`input`,be:`left`},{a:k,ae:`top`,b:k,be:`bottom`,aside:!0}],M=({size:e,plain:t=!1})=>(0,y.jsx)(m,{gaps:t?j:A,children:(0,y.jsx)(`div`,{style:{padding:`4px 48px 24px 0`},children:t?(0,y.jsx)(S,{size:e,width:280,clear:!1,label:e===`s`?`40 S`:`32 XS`}):(0,y.jsx)(S,{size:e,width:280,clear:!1,label:e===`s`?`40 S`:`32 XS`,contentLeft:(0,y.jsx)(`span`,{className:`nf-left`,style:{display:`inline-flex`},children:w(e)}),contentRight:(0,y.jsx)(`span`,{className:`nf-right`,style:{display:`inline-flex`},children:w(e)}),leftHelper:(0,y.jsx)(`span`,{className:`nf-helper`,style:{display:`block`},children:`Left caption`})})})}),N={name:`Отступы на живом компоненте`,render:()=>(0,y.jsxs)(`div`,{style:E(330),children:[(0,y.jsx)(M,{size:`s`}),(0,y.jsx)(M,{size:`xs`}),(0,y.jsx)(M,{size:`s`,plain:!0}),(0,y.jsx)(M,{size:`xs`,plain:!0})]})},P={name:`Label`,render:()=>(0,y.jsxs)(`div`,{style:E(),children:[(0,y.jsx)(D,{caption:`С Label`,children:(0,y.jsx)(S,{label:`Title`,width:240})}),(0,y.jsx)(D,{caption:`Без Label`,children:(0,y.jsx)(S,{width:240})}),(0,y.jsx)(D,{caption:`С Title Caption`,children:(0,y.jsx)(S,{label:`Title`,titleCaption:`Title Caption`,width:240})})]})},F={name:`Optional`,render:()=>(0,y.jsx)(S,{label:`Title`,optional:!0,width:260})},I={name:`Required`,render:()=>(0,y.jsxs)(`div`,{style:E(),children:[(0,y.jsx)(D,{caption:`С Label`,children:(0,y.jsx)(S,{label:`Title`,required:!0,hasRequiredIndicator:!0,width:240})}),(0,y.jsx)(D,{caption:`Без Label`,children:(0,y.jsx)(S,{required:!0,hasRequiredIndicator:!0,width:240})})]})},L={name:`Пара: одна подсказка`,render:()=>(0,y.jsx)(f,{goodText:`Одна подсказка у Title`,badText:`Две подсказки: у Title и внутри поля`,good:(0,y.jsx)(S,{label:`Title`,hintText:`Подсказка`,width:260}),bad:(0,y.jsx)(S,{label:`Title`,hintText:`Подсказка`,width:260,contentRight:(0,y.jsx)(o,{size:`s`,color:`inherit`})})})},R={name:`Value`,render:()=>(0,y.jsxs)(`div`,{style:E(),children:[(0,y.jsx)(D,{caption:`Empty, 40 S`,children:(0,y.jsx)(S,{label:`Title`,initial:``,width:240})}),(0,y.jsx)(D,{caption:`Filled, 40 S`,children:(0,y.jsx)(S,{label:`Title`,width:240})}),(0,y.jsx)(D,{caption:`Empty, 32 XS`,children:(0,y.jsx)(S,{size:`xs`,label:`Title`,initial:``,width:240})}),(0,y.jsx)(D,{caption:`Filled, 32 XS`,children:(0,y.jsx)(S,{size:`xs`,label:`Title`,width:240})})]})},z={name:`View`,render:()=>(0,y.jsx)(`div`,{style:E(),children:[`default`,`positive`,`negative`,`warning`].map(e=>(0,y.jsx)(D,{caption:e,children:(0,y.jsx)(S,{view:e,leftHelper:`Left caption`,width:240})},e))})},B=()=>{let e=(0,v.useRef)(null);return(0,v.useLayoutEffect)(()=>{e.current?.querySelector(`input`)?.focus({preventScroll:!0})},[]),(0,y.jsx)(`div`,{ref:e,children:(0,y.jsx)(S,{label:`Focused`,contentRight:w(`s`),width:240})})},V={name:`Focused, Disabled, ReadOnly`,render:()=>(0,y.jsxs)(`div`,{style:E(),children:[(0,y.jsx)(B,{}),(0,y.jsx)(S,{label:`Disabled`,disabled:!0,contentRight:w(`s`),width:240}),(0,y.jsx)(S,{label:`ReadOnly`,readOnly:!0,contentRight:w(`s`),width:240})]})},H={name:`LeftIcon, ContentRight, HintOuter`,render:()=>(0,y.jsxs)(`div`,{style:E(240),children:[(0,y.jsx)(D,{caption:`LeftIcon`,children:(0,y.jsx)(S,{contentLeft:w(`s`),clear:!1,width:240})}),(0,y.jsx)(D,{caption:`Clear, RightIcon и HintInner`,children:(0,y.jsx)(S,{contentRight:w(`s`),hintText:`Подсказка`,hintTargetPlacement:`inner`,width:240})}),(0,y.jsx)(D,{caption:`HintOuter`,children:(0,y.jsx)(S,{hintText:`Подсказка`,hintTargetPlacement:`outer`,width:240})})]})},U={name:`TB и TA`,render:()=>(0,y.jsxs)(`div`,{style:E(),children:[(0,y.jsx)(D,{caption:`Со значением`,children:(0,y.jsx)(S,{textBefore:`TB`,textAfter:`TA`,width:240})}),(0,y.jsx)(D,{caption:`С плейсхолдером`,children:(0,y.jsx)(S,{textBefore:`TB`,textAfter:`TA`,initial:``,width:240})}),(0,y.jsx)(D,{caption:`Сумма в рублях`,children:(0,y.jsx)(S,{label:`Сумма`,textAfter:`₽`,initial:`150000`,width:240})})]})},W={name:`Дробная часть`,render:()=>(0,y.jsxs)(`div`,{style:E(),children:[(0,y.jsx)(D,{caption:`Разделитель точка`,children:(0,y.jsx)(S,{label:`Сумма`,initial:`1234.5`,width:240})}),(0,y.jsx)(D,{caption:`Разделитель запятая`,children:(0,y.jsx)(S,{label:`Сумма`,decimalSeparator:`,`,initial:`1234,5`,width:240})}),(0,y.jsx)(D,{caption:`2 знака: 1234567.899 показано так`,children:(0,y.jsx)(S,{label:`Сумма`,initial:`1234567.899`,width:240})}),(0,y.jsx)(D,{caption:`Фиксированные 2 знака: 12 показано так`,children:(0,y.jsx)(S,{label:`Сумма`,fixedDecimalScale:!0,initial:`12`,width:240})})]})},G={name:`Отрицательные числа`,render:()=>(0,y.jsxs)(`div`,{style:E(),children:[(0,y.jsx)(D,{caption:`Отрицательное число`,children:(0,y.jsx)(S,{label:`Сумма`,initial:`-1500`,width:240})}),(0,y.jsx)(D,{caption:`Отрицательные запрещены: минус не вводится`,children:(0,y.jsx)(S,{label:`Сумма`,allowNegative:!1,initial:``,placeholder:`Попробуйте ввести -5`,width:240})})]})},K={name:`Нули в начале`,render:()=>(0,y.jsx)(D,{caption:`Введите 000123 и уйдите из поля: останется 123`,children:(0,y.jsx)(S,{label:`Сумма`,initial:``,placeholder:`000123`,width:260})})},q={name:`Вставка числа`,render:()=>(0,y.jsx)(D,{caption:`Скопируйте 1234.56 и вставьте в поле: точка станет запятой`,children:(0,y.jsx)(C,{label:`Сумма`,decimalSeparator:`,`,decimalScale:2,width:260})})},J={name:`Максимальная длина`,render:()=>(0,y.jsx)(D,{caption:`Длина 5: помещается 1 234`,children:(0,y.jsx)(S,{label:`Сумма`,maxLength:5,initial:``,placeholder:`Введите 12345`,width:260})})},Y=[`Playground`,`SpacingLive`,`LabelExample`,`OptionalExample`,`RequiredExample`,`PairHint`,`ValueExample`,`ViewExample`,`States`,`ContentExample`,`TextBeforeAfter`,`Decimal`,`Negative`,`LeadingZeros`,`Paste`,`MaxLength`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Живая настройка',
  args: {
    Size: 's',
    Label: true,
    'Title Caption': false,
    Optional: false,
    Required: false,
    'Has Hint': false,
    Value: 'Filled',
    View: 'default',
    Disabled: false,
    ReadOnly: false,
    LeftIcon: false,
    Clear: true,
    RightIcon: false,
    HintInner: false,
    HintOuter: false,
    TB: false,
    TA: false,
    'Left caption': true,
    'Разделитель дробной части': '.',
    'Знаков после разделителя': 2
  },
  argTypes: {
    Size: {
      control: 'inline-radio',
      options: ['s', 'xs'],
      description: 'Размер: 40 S или 32 XS'
    },
    Label: {
      control: 'boolean',
      description: 'Заголовок Title над полем'
    },
    'Title Caption': {
      control: 'boolean',
      description: 'Подпись справа над полем',
      if: {
        arg: 'Label',
        truthy: true
      }
    },
    Optional: {
      control: 'boolean',
      description: 'Пометка необязательного поля',
      if: {
        arg: 'Label',
        truthy: true
      }
    },
    Required: {
      control: 'boolean',
      description: 'Красная точка обязательного поля'
    },
    'Has Hint': {
      control: 'boolean',
      description: 'Иконка подсказки у Title',
      if: {
        arg: 'Label',
        truthy: true
      }
    },
    Value: {
      control: 'inline-radio',
      options: ['Empty', 'Filled'],
      description: 'Пустое поле или с числом'
    },
    View: {
      control: 'inline-radio',
      options: ['default', 'positive', 'negative', 'warning'],
      description: 'Цвет поля и подписи под ним'
    },
    Disabled: {
      control: 'boolean',
      description: 'Поле недоступно'
    },
    ReadOnly: {
      control: 'boolean',
      description: 'Только чтение'
    },
    LeftIcon: {
      control: 'boolean',
      description: 'Иконка слева'
    },
    Clear: {
      control: 'boolean',
      description: 'Крестик очистки, когда в поле есть число'
    },
    RightIcon: {
      control: 'boolean',
      description: 'Иконка справа'
    },
    HintInner: {
      control: 'boolean',
      description: 'Подсказка внутри поля, когда Label выключен',
      if: {
        arg: 'Label',
        truthy: false
      }
    },
    HintOuter: {
      control: 'boolean',
      description: 'Подсказка справа от поля, когда Label выключен',
      if: {
        arg: 'Label',
        truthy: false
      }
    },
    TB: {
      control: 'boolean',
      description: 'Текст до значения'
    },
    TA: {
      control: 'boolean',
      description: 'Текст после значения'
    },
    'Left caption': {
      control: 'boolean',
      description: 'Подпись под полем'
    },
    'Разделитель дробной части': {
      control: 'inline-radio',
      options: ['.', ','],
      description: 'Точка или запятая. Настраивает разработчик'
    },
    'Знаков после разделителя': {
      control: {
        type: 'number',
        min: 0,
        max: 6
      },
      description: 'Сколько знаков помещается после разделителя. Настраивает разработчик'
    }
  },
  render: args => {
    const hint = args.Label ? args['Has Hint'] : args.HintInner || args.HintOuter;
    return <Amount key={[args.Value, args.Clear, args['Разделитель дробной части'], args['Знаков после разделителя']].join('-')} initial={args.Value === 'Filled' ? AMOUNT : ''} size={args.Size} label={args.Label ? 'Title' : undefined} titleCaption={args.Label && args['Title Caption'] ? 'Title Caption' : undefined} optional={args.Label && args.Optional} required={args.Required} hasRequiredIndicator={args.Required} hintText={hint ? 'Подсказка' : undefined} hintTargetPlacement={!args.Label && args.HintInner ? 'inner' : 'outer'} view={args.View} disabled={args.Disabled} readOnly={args.ReadOnly} contentLeft={args.LeftIcon ? icon(args.Size) : undefined} contentRight={args.RightIcon ? icon(args.Size) : undefined} clear={args.Clear} textBefore={args.TB ? 'TB' : undefined} textAfter={args.TA ? 'TA' : undefined} leftHelper={args['Left caption'] ? 'Left caption' : undefined} decimalSeparator={args['Разделитель дробной части']} decimalScale={args['Знаков после разделителя']} width={340} />;
  }
}`,...O.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Отступы на живом компоненте',
  render: () => <div style={grid(330)}>
      <SpacingField size="s" />
      <SpacingField size="xs" />
      <SpacingField size="s" plain />
      <SpacingField size="xs" plain />
    </div>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Label',
  render: () => <div style={grid()}>
      <Cell caption="С Label">
        <Amount label="Title" width={240} />
      </Cell>
      <Cell caption="Без Label">
        <Amount width={240} />
      </Cell>
      <Cell caption="С Title Caption">
        <Amount label="Title" titleCaption="Title Caption" width={240} />
      </Cell>
    </div>
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Optional',
  render: () => <Amount label="Title" optional width={260} />
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Required',
  render: () => <div style={grid()}>
      <Cell caption="С Label">
        <Amount label="Title" required hasRequiredIndicator width={240} />
      </Cell>
      <Cell caption="Без Label">
        <Amount required hasRequiredIndicator width={240} />
      </Cell>
    </div>
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Пара: одна подсказка',
  render: () => <DocPair goodText="Одна подсказка у Title" badText="Две подсказки: у Title и внутри поля" good={<Amount label="Title" hintText="Подсказка" width={260} />} bad={<Amount label="Title" hintText="Подсказка" width={260} contentRight={<IconInfoCircleOutline size="s" color="inherit" />} />} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Value',
  render: () => <div style={grid()}>
      <Cell caption="Empty, 40 S">
        <Amount label="Title" initial="" width={240} />
      </Cell>
      <Cell caption="Filled, 40 S">
        <Amount label="Title" width={240} />
      </Cell>
      <Cell caption="Empty, 32 XS">
        <Amount size="xs" label="Title" initial="" width={240} />
      </Cell>
      <Cell caption="Filled, 32 XS">
        <Amount size="xs" label="Title" width={240} />
      </Cell>
    </div>
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'View',
  render: () => <div style={grid()}>
      {(['default', 'positive', 'negative', 'warning'] as const).map(view => <Cell key={view} caption={view}>
          <Amount view={view} leftHelper="Left caption" width={240} />
        </Cell>)}
    </div>
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Focused, Disabled, ReadOnly',
  render: () => <div style={grid()}>
      <FocusedAmount />
      <Amount label="Disabled" disabled contentRight={icon('s')} width={240} />
      <Amount label="ReadOnly" readOnly contentRight={icon('s')} width={240} />
    </div>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'LeftIcon, ContentRight, HintOuter',
  render: () => <div style={grid(240)}>
      <Cell caption="LeftIcon">
        <Amount contentLeft={icon('s')} clear={false} width={240} />
      </Cell>
      <Cell caption="Clear, RightIcon и HintInner">
        <Amount contentRight={icon('s')} hintText="Подсказка" hintTargetPlacement="inner" width={240} />
      </Cell>
      <Cell caption="HintOuter">
        <Amount hintText="Подсказка" hintTargetPlacement="outer" width={240} />
      </Cell>
    </div>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'TB и TA',
  render: () => <div style={grid()}>
      <Cell caption="Со значением">
        <Amount textBefore="TB" textAfter="TA" width={240} />
      </Cell>
      <Cell caption="С плейсхолдером">
        <Amount textBefore="TB" textAfter="TA" initial="" width={240} />
      </Cell>
      <Cell caption="Сумма в рублях">
        <Amount label="Сумма" textAfter="₽" initial="150000" width={240} />
      </Cell>
    </div>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Дробная часть',
  render: () => <div style={grid()}>
      <Cell caption="Разделитель точка">
        <Amount label="Сумма" initial="1234.5" width={240} />
      </Cell>
      <Cell caption="Разделитель запятая">
        <Amount label="Сумма" decimalSeparator="," initial="1234,5" width={240} />
      </Cell>
      <Cell caption="2 знака: 1234567.899 показано так">
        <Amount label="Сумма" initial="1234567.899" width={240} />
      </Cell>
      <Cell caption="Фиксированные 2 знака: 12 показано так">
        <Amount label="Сумма" fixedDecimalScale initial="12" width={240} />
      </Cell>
    </div>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Отрицательные числа',
  render: () => <div style={grid()}>
      <Cell caption="Отрицательное число">
        <Amount label="Сумма" initial="-1500" width={240} />
      </Cell>
      <Cell caption="Отрицательные запрещены: минус не вводится">
        <Amount label="Сумма" allowNegative={false} initial="" placeholder="Попробуйте ввести -5" width={240} />
      </Cell>
    </div>
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Нули в начале',
  render: () => <Cell caption="Введите 000123 и уйдите из поля: останется 123">
      <Amount label="Сумма" initial="" placeholder="000123" width={260} />
    </Cell>
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Вставка числа',
  render: () => <Cell caption="Скопируйте 1234.56 и вставьте в поле: точка станет запятой">
      <FreeAmount label="Сумма" decimalSeparator="," decimalScale={2} width={260} />
    </Cell>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Максимальная длина',
  render: () => <Cell caption="Длина 5: помещается 1 234">
      <Amount label="Сумма" maxLength={5} initial="" placeholder="Введите 12345" width={260} />
    </Cell>
}`,...J.parameters?.docs?.source}}}})))()}export{z as _,J as a,F as c,O as d,I as f,R as g,U as h,K as i,L as l,V as m,W as n,G as o,N as p,P as r,_ as s,H as t,q as u,X as v};