import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { css } from 'styled-components';
import { afterEach, describe, expect, it } from 'vitest';

import { Container } from './Container';
import { CONTAINER_CLASSES, CONTAINER_DEFAULTS } from './Container.constants';
import styles from './Container.module.css';

afterEach(cleanup);

const getRoot = (text: string) => {
  const root = screen.getByText(text).parentElement;
  if (!root) throw new Error('Контент должен лежать внутри Container');
  return root;
};

const getColumn = (text: string) => {
  const column = screen.getByText(text).parentElement;
  if (!column) throw new Error('Контент должен лежать внутри колонки');
  return column;
};

describe('Container', () => {
  describe('обычный режим', () => {
    it('ставит класс модуля рядом с публичным и className потребителя', () => {
      render(
        <Container className="custom">
          <span>Контент</span>
        </Container>,
      );
      const root = getRoot('Контент');

      expect(root.classList.contains(styles.root)).toBe(true);
      expect(root.classList.contains(CONTAINER_CLASSES.wrapper)).toBe(true);
      expect(root.classList.contains('custom')).toBe(true);
      expect(root.getAttribute('style')).toBeNull();
    });

    it('по умолчанию скругляет углы и не растягивается', () => {
      render(
        <Container>
          <span>Контент</span>
        </Container>,
      );
      const root = getRoot('Контент');

      expect(root.hasAttribute('data-rounded')).toBe(true);
      expect(root.hasAttribute('data-stretch')).toBe(false);
    });

    it('передаёт stretch и roundedInner data-атрибутами, не в DOM как есть', () => {
      render(
        <Container stretch roundedInner={false}>
          <span>Контент</span>
        </Container>,
      );
      const root = getRoot('Контент');

      expect(root.hasAttribute('data-stretch')).toBe(true);
      expect(root.hasAttribute('data-rounded')).toBe(false);
      expect(root.hasAttribute('stretch')).toBe(false);
      expect(root.hasAttribute('roundedinner')).toBe(false);
      expect(root.hasAttribute('css')).toBe(false);
    });

    it('применяет проп css', () => {
      render(
        <Container
          css={css`
            padding: 13px;
          `}
        >
          <span>Контент</span>
        </Container>,
      );

      expect(getComputedStyle(getRoot('Контент')).padding).toBe('13px');
    });

    it('передаёт style корню', () => {
      render(
        <Container style={{ paddingTop: '13px' }}>
          <span>Контент</span>
        </Container>,
      );

      expect(getRoot('Контент').style.paddingTop).toBe('13px');
    });
  });

  describe('split-режим', () => {
    it('ставит классы модуля рядом с публичными на корень и колонки', () => {
      render(
        <Container split className="custom">
          <span>Слева</span>
          <span>Справа</span>
        </Container>,
      );
      const root = getRoot('Слева').parentElement;
      const left = getColumn('Слева');
      const right = getColumn('Справа');

      expect(root?.classList.contains(styles.split)).toBe(true);
      expect(root?.classList.contains(CONTAINER_CLASSES.wrapper)).toBe(true);
      expect(root?.classList.contains('custom')).toBe(true);
      expect(left.classList.contains(styles.column)).toBe(true);
      expect(left.classList.contains(CONTAINER_CLASSES.left)).toBe(true);
      expect(right.classList.contains(styles.column)).toBe(true);
      expect(right.classList.contains(CONTAINER_CLASSES.right)).toBe(true);
    });

    it("по умолчанию view='30/70', колонки скруглены, инлайн-стилей нет", () => {
      render(
        <Container split>
          <span>Слева</span>
          <span>Справа</span>
        </Container>,
      );
      const root = getColumn('Слева').parentElement;

      expect(root?.dataset['view']).toBe('30/70');
      expect(root?.hasAttribute('data-stretch')).toBe(false);
      expect(root?.getAttribute('style')).toBeNull();
      expect(getColumn('Слева').hasAttribute('data-rounded')).toBe(true);
      expect(getColumn('Справа').hasAttribute('data-rounded')).toBe(true);
    });

    it('рендерит среднюю колонку для трёхколоночных view', () => {
      render(
        <Container split view="1/3/1" roundedInner={false} stretch>
          <span>Слева</span>
          <span>Центр</span>
          <span>Справа</span>
        </Container>,
      );
      const middle = getColumn('Центр');
      const root = middle.parentElement;

      expect(root?.dataset['view']).toBe('1/3/1');
      expect(root?.hasAttribute('data-stretch')).toBe(true);
      expect(middle.classList.contains(styles.column)).toBe(true);
      expect(middle.classList.contains(CONTAINER_CLASSES.middle)).toBe(true);
      expect(middle.hasAttribute('data-rounded')).toBe(false);
    });

    it('передаёт minColWidth и fixedWidth в CSS-переменные', () => {
      render(
        <Container
          split
          view="fixed-fluid"
          minColWidth="200px"
          fixedWidth="20rem"
        >
          <span>Слева</span>
          <span>Справа</span>
        </Container>,
      );
      const root = getColumn('Слева').parentElement;

      expect(root?.style.getPropertyValue('--container-min-col-width')).toBe(
        '200px',
      );
      expect(root?.style.getPropertyValue('--container-fixed-width')).toBe(
        '20rem',
      );
      expect(root?.hasAttribute('mincolwidth')).toBe(false);
      expect(root?.hasAttribute('fixedwidth')).toBe(false);
    });

    it('для fixed-fluid делает корень relative, для остальных — static', () => {
      const { rerender } = render(
        <Container split view="fixed-fluid">
          <span>Слева</span>
          <span>Справа</span>
        </Container>,
      );
      const getSplitRoot = () => {
        const root = getColumn('Слева').parentElement;
        if (!root) throw new Error('Колонка должна лежать внутри Container');
        return root;
      };

      expect(getComputedStyle(getSplitRoot()).position).toBe('relative');

      rerender(
        <Container split view="70/30">
          <span>Слева</span>
          <span>Справа</span>
        </Container>,
      );

      expect(getComputedStyle(getSplitRoot()).position).toBe('static');
    });

    it('применяет проп css', () => {
      render(
        <Container
          split
          css={css`
            padding: 13px;
          `}
        >
          <span>Слева</span>
          <span>Справа</span>
        </Container>,
      );
      const root = getColumn('Слева').parentElement;
      if (!root) throw new Error('Колонка должна лежать внутри Container');

      expect(getComputedStyle(root).padding).toBe('13px');
    });

    it('передаёт style корню вместе с CSS-переменными из пропсов', () => {
      render(
        <Container split minColWidth="200px" style={{ paddingTop: '13px' }}>
          <span>Слева</span>
          <span>Справа</span>
        </Container>,
      );
      const root = getColumn('Слева').parentElement;

      expect(root?.style.paddingTop).toBe('13px');
      expect(root?.style.getPropertyValue('--container-min-col-width')).toBe(
        '200px',
      );
    });

    it('ничего не рендерит, если колонок меньше, чем требует view', () => {
      const { container } = render(
        <Container split view="1/1/1">
          <span>Слева</span>
          <span>Справа</span>
        </Container>,
      );

      expect(container.innerHTML).toBe('');
    });
  });

  it('значения по умолчанию в модуле совпадают с CONTAINER_DEFAULTS', () => {
    // Импорт модуля в тестах подменён, поэтому исходник читается с диска
    const cssSource = readFileSync(
      join(import.meta.dirname, 'Container.module.css'),
      'utf8',
    );

    expect(cssSource).toContain(
      `--container-min-col-width: ${CONTAINER_DEFAULTS.MIN_COL_WIDTH};`,
    );
    expect(cssSource).toContain(`--container-gap: ${CONTAINER_DEFAULTS.GAP};`);
    expect(cssSource).toContain(
      `--container-fixed-width: ${CONTAINER_DEFAULTS.FIXED_WIDTH};`,
    );
    expect(cssSource).toContain(
      `--container-min-fixed-width: ${CONTAINER_DEFAULTS.MIN_FIXED_WIDTH};`,
    );
  });
});
