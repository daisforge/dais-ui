import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Ur as r,gn as i,tn as a}from"./vendor-BkL9tTI9.js";import{Ba as o,F as s,I as c,Va as l,ii as u,ri as d}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{i as f,n as p,r as m}from"./sddsFinaiStories-BNeEUbGx.js";var h,g,_,v,y,b;function x(){return(x=e((()=>{p(),t(),a(),u(),l(),c(),h=n(),{meta:g,Default:_}=i({component:o,componentConfig:s,disablePropsList:[`size`],defaultArgs:{size:`s`}}),v={...g,title:`Data Entry/Attach`,tags:[`!autodocs`,`!test`],parameters:f(g.parameters),decorators:m(g.decorators)},y={render:e=>{let{label:t,titleCaption:n,hintText:r,buttonType:i,buttonText:a,buttonValue:s,width:c,size:l,fileFormat:u,enableContentLeft:f,enableContentRight:p,placement:m,trigger:g,listWidth:_,closeOnOverlayClick:v,...y}=e,b=`example-id-attach`,x=u&&u!==`all`?[u]:void 0,S={placement:m,trigger:g,listWidth:_,closeOnOverlayClick:v};return(0,h.jsx)(d,{labelHtmlFor:b,label:t,titleCaption:n,hintText:r,children:(0,h.jsx)(o,{id:b,style:{width:c},size:l,buttonType:i,acceptedFileFormats:x,text:a,value:s,...y,dropdownOptions:S})})},args:{label:`Label`,titleCaption:`Title`,hintText:`Hint text`},argTypes:{...r({label:{control:`text`},titleCaption:{control:`text`},hintText:{control:`text`}})}},b=[`Default`,`WithInformationWrapper`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => {
    const {
      label,
      titleCaption,
      hintText,
      buttonType,
      buttonText,
      buttonValue,
      width,
      size,
      fileFormat,
      enableContentLeft,
      enableContentRight,
      placement,
      trigger,
      listWidth,
      closeOnOverlayClick,
      ...rest
    } = args;
    const wrapperId = 'example-id-attach';
    const accepted = fileFormat && fileFormat !== 'all' ? [fileFormat] : undefined;
    const dropdownOptions = {
      placement,
      trigger,
      listWidth,
      closeOnOverlayClick
    };
    return <InformationWrapper labelHtmlFor={wrapperId} label={label} titleCaption={titleCaption} hintText={hintText}>
                <Attach id={wrapperId} style={{
        width
      }} size={size} buttonType={buttonType} acceptedFileFormats={accepted} text={buttonText} value={buttonValue} {...rest} dropdownOptions={dropdownOptions} />
            </InformationWrapper>;
  },
  args: {
    label: 'Label',
    titleCaption: 'Title',
    hintText: 'Hint text'
  },
  argTypes: {
    ...exampleOnly({
      label: {
        control: 'text'
      },
      titleCaption: {
        control: 'text'
      },
      hintText: {
        control: 'text'
      }
    })
  }
}`,...y.parameters?.docs?.source}}}})))()}x();export{_ as Default,y as WithInformationWrapper,b as __namedExportsOrder,v as default};