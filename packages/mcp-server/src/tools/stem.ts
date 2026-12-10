/**
 * Окончания от длинных к коротким. `ам` и `ям` нужны для дательного
 * множественного: «по месяцам» → «месяц».
 */
const ENDINGS = [
  'иями',
  'ями',
  'ами',
  'ого',
  'его',
  'ому',
  'ему',
  'иях',
  'ях',
  'ах',
  'ией',
  'ей',
  'ой',
  'ий',
  'ый',
  'ая',
  'яя',
  'ое',
  'ее',
  'ие',
  'ые',
  'ым',
  'им',
  'ом',
  'ем',
  'ам',
  'ям',
  'ую',
  'юю',
  'ов',
  'ев',
  'ью',
  'ия',
  'ья',
  'ить',
  'ать',
  'ять',
  'еть',
  'а',
  'я',
  'ы',
  'и',
  'е',
  'о',
  'у',
  'ю',
  'ь',
].sort((a, b) => b.length - a.length);

const MIN_STEM_LENGTH = 4;

/**
 * Грубая основа русского слова: отрезает самое длинное окончание из списка,
 * если остаётся не меньше четырёх букв. Слова не только из русских букв
 * (LineChart, KPI) возвращаются без изменений.
 */
export function stemRu(word: string): string {
  if (!/^[а-яё]+$/iu.test(word)) return word;
  const normalized = word.replace(/ё/gu, 'е').replace(/Ё/gu, 'Е');
  const ending = ENDINGS.find((e) => normalized.toLowerCase().endsWith(e));
  if (!ending) return normalized;
  const stem = normalized.slice(0, -ending.length);
  return stem.length >= MIN_STEM_LENGTH ? stem : normalized;
}
