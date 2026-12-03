/* eslint-disable import/extensions */

/*
 * parseMdx.js — конвертация MDX -> чистый Markdown
 *
 * Убирает import/Meta/Stories, подставляет типы из typesMap
 * вместо <TypeSourceViewer> и <CustomArgTypes>.
 */

import { readFileSync } from 'fs';

import { getStrWithReplacedNewLineSymbols } from '../../helpers.js';

function parseProse(prose, typesMap, argTypesMapping) {
  let content = prose;
  // Убираем импорты страницы MDX, включая многострочные.
  content = content.replace(
    /^import\s[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm,
    '',
  );
  content = content.replace(/<Meta[\s\S]*?\/>/g, '');
  content = content.replace(
    /^[ \t]*<(?:Stories|Canvas|Controls)(?=[\s/])[^>]*\/>/gm,
    '',
  );
  content = content.replace(/<Title>([\s\S]*?)<\/Title>/g, '# $1');
  content = content.replace(
    /<(?:IconGallery|IconItem|IconSvgSprite)[^>]*\/>/g,
    '',
  );
  content = content.replace(
    /<(?:IconGallery|IconItem)[^>]*>[\s\S]*?<\/(?:IconGallery|IconItem)>/g,
    '',
  );

  // подставляем типы вместо TypeSourceViewer
  content = content.replace(
    /<TypeSourceViewer[\s\S]*?filePath=["']([^"']+)["'][\s\S]*?typeName=["']([^"']+)["'][\s\S]*?\/>/g,
    (_match, fp, tn) => {
      const key = `${fp}$$$${tn}`;
      const typeSource = typesMap[key];
      if (typeSource) {
        return `\n\`\`\`typescript\n${typeSource}\n\`\`\`\n`;
      }
      return `\n<!-- TypeSourceViewer: ${tn} из ${fp} (не найден в types.string.json) -->\n`;
    },
  );

  // обратный порядок атрибутов
  content = content.replace(
    /<TypeSourceViewer[\s\S]*?typeName=["']([^"']+)["'][\s\S]*?filePath=["']([^"']+)["'][\s\S]*?\/>/g,
    (_match, tn, fp) => {
      const key = `${fp}$$$${tn}`;
      const typeSource = typesMap[key];
      if (typeSource) {
        return `\n\`\`\`typescript\n${typeSource}\n\`\`\`\n`;
      }
      return `\n<!-- TypeSourceViewer: ${tn} из ${fp} (не найден в types.string.json) -->\n`;
    },
  );

  // подставляем типы вместо CustomArgTypes
  if (argTypesMapping) {
    content = content.replace(
      /<CustomArgTypes[\s\S]*?of=\{(\w+)\}[\s\S]*?\/>/g,
      (_match, compName) => {
        const mapping = argTypesMapping[compName];
        if (mapping) {
          const key = `${mapping.filePath}$$$${mapping.typeName}`;
          const typeSource = typesMap[key];
          if (typeSource) {
            return `\n### ${mapping.typeName}\n\n\`\`\`typescript\n${typeSource}\n\`\`\`\n`;
          }
          return `\n<!-- CustomArgTypes: ${compName} -> ${mapping.typeName} (не найден в types.string.json) -->\n`;
        }
        return `\n<!-- CustomArgTypes: ${compName} (нет маппинга в конфиге) -->\n`;
      },
    );
  }

  return content.replace(/\n{3,}/g, '\n\n');
}

export function parseMdx(filePath, typesMap, argTypesMapping) {
  const content = getStrWithReplacedNewLineSymbols(
    readFileSync(filePath, 'utf8'),
  );
  const parts = [];
  let start = 0;
  let exampleStart = 0;
  let fence = '';

  // В примерах сохраняем исходный код вместе с импортами и JSX.
  Array.from(content.matchAll(/^ {0,3}(`{3,}|~{3,})([^\n]*)$/gm)).forEach(
    (match) => {
      const [line, marker, info] = match;
      if (!fence) {
        parts.push(
          parseProse(
            content.slice(start, match.index),
            typesMap,
            argTypesMapping,
          ),
        );
        exampleStart = match.index;
        fence = marker;
      } else if (marker.startsWith(fence) && info.trim() === '') {
        start = match.index + line.length;
        parts.push(content.slice(exampleStart, start));
        fence = '';
      }
    },
  );

  parts.push(
    fence
      ? content.slice(exampleStart)
      : parseProse(content.slice(start), typesMap, argTypesMapping),
  );
  return parts.join('').trim();
}

export function extractTitleFromMdx(filePath) {
  try {
    const content = readFileSync(filePath, 'utf8');
    const match = content.match(
      /<Meta\s[^>]*?title=["']([^"']+)["'][^>]*?\/?>/,
    );
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

export function extractCategoryFromMdx(filePath) {
  const title = extractTitleFromMdx(filePath);
  if (title) {
    const parts = title.split('/');
    if (parts.length > 1) {
      return parts.slice(0, -1).join('/');
    }
  }
  return null;
}
