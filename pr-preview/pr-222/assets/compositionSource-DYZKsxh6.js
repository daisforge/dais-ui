import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{r as t,t as n}from"./showTemplateAction-DSrgQSLB.js";import{i as r,n as i}from"./compositionData-DP7HO_MJ.js";function a(e,t,n){let r=Object.fromEntries(Object.entries(t).map(([e,t])=>[e,JSON.stringify(t,null,2)])),i=Object.entries({...r,...n}).filter(([,e])=>e!==void 0).map(([e,t])=>`  ${e}={${t}}`);return[`<${e}`,...i,`/>`].join(`
`)}function o({items:e,...t},n=``){let r=Object.entries(t).map(([e,t])=>`  ${e}: ${JSON.stringify(t)},`),i=e.map(({id:e,name:t,value:n})=>`    { id: ${JSON.stringify(e)}, name: ${JSON.stringify(t)}, value: ${n} },`);return[`{`,...r,`  items: [`,...i,`  ],`,`}`].join(`\n${n}`)}function s({id:e,label:t,data:n}){return[`{`,`  id: ${JSON.stringify(e)},`,`  label: ${JSON.stringify(t)},`,`  data: ${o(n,`    `)},`,`}`].join(`
  `)}function c(e,n,r,c){let l=i[n],[u]=l,d=e===`ShareBarsCard`,f=`import { ${e}, type CompositionCardData } from '@daisforge/ui';`,p={data:r&&d?`{ ...data, period: periodLabel }`:`data`,periodLabel:r?`periodLabel`:JSON.stringify(u.label),...t};r&&(p.headerSelect=`{ label: "Период", value: report.id, options, onChange: setPeriodId }`);let m=a(e,c,p).replace(/^/gm,`    `);return r?`${f}
import { useState } from 'react';

const periods = [
  ${l.map(s).join(`,
  `)},
] as const satisfies readonly { id: string; label: string; data: CompositionCardData }[];

const options = periods.map(({ id, label }) => ({ label, value: id }));

export function Example() {
  const [periodId, setPeriodId] = useState<string>(periods[0].id);
  const report = periods.find(({ id }) => id === periodId) ?? periods[0];
  const { data, label: periodLabel } = report;
  return (
${m}
  );
}`:`${f}

const data: CompositionCardData = ${o(d?{...u.data,period:u.label}:u.data)};

export function Example() {
  return (
${m}
  );
}`}function l(e,n){let r=Array.from(new Set(n.map(({versions:e})=>e))),i=r.map((e,t)=>`const periods${t+1}: CompositionPeriods = [\n  ${e.map(s).join(`,
  `)},\n];`),o=n.map(({label:e,versions:t,props:n})=>{let i=a(`ExampleCard`,n,{versions:`periods${r.indexOf(t)+1}`}).replace(/^/gm,`        `);return`      <figure style={{ margin: 0 }}>
        <figcaption style={{ marginBottom: 8 }}>{${JSON.stringify(e)}}</figcaption>
${i}
      </figure>`});return`import { ${e}, type ${e}Props, type CompositionCardData } from '@daisforge/ui';
import { useState } from 'react';

type Report = { id: string; label: string; data: CompositionCardData };
type CompositionPeriods = readonly [Report, ...Report[]];

${i.join(`

`)}

function ExampleCard({
  versions,
  ...props
}: Omit<${e}Props, 'data' | 'periodLabel' | 'headerSelect' | 'action'> & {
  versions: CompositionPeriods;
}) {
  const [periodId, setPeriodId] = useState(versions[0].id);
  const report = versions.find(({ id }) => id === periodId) ?? versions[0];
  const { data, label: periodLabel } = report;
  const options = versions.map(({ id, label }) => ({ label, value: id }));
  return (
    <${e}
      {...props}
      data={${e===`ShareBarsCard`?`{ ...data, period: periodLabel }`:`data`}}
      periodLabel={periodLabel}
      headerSelect={versions.length > 1 ? { label: 'Период', value: report.id, options, onChange: setPeriodId } : undefined}
      action={${t.action}}
    />
  );
}

export function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
${o.join(`
`)}
    </div>
  );
}`}function u(){return(u=e((()=>{n(),r()})))()}export{l as n,u as r,c as t};