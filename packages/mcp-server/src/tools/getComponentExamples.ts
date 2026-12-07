import type { ExampleRecord, RuntimeIndex } from '../types.js';
import { isOkComponent, ToolError } from '../types.js';
import type { ChartGuideLink } from './getChartGuide.js';
import { cardChartGuide } from './getChartGuide.js';
import { findComponent } from './shared.js';

export interface GetComponentExamplesArgs {
  name?: string;
  title?: string;
}

interface ExamplesListPayload {
  name: string;
  titles: string[];
  example: ExampleRecord | undefined;
  chartGuide?: ChartGuideLink;
}

interface SingleExamplePayload {
  name: string;
  example: ExampleRecord;
  chartGuide?: ChartGuideLink;
}

export function getComponentExamples(
  index: RuntimeIndex,
  { name, title }: GetComponentExamplesArgs = {},
): ExamplesListPayload | SingleExamplePayload | ToolError {
  const record = findComponent(index, name);
  if (!record) {
    return new ToolError(`Компонент "${name}" не найден.`);
  }
  if (!isOkComponent(record)) {
    return new ToolError(record.error);
  }

  const examples = record.examples || [];
  const chartGuide = cardChartGuide(index, record);
  if (!title) {
    return {
      name: record.name,
      titles: examples.map((e) => e.displayName || e.exportName),
      example: examples[0],
      ...(chartGuide ? { chartGuide } : {}),
    };
  }

  const titleLower = title.toLowerCase();
  const matchesTitle = (example: ExampleRecord) =>
    example.displayName?.toLowerCase() === titleLower ||
    example.exportName?.toLowerCase() === titleLower;
  const found =
    examples.find(matchesTitle) || record.curatedStories?.find(matchesTitle);
  if (!found) {
    return new ToolError(
      `Пример "${title}" не найден у "${record.name}". Доступные: ${
        examples.map((e) => e.displayName || e.exportName).join(', ') || '(нет)'
      }`,
    );
  }
  return {
    name: record.name,
    example: found,
    ...(chartGuide ? { chartGuide } : {}),
  };
}
