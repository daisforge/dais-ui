import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { Image } from '@ui-kit/components/Image';
import { PAGE_ALERT_HEIGHT_VAR } from '@ui-kit/constants/pageAlert';
import {
  IconAttentionTriangleFill,
  IconCloseCircleFill,
  IconDoneCircleFill,
  IconInfoCircleFill,
} from '@ui-kit/icons';
import {
  textAccent,
  textNegative,
  textPositive,
  textWarning,
} from '@ui-kit/tokens';
import React, { act, createRef, ReactElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { cls } from './classNames';
import { PAGE_ALERT_OPENED_HEIGHT } from './constants';
import { PageAlert } from './PageAlert';
import styles from './PageAlert.module.css';
import type { PageAlertView } from './types';

afterEach(cleanup);

// Импорт CSS-модуля в тестах подменён и стили в jsdom не попадают, поэтому
// объявления корня читаются из исходника
const readRule = (selector: string) => {
  const css = readFileSync(
    join(import.meta.dirname, 'PageAlert.module.css'),
    'utf8',
  );
  const start = css.indexOf(`\n${selector} {`);
  if (start < 0) throw new Error(`Нет правила ${selector}`);
  return css.slice(start, css.indexOf('\n}', start));
};

const readRootRule = () => readRule('.root');

const renderMarkup = (element: ReactElement) => {
  const { container, unmount } = render(element);
  const markup = container.innerHTML;
  unmount();
  return markup;
};

describe('PageAlert', () => {
  it.each<[Exclude<PageAlertView, 'custom' | 'newYear'>, ReactElement]>([
    ['info', <IconInfoCircleFill key="info" size="s" color={textAccent} />],
    [
      'positive',
      <IconDoneCircleFill key="positive" size="s" color={textPositive} />,
    ],
    [
      'negative',
      <IconCloseCircleFill key="negative" size="s" color={textNegative} />,
    ],
    [
      'warning',
      <IconAttentionTriangleFill key="warning" size="s" color={textWarning} />,
    ],
  ])('view="%s" показывает свою иконку', (view, expectedIcon) => {
    const expected = renderMarkup(expectedIcon);
    expect(expected).toContain('<svg');

    const { container } = render(<PageAlert view={view} title="Заголовок" />);

    expect(container.querySelector(`.${cls.icon}`)?.innerHTML).toBe(expected);
  });

  it('по умолчанию использует view="info"', () => {
    const expected = renderMarkup(
      <IconInfoCircleFill size="s" color={textAccent} />,
    );

    const { container } = render(<PageAlert title="Заголовок" />);

    expect(container.querySelector(`.${cls.icon}`)?.innerHTML).toBe(expected);
  });

  it('view="custom" не показывает иконку и рисует фон из URL в image', () => {
    const { container } = render(
      <PageAlert
        view="custom"
        title="Заголовок"
        image="/new-year.webp"
        imageClassName="winter-layer"
      />,
    );

    expect(container.querySelector(`.${cls.icon}`)).toBeNull();
    const image = container.querySelector<HTMLElement>(
      `.${cls.image} [role="img"]`,
    );
    expect(container.querySelector(`.${cls.image}.winter-layer`)).toBeTruthy();
    // jsdom в разных версиях пишет url() с кавычками и без.
    expect(image?.style.backgroundImage).toMatch(
      /^url\("?\/new-year\.webp"?\)$/,
    );
  });

  it('сохраняет пропсы Image и классы корня, слоя и переданного элемента', () => {
    const { container } = render(
      <PageAlert
        view="custom"
        title="Баннер"
        className="winter-alert"
        imageClassName="winter-layer"
        image={
          <Image
            base="img"
            src="/new-year.webp"
            srcSet="/retina.webp 2x"
            height="100%"
            className="winter-art"
            alt=""
          />
        }
      />,
    );

    const root = screen.getByRole('status');
    expect(root.classList.contains(cls.root)).toBe(true);
    expect(root.classList.contains('winter-alert')).toBe(true);
    const layer = container.querySelector(`.${cls.image}.winter-layer`);
    expect(layer?.getAttribute('aria-hidden')).toBe('true');
    expect(
      layer?.querySelector('.winter-art img')?.getAttribute('srcset'),
    ).toBe('/retina.webp 2x');
  });

  it('принимает свой элемент и убирает слой при очистке image', () => {
    const { container, rerender } = render(
      <PageAlert
        view="custom"
        title="Баннер"
        image={
          <picture>
            <img src="/bg.webp" alt="" />
          </picture>
        }
      />,
    );
    expect(
      container.querySelector(`.${cls.image} picture img`)?.getAttribute('src'),
    ).toBe('/bg.webp');
    rerender(<PageAlert view="custom" title="Баннер" />);
    expect(container.querySelector(`.${cls.image}`)).toBeNull();
  });

  it('массив в image рисует picture: source по media и запасной img', () => {
    const { container } = render(
      <PageAlert
        view="custom"
        title="Баннер"
        image={[
          { media: '(min-width: 1600px)', srcSet: '/wide.webp 2x' },
          { srcSet: '/narrow.webp 2x' },
        ]}
      />,
    );

    const picture = container.querySelector(`.${cls.image} picture`);
    const sources = picture?.querySelectorAll('source');
    expect(sources).toHaveLength(1);
    expect(sources?.[0]?.getAttribute('media')).toBe('(min-width: 1600px)');
    expect(sources?.[0]?.getAttribute('srcset')).toBe('/wide.webp 2x');
    const img = picture?.querySelector('img');
    expect(img?.getAttribute('srcset')).toBe('/narrow.webp 2x');
    expect(img?.getAttribute('alt')).toBe('');
  });

  it('без источника без media запасным берёт последний источник', () => {
    const { container } = render(
      <PageAlert
        view="custom"
        title="Баннер"
        image={[
          { media: '(min-width: 1600px)', srcSet: '/wide.webp' },
          { media: '(min-width: 960px)', srcSet: '/narrow.webp' },
        ]}
      />,
    );

    const picture = container.querySelector(`.${cls.image} picture`);
    expect(picture?.querySelectorAll('source')).toHaveLength(1);
    expect(picture?.querySelector('img')?.getAttribute('srcset')).toBe(
      '/narrow.webp',
    );
  });

  it('пустой массив в image не рисует слой фона', () => {
    const { container } = render(
      <PageAlert view="custom" title="Баннер" image={[]} />,
    );

    expect(container.querySelector(`.${cls.image}`)).toBeNull();
  });

  it('view="newYear" без иконки рисует встроенную иллюстрацию и игнорирует image', () => {
    const { container } = render(
      <PageAlert
        view="newYear"
        title="С Новым годом!"
        image="/custom.webp"
        imageClassName="winter-layer"
      />,
    );

    expect(container.querySelector(`.${cls.icon}`)).toBeNull();
    const layer = container.querySelector(`.${cls.image}.winter-layer`);
    expect(layer?.getAttribute('aria-hidden')).toBe('true');
    const source = layer?.querySelector('picture source');
    expect(source?.getAttribute('media')).toBe('(min-width: 1600px)');
    expect(source?.getAttribute('srcset')).toMatch(/new-year-1920.*\s2x$/);
    expect(layer?.querySelector('picture img')?.getAttribute('srcset')).toMatch(
      /new-year-1280.*\s2x$/,
    );
    expect(layer?.querySelector('[role="img"]')).toBeNull();
  });

  it('view="newYear" по умолчанию показывает поздравление, title его заменяет', () => {
    const { rerender } = render(<PageAlert view="newYear" />);
    expect(
      screen.getByText('Команда FinAI поздравляет вас с Новым годом!'),
    ).toBeTruthy();

    rerender(<PageAlert view="newYear" title="С праздником!" />);
    expect(screen.getByText('С праздником!')).toBeTruthy();
    expect(
      screen.queryByText('Команда FinAI поздравляет вас с Новым годом!'),
    ).toBeNull();
  });

  it('newYear по умолчанию рисует скрытый слой снега поверх иллюстрации', () => {
    const { container } = render(<PageAlert view="newYear" />);

    const snow = container.querySelector(`.${cls.snow}`);
    expect(snow?.getAttribute('aria-hidden')).toBe('true');
    expect(snow?.children).toHaveLength(3);
    // Снег идёт после фона: в одном слое z-index он ложится поверх иллюстрации.
    expect(snow?.previousElementSibling?.classList.contains(cls.image)).toBe(
      true,
    );
  });

  it('snow={false} и другие view — без снега', () => {
    const { container, rerender } = render(
      <PageAlert view="newYear" snow={false} />,
    );
    expect(container.querySelector(`.${cls.snow}`)).toBeNull();

    rerender(<PageAlert view="info" title="Заголовок" snow />);
    expect(container.querySelector(`.${cls.snow}`)).toBeNull();

    rerender(
      <PageAlert view="custom" title="Заголовок" image="/bg.webp" snow />,
    );
    expect(container.querySelector(`.${cls.snow}`)).toBeNull();
  });

  it('игнорирует image у статусных view', () => {
    const { container } = render(
      <PageAlert view="info" title="Заголовок" image="/bg.webp" />,
    );

    expect(container.querySelector(`.${cls.image}`)).toBeNull();
  });

  it('показывает только заголовок или только описание', () => {
    const { container, rerender } = render(<PageAlert title="Заголовок" />);
    expect(screen.getByText('Заголовок')).toBeTruthy();
    expect(container.querySelector(`.${cls.description}`)).toBeNull();

    rerender(<PageAlert description="Описание" />);
    expect(screen.getByText('Описание')).toBeTruthy();
    expect(container.querySelector(`.${cls.title}`)).toBeNull();
  });

  it('выводит 0 в обёртке заголовка и описания, пустые узлы пропускает', () => {
    const { container, rerender } = render(
      <PageAlert title={0} description={0} />,
    );
    expect(container.querySelector(`.${cls.title}`)?.textContent).toBe('0');
    expect(container.querySelector(`.${cls.description}`)?.textContent).toBe(
      '0',
    );

    rerender(<PageAlert title="Заголовок" description="" />);
    expect(container.querySelector(`.${cls.description}`)).toBeNull();
  });

  it('без onClose не показывает кнопку закрытия', () => {
    render(<PageAlert title="Заголовок" />);

    expect(screen.queryByRole('button', { name: 'Закрыть' })).toBeNull();
  });

  it('с onClose показывает кнопку и вызывает обработчик по клику', () => {
    const onClose = vi.fn();
    render(<PageAlert title="Заголовок" onClose={onClose} />);

    fireEvent.click(screen.getByRole('button', { name: 'Закрыть' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it.each<[PageAlertView, 'alert' | 'status']>([
    ['info', 'status'],
    ['positive', 'status'],
    ['custom', 'status'],
    ['newYear', 'status'],
    ['negative', 'alert'],
    ['warning', 'alert'],
  ])('view="%s" получает role="%s"', (view, role) => {
    render(<PageAlert view={view} title="Заголовок" />);

    expect(screen.getByRole(role)).toBeTruthy();
  });

  it('не сжимается во flex-колонке: высота совпадает с отступом под алерт', () => {
    const rootRule = readRootRule();

    expect(rootRule).toContain('flex-shrink: 0;');
    expect(rootRule).toContain(`height: ${PAGE_ALERT_OPENED_HEIGHT};`);
    // Во время анимации высоту задаёт переменная, которую ставит хук.
    expect(rootRule).toContain(`height: var(${PAGE_ALERT_HEIGHT_VAR});`);
  });

  it('части получают классы модуля и публичные классы', () => {
    const { container } = render(
      <PageAlert
        title="Заголовок"
        description="Описание"
        onClose={vi.fn()}
        className="custom-alert"
      />,
    );

    const parts = [
      'root',
      'content',
      'icon',
      'texts',
      'title',
      'description',
      'close',
    ] as const;
    parts.forEach((part) => {
      const element = container.querySelector(`.${cls[part]}`);
      expect(element?.classList.contains(styles[part])).toBe(true);
    });
    expect(screen.getByRole('status').classList.contains('custom-alert')).toBe(
      true,
    );
  });

  it('view и кнопка закрытия задают data-атрибуты корня и контента', () => {
    const { container, rerender } = render(
      <PageAlert view="warning" title="Заголовок" />,
    );
    const root = screen.getByRole('alert');
    const content = container.querySelector<HTMLElement>(`.${cls.content}`);

    expect(root.dataset['view']).toBe('warning');
    expect(root.hasAttribute('data-has-close')).toBe(false);
    expect(content?.hasAttribute('data-has-close')).toBe(false);
    expect(root.hasAttribute('data-animating')).toBe(false);

    rerender(<PageAlert view="warning" title="Заголовок" onClose={vi.fn()} />);

    expect(root.hasAttribute('data-has-close')).toBe(true);
    expect(content?.hasAttribute('data-has-close')).toBe(true);
  });

  it('служебные пропсы не попадают в DOM', () => {
    render(
      <PageAlert
        view="newYear"
        opened
        snow
        image="/bg.webp"
        imageClassName="winter-layer"
        onClose={vi.fn()}
      />,
    );

    const names = screen.getByRole('status').getAttributeNames();
    expect(names.filter((name) => !name.startsWith('data-')).sort()).toEqual([
      'class',
      'role',
    ]);
    ['opened', 'snow', 'image', 'imageclassname', 'view'].forEach((name) =>
      expect(names).not.toContain(name),
    );
  });

  it('слои фона, иллюстрации и снега получают классы модуля', () => {
    const { container } = render(<PageAlert view="newYear" />);

    expect(
      container
        .querySelector(`.${cls.image}`)
        ?.classList.contains(styles.image),
    ).toBe(true);
    const picture = container.querySelector<HTMLElement>(
      `.${cls.image} picture`,
    );
    expect(picture?.classList.contains(styles.picture)).toBe(true);
    expect(picture?.dataset['view']).toBe('newYear');
    const snow = container.querySelector(`.${cls.snow}`);
    expect(snow?.classList.contains(styles.snow)).toBe(true);
    const layers = Array.from(snow?.children ?? []) as HTMLElement[];
    expect(layers.map((layer) => layer.dataset['layer'])).toEqual([
      'far',
      'middle',
      'near',
    ]);
    layers.forEach((layer) =>
      expect(layer.classList.contains(styles.snowLayer)).toBe(true),
    );
  });

  it('иллюстрация custom из массива помечена своим view', () => {
    const { container } = render(
      <PageAlert
        view="custom"
        title="Баннер"
        image={[{ srcSet: '/bg.webp' }]}
      />,
    );

    const picture = container.querySelector<HTMLElement>(
      `.${cls.image} picture`,
    );
    expect(picture?.dataset['view']).toBe('custom');
  });

  it('заголовок и описание делят строку поровну и отдают остаток соседу', () => {
    const { container } = render(
      <PageAlert title="Заголовок" description="Описание" />,
    );

    expect(
      container
        .querySelector(`.${cls.texts}`)
        ?.classList.contains(styles.texts),
    ).toBe(true);
    // Колонки сетки растут от нуля поровну и не шире своего текста: длинное
    // описание не сжимает заголовок, а короткий текст виден целиком.
    const textsRule = readRule('.texts');
    expect(textsRule).toContain('display: grid;');
    expect(textsRule).toContain('grid-auto-flow: column;');
    expect(textsRule).toContain('grid-auto-columns: minmax(0, max-content);');
  });

  it('передаёт ref и HTML-атрибуты корню, role можно переопределить', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <PageAlert
        ref={ref}
        id="page-alert"
        className="custom-alert"
        role="region"
        title="Заголовок"
      />,
    );

    expect(ref.current).toBe(screen.getByRole('region'));
    expect(ref.current?.id).toBe('page-alert');
    expect(ref.current?.classList.contains('custom-alert')).toBe(true);
    expect(ref.current?.classList.contains(cls.root)).toBe(true);
  });

  it('ограничивает ширину тултипа у обрезанного текста шириной окна', async () => {
    const longText = 'Сервис будет недоступен '.repeat(12).trim();
    // jsdom не считает ширины: текст «шире» контейнера — значит, обрезан.
    vi.spyOn(document, 'createRange').mockReturnValue({
      selectNodeContents: vi.fn(),
      detach: vi.fn(),
      getBoundingClientRect: () => ({ width: 2000 }),
    } as unknown as Range);
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
      width: 300,
    } as DOMRect);
    // Tooltip из sdds-finai читает медиа-запросы, в jsdom их нет.
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    vi.useFakeTimers();
    try {
      render(<PageAlert title="Заголовок" description={longText} />);
      const target = screen
        .getByText(longText)
        .closest(`.${cls.description} > div`);
      if (!target) throw new Error('Нет обёртки описания');
      fireEvent.mouseEnter(target);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(600);
      });

      const tooltip = screen.getAllByText(longText).at(-1);
      if (!tooltip) throw new Error('Тултип не открылся');
      expect(tooltip.closest('[role="tooltip"]')).toBeTruthy();
      // Атом css-сборки передаёт maxWidth переменной в инлайн-стиле, а само
      // правило max-width лежит в CSS атома, которого в jsdom нет
      const inlineValues = Array.from(tooltip.style).map((name) =>
        tooltip.style.getPropertyValue(name),
      );
      expect(inlineValues).toContain('min(320px, calc(100vw - 24px))');
    } finally {
      cleanup();
      vi.useRealTimers();
      vi.restoreAllMocks();
      vi.unstubAllGlobals();
    }
  });
});

describe('PageAlert с opened', () => {
  const VAR = '--global-page-alert-height';
  const rootHeight = () => document.documentElement.style.getPropertyValue(VAR);

  type FakeAnimation = Pick<Animation, 'cancel'> & {
    onfinish: (() => void) | null;
    oncancel: (() => void) | null;
  };

  const mockAnimate = () => {
    const animations: FakeAnimation[] = [];
    const animate = vi.fn(() => {
      const animation: FakeAnimation = {
        onfinish: null,
        oncancel: null,
        cancel: vi.fn(),
      };
      animations.push(animation);
      return animation;
    });
    Object.defineProperty(document.documentElement, 'animate', {
      configurable: true,
      value: animate,
    });
    // Без регистрации переменной алерт не анимируется, в jsdom её нет.
    vi.stubGlobal('CSS', { ...globalThis.CSS, registerProperty: vi.fn() });
    return { animate, animations };
  };

  afterEach(() => {
    // Упавший тест не должен оставлять заглушки следующим.
    vi.unstubAllGlobals();
    Reflect.deleteProperty(document.documentElement, 'animate');
    document.documentElement.removeAttribute('style');
    document.body.removeAttribute('style');
  });

  it('без opened не задаёт переменную на html', () => {
    render(<PageAlert title="Заголовок" />);

    expect(rootHeight()).toBe('');
  });

  it('открытый задаёт 48px, закрытый — 0px и убирает алерт', () => {
    const { rerender } = render(<PageAlert opened title="Заголовок" />);
    expect(rootHeight()).toBe('48px');
    expect(screen.getByRole('status')).toBeTruthy();

    rerender(<PageAlert opened={false} title="Заголовок" />);
    expect(rootHeight()).toBe('0px');
    expect(screen.queryByRole('status')).toBeNull();

    rerender(<PageAlert opened title="Заголовок" />);
    expect(rootHeight()).toBe('48px');
    expect(screen.getByRole('status')).toBeTruthy();
  });

  it('перезапись style у body не стирает переменную открытого алерта', () => {
    render(<PageAlert opened title="Заголовок" />);

    // Так приложения ставят тему или блокируют прокрутку.
    document.body.setAttribute('style', 'overflow: hidden');

    expect(rootHeight()).toBe('48px');
    expect(document.body.style.getPropertyValue(VAR)).toBe('');
  });

  it('возвращает переменную, если style у html переписали целиком', async () => {
    const { rerender } = render(<PageAlert opened title="Заголовок" />);

    document.documentElement.setAttribute('style', 'color-scheme: dark');
    expect(rootHeight()).toBe('');
    await waitFor(() => expect(rootHeight()).toBe('48px'));

    rerender(<PageAlert opened={false} title="Заголовок" />);
    document.documentElement.removeAttribute('style');
    await waitFor(() => expect(rootHeight()).toBe('0px'));
  });

  it('без opened и после размонтирования переменную не возвращает', async () => {
    // Обзервер срабатывает микрозадачей: ждём дольше неё.
    const tick = () =>
      new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
      });
    const { rerender, unmount } = render(
      <PageAlert opened title="Заголовок" />,
    );
    const setProperty = vi.spyOn(CSSStyleDeclaration.prototype, 'setProperty');

    rerender(<PageAlert title="Заголовок" />);
    document.documentElement.setAttribute('style', 'color-scheme: dark');
    await tick();
    expect(setProperty).not.toHaveBeenCalledWith(VAR, expect.anything());

    rerender(<PageAlert opened title="Заголовок" />);
    setProperty.mockClear();
    unmount();
    document.documentElement.removeAttribute('style');
    await tick();
    expect(setProperty).not.toHaveBeenCalledWith(VAR, expect.anything());
    expect(rootHeight()).toBe('');
    setProperty.mockRestore();
  });

  it('opened={false} при монтировании ничего не рендерит', () => {
    const { container } = render(
      <PageAlert opened={false} title="Заголовок" />,
    );

    expect(container.innerHTML).toBe('');
    expect(rootHeight()).toBe('0px');
  });

  it('первый показ без анимации, при размонтировании убирает переменную', () => {
    const { animate } = mockAnimate();
    const { unmount } = render(<PageAlert opened title="Заголовок" />);

    expect(animate).not.toHaveBeenCalled();
    unmount();
    expect(rootHeight()).toBe('');
  });

  it('закрытие анимирует переменную и убирает алерт после анимации', () => {
    const { animate, animations } = mockAnimate();
    const { rerender } = render(<PageAlert opened title="Заголовок" />);

    rerender(<PageAlert opened={false} title="Заголовок" />);

    expect(animate).toHaveBeenCalledWith(
      [{ [VAR]: '48px' }, { [VAR]: '0px' }],
      expect.objectContaining({ duration: 300 }),
    );
    expect(rootHeight()).toBe('0px');
    expect(screen.getByRole('status')).toBeTruthy();

    act(() => animations[0]?.onfinish?.());
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('во время анимации корень помечен data-animating', () => {
    const { animations } = mockAnimate();
    const { rerender } = render(<PageAlert opened title="Заголовок" />);
    expect(screen.getByRole('status').hasAttribute('data-animating')).toBe(
      false,
    );

    rerender(<PageAlert opened={false} title="Заголовок" />);
    expect(screen.getByRole('status').hasAttribute('data-animating')).toBe(
      true,
    );

    rerender(<PageAlert opened title="Заголовок" />);
    act(() => animations[1]?.onfinish?.());
    expect(screen.getByRole('status').hasAttribute('data-animating')).toBe(
      false,
    );
  });

  it('открытие анимирует переменную от 0px до 48px', () => {
    const { animate } = mockAnimate();
    const { rerender } = render(<PageAlert opened={false} title="Заголовок" />);

    rerender(<PageAlert opened title="Заголовок" />);

    expect(screen.getByRole('status')).toBeTruthy();
    expect(animate).toHaveBeenCalledWith(
      [{ [VAR]: '0px' }, { [VAR]: '48px' }],
      expect.objectContaining({ duration: 300 }),
    );
    expect(rootHeight()).toBe('48px');
  });

  it('повторное открытие во время закрытия отменяет анимацию и оставляет алерт', () => {
    const { animations } = mockAnimate();
    const { rerender } = render(<PageAlert opened title="Заголовок" />);

    rerender(<PageAlert opened={false} title="Заголовок" />);
    rerender(<PageAlert opened title="Заголовок" />);

    expect(animations[0]?.cancel).toHaveBeenCalled();
    act(() => animations[1]?.onfinish?.());
    expect(screen.getByRole('status')).toBeTruthy();
    expect(rootHeight()).toBe('48px');
  });

  it('при prefers-reduced-motion закрывает сразу', () => {
    const { animate } = mockAnimate();
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: true })),
    );
    const { rerender } = render(<PageAlert opened title="Заголовок" />);

    rerender(<PageAlert opened={false} title="Заголовок" />);

    expect(animate).not.toHaveBeenCalled();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('без CSS.registerProperty закрывает и открывает сразу', () => {
    const { animate } = mockAnimate();
    vi.stubGlobal('CSS', undefined);
    const { rerender } = render(<PageAlert opened title="Заголовок" />);

    rerender(<PageAlert opened={false} title="Заголовок" />);
    expect(screen.queryByRole('status')).toBeNull();
    expect(rootHeight()).toBe('0px');

    rerender(<PageAlert opened title="Заголовок" />);
    expect(animate).not.toHaveBeenCalled();
    expect(rootHeight()).toBe('48px');
  });

  it('во время закрытия крестик не вызывает onClose повторно', () => {
    mockAnimate();
    const onClose = vi.fn();
    function Controlled() {
      const [opened, setOpened] = React.useState(true);
      return (
        <PageAlert
          opened={opened}
          title="Заголовок"
          onClose={() => {
            onClose();
            setOpened(false);
          }}
        />
      );
    }
    render(<Controlled />);
    const close = screen.getByRole('button', { name: 'Закрыть' });

    fireEvent.click(close);
    fireEvent.click(close);

    // Анимация закрытия ещё идёт: алерт в DOM, но обработчик был один раз.
    expect(screen.getByRole('status')).toBeTruthy();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('внешняя отмена анимации закрытия убирает алерт', () => {
    const { animations } = mockAnimate();
    const { rerender } = render(<PageAlert opened title="Заголовок" />);
    rerender(<PageAlert opened={false} title="Заголовок" />);

    act(() => animations[0]?.oncancel?.());

    expect(screen.queryByRole('status')).toBeNull();
    expect(rootHeight()).toBe('0px');
  });

  it('отмена старой анимации при повторном открытии не скрывает алерт', () => {
    const { animations } = mockAnimate();
    const { rerender } = render(<PageAlert opened title="Заголовок" />);
    rerender(<PageAlert opened={false} title="Заголовок" />);
    rerender(<PageAlert opened title="Заголовок" />);

    // Событие cancel отменённой нами анимации приходит позже.
    act(() => animations[0]?.oncancel?.());
    act(() => animations[0]?.onfinish?.());

    expect(screen.getByRole('status')).toBeTruthy();
    expect(rootHeight()).toBe('48px');
  });

  it('после закрытия без opened алерт снова рендерится, переменная снята', () => {
    const { rerender } = render(<PageAlert opened={false} title="Заголовок" />);
    expect(screen.queryByRole('status')).toBeNull();

    rerender(<PageAlert title="Заголовок" />);

    expect(screen.getByRole('status')).toBeTruthy();
    expect(rootHeight()).toBe('');
  });

  it('открытый без opened снимает переменную и анимацию', () => {
    const { animations } = mockAnimate();
    const { rerender } = render(<PageAlert opened title="Заголовок" />);
    rerender(<PageAlert opened={false} title="Заголовок" />);

    rerender(<PageAlert title="Заголовок" />);

    expect(animations[0]?.cancel).toHaveBeenCalled();
    expect(rootHeight()).toBe('');
    expect(screen.getByRole('status')).toBeTruthy();
  });
});
