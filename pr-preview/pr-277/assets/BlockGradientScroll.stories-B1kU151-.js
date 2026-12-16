import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{a,o}from"./styled-components-BfWV8QfK.js";import{da as s,ua as c}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{di as l,ui as u}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{c as d,l as f}from"./mixins-BSZmAIGl.js";import{n as p,t as m}from"./BlockGradientScroll-CDQPsktX.js";var h=n({AdaptiveLessThan1280:()=>A,Default:()=>w,DynamicContent:()=>O,MixinUsage:()=>T,MultipleContainers:()=>D,NoScroll:()=>E,StylingMethods:()=>k,__namedExportsOrder:()=>j,default:()=>C}),g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{p(),s(),f(),l(),g=t(r(),1),a(),_=i(),v=o.div`
  padding: 20px;
  background: ${u.surfaceSolidCard};
  border-radius: 8px;
`,y=o.div`
  padding: 16px;
  margin-bottom: 12px;
  background: ${u.textAccent};
  border-radius: 6px;
  color: ${u.textPrimary};

  &:last-child {
    margin-bottom: 0;
  }
`,b=e=>Array.from({length:e},(e,t)=>(0,_.jsx)(y,{children:(0,_.jsxs)(`h3`,{children:[`Элемент `,t+1]})},t)),x=o.div`
  max-height: 300px;
  overflow-y: auto;
  background: ${u.surfaceSolidCard};
  border-radius: 8px;
  border: 1px solid ${u.textAccent};

  ${d({padding:24,variant:`white`})}
`,S=o.div`
  max-height: 300px;
  overflow-y: auto;
  background: ${u.surfaceSolidPrimary};
  border-radius: 8px;

  ${d({padding:24,variant:`gray`})}
`,C={title:`Локальные компоненты/BlockGradientScroll`,component:m,tags:[`!autodocs`],argTypes:{variant:{description:`Вариант цвета градиента (white/gray)`,control:{type:`select`},options:[`white`,`gray`]},children:{description:`Контент внутри scroll-контейнера`,control:!1},className:{description:`CSS класс`,control:{type:`text`}},style:{description:`Inline стили (padding автоматически подхватывается для градиента)`,control:!1},$css:{description:`Кастомные стили styled-components`,control:!1}}},w={name:`1. Базовый компонент`,args:{variant:`white`,style:{maxHeight:300,overflowY:`auto`,padding:24,background:u.surfaceSolidCard,borderRadius:8,border:`1px solid ${u.outlineAccent}`},children:b(8)}},T={name:`2. Миксин (styled-components)`,parameters:{controls:{disable:!0}},render:()=>(0,_.jsx)(v,{children:(0,_.jsxs)(`div`,{style:{display:`flex`,gap:20},children:[(0,_.jsxs)(`div`,{style:{flex:1},children:[(0,_.jsx)(`p`,{style:{marginBottom:8,fontWeight:500},children:`variant: white`}),(0,_.jsx)(x,{children:b(6)})]}),(0,_.jsxs)(`div`,{style:{flex:1},children:[(0,_.jsx)(`p`,{style:{marginBottom:8,fontWeight:500},children:`variant: gray`}),(0,_.jsx)(S,{children:b(6)})]})]})})},E={name:`3. Мало контента (без скролла)`,args:{variant:`white`,style:{maxHeight:300,overflowY:`auto`,padding:24,borderRadius:8,border:`1px solid ${u.outlineAccent}`},children:b(2)}},D={name:`4. Несколько контейнеров`,render:()=>(0,_.jsx)(v,{children:(0,_.jsxs)(`div`,{style:{display:`flex`,gap:20},children:[(0,_.jsx)(m,{variant:`white`,style:{flex:1,maxHeight:300,overflowY:`auto`,padding:24,borderRadius:8,border:`1px solid ${u.outlineAccent}`},children:b(6)}),(0,_.jsx)(m,{variant:`gray`,style:{flex:1,maxHeight:300,overflowY:`auto`,padding:24,background:u.surfaceSolidPrimary,borderRadius:8,border:`1px solid ${u.outlineAccent}`},children:b(6)}),(0,_.jsx)(m,{variant:`white`,style:{flex:1,maxHeight:300,overflowY:`auto`,padding:`0 16px 32px`,borderRadius:8,border:`1px solid ${u.outlineAccent}`},children:b(6)})]})})},O={name:`5. Динамический контент`,render:function(){let[e,t]=(0,g.useState)([1,2,3]);return(0,_.jsxs)(v,{children:[(0,_.jsxs)(`div`,{style:{marginBottom:16,display:`flex`,gap:8},children:[(0,_.jsx)(c,{onClick:()=>{t(e=>[...e,Math.max(...e,0)+1])},style:{background:u.textPositive,color:u.textPrimary,border:`none`,borderRadius:4,cursor:`pointer`},children:`+ Добавить`}),(0,_.jsx)(c,{onClick:()=>{t(e=>e.length>0?e.slice(0,-1):e)},style:{background:u.textNegative,color:u.textPrimary,border:`none`,borderRadius:4,cursor:`pointer`},children:`− Удалить`}),(0,_.jsx)(c,{onClick:()=>{t([1,2,3])},style:{background:u.textInfo,color:u.textPrimary,border:`none`,borderRadius:4,cursor:`pointer`},children:`Сбросить`}),(0,_.jsxs)(`span`,{style:{alignSelf:`center`,marginLeft:8,color:u.textWarningMinor},children:[`Элементов: `,e.length]})]}),(0,_.jsxs)(m,{variant:`white`,style:{maxHeight:300,overflowY:`auto`,padding:24,borderRadius:8,border:`1px solid ${u.outlineAccent}`},children:[e.map(e=>(0,_.jsx)(y,{children:(0,_.jsxs)(`h3`,{children:[`Элемент `,e]})},e)),e.length===0&&(0,_.jsx)(`div`,{style:{color:u.textWarningMinor,textAlign:`center`,padding:40},children:`Пусто. Добавь элементы.`})]})]})}},k={name:`6. Способы стилизации (style, className, $css)`,render:()=>(0,_.jsxs)(v,{children:[(0,_.jsx)(`style`,{children:`
          .custom-gradient-box {
            max-height: 200px;
            overflow-y: auto;
            padding: 20px;
            background: #fff8e1;
            border-radius: 8px;
            border: 2px dashed #ffa000;
          }
        `}),(0,_.jsxs)(`div`,{style:{display:`flex`,gap:20,flexDirection:`column`},children:[(0,_.jsxs)(`div`,{children:[(0,_.jsx)(`p`,{style:{marginBottom:8,fontWeight:500},children:`1. Через style prop`}),(0,_.jsx)(`pre`,{style:{color:`#000`,background:`#f5f5f5`,padding:12,borderRadius:4,fontSize:12,marginBottom:8,overflow:`auto`},children:`<BlockGradientScroll
  variant="white"
  style={{
    maxHeight: 200,
    overflowY: 'auto',
    padding: 20,
    background: '#e8f5e9',
    border: '2px solid #4caf50',
  }}
>
  {children}
</BlockGradientScroll>`}),(0,_.jsx)(m,{variant:`white`,style:{maxHeight:200,overflowY:`auto`,padding:20,background:`#e8f5e9`,borderRadius:8,border:`2px solid #4caf50`},children:b(5)})]}),(0,_.jsxs)(`div`,{children:[(0,_.jsx)(`p`,{style:{marginBottom:8,fontWeight:500},children:`2. Через className`}),(0,_.jsx)(`pre`,{style:{color:`#000`,background:`#f5f5f5`,padding:12,borderRadius:4,fontSize:12,marginBottom:8,overflow:`auto`},children:`.custom-gradient-box {
  max-height: 200px;
  overflow-y: auto;
  padding: 20px;
  background: #fff8e1;
  border: 2px dashed #ffa000;
}

<BlockGradientScroll
  variant="white"
  className="custom-gradient-box"
>
  {children}
</BlockGradientScroll>`}),(0,_.jsx)(m,{variant:`white`,className:`custom-gradient-box`,children:b(5)})]}),(0,_.jsxs)(`div`,{children:[(0,_.jsx)(`p`,{style:{marginBottom:8,fontWeight:500},children:`3. Через $css (styled-components)`}),(0,_.jsx)(`pre`,{style:{color:`#000`,background:`#f5f5f5`,padding:12,borderRadius:4,fontSize:12,marginBottom:8,overflow:`auto`},children:`<BlockGradientScroll
  variant="white"
  $css={\`
    max-height: 200px;
    overflow-y: auto;
    padding: 20px;
    background: linear-gradient(...);
    border: 2px solid #2196f3;
  \`}
>
  {children}
</BlockGradientScroll>`}),(0,_.jsx)(m,{variant:`white`,$css:`
              max-height: 200px;
              overflow-y: auto;
              padding: 20px;
              background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
              border-radius: 8px;
              border: 2px solid #2196f3;
            `,children:b(5)})]})]})]})},A={name:`1280 Адаптив`,globals:{viewport:{value:`mobile`,isRotated:!1}},render:()=>(0,_.jsx)(v,{children:(0,_.jsxs)(`div`,{style:{display:`flex`,gap:20,flexDirection:`column`},children:[(0,_.jsxs)(`div`,{children:[(0,_.jsx)(`p`,{style:{marginBottom:8,fontWeight:500},children:"Компонент `BlockGradientScroll`"}),(0,_.jsx)(m,{variant:`white`,style:{maxHeight:300,overflowY:`auto`,padding:24,borderRadius:8,border:`1px solid ${u.outlineAccent}`},children:b(8)})]}),(0,_.jsxs)(`div`,{children:[(0,_.jsx)(`p`,{style:{marginBottom:8,fontWeight:500},children:"Миксин `BlockGradientScrollMixin`"}),(0,_.jsx)(x,{children:b(8)})]})]})})},j=[`Default`,`MixinUsage`,`NoScroll`,`MultipleContainers`,`DynamicContent`,`StylingMethods`,`AdaptiveLessThan1280`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '1. Базовый компонент',
  args: {
    variant: 'white',
    style: {
      maxHeight: 300,
      overflowY: 'auto',
      padding: 24,
      background: surfaceSolidCard,
      borderRadius: 8,
      border: \`1px solid \${outlineAccent}\`
    },
    children: generateItems(8)
  }
}`,...w.parameters?.docs?.source},description:{story:`Базовый пример использования компонента.
Padding автоматически подхватывается из style.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: '2. Миксин (styled-components)',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <DemoContainer>
      <div style={{
      display: 'flex',
      gap: 20
    }}>
        <div style={{
        flex: 1
      }}>
          <p style={{
          marginBottom: 8,
          fontWeight: 500
        }}>variant: white</p>
          <BoxWithMixin>{generateItems(6)}</BoxWithMixin>
        </div>
        <div style={{
        flex: 1
      }}>
          <p style={{
          marginBottom: 8,
          fontWeight: 500
        }}>variant: gray</p>
          <BoxWithMixinGray>{generateItems(6)}</BoxWithMixinGray>
        </div>
      </div>
    </DemoContainer>
}`,...T.parameters?.docs?.source},description:{story:`Использование миксина в styled-components.
Миксин добавляется к существующему styled-компоненту.

⚠️ Controls не работают — стили зафиксированы при создании компонента.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: '3. Мало контента (без скролла)',
  args: {
    variant: 'white',
    style: {
      maxHeight: 300,
      overflowY: 'auto',
      padding: 24,
      borderRadius: 8,
      border: \`1px solid \${outlineAccent}\`
    },
    children: generateItems(2)
  }
}`,...E.parameters?.docs?.source},description:{story:`Если контент помещается без скролла — градиент не появляется.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: '4. Несколько контейнеров',
  render: () => <DemoContainer>
      <div style={{
      display: 'flex',
      gap: 20
    }}>
        <BlockGradientScroll variant="white" style={{
        flex: 1,
        maxHeight: 300,
        overflowY: 'auto',
        padding: 24,
        borderRadius: 8,
        border: \`1px solid \${outlineAccent}\`
      }}>
          {generateItems(6)}
        </BlockGradientScroll>

        <BlockGradientScroll variant="gray" style={{
        flex: 1,
        maxHeight: 300,
        overflowY: 'auto',
        padding: 24,
        background: surfaceSolidPrimary,
        borderRadius: 8,
        border: \`1px solid \${outlineAccent}\`
      }}>
          {generateItems(6)}
        </BlockGradientScroll>

        <BlockGradientScroll variant="white" style={{
        flex: 1,
        maxHeight: 300,
        overflowY: 'auto',
        padding: '0 16px 32px',
        borderRadius: 8,
        border: \`1px solid \${outlineAccent}\`
      }}>
          {generateItems(6)}
        </BlockGradientScroll>
      </div>
    </DemoContainer>
}`,...D.parameters?.docs?.source},description:{story:`Несколько контейнеров на одной странице работают независимо.
Каждый компонент автоматически получает свои padding'и.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: '5. Динамический контент',
  render: function DynamicContentRender() {
    const [items, setItems] = useState([1, 2, 3]);
    const addItem = () => {
      setItems(prev => [...prev, Math.max(...prev, 0) + 1]);
    };
    const removeItem = () => {
      setItems(prev => prev.length > 0 ? prev.slice(0, -1) : prev);
    };
    const reset = () => {
      setItems([1, 2, 3]);
    };
    return <DemoContainer>
        <div style={{
        marginBottom: 16,
        display: 'flex',
        gap: 8
      }}>
          <Button onClick={addItem} style={{
          background: textPositive,
          color: textPrimary,
          border: 'none',
          borderRadius: 4,
          cursor: 'pointer'
        }}>
            + Добавить
          </Button>
          <Button onClick={removeItem} style={{
          background: textNegative,
          color: textPrimary,
          border: 'none',
          borderRadius: 4,
          cursor: 'pointer'
        }}>
            − Удалить
          </Button>
          <Button onClick={reset} style={{
          background: textInfo,
          color: textPrimary,
          border: 'none',
          borderRadius: 4,
          cursor: 'pointer'
        }}>
            Сбросить
          </Button>
          <span style={{
          alignSelf: 'center',
          marginLeft: 8,
          color: textWarningMinor
        }}>
            Элементов: {items.length}
          </span>
        </div>

        <BlockGradientScroll variant="white" style={{
        maxHeight: 300,
        overflowY: 'auto',
        padding: 24,
        borderRadius: 8,
        border: \`1px solid \${outlineAccent}\`
      }}>
          {items.map(id => <DemoItem key={id}>
              <h3>Элемент {id}</h3>
            </DemoItem>)}
          {items.length === 0 && <div style={{
          color: textWarningMinor,
          textAlign: 'center',
          padding: 40
        }}>
              Пусто. Добавь элементы.
            </div>}
        </BlockGradientScroll>
      </DemoContainer>;
  }
}`,...O.parameters?.docs?.source},description:{story:`Интерактивный пример: добавление и удаление элементов.
Градиент появляется/исчезает автоматически в зависимости от количества контента.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: '6. Способы стилизации (style, className, $css)',
  render: () => <DemoContainer>
      <style>
        {\`
          .custom-gradient-box {
            max-height: 200px;
            overflow-y: auto;
            padding: 20px;
            background: #fff8e1;
            border-radius: 8px;
            border: 2px dashed #ffa000;
          }
        \`}
      </style>

      <div style={{
      display: 'flex',
      gap: 20,
      flexDirection: 'column'
    }}>
        {/* style prop */}
        <div>
          <p style={{
          marginBottom: 8,
          fontWeight: 500
        }}>
            1. Через style prop
          </p>
          <pre style={{
          color: '#000',
          background: '#f5f5f5',
          padding: 12,
          borderRadius: 4,
          fontSize: 12,
          marginBottom: 8,
          overflow: 'auto'
        }}>
            {\`<BlockGradientScroll
  variant="white"
  style={{
    maxHeight: 200,
    overflowY: 'auto',
    padding: 20,
    background: '#e8f5e9',
    border: '2px solid #4caf50',
  }}
>
  {children}
</BlockGradientScroll>\`}
          </pre>
          <BlockGradientScroll variant="white" style={{
          maxHeight: 200,
          overflowY: 'auto',
          padding: 20,
          background: '#e8f5e9',
          borderRadius: 8,
          border: '2px solid #4caf50'
        }}>
            {generateItems(5)}
          </BlockGradientScroll>
        </div>

        {/* className prop */}
        <div>
          <p style={{
          marginBottom: 8,
          fontWeight: 500
        }}>2. Через className</p>
          <pre style={{
          color: '#000',
          background: '#f5f5f5',
          padding: 12,
          borderRadius: 4,
          fontSize: 12,
          marginBottom: 8,
          overflow: 'auto'
        }}>
            {\`.custom-gradient-box {
  max-height: 200px;
  overflow-y: auto;
  padding: 20px;
  background: #fff8e1;
  border: 2px dashed #ffa000;
}

<BlockGradientScroll
  variant="white"
  className="custom-gradient-box"
>
  {children}
</BlockGradientScroll>\`}
          </pre>
          <BlockGradientScroll variant="white" className="custom-gradient-box">
            {generateItems(5)}
          </BlockGradientScroll>
        </div>

        {/* $css prop */}
        <div>
          <p style={{
          marginBottom: 8,
          fontWeight: 500
        }}>
            3. Через $css (styled-components)
          </p>
          <pre style={{
          color: '#000',
          background: '#f5f5f5',
          padding: 12,
          borderRadius: 4,
          fontSize: 12,
          marginBottom: 8,
          overflow: 'auto'
        }}>
            {\`<BlockGradientScroll
  variant="white"
  $css={\\\`
    max-height: 200px;
    overflow-y: auto;
    padding: 20px;
    background: linear-gradient(...);
    border: 2px solid #2196f3;
  \\\`}
>
  {children}
</BlockGradientScroll>\`}
          </pre>
          <BlockGradientScroll variant="white" $css={\`
              max-height: 200px;
              overflow-y: auto;
              padding: 20px;
              background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
              border-radius: 8px;
              border: 2px solid #2196f3;
            \`}>
            {generateItems(5)}
          </BlockGradientScroll>
        </div>
      </div>
    </DemoContainer>
}`,...k.parameters?.docs?.source},description:{story:`Проверка что все способы кастомизации работают:
style, className, $css`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: '1280 Адаптив',
  globals: {
    viewport: {
      value: 'mobile',
      isRotated: false
    }
  },
  render: () => <DemoContainer>
      <div style={{
      display: 'flex',
      gap: 20,
      flexDirection: 'column'
    }}>
        <div>
          <p style={{
          marginBottom: 8,
          fontWeight: 500
        }}>
            Компонент \`BlockGradientScroll\`
          </p>
          <BlockGradientScroll variant="white" style={{
          maxHeight: 300,
          overflowY: 'auto',
          padding: 24,
          borderRadius: 8,
          border: \`1px solid \${outlineAccent}\`
        }}>
            {generateItems(8)}
          </BlockGradientScroll>
        </div>

        <div>
          <p style={{
          marginBottom: 8,
          fontWeight: 500
        }}>
            Миксин \`BlockGradientScrollMixin\`
          </p>
          <BoxWithMixin>{generateItems(8)}</BoxWithMixin>
        </div>
      </div>
    </DemoContainer>
}`,...A.parameters?.docs?.source}}}})))()}export{E as a,D as i,w as n,k as o,T as r,M as s,h as t};