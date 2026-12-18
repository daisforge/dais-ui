import { getCustomScrollbar } from '@ui-kit/mixins';
import { mCls } from '@ui-kit/utils';
import { ComponentProps, useEffect } from 'react';
import styled, { createGlobalStyle, css } from 'styled-components';

import {
  compatible_typo_theme,
  sdds_finai__dark,
  sdds_finai__light,
  sdds_finai_beta_core__dark,
  sdds_finai_beta_core__light,
  sdds_finai_high_contrast__dark,
  sdds_finai_high_contrast__light,
  standard_typo_theme,
} from '../themes';
import { generateNotificationViewStyles } from './notificationClassNames';
import { TOOLTIP_FULL_WIDTH_CLASS } from './tooltipClassNames';

const StandardTypoTheme = createGlobalStyle(standard_typo_theme);
const CompatibleTypoTheme = createGlobalStyle(compatible_typo_theme);

const SDDSTheme = createGlobalStyle(sdds_finai__light);
const GlobalScrollbarLightStyles = createGlobalStyle`
  * {
    ${() => getCustomScrollbar({ theme: 'light' })}
  }
`;
const GlobalScrollbarDarkStyles = createGlobalStyle`
  * {
    ${() => getCustomScrollbar({ theme: 'dark' })}
  }
`;
const GlobalNotificationStyles = createGlobalStyle`
  * {
    ${() => generateNotificationViewStyles()}
  }
`;
/**
 * @deprecated Внутренний экспорт, будет удалён в следующей major-версии.
 */
export const testGlobalPopoverStylesMixin = css`
  .popover-wrapper:has(> .${TOOLTIP_FULL_WIDTH_CLASS}) {
    width: 100%;
  }
`;

// FIXME: ожидаем переработки компонента Tooltip от атомарной библиотеки
// Нет никакой возможности добраться до popover-wrapper, пока такой fix
/**
 * @deprecated Эти стили уже подключают `GlobalStyle`, `DarkGlobalStyle` и
 * `TestGlobalIsolatedStyleWithReplace` — отдельно не нужен. Будет удалён в
 * следующей major-версии.
 */
export const GlobalPopoverStyles = createGlobalStyle`
  ${testGlobalPopoverStylesMixin}
`;

const DarkSDDSTheme = createGlobalStyle(sdds_finai__dark);
const HCLightSDDSTheme = createGlobalStyle(sdds_finai_high_contrast__light);
const HCDarkSDDSTheme = createGlobalStyle(sdds_finai_high_contrast__dark);
const BetaCoreLightSDDSTheme = createGlobalStyle(sdds_finai_beta_core__light);
const BetaCoreDarkSDDSTheme = createGlobalStyle(sdds_finai_beta_core__dark);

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
      <GlobalPopoverStyles />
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
      <GlobalPopoverStyles />
      <GlobalNotificationStyles />
    </>
  );
};

type ScopedThemeProps = {
  $theme: GlobalStyleTheme;
  $scopeSelector: string;
};

/*
 * Тип компонента создаём один раз на уровне модуля, а не в рендере.
 * Раньше createGlobalStyle звался внутри useMemo во время рендера, а его
 * внутренняя dev-проверка в styled-components дёргает скрытый useRef. Когда
 * useMemo пропускал пересчёт (те же props), этот хук исчезал из
 * последовательности и React падал с "Rendered fewer hooks than expected".
 * Теперь динамические только значения стилей (через props), а тип компонента
 * стабильный.
 */
const ScopedTheme = createGlobalStyle<ScopedThemeProps>`
  ${({ $theme, $scopeSelector }) =>
    $scopeSelector ? scopeTheme(sddsThemeMap[$theme], $scopeSelector) : ''}
`;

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
      <ScopedTheme $theme={theme} $scopeSelector={scopeSelector} />
      {isLightBase ? (
        <GlobalScrollbarLightStyles />
      ) : (
        <GlobalScrollbarDarkStyles />
      )}
      <GlobalPopoverStyles />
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
