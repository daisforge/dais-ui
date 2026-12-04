import {
  type ComponentRecord,
  isOkComponent,
  type RuntimeIndex,
  ToolError,
} from '../types.js';
import { findComponent } from './shared.js';

interface DocumentationArgs {
  name?: string;
  section?: 'docs' | 'api';
  offset?: number;
}

const PAGE_LENGTH = 8000;

function findPageEnd(content: string, offset: number): number {
  const limit = offset + PAGE_LENGTH;
  if (limit >= content.length) return content.length;

  const lineEnd = content.lastIndexOf('\n', limit - 1) + 1;
  let fence: { marker: string; start: number } | undefined;
  for (const match of content.matchAll(/^ {0,3}(`{3,}|~{3,})([^\n]*)$/gm)) {
    const [line, marker = '', info = ''] = match;
    const start = match.index ?? 0;
    if (start + line.length >= limit) break;
    if (!fence) {
      fence = { marker, start };
    } else if (marker.startsWith(fence.marker) && info.trim() === '') {
      fence = undefined;
    }
  }
  // Переносим начало блока на следующую страницу. Длинный блок делим по строкам.
  if (fence && fence.start > offset) return fence.start;
  if (lineEnd > offset) return lineEnd;

  // У длинной строки может не быть переноса; не разрываем суррогатную пару.
  const next = content.charCodeAt(limit);
  return next >= 0xdc00 && next <= 0xdfff ? limit - 1 : limit;
}

export function apiDocumentationLink(record: ComponentRecord) {
  if (!record.apiDocs) return undefined;
  return {
    tool: 'get_documentation' as const,
    arguments: { name: record.name, section: 'api' as const },
  };
}

/** Большие API-страницы читаются частями, чтобы транспорт не обрезал код посередине ответа. */
export function getDocumentation(
  index: RuntimeIndex,
  { name, section = 'docs', offset = 0 }: DocumentationArgs = {},
) {
  const pages = index.guides.pages ?? {};
  if (!name) return { pages: Object.keys(pages) };
  const page = Object.prototype.hasOwnProperty.call(pages, name)
    ? pages[name]
    : undefined;
  const component = findComponent(index, name);
  const record = component && isOkComponent(component) ? component : undefined;
  const content =
    section === 'api' ? record?.apiDocs : page?.docs ?? record?.docs;
  if (!content)
    return new ToolError(
      `Раздел ${section} для «${name}» отсутствует в этом индексе.`,
    );
  if (!Number.isSafeInteger(offset) || offset < 0 || offset >= content.length)
    return new ToolError(
      `Смещение ${offset} недопустимо для раздела ${section} «${name}». ` +
        `Длина текста — ${content.length} символов. ` +
        'Укажите 0 или передайте nextOffset из предыдущего ответа.',
    );
  const end = findPageEnd(content, offset);
  return {
    name,
    section,
    text: content.slice(offset, end),
    ...(end < content.length ? { nextOffset: end } : {}),
  };
}
