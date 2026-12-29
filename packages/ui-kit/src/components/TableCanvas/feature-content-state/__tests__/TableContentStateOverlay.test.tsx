import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import type { WheelEventHandler } from 'react';
import { createPortal } from 'react-dom';
import { afterEach, describe, expect, it } from 'vitest';

import { TableContentStateOverlay } from '../TableContentStateOverlay';
import type { TableContentStateOverlay as Overlay } from '../types';

afterEach(cleanup);

function renderState(
  overlay: Overlay = { kind: 'empty' },
  scrollWidth = 800,
  onWheel?: WheelEventHandler,
) {
  const { getByTestId } = render(
    <div onWheel={onWheel}>
      <div className="gdg-table">
        <div className="dvn-scroller" data-testid="scroller" />
      </div>
      <TableContentStateOverlay
        topOffset={33}
        overlay={{
          ...overlay,
          custom: overlay.custom ?? (
            <button type="button">Сбросить фильтры</button>
          ),
        }}
      />
    </div>,
  );
  const scroller = getByTestId('scroller');
  Object.defineProperties(scroller, {
    clientWidth: { value: 400 },
    scrollWidth: { value: scrollWidth },
  });
  return { scroller, button: screen.getByRole('button') };
}

describe('Горизонтальная прокрутка TableCanvas без строк', () => {
  it('освобождает полосу за счёт отступа и возвращает его при пересоздании грида без переполнения', async () => {
    const { scroller, button } = renderState({
      kind: 'empty',
      borderLeftBottomRadiusRounded: true,
      borderRightBottomRadiusRounded: true,
    });
    const overlay = button.parentElement?.parentElement;
    const container = overlay?.parentElement;
    if (!overlay || !container) throw new Error('Нет пустого состояния');
    const bottom = () =>
      overlay.style.getPropertyValue('--table-content-state-bottom');
    const paddingBottom = () =>
      overlay.style.getPropertyValue('--table-content-state-padding-bottom');
    // Стили слоя — в CSS-модуле, jsdom его не считает: проверяются переменные
    // и атрибуты, которые читает модуль
    expect(overlay.dataset).toMatchObject({
      roundedLeftBottom: 'true',
      roundedRightBottom: 'true',
    });

    // В jsdom нет раскладки. Полоса занимает последние 16 px скроллера,
    // который начинается на 1 px ниже верхней границы контейнера.
    container.getBoundingClientRect = () => new DOMRect(0, 0, 400, 460);
    const wide = document.createElement('div');
    wide.className = 'dvn-scroller';
    wide.getBoundingClientRect = () => new DOMRect(0, 1, 400, 460);
    Object.defineProperties(wide, {
      clientWidth: { value: 400 },
      scrollWidth: { value: 800 },
      offsetHeight: { value: 460 },
      clientHeight: { value: 444 },
    });
    scroller.replaceWith(wide);
    await waitFor(() => expect(bottom()).toBe('15px'));
    expect(paddingBottom()).toBe('10px');
    expect(overlay.dataset['roundedLeftBottom']).toBeUndefined();
    expect(overlay.dataset['roundedRightBottom']).toBeUndefined();
    fireEvent.wheel(button, { deltaX: 120 });
    expect(wide.scrollLeft).toBe(120);

    wide.replaceWith(wide.cloneNode());
    await waitFor(() => expect(bottom()).toBe('1px'));
    expect(paddingBottom()).toBe('24px');
    expect(overlay.dataset).toMatchObject({
      roundedLeftBottom: 'true',
      roundedRightBottom: 'true',
    });
  });

  it('прокручивает колонки над кастомным содержимым и отдаёт прокрутку странице на границе', () => {
    const { scroller, button } = renderState();
    expect(fireEvent.wheel(button, { deltaX: 120 })).toBe(false);
    expect(scroller.scrollLeft).toBe(120);
    scroller.scrollLeft = 400;
    expect(fireEvent.wheel(button, { deltaX: 120 })).toBe(true);
    expect(fireEvent.wheel(button, { shiftKey: true, deltaY: -80 })).toBe(
      false,
    );
    expect(scroller.scrollLeft).toBe(320);
  });

  it('не блокирует прокрутку страницы, когда колонки помещаются', () => {
    const { scroller, button } = renderState({ kind: 'empty' }, 400);
    expect(fireEvent.wheel(button, { deltaX: 120 })).toBe(true);
    expect(scroller.scrollLeft).toBe(0);
  });

  it('прокручивает колонки, если React-обработчик предка останавливает всплытие', () => {
    const { scroller, button } = renderState({ kind: 'empty' }, 800, (event) =>
      event.stopPropagation(),
    );
    expect(fireEvent.wheel(button, { deltaX: 120 })).toBe(false);
    expect(scroller.scrollLeft).toBe(120);
  });

  it('не принимает прокрутку в портале custom за продолжение остановленного события', () => {
    const { scroller, button } = renderState({
      kind: 'empty',
      custom: (
        <>
          <button type="button" onWheel={(event) => event.stopPropagation()}>
            Открыть
          </button>
          {createPortal(<div>Меню</div>, document.body)}
        </>
      ),
    });
    fireEvent.wheel(button, { deltaX: 100 });
    expect(fireEvent.wheel(screen.getByText('Меню'), { deltaX: 120 })).toBe(
      true,
    );
    expect(scroller.scrollLeft).toBe(0);
  });

  it('учитывает отрицательный scrollLeft у скроллера с направлением RTL', () => {
    const { scroller, button } = renderState();
    scroller.style.direction = 'rtl';
    expect(fireEvent.wheel(button, { deltaX: -120 })).toBe(false);
    expect(scroller.scrollLeft).toBe(-120);
    expect(fireEvent.wheel(button, { deltaX: 120 })).toBe(false);
    expect(scroller.scrollLeft).toBe(0);
    expect(fireEvent.wheel(button, { deltaX: 120 })).toBe(true);
  });

  it('даёт обработчику custom отменить прокрутку колонок для отдельного события', () => {
    const { scroller, button } = renderState({
      kind: 'empty',
      custom: (
        <button
          type="button"
          onWheel={(event) => {
            if (event.shiftKey) event.preventDefault();
          }}
        >
          Масштаб
        </button>
      ),
    });
    expect(fireEvent.wheel(button, { shiftKey: true, deltaY: 100 })).toBe(
      false,
    );
    expect(scroller.scrollLeft).toBe(0);
    expect(fireEvent.wheel(button, { deltaX: 120 })).toBe(false);
    expect(scroller.scrollLeft).toBe(120);
  });

  it('не перехватывает остановленное событие и прокрутку за пределами таблицы', () => {
    const { scroller, button } = renderState({
      kind: 'empty',
      custom: (
        <button type="button" onWheel={(event) => event.stopPropagation()}>
          Масштаб
        </button>
      ),
    });
    expect(fireEvent.wheel(button, { deltaX: 100 })).toBe(true);
    expect(fireEvent.wheel(document.body, { deltaX: 120 })).toBe(true);
    expect(scroller.scrollLeft).toBe(0);
  });

  it('сохраняет вертикальную прокрутку, масштабирование и вложенный скролл', () => {
    const { scroller, button } = renderState();
    expect(fireEvent.wheel(button, { deltaX: 2, deltaY: 100 })).toBe(true);
    expect(fireEvent.wheel(button, { ctrlKey: true, deltaX: 100 })).toBe(true);
    Object.defineProperties(button, {
      clientWidth: { value: 100 },
      scrollWidth: { value: 200 },
    });
    button.style.overflowX = 'auto';
    expect(fireEvent.wheel(button, { deltaX: 100 })).toBe(true);
    expect(scroller.scrollLeft).toBe(0);
  });

  it.each<Overlay>([
    { kind: 'error' },
    { kind: 'empty', displayMode: 'full-content' },
  ])('не перехватывает прокрутку для %o', (overlay) => {
    const { scroller, button } = renderState(overlay);
    expect(fireEvent.wheel(button, { deltaX: 120 })).toBe(true);
    expect(scroller.scrollLeft).toBe(0);
  });
});
