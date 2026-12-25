import DataEditor from '@daisforge/glide-data-grid';

/*
 * Своих стилей у грида нет (обёртка styled(DataEditor) была с пустым
 * шаблоном), стили портала редактора — в TableGlide.module.css. Модуль
 * остаётся ради тестов TableGlide и TableCanvas: они подменяют грид через
 * vi.mock этого пути. Переименовывать — вместе с ними.
 */
export const StyledGlideDataEditor = DataEditor;
