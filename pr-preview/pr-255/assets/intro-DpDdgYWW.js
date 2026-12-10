import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,p as r,v as i}from"./blocks-CgaTPoQX.js";import{Tn as a,wn as o}from"./vendor-f5WEo9L4.js";var s;function c(){return(c=e((()=>{s=`/dais-ui/pr-preview/pr-255/assets/introImage-Bn-rFJV-.png`})))()}function l(e){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{title:`Установка и использование`}),`
`,(0,d.jsx)(`div`,{className:`sb-container`,children:(0,d.jsx)(`img`,{src:s})}),`
`,(0,d.jsx)(`div`,{className:`sb-container`,children:(0,d.jsxs)(`div`,{className:`sb-section-title`,children:[(0,d.jsx)(t.h1,{id:`установка`,children:`Установка`}),(0,d.jsxs)(t.p,{children:[`Рекомендуется использовать `,(0,d.jsx)(t.code,{children:`"typescript": ">=5.0.0"`})]}),(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`tsconfig.json`}),` нужен `,(0,d.jsx)(t.code,{children:`"moduleResolution": "bundler"`}),` (Vite, webpack и другие сборщики). Со старым `,(0,d.jsx)(t.code,{children:`"node"`}),` (он же `,(0,d.jsx)(t.code,{children:`"node10"`}),`) TypeScript не находит типы `,(0,d.jsx)(t.code,{children:`@salutejs/sdds-finai`}),` и `,(0,d.jsx)(t.code,{children:`@salutejs/plasma-icons`}),`: пропсы компонентов становятся `,(0,d.jsx)(t.code,{children:`any`}),`, и ошибки в них не ловятся. `,(0,d.jsx)(t.code,{children:`"node16"`}),` и `,(0,d.jsx)(t.code,{children:`"nodenext"`}),` пока не поддерживаются: с ними TypeScript не видит экспорты `,(0,d.jsx)(t.code,{children:`@daisforge/ui`}),`.`]}),(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-json`,children:`"compilerOptions": {
  "module": "ESNext",
  "moduleResolution": "bundler"
}
`})}),(0,d.jsx)(t.p,{children:`Установите зависимости (если не установлены):`}),(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-json`,children:`"react": ">=17.0.0",
"react-dom": ">=17.0.0",
"styled-components": "5.3.11"
`})}),(0,d.jsx)(r,{language:`bash`,dark:!0,format:`dedent`,code:`
      npm install --save-exact react react-dom styled-components@5.3.11
      npm install -D @types/styled-components
    `}),(0,d.jsx)(t.p,{children:`Установите пакет библиотеки:`}),(0,d.jsx)(r,{language:`bash`,dark:!0,format:!1,code:`npm install -S @daisforge/ui`})]})}),`
`,(0,d.jsx)(`div`,{className:`sb-container`,children:(0,d.jsxs)(`div`,{className:`sb-section-title`,children:[(0,d.jsx)(t.h1,{id:`подключение-стилей-в-проекте`,children:`Подключение стилей в проекте`}),(0,d.jsxs)(t.p,{children:[`В корне приложения импортируйте готовый компонент `,(0,d.jsx)(t.code,{children:`GlobalStyle`}),` или `,(0,d.jsx)(t.code,{children:`DarkGlobalStyle`}),` и подключите его:`]}),(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-jsx`,children:`// index.tsx

import { GlobalStyle } from '@daisforge/ui/styles';
import { App } from './App';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <React.StrictMode>
      <GlobalStyle />
      <App />
  </React.StrictMode>
);
`})})]})}),`
`,(0,d.jsx)(`div`,{className:`sb-container`,children:(0,d.jsxs)(`div`,{className:`sb-section-title`,children:[(0,d.jsx)(t.h1,{id:`использование-компонентов`,children:`Использование компонентов`}),(0,d.jsx)(t.p,{children:`Все компоненты доступны из корня или из папки components:`}),(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-jsx`,children:`// App.tsx

import { Button } from '@daisforge/ui';
// или import { Button } from '@daisforge/ui/components/Button

export const App = () => {
    return (
        <div>
          <Button>Hello, SDDS!</Button>
        </div>
    );
};
`})})]})}),`
`,(0,d.jsx)(`div`,{className:`sb-container`,children:(0,d.jsxs)(`div`,{className:`sb-section-title`,children:[(0,d.jsx)(t.h1,{id:`использование-иконок`,children:`Использование иконок`}),(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-jsx`,children:`// App.tsx

import { IconClock } from '@daisforge/ui/icons';

export const App = () => {
    return (
        <>
            <IconClock color="red" />
        </>
    );
};
`})})]})}),`
`,(0,d.jsx)(`div`,{className:`sb-container`,children:(0,d.jsxs)(`div`,{className:`sb-section-title`,children:[(0,d.jsx)(t.h1,{id:`использование-токенов`,children:`Использование токенов`}),(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-jsx`,children:`// App.tsx
import styled from 'styled-components';
import { backgroundPrimary, textAccent } from '@daisforge/ui/tokens';
import { getTokenValue } from '@daisforge/ui/utils';

const accentTokenValue = getTokenValue(textAccent) // #0b7ecb

const StyledDiv = styled.div\`
    background-color: \${backgroundPrimary};
    color: \${textAccent};
\`;

export const App = () => {
    return (
        <>
            <StyledDiv>StyledComponentsExample</StyledDiv>
            <div style={{ background: backgroundPrimary }}>InlineExample</div>
        </>
    );
};
`})})]})}),`
`,(0,d.jsx)(`style`,{children:`
.sb-container {
  margin-bottom: 48px;
}

.sb-section {
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 20px;
}

img {
  object-fit: cover;
}

.sb-section-title {
  margin-bottom: 32px;
}

.sb-section a:not(h1 a, h2 a, h3 a) {
  font-size: 14px;
}

.sb-section-item, .sb-grid-item {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.sb-section-item-heading {
  padding-top: 20px !important;
  padding-bottom: 5px !important;
  margin: 0 !important;
}
.sb-section-item-paragraph {
  margin: 0;
  padding-bottom: 10px;
}

.sb-chevron {
  margin-left: 5px;
}

.sb-features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-gap: 32px 20px;
}

.sb-socials {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.sb-socials p {
  margin-bottom: 10px;
}

.sb-explore-image {
  max-height: 32px;
  align-self: flex-start;
}

.sb-addon {
  width: 100%;
  display: flex;
  align-items: center;
  position: relative;
  background-color: #EEF3F8;
  border-radius: 5px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  background: #EEF3F8;
  height: 180px;
  margin-bottom: 48px;
  overflow: hidden;
}

.sb-addon-text {
  padding-left: 48px;
  max-width: 240px;
}

.sb-addon-text h4 {
  padding-top: 0px;
}

.sb-addon-img {
  position: absolute;
  left: 345px;
  top: 0;
  height: 100%;
  width: 200%;
  overflow: hidden;
}

.sb-addon-img img {
  width: 650px;
  transform: rotate(-15deg);
  margin-left: 40px;
  margin-top: -72px;
  box-shadow: 0 0 1px rgba(255, 255, 255, 0);
  backface-visibility: hidden;
}

@media screen and (max-width: 800px) {
  .sb-addon-img {
    left: 300px;
  }
}

@media screen and (max-width: 600px) {
  .sb-section {
    flex-direction: column;
  }

  .sb-features-grid {
    grid-template-columns: repeat(1, 1fr);
  }

  .sb-socials {
    grid-template-columns: repeat(2, 1fr);
  }

  .sb-addon {
    height: 280px;
    align-items: flex-start;
    padding-top: 32px;
    overflow: hidden;
  }

  .sb-addon-text {
    padding-left: 24px;
  }

  .sb-addon-img {
    right: 0;
    left: 0;
    top: 130px;
    bottom: 0;
    overflow: hidden;
    height: auto;
    width: 124%;
  }

  .sb-addon-img img {
    width: 1200px;
    transform: rotate(-12deg);
    margin-left: 0;
    margin-top: 48px;
    margin-bottom: -40px;
    margin-left: -24px;
  }
}
`})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),c()})))()}f();export{u as default};