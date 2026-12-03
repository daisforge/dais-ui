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
  const end = offset + 8000;
  return {
    name,
    section,
    text: content.slice(offset, end),
    ...(end < content.length ? { nextOffset: end } : {}),
  };
}
