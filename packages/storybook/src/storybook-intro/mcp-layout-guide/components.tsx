import './styles.css';

import type { ReactNode } from 'react';

const ink = '#080808';
const muted = 'rgba(8,8,8,0.56)';
const accent = '#226AF1';

/* На узком экране схема прокручивается вбок, а не сжимается до нечитаемой */
const SchemeScroll = ({ children }: { children: ReactNode }) => (
  <div className="mcpg-scheme-scroll">{children}</div>
);

type RuleProps = {
  id: string;
  num: string;
  group: string;
  title: string;
  why: string;
  bad: string;
  badCaption: string;
  good: string;
  goodCaption: string;
  check: string;
  children?: ReactNode;
};

export const Rule = ({
  id,
  num,
  group,
  title,
  why,
  bad,
  badCaption,
  good,
  goodCaption,
  check,
  children,
}: RuleProps) => (
  <section id={id} className="mcpg-rule">
    <div className="mcpg-rule-head">
      <span className="mcpg-num">{num}</span>
      <span className="mcpg-group">{group}</span>
    </div>
    <h3 className="mcpg-rule-title">{title}</h3>
    <p className="mcpg-why">{why}</p>
    <div className="mcpg-pair">
      <figure className="mcpg-shot mcpg-bad">
        <figcaption className="mcpg-label">✕ Как собирают сейчас</figcaption>
        <img className="mcpg-image" src={bad} alt={badCaption} loading="lazy" />
        <p className="mcpg-caption">{badCaption}</p>
      </figure>
      <figure className="mcpg-shot mcpg-good">
        <figcaption className="mcpg-label">✓ Как надо</figcaption>
        <img
          className="mcpg-image"
          src={good}
          alt={goodCaption}
          loading="lazy"
        />
        <p className="mcpg-caption">{goodCaption}</p>
      </figure>
    </div>
    {children}
    <p className="mcpg-check">
      <b>Как проверить в Pixso.</b> {check}
    </p>
  </section>
);

type ChecklistProps = {
  title: string;
  items: Array<[num: string, text: string]>;
};

export const Checklist = ({ title, items }: ChecklistProps) => (
  <div className="mcpg-checklist">
    <div className="mcpg-checklist-title">{title}</div>
    <ul>
      {items.map(([num, text]) => (
        <li key={num}>
          <span className="mcpg-box" aria-hidden="true" />
          <span className="mcpg-checklist-num">{num}</span>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  </div>
);

type LayerProps = {
  depth?: number;
  icon: string;
  name: string;
  note?: string;
  marker?: string;
  muted?: boolean;
};

export const Layer = ({
  depth = 0,
  icon,
  name,
  note,
  marker,
  muted: isMuted,
}: LayerProps) => (
  <div
    className={isMuted ? 'mcpg-layer mcpg-layer-muted' : 'mcpg-layer'}
    style={{ paddingLeft: 12 + depth * 18 }}
  >
    <span className="mcpg-layer-icon" aria-hidden="true">
      {icon}
    </span>
    <span className="mcpg-layer-name">{name}</span>
    {note && <span className="mcpg-layer-note">{note}</span>}
    {marker && <span className="mcpg-marker">{marker}</span>}
  </div>
);

const PIPELINE_STEPS = [
  ['1', 'Блок в Pixso', 'дизайнер даёт ссылку'],
  ['2', 'MCP Pixso', 'переводит макет в код'],
  ['3', 'Агент и MCP библиотеки', 'подставляет компоненты ДС'],
  ['4', 'Экран', 'на компонентах ДС'],
] as const;

export const Pipeline = () => (
  <SchemeScroll>
    <svg
      className="mcpg-scheme"
      viewBox="0 0 960 146"
      role="img"
      aria-label="Схема: блок в Pixso, MCP Pixso генерирует код, агент с MCP библиотеки заменяет его на компоненты ДС, экран на компонентах ДС"
    >
      {PIPELINE_STEPS.map(([num, title, sub], i) => (
        <g key={num} transform={`translate(${i * 248 + 1}, 20)`}>
          <rect width="214" height="104" rx="12" fill="#F2F5F8" />
          <circle cx="28" cy="30" r="14" fill={accent} />
          <text
            x="28"
            y="35"
            textAnchor="middle"
            fontSize="14"
            fontWeight="600"
            fill="#FFFFFF"
          >
            {num}
          </text>
          <text x="16" y="70" fontSize="14" fontWeight="600" fill={ink}>
            {title}
          </text>
          <text x="16" y="92" fontSize="13" fill={muted}>
            {sub}
          </text>
          {i < PIPELINE_STEPS.length - 1 && (
            <path
              d="M224 52H240M234 46L240 52L234 58"
              fill="none"
              stroke="rgba(8,8,8,0.4)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </g>
      ))}
    </svg>
  </SchemeScroll>
);

const Pin = ({ x, y, label }: { x: number; y: number; label: string }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect
      x="-19"
      y="-12"
      width="38"
      height="24"
      rx="12"
      fill="#C8372D"
      stroke="#FFFFFF"
      strokeWidth="2"
    />
    <text
      y="4.5"
      textAnchor="middle"
      fontSize="13"
      fontWeight="600"
      fill="#FFFFFF"
    >
      {label}
    </text>
  </g>
);

const COLUMNS = [0, 1, 2, 3, 4];
const ROWS = [0, 1, 2];
const ROW_WIDTHS = [
  [104, 88, 120, 72, 0],
  [96, 112, 80, 96, 0],
  [108, 76, 104, 64, 0],
];

/* Экран-пример целиком: где на нём живёт каждое правило */
export const ScreenScheme = () => (
  <SchemeScroll>
    <svg
      className="mcpg-scheme"
      viewBox="0 0 960 436"
      role="img"
      aria-label="Схема экрана «Реестр заявок»: шапка с двумя кнопками, фильтры, таблица. На блоках отмечены номера правил, которые в них нарушают"
    >
      <rect width="960" height="436" rx="12" fill="#F2F5F8" />
      <rect x="24" y="24" width="912" height="388" rx="12" fill="#FFFFFF" />

      <rect x="48" y="48" width="132" height="8" rx="4" fill="#DDE4E9" />
      <text x="48" y="90" fontSize="22" fontWeight="600" fill={ink}>
        Реестр заявок
      </text>
      <rect x="590" y="58" width="164" height="40" rx="20" fill="#E6EBEF" />
      <text
        x="672"
        y="83"
        textAnchor="middle"
        fontSize="14"
        fontWeight="600"
        fill={ink}
      >
        Загрузить реестр
      </text>
      <rect x="764" y="58" width="148" height="40" rx="20" fill="#1A9AF0" />
      <text
        x="838"
        y="83"
        textAnchor="middle"
        fontSize="14"
        fontWeight="600"
        fill="#FFFFFF"
      >
        Создать заявку
      </text>

      {[48, 212, 376].map((x) => (
        <rect
          key={x}
          x={x}
          y="124"
          width="152"
          height="32"
          rx="8"
          fill="#FFFFFF"
          stroke="#D5DEE4"
          strokeWidth="1.5"
        />
      ))}
      {[48, 144, 240].map((x) => (
        <rect
          key={x}
          x={x}
          y="172"
          width="86"
          height="24"
          rx="12"
          fill="#E6EBEF"
        />
      ))}

      <rect
        x="48"
        y="228"
        width="864"
        height="164"
        rx="8"
        fill="#FFFFFF"
        stroke="#D5DEE4"
        strokeWidth="1.5"
      />
      {COLUMNS.map((col) => (
        <rect
          key={col}
          x={56 + col * 170}
          y="236"
          width="164"
          height="30"
          rx="4"
          fill="#C8E6FA"
        />
      ))}
      {ROWS.map((row) => (
        <g key={row}>
          {COLUMNS.slice(0, 4).map((col) => (
            <rect
              key={col}
              x={68 + col * 170}
              y={284 + row * 36}
              width={ROW_WIDTHS[row]?.[col]}
              height="10"
              rx="5"
              fill="#D5DEE4"
            />
          ))}
          <rect
            x="748"
            y={278 + row * 36}
            width="96"
            height="22"
            rx="11"
            fill="#1E9E34"
            fillOpacity={row === 1 ? 0.9 : 0.25}
          />
        </g>
      ))}

      <Pin x={754} y={58} label="R16" />
      <Pin x={912} y={58} label="R1" />
      <Pin x={528} y={124} label="R10" />
      <Pin x={326} y={172} label="R13" />
      <Pin x={480} y={212} label="R11" />
      <Pin x={912} y={228} label="R12" />
      <Pin x={198} y={251} label="R2" />
      <Pin x={344} y={325} label="R3" />
      <Pin x={844} y={325} label="R7" />
    </svg>
  </SchemeScroll>
);

type SchemeItem = {
  name: string;
  note: string;
  before: [x: number, width: number];
  after: [x: number, width: number];
};

const CONSTRAINTS: SchemeItem[] = [
  {
    name: 'Left',
    note: 'держится слева',
    before: [14, 40],
    after: [14, 40],
  },
  {
    name: 'Right',
    note: 'держится справа',
    before: [56, 40],
    after: [106, 40],
  },
  {
    name: 'Left & Right',
    note: 'тянется',
    before: [14, 82],
    after: [14, 132],
  },
  { name: 'Center', note: 'по центру', before: [35, 40], after: [60, 40] },
  { name: 'Scale', note: 'в пропорции', before: [14, 40], after: [20, 58] },
];

export const ConstraintsScheme = () => (
  <SchemeScroll>
    <svg
      className="mcpg-scheme"
      viewBox="0 0 960 226"
      role="img"
      aria-label="Как слой ведёт себя при растягивании родительского фрейма для привязок Left, Right, Left and Right, Center и Scale"
    >
      {CONSTRAINTS.map(({ name, note, before, after }, i) => (
        <g key={name} transform={`translate(${i * 192 + 10}, 0)`}>
          <text y="22" fontSize="15" fontWeight="600" fill={ink}>
            {name}
          </text>
          <rect
            y="40"
            width="110"
            height="56"
            rx="6"
            fill="#FFFFFF"
            stroke="rgba(0,0,0,0.25)"
          />
          <rect
            x={before[0]}
            y="54"
            width={before[1]}
            height="28"
            rx="4"
            fill={accent}
            fillOpacity="0.85"
          />
          <text y="118" fontSize="12" fill={muted}>
            фрейм растянули
          </text>
          <rect
            y="130"
            width="160"
            height="56"
            rx="6"
            fill="#FFFFFF"
            stroke="rgba(0,0,0,0.25)"
          />
          <rect
            x={after[0]}
            y="144"
            width={after[1]}
            height="28"
            rx="4"
            fill={accent}
            fillOpacity="0.85"
          />
          <text y="214" fontSize="13" fill={ink}>
            {note}
          </text>
        </g>
      ))}
    </svg>
  </SchemeScroll>
);

const SIZING: Array<SchemeItem & { code: string }> = [
  {
    name: 'Fixed',
    note: 'ширина задана числом',
    code: 'в коде: пиксели',
    before: [14, 70],
    after: [14, 70],
  },
  {
    name: 'Hug',
    note: 'ширина по содержимому',
    code: 'в коде: по содержимому',
    before: [14, 52],
    after: [14, 52],
  },
  {
    name: 'Fill container',
    note: 'ширина по родителю',
    code: 'в коде: растянуть',
    before: [14, 142],
    after: [14, 232],
  },
];

export const SizingScheme = () => (
  <SchemeScroll>
    <svg
      className="mcpg-scheme"
      viewBox="0 0 960 236"
      role="img"
      aria-label="Fixed и Hug не меняют ширину при растягивании родителя, Fill container растягивается вместе с ним"
    >
      {SIZING.map(({ name, note, code, before, after }, i) => (
        <g key={name} transform={`translate(${i * 320 + 10}, 0)`}>
          <text y="22" fontSize="15" fontWeight="600" fill={ink}>
            {name}
          </text>
          <text y="42" fontSize="13" fill={muted}>
            {note}
          </text>
          <rect
            y="56"
            width="170"
            height="52"
            rx="6"
            fill="#FFFFFF"
            stroke="rgba(0,0,0,0.25)"
          />
          <rect
            x={before[0]}
            y="68"
            width={before[1]}
            height="28"
            rx="4"
            fill={accent}
            fillOpacity="0.85"
          />
          <text y="130" fontSize="12" fill={muted}>
            родителя растянули
          </text>
          <rect
            y="142"
            width="260"
            height="52"
            rx="6"
            fill="#FFFFFF"
            stroke="rgba(0,0,0,0.25)"
          />
          <rect
            x={after[0]}
            y="154"
            width={after[1]}
            height="28"
            rx="4"
            fill={accent}
            fillOpacity="0.85"
          />
          <text y="226" fontSize="13" fontWeight="600" fill={ink}>
            {code}
          </text>
        </g>
      ))}
    </svg>
  </SchemeScroll>
);
