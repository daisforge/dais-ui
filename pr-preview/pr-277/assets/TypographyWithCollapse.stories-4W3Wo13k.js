import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{t as n}from"./react-Gwvb4P4p.js";import{di as r,ui as i}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as a,t as o}from"./storySourceDoc-CZAtbknf.js";import{i as s,n as c,t as l}from"./TypographyWithCollapse-CvlPXIJX.js";var u=t({Default:()=>v,Expanded:()=>b,HiddenLink:()=>S,Playground:()=>y,ShortText:()=>x,__namedExportsOrder:()=>C,default:()=>g}),d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{o(),c(),r(),d=n(),{expect:f,userEvent:p,waitFor:m,within:h}=__STORYBOOK_MODULE_TEST__,g={title:`Локальные компоненты/TypographyWithCollapse`,component:l,parameters:{layout:`fullscreen`},tags:[`!autodocs`],args:{lines:4},argTypes:{children:{control:!1},lines:{control:{type:`number`,min:1,step:1}}}},_=`import { TypographyWithCollapse } from '@daisforge/ui';

`,v={name:`Сворачиваемый текст`,...a({preCode:`import type { CSSProperties } from 'react';
import { backgroundPrimary, surfaceSolidCard, TypographyWithCollapse } from '@daisforge/ui';

`,previewSource:`shown`,type:`code`}),render:({lines:e=4})=>{let t={width:640,maxWidth:`100%`,boxSizing:`border-box`,padding:`32px 40px`,borderRadius:24,background:i.surfaceSolidCard};return(0,d.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:24,padding:24,background:i.backgroundPrimary},children:[(0,d.jsx)(`div`,{style:t,children:(0,d.jsx)(l,{lines:e,children:`Длинный текст, который можно свернуть и развернуть. `.repeat(14)})}),(0,d.jsx)(`div`,{style:t,children:(0,d.jsx)(l,{lines:e,children:`Короткий текст помещается целиком, кнопка не нужна.`})})]})}},y={name:`Настройка числа строк`,argTypes:{children:{control:`text`}},args:{children:`Длинный текст, который можно свернуть и развернуть. `.repeat(14)},...a({preCode:_,previewSource:`shown`,type:`code`}),render:({lines:e=4,children:t})=>(0,d.jsx)(`div`,{style:{maxWidth:480},children:(0,d.jsx)(l,{lines:e,children:t})})},b={name:`Раскрытый текст и переключение с клавиатуры`,...a({preCode:_,previewSource:`shown`,type:`code`}),play:async({canvasElement:e,args:{lines:t=4}})=>{let n=h(e),r=n.getByText(/^Длинный текст/),i=parseFloat(getComputedStyle(r).lineHeight),a=r.getBoundingClientRect().height;if(await f(Math.abs(a-Math.min(s(t)*i,r.scrollHeight))).toBeLessThan(1),r.scrollHeight<=a+1){await f(n.queryByRole(`button`)).toBeNull();return}let o=await n.findByRole(`button`,{name:`Показать полностью`});await p.click(o),await f(o).toHaveAttribute(`aria-expanded`,`true`);let c=r.parentElement;if(!c)throw Error(`Не найдена область сворачиваемого текста`);await m(()=>f(Math.abs(c.getBoundingClientRect().height-r.scrollHeight)).toBeLessThan(1)),o.focus(),await p.keyboard(`{Enter}`),await f(o).toHaveAccessibleName(`Показать полностью`),await m(()=>f(Math.abs(r.getBoundingClientRect().height-a)).toBeLessThan(1)),await p.keyboard(` `),await f(o).toHaveAttribute(`aria-expanded`,`true`),await m(()=>f(Math.abs(c.getBoundingClientRect().height-r.scrollHeight)).toBeLessThan(1))},render:({lines:e=4})=>(0,d.jsx)(`div`,{style:{maxWidth:480},children:(0,d.jsx)(l,{lines:e,children:`Длинный текст, который можно свернуть и развернуть. `.repeat(14)})})},x={name:`Текст помещается целиком`,...a({preCode:_,previewSource:`shown`,type:`code`}),play:async({canvasElement:e})=>{await f(h(e).queryByRole(`button`)).toBeNull()},render:({lines:e=4})=>(0,d.jsx)(l,{lines:e,children:`Короткая подпись.`})},S={name:`Фокус на ссылках и обычная высота строки`,render:()=>(0,d.jsx)(`div`,{style:{width:320},children:(0,d.jsxs)(l,{as:`div`,lines:2,style:{lineHeight:`normal`},children:[`Длинный текст, который можно свернуть и развернуть. `.repeat(12),(0,d.jsx)(`a`,{href:`#hidden-link`,children:`Ссылка в конце текста`})]})}),play:async({canvasElement:e})=>{let t=h(e),n=await t.findByRole(`button`,{name:`Показать полностью`}),r=t.getByText(`Ссылка в конце текста`);if(!r.parentElement)throw Error(`Не найден элемент типографики`);await f(getComputedStyle(r.parentElement).lineHeight).toBe(`normal`),await f(r).toHaveAttribute(`tabindex`,`-1`),await p.tab(),await f(n).toHaveFocus(),await p.keyboard(`{Enter}`),await f(n).toHaveAttribute(`aria-expanded`,`true`),await f(r).not.toHaveAttribute(`tabindex`,`-1`),await p.tab({shift:!0}),await f(r).toHaveFocus(),n.focus(),await p.keyboard(`{Enter}`),await f(r).toHaveAttribute(`tabindex`,`-1`),n.blur()}},C=[`Default`,`Playground`,`Expanded`,`ShortText`,`HiddenLink`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Сворачиваемый текст',
  ...storySourceDoc({
    preCode: "import type { CSSProperties } from 'react';\\nimport { backgroundPrimary, surfaceSolidCard, TypographyWithCollapse } from '@daisforge/ui';\\n\\n",
    previewSource: 'shown',
    type: 'code'
  }),
  render: ({
    lines = 4
  }) => {
    const cardStyle: CSSProperties = {
      width: 640,
      maxWidth: '100%',
      boxSizing: 'border-box',
      padding: '32px 40px',
      borderRadius: 24,
      background: surfaceSolidCard
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      padding: 24,
      background: backgroundPrimary
    }}>
        <div style={cardStyle}>
          <TypographyWithCollapse lines={lines}>
            {'Длинный текст, который можно свернуть и развернуть. '.repeat(14)}
          </TypographyWithCollapse>
        </div>
        <div style={cardStyle}>
          <TypographyWithCollapse lines={lines}>
            Короткий текст помещается целиком, кнопка не нужна.
          </TypographyWithCollapse>
        </div>
      </div>;
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Настройка числа строк',
  argTypes: {
    children: {
      control: 'text'
    }
  },
  args: {
    children: 'Длинный текст, который можно свернуть и развернуть. '.repeat(14)
  },
  ...storySourceDoc({
    preCode,
    previewSource: 'shown',
    type: 'code'
  }),
  render: ({
    lines = 4,
    children
  }) => <div style={{
    maxWidth: 480
  }}>
      <TypographyWithCollapse lines={lines}>{children}</TypographyWithCollapse>
    </div>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Раскрытый текст и переключение с клавиатуры',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown',
    type: 'code'
  }),
  play: async ({
    canvasElement,
    args: {
      lines = 4
    }
  }) => {
    const canvas = within(canvasElement);
    const text = canvas.getByText(/^Длинный текст/);
    const lineHeight = parseFloat(getComputedStyle(text).lineHeight);
    const collapsedHeight = text.getBoundingClientRect().height;
    await expect(Math.abs(collapsedHeight - Math.min(normalizeLines(lines) * lineHeight, text.scrollHeight))).toBeLessThan(1);
    if (text.scrollHeight <= collapsedHeight + 1) {
      await expect(canvas.queryByRole('button')).toBeNull();
      return;
    }
    const button = await canvas.findByRole('button', {
      name: 'Показать полностью'
    });
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    const viewport = text.parentElement;
    if (!viewport) throw new Error('Не найдена область сворачиваемого текста');
    await waitFor(() => expect(Math.abs(viewport.getBoundingClientRect().height - text.scrollHeight)).toBeLessThan(1));
    button.focus();
    await userEvent.keyboard('{Enter}');
    await expect(button).toHaveAccessibleName('Показать полностью');
    await waitFor(() => expect(Math.abs(text.getBoundingClientRect().height - collapsedHeight)).toBeLessThan(1));
    await userEvent.keyboard(' ');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(Math.abs(viewport.getBoundingClientRect().height - text.scrollHeight)).toBeLessThan(1));
  },
  render: ({
    lines = 4
  }) => <div style={{
    maxWidth: 480
  }}>
      <TypographyWithCollapse lines={lines}>
        {'Длинный текст, который можно свернуть и развернуть. '.repeat(14)}
      </TypographyWithCollapse>
    </div>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Текст помещается целиком',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown',
    type: 'code'
  }),
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole('button')).toBeNull();
  },
  render: ({
    lines = 4
  }) => <TypographyWithCollapse lines={lines}>
      Короткая подпись.
    </TypographyWithCollapse>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Фокус на ссылках и обычная высота строки',
  render: () => <div style={{
    width: 320
  }}>
      <TypographyWithCollapse as="div" lines={2} style={{
      lineHeight: 'normal'
    }}>
        {'Длинный текст, который можно свернуть и развернуть. '.repeat(12)}
        <a href="#hidden-link">Ссылка в конце текста</a>
      </TypographyWithCollapse>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const button = await canvas.findByRole('button', {
      name: 'Показать полностью'
    });
    const link = canvas.getByText('Ссылка в конце текста');
    if (!link.parentElement) throw new Error('Не найден элемент типографики');
    await expect(getComputedStyle(link.parentElement).lineHeight).toBe('normal');
    await expect(link).toHaveAttribute('tabindex', '-1');
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(link).not.toHaveAttribute('tabindex', '-1');
    await userEvent.tab({
      shift: true
    });
    await expect(link).toHaveFocus();
    button.focus();
    await userEvent.keyboard('{Enter}');
    await expect(link).toHaveAttribute('tabindex', '-1');
    // Кадр показывает исходное свёрнутое состояние.
    button.blur();
  }
}`,...S.parameters?.docs?.source}}}})))()}export{w as n,u as t};