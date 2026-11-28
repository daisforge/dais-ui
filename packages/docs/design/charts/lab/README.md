# Снимок обёрток лаборатории графиков

Код графиков для страниц Storybook в группе «Графики». Источник истины лаборатория графиков (репозиторий `testCharts`, React и Recharts 3.11.0). Здесь копия без правок: файлы не править руками, а обновлять снимком из лаборатории и записывать ветку и коммит в таблицу ниже

| Файл | Ветка лаборатории | Коммит |
|---|---|---|
| `format.ts` | `chart-shared` | `45a3115` |
| `theme.ts` | `chart-shared` | `45a3115` |
| `shared.tsx` | `chart-shared` | `45a3115` |
| `tooltip.tsx` | `chart-shared` | `45a3115` |
| `interactions.tsx` | `chart-shared` | `45a3115` |
| `kpi.tsx` | `chart-cards` | `e50f761` |
| `bar.tsx` | `chart-bars` | `41346f3` |
| `focus.tsx` | `chart-bars` | `41346f3`, файл `src/bars/focus.tsx` |
| `stacks.tsx` | `chart-bars` | `41346f3`, файл `src/bars/stacks.tsx` |
| `catalog.ts` | `chart-bars` | `41346f3`, выдержка `monthly` из `src/catalog.tsx` |

- Общие части (`format.ts`, `theme.ts`, `shared.tsx`, `tooltip.tsx`, `interactions.tsx`) одинаковы во всех ветках видов на коммите `45a3115`
- Обёртку вида кладёт сюда страница этого вида одним файлом, как в лаборатории (`bar.tsx`, `line.tsx`)
- Импорты внутри снимка как в лаборатории, с `.js`: Vite находит по ним файлы `.ts` и `.tsx`
- Зависимость `recharts` 3.11.0 в `package.json` корня, точная версия как в лаборатории
- Цвета берутся токенами `@sddsjs/sdds_finai`. В лаборатории пакет 0.2.1, в библиотеке 0.2.3: токены, которые берут графики, совпадают, в 0.2.3 добавлены только `shadow-gradient-dark` и `shadow-gradient-light`
- Карточка «Фокус» (`focus.tsx`) в лаборатории лежит в коде страницы вариантов столбцов, а не в обёртках `charts/`. Снимок без правок, кроме четырёх строк импорта: `@chart-lab/charts/bar`, `theme`, `format` заменены на `./bar.js`, `./theme.js`, `./format.js`, `../catalog` на `./catalog.js`. В `catalog.ts` только данные `monthly`, которые карточка берёт для примера. Карточка стопок по времени (`stacks.tsx`) так же: заменены четыре строки импорта, `./focus` на `./focus.js`
- Под строгими настройками TypeScript библиотеки (`noUncheckedIndexedAccess`) в снимке `bar.tsx`, `focus.tsx` и `stacks.tsx` 12 ошибок типов: лаборатория собирается с мягкими настройками. Storybook они не мешают, Vite типы не проверяет. При переносе карточек в библиотеку их нужно поправить в лаборатории
