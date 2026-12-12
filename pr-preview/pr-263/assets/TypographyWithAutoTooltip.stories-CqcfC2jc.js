import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{r as i,t as a}from"./Typography-oix3DOt8.js";var o=t({Default:()=>u,InteractiveDemo:()=>d,__namedExportsOrder:()=>f,default:()=>l}),s,c,l,u,d,f;function p(){return(p=e((()=>{i(),s=n(),c=r(),l={title:`Локальные компоненты/TypographyWithAutoTooltip`,component:a,tags:[`!autodocs`],argTypes:{variant:{control:`select`,options:[`DsplL`,`DsplM`,`DsplS`,`H1`,`H2`,`H3`,`H4`,`H5`,`BodyL`,`BodyM`,`BodyS`,`BodyXS`,`BodyXXS`,`TextL`,`TextM`,`TextS`,`TextXS`]},bold:{control:`boolean`},truncateByWords:{control:`boolean`},lines:{control:{type:`number`,min:1,max:5,step:1}}},args:{variant:`BodyM`,bold:!1,lines:1,tooltipText:`Это всплывающая подсказка для обрезанного текста`,children:`Очень длинный текст, который не помещается в отведённую ширину и будет обрезан с многоточием`}},u={render:e=>(0,c.jsx)(`div`,{style:{width:`200px`},children:(0,c.jsx)(a,{...e})})},d={render:e=>{let[t,n]=(0,s.useState)(200),[r,i]=(0,s.useState)(1);return(0,c.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:24},children:[(0,c.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:8,maxWidth:`400px`},children:[(0,c.jsxs)(`label`,{htmlFor:`widthRange`,children:[`Ширина контейнера: `,t,`px `]}),(0,c.jsx)(`input`,{id:`widthRange`,type:`range`,min:`100`,max:`500`,step:`10`,value:t,onChange:e=>n(Number(e.target.value)),style:{width:`100%`}}),(0,c.jsxs)(`label`,{htmlFor:`linesRange`,children:[`Макс. количество строк: `,r]}),(0,c.jsx)(`input`,{id:`linesRange`,type:`range`,min:`1`,max:`10`,step:`1`,value:r,onChange:e=>i(Number(e.target.value)),style:{width:`100%`}})]}),(0,c.jsx)(`div`,{style:{width:`${t}px`,border:`1px dashed #ccc`,padding:8},children:(0,c.jsx)(a,{...e,tooltipText:e.truncateByWords?void 0:e.tooltipText,lines:r,children:e.truncateByWords?`Подтверждённый эффект`:`Этот текст будет обрезаться в зависимости от выбранной ширины контейнера и количества строк. Наведите курсор на текст, чтобы увидеть подсказку, если текст обрезан`})})]})}},f=[`Default`,`InteractiveDemo`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    width: '200px'
  }}>
      <TypographyWithAutoTooltip {...args} />
    </div>
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}}})))()}export{p as n,o as t};