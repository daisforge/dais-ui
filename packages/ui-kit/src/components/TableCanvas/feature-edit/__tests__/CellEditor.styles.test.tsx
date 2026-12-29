import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render } from '@testing-library/react';
import * as uiTokens from '@ui-kit/tokens';
import React, { type ComponentProps } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  GLIDE_EDITOR_TARGET_EXTRA,
  TABLE_GLIDE_SIZES,
} from '../../../TableGlide/constants';
import { CLASS } from '../../renders/constants';
import { getSelectArrowBox } from '../../renders/rowIconConfig';
import type { SIZE } from '../../styles';
import styles from '../CellEditor.module.css';
import { CellEditorCombobox } from '../CellEditorCombobox';
import { CellEditorNumberFormat } from '../CellEditorNumberFormat';
import { CellEditorTextArea } from '../CellEditorTextArea';

// Атомы SDDS заменены: проверяем, какие className и пропсы до них доходят.
vi.mock('@ui-kit/components/NumberFormat', async () => {
  const { createElement, forwardRef } = await import('react');
  return {
    NumberFormat: forwardRef<HTMLInputElement, Record<string, unknown>>(
      ({ className, align }, ref) =>
        createElement(
          'div',
          {
            'data-testid': 'field',
            className,
            'data-align': align,
          },
          createElement('input', { ref }),
        ),
    ),
  };
});
vi.mock('@ui-kit/components/Combobox', async () => {
  const { createElement, forwardRef } = await import('react');
  return {
    Combobox: forwardRef<HTMLInputElement, Record<string, unknown>>(
      ({ className }, ref) =>
        createElement(
          'div',
          { 'data-testid': 'field', className },
          createElement('input', { ref }),
        ),
    ),
  };
});

const SIZES: SIZE[] = ['small', 'medium', 'big'];

const hasClass = (el: Element | null, name: string) =>
  !!el?.classList.contains(name);

afterEach(cleanup);

describe('CellEditor.module.css', () => {
  // Импорт модуля в тестах подменён, поэтому исходник читается с диска
  const css = readFileSync(
    join(import.meta.dirname, '../CellEditor.module.css'),
    'utf8',
  ).replace(/\/\*[\s\S]*?\*\//g, '');

  const tokenNames = Object.keys(uiTokens) as (keyof typeof uiTokens)[];
  const tokenNameOf = (value: unknown) =>
    tokenNames.find((name) => uiTokens[name] === value);

  const sizeSuffix = (size: SIZE) =>
    `${size[0]?.toUpperCase()}${size.slice(1)}`;

  /** Тело правила, у которого селектор заканчивается этой строкой. */
  const ruleBody = (selectorEnd: string) => {
    const start = css.indexOf(`${selectorEnd} {`);
    expect(start, selectorEnd).toBeGreaterThan(-1);
    return css.slice(start, css.indexOf('}', start));
  };

  it.each(SIZES)(
    'шрифт поля и textarea совпадает с TABLE_GLIDE_SIZES (%s)',
    (size) => {
      const token = tokenNameOf(TABLE_GLIDE_SIZES[size].font());
      expect(token).toBeDefined();
      expect(
        ruleBody(
          `&:where(.size${sizeSuffix(size)}) :global(.input-wrapper) input`,
        ),
      ).toContain(`typography: token(${token})`);
      expect(
        ruleBody(`.textAreaWrap:where([data-size='${size}']) *`),
      ).toContain(`typography: token(${token})`);
    },
  );

  it.each(SIZES)(
    'стрелка селекта совпадает с getSelectArrowBox (%s)',
    (size) => {
      const { iconSize, edgeInset, gapToText } = getSelectArrowBox(size);
      const body = ruleBody(
        `&:where(.selectArrow):where(.size${sizeSuffix(size)})`,
      );
      expect(body).toContain(
        `--plasma-select-disclosure-icon-size: ${iconSize}px;`,
      );
      expect(body).toContain(
        `--plasma-textfield__right-content-margin: 0 ${
          edgeInset + GLIDE_EDITOR_TARGET_EXTRA
        }px 0 ${gapToText}px;`,
      );
    },
  );

  it('класс ячейки с шевроном совпадает с CLASS', () => {
    expect(css).toContain(`:global(.${CLASS.editableCellWithExpandButton}) &`);
  });
});

describe('CellEditorNumberFormat: классы поля', () => {
  const renderNumber = (
    props: Partial<ComponentProps<typeof CellEditorNumberFormat>> = {},
  ) =>
    render(
      <CellEditorNumberFormat
        autoFocusType="none"
        cellWidth={120}
        cellHeight={60}
        paddingInline={10}
        paddingBlock={3}
        {...props}
      />,
    );

  it('ставит класс поля, размер строки и выравнивание рядом с className потребителя', () => {
    const { getByTestId } = renderNumber({
      align: 'center',
      className: 'my-field',
    });
    const field = getByTestId('field');

    expect(hasClass(field, styles.field)).toBe(true);
    // Строка по умолчанию — big (контекст без провайдера)
    expect(hasClass(field, styles.sizeBig)).toBe(true);
    expect(hasClass(field, styles.alignCenter)).toBe(true);
    expect(hasClass(field, 'my-field')).toBe(true);
    expect(hasClass(field, styles.readOnly)).toBe(false);
    expect(hasClass(field, styles.noLeftOffset)).toBe(false);
    // Стрелка селекта только у Combobox
    expect(hasClass(field, styles.selectArrow)).toBe(false);
  });

  it('readOnly и disableLeftOffset — классы-модификаторы', () => {
    const { getByTestId } = renderNumber({
      readOnly: true,
      disableLeftOffset: true,
    });
    const field = getByTestId('field');

    expect(hasClass(field, styles.readOnly)).toBe(true);
    expect(hasClass(field, styles.noLeftOffset)).toBe(true);
    // align по умолчанию — right, атом получает его, как в sc-версии
    expect(hasClass(field, styles.alignRight)).toBe(true);
    expect(field.dataset['align']).toBe('right');
  });

  it('геометрия ячейки — переменные обёртки, вертикальное выравнивание — data-атрибут', () => {
    const { getByTestId } = renderNumber({ verticalAlign: 'bottom' });
    const box = getByTestId('field').parentElement;

    expect(hasClass(box, styles.fieldBox)).toBe(true);
    expect(box?.dataset['verticalAlign']).toBe('bottom');
    expect(box?.style.getPropertyValue('--cell-editor-width')).toBe('120px');
    expect(box?.style.getPropertyValue('--cell-editor-cell-height')).toBe(
      '60px',
    );
    // Высота поля — одна строка big (48 + 1), а не высота ячейки
    expect(box?.style.getPropertyValue('--cell-editor-field-height')).toBe(
      '49px',
    );
    expect(box?.style.getPropertyValue('--cell-editor-padding-block')).toBe(
      '3px',
    );
    expect(box?.style.getPropertyValue('--cell-editor-padding-inline')).toBe(
      '10px',
    );
    // Служебные пропсы sc-версии не доходят до DOM
    expect(box?.outerHTML).not.toMatch(/\$|cellwidth|cellheight/i);
  });
});

describe('CellEditorCombobox: классы поля', () => {
  it('ставит класс поля со стрелкой селекта и className потребителя', () => {
    const { getByTestId } = render(
      <CellEditorCombobox
        autoFocusType="none"
        cellWidth={150}
        cellHeight={40}
        disableLeftOffset
        items={[]}
        className="my-combobox"
      />,
    );
    const field = getByTestId('field');

    expect(hasClass(field, styles.field)).toBe(true);
    expect(hasClass(field, styles.selectArrow)).toBe(true);
    expect(hasClass(field, styles.sizeBig)).toBe(true);
    expect(hasClass(field, styles.noLeftOffset)).toBe(true);
    expect(hasClass(field, 'my-combobox')).toBe(true);
    expect(hasClass(field.parentElement, styles.fieldBox)).toBe(true);
  });
});

describe('CellEditorTextArea: обёртка', () => {
  const renderTextArea = (
    props: Partial<ComponentProps<typeof CellEditorTextArea>> = {},
  ) =>
    render(
      <CellEditorTextArea
        cellHeight={40}
        cellWidth={50}
        paddingInline={6}
        paddingBlock={7}
        value=""
        onChange={() => undefined}
        {...props}
      />,
    );

  it('ставит класс модуля рядом с публичным и containerClassName', () => {
    const { container } = renderTextArea({ containerClassName: 'my-wrap' });
    const wrap = container.firstElementChild as HTMLElement;

    expect(hasClass(wrap, styles.textAreaWrap)).toBe(true);
    expect(hasClass(wrap, 'tableCanvasTextAreaWrap')).toBe(true);
    expect(hasClass(wrap, 'my-wrap')).toBe(true);
  });

  it('размер, выравнивание и отступ слева — data-атрибуты', () => {
    const { container } = renderTextArea({
      verticalAlign: 'bottom',
      disableLeftOffset: true,
    });
    const wrap = container.firstElementChild as HTMLElement;

    expect(wrap.dataset['size']).toBe('big');
    expect(wrap.dataset['verticalAlign']).toBe('bottom');
    expect(wrap.dataset['disableLeftOffset']).toBe('true');
    // Снизу отступ как у ячейки
    expect(wrap.style.getPropertyValue('--cell-editor-padding-block')).toBe(
      '7px',
    );
  });

  it('по центру отступ ставит первую строку на место текста ячейки', () => {
    const { container } = renderTextArea();
    const wrap = container.firstElementChild as HTMLElement;

    expect(wrap.dataset['verticalAlign']).toBe('center');
    expect(wrap.dataset['disableLeftOffset']).toBeUndefined();
    expect(wrap.style.getPropertyValue('--cell-editor-padding-block')).toBe(
      'calc((40px - 1lh) / 2)',
    );
    // Ширина не меньше MIN_EDITOR_FIELD_WIDTH
    expect(
      Number.parseFloat(wrap.style.getPropertyValue('--cell-editor-width')),
    ).toBeGreaterThan(50);
    expect(wrap.style.getPropertyValue('--cell-editor-padding-inline')).toBe(
      '6px',
    );
    expect(wrap.style.getPropertyValue('--cell-editor-max-height')).toMatch(
      /^\d+(\.\d+)?px$/,
    );
  });
});
