import type { ColumnConfig } from '@ui-kit/components/TableCanvas';
import { Canvas } from '@ui-kit/components/TableCanvas';

/**
 * Общий пример для страниц таблицы «Для дизайнеров»: реестр заявок на закупку.
 * Все данные придуманы. Один и тот же реестр на всех страницах, чтобы дизайнер
 * видел одну таблицу с разными функциями, а не новые данные на каждой странице.
 *
 * `purchaseRows`: 24 строки. Для короткого примера берите `purchaseRows.slice(0, 6)`.
 * `purchaseColumns`: шесть колонок. Свою настройку колонке добавляйте на странице:
 * `purchaseColumns.map((c) => (c.key === 'amount' ? { ...c, sortingType: 'numberSort' } : c))`.
 */

export type PurchaseStatus =
  'Черновик' | 'На согласовании' | 'Согласована' | 'Отклонена';

export type PurchaseRow = {
  id: string;
  number: string;
  supplier: string;
  department: string;
  amount: number;
  status: PurchaseStatus;
  /** Срок в виде ДД.ММ.ГГГГ */
  dueDate: string;
};

/** Порядок статусов по ходу заявки, не по алфавиту */
export const PURCHASE_STATUS_ORDER: readonly PurchaseStatus[] = [
  'Черновик',
  'На согласовании',
  'Согласована',
  'Отклонена',
];

/** Цвета по редполитике статусов: не в работе и отклонено серые, в работе оранжевый, готово зелёный */
const STATUS_VIEW = {
  Черновик: { view: 'default', transparent: true },
  'На согласовании': { view: 'warning', transparent: false },
  Согласована: { view: 'positive', transparent: false },
  Отклонена: { view: 'default', transparent: true },
} as const;

const SOURCE: ReadonlyArray<
  [string, string, number, PurchaseStatus, string]
> = [
  ['Бумажный журавль', 'Управление делами', 184500, 'На согласовании', '15.02.2027'],
  ['Синий кит', 'Служба ИТ', 1250000, 'Согласована', '28.02.2027'],
  ['Лесная поляна', 'Управление персоналом', 96300, 'Черновик', '09.03.2027'],
  ['Медный чайник', 'Управление делами', 42800, 'Согласована', '21.01.2027'],
  ['Тихая гавань', 'Бухгалтерия', 310000, 'Отклонена', '11.02.2027'],
  ['Белый парус', 'Служба ИТ', 2780000, 'На согласовании', '30.04.2027'],
  ['Кленовый лист', 'Маркетинг', 560000, 'Согласована', '18.03.2027'],
  ['Старый маяк', 'Управление делами', 73900, 'Черновик', '05.02.2027'],
  ['Серебряный дождь', 'Маркетинг', 415000, 'На согласовании', '26.03.2027'],
  ['Дальний берег', 'Бухгалтерия', 128700, 'Согласована', '12.01.2027'],
  ['Зелёный мост', 'Служба ИТ', 890000, 'Черновик', '14.05.2027'],
  ['Горный ручей', 'Управление персоналом', 215400, 'Согласована', '02.03.2027'],
];

/** Два круга по списку контрагентов: одинаковые значения нужны для группировки и фильтров */
export const purchaseRows: PurchaseRow[] = [0, 1].flatMap((round) =>
  SOURCE.map(([supplier, department, amount, status, dueDate], i) => ({
    id: String(round * SOURCE.length + i + 1),
    number: `ЗК-${1001 + round * SOURCE.length + i}`,
    supplier,
    department,
    amount: round === 0 ? amount : Math.round(amount * 0.4),
    status,
    dueDate: round === 0 ? dueDate : dueDate.replace('2027', '2028'),
  })),
);

export const purchaseColumns: readonly ColumnConfig<PurchaseRow>[] = [
  { key: 'number', name: 'Заявка', width: 110 },
  { key: 'supplier', name: 'Контрагент', width: 190 },
  { key: 'department', name: 'Подразделение', width: 210 },
  { key: 'amount', name: 'Сумма, ₽', width: 130, contentFormat: 'number' },
  {
    key: 'status',
    name: 'Статус',
    width: 170,
    copyData: (row) => row.status,
    renderCell: ({ row, theme }) => (
      <Canvas.Container
        direction="row"
        alignItems="center"
        padding={{
          left: theme.cellHorizontalPadding,
          right: theme.cellHorizontalPadding,
        }}
      >
        <Canvas.Badge
          text={row.status}
          view={STATUS_VIEW[row.status].view}
          transparent={STATUS_VIEW[row.status].transparent}
          size="s"
        />
      </Canvas.Container>
    ),
  },
  { key: 'dueDate', name: 'Срок', width: 120 },
];

/** Сравнение дат вида ДД.ММ.ГГГГ. У таблицы готовое правило есть только для текста и чисел */
export const compareDueDate = (a: PurchaseRow, b: PurchaseRow) => {
  const toKey = (value: string) => value.split('.').reverse().join('');
  return toKey(a.dueDate).localeCompare(toKey(b.dueDate));
};

/** Сравнение статусов по ходу заявки */
export const compareStatus = (a: PurchaseRow, b: PurchaseRow) =>
  PURCHASE_STATUS_ORDER.indexOf(a.status) -
  PURCHASE_STATUS_ORDER.indexOf(b.status);

/** Высота шапки и строки размера S */
const HEADER_HEIGHT = 33;
const ROW_HEIGHT = 32;

/**
 * Рамка таблицы ровно по строкам и колонкам, без пустого места справа и снизу.
 * Передаётся в `tableConfig.containerStyle`. Ниже 316 px таблица не сжимается,
 * поэтому в примере нужно не меньше 9 строк размера S.
 */
export const fitTable = (
  tableColumns: readonly { width?: number | string }[],
  rowsCount: number,
  { extraWidth = 0, extraHeight = 0 } = {},
) => ({
  height: HEADER_HEIGHT + ROW_HEIGHT * rowsCount + extraHeight + 2,
  maxWidth:
    tableColumns.reduce((sum, { width }) => sum + Number(width), 0) +
    extraWidth +
    2,
});

/** Настройки простого примера: размер S, без тулз-меню и правого сайдбара */
export const tableBase = {
  controlBlock: { show: false, massActionPanel: { buttons: [], show: false } },
  rightSidebarConfig: { enabled: false },
  rowSize: { showInControl: false, default: 'medium' as const },
};

/** Комментарии к заявкам: длинные и короткие вперемешку, для примеров с длинным текстом */
const COMMENTS = [
  'Поставка бумаги и канцелярии на первый квартал. Доставка двумя партиями, первая до середины февраля, вторая в начале марта',
  'Согласовано без замечаний',
  'Нужно уточнить количество мест и список участников. После этого заявку можно отправить на согласование',
  'Повторная закупка по прошлогоднему договору',
  'Бюджет подразделения на этот месяц исчерпан. Заявку можно подать ещё раз в следующем месяце, приложив обоснование цены',
  'Ждём ответ контрагента',
  'Печать материалов для конференции: буклеты, баннеры и таблички. Макеты передаст отдел маркетинга',
  'Проверить сроки доставки',
  'Продление подписки на год. Условия прежние, цена выросла, новый расчёт приложен к заявке',
  'Документы получены',
  'Замена оборудования в переговорных на двух этажах. Монтаж в выходные, чтобы не мешать работе',
  'Обучение для новых сотрудников',
];

/** Комментарий к заявке. Одинаковый на всех страницах, где нужен длинный текст */
export const commentOf = (row: PurchaseRow) =>
  COMMENTS[(Number(row.id) - 1) % COMMENTS.length] ?? '';

/** ID из справочников для страниц, где рядом с названием нужен ключ. Все придуманы */
const SUPPLIER_IDS: Record<string, string> = {
  'Бумажный журавль': '45821',
  'Синий кит': '12567',
  'Лесная поляна': '88123',
  'Медный чайник': '30418',
  'Тихая гавань': '67290',
  'Белый парус': '21936',
  'Кленовый лист': '53704',
  'Старый маяк': '79115',
  'Серебряный дождь': '16482',
  'Дальний берег': '94057',
  'Зелёный мост': '38671',
  'Горный ручей': '60349',
};

const DEPARTMENT_IDS: Record<string, string> = {
  'Управление делами': '5021',
  'Служба ИТ': '5034',
  'Управление персоналом': '5047',
  Бухгалтерия: '5058',
  Маркетинг: '5063',
};

export const supplierIdOf = (supplier: string) => SUPPLIER_IDS[supplier] ?? '';

export type PurchaseRowWithIds = PurchaseRow & {
  supplierId: string;
  departmentId: string;
};

/** Тот же реестр, у контрагента и подразделения есть ID */
export const purchaseRowsWithIds: PurchaseRowWithIds[] = purchaseRows.map(
  (row) => ({
    ...row,
    supplierId: supplierIdOf(row.supplier),
    departmentId: DEPARTMENT_IDS[row.department] ?? '',
  }),
);

/** Лимиты бюджета на заявки, все придуманы. У части заявок сумма больше лимита */
const LIMITS = [
  200000, 1200000, 100000, 50000, 300000, 2500000, 600000, 80000, 400000,
  150000, 900000, 250000,
];

/** Лимит бюджета на заявку: для итогов по нескольким числовым колонкам, остатка и процента */
export const limitOf = (row: PurchaseRow) => {
  const index = Number(row.id) - 1;
  const limit = LIMITS[index % LIMITS.length] ?? 0;
  return index < LIMITS.length ? limit : Math.round(limit * 0.4);
};

/** Бадж статуса для карточки заявки вне таблицы: тот же цвет, что в колонке «Статус» */
export const statusBadgeOf = (status: PurchaseStatus) => ({
  text: status,
  size: 's' as const,
  ...STATUS_VIEW[status],
});

/**
 * Строка реестра с иерархией: подразделение, внутри контрагенты, внутри заявки.
 * Вложенные строки лежат в `subRows`: чекбоксы ищут их только в этом поле.
 */
export type PurchaseTreeRow = {
  id: string;
  /** Подразделение, контрагент или номер заявки */
  title: string;
  /** У родителя сумма всех вложенных заявок */
  amount?: number;
  /** Статус и срок есть у заявки, у родителя пустая строка: без неё в копию попадёт «NOT FOUND» */
  status?: PurchaseStatus | '';
  dueDate?: string;
  subRows?: PurchaseTreeRow[];
};

export const sumOfTree = (rows: readonly PurchaseTreeRow[]) =>
  rows.reduce((sum, { amount }) => sum + (amount ?? 0), 0);

export const treeParent = (
  title: string,
  subRows: PurchaseTreeRow[],
): PurchaseTreeRow => ({
  id: title,
  title,
  amount: sumOfTree(subRows),
  status: '',
  dueDate: '',
  subRows,
});

const requestsOf = (supplier: string): PurchaseTreeRow[] =>
  purchaseRows
    .filter((row) => row.supplier === supplier)
    .map(({ id, number, amount, status, dueDate }) => ({
      id,
      title: number,
      amount,
      status,
      dueDate,
    }));

/** 5 подразделений, 12 контрагентов, 24 заявки. `id` у подразделения и контрагента это их название */
export const purchaseTree: PurchaseTreeRow[] = [
  ...new Set(purchaseRows.map(({ department }) => department)),
].map((department) =>
  treeParent(
    department,
    [
      ...new Set(
        purchaseRows
          .filter((row) => row.department === department)
          .map(({ supplier }) => supplier),
      ),
    ].map((supplier) => treeParent(supplier, requestsOf(supplier))),
  ),
);

/** Колонки для реестра с иерархией. Стрелка и отступы в первой, статус и срок только у заявок */
export const purchaseTreeColumns: ColumnConfig<PurchaseTreeRow>[] = [
  {
    key: 'title',
    name: 'Подразделение / Контрагент / Заявка',
    width: 340,
    subRow: { isColumnWithArrow: true, parentKeyAsDefault: true },
  },
  {
    key: 'amount',
    name: 'Сумма, ₽',
    width: 140,
    contentFormat: 'number',
    subRow: { parentKeyAsDefault: true, contentFormat: 'number' },
  },
  {
    key: 'status',
    name: 'Статус',
    width: 170,
    copyData: ({ status }) => status ?? '',
    subRow: {
      renderSubRowCell: ({ row }) => {
        const { status } = row as PurchaseTreeRow;
        return status ? (
          <Canvas.Container direction="row" alignItems="center">
            <Canvas.Badge
              text={status}
              view={STATUS_VIEW[status].view}
              transparent={STATUS_VIEW[status].transparent}
              size="s"
            />
          </Canvas.Container>
        ) : (
          ''
        );
      },
    },
  },
  {
    key: 'dueDate',
    name: 'Срок',
    width: 120,
    subRow: { parentKeyAsDefault: true },
  },
];

/**
 * Длинный реестр для пагинации и подгрузки при прокрутке: 300 заявок.
 * Те же заявки по кругу, номера идут подряд, поэтому страницы легко отличить друг от друга.
 */
export const purchaseRowsLong: PurchaseRow[] = Array.from(
  { length: 300 },
  (_, i) => ({
    ...(purchaseRows[i % purchaseRows.length] as PurchaseRow),
    id: String(i + 1),
    number: `ЗК-${1001 + i}`,
  }),
);
