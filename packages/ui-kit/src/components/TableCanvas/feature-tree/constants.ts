export const TREE_ID_KEY = 'treeId';
export const TREE_LVL_KEY = '__treeLvl';
/** Ссылка на исходную запись присутствует только у копий, созданных для дерева. */
export const SUBROW_SOURCE = Symbol('subRowSource');
export const SUBROWS_KEY = 'subRows';

export const TREE_FLATTEN_KEYS = {
  level: 'level',
  parent: 'parent',
  customProps: 'customProps',
} as const;
