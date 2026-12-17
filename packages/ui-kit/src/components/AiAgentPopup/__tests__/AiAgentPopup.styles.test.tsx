import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { PopupProvider } from '@ui-kit/components/Popup';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { AiAgentInput } from '../AiAgentInput';
import { AiAgentLeftPanel } from '../AiAgentLeftPanel';
import { AiAgentPopup } from '../AiAgentPopup';
import { DRAGGING_CLASS } from '../AiAgentPopup.constants';
import styles from '../AiAgentPopup.module.css';
import type { AiAgentLeftPanelItem } from '../AiAgentPopup.types';
import { AiAgentSurface } from '../AiAgentSurface';

// Атомы TextArea и Popup подписываются на ResizeObserver, которого нет в jsdom
beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn();

      unobserve = vi.fn();

      disconnect = vi.fn();
    },
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  document.documentElement.removeAttribute('data-theme');
});

/** Ближайший предок с классом модуля */
const closest = (el: Element, cls: string) =>
  el.closest<HTMLElement>(`.${cls}`);

/** Служебные пропсы sc-версии не должны доходить до DOM */
const expectNoServiceAttrs = (el: Element) => {
  Array.from(el.attributes).forEach((attr) => {
    expect(attr.name.startsWith('$')).toBe(false);
  });
};

describe('AiAgentPopup: стили', () => {
  it('класс модуля стоит на Popup рядом с className, при перетаскивании добавляется класс драга', () => {
    render(
      <PopupProvider>
        <AiAgentPopup opened className="custom-popup">
          <div>Содержимое</div>
        </AiAgentPopup>
      </PopupProvider>,
    );

    const content = screen.getByText('Содержимое');
    const popup = closest(content, styles.popup);
    expect(popup).not.toBeNull();
    expect(popup?.classList.contains('custom-popup')).toBe(true);
    expect(popup?.classList.contains(DRAGGING_CLASS)).toBe(false);
    // правило padding: 0 адресовано корню атома внутри обёртки
    expect(popup?.querySelector('.popup-base-root')).not.toBeNull();

    const surface = closest(content, styles.surfaceFloating);
    expect(surface).not.toBeNull();

    fireEvent.mouseDown(content, { button: 0, clientX: 10, clientY: 10 });
    act(() => {
      fireEvent.mouseMove(document, { clientX: 40, clientY: 40 });
    });
    expect(popup?.classList.contains(DRAGGING_CLASS)).toBe(true);
    expect(popup?.classList.contains(styles.popup)).toBe(true);
    expect(popup?.classList.contains('custom-popup')).toBe(true);

    act(() => {
      fireEvent.mouseUp(document);
    });
    expect(popup?.classList.contains(DRAGGING_CLASS)).toBe(false);
  });
});

describe('AiAgentSurface: стили', () => {
  it('вариант задаёт класс модуля, className потребителя сохраняется', () => {
    const { rerender } = render(
      <AiAgentSurface className="custom-surface" data-testid="surface">
        <div>Чат</div>
      </AiAgentSurface>,
    );

    const surface = screen.getByTestId('surface');
    expect(surface.classList.contains(styles.surfaceEmbedded)).toBe(true);
    expect(surface.classList.contains('custom-surface')).toBe(true);
    expect(surface.dataset['dark']).toBeUndefined();
    expectNoServiceAttrs(surface);

    const card = surface.firstElementChild;
    expect(card?.classList.contains(styles.card)).toBe(true);
    expect(
      screen
        .getByText('Чат')
        .parentElement?.classList.contains(styles.cardContent),
    ).toBe(true);

    rerender(
      <AiAgentSurface variant="floating" data-testid="surface">
        <div>Чат</div>
      </AiAgentSurface>,
    );
    expect(surface.classList.contains(styles.surfaceFloating)).toBe(true);
    expect(surface.classList.contains(styles.surfaceEmbedded)).toBe(false);
  });

  it('тёмная тема ставит data-dark', () => {
    document.documentElement.setAttribute('data-theme', 'sddsFinaiDark');
    render(<AiAgentSurface data-testid="surface" />);

    expect(screen.getByTestId('surface').dataset['dark']).toBe('true');
  });
});

describe('AiAgentInput: стили', () => {
  const getParts = () => {
    const textarea = screen.getByRole('textbox');
    const backplate = closest(textarea, styles.inputBackplate);
    const root = closest(textarea, styles.inputRoot);
    const glow = root?.querySelector<HTMLElement>(`.${styles.inputGlow}`);
    return { backplate, root, glow };
  };

  it('классы модуля, className и style потребителя на корне', () => {
    render(<AiAgentInput className="custom-input" style={{ opacity: 0.5 }} />);

    const { root, backplate, glow } = getParts();
    expect(root?.classList.contains('custom-input')).toBe(true);
    expect(root?.style.opacity).toBe('0.5');
    expect(backplate).not.toBeNull();
    expect(glow?.getAttribute('aria-hidden')).toBe('true');
    [root, backplate, glow].forEach((el) => el && expectNoServiceAttrs(el));
  });

  it('предел высоты textarea — maxHeight без обвязки поля, CSS-переменной', () => {
    const { rerender } = render(<AiAgentInput />);

    const varName = '--ai-agent-input-textarea-max-height';
    // по умолчанию 220 - 23
    expect(getParts().backplate?.style.getPropertyValue(varName)).toBe('197px');

    rerender(<AiAgentInput maxHeight={100} />);
    expect(getParts().backplate?.style.getPropertyValue(varName)).toBe('77px');
  });

  it('glow — data-атрибут свечения', () => {
    const { rerender } = render(<AiAgentInput />);

    expect(getParts().glow?.dataset['visible']).toBeUndefined();
    expect(getParts().glow?.dataset['dark']).toBeUndefined();

    rerender(<AiAgentInput glow />);
    expect(getParts().glow?.dataset['visible']).toBe('true');
  });

  it('тёмная тема ставит свечению data-dark', () => {
    document.documentElement.setAttribute('data-theme', 'sddsFinaiDark');
    render(<AiAgentInput glow />);

    expect(getParts().glow?.dataset['dark']).toBe('true');
    expect(getParts().glow?.dataset['visible']).toBe('true');
  });
});

describe('AiAgentLeftPanel: стили', () => {
  const icon = (id: string) => <span data-testid={`icon-${id}`} />;

  const items: AiAgentLeftPanelItem[] = [
    {
      key: 'history',
      icon: icon('history'),
      title: 'История',
      content: <div>контент истории</div>,
    },
    {
      key: 'clear',
      icon: icon('clear'),
      onClick: vi.fn(),
      placement: 'bottom',
    },
  ];

  it('состояние полосы и раздела — data-атрибуты, группа снизу помечена', () => {
    const { rerender } = render(
      <AiAgentLeftPanel items={items} activeKey={null} />,
    );

    const rail = closest(screen.getByTestId('icon-history'), styles.rail);
    const zone = rail?.parentElement;
    const section = rail?.nextElementSibling as HTMLElement | null;

    expect(zone?.classList.contains(styles.leftPanelZone)).toBe(true);
    expect(zone?.parentElement?.classList.contains(styles.leftPanel)).toBe(
      true,
    );
    expect(rail?.classList.contains(styles.panelLayer)).toBe(true);
    expect(section?.classList.contains(styles.panelLayer)).toBe(true);
    expect(section?.classList.contains(styles.section)).toBe(true);
    expect(
      zone?.nextElementSibling?.classList.contains(styles.leftPanelDivider),
    ).toBe(true);

    expect(zone?.dataset['open']).toBeUndefined();
    expect(rail?.dataset['active']).toBe('true');
    expect(section?.dataset['active']).toBeUndefined();

    const bottomGroup = closest(
      screen.getByTestId('icon-clear'),
      styles.railGroup,
    );
    const topGroup = closest(
      screen.getByTestId('icon-history'),
      styles.railGroup,
    );
    expect(bottomGroup?.dataset['bottom']).toBe('true');
    expect(topGroup?.dataset['bottom']).toBeUndefined();

    rerender(<AiAgentLeftPanel items={items} activeKey="history" />);
    expect(zone?.dataset['open']).toBe('true');
    expect(rail?.dataset['active']).toBeUndefined();
    expect(section?.dataset['active']).toBe('true');
    expect(
      closest(screen.getByText('контент истории'), styles.sectionContent),
    ).not.toBeNull();
    expect(
      closest(screen.getByText('История'), styles.sectionTitle),
    ).not.toBeNull();

    [zone, rail, section].forEach((el) => el && expectNoServiceAttrs(el));
  });
});
