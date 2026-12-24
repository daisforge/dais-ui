/* eslint-disable import/extensions */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { getStrWithReplacedNewLineSymbols } from '../../helpers.js';
import { findMarkdownHeadings } from './parseMdx.js';

function stripMdx(content) {
  const lines = getStrWithReplacedNewLineSymbols(content).split('\n');
  const frontmatterEnd =
    lines[0].trim() === '---'
      ? lines.findIndex((line, index) => index > 0 && line.trim() === '---')
      : -1;

  return lines
    .slice(frontmatterEnd + 1)
    .filter(
      (line) =>
        line.trim() !== '---' &&
        !line.startsWith('import ') &&
        !line.startsWith('export ') &&
        !line.startsWith('> **🔗'),
    )
    .join('\n');
}

function selectSections(markdown, { file, sections, exclude }) {
  const headings = findMarkdownHeadings(markdown);
  const ranges = (sections ?? exclude ?? []).map((title) => {
    const matches = headings.filter((heading) => heading.title === title);
    if (matches.length === 0) {
      throw new Error(`charts.textRules: ${file}: раздел «${title}» не найден`);
    }
    if (matches.length > 1) {
      throw new Error(
        `charts.textRules: ${file}: заголовок «${title}» повторяется`,
      );
    }

    const [heading] = matches;
    const next = headings.find(
      ({ index, level }) => index > heading.index && level <= heading.level,
    );
    return { start: heading.index, end: next?.index ?? markdown.length };
  });

  if (sections) {
    return ranges
      .map(({ start, end }) => markdown.slice(start, end).trim())
      .join('\n\n');
  }

  headings
    .filter(({ level }) => level === 1)
    .forEach(({ index, length }) =>
      ranges.push({ start: index, end: index + length }),
    );
  ranges.sort((left, right) => left.start - right.start);

  let cursor = 0;
  const kept = ranges.map(({ start, end }) => {
    const part = markdown.slice(cursor, start);
    cursor = Math.max(cursor, end);
    return part;
  });
  return [...kept, markdown.slice(cursor)].join('');
}

function readSource(repoRoot, source, variables) {
  const absolute = join(repoRoot, source.file);
  if (!existsSync(absolute)) {
    throw new Error(`charts.textRules: файл не найден: ${absolute}`);
  }

  const markdown = stripMdx(readFileSync(absolute, 'utf8'));
  const text = selectSections(markdown, source)
    .replace(
      /\[([^\]\n]+)\]\((?:\{\{Anchor[ \t]+[^}\n]+\}\}|\.\/[^)\n]+\.mdx(?:#[^)\n]*)?)\)/g,
      '$1',
    )
    .replace(/\{\{([^{}\n]+)\}\}/g, (match, key) =>
      Object.hasOwn(variables, key) ? variables[key] : match,
    );
  const lines = text.split('\n');
  const unresolvedVariables = lines.filter((line) => line.includes('{{'));
  if (unresolvedVariables.length) {
    throw new Error(
      `charts.textRules: ${
        source.file
      }: неизвестные подстановки:\n${unresolvedVariables.join('\n')}`,
    );
  }
  const jsx = lines.filter((line) => /<[A-Z]/.test(line));
  if (jsx.length) {
    throw new Error(
      `charts.textRules: ${source.file}: найден JSX:\n${jsx.join('\n')}`,
    );
  }
  return text.trim();
}

export function readTextRules(config, repoRoot) {
  if (!config) return undefined;
  const { notice, sources, variables = {} } = config;
  const text = sources
    .map((source) => readSource(repoRoot, source, variables))
    .join('\n\n')
    .replace(/\n(?:[ \t]*\n){2,}/g, '\n\n')
    .trim();

  return { notice, text };
}
