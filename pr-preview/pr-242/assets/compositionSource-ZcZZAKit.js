import{t as l}from"./showTemplateAction-DzVDTr8x.js";import{c as f}from"./compositionData-SBMXATOl.js";function c(e,r,o){const n=Object.fromEntries(Object.entries(r).map(([t,i])=>[t,JSON.stringify(i,null,2)])),a=Object.entries({...n,...o}).filter(([,t])=>t!==void 0).map(([t,i])=>`  ${t}={${i}}`);return[`<${e}`,...a,"/>"].join(`
`)}function m({items:e,...r},o=""){const n=Object.entries(r).map(([t,i])=>`  ${t}: ${JSON.stringify(i)},`),a=e.map(({id:t,name:i,value:s})=>`    { id: ${JSON.stringify(t)}, name: ${JSON.stringify(i)}, value: ${s} },`);return["{",...n,"  items: [",...a,"  ],","}"].join(`
${o}`)}function u({id:e,label:r,data:o}){return["{",`  id: ${JSON.stringify(e)},`,`  label: ${JSON.stringify(r)},`,`  data: ${m(o,"    ")},`,"}"].join(`
  `)}function g(e,r,o,n){const a=f[r],[t]=a,i=e==="ShareBarsCard",s=`import { ${e}, type CompositionCardData } from '@daisforge/ui';`,d={data:o&&i?"{ ...data, period: periodLabel }":"data",periodLabel:o?"periodLabel":JSON.stringify(t.label),...l};o&&(d.headerSelect='{ label: "Период", value: report.id, options, onChange: setPeriodId }');const p=c(e,n,d).replace(/^/gm,"    ");return o?`${s}
import { useState } from 'react';

const periods = [
  ${a.map(u).join(`,
  `)},
] as const satisfies readonly { id: string; label: string; data: CompositionCardData }[];

const options = periods.map(({ id, label }) => ({ label, value: id }));

export function Example() {
  const [periodId, setPeriodId] = useState<string>(periods[0].id);
  const report = periods.find(({ id }) => id === periodId) ?? periods[0];
  const { data, label: periodLabel } = report;
  return (
${p}
  );
}`:`${s}

const data: CompositionCardData = ${m(i?{...t.data,period:t.label}:t.data)};

export function Example() {
  return (
${p}
  );
}`}function S(e,r){const o=Array.from(new Set(r.map(({versions:t})=>t))),n=o.map((t,i)=>`const periods${i+1}: CompositionPeriods = [
  ${t.map(u).join(`,
  `)},
];`),a=r.map(({label:t,versions:i,props:s})=>{const d=c("ExampleCard",s,{versions:`periods${o.indexOf(i)+1}`}).replace(/^/gm,"        ");return`      <figure style={{ margin: 0 }}>
        <figcaption style={{ marginBottom: 8 }}>{${JSON.stringify(t)}}</figcaption>
${d}
      </figure>`});return`import { ${e}, type ${e}Props, type CompositionCardData } from '@daisforge/ui';
import { useState } from 'react';

type Report = { id: string; label: string; data: CompositionCardData };
type CompositionPeriods = readonly [Report, ...Report[]];

${n.join(`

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
      data={${e==="ShareBarsCard"?"{ ...data, period: periodLabel }":"data"}}
      periodLabel={periodLabel}
      headerSelect={versions.length > 1 ? { label: 'Период', value: report.id, options, onChange: setPeriodId } : undefined}
      action={${l.action}}
    />
  );
}

export function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
${a.join(`
`)}
    </div>
  );
}`}export{S as a,g as c};
