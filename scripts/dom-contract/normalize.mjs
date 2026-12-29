// Из снятого DOM story оставляет контракт: сочетания нехешированных классов
// и имён data-атрибутов на элементах. Хешированное имя меняется при любой
// правке стилей, и потребитель на него не опирается, поэтому в снимок оно не
// попадает.
import { signatureOf } from './contract.mjs';

// Идентификатор sc-компонента: `sc-Nxspf`, `sc-ha-dNcR`, `Spinner-sc-d47c168-0`,
// `Button-styles__ButtonText-sc-961ea4c5-0`.
const SC_COMPONENT_ID = /^(?:[\w-]+-)?sc-[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/;
// Имя правила sc — хеш в base52, до шести букв. «ad» sc разбивает дефисом,
// чтобы класс не резали блокировщики рекламы: `hA-dgZQ`.
const isScGeneratedName = (token) =>
  /^[A-Za-z]{4,6}$/.test(token.replace(/([aA])-(?=[dD])/g, '$1'));

// Имя linaria: буква и хеш murmurhash2 в base36 — до семи знаков, причём
// семизначный начинается с 1.
const LINARIA = '[a-z](?:1[a-z0-9]{6}|[a-z0-9]{5,6})';

const HASHED = [
  // CSS-модули ui-kit, имена Vite по умолчанию: `_root_19lnt_12`
  /^_[A-Za-z0-9-]+_[a-z0-9]{5}_\d+$/,
  // CSS-модули атомов: `EmbeddedButton_module_root__987f9d6d`
  /__[0-9a-f]{8}$/,
  // CSS-модули атомов без имени: `_10lf5dp`
  /^_[a-z0-9]{6,7}$/,
  // linaria с версией пакета (react-data-grid): `rnvodz57-0-0-beta-43`
  new RegExp(`^${LINARIA}\\d+-\\d+-\\d+(?:-[a-z]+-\\d+)?$`),
  // linaria в glide-data-grid: `gdg-s1dgczr6`, `gdg-wmyidgi`. Статический
  // класс glide из одного слова в 6–7 букв (сейчас таких нет: `gdg-table`,
  // `gdg-input`, `gdg-style` короче) этот шаблон тоже отбросит.
  new RegExp(`^gdg-${LINARIA}$`),
];

// Классы, которые Storybook ставит на body по параметру layout.
const STORYBOOK = /^sb-(?:show|main)-/;

const VOLATILE = [
  // Идентификатор React.useId внутри класса: `draggable-handle--r30-` (из
  // `:r30:`) зависит от порядка рендера.
  [/-r[0-9a-z]+-$/, '-<id>-'],
  // Номер строки react-data-grid: какие строки отрисованы, решает
  // виртуализация.
  [/^row-idx-\d+$/, 'row-idx-<n>'],
];
const stable = (token) =>
  VOLATILE.reduce(
    (name, [pattern, replacement]) => name.replace(pattern, replacement),
    token,
  );

/**
 * Классы одного элемента без хешированных имён.
 *
 * sc пишет классы элемента в порядке «идентификаторы компонентов, имена их
 * правил, классы потребителя». Имя правила (`kDyOJD`) по виду не отличить от
 * обычного класса, поэтому оно определяется по месту: не больше имён после
 * идентификаторов, чем самих идентификаторов. У sc-компонента с пустым CSS
 * имени правила нет, и короткий буквенный класс (`title`) сразу за его
 * идентификатором будет принят за имя правила — другого признака у sc нет.
 *
 * @param {string} className значение атрибута class
 * @param {ReadonlySet<string>} atomHashed хешированные классы атомов (atoms.mjs)
 * @returns {string[]}
 */
export function contractClasses(className, atomHashed) {
  const kept = [];
  let scIds = 0;
  let scNames = 0;
  className
    .split(/\s+/)
    .filter(Boolean)
    .forEach((token) => {
      if (SC_COMPONENT_ID.test(token)) {
        // Новая группа идентификаторов — у вложенного sc-компонента
        if (scNames > 0) scIds = 0;
        scNames = 0;
        scIds += 1;
        return;
      }
      if (scNames < scIds && isScGeneratedName(token)) {
        scNames += 1;
        return;
      }
      scIds = 0;
      scNames = 0;
      if (
        HASHED.some((pattern) => pattern.test(token)) ||
        STORYBOOK.test(token) ||
        atomHashed.has(token)
      )
        return;
      kept.push(stable(token));
    });
  return kept;
}

/**
 * Элементы story по сочетаниям имён (см. contract.mjs): сколько элементов
 * несут в точности такое сочетание. Элементы без нехешированных имён в
 * контракт не входят.
 *
 * @param {{ elements?: { class: string, data: string[], count?: number }[] }} record запись раннера
 * @param {ReadonlySet<string>} atomHashed
 * @returns {Record<string, number>}
 */
export function normalizeRecord(record, atomHashed) {
  const counts = {};
  (record.elements ?? []).forEach((element) => {
    const signature = signatureOf(
      contractClasses(element.class, atomHashed),
      element.data,
    );
    if (signature)
      counts[signature] = (counts[signature] ?? 0) + (element.count ?? 1);
  });
  return Object.fromEntries(
    Object.keys(counts)
      .sort()
      .map((signature) => [signature, counts[signature]]),
  );
}
