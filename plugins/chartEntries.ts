import { mkdir, writeFile } from 'node:fs/promises';
import { join, posix } from 'node:path';

const chartGroups = {
  BaseCharts: [
    'AreaChart',
    'BarChart',
    'ComposedChart',
    'LineChart',
    'PieChart',
    'ScatterChart',
  ],
  ChartCards: [
    'AreaPlanCard',
    'DonutCard',
    'KpiCard',
    'PeriodPlanCard',
    'ShareBarsCard',
    'TreemapCard',
    'TrendCard',
  ],
} as const;

export const chartComponents = Object.entries(chartGroups).flatMap(
  ([group, names]) =>
    names.map((name) => ({
      name,
      sourceDir: `components/Charts/${group}/${name}`,
      entryDir: `components/${name}`,
      hasManifest: group === 'BaseCharts',
    })),
);

export const chartEntryNames = new Map(
  chartComponents.map(({ sourceDir, entryDir }) => [
    `${sourceDir}/index`,
    `${entryDir}/index`,
  ]),
);

/** После записи деклараций сохраняет плоские подпути пакета для графиков. */
export async function writeChartPackageEntries(
  emittedFiles: Map<string, string>,
) {
  const declarations = [...emittedFiles.keys()];
  await Promise.all(
    chartComponents.map(async ({ sourceDir, entryDir, hasManifest }) => {
      const sourceFile = `/${sourceDir}/index.d.ts`;
      const declaration = declarations.find((file) =>
        file.endsWith(sourceFile),
      );
      if (!declaration) throw new Error(`Не собрана декларация ${sourceFile}`);

      const outDir = declaration.slice(0, -sourceFile.length);
      const entryPath = join(outDir, entryDir);
      await mkdir(entryPath, { recursive: true });

      const importPath = posix.relative(entryDir, `${sourceDir}/index.js`);
      await writeFile(
        join(entryPath, 'index.d.ts'),
        `export * from '${importPath}';\n`,
      );
      if (hasManifest) {
        await writeFile(
          join(entryPath, 'package.json'),
          JSON.stringify({
            type: 'module',
            main: './index.cjs',
            module: './index.mjs',
            types: './index.d.ts',
          }),
        );
      }
    }),
  );
}
