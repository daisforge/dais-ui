import React from 'react';
import { renderToString } from 'react-dom/server';
import { createGlobalStyle, ServerStyleSheet } from 'styled-components';
import { getCustomScrollbar } from '/path/to/repo/packages/ui-kit/src/mixins/scrollbar/mixin';
import * as themes from '/path/to/repo/packages/ui-kit/src/themes';
import { compatibleTypoCss, globalScrollbarCss, popoverCss, standardTypoCss } from '/path/to/repo/packages/ui-kit/src/styles/globalStyleCss';
import { generateNotificationViewStyles, notificationViewCss } from '/path/to/repo/packages/ui-kit/src/styles/notificationClassNames';
const scopeTheme = (t: any, s: string) => t.join('\n').replace(/:root/g, s);

const renderedCss = (Global: any, props: any = {}) => {
  const sheet = new ServerStyleSheet();
  renderToString(sheet.collectStyles(<Global {...props} />));
  return sheet.getStyleTags().replace(/<\/?style[^>]*>/g, '').replace(/data-styled\.g\d+\[id="[^"]+"\]\{content:"[^"]*"\}/g, '').replace(/\/\*!sc\*\//g, '').trim();
};
export const pairs: Record<string, { before: string; after: string }> = {
  standardTypo: { before: renderedCss(createGlobalStyle(themes.standard_typo_theme as any)), after: standardTypoCss() },
  compatibleTypo: { before: renderedCss(createGlobalStyle(themes.compatible_typo_theme as any)), after: compatibleTypoCss() },
  scrollLight: { before: renderedCss(createGlobalStyle`* { ${() => getCustomScrollbar({ theme: 'light' })} }`), after: globalScrollbarCss('light') },
  scrollDark: { before: renderedCss(createGlobalStyle`* { ${() => getCustomScrollbar({ theme: 'dark' })} }`), after: globalScrollbarCss('dark') },
  notif: { before: renderedCss(createGlobalStyle`* { ${() => generateNotificationViewStyles()} }`), after: notificationViewCss('*') },
  popover: { before: '', after: popoverCss },
};
for (const k of ['sdds_finai__light','sdds_finai__dark','sdds_finai_high_contrast__light','sdds_finai_high_contrast__dark','sdds_finai_beta_core__light','sdds_finai_beta_core__dark'] as const) {
  pairs[k] = { before: renderedCss(createGlobalStyle((themes as any)[k])), after: (themes as any)[k].join('') };
}
const Scoped = createGlobalStyle<any>`${({ t, s }: any) => scopeTheme((themes as any)[t], s)}`;
pairs.scopedLight = { before: renderedCss(Scoped, { t: 'sdds_finai__light', s: '.mf' }), after: scopeTheme(themes.sdds_finai__light as any, '.mf') };
