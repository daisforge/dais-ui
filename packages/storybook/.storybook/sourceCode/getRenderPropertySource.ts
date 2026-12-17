import type { ParserOptions } from 'prettier';
import * as prettierPluginTypescript from 'prettier/plugins/typescript';

type EstreeNode = { type: string };

type ObjectProperty = EstreeNode & {
  computed?: boolean;
  method?: boolean;
  key?: { name?: string; value?: unknown };
  value: EstreeNode;
};

type StoryProgram = {
  body: Array<{
    declarations?: Array<{
      init?: EstreeNode & { properties?: ObjectProperty[] };
    }>;
  }>;
};

/**
 * Возвращает текст функции из свойства `render: ...` объекта story
 * (`const ExampleStory = { ... }`). Границы берутся из AST, поэтому поля после
 * render (`play`, `args`) не попадают в пример. `null` — для метода
 * `render() {}`, story без render и render-ссылки (`render: Example`): в ней нет
 * кода примера, и Show code остаётся прежним.
 */
export const getRenderPropertySource = async (
  code: string,
): Promise<string | null> => {
  const { parse, locStart, locEnd } =
    prettierPluginTypescript.parsers.typescript;
  // Парсеру нужен только текст; полный ParserOptions собирает prettier.format,
  // а здесь вызывается сам парсер.
  const program: StoryProgram = await parse(code, {} as ParserOptions);
  const story = program.body[0]?.declarations?.[0]?.init;

  if (story?.type !== 'ObjectExpression') return null;

  const render = story.properties?.find(
    (property) =>
      property.type === 'Property' &&
      !property.computed &&
      !property.method &&
      (property.key?.name ?? property.key?.value) === 'render',
  );

  if (
    render?.value.type !== 'ArrowFunctionExpression' &&
    render?.value.type !== 'FunctionExpression'
  ) {
    return null;
  }

  return code.slice(locStart(render.value), locEnd(render.value));
};
