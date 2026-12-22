import { getCustomScrollbar } from '@ui-kit/mixins';
import { mCls } from '@ui-kit/utils';
import { ComponentProps, useEffect } from 'react';
import styled, { createGlobalStyle, css } from 'styled-components';

import {
  sdds_finai__dark,
  sdds_finai__light,
  sdds_finai_beta_core__dark,
  sdds_finai_beta_core__light,
  sdds_finai_high_contrast__dark,
  sdds_finai_high_contrast__light,
} from '../themes';
import { createGlobalCss } from './createGlobalCss';
import {
  compatibleTypoCss,
  globalScrollbarCss,
  popoverCss,
  standardTypoCss,
} from './globalStyleCss';
import {
  generateNotificationViewStyles,
  notificationViewCss,
} from './notificationClassNames';
import { TOOLTIP_FULL_WIDTH_CLASS } from './tooltipClassNames';

/*
 * Глобальные стили вставляет createGlobalCss, а не createGlobalStyle:
 * styled-components для них больше не нужен. На styled-components остались
 * только устаревшие экспорты ниже — они живут до major-версии.
 */

/** Строит CSS при первом рендере и дальше отдаёт готовую строку */
const once = (build: () => string) => {
  let css: string | undefined;
  return () => {
    css ??= build();
    return css;
  };
};

const StandardTypoTheme = createGlobalCss(
  once(standardTypoCss),
  'StandardTypoTheme',
);
const CompatibleTypoTheme = createGlobalCss(
  once(compatibleTypoCss),
  'CompatibleTypoTheme',
);

const SDDSTheme = createGlobalCss(
  once(() => sdds_finai__light.join('')),
  'SDDSTheme',
);
const GlobalScrollbarLightStyles = createGlobalCss(
  globalScrollbarCss('light'),
  'GlobalScrollbarLightStyles',
);
const GlobalScrollbarDarkStyles = createGlobalCss(
  globalScrollbarCss('dark'),
  'GlobalScrollbarDarkStyles',
);
const GlobalNotificationStyles = createGlobalCss(
  notificationViewCss('*'),
  'GlobalNotificationStyles',
);
const GlobalPopoverCss = createGlobalCss(popoverCss, 'GlobalPopoverCss');

/**
 * @deprecated Внутренний экспорт, будет удалён в следующей major-версии.
 */
export const testGlobalPopoverStylesMixin = css`
  .popover-wrapper:has(> .${TOOLTIP_FULL_WIDTH_CLASS}) {
    width: 100%;
  }
`;

/**
 * @deprecated Эти стили уже подключают `GlobalStyle`, `DarkGlobalStyle` и
 * `TestGlobalIsolatedStyleWithReplace` — отдельно не нужен. Будет удалён в
 * следующей major-версии.
 */
export const GlobalPopoverStyles = createGlobalStyle`
  ${testGlobalPopoverStylesMixin}
`;

const DarkSDDSTheme = createGlobalCss(
  once(() => sdds_finai__dark.join('')),
  'DarkSDDSTheme',
);
const HCLightSDDSTheme = createGlobalCss(
  once(() => sdds_finai_high_contrast__light.join('')),
  'HCLightSDDSTheme',
);
const HCDarkSDDSTheme = createGlobalCss(
  once(() => sdds_finai_high_contrast__dark.join('')),
  'HCDarkSDDSTheme',
);
const BetaCoreLightSDDSTheme = createGlobalCss(
  once(() => sdds_finai_beta_core__light.join('')),
  'BetaCoreLightSDDSTheme',
);
const BetaCoreDarkSDDSTheme = createGlobalCss(
  once(() => sdds_finai_beta_core__dark.join('')),
  'BetaCoreDarkSDDSTheme',
);

export const DarkGlobalStyle = () => {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    return () => {
      document.documentElement.removeAttribute('data-theme');
    };
  }, []);
  return (
    <>
      <StandardTypoTheme />
      <CompatibleTypoTheme />
      <DarkSDDSTheme />
      <GlobalScrollbarDarkStyles />
      <GlobalPopoverCss />
    </>
  );
};

export function scopeTheme(
  themeTokens: TemplateStringsArray,
  selector: string,
) {
  return themeTokens.join('\n').replace(/:root/g, selector);
}

const sddsThemeMap = {
  light: sdds_finai__light,
  dark: sdds_finai__dark,
  highContrastLight: sdds_finai_high_contrast__light,
  highContrastDark: sdds_finai_high_contrast__dark,
  betaCoreLight: sdds_finai_beta_core__light,
  betaCoreDark: sdds_finai_beta_core__dark,
} as const;

const sddsThemeCompMap = {
  light: SDDSTheme,
  dark: DarkSDDSTheme,
  highContrastLight: HCLightSDDSTheme,
  highContrastDark: HCDarkSDDSTheme,
  betaCoreLight: BetaCoreLightSDDSTheme,
  betaCoreDark: BetaCoreDarkSDDSTheme,
} as const;

// const sddsThemeModuleCssMap = {
//   light: theme_module_css.light,
//   dark: theme_module_css.dark,
//   highContrastLight: theme_high_contrast_module_css.light,
//   highContrastDark: theme_high_contrast_module_css.dark,
// } as const;

export type GlobalStyleTheme = keyof typeof sddsThemeMap;

export const GlobalStyle = ({
  theme = 'light',
}: {
  theme?: GlobalStyleTheme;
}) => {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const ActiveSDDSTheme = sddsThemeCompMap[theme];
  const isLightBase =
    theme === 'light' ||
    theme === 'highContrastLight' ||
    theme === 'betaCoreLight';

  return (
    <>
      <StandardTypoTheme />
      <CompatibleTypoTheme />
      <ActiveSDDSTheme />
      {isLightBase ? (
        <GlobalScrollbarLightStyles />
      ) : (
        <GlobalScrollbarDarkStyles />
      )}
      <GlobalPopoverCss />
      <GlobalNotificationStyles />
    </>
  );
};

type ScopedThemeProps = {
  theme: GlobalStyleTheme;
  scopeSelector: string;
};

/*
 * Компонент создаём один раз на уровне модуля, а не в рендере: от пропсов
 * зависит только строка CSS, а место темы среди глобальных стилей постоянное.
 */
const ScopedTheme = createGlobalCss<ScopedThemeProps>(
  ({ theme, scopeSelector }) =>
    scopeSelector ? scopeTheme(sddsThemeMap[theme], scopeSelector) : '',
  'ScopedTheme',
);

export const TestGlobalIsolatedStyleWithReplace = ({
  theme = 'light',
  scopeSelector,
}: {
  theme?: GlobalStyleTheme;
  /**
   * Селектор для скоупинга темы.
   * @example ".rootContainerOfMicroFront"
   */
  scopeSelector: string;
}) => {
  const isLightBase =
    theme === 'light' ||
    theme === 'highContrastLight' ||
    theme === 'betaCoreLight';

  return (
    <>
      <ScopedTheme theme={theme} scopeSelector={scopeSelector} />
      {isLightBase ? (
        <GlobalScrollbarLightStyles />
      ) : (
        <GlobalScrollbarDarkStyles />
      )}
      <GlobalPopoverCss />
      <GlobalNotificationStyles />
    </>
  );
};

/**
 * @deprecated Внутренний экспорт, будет удалён в следующей major-версии.
 */
export const styledTestRootIsolatedThemeProviderLayoutMixin = ({
  isLightBase,
  theme,
}: {
  isLightBase: boolean;
  theme: keyof typeof sddsThemeMap;
}) => css`
  ${scopeTheme(sddsThemeMap[theme], '&')}
  ${getCustomScrollbar({ theme: isLightBase ? 'light' : 'dark' })}
  ${testGlobalPopoverStylesMixin}
  ${generateNotificationViewStyles()}
`;

/**
 * @deprecated Внутренний экспорт, будет удалён в следующей major-версии.
 */
export const StyledTestRootIsolatedThemeProviderLayout = styled.div<{
  isLightBase: boolean;
  activeTheme: GlobalStyleTheme;
}>`
  ${({ isLightBase, activeTheme }) =>
    styledTestRootIsolatedThemeProviderLayoutMixin({
      isLightBase,
      theme: activeTheme,
    })}
`;

/**
 * Экспериментальная обёртка: тема, скроллбар и стили поповеров и уведомлений
 * действуют только внутри её div.
 *
 * @deprecated Для темы в части страницы используйте
 * `TestGlobalIsolatedStyleWithReplace` со `scopeSelector` своего корня. Будет
 * удалён в следующей major-версии.
 */
export const TestRootIsolatedThemeProviderLayout = ({
  theme = 'light',
  className,
  children,
  ...props
}: {
  theme?: GlobalStyleTheme;
} & ComponentProps<'div'>) => {
  const isLightBase =
    theme === 'light' ||
    theme === 'highContrastLight' ||
    theme === 'betaCoreLight';

  return (
    <StyledTestRootIsolatedThemeProviderLayout
      className={mCls('TestRootIsolatedThemeProviderLayout', className)}
      {...(props as ComponentProps<
        typeof StyledTestRootIsolatedThemeProviderLayout
      >)}
      isLightBase={isLightBase}
      activeTheme={theme}
    >
      {children}
    </StyledTestRootIsolatedThemeProviderLayout>
  );
};
