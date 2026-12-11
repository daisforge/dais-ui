import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{n as i,t as a}from"./Combobox-C7a-Yvsq.js";import{i as o,r as s}from"./Typography-BoJ-J_Us.js";import{n as c,t as l}from"./Tooltip-oNZ5r0XI.js";var u=t({WithCombobox:()=>m,__namedExportsOrder:()=>h,default:()=>p}),d,f,p,m,h;function g(){return(g=e((()=>{i(),c(),o(),d=n(),f=r(),p={title:`Локальные компоненты/TooltipList`,tags:[`!autodocs`]},m={render:()=>{let e=[{label:`Блок 1`,value:`1`},{label:`Блок 2`,value:`2`},{label:`Блок 3`,value:`3`},{label:`Блок 4`,value:`4`},{label:`Блок 5`,value:`5`}],[t,n]=(0,d.useState)([]),r=t.map(t=>e.find(e=>e.value===t)?.label).filter(e=>!!e);return(0,f.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:24,maxWidth:300},children:[(0,f.jsx)(s,{variant:`BodyM`,bold:!0,children:`Пример с выпадающим списком`}),(0,f.jsx)(l,{groupLabel:`Выбранные блоки`,items:r,trigger:t.length>0?`hover`:`none`,children:(0,f.jsx)(a,{size:`s`,multiple:!0,value:t,onChange:n,items:e,placeholder:`Выберите блоки`,style:{width:`100%`}})}),(0,f.jsx)(s,{variant:`BodyM`,bold:!0,children:`Как это работает`}),(0,f.jsxs)(`ul`,{style:{marginTop:0},children:[(0,f.jsx)(`li`,{children:(0,f.jsx)(s,{variant:`BodyS`,children:`Выберите несколько элементов в Combobox`})}),(0,f.jsx)(`li`,{children:(0,f.jsx)(s,{variant:`BodyS`,children:`Наведите на поле ввода - увидите Tooltip с выбранными значениями`})}),(0,f.jsx)(`li`,{children:(0,f.jsx)(s,{variant:`BodyS`,children:`Если ничего не выбрано - Tooltip не показывается`})})]})]})}},h=[`WithCombobox`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => {
    const mockOptions = [{
      label: 'Блок 1',
      value: '1'
    }, {
      label: 'Блок 2',
      value: '2'
    }, {
      label: 'Блок 3',
      value: '3'
    }, {
      label: 'Блок 4',
      value: '4'
    }, {
      label: 'Блок 5',
      value: '5'
    }];
    const [selectedValues, setSelectedValues] = useState<string[]>([]);
    const selectedLabels = selectedValues.map(value => mockOptions.find(opt => opt.value === value)?.label).filter((label): label is string => Boolean(label));
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      maxWidth: 300
    }}>
        <Typography variant="BodyM" bold>
          Пример с выпадающим списком
        </Typography>

        <TooltipList groupLabel="Выбранные блоки" items={selectedLabels} trigger={selectedValues.length > 0 ? 'hover' : 'none'}>
          <Combobox size="s" multiple value={selectedValues} onChange={setSelectedValues} items={mockOptions} placeholder="Выберите блоки" style={{
          width: '100%'
        }} />
        </TooltipList>

        <Typography variant="BodyM" bold>
          Как это работает
        </Typography>
        <ul style={{
        marginTop: 0
      }}>
          <li>
            <Typography variant="BodyS">
              Выберите несколько элементов в Combobox
            </Typography>
          </li>
          <li>
            <Typography variant="BodyS">
              Наведите на поле ввода - увидите Tooltip с выбранными значениями
            </Typography>
          </li>
          <li>
            <Typography variant="BodyS">
              Если ничего не выбрано - Tooltip не показывается
            </Typography>
          </li>
        </ul>
      </div>;
  }
}`,...m.parameters?.docs?.source}}}})))()}export{m as n,g as r,u as t};