import { cleanup, render, screen } from '@testing-library/react';
import { PopupProvider } from '@ui-kit/components/Popup';
import React, { type ReactNode } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { PopupDF } from './PopupDF';
import styles from './PopupDF.module.css';
import type { PopupDFProps } from './types';

afterEach(cleanup);

const renderPopup = (props: Partial<PopupDFProps>, children: ReactNode) =>
  render(
    <PopupProvider>
      <PopupDF opened {...props}>
        {children}
      </PopupDF>
    </PopupProvider>,
  );

/** Ближайший предок с классом модуля */
const closest = (el: Element, cls: string) =>
  el.closest<HTMLElement>(`.${cls}`);

describe('PopupDF', () => {
  it('вешает класс модуля на Popup рядом с className потребителя', () => {
    renderPopup(
      { className: 'custom-popup' },
      <PopupDF.Body>Содержимое</PopupDF.Body>,
    );

    const popup = closest(screen.getByText('Содержимое'), styles.popup);
    expect(popup).not.toBeNull();
    expect(popup?.classList.contains('custom-popup')).toBe(true);
    // правило padding: 0 адресовано корню атома внутри обёртки
    expect(popup?.querySelector('.popup-base-root')).not.toBeNull();
  });

  it('ставит размер data-атрибутом на контейнер, по умолчанию m', () => {
    const { rerender } = renderPopup(
      {},
      <PopupDF.Body>Содержимое</PopupDF.Body>,
    );

    const getContainer = () =>
      closest(screen.getByText('Содержимое'), styles.container);
    expect(getContainer()?.dataset['size']).toBe('m');
    expect(getContainer()?.hasAttribute('size')).toBe(false);

    rerender(
      <PopupProvider>
        <PopupDF opened size="s">
          <PopupDF.Body>Содержимое</PopupDF.Body>
        </PopupDF>
      </PopupProvider>,
    );
    expect(getContainer()?.dataset['size']).toBe('s');
  });

  it('Body и Footer — Box с классами модуля, Box-root и className потребителя', () => {
    renderPopup(
      {},
      <>
        <PopupDF.Body className="custom-body">Тело</PopupDF.Body>
        <PopupDF.Footer className="custom-footer">Подвал</PopupDF.Footer>
      </>,
    );

    const body = screen.getByText('Тело');
    expect(body.classList.contains(styles.body)).toBe(true);
    expect(body.classList.contains('Box-root')).toBe(true);
    expect(body.classList.contains('custom-body')).toBe(true);

    const footer = screen.getByText('Подвал');
    expect(footer.classList.contains(styles.footer)).toBe(true);
    expect(footer.classList.contains('Box-root')).toBe(true);
    expect(footer.classList.contains('custom-footer')).toBe(true);
  });

  it('Header: классы частей, размер у rightBlock и крестика, className потребителя', () => {
    renderPopup(
      { size: 's', onToggle: () => {} },
      <PopupDF.Header
        className="custom-header"
        data-testid="header"
        title="Заголовок"
        description="Описание"
        subHeader="Подзаголовок"
        rightBlock={<span>Справа</span>}
        onBackButtonClick={() => {}}
      />,
    );

    const header = screen.getByTestId('header');
    expect(header.classList.contains(styles.header)).toBe(true);
    expect(header.classList.contains('Box-root')).toBe(true);
    expect(header.classList.contains('custom-header')).toBe(true);
    expect(header.hasAttribute('size')).toBe(false);

    expect(header.querySelector(`.${styles.headerTitle}`)).not.toBeNull();
    expect(header.querySelector(`.${styles.headerDescription}`)).not.toBeNull();
    expect(
      header.querySelector(`.${styles.headerSubHeader}`)?.textContent,
    ).toBe('Подзаголовок');
    expect(header.querySelector(`.${styles.headerBackButton}`)).not.toBeNull();

    const rightBlock = closest(
      screen.getByText('Справа'),
      styles.headerRightBlock,
    );
    expect(rightBlock?.dataset['size']).toBe('s');

    const actions = closest(screen.getByTitle('Закрыть'), styles.headerActions);
    expect(actions?.dataset['size']).toBe('s');
    expect(actions?.hasAttribute('data-has-right-block')).toBe(true);

    // есть description — заголовок не выравнивается по крестику
    expect(
      header
        .querySelector(`.${styles.headerTop}`)
        ?.hasAttribute('data-align-title-to-close'),
    ).toBe(false);
  });

  it('Header без description выравнивает заголовок по крестику', () => {
    renderPopup(
      { onToggle: () => {} },
      <PopupDF.Header data-testid="header" title="Заголовок" />,
    );

    const header = screen.getByTestId('header');
    const top = header.querySelector<HTMLElement>(`.${styles.headerTop}`);
    const content = header.querySelector<HTMLElement>(
      `.${styles.headerContent}`,
    );
    expect(top?.hasAttribute('data-align-title-to-close')).toBe(true);
    expect(content?.hasAttribute('data-align-title-to-close')).toBe(true);

    const actions = closest(screen.getByTitle('Закрыть'), styles.headerActions);
    expect(actions?.hasAttribute('data-has-right-block')).toBe(false);
  });
});
