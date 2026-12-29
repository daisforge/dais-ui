// Сравнение DOM-контракта stories со снимком и списком известных расхождений.
//
// Сочетание — нехешированные классы и имена data-атрибутов одного элемента,
// строкой `Box-root ext-container [data-opened]`. Снимок хранит для каждого
// сочетания story, сколько элементов несут все его имена: столько элементов
// находит селектор потребителя `.Box-root.ext-container[data-opened]`.
// Сравнивать наборы имён по story мало: `Box-root`, пропавший у одного
// элемента, остаётся в story на соседних, и пропажу не видно.
//
// Правила сверки:
// - элементов, несущих все имена сочетания из снимка, должно быть не меньше,
//   чем в снимке. Лишние имена у элемента и лишние элементы не мешают;
// - имя, которого в снимке story нет, — новое: оно станет контрактом, и снимок
//   нужно обновить. Новое сочетание уже известных имён ошибкой не считается —
//   иначе исправление пропажи требовало бы править снимок, а не только список
//   известных расхождений.
//
// Известные расхождения: { [сочетание]: { [story]: число } } — сколько
// элементов с этим сочетанием не хватает в story.

// По кодам символов, а не по локали: порядок в снимке не зависит от машины.
const compare = (a, b) => {
  if (a < b) return -1;
  return a > b ? 1 : 0;
};
const sorted = (values) => [...values].sort(compare);
const sortedObject = (object) =>
  Object.fromEntries(
    sorted(Object.keys(object)).map((key) => [key, object[key]]),
  );

const tokensOf = (signature) => signature.split(' ');

/**
 * Сочетание имён одного элемента. Имя data-атрибута — в скобках, чтобы не
 * спутать с классом.
 *
 * @param {string[]} classNames нехешированные классы
 * @param {string[]} dataNames имена data-атрибутов
 * @returns {string} пустая строка, если имён нет
 */
export const signatureOf = (classNames, dataNames) =>
  [
    ...sorted(new Set(classNames)),
    ...sorted(new Set(dataNames)).map((name) => `[${name}]`),
  ].join(' ');

/**
 * Элементы story, разобранные для подсчёта.
 *
 * @param {Record<string, number>} elements сочетание → число элементов с ним
 */
const parseElements = (elements) =>
  Object.entries(elements).map(([signature, count]) => ({
    tokens: new Set(tokensOf(signature)),
    count,
  }));

/** Сколько элементов несут все имена сочетания. */
const countCovering = (parsed, signature) => {
  const wanted = tokensOf(signature);
  return parsed.reduce(
    (sum, { tokens, count }) =>
      wanted.every((token) => tokens.has(token)) ? sum + count : sum,
    0,
  );
};

const namesOf = (signatures) => new Set(signatures.flatMap(tokensOf));

/**
 * @param {Record<string, Record<string, number>>} snapshot story → сочетание →
 *   сколько элементов должны нести все его имена
 * @param {Record<string, Record<string, number>>} actual story → сочетание →
 *   сколько элементов прогона несут в точности его
 * @returns {{ missing: Record<string, Record<string, { required: number, found: number }>>, added: Record<string, string[]> }}
 *   missing: сочетание → story → сколько элементов нужно и сколько есть;
 *   added: имя, которого нет в снимке story → stories, где оно появилось
 */
export function diffContracts(snapshot, actual) {
  const diff = { missing: {}, added: {} };
  sorted(Object.keys(actual)).forEach((story) => {
    const before = snapshot[story];
    if (!before) return;
    const parsed = parseElements(actual[story]);
    Object.entries(before).forEach(([signature, required]) => {
      const found = countCovering(parsed, signature);
      if (found >= required) return;
      diff.missing[signature] ??= {};
      diff.missing[signature][story] = { required, found };
    });
    const known = namesOf(Object.keys(before));
    sorted(namesOf(Object.keys(actual[story]))).forEach((name) => {
      if (known.has(name)) return;
      diff.added[name] ??= [];
      diff.added[name].push(story);
    });
  });
  return diff;
}

const STORIES_SHOWN = 5;

/**
 * @param {Record<string, Record<string, string>>} entries имя → story → пояснение
 *   (пустая строка — без пояснения)
 */
const formatEntries = (entries, note = () => '') =>
  sorted(Object.keys(entries)).map((name) => {
    const stories = sorted(Object.keys(entries[name]));
    const shown = stories
      .slice(0, STORIES_SHOWN)
      .map((story) =>
        entries[name][story] ? `${story}: ${entries[name][story]}` : story,
      )
      .join(', ');
    const rest =
      stories.length > STORIES_SHOWN
        ? ` и ещё ${stories.length - STORIES_SHOWN}`
        : '';
    return `  ${name} — stories: ${stories.length} (${shown}${rest})${note(name, stories[0])}`;
  });

/**
 * Уточнение к пропавшему сочетанию: каких его имён в story не осталось вовсе.
 * Если остались все, они разошлись по разным элементам или элементов с ними
 * стало меньше.
 */
function lossNote(signature, elements) {
  const present = namesOf(Object.keys(elements));
  const gone = tokensOf(signature).filter((token) => !present.has(token));
  return gone.length
    ? `\n      в story больше нет: ${gone.join(' ')}`
    : '\n      все имена в story есть, но вместе — на меньшем числе элементов';
}

/**
 * Сверяет расхождения со списком известных: падает и новое расхождение, и
 * запись, которая исправлена, но не удалена.
 *
 * @param {object} input
 * @param {Record<string, Record<string, number>>} input.snapshot контракт из снимка
 * @param {Record<string, Record<string, number>>} input.actual элементы прогона
 * @param {Record<string, Record<string, number>>} input.known известные расхождения
 * @param {boolean} input.partial прогон адресный: stories вне прогона не сверяются
 * @param {string[]} [input.unverified] stories прогона, у которых DOM снять не удалось
 * @returns {string[]} строки отчёта; пусто — контракт сошёлся
 */
export function findProblems({
  snapshot,
  actual,
  known,
  partial,
  unverified = [],
}) {
  const problems = [];
  const visited = new Set([...Object.keys(actual), ...unverified]);
  if (unverified.length)
    problems.push(
      'DOM не снят — story упала или не дорисовалась, контракт не проверен:',
      ...sorted(unverified).map((story) => `  ${story}`),
    );

  const newStories = Object.keys(actual).filter((story) => !snapshot[story]);
  if (newStories.length)
    problems.push(
      'Stories нет в снимке:',
      ...sorted(newStories).map((story) => `  ${story}`),
      'Новая story — обновите снимок: npm run dom-contract:update.',
    );
  if (!partial) {
    const gone = Object.keys(snapshot).filter((story) => !visited.has(story));
    if (gone.length)
      problems.push(
        'Stories есть в снимке, но в прогоне их DOM не снимался:',
        ...sorted(gone).map((story) => `  ${story}`),
        'Story удалена, переименована или получила screenshot.skip — обновите снимок: npm run dom-contract:update.',
      );
  }

  const { missing, added } = diffContracts(snapshot, actual);
  const lost = {};
  Object.entries(missing).forEach(([signature, stories]) => {
    Object.entries(stories).forEach(([story, { required, found }]) => {
      const listed = known[signature]?.[story] ?? 0;
      if (required - found <= listed) return;
      lost[signature] ??= {};
      lost[signature][story] =
        `нужно ${required}, есть ${found}${listed ? `, в списке известных −${listed}` : ''}`;
    });
  });
  const stale = {};
  Object.entries(known).forEach(([signature, stories]) => {
    Object.entries(stories).forEach(([story, listed]) => {
      const { required = 0, found = 0 } = missing[signature]?.[story] ?? {};
      const lacking = required - found;
      // Исправлена — DOM story снят, и элементов не хватает меньше, чем
      // записано. Story, которой в полном прогоне не было вовсе, удалена:
      // запись о ней тоже лишняя.
      const checked = actual[story]
        ? lacking < listed
        : !partial && !visited.has(story);
      if (!checked) return;
      stale[signature] ??= {};
      stale[signature][story] = actual[story]
        ? `в списке −${listed}, не хватает ${lacking}`
        : 'story нет в прогоне';
    });
  });
  if (Object.keys(lost).length)
    problems.push(
      'Пропали из DOM — элементов, несущих все имена сочетания, меньше, чем в снимке:',
      ...formatEntries(lost, (signature, story) =>
        lossNote(signature, actual[story]),
      ),
      'По этим именам стилизуют потребители. Верните имя; если оно убрано намеренно — обновите снимок: npm run dom-contract:update.',
    );
  if (Object.keys(added).length)
    problems.push(
      'Появились в DOM — имени нет в снимке story:',
      ...formatEntries(
        Object.fromEntries(
          Object.entries(added).map(([name, stories]) => [
            name,
            Object.fromEntries(stories.map((story) => [story, ''])),
          ]),
        ),
      ),
      'Новое имя станет контрактом. Намеренно — обновите снимок: npm run dom-contract:update.',
    );
  if (Object.keys(stale).length)
    problems.push(
      'Исправлено, но осталось в списке известных расхождений:',
      ...formatEntries(stale),
      'Удалите эти записи из packages/storybook/__dom-contract__/known-diffs.json или уменьшите в них число.',
    );
  return problems;
}

/**
 * Снимок описывает желаемый DOM. Обновление переносит в него DOM прогона, но
 * не снижает требование к сочетаниям из списка известных расхождений: иначе
 * пропажа стала бы нормой. У такого сочетания остаётся число из прежнего
 * снимка, а если его там нет — число элементов прогона плюс недостающие по
 * списку. Адресный прогон обновляет только свои stories.
 */
export function updatedSnapshot({ snapshot, actual, known, partial }) {
  const next = partial ? { ...snapshot } : {};
  Object.entries(actual).forEach(([story, elements]) => {
    const parsed = parseElements(elements);
    const lacking = Object.fromEntries(
      Object.entries(known)
        .filter(([, stories]) => stories[story])
        .map(([signature, stories]) => [signature, stories[story]]),
    );
    const required = (signature) => {
      const found = countCovering(parsed, signature);
      if (!lacking[signature]) return found;
      return Math.max(
        found,
        snapshot[story]?.[signature] ?? found + lacking[signature],
      );
    };
    next[story] = Object.fromEntries(
      sorted(new Set([...Object.keys(elements), ...Object.keys(lacking)])).map(
        (signature) => [signature, required(signature)],
      ),
    );
  });
  return sortedObject(next);
}

/** Число сочетаний в списке известных расхождений — метрика M2. */
export const countKnown = (known) => Object.keys(known).length;
