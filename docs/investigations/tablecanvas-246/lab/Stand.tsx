import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, TableCanvas } from '@ui-kit/components/TableCanvas';
import { GlobalStyle } from '@ui-kit/styles';
import { IconAttentionTriangleFill } from '@ui-kit/icons';
import { textWarning } from '@ui-kit/tokens/color';

function branch(depth, prefix) {
  const id = prefix + depth;
  return { id, name: 'Уровень ' + (depth + 1) + ' · ' + id,
    subRows: depth < 3 ? [branch(depth + 1, prefix)] : undefined };
}
const rows = Array.from({ length: 28 }, (_, i) => branch(0, i === 0 ? 'a' : 'b' + i + '-'));
const badge = () => <Canvas.Container direction="row" gap={4} alignItems="center">
  <Canvas.Badge size="m" transparent view="warning" text="Ожидает решения"
    leftIcon={<IconAttentionTriangleFill size="xs" color={textWarning} />} />
  <Canvas.Badge size="m" transparent view="default" text="+2" />
</Canvas.Container>;
const columns = [
  { key: 'name', name: 'Иерархия', width: 440, subRow: { isColumnWithArrow: true, parentKeyAsDefault: true } },
  { key: 'status', name: 'Статус', width: 300, renderCell: badge, renderSubRowCell: badge,
    subRow: { renderSubRowCell: badge } },
];
const getSubRows = row => row.subRows;
const rowKeyGetter = row => row.id;
function TableExample({ index, data = rows, loading = false, captureLayout = false }) {
  const hairline = new URLSearchParams(location.search).get('hairline');
  const [ids, setIds] = useState(new Set(['a0','a1','a2']));
  if (index === 0) {
    window.probeIds = [...ids];
    window.probeReset = () => setIds(new Set(['a0','a1','a2']));
  }
  return <section data-probe-table={index} data-loading={loading}><TableCanvas rows={data} columnConfig={columns}
    tableConfig={{ isLoading: loading, enableLowDprHairline: hairline === null ? undefined : hairline === '1', subRows: { getSubRows, rowKeyGetter, expandedIdsState: [ids,setIds] },
      rowSize: { default: 'medium' }, containerStyle: { height: captureLayout ? '533px' : '500px' } }} /></section>;
}
const placeholderRows = [];
function SkeletonStand() {
  const [data, setData] = useState(null);
  React.useEffect(() => {
    const controller = new AbortController();
    async function load() {
      // Give the mounted grid a paint opportunity before the request.
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const response = await fetch('/rows' + location.search, { signal: controller.signal });
      if (!response.ok) throw Error('HTTP ' + response.status);
      const payload = await response.json();
      await document.fonts.ready;
      performance.mark('rows-ready');
      setData(payload);
    }
    load().catch(error => { if (!controller.signal.aborted) console.error(error); });
    return () => controller.abort();
  }, []);
  return <><GlobalStyle theme="light" /><main style={{marginLeft:40, paddingTop:303, width:'calc(100vw - 126px)'}}>
    <TableExample index={0} data={data ?? placeholderRows} loading={data === null} captureLayout />
  </main></>;
}
function Stand() {
  const count = Number(new URL(location.href).searchParams.get('tables'));
  const [length,setLength] = useState(Number.isInteger(count) ? Math.min(12, Math.max(1,count)) : 1);
  React.useEffect(() => {
    window.probeTableCount = n => { if(Number.isInteger(n) && n>=1 && n<=12) setLength(n); };
    return () => { delete window.probeTableCount; };
  }, []);
  return <><GlobalStyle theme="light" />{Array.from({ length }, (_,index) =>
    <TableExample key={index} index={index} />)}</>;
}
const peerScript = document.currentScript?.hasAttribute('data-peer');
const skeletonPage = location.pathname === '/skeleton/';
const experimentOptions = new URLSearchParams(location.search);
const simulateLoss = experimentOptions.has('simulateBadgeLoss');
const drawDecoded = experimentOptions.get('iconSource') === 'decoded';
if (skeletonPage && !peerScript && (simulateLoss || drawDecoded)) {
  const label = document.createElement('p');
  label.textContent = [
    simulateLoss && 'В спрайте треугольника программно очищается область 7 × 11 из 14 × 14.',
    drawDecoded && 'Треугольник и стрелки рисуются в ячейках из декодированного SVG.'
  ].filter(Boolean).join(' ');
  label.style.cssText = 'position:fixed;top:8px;left:40px';
  document.body.append(label);
  const proto = CanvasRenderingContext2D.prototype;
  const original = proto.drawImage;
  const sources = new WeakMap();
  proto.drawImage = function(source, ...args) {
    if (drawDecoded && args.length === 4 && sources.has(source) && this.canvas.matches?.('canvas[data-testid="data-grid-canvas"]')) {
      return original.call(this, sources.get(source), ...args);
    }
    const result = original.call(this, source, ...args);
    if (source instanceof HTMLImageElement && source.src.startsWith('data:image/svg+xml') &&
        this.canvas.width === this.canvas.height && !this.canvas.isConnected) {
      const triangle = source.src.includes('M9.36813');
      if (drawDecoded && (triangle || source.src.includes('M7.96967') || source.src.includes('M4.46967'))) sources.set(this.canvas, source);
      if (simulateLoss && triangle) {
        const ratio = this.canvas.width / 14;
        this.clearRect(0, 0, 7 * ratio, 11 * ratio);
      }
    }
    return result;
  };
}
const mount = document.getElementById(peerScript ? 'peer-root' : 'root');
createRoot(mount).render(peerScript ? <TableExample index={1} /> : skeletonPage ? <SkeletonStand /> : <Stand />);
if (skeletonPage && !peerScript) {
  const peer = new URLSearchParams(location.search).get('peer');
  if (peer === 'shared' || peer === 'separate') {
    const host = document.createElement('div');
    host.id = 'peer-root';
    document.body.append(host);
    if (peer === 'shared') createRoot(host).render(<TableExample index={1} />);
    else {
      const script = document.createElement('script');
      script.src = 'app.js';
      script.setAttribute('data-peer','');
      document.body.append(script);
    }
  }
}
