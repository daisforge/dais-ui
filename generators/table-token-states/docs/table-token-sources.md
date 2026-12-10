# Цвета таблицы — исходные токены, карта и результат по шести темам

Сгенерировано 03.11.2026 из `code/table-token-sources.ts` генератором `code/table-token-states.ts` (v1.7, доля луча 0,75, значения тем сверены с PR SDDS 3368). Темы: light и dark — `@salutejs/sdds-themes` 0.79.1 (значения этих токенов в 0.83.0 те же); betaCoreLight и betaCoreDark — `@salutejs-ds/sdds_finai_beta_core` 0.1.0; highContrastLight и highContrastDark — новая контрастная тема FinAI, посчитанная правилами OKLCH от Beta Core 27.10.2026 (её получает SDDS комплектом запроса от 27.10.2026; в пакете `@salutejs-ds/sdds_finai_high_contrast` 0.1.2 тёмная была заглушкой обычной тёмной). В beta core и контрастной таблица берёт вместо `data-yellow-light` и `data-blue-light` пару `data-yellow-soft` / `data-blue-soft`; в таблице раздела 1 это указано рядом с именем.

Как читать. Разработчикам нужны две вещи: **вход** — семантические токены темы с их hex (раздел 1), и **карта** — какой токен и в каком состоянии стоит за каждым ключом таблицы (раздел 2). Состояния: rest — токен как есть; hover — +1δ по лучу OKLCH; hover2 — ещё +1δ по тому же лучу (+2δ от покоя), выбранная строка под курсором; active — выделение, `surface-transparent-accent` наложен на цвет покоя (как компонент Selection Area в макете «Выделение ячеек»); hoverActive — +1δ по лучу от цвета выделения (hover на выделенных ячейках показывается; в макете «Выделение ячеек» сказано обратное, это ошибка макета, правится). Всё, у чего состояние не rest, генератор вычисляет; вычисленные значения приведены в разделе 3 для сверки.

## 1. Вход: семантические токены и их hex в каждой теме

Это единственные цвета, которые задаются руками. Токены с состоянием из темы (текст) приведены с их собственными hover и active.

| Токен                                                                           | light       | dark        | betaCoreLight | betaCoreDark | highContrastLight | highContrastDark |
| ------------------------------------------------------------------------------- | ----------- | ----------- | ------------- | ------------ | ----------------- | ---------------- |
| `surface-solid-card`                                                            | `#FFFFFFFF` | `#060A0C`   | `#FFFFFF`     | `#060A0D`    | `#FFFFFF`         | `#060A0D`        |
| `surface-solid-primary`                                                         | `#F2F5F8`   | `#13181B`   | `#F3F7FA`     | `#14191D`    | `#E9EFF3`         | `#171D22`        |
| `background-primary`                                                            | `#F2F5F8`   | `#060A0C`   | `#F3F7FA`     | `#060A0D`    | `#E9EFF3`         | `#060A0D`        |
| `surface-accent-minor`                                                          | `#ECF6FCFF` | `#071A26FF` | `#EFF8FF`     | `#0C1A24`    | `#E0F1FE`         | `#0D1E2B`        |
| `surface-accent`                                                                | `#199AF0`   | `#199AF0`   | `#1F9EEB`     | `#1F9EEB`    | `#0073B1`         | `#0073B1`        |
| `outline-accent`                                                                | `#0B7ECB`   | `#199AF0`   | `#0087CD`     | `#1F9EEB`    | `#005481`         | `#23A1EE`        |
| `outline-solid-primary`                                                         | `#D5DFE6`   | `#23292D`   | `#CFDBE4`     | `#20272C`    | `#8997A0`         | `#535F67`        |
| `surface-negative`                                                              | `#FF293E`   | `#FF293E`   | `#F81C42`     | `#F81C42`    | `#DA0035`         | `#DA0035`        |
| `surface-transparent-accent`                                                    | `#118CDF1F` | `#118CDF33` | `#0090DA1F`   | `#0090DA33`  | `#0890D63E`       | `#00537D76`      |
| `surface-transparent-positive`                                                  | `#1A9E321F` | `#1A9E3233` | `#21A0381F`   | `#21A03833`  | `#29983E3E`       | `#16A14140`      |
| `surface-transparent-warning`                                                   | `#FA5F051F` | `#FA5F0533` | `#E154001F`   | `#E1540033`  | `#D256083E`       | `#E157013F`      |
| `surface-positive-minor`                                                        | `#9EFAAF`   | `#0A2B10`   | `#AFFFB1`     | `#0F2D11`    | `#71F17A`         | `#103613`        |
| `surface-negative-minor`                                                        | `#FFE0E3`   | `#4A0D13`   | `#FEDFDE`     | `#480B11`    | `#F8C0BF`         | `#560C14`        |
| `surface-warning-minor`                                                         | `#FEE2D2`   | `#3D1D0A`   | `#FEE1D6`     | `#3C1C0F`    | `#F8C4B0`         | `#492110`        |
| `surface-info-minor`                                                            | `#CFECFF`   | `#0C283B`   | `#D3EBFF`     | `#09283D`    | `#AAD6FA`         | `#07304A`        |
| `data-yellow-light` (beta: `data-yellow-soft`, контрастная: `data-yellow-soft`) | `#FFF6E5`   | `#211807`   | `#FFF5E7`     | `#211607`    | `#FEEBD1`         | `#271906`        |
| `data-blue-light` (beta: `data-blue-soft`, контрастная: `data-blue-soft`)       | `#EDF8FF`   | `#0A1924`   | `#EFF8FF`     | `#0C1A24`    | `#E0F1FE`         | `#0D1E2B`        |
| `data-yellow`                                                                   | `#F3A912`   | `#A16B00`   | `#C88700`     | `#9A6700`    | `#C88700`         | `#9A6700`        |
| `text-primary`                                                                  | `#13181BF5` | `#F2F5F8F5` | `#14191DF5`   | `#F3F7FAF5`  | `#14191DF5`       | `#F3F7FAF5`      |
| `text-primary-hover` (из темы)                                                  | `#13181B93` | `#F2F5F893` | `#151A1E93`   | `#F4F8FA93`  | `#151A1E93`       | `#F4F8FA93`      |
| `text-primary-active` (из темы)                                                 | `#13181BC4` | `#F2F5F8C4` | `#151A1EC4`   | `#F4F8FAC4`  | `#151A1EC4`       | `#F4F8FAC4`      |

## 2. Карта: ключ таблицы → семантический токен + состояние

hex здесь нет намеренно: rest — токен как есть, hover — +1δ по лучу, hover2 — +2δ по лучу, active — наложение выделения, hoverActive — +1δ по лучу от цвета выделения; для text и outline состояния берутся из темы. Как ключи складываются в выбранную строку (highlightActiveType = 'row') — комментарий перед `TABLE_COLORS` в `code/table-token-sources.ts` и README, раздел «Как подключить».

| Ключ в коде                                 | Что красит                                                                                          | Семантический токен            | Состояние   |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------ | ----------- |
| `bgCell`                                    | фон ячейки                                                                                          | `surface-solid-card`           | rest        |
| `bgRowHovered`                              | строка под курсором                                                                                 | `surface-solid-card`           | hover       |
| `bgHeader`                                  | шапка, итоговая строка                                                                              | `surface-accent-minor`         | rest        |
| `bgHeaderHasFocus`                          | шапка в фокусе                                                                                      | `surface-accent-minor`         | rest        |
| `bgGroupHeader`                             | групповая шапка                                                                                     | `surface-accent-minor`         | rest        |
| `bgHeaderHovered`                           | шапка под курсором                                                                                  | `surface-accent-minor`         | hover       |
| `bgGroupHeaderHovered`                      | групповая шапка под курсором                                                                        | `surface-accent-minor`         | hover       |
| `selectionServiceActiveBg`                  | шапка и служебная зона при выделении                                                                | `surface-accent-minor`         | active      |
| `bgHeaderSelectedHovered`                   | выделенная шапка под курсором                                                                       | `surface-accent-minor`         | hoverActive |
| `selectionCheckboxBg`                       | отмеченная строка; выбранная строка (highlightActiveType = row)                                     | `surface-accent-minor`         | rest        |
| `selectionServiceBg`                        | служебные колонки в покое                                                                           | `surface-accent-minor`         | rest        |
| `bgSelectedRowHovered`                      | отмеченная строка под курсором; выбранная строка под курсором; выбранная строка с нажатым чекбоксом | `surface-accent-minor`         | hover       |
| `bgSelectedRowActiveHovered`                | выбранная строка с нажатым чекбоксом под курсором                                                   | `surface-accent-minor`         | hover2      |
| `bgServiceRowHovered`                       | служебные колонки строки под курсором                                                               | `surface-accent-minor`         | hover       |
| `selectionServiceActiveHoveredBg`           | выделенная служебная зона под курсором                                                              | `surface-accent-minor`         | hoverActive |
| `selectionActiveBg`                         | активная ячейка, выделенные колонка/строка на белом                                                 | `surface-solid-card`           | active      |
| `accentLight`                               | заливка диапазона Glide на белом                                                                    | `surface-solid-card`           | active      |
| `selectionActiveCheckboxBg`                 | активная ячейка в отмеченной строке                                                                 | `surface-accent-minor`         | active      |
| `selectionActiveHoveredBg`                  | выделение в строке под курсором (= выделение)                                                       | `surface-solid-card`           | hoverActive |
| `selectionActiveCheckboxHoveredBg`          | выделение в отмеченной строке под курсором                                                          | `surface-accent-minor`         | hoverActive |
| `bgEditableCell`                            | редактируемая ячейка                                                                                | `data-yellow-light`            | rest        |
| `bgEditableCellHovered`                     | редактируемая ячейка под курсором                                                                   | `data-yellow-light`            | hover       |
| `bgEditableCellActive`                      | редактируемая ячейка в диапазоне выделения                                                          | `data-yellow-light`            | active      |
| `bgEditableCellActiveHovered`               | редактируемая ячейка в выделении под курсором                                                       | `data-yellow-light`            | hoverActive |
| `bgEditableCellRowActiveHovered`            | редактируемая ячейка выбранной строки под курсором                                                  | `data-yellow-light`            | hover2      |
| `editedSuccessfullyCellColor`               | успешно сохранённая ячейка                                                                          | `data-blue-light`              | rest        |
| `editedSuccessfullyCellHoverColor`          | сохранённая ячейка под курсором                                                                     | `data-blue-light`              | hover       |
| `editedSuccessfullyCellActiveColor`         | сохранённая ячейка в диапазоне выделения                                                            | `data-blue-light`              | active      |
| `editedSuccessfullyCellActiveHoverColor`    | сохранённая ячейка в выделении под курсором                                                         | `data-blue-light`              | hoverActive |
| `editedSuccessfullyCellRowActiveHoverColor` | сохранённая ячейка выбранной строки под курсором                                                    | `data-blue-light`              | hover2      |
| `bgCellPositive`                            | ячейка со статусом positive                                                                         | `surface-transparent-positive` | rest        |
| `bgCellPositiveHovered`                     | positive под курсором                                                                               | `surface-transparent-positive` | hover       |
| `bgCellPositiveActive`                      | positive в выделении                                                                                | `surface-transparent-positive` | active      |
| `bgCellPositiveActiveHovered`               | positive в выделении под курсором                                                                   | `surface-transparent-positive` | hoverActive |
| `bgCellPositiveRowActiveHovered`            | positive в выбранной строке под курсором                                                            | `surface-transparent-positive` | hover2      |
| `bgCellNegative`                            | ячейка со статусом negative                                                                         | `surface-negative-minor`       | rest        |
| `bgCellNegativeHovered`                     | negative под курсором                                                                               | `surface-negative-minor`       | hover       |
| `bgCellNegativeActive`                      | negative в выделении                                                                                | `surface-negative-minor`       | active      |
| `bgCellNegativeActiveHovered`               | negative в выделении под курсором                                                                   | `surface-negative-minor`       | hoverActive |
| `bgCellNegativeRowActiveHovered`            | negative в выбранной строке под курсором                                                            | `surface-negative-minor`       | hover2      |
| `bgCellWarning`                             | ячейка со статусом warning                                                                          | `surface-transparent-warning`  | rest        |
| `bgCellWarningHovered`                      | warning под курсором                                                                                | `surface-transparent-warning`  | hover       |
| `bgCellWarningActive`                       | warning в выделении                                                                                 | `surface-transparent-warning`  | active      |
| `bgCellWarningActiveHovered`                | warning в выделении под курсором                                                                    | `surface-transparent-warning`  | hoverActive |
| `bgCellWarningRowActiveHovered`             | warning в выбранной строке под курсором                                                             | `surface-transparent-warning`  | hover2      |
| `bgCellInfo`                                | ячейка со статусом info                                                                             | `surface-info-minor`           | rest        |
| `bgCellInfoHovered`                         | info под курсором                                                                                   | `surface-info-minor`           | hover       |
| `bgCellInfoActive`                          | info в выделении                                                                                    | `surface-info-minor`           | active      |
| `bgCellInfoActiveHovered`                   | info в выделении под курсором                                                                       | `surface-info-minor`           | hoverActive |
| `bgCellInfoRowActiveHovered`                | info в выбранной строке под курсором                                                                | `surface-info-minor`           | hover2      |
| `textDark`                                  | текст ячеек                                                                                         | `text-primary`                 | rest        |
| `textHeader`                                | текст шапки                                                                                         | `text-primary`                 | rest        |
| `textHeaderSelected`                        | текст выделенной шапки                                                                              | `text-primary`                 | rest        |
| `textGroupHeader`                           | текст групповой шапки                                                                               | `text-primary`                 | rest        |
| `borderColor`                               | сетка                                                                                               | `outline-solid-primary`        | rest        |
| `accentColor`                               | рамка выделения и редактора                                                                         | `outline-accent`               | rest        |
| `hiddenColumnsIndicatorColor`               | индикатор скрытых столбцов                                                                          | `outline-accent`               | rest        |
| `errorOutlineColor`                         | рамка ячейки с ошибкой                                                                              | `surface-negative`             | rest        |
| `fadeWhite`                                 | затухание на белом блоке                                                                            | `surface-solid-card`           | rest        |
| `fadeGray`                                  | затухание на сером блоке                                                                            | `background-primary`           | rest        |

## 3. Результат для сверки: hex ключа таблицы в каждой теме

Выход генератора при δ = 0,025, в тёмных темах × 1,2; выделение — `surface-transparent-accent` на подложке (12 % в светлых темах, 20 % в тёмных).

| Ключ в коде                                 | Токен · состояние                            | light       | dark        | betaCoreLight | betaCoreDark | highContrastLight | highContrastDark |
| ------------------------------------------- | -------------------------------------------- | ----------- | ----------- | ------------- | ------------ | ----------------- | ---------------- |
| `bgCell`                                    | `surface-solid-card` · rest                  | `#FFFFFF`   | `#060A0C`   | `#FFFFFF`     | `#060A0D`    | `#FFFFFF`         | `#060A0D`        |
| `bgRowHovered`                              | `surface-solid-card` · hover                 | `#F5F7F9`   | `#0C1013`   | `#F4F7F9`     | `#0C1013`    | `#F5F7F9`         | `#0C1014`        |
| `bgHeader`                                  | `surface-accent-minor` · rest                | `#ECF6FC`   | `#071A26`   | `#EFF8FF`     | `#0C1A24`    | `#E0F1FE`         | `#0D1E2B`        |
| `bgHeaderHasFocus`                          | `surface-accent-minor` · rest                | `#ECF6FC`   | `#071A26`   | `#EFF8FF`     | `#0C1A24`    | `#E0F1FE`         | `#0D1E2B`        |
| `bgGroupHeader`                             | `surface-accent-minor` · rest                | `#ECF6FC`   | `#071A26`   | `#EFF8FF`     | `#0C1A24`    | `#E0F1FE`         | `#0D1E2B`        |
| `bgHeaderHovered`                           | `surface-accent-minor` · hover               | `#E0EFF8`   | `#0B212F`   | `#E2F1FD`     | `#11212D`    | `#D3EAFC`         | `#122534`        |
| `bgGroupHeaderHovered`                      | `surface-accent-minor` · hover               | `#E0EFF8`   | `#0B212F`   | `#E2F1FD`     | `#11212D`    | `#D3EAFC`         | `#122534`        |
| `selectionServiceActiveBg`                  | `surface-accent-minor` · active              | `#D1E9F8`   | `#09314B`   | `#D2EBFB`     | `#0A3248`    | `#ABD9F4`         | `#073751`        |
| `bgHeaderSelectedHovered`                   | `surface-accent-minor` · hoverActive         | `#C5E2F4`   | `#0E3955`   | `#C5E4F8`     | `#0F3A52`    | `#9ED2F0`         | `#0C3F5B`        |
| `selectionCheckboxBg`                       | `surface-accent-minor` · rest                | `#ECF6FC`   | `#071A26`   | `#EFF8FF`     | `#0C1A24`    | `#E0F1FE`         | `#0D1E2B`        |
| `selectionServiceBg`                        | `surface-accent-minor` · rest                | `#ECF6FC`   | `#071A26`   | `#EFF8FF`     | `#0C1A24`    | `#E0F1FE`         | `#0D1E2B`        |
| `bgSelectedRowHovered`                      | `surface-accent-minor` · hover               | `#E0EFF8`   | `#0B212F`   | `#E2F1FD`     | `#11212D`    | `#D3EAFC`         | `#122534`        |
| `bgSelectedRowActiveHovered`                | `surface-accent-minor` · hover2              | `#D4E8F4`   | `#102838`   | `#D6EAFA`     | `#162836`    | `#C7E3F9`         | `#172C3D`        |
| `bgServiceRowHovered`                       | `surface-accent-minor` · hover               | `#E0EFF8`   | `#0B212F`   | `#E2F1FD`     | `#11212D`    | `#D3EAFC`         | `#122534`        |
| `selectionServiceActiveHoveredBg`           | `surface-accent-minor` · hoverActive         | `#C5E2F4`   | `#0E3955`   | `#C5E4F8`     | `#0F3A52`    | `#9ED2F0`         | `#0C3F5B`        |
| `selectionActiveBg`                         | `surface-solid-card` · active                | `#E2F1FB`   | `#082436`   | `#E0F2FB`     | `#052536`    | `#C3E4F5`         | `#032C41`        |
| `accentLight`                               | `surface-solid-card` · active                | `#E2F1FB`   | `#082436`   | `#E0F2FB`     | `#052536`    | `#C3E4F5`         | `#032C41`        |
| `selectionActiveCheckboxBg`                 | `surface-accent-minor` · active              | `#D1E9F8`   | `#09314B`   | `#D2EBFB`     | `#0A3248`    | `#ABD9F4`         | `#073751`        |
| `selectionActiveHoveredBg`                  | `surface-solid-card` · hoverActive           | `#D6EAF7`   | `#0C2C40`   | `#D3EBF8`     | `#092D40`    | `#B6DDF1`         | `#06344B`        |
| `selectionActiveCheckboxHoveredBg`          | `surface-accent-minor` · hoverActive         | `#C5E2F4`   | `#0E3955`   | `#C5E4F8`     | `#0F3A52`    | `#9ED2F0`         | `#0C3F5B`        |
| `bgEditableCell`                            | `data-yellow-light` · rest                   | `#FFF6E5`   | `#211807`   | `#FFF5E7`     | `#211607`    | `#FEEBD1`         | `#271906`        |
| `bgEditableCellHovered`                     | `data-yellow-light` · hover                  | `#FDEFD3`   | `#291F0B`   | `#FDEDD6`     | `#291D0B`    | `#FCE3C1`         | `#2F200A`        |
| `bgEditableCellActive`                      | `data-yellow-light` · active                 | `#E2E9E4`   | `#1E2F32`   | `#E0E9E5`     | `#1A2E31`    | `#C2D5D2`         | `#15343D`        |
| `bgEditableCellActiveHovered`               | `data-yellow-light` · hoverActive            | `#D9E1DB`   | `#24373A`   | `#D6E1DC`     | `#203639`    | `#B8CECA`         | `#1A3C46`        |
| `bgEditableCellRowActiveHovered`            | `data-yellow-light` · hover2                 | `#FAE8C2`   | `#312610`   | `#FAE5C6`     | `#312410`    | `#F9DBB1`         | `#38270F`        |
| `editedSuccessfullyCellColor`               | `data-blue-light` · rest                     | `#EDF8FF`   | `#0A1924`   | `#EFF8FF`     | `#0C1A24`    | `#E0F1FE`         | `#0D1E2B`        |
| `editedSuccessfullyCellHoverColor`          | `data-blue-light` · hover                    | `#E0F2FD`   | `#0F202D`   | `#E2F1FD`     | `#11212D`    | `#D3EAFC`         | `#122534`        |
| `editedSuccessfullyCellActiveColor`         | `data-blue-light` · active                   | `#D2EBFB`   | `#0B3049`   | `#D2EBFB`     | `#0A3248`    | `#ABD9F4`         | `#073751`        |
| `editedSuccessfullyCellActiveHoverColor`    | `data-blue-light` · hoverActive              | `#C5E4F8`   | `#103853`   | `#C5E4F8`     | `#0F3A52`    | `#9ED2F0`         | `#0C3F5B`        |
| `editedSuccessfullyCellRowActiveHoverColor` | `data-blue-light` · hover2                   | `#D3EBFA`   | `#142736`   | `#D6EAFA`     | `#162836`    | `#C7E3F9`         | `#172C3D`        |
| `bgCellPositive`                            | `surface-transparent-positive` · rest        | `#E3F3E6`   | `#0A2814`   | `#E4F3E7`     | `#0B2816`    | `#CBE6D0`         | `#0A301A`        |
| `bgCellPositiveHovered`                     | `surface-transparent-positive` · hover       | `#D7EDDC`   | `#0F301A`   | `#D9EDDD`     | `#10301C`    | `#C0E0C6`         | `#0F3820`        |
| `bgCellPositiveActive`                      | `surface-transparent-positive` · active      | `#C9E6E5`   | `#0B3C3D`   | `#C8E7E5`     | `#093D3D`    | `#9CD1D1`         | `#054048`        |
| `bgCellPositiveActiveHovered`               | `surface-transparent-positive` · hoverActive | `#BDDFDE`   | `#104445`   | `#BBE0DE`     | `#0E4545`    | `#8FCACA`         | `#094851`        |
| `bgCellPositiveRowActiveHovered`            | `surface-transparent-positive` · hover2      | `#CCE7D2`   | `#143820`   | `#CEE7D3`     | `#153822`    | `#B5DABC`         | `#144026`        |
| `bgCellNegative`                            | `surface-negative-minor` · rest              | `#FFE0E3`   | `#4A0D13`   | `#FEDFDE`     | `#480B11`    | `#F8C0BF`         | `#560C14`        |
| `bgCellNegativeHovered`                     | `surface-negative-minor` · hover             | `#FDD6DA`   | `#551218`   | `#FBD5D4`     | `#531016`    | `#F5B6B5`         | `#621119`        |
| `bgCellNegativeActive`                      | `surface-negative-minor` · active            | `#E2D6E3`   | `#3F263C`   | `#DFD5DE`     | `#3A2639`    | `#BEB4C5`         | `#2E2D45`        |
| `bgCellNegativeActiveHovered`               | `surface-negative-minor` · hoverActive       | `#DBCDDC`   | `#482D45`   | `#D8CCD7`     | `#432D42`    | `#B7ACBE`         | `#35344F`        |
| `bgCellNegativeRowActiveHovered`            | `surface-negative-minor` · hover2            | `#FACCD1`   | `#60171D`   | `#F8CBCA`     | `#5E151B`    | `#F1ACAB`         | `#6E161E`        |
| `bgCellWarning`                             | `surface-transparent-warning` · rest         | `#FEECE1`   | `#371B0B`   | `#FBEAE0`     | `#32190A`    | `#F4D6C3`         | `#3C1D0A`        |
| `bgCellWarningHovered`                      | `surface-transparent-warning` · hover        | `#FBE3D4`   | `#412110`   | `#F7E1D4`     | `#3B1F0F`    | `#F0CDB7`         | `#46230E`        |
| `bgCellWarningActive`                       | `surface-transparent-warning` · active       | `#E1E0E1`   | `#2F3235`   | `#DCDFDF`     | `#283134`    | `#BBC5C8`         | `#20363F`        |
| `bgCellWarningActiveHovered`                | `surface-transparent-warning` · hoverActive  | `#D1DAE2`   | `#363A3D`   | `#CAD9E3`     | `#2F393C`    | `#B2BDC1`         | `#263E48`        |
| `bgCellWarningRowActiveHovered`             | `surface-transparent-warning` · hover2       | `#F8DAC7`   | `#4B2715`   | `#F3D8C8`     | `#452514`    | `#ECC4AB`         | `#502A13`        |
| `bgCellInfo`                                | `surface-info-minor` · rest                  | `#CFECFF`   | `#0C283B`   | `#D3EBFF`     | `#09283D`    | `#AAD6FA`         | `#07304A`        |
| `bgCellInfoHovered`                         | `surface-info-minor` · hover                 | `#C1E5FD`   | `#113045`   | `#C6E4FD`     | `#0E3047`    | `#9DCFF7`         | `#0B3854`        |
| `bgCellInfoActive`                          | `surface-info-minor` · active                | `#B8E0FB`   | `#0D3C5C`   | `#B9E0FB`     | `#073D5C`    | `#83C5F1`         | `#044062`        |
| `bgCellInfoActiveHovered`                   | `surface-info-minor` · hoverActive           | `#ABD9F8`   | `#124467`   | `#ACD9F8`     | `#0C4567`    | `#75BEED`         | `#08486D`        |
| `bgCellInfoRowActiveHovered`                | `surface-info-minor` · hover2                | `#B4DEFA`   | `#16384F`   | `#B9DDFA`     | `#133851`    | `#90C8F4`         | `#10405F`        |
| `textDark`                                  | `text-primary` · rest                        | `#13181BF5` | `#F2F5F8F5` | `#14191DF5`   | `#F3F7FAF5`  | `#14191DF5`       | `#F3F7FAF5`      |
| `textHeader`                                | `text-primary` · rest                        | `#13181BF5` | `#F2F5F8F5` | `#14191DF5`   | `#F3F7FAF5`  | `#14191DF5`       | `#F3F7FAF5`      |
| `textHeaderSelected`                        | `text-primary` · rest                        | `#13181BF5` | `#F2F5F8F5` | `#14191DF5`   | `#F3F7FAF5`  | `#14191DF5`       | `#F3F7FAF5`      |
| `textGroupHeader`                           | `text-primary` · rest                        | `#13181BF5` | `#F2F5F8F5` | `#14191DF5`   | `#F3F7FAF5`  | `#14191DF5`       | `#F3F7FAF5`      |
| `borderColor`                               | `outline-solid-primary` · rest               | `#D5DFE6`   | `#23292D`   | `#CFDBE4`     | `#20272C`    | `#8997A0`         | `#535F67`        |
| `accentColor`                               | `outline-accent` · rest                      | `#0B7ECB`   | `#199AF0`   | `#0087CD`     | `#1F9EEB`    | `#005481`         | `#23A1EE`        |
| `hiddenColumnsIndicatorColor`               | `outline-accent` · rest                      | `#0B7ECB`   | `#199AF0`   | `#0087CD`     | `#1F9EEB`    | `#005481`         | `#23A1EE`        |
| `errorOutlineColor`                         | `surface-negative` · rest                    | `#FF293E`   | `#FF293E`   | `#F81C42`     | `#F81C42`    | `#DA0035`         | `#DA0035`        |
| `fadeWhite`                                 | `surface-solid-card` · rest                  | `#FFFFFF`   | `#060A0C`   | `#FFFFFF`     | `#060A0D`    | `#FFFFFF`         | `#060A0D`        |
| `fadeGray`                                  | `background-primary` · rest                  | `#F2F5F8`   | `#060A0C`   | `#F3F7FA`     | `#060A0D`    | `#E9EFF3`         | `#060A0D`        |

## 4. Пять состояний каждого семантического токена

Для ячеек, окрашенных потребителем, и для любых новых ключей: состояния токена целиком.

| Токен                          | Состояние   | light       | dark        | betaCoreLight | betaCoreDark | highContrastLight | highContrastDark |
| ------------------------------ | ----------- | ----------- | ----------- | ------------- | ------------ | ----------------- | ---------------- |
| `surface-solid-card`           | rest        | `#FFFFFF`   | `#060A0C`   | `#FFFFFF`     | `#060A0D`    | `#FFFFFF`         | `#060A0D`        |
| `surface-solid-card`           | hover       | `#F5F7F9`   | `#0C1013`   | `#F4F7F9`     | `#0C1013`    | `#F5F7F9`         | `#0C1014`        |
| `surface-solid-card`           | hover2      | `#EBEFF3`   | `#12171A`   | `#E9EFF4`     | `#12171A`    | `#EAEFF3`         | `#12171B`        |
| `surface-solid-card`           | active      | `#E2F1FB`   | `#082436`   | `#E0F2FB`     | `#052536`    | `#C3E4F5`         | `#032C41`        |
| `surface-solid-card`           | hoverActive | `#D6EAF7`   | `#0C2C40`   | `#D3EBF8`     | `#092D40`    | `#B6DDF1`         | `#06344B`        |
| `surface-solid-primary`        | rest        | `#F2F5F8`   | `#13181B`   | `#F3F7FA`     | `#14191D`    | `#E9EFF3`         | `#171D22`        |
| `surface-solid-primary`        | hover       | `#E8EDF2`   | `#191F22`   | `#E8EFF4`     | `#1A2025`    | `#DFE7ED`         | `#1D242A`        |
| `surface-solid-primary`        | hover2      | `#DEE5EC`   | `#20262A`   | `#DEE7EE`     | `#21272D`    | `#D5DFE7`         | `#242B32`        |
| `surface-solid-primary`        | active      | `#D7E8F5`   | `#132F42`   | `#D5EAF6`     | `#103143`    | `#B2D8EC`         | `#0C364C`        |
| `surface-solid-primary`        | hoverActive | `#CCE1F1`   | `#18374C`   | `#C9E3F2`     | `#15394D`    | `#A6D1E7`         | `#113E56`        |
| `background-primary`           | rest        | `#F2F5F8`   | `#060A0C`   | `#F3F7FA`     | `#060A0D`    | `#E9EFF3`         | `#060A0D`        |
| `background-primary`           | hover       | `#F2F5F8`   | `#060A0C`   | `#F3F7FA`     | `#060A0D`    | `#E9EFF3`         | `#060A0D`        |
| `background-primary`           | hover2      | `#F2F5F8`   | `#060A0C`   | `#F3F7FA`     | `#060A0D`    | `#E9EFF3`         | `#060A0D`        |
| `background-primary`           | active      | `#F2F5F8`   | `#060A0C`   | `#F3F7FA`     | `#060A0D`    | `#E9EFF3`         | `#060A0D`        |
| `background-primary`           | hoverActive | `#F2F5F8`   | `#060A0C`   | `#F3F7FA`     | `#060A0D`    | `#E9EFF3`         | `#060A0D`        |
| `surface-accent-minor`         | rest        | `#ECF6FC`   | `#071A26`   | `#EFF8FF`     | `#0C1A24`    | `#E0F1FE`         | `#0D1E2B`        |
| `surface-accent-minor`         | hover       | `#E0EFF8`   | `#0B212F`   | `#E2F1FD`     | `#11212D`    | `#D3EAFC`         | `#122534`        |
| `surface-accent-minor`         | hover2      | `#D4E8F4`   | `#102838`   | `#D6EAFA`     | `#162836`    | `#C7E3F9`         | `#172C3D`        |
| `surface-accent-minor`         | active      | `#D1E9F8`   | `#09314B`   | `#D2EBFB`     | `#0A3248`    | `#ABD9F4`         | `#073751`        |
| `surface-accent-minor`         | hoverActive | `#C5E2F4`   | `#0E3955`   | `#C5E4F8`     | `#0F3A52`    | `#9ED2F0`         | `#0C3F5B`        |
| `surface-accent`               | rest        | `#199AF0`   | `#199AF0`   | `#1F9EEB`     | `#1F9EEB`    | `#0073B1`         | `#0073B1`        |
| `surface-accent`               | hover       | `#0093E8`   | `#1FA3FD`   | `#0097E5`     | `#25A8F8`    | `#006CA6`         | `#077CBD`        |
| `surface-accent`               | hover2      | `#008CDD`   | `#42ADFF`   | `#008FDA`     | `#3CB1FF`    | `#00659B`         | `#0F85C9`        |
| `surface-accent`               | active      | `#1898EE`   | `#1797ED`   | `#1B9CE9`     | `#199BE8`    | `#027ABA`         | `#006499`        |
| `surface-accent`               | hoverActive | `#0091E6`   | `#1DA0FA`   | `#0095E2`     | `#1FA4F5`    | `#0073AF`         | `#056DA5`        |
| `outline-accent`               | rest        | `#0B7ECB`   | `#199AF0`   | `#0087CD`     | `#1F9EEB`    | `#005481`         | `#23A1EE`        |
| `outline-accent`               | hover       | `#0B7ECB`   | `#199AF0`   | `#0087CD`     | `#1F9EEB`    | `#005481`         | `#23A1EE`        |
| `outline-accent`               | hover2      | `#0B7ECB`   | `#199AF0`   | `#0087CD`     | `#1F9EEB`    | `#005481`         | `#23A1EE`        |
| `outline-accent`               | active      | `#0B7ECB`   | `#199AF0`   | `#0087CD`     | `#1F9EEB`    | `#005481`         | `#23A1EE`        |
| `outline-accent`               | hoverActive | `#0B7ECB`   | `#199AF0`   | `#0087CD`     | `#1F9EEB`    | `#005481`         | `#23A1EE`        |
| `outline-solid-primary`        | rest        | `#D5DFE6`   | `#23292D`   | `#CFDBE4`     | `#20272C`    | `#8997A0`         | `#535F67`        |
| `outline-solid-primary`        | hover       | `#D5DFE6`   | `#23292D`   | `#CFDBE4`     | `#20272C`    | `#8997A0`         | `#535F67`        |
| `outline-solid-primary`        | hover2      | `#D5DFE6`   | `#23292D`   | `#CFDBE4`     | `#20272C`    | `#8997A0`         | `#535F67`        |
| `outline-solid-primary`        | active      | `#D5DFE6`   | `#23292D`   | `#CFDBE4`     | `#20272C`    | `#8997A0`         | `#535F67`        |
| `outline-solid-primary`        | hoverActive | `#D5DFE6`   | `#23292D`   | `#CFDBE4`     | `#20272C`    | `#8997A0`         | `#535F67`        |
| `surface-negative`             | rest        | `#FF293E`   | `#FF293E`   | `#F81C42`     | `#F81C42`    | `#DA0035`         | `#DA0035`        |
| `surface-negative`             | hover       | `#FA0032`   | `#FF4C52`   | `#F0003B`     | `#FF374E`    | `#CE0032`         | `#E80A3A`        |
| `surface-negative`             | hover2      | `#EE002F`   | `#FF6464`   | `#E40038`     | `#FF555F`    | `#C2002F`         | `#F6133F`        |
| `surface-negative`             | active      | `#E23552`   | `#CF3D5E`   | `#DA2A54`     | `#C63360`    | `#A7235C`         | `#752656`        |
| `surface-negative`             | hoverActive | `#DD2149`   | `#DC4365`   | `#D5114C`     | `#D33967`    | `#A11255`         | `#802C5F`        |
| `surface-transparent-accent`   | rest        | `#E2F1FB`   | `#082436`   | `#E0F2FB`     | `#052536`    | `#C3E4F5`         | `#032C41`        |
| `surface-transparent-accent`   | hover       | `#D6EAF7`   | `#0C2C40`   | `#D3EBF8`     | `#092D40`    | `#B6DDF1`         | `#06344B`        |
| `surface-transparent-accent`   | hover2      | `#CAE3F3`   | `#11344A`   | `#C6E4F4`     | `#0E354A`    | `#A9D6ED`         | `#0A3C55`        |
| `surface-transparent-accent`   | active      | `#C9E5F8`   | `#0A3958`   | `#C5E6F7`     | `#043A57`    | `#96D0ED`         | `#023E5D`        |
| `surface-transparent-accent`   | hoverActive | `#BDDEF5`   | `#0F4163`   | `#B8DFF3`     | `#084262`    | `#89C9E9`         | `#064668`        |
| `surface-transparent-positive` | rest        | `#E3F3E6`   | `#0A2814`   | `#E4F3E7`     | `#0B2816`    | `#CBE6D0`         | `#0A301A`        |
| `surface-transparent-positive` | hover       | `#D7EDDC`   | `#0F301A`   | `#D9EDDD`     | `#10301C`    | `#C0E0C6`         | `#0F3820`        |
| `surface-transparent-positive` | hover2      | `#CCE7D2`   | `#143820`   | `#CEE7D3`     | `#153822`    | `#B5DABC`         | `#144026`        |
| `surface-transparent-positive` | active      | `#C9E6E5`   | `#0B3C3D`   | `#C8E7E5`     | `#093D3D`    | `#9CD1D1`         | `#054048`        |
| `surface-transparent-positive` | hoverActive | `#BDDFDE`   | `#104445`   | `#BBE0DE`     | `#0E4545`    | `#8FCACA`         | `#094851`        |
| `surface-transparent-warning`  | rest        | `#FEECE1`   | `#371B0B`   | `#FBEAE0`     | `#32190A`    | `#F4D6C3`         | `#3C1D0A`        |
| `surface-transparent-warning`  | hover       | `#FBE3D4`   | `#412110`   | `#F7E1D4`     | `#3B1F0F`    | `#F0CDB7`         | `#46230E`        |
| `surface-transparent-warning`  | hover2      | `#F8DAC7`   | `#4B2715`   | `#F3D8C8`     | `#452514`    | `#ECC4AB`         | `#502A13`        |
| `surface-transparent-warning`  | active      | `#E1E0E1`   | `#2F3235`   | `#DCDFDF`     | `#283134`    | `#BBC5C8`         | `#20363F`        |
| `surface-transparent-warning`  | hoverActive | `#D1DAE2`   | `#363A3D`   | `#CAD9E3`     | `#2F393C`    | `#B2BDC1`         | `#263E48`        |
| `surface-positive-minor`       | rest        | `#9EFAAF`   | `#0A2B10`   | `#AFFFB1`     | `#0F2D11`    | `#71F17A`         | `#103613`        |
| `surface-positive-minor`       | hover       | `#8DF7A2`   | `#0F3315`   | `#A0FDA3`     | `#143516`    | `#5CEE6A`         | `#153E18`        |
| `surface-positive-minor`       | hover2      | `#7AF495`   | `#143B1A`   | `#90FB94`     | `#193D1B`    | `#42EA59`         | `#1A471D`        |
| `surface-positive-minor`       | active      | `#8DEDB5`   | `#0B3E39`   | `#9AF2B6`     | `#0C4139`    | `#57D990`         | `#094344`        |
| `surface-positive-minor`       | hoverActive | `#7AE9AB`   | `#104641`   | `#89EEAB`     | `#114A41`    | `#3ED485`         | `#0E4C4D`        |
| `surface-negative-minor`       | rest        | `#FFE0E3`   | `#4A0D13`   | `#FEDFDE`     | `#480B11`    | `#F8C0BF`         | `#560C14`        |
| `surface-negative-minor`       | hover       | `#FDD6DA`   | `#551218`   | `#FBD5D4`     | `#531016`    | `#F5B6B5`         | `#621119`        |
| `surface-negative-minor`       | hover2      | `#FACCD1`   | `#60171D`   | `#F8CBCA`     | `#5E151B`    | `#F1ACAB`         | `#6E161E`        |
| `surface-negative-minor`       | active      | `#E2D6E3`   | `#3F263C`   | `#DFD5DE`     | `#3A2639`    | `#BEB4C5`         | `#2E2D45`        |
| `surface-negative-minor`       | hoverActive | `#DBCDDC`   | `#482D45`   | `#D8CCD7`     | `#432D42`    | `#B7ACBE`         | `#35344F`        |
| `surface-warning-minor`        | rest        | `#FEE2D2`   | `#3D1D0A`   | `#FEE1D6`     | `#3C1C0F`    | `#F8C4B0`         | `#492110`        |
| `surface-warning-minor`        | hover       | `#FBD9C5`   | `#47230E`   | `#FBD8CA`     | `#462214`    | `#F5BBA4`         | `#532715`        |
| `surface-warning-minor`        | hover2      | `#F8D0B8`   | `#512913`   | `#F8CFBE`     | `#502819`    | `#F1B298`         | `#5D2D1A`        |
| `surface-warning-minor`        | active      | `#E1D8D4`   | `#343335`   | `#DFD7D6`     | `#303338`    | `#BEB7B9`         | `#273842`        |
| `surface-warning-minor`        | hoverActive | `#DAD0CB`   | `#353D41`   | `#D8CFCD`     | `#373B40`    | `#B7AFB1`         | `#2D404B`        |
| `surface-info-minor`           | rest        | `#CFECFF`   | `#0C283B`   | `#D3EBFF`     | `#09283D`    | `#AAD6FA`         | `#07304A`        |
| `surface-info-minor`           | hover       | `#C1E5FD`   | `#113045`   | `#C6E4FD`     | `#0E3047`    | `#9DCFF7`         | `#0B3854`        |
| `surface-info-minor`           | hover2      | `#B4DEFA`   | `#16384F`   | `#B9DDFA`     | `#133851`    | `#90C8F4`         | `#10405F`        |
| `surface-info-minor`           | active      | `#B8E0FB`   | `#0D3C5C`   | `#B9E0FB`     | `#073D5C`    | `#83C5F1`         | `#044062`        |
| `surface-info-minor`           | hoverActive | `#ABD9F8`   | `#124467`   | `#ACD9F8`     | `#0C4567`    | `#75BEED`         | `#08486D`        |
| `data-yellow-light`            | rest        | `#FFF6E5`   | `#211807`   | `#FFF5E7`     | `#211607`    | `#FEEBD1`         | `#271906`        |
| `data-yellow-light`            | hover       | `#FDEFD3`   | `#291F0B`   | `#FDEDD6`     | `#291D0B`    | `#FCE3C1`         | `#2F200A`        |
| `data-yellow-light`            | hover2      | `#FAE8C2`   | `#312610`   | `#FAE5C6`     | `#312410`    | `#F9DBB1`         | `#38270F`        |
| `data-yellow-light`            | active      | `#E2E9E4`   | `#1E2F32`   | `#E0E9E5`     | `#1A2E31`    | `#C2D5D2`         | `#15343D`        |
| `data-yellow-light`            | hoverActive | `#D9E1DB`   | `#24373A`   | `#D6E1DC`     | `#203639`    | `#B8CECA`         | `#1A3C46`        |
| `data-blue-light`              | rest        | `#EDF8FF`   | `#0A1924`   | `#EFF8FF`     | `#0C1A24`    | `#E0F1FE`         | `#0D1E2B`        |
| `data-blue-light`              | hover       | `#E0F2FD`   | `#0F202D`   | `#E2F1FD`     | `#11212D`    | `#D3EAFC`         | `#122534`        |
| `data-blue-light`              | hover2      | `#D3EBFA`   | `#142736`   | `#D6EAFA`     | `#162836`    | `#C7E3F9`         | `#172C3D`        |
| `data-blue-light`              | active      | `#D2EBFB`   | `#0B3049`   | `#D2EBFB`     | `#0A3248`    | `#ABD9F4`         | `#073751`        |
| `data-blue-light`              | hoverActive | `#C5E4F8`   | `#103853`   | `#C5E4F8`     | `#0F3A52`    | `#9ED2F0`         | `#0C3F5B`        |
| `data-yellow`                  | rest        | `#F3A912`   | `#A16B00`   | `#C88700`     | `#9A6700`    | `#C88700`         | `#9A6700`        |
| `data-yellow`                  | hover       | `#EBA200`   | `#AC7306`   | `#BF8000`     | `#A56F06`    | `#BF8000`         | `#A56F06`        |
| `data-yellow`                  | hover2      | `#E29C00`   | `#B77B0D`   | `#B67900`     | `#B0770D`    | `#B67900`         | `#B0770D`        |
| `data-yellow`                  | active      | `#D8A52B`   | `#84722D`   | `#B0881B`     | `#7B6F2C`    | `#998934`         | `#535E3A`        |
| `data-yellow`                  | hoverActive | `#D39D00`   | `#8E7B32`   | `#A98000`     | `#847831`    | `#928124`         | `#5B6740`        |
| `text-primary`                 | rest        | `#13181BF5` | `#F2F5F8F5` | `#14191DF5`   | `#F3F7FAF5`  | `#14191DF5`       | `#F3F7FAF5`      |
| `text-primary`                 | hover       | `#13181B93` | `#F2F5F893` | `#151A1E93`   | `#F4F8FA93`  | `#151A1E93`       | `#F4F8FA93`      |
| `text-primary`                 | hover2      | `#13181B93` | `#F2F5F893` | `#151A1E93`   | `#F4F8FA93`  | `#151A1E93`       | `#F4F8FA93`      |
| `text-primary`                 | active      | `#13181BC4` | `#F2F5F8C4` | `#151A1EC4`   | `#F4F8FAC4`  | `#151A1EC4`       | `#F4F8FAC4`      |
| `text-primary`                 | hoverActive | `#13181BC4` | `#F2F5F8C4` | `#151A1EC4`   | `#F4F8FAC4`  | `#151A1EC4`       | `#F4F8FAC4`      |
