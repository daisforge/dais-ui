import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { postcssUiKitTokens } from '../../plugins/postcss-ui-kit-tokens.ts';
import { viteDFUIStorybookChunks } from '../../plugins/vite-df-ui-chunks-storybook.ts';

export default defineConfig({
  plugins: [
    react(),
    // viteDFUIChunks(),
    viteDFUIStorybookChunks(),
  ],
  // token(textPrimary) и typography: token(bodyS) в CSS-модулях ui-kit
  css: { postcss: { plugins: [postcssUiKitTokens()] } },
  resolve: {
    // Вместо плагина vite-tsconfig-paths — Vite 8 сам читает paths из tsconfig
    tsconfigPaths: true,
    alias: {
      '@ui-kit': path.resolve(import.meta.dirname, '../ui-kit/src'),
      '@df-storybook': path.resolve(import.meta.dirname, 'src'),
    },
  },
});
