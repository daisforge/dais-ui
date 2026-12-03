// Правила в духе eslint-config-airbnb, которых нет в recommended-пресетах.
// Выборка сделана при переходе на ESLint 10: eslint-config-airbnb не
// поддерживает flat config и ESLint 9+. Опции перенесены из действовавшего
// конфига, чтобы код, прошедший старый линт, проходил и этот.
// Вкусовые правила (no-plusplus, no-continue и т. п.), правила форматирования
// (их закрывает Prettier) и правила классовых компонентов в выборку не вошли.

/** Правила ядра ESLint: ошибки и подозрительные конструкции */
export const coreRules = {
    'array-callback-return': ["warn", {"allowImplicit": true, "checkForEach": false, "allowVoid": false}],
    'arrow-body-style': ["error", "as-needed", {"requireReturnForObjectLiteral": false}],
    'consistent-return': ["error"],
    'default-case-last': ["error"],
    'eqeqeq': ["warn", "smart"],
    'guard-for-in': ["error"],
    'new-cap': ["error", {"newIsCap": true, "newIsCapExceptions": [], "capIsNew": false, "capIsNewExceptions": ["Immutable.Map", "Immutable.Set", "Immutable.List"], "properties": true}],
    'no-alert': ["warn"],
    'no-caller': ["warn"],
    'no-constructor-return': ["error"],
    'no-else-return': ["error", {"allowElseIf": false}],
    'no-eval': ["warn"],
    'no-extend-native': ["warn"],
    'no-extra-bind': ["warn"],
    'no-iterator': ["warn"],
    'no-labels': ["warn", {"allowLoop": true, "allowSwitch": false}],
    'no-lone-blocks': ["warn"],
    'no-lonely-if': ["error"],
    'no-multi-assign': ["error"],
    'no-multi-str': ["warn"],
    'no-nested-ternary': ["error"],
    'no-new-func': ["warn"],
    'no-new-wrappers': ["warn"],
    'no-promise-executor-return': ["error"],
    'no-proto': ["error"],
    'no-restricted-exports': ["error", {"restrictedNamedExports": ["default", "then"]}],
    'no-restricted-globals': ["error", "addEventListener", "blur", "close", "closed", "confirm", "defaultStatus", "defaultstatus", "event", "external", "find", "focus", "frameElement", "frames", "history", "innerHeight", "innerWidth", "length", "location", "locationbar", "menubar", "moveBy", "moveTo", "name", "onblur", "onerror", "onfocus", "onload", "onresize", "onunload", "open", "opener", "opera", "outerHeight", "outerWidth", "pageXOffset", "pageYOffset", "parent", "print", "removeEventListener", "resizeBy", "resizeTo", "screen", "screenLeft", "screenTop", "screenX", "screenY", "scroll", "scrollbars", "scrollBy", "scrollTo", "scrollX", "scrollY", "self", "status", "statusbar", "stop", "toolbar", "top"],
    'no-restricted-properties': ["error", {"object": "require", "property": "ensure", "message": "Please use import() instead. More info: https://facebook.github.io/create-react-app/docs/code-splitting"}, {"object": "System", "property": "import", "message": "Please use import() instead. More info: https://facebook.github.io/create-react-app/docs/code-splitting"}],
    'no-return-assign': ["error", "always"],
    'no-script-url': ["warn"],
    'no-self-compare': ["warn"],
    'no-sequences': ["warn"],
    'no-template-curly-in-string': ["warn"],
    'no-undef-init': ["error"],
    'no-unneeded-ternary': ["error", {"defaultAssignment": false}],
    'no-unreachable-loop': ["error", {"ignore": []}],
    'no-useless-computed-key': ["warn"],
    'no-useless-concat': ["warn"],
    'no-useless-rename': ["warn", {"ignoreDestructuring": false, "ignoreImport": false, "ignoreExport": false}],
    'no-useless-return': ["error"],
    'no-void': ["error"],
    'object-shorthand': ["error", "always", {"ignoreConstructors": false, "avoidQuotes": true}],
    'one-var': ["error", "never"],
    'operator-assignment': ["error", "always"],
    'prefer-arrow-callback': ["error", {"allowNamedFunctions": false, "allowUnboundThis": true}],
    'prefer-exponentiation-operator': ["error"],
    'prefer-numeric-literals': ["error"],
    'prefer-object-spread': ["error"],
    'prefer-promise-reject-errors': ["error", {"allowEmptyReject": true}],
    'prefer-regex-literals': ["error", {"disallowRedundantWrapping": true}],
    'prefer-template': ["error"],
    'radix': ["error"],
    'symbol-description': ["error"],
    'yoda': ["error"],
};

/** Аналоги правил ядра с учётом типов TypeScript */
export const typescriptRules = {
  // Базовые версии выключены в пользу @typescript-eslint
  'default-param-last': 'off',
  'no-loop-func': 'off',
  'no-implied-eval': 'off',
  'no-useless-constructor': 'off',
  'no-use-before-define': 'off',
    '@typescript-eslint/default-param-last': ["error"],
    '@typescript-eslint/no-implied-eval': ["error"],
    '@typescript-eslint/no-loop-func': ["error"],
    '@typescript-eslint/no-use-before-define': ["warn", {"functions": false, "classes": false, "variables": false, "typedefs": false}],
    '@typescript-eslint/no-useless-constructor': ["warn"],
    '@typescript-eslint/return-await': ["error", "in-try-catch"],
  '@typescript-eslint/only-throw-error': 'error',
  '@typescript-eslint/no-empty-function': [
    'error',
    { allow: ['arrowFunctions', 'functions', 'methods'] },
  ],
};

/** Правила импортов (eslint-plugin-import-x) */
export const importRules = {
    'import-x/first': ["error"],
    'import-x/newline-after-import': ["error"],
    'import-x/no-absolute-path': ["error"],
    'import-x/no-amd': ["error"],
    'import-x/no-dynamic-require': ["error"],
    'import-x/no-import-module-exports': ["error", {"exceptions": []}],
    'import-x/no-mutable-exports': ["error"],
    'import-x/no-named-default': ["error"],
    'import-x/no-relative-packages': ["error"],
    'import-x/no-self-import': ["error"],
    'import-x/no-useless-path-segments': ["error", {"commonjs": true}],
    'import-x/no-webpack-loader-syntax': ["error"],
};

/** Доступность: сверх recommended у eslint-plugin-jsx-a11y-x */
export const a11yRules = {
  'jsx-a11y-x/no-autofocus': ['error', { ignoreNonDOM: true }],
    'jsx-a11y-x/control-has-associated-label': ["error", {"labelAttributes": ["label"], "controlComponents": [], "ignoreElements": ["audio", "canvas", "embed", "input", "textarea", "tr", "video"], "ignoreRoles": ["grid", "listbox", "menu", "menubar", "radiogroup", "row", "tablist", "toolbar", "tree", "treegrid"], "depth": 5}],
};

/**
 * Аналоги правил eslint-plugin-react из airbnb в @eslint-react, которых нет в
 * его recommended или которые там мягче. Строгость — как была в airbnb
 */
export const reactRules = {
  '@eslint-react/dom-no-missing-button-type': 'error',
  '@eslint-react/dom-no-unknown-property': 'error',
  '@eslint-react/dom-no-unsafe-target-blank': 'warn',
  '@eslint-react/dom-no-string-style-prop': 'warn',
  '@eslint-react/no-unstable-context-value': 'error',
  '@eslint-react/jsx-no-useless-fragment': 'warn',
  '@eslint-react/no-array-index-key': 'error',
};
