import{t as l}from"./showTemplateAction-DQDwb7IG.js";import{c as f}from"./compositionData-DKwvC6-g.js";function c(e,i,r={}){const n=Object.fromEntries(Object.entries(i).map(([t,o])=>[t,JSON.stringify(o,null,2)])),a=Object.entries({...n,...r}).filter(([,t])=>t!==void 0).map(([t,o])=>`  ${t}={${o}}`);return[`<${e}`,...a,"/>"].join(`
`)}function m({items:e,...i},r=""){const n=Object.entries(i).map(([t,o])=>`  ${t}: ${JSON.stringify(o)},`),a=e.map(({id:t,name:o,value:d,color:s})=>{const p=s===void 0?"":`, color: ${JSON.stringify(s)}`;return`    { id: ${JSON.stringify(t)}, name: ${JSON.stringify(o)}, value: ${d}${p} },`});return["{",...n,"  items: [",...a,"  ],","}"].join(`
${r}`)}function u({id:e,label:i,data:r}){return["{",`  id: ${JSON.stringify(e)},`,`  label: ${JSON.stringify(i)},`,`  data: ${m(r,"    ")},`,"}"].join(`
  `)}function b(e,i,r,n){const a=f[i],[t]=a,o=e==="ShareBarsCard",d=`import { ${e}, type CompositionCardData } from '@daisforge/ui';`,s={data:r&&o?"{ ...data, period: periodLabel }":"data",periodLabel:r?"periodLabel":JSON.stringify(t.label),...l};r&&(s.headerSelect='{ label: "Период", value: report.id, options, onChange: setPeriodId }');const p=c(e,n,s).replace(/^/gm,"    ");return r?`${d}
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
}`:`${d}

const data: CompositionCardData = ${m(o?{...t.data,period:t.label}:t.data)};

export function Example() {
  return (
${p}
  );
}`}function S(e,i){const r=Array.from(new Set(i.map(({versions:t})=>t))),n=r.map((t,o)=>`const periods${o+1}: CompositionPeriods = [
  ${t.map(u).join(`,
  `)},
];`),a=i.map(({label:t,versions:o,props:d})=>{const s=c("ExampleCard",d,{versions:`periods${r.indexOf(o)+1}`}).replace(/^/gm,"        ");return`      <figure style={{ margin: 0 }}>
        <figcaption style={{ marginBottom: 8 }}>{${JSON.stringify(t)}}</figcaption>
${s}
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
}`}export{S as a,b as c};
