import React from 'react';
import type { Decorator } from '@storybook/react-vite';
import styled, { createGlobalStyle } from 'styled-components';
import { GlobalStyle } from '../../ui-kit/src/styles';
import type { GlobalStyleTheme } from '../../ui-kit/src/styles/DefaultGlobalStyle';
import { ViewContainer } from '@salutejs/sdds-finai/css';
import { BreakpointProvider } from '../../ui-kit/src/utils';

// @ts-ignore
import styles from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';

const DocumentStyle = createGlobalStyle`
    html:root {
        min-height: 100vh;
        background-color: var(--background-primary);
    }
    .sbdocs-preview {
      & .docs-story > div {
        background-color: var(--background-primary);
      }
    }
`;
const ResetCss = createGlobalStyle`
  * {
    box-sizing: border-box;
  }
`;

export const FINAI_THEMES = {
  LIGHT_THEME: 'FinAI:light',
  DARK_THEME: 'FinAI:dark',
  BOTH_THEMES: 'FinAI:both',
  HC_LIGHT_THEME: 'FinAI HC:light',
  HC_DARK_THEME: 'FinAI HC:dark',
  BETA_LIGHT_THEME: 'FinAI Beta:light',
  BETA_DARK_THEME: 'FinAI Beta:dark',
} as const;
type FinAIThemes = typeof FINAI_THEMES;
type FinAIThemeKey = keyof FinAIThemes;
export type FinAIThemeValue = FinAIThemes[keyof FinAIThemes];

const globalStylesThemeMapper: Record<
  Exclude<FinAIThemeValue, typeof FINAI_THEMES.BOTH_THEMES>,
  GlobalStyleTheme
> = {
  [FINAI_THEMES.LIGHT_THEME]: 'light',
  [FINAI_THEMES.DARK_THEME]: 'dark',
  [FINAI_THEMES.HC_LIGHT_THEME]: 'highContrastLight',
  [FINAI_THEMES.HC_DARK_THEME]: 'highContrastDark',
  [FINAI_THEMES.BETA_LIGHT_THEME]: 'betaCoreLight',
  [FINAI_THEMES.BETA_DARK_THEME]: 'betaCoreDark',
};

const Flex = styled.div({
  padding: '2rem',
  backgroundColor: 'var(--background-primary)',
});

const ConstantStyles = () => (
  <>
    <ResetCss />
    <DocumentStyle />
  </>
);

export const withTheme: Decorator = (Story, context) => {
  // parameters.forcedTheme — фиксированная тема КОНКРЕТНОЙ стори (например,
  // скриншот-тесты состояний цветов по тёмной/контрастной теме). Перебивает
  // глобальный тулбар; в Storybook 8.1 story-level globals ещё нет.
  const theme = (context.parameters.forcedTheme ??
    context.globals.theme) as FinAIThemeValue;
  if (theme === FINAI_THEMES.BOTH_THEMES) {
    return (
      <BreakpointProvider>
        <ConstantStyles />
        <Flex className={`styles-light-container ${styles.light}`}>
          <ViewContainer view="onLight">
            <Story {...context} />
          </ViewContainer>
        </Flex>
        <Flex className={`styles-dark-container ${styles.dark}`}>
          <ViewContainer view="onDark">
            <Story {...context} />
          </ViewContainer>
        </Flex>
      </BreakpointProvider>
    );
  }

  const themeType = globalStylesThemeMapper[theme];

  return (
    <BreakpointProvider>
      <ConstantStyles />
      <GlobalStyle theme={themeType} />
      <Story {...context} />
    </BreakpointProvider>
  );
};

export const globalTypeTheme = {
  description: 'Global theme for components',
  defaultValue: FINAI_THEMES.LIGHT_THEME,
  toolbar: {
    icon: 'mirror',
    title: 'Theme',
    items: [
      FINAI_THEMES.LIGHT_THEME,
      FINAI_THEMES.DARK_THEME,
      FINAI_THEMES.HC_LIGHT_THEME,
      FINAI_THEMES.HC_DARK_THEME,
      FINAI_THEMES.BETA_LIGHT_THEME,
      FINAI_THEMES.BETA_DARK_THEME,
      FINAI_THEMES.BOTH_THEMES,
    ],
    dynamicTitle: true,
  },
};
