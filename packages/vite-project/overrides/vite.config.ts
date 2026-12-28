import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Приложение теста перекрытий (N3): две страницы на одной сборке. before.html
// импортирует случаи статически, after.html — лениво, см. README каталога.
export default defineConfig({
  root: import.meta.dirname,
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        before: `${import.meta.dirname}/before.html`,
        after: `${import.meta.dirname}/after.html`,
      },
    },
  },
});
