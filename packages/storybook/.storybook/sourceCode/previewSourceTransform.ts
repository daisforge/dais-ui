import * as prettier from 'prettier/standalone';
import * as prettierPluginEstree from 'prettier/plugins/estree';
import * as prettierPluginTypescript from 'prettier/plugins/typescript';
import { getRenderFuncFuncDecl } from './getRenderFuncFuncDecl';

// Prettier 3 форматирует асинхронно, Storybook ждёт Promise из transform.
export async function previewSourceTransform(source: string, options: any) {
  try {
    // Трансформируем только исходник объекта стори (type: 'code'). JSX-сниппет
    // (dynamic) Storybook формирует сам. Проверять render на `args =>` нельзя:
    // так начинается render у многих стори с type: 'code', и они снова
    // показали бы весь объект стори.
    const isTransformableStory = source?.startsWith?.('{');

    if (!isTransformableStory) return source; // Storybook сам красиво код отобразит.

    const prettySourceDisabled =
      options.parameters?.code?.source?.prettySource === false; // кастомный переключатель.

    // кейс когда собственный рендер и без args у Story
    if (prettySourceDisabled) return source;

    const preCode = options?.parameters?.docs?.source?.preCode ?? '';

    const getPrettierFormatted = (str: string) =>
      prettier.format(str, {
        parser: 'typescript',
        plugins: [prettierPluginTypescript, prettierPluginEstree],
      });

    // нужно для корректной работы parser-ов
    const preStr = 'const ExampleStory = ';
    const formattedStr = await getPrettierFormatted(preStr + source);

    const startSearchStr = 'render: ';
    const endSearchStr = `>`;

    const startIndex = formattedStr.indexOf(startSearchStr);
    const endIndex = formattedStr.lastIndexOf(endSearchStr);

    if (startIndex === -1 || endIndex === -1) {
      const renderFuncInFuncDecl = getRenderFuncFuncDecl(
        formattedStr,
        'Example'
      );
      if (!renderFuncInFuncDecl) {
        return await getPrettierFormatted(preCode + formattedStr);
      }

      return await getPrettierFormatted(preCode + renderFuncInFuncDecl);
    }

    const correctSlicedSource = formattedStr.slice(
      startIndex + startSearchStr.length,
      endIndex + endSearchStr.length
    );
    const isHaveReturnAndBody = correctSlicedSource.includes('return');
    const startStr = 'const ExampleStory = ';
    let endStr = '';

    if (isHaveReturnAndBody) {
      endStr = ');\n};';
    } else {
      const isHaveOpeningRoundBrackets = correctSlicedSource.includes('=> (');
      if (isHaveOpeningRoundBrackets) {
        endStr = '\n);';
      } else {
        endStr = ';';
      }
    }
    const res = preCode + startStr + correctSlicedSource + endStr;

    return await getPrettierFormatted(res);
  } catch (error) {
    console.error('Ошибка во время трансформации source-кода', error);
    return source;
  }
}
