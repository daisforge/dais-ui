// eslint-disable-next-line no-restricted-imports -- обёртка над Popover из sdds-finai/beta
import { Popover as SddsPopoverBeta } from '@salutejs/sdds-finai/beta';
import styled from 'styled-components';

/**
 * Сохраняет поведение PopoverBeta до plasma-new-hope 0.392. С этой версии окно
 * не бывает шире свободного места, а children лежат во внутреннем блоке с
 * `overflow: auto`. Всё, что выходит за границы блока, обрезается: списки
 * Select и календарь DatePicker без портала, тени, рамки фокуса.
 *
 * Первое правило убирает блок из раскладки, и children снова ведут себя как
 * прямые потомки окна. Второе снимает с корня ограничение ширины: без
 * прокрутки широкое содержимое иначе вылезло бы за фон окна. У окна с
 * `resizable` ширину дополнительно ограничивает код plasma, стилями это не
 * отменить.
 *
 * Классы plasma хешированы, селекторы ищут их по неизменной части имени.
 * Разметку, на которую они опираются, проверяет `PopoverBeta.test.tsx`.
 */
const StyledPopoverBeta = styled(SddsPopoverBeta)`
  & > [class*='Popover_module_content'] {
    display: contents;
  }

  [class*='Popover_module_root']:has(> &&) {
    display: block;
    max-width: none;
  }
`;

// Приведение сохраняет публичный тип реэкспорта: styled-обёртка принимает те
// же пропсы и ref, но её собственный тип добавил бы `as`, `forwardedAs`, `theme`.
export const PopoverBeta = StyledPopoverBeta as typeof SddsPopoverBeta;
