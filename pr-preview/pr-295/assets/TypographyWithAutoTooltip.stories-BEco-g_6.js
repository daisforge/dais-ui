import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{r as i,t as a}from"./Typography-C0aJXUe1.js";import{i as o,r as s}from"./Tooltip-5WVuFt4k.js";import{n as c,t as l}from"./TooltipBeta-BpK-BZjv.js";var u=t({Default:()=>v,InteractiveDemo:()=>b,Scroll:()=>x,WordEllipsis:()=>y,__namedExportsOrder:()=>S,default:()=>_}),d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{o(),c(),i(),d=n(),f=r(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Organisms/TypographyWithAutoTooltip`,component:a,tags:[`!autodocs`],argTypes:{variant:{control:`select`,options:[`DsplL`,`DsplM`,`DsplS`,`H1`,`H2`,`H3`,`H4`,`H5`,`BodyL`,`BodyM`,`BodyS`,`BodyXS`,`BodyXXS`,`TextL`,`TextM`,`TextS`,`TextXS`]},bold:{control:`boolean`},truncateByWords:{control:`boolean`},lines:{control:{type:`number`,min:1,max:5,step:1}}},args:{variant:`BodyM`,bold:!1,lines:1,tooltipText:`Это всплывающая подсказка для обрезанного текста`,children:`Очень длинный текст, который не помещается в отведённую ширину и будет обрезан с многоточием`}},v={render:e=>(0,f.jsx)(`div`,{style:{width:`200px`},children:(0,f.jsx)(a,{...e})})},y={render:()=>(0,f.jsx)(`div`,{style:{display:`grid`,gap:24},children:[1,2].map(e=>(0,f.jsx)(`div`,{style:{display:`flex`,gap:24},children:[110,160,320].map(t=>(0,f.jsx)(`div`,{style:{width:t},children:(0,f.jsx)(a,{variant:`BodyM`,truncateByWords:!0,lines:e,children:`Подтверждённый эффект`})},t))},e))})},b={render:e=>{let[t,n]=(0,d.useState)(200),[r,i]=(0,d.useState)(1);return(0,f.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:24},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:8,maxWidth:`400px`},children:[(0,f.jsxs)(`label`,{htmlFor:`widthRange`,children:[`Ширина контейнера: `,t,`px `]}),(0,f.jsx)(`input`,{id:`widthRange`,type:`range`,min:`100`,max:`500`,step:`10`,value:t,onChange:e=>n(Number(e.target.value)),style:{width:`100%`}}),(0,f.jsxs)(`label`,{htmlFor:`linesRange`,children:[`Макс. количество строк: `,r]}),(0,f.jsx)(`input`,{id:`linesRange`,type:`range`,min:`1`,max:`10`,step:`1`,value:r,onChange:e=>i(Number(e.target.value)),style:{width:`100%`}})]}),(0,f.jsx)(`div`,{style:{width:`${t}px`,border:`1px dashed #ccc`,padding:8},children:(0,f.jsx)(a,{...e,tooltipText:e.truncateByWords?void 0:e.tooltipText,lines:r,children:e.truncateByWords?`Подтверждённый эффект`:`Этот текст будет обрезаться в зависимости от выбранной ширины контейнера и количества строк. Наведите курсор на текст, чтобы увидеть подсказку, если текст обрезан`})})]})}},x={name:`Закрытие при прокрутке`,render:()=>{let[e,t]=(0,d.useState)(!0),n=e?{}:{closeOnScroll:!1};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(`label`,{children:[(0,f.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),`Закрывать при прокрутке`]}),(0,f.jsx)(`p`,{children:`Наведите на кнопку или текст. Когда появится подсказка, прокрутите список.`}),(0,f.jsx)(`div`,{"data-testid":`scroll-list`,style:{maxHeight:240,overflow:`auto`,maxWidth:480},children:Array.from({length:20},(e,t)=>{let r=`Отчёт за период №${t+1} с подробной разбивкой по подразделениям`;return(0,f.jsxs)(`div`,{"data-testid":t===0?`first-row`:void 0,style:{display:`grid`,gridTemplateColumns:`auto minmax(0, 1fr) auto`,alignItems:`center`,gap:12,padding:12},children:[(0,f.jsx)(s,{...n,trigger:`hover`,text:`Tooltip: ${r}`,target:(0,f.jsx)(`button`,{type:`button`,children:`Tooltip`})}),(0,f.jsx)(a,{variant:`BodyM`,tooltipText:r,tooltipProps:{...n,mouseLeaveDelay:1e3},children:r}),(0,f.jsx)(l,{...n,trigger:`hover`,target:(0,f.jsx)(`button`,{type:`button`,children:`Beta`}),children:`Beta: ${r}`})]},r)})})]})},play:async({canvasElement:e})=>{let t=g(e),n=g(e.ownerDocument.body),r=t.getByTestId(`scroll-list`),i=t.getByRole(`checkbox`);for(let e of[!0,!1]){for(let i of[`Tooltip`,`Beta`]){let a=g(t.getByTestId(`first-row`)),o=a.getByRole(`button`,{name:i});await m.hover(o);let s=`${i}: ${a.getByText(/^Отчёт за период/).textContent}`,c=()=>h(async()=>{let e=n.queryByText(s);e&&await p(e).not.toBeVisible()}),l=await n.findByText(s);await h(()=>p(l).toBeVisible());let u=new Promise(e=>{r.addEventListener(`scroll`,()=>e(),{once:!0})});r.scrollTop=7,await u,e?await c():(await new Promise(e=>{setTimeout(e,300)}),await p(l).toBeVisible()),await m.unhover(o),await c(),r.scrollTop=0}await m.click(i)}i.blur()}},S=[`Default`,`WordEllipsis`,`InteractiveDemo`,`Scroll`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    width: '200px'
  }}>
      <TypographyWithAutoTooltip {...args} />
    </div>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: 24
  }}>
      {[1, 2].map(lines => <div key={lines} style={{
      display: 'flex',
      gap: 24
    }}>
          {[110, 160, 320].map(width => <div key={width} style={{
        width
      }}>
              <TypographyWithAutoTooltip variant="BodyM" truncateByWords lines={lines}>
                Подтверждённый эффект
              </TypographyWithAutoTooltip>
            </div>)}
        </div>)}
    </div>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [width, setWidth] = useState(200);
    const [lines, setLines] = useState(1);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }}>
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        maxWidth: '400px'
      }}>
          <label htmlFor="widthRange">Ширина контейнера: {width}px </label>
          <input id="widthRange" type="range" min="100" max="500" step="10" value={width} onChange={e => setWidth(Number(e.target.value))} style={{
          width: '100%'
        }} />

          <label htmlFor="linesRange">Макс. количество строк: {lines}</label>
          <input id="linesRange" type="range" min="1" max="10" step="1" value={lines} onChange={e => setLines(Number(e.target.value))} style={{
          width: '100%'
        }} />
        </div>
        <div style={{
        width: \`\${width}px\`,
        border: '1px dashed #ccc',
        padding: 8
      }}>
          <TypographyWithAutoTooltip {...args} tooltipText={args.truncateByWords ? undefined : args.tooltipText} lines={lines}>
            {args.truncateByWords ? 'Подтверждённый эффект' : 'Этот текст будет обрезаться в зависимости от выбранной ширины контейнера и количества строк. Наведите курсор на текст, чтобы увидеть подсказку, если текст обрезан'}
          </TypographyWithAutoTooltip>
        </div>
      </div>;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Закрытие при прокрутке',
  render: () => {
    const [close, setClose] = useState(true);
    const props = close ? {} : {
      closeOnScroll: false
    };
    return <>
        <label>
          <input type="checkbox" checked={close} onChange={event => setClose(event.target.checked)} />
          Закрывать при прокрутке
        </label>
        <p>
          Наведите на кнопку или текст. Когда появится подсказка, прокрутите
          список.
        </p>
        <div data-testid="scroll-list" style={{
        maxHeight: 240,
        overflow: 'auto',
        maxWidth: 480
      }}>
          {Array.from({
          length: 20
        }, (_, i) => {
          const title = \`Отчёт за период №\${i + 1} с подробной разбивкой по подразделениям\`;
          return <div key={title} data-testid={i === 0 ? 'first-row' : undefined} style={{
            display: 'grid',
            gridTemplateColumns: 'auto minmax(0, 1fr) auto',
            alignItems: 'center',
            gap: 12,
            padding: 12
          }}>
                <Tooltip {...props} trigger="hover" text={\`Tooltip: \${title}\`} target={<button type="button">Tooltip</button>} />
                <TypographyWithAutoTooltip variant="BodyM" tooltipText={title} tooltipProps={{
              ...props,
              mouseLeaveDelay: 1000
            }}>
                  {title}
                </TypographyWithAutoTooltip>
                <TooltipBeta {...props} trigger="hover" target={<button type="button">Beta</button>}>
                  {\`Beta: \${title}\`}
                </TooltipBeta>
              </div>;
        })}
        </div>
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const list = canvas.getByTestId('scroll-list');
    const toggle = canvas.getByRole('checkbox');
    for (const close of [true, false]) {
      for (const name of ['Tooltip', 'Beta']) {
        const row = within(canvas.getByTestId('first-row'));
        const button = row.getByRole('button', {
          name
        });
        await userEvent.hover(button);
        const text = \`\${name}: \${row.getByText(/^Отчёт за период/).textContent}\`;
        const waitForClose = () => waitFor(async () => {
          const tooltip = page.queryByText(text);
          if (tooltip) await expect(tooltip).not.toBeVisible();
        });
        const tip = await page.findByText(text);
        await waitFor(() => expect(tip).toBeVisible());
        const scrolled = new Promise<void>(resolve => {
          list.addEventListener('scroll', () => resolve(), {
            once: true
          });
        });
        list.scrollTop = 7;
        await scrolled;
        if (close) {
          await waitForClose();
        } else {
          await new Promise<void>(resolve => {
            setTimeout(resolve, 300);
          });
          await expect(tip).toBeVisible();
        }
        await userEvent.unhover(button);
        await waitForClose();
        list.scrollTop = 0;
      }
      await userEvent.click(toggle);
    }
    toggle.blur();
  }
}`,...x.parameters?.docs?.source}}}})))()}export{C as n,u as t};