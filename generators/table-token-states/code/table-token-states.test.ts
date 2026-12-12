import { describe, expect, it } from 'vitest';

import {
  getTableStateColors,
  type TableSemanticTokens,
} from './table-state-colors';
import {
  STEP,
  THEMES,
  RAY_SHARE,
  buildTableColors,
  deltaE,
  deriveStates,
  fillStates,
  flattenHex,
  detectGroup,
  defaultUsage,
  hexToOklch,
  oklchToHex,
  stepHex,
  type ThemeName,
  STEP_FACTOR,
} from './table-token-states';
import {
  CELL,
  SEMANTIC,
  TABLE_COLORS,
  THEME_SETTINGS,
} from './table-token-sources';

const KNOWN: ThemeName[] = ['light', 'dark', 'betaCoreLight', 'betaCoreDark'];
const colors = buildTableColors(TABLE_COLORS, SEMANTIC, THEME_SETTINGS, CELL);

/** Ключи покоя: совпадают со спекой 15.09 (table-state-colors.ts). Выделение считается иначе — наложением. */
const SAME_AS_SPEC = [
  'bgCell',
  'bgHeader',
  'bgHeaderHasFocus',
  'bgGroupHeader',
  'selectionCheckboxBg',
  'selectionServiceBg',
  'textDark',
  'borderColor',
  'accentColor',
  'errorOutlineColor',
  'fadeWhite',
  'fadeGray',
];
/** Ключи hover: спека 15.09 считалась долей луча 1; с версии 1.6 доля 0,75, а при доле 1 формула даёт ровно спеку. */
const HOVER_AS_SPEC: [string, 'surfaceSolidCard' | 'surfaceAccentMinor'][] = [
  ['bgRowHovered', 'surfaceSolidCard'],
  ['bgHeaderHovered', 'surfaceAccentMinor'],
  ['bgGroupHeaderHovered', 'surfaceAccentMinor'],
  ['bgSelectedRowHovered', 'surfaceAccentMinor'],
  ['bgServiceRowHovered', 'surfaceAccentMinor'],
];
/** Раздел «Наложение цветов (for dev)» макета «Выделение ячеек»: подложка + surface-transparent-accent = результат. */
const DOC_LIGHT: [string, string][] = [
  ['#EDF8FF', '#D2EBFB'],
  ['#ECF6FC', '#D1E9F8'],
  ['#FFF6E5', '#E2E9E4'],
  ['#FFE0E3', '#E2D6E2'],
  ['#1A9E321F', '#C9E6E5'],
  ['#FA5F051F', '#E1E0E1'],
];
const DOC_DARK: [string, string][] = [
  ['#0A1924', '#0B304A'],
  ['#071A26', '#09314B'],
  ['#211807', '#1D2F33'],
  ['#4A0D13', '#3E263C'],
  ['#1A9E3233', '#0B3C3D'],
  ['#FA5F0533', '#2F3236'],
];
const maxChannelDiff = (a: string, b: string) =>
  Math.max(
    ...[1, 3, 5].map((i) =>
      Math.abs(
        parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16),
      ),
    ),
  );

describe('модель «токен + состояние» против спеки 15.09', () => {
  for (const theme of KNOWN) {
    it(`${theme}: неизменённые ключи совпадают с table-state-colors.ts`, () => {
      const tokens = {
        surfaceSolidCard: SEMANTIC.surfaceSolidCard.values[theme],
        surfaceSolidPrimary: SEMANTIC.surfaceSolidPrimary.values[theme],
        backgroundPrimary: SEMANTIC.backgroundPrimary.values[theme],
        surfaceAccentMinor: SEMANTIC.surfaceAccentMinor.values[theme],
        surfaceAccent: SEMANTIC.surfaceAccent.values[theme],
        outlineAccent: SEMANTIC.outlineAccent.values[theme],
        outlineSolidPrimary: SEMANTIC.outlineSolidPrimary.values[theme],
        textPrimary: SEMANTIC.textPrimary.values[theme],
        surfaceNegative: SEMANTIC.surfaceNegative.values[theme],
        dataYellow: SEMANTIC.dataYellow.values[theme],
      } as TableSemanticTokens;
      const spec = getTableStateColors(
        tokens,
        THEME_SETTINGS[theme].mode,
      ) as Record<string, string>;
      for (const key of SAME_AS_SPEC)
        expect(colors[key][theme], key).toBe(spec[key]);
      const { mode, stepFactor } = THEME_SETTINGS[theme];
      const card = flattenHex(SEMANTIC.surfaceSolidCard.values[theme]!);
      const d = STEP * (stepFactor ?? STEP_FACTOR[mode]);
      for (const [key, source] of HOVER_AS_SPEC) {
        const rest = flattenHex(SEMANTIC[source].values[theme]!, card);
        const slope =
          source === 'surfaceSolidCard'
            ? flattenHex(SEMANTIC.surfaceSolidPrimary.values[theme]!, card)
            : undefined;
        expect(stepHex(rest, d, mode, slope, 1), key).toBe(spec[key]);
      }
    });
  }

  it('выделение — наложение surface-transparent-accent: значения макета, light и dark, ±1 канал', () => {
    for (const [base, expected] of DOC_LIGHT)
      expect(
        maxChannelDiff(
          fillStates(base, 'light', { selectionHex: '#118CDF1F' }).active!,
          expected,
        ),
        base,
      ).toBeLessThanOrEqual(1);
    for (const [base, expected] of DOC_DARK)
      expect(
        maxChannelDiff(
          fillStates(base, 'dark', {
            cardHex: '#060A0C',
            selectionHex: '#118CDF33',
          }).active!,
          expected,
        ),
        base,
      ).toBeLessThanOrEqual(1);
  });

  it('выделение на белом и в отмеченной строке — как в старом коде: #E2F1FB и #D1E9F8', () => {
    expect(colors.selectionActiveBg.light).toBe('#E2F1FB');
    expect(colors.accentLight.light).toBe('#E2F1FB');
    expect(colors.selectionActiveCheckboxBg.light).toBe('#D1E9F8');
    expect(colors.selectionServiceActiveBg.light).toBe('#D1E9F8');
  });

  it('hover на выделении показывается: +1δ по лучу от цвета выделения', () => {
    const pairs = [
      ['selectionActiveHoveredBg', 'selectionActiveBg'],
      ['selectionActiveCheckboxHoveredBg', 'selectionActiveCheckboxBg'],
      ['bgHeaderSelectedHovered', 'selectionServiceActiveBg'],
      ['bgEditableCellActiveHovered', 'bgEditableCellActive'],
      ['bgCellNegativeActiveHovered', 'bgCellNegativeActive'],
    ] as const;
    for (const theme of KNOWN) {
      const setting = THEME_SETTINGS[theme]!;
      const d = 100 * STEP * (setting.stepFactor ?? STEP_FACTOR[setting.mode]);
      for (const [hovered, base] of pairs) {
        const a = colors[base][theme],
          h = colors[hovered][theme];
        if (!a) {
          expect(h, hovered + ' ' + theme).toBeNull();
          continue;
        }
        expect(h, hovered + ' ' + theme).not.toBe(a);
        expect(Math.abs(deltaE(a, h!) - d), hovered + ' ' + theme).toBeLessThan(
          0.3,
        );
      }
    }
  });

  it('hover2 — второй шаг hover: +1δ от hover, +2δ от покоя (выбранная строка под курсором, решение 07.10)', () => {
    const triples = [
      [
        'bgSelectedRowActiveHovered',
        'bgSelectedRowHovered',
        'selectionCheckboxBg',
      ],
      [
        'bgEditableCellRowActiveHovered',
        'bgEditableCellHovered',
        'bgEditableCell',
      ],
      [
        'editedSuccessfullyCellRowActiveHoverColor',
        'editedSuccessfullyCellHoverColor',
        'editedSuccessfullyCellColor',
      ],
      [
        'bgCellPositiveRowActiveHovered',
        'bgCellPositiveHovered',
        'bgCellPositive',
      ],
      [
        'bgCellNegativeRowActiveHovered',
        'bgCellNegativeHovered',
        'bgCellNegative',
      ],
      [
        'bgCellWarningRowActiveHovered',
        'bgCellWarningHovered',
        'bgCellWarning',
      ],
      ['bgCellInfoRowActiveHovered', 'bgCellInfoHovered', 'bgCellInfo'],
    ] as const;
    for (const theme of KNOWN) {
      const setting = THEME_SETTINGS[theme]!;
      const d = 100 * STEP * (setting.stepFactor ?? STEP_FACTOR[setting.mode]);
      for (const [second, first, rest] of triples) {
        const r = colors[rest][theme],
          h1 = colors[first][theme],
          h2 = colors[second][theme];
        if (!r) {
          expect(h2, second + ' ' + theme).toBeNull();
          continue;
        }
        expect(
          Math.abs(deltaE(h1!, h2!) - d),
          second + ' ' + theme,
        ).toBeLessThan(0.3);
        expect(
          Math.abs(deltaE(r, h2!) - 2 * d),
          second + ' ' + theme,
        ).toBeLessThan(0.5);
        expect(
          Math.abs(hexToOklch(h2!).h - hexToOklch(h1!).h),
          second + ' ' + theme,
        ).toBeLessThan(3);
      }
    }
    // выбранная строка с нажатым чекбоксом под курсором в light — не темнее сегодняшнего «выделения в отмеченной строке»
    expect(
      deltaE(
        colors.bgSelectedRowActiveHovered.light!,
        colors.selectionActiveCheckboxBg.light!,
      ),
    ).toBeLessThan(1);
  });

  it('hover2 произвольного цвета = hover от его hover-цвета (так считали прототип и примерки)', () => {
    const opts = {
      cardHex: '#FFFFFF',
      primaryHex: '#F2F5F8',
      selectionHex: '#118CDF1F',
    } as const;
    for (const hex of [
      '#ECF6FC',
      '#FFF6E5',
      '#1A9E321F',
      '#FFE0E3',
      '#FA5F051F',
      '#CFECFF',
    ]) {
      const s = fillStates(hex, 'light', opts);
      expect(s.hover2, hex).toBe(fillStates(s.hover!, 'light', opts).hover);
    }
    const card = fillStates('#FFFFFF', 'light', { ...opts, achromatic: true });
    expect(card.hover2).toBe(
      fillStates(card.hover!, 'light', { ...opts, achromatic: true }).hover,
    );
    expect(fillStates('#FFFFFF', 'light').hover2).toBeNull();
  });

  it('редактируемая ячейка в выделении — наложение на её цвет', () => {
    const s = deriveStates(SEMANTIC.dataYellowLight, THEME_SETTINGS, CELL);
    expect(colors.bgEditableCellActive.light).toBe(s.light!.active);
    expect(colors.bgEditableCellActive.light).toBe(
      fillStates('#FFF6E5', 'light', { selectionHex: '#118CDF1F' }).active,
    );
    expect(colors.bgEditableCellActive.dark).toBe(
      fillStates('#211807', 'dark', {
        cardHex: '#060A0C',
        selectionHex: '#118CDF33',
      }).active,
    );
  });

  it('редактирование — data-yellow-light / data-blue-light; в beta и контрастной пара data-*-soft', () => {
    expect(colors.bgEditableCell.light).toBe('#FFF6E5');
    expect(colors.bgEditableCell.dark).toBe('#211807');
    expect(colors.editedSuccessfullyCellColor.light).toBe('#EDF8FF');
    expect(colors.bgEditableCell.betaCoreLight).toBe('#FFF5E7');
    expect(colors.editedSuccessfullyCellColor.betaCoreDark).toBe('#0C1A24');
    expect(colors.bgEditableCell.highContrastLight).toBe('#FEEBD1');
    expect(colors.editedSuccessfullyCellColor.highContrastDark).toBe('#0D1E2B');
    expect(SEMANTIC.dataYellowLight.names?.betaCoreLight).toBe(
      'data-yellow-soft',
    );
    expect(SEMANTIC.dataBlueLight.names?.betaCoreDark).toBe('data-blue-soft');
    expect(SEMANTIC.dataYellowLight.names?.highContrastLight).toBe(
      'data-yellow-soft',
    );
    expect(SEMANTIC.dataBlueLight.names?.highContrastDark).toBe(
      'data-blue-soft',
    );
    expect('names' in SEMANTIC.surfaceAccentMinor).toBe(false);
  });
});

describe('шесть тем', () => {
  it('у каждого ключа ровно шесть тем', () => {
    for (const record of Object.values(colors))
      expect(Object.keys(record)).toEqual([...THEMES]);
  });

  it('highContrastDark (правила OKLCH от Beta Dark, 27.10): подложки ×1,25, сетка 3:1, шаг ×1,2', () => {
    expect(THEME_SETTINGS.highContrastDark.stepFactor).toBe(1.2);
    expect(colors.bgCell.highContrastDark).toBe('#060A0D');
    expect(colors.bgHeader.highContrastDark).toBe('#0D1E2B');
    expect(
      deltaE(
        colors.bgHeader.highContrastDark!,
        colors.bgCell.highContrastDark!,
      ),
    ).toBeGreaterThan(
      deltaE(colors.bgHeader.betaCoreDark!, colors.bgCell.betaCoreDark!),
    );
    expect(colors.borderColor.highContrastDark).toBe('#535F67');
    expect(colors.accentColor.highContrastDark).toBe('#23A1EE');
    expect(colors.errorOutlineColor.highContrastDark).toBe('#DA0035');
    expect(
      deltaE(
        colors.bgCell.highContrastDark!,
        colors.bgRowHovered.highContrastDark!,
      ),
    ).toBeCloseTo(100 * STEP * 1.2, 0);
  });

  it('highContrastLight (правила OKLCH от Beta Light, 27.10): подложки k 2, выделение 24 %, шаг ×1', () => {
    expect(THEME_SETTINGS.highContrastLight.stepFactor).toBe(1);
    expect(colors.bgCell.highContrastLight).toBe('#FFFFFF');
    for (const [key, record] of Object.entries(colors))
      expect(record.highContrastLight, key).not.toBeNull();
    expect(colors.bgHeader.highContrastLight).toBe('#E0F1FE');
    expect(colors.bgRowHovered.highContrastLight).not.toBe('#FFFFFF');
    expect(colors.selectionActiveBg.highContrastLight).toBe(
      flattenHex('#0890D63E', '#FFFFFF'),
    );
    expect(colors.fadeGray.highContrastLight).toBe('#E9EFF3');
    expect(colors.borderColor.highContrastLight).toBe('#8997A0');
  });

  it('null в результате нет ни у одного ключа ни в одной теме', () => {
    for (const [key, record] of Object.entries(colors))
      for (const t of THEMES) expect(record[t], key + ' ' + t).not.toBeNull();
  });
});

describe('группа и правило', () => {
  it('группа по имени токена и использование по умолчанию', () => {
    expect(detectGroup('surface-accent-minor')).toBe('surface');
    expect(detectGroup('--text-primary')).toBe('text');
    expect(detectGroup('outlineSolidPrimary')).toBe('outline');
    expect(detectGroup('data-yellow-light')).toBe('data');
    expect(detectGroup('background-primary')).toBe('background');
    expect(defaultUsage('surface')).toBe('fill');
    expect(defaultUsage('data')).toBe('fill');
    expect(defaultUsage('text')).toBe('text');
    expect(defaultUsage('outline')).toBe('outline');
    expect(defaultUsage('background')).toBe('static');
  });

  it('text: состояния из темы, формула не применяется', () => {
    expect(
      deriveStates(SEMANTIC.textPrimary, THEME_SETTINGS, CELL).light,
    ).toEqual({
      rest: '#13181BF5',
      hover: '#13181B93',
      hover2: '#13181B93',
      active: '#13181BC4',
      hoverActive: '#13181BC4',
    });
  });

  it('заливка: hover отстоит от токена на δ в ΔEok; active — наложение выделения', () => {
    const states = deriveStates(
      SEMANTIC.surfaceAccentMinor,
      THEME_SETTINGS,
      CELL,
    );
    for (const theme of KNOWN) {
      const k = THEME_SETTINGS[theme].mode === 'dark' ? 1.2 : 1;
      const s = states[theme]!;
      expect(deltaE(s.rest, s.hover!)).toBeCloseTo(100 * STEP * k, 0);
      expect(s.active).toBe(
        flattenHex(SEMANTIC.surfaceTransparentAccent.values[theme]!, s.rest),
      );
    }
  });

  it('fillStates для произвольного hex совпадает с состояниями токена с тем же hex', () => {
    const s = fillStates('#1A9E321F', 'light', { selectionHex: '#118CDF1F' });
    expect(s).toEqual(
      deriveStates(SEMANTIC.surfaceTransparentPositive, THEME_SETTINGS, CELL)
        .light,
    );
    expect(s.rest).toBe('#E3F3E6');
    expect(colors.bgCellPositiveActive.light).toBe(s.active);
    const dark = fillStates('#1A9E3233', 'dark', {
      cardHex: '#060A0C',
      selectionHex: '#118CDF33',
    });
    expect(dark).toEqual(
      deriveStates(SEMANTIC.surfaceTransparentPositive, THEME_SETTINGS, CELL)
        .dark,
    );
    expect(fillStates('#FFFFFF', 'light').hover).toBeNull();
    expect(fillStates('#FFFFFF', 'light').active).toBeNull();
    expect(
      fillStates('#FFFFFF', 'light', { primaryHex: '#F2F5F8' }).hover,
    ).toBe(colors.bgRowHovered.light);
    expect(
      fillStates('#FFFFFF', 'light', { selectionHex: '#118CDF1F' }).active,
    ).toBe('#E2F1FB');
  });

  it('доля луча 0,75 (версия 1.6): хрома проходит 75 % пути к лучу, длина шага прежняя; при доле 1 формула версии 1.5', () => {
    expect(RAY_SHARE).toBe(0.75);
    // светлые ступени в светлой теме, тёмные в тёмной: так их и используют заливками
    const CASES: ['light' | 'dark', string[]][] = [
      [
        'light',
        ['#EFF8FF', '#FFF5E7', '#D3EBFF', '#FEDFDE', '#E5FFE5', '#62BDFF'],
      ],
      [
        'dark',
        ['#0C1A24', '#211607', '#480B11', '#0F2D11', '#09283D', '#005483'],
      ],
    ];
    for (const [mode, hexes] of CASES) {
      for (const hex of hexes) {
        const d = STEP * STEP_FACTOR[mode];
        const A = mode === 'light' ? 1 : 0;
        const b = hexToOklch(hex);
        const sigma = b.c / Math.abs(b.l - A);
        const h = stepHex(hex, d, mode);
        expect(deltaE(hex, h), `${hex} ${mode} ΔE`).toBeCloseTo(100 * d, 0);
        const o = hexToOklch(h);
        expect(
          Math.abs(o.c - (b.c + RAY_SHARE * (sigma * Math.abs(o.l - A) - b.c))),
          `${hex} ${mode} C`,
        ).toBeLessThan(0.003);
        const dl = d / Math.sqrt(1 + sigma * sigma);
        const l = mode === 'light' ? b.l - dl : b.l + dl;
        expect(
          stepHex(hex, d, mode, undefined, 1),
          `${hex} ${mode} доля 1`,
        ).toBe(oklchToHex({ l, c: sigma * Math.abs(l - A), h: b.h }));
      }
    }
    // светлая ступень палитры: при доле 1 нажатие шло по краю sRGB (#D3ECFF), при 0,75 уходит внутрь
    const p1 = stepHex(
      stepHex('#EFF8FF', STEP, 'light', undefined, 1),
      STEP,
      'light',
      undefined,
      1,
    );
    const p75 = stepHex(stepHex('#EFF8FF', STEP, 'light'), STEP, 'light');
    expect(p1).toBe('#D3ECFF');
    expect(hexToOklch(p75).c).toBeLessThan(hexToOklch(p1).c);
  });

  it('насыщенный токен как заливка: выход за sRGB снимается уменьшением хромы, тон сохраняется', () => {
    const s = deriveStates(SEMANTIC.surfaceAccent, THEME_SETTINGS, CELL, 'fill')
      .light!;
    for (const hex of Object.values(s)) expect(hex).toMatch(/^#[0-9A-F]{6}$/);
    expect(
      Math.abs(hexToOklch(s.hover!).h - hexToOklch(s.rest).h),
    ).toBeLessThan(3);
  });
});
