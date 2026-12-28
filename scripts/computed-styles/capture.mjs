// Прогон скриншотов со снятием вычисленных стилей stories:
// npm run computed-styles:capture [-- <фильтр>]. Записи ложатся в каталог
// прогона, artifacts/screenshots/<прогон>/run-1/computed-styles; сравнение
// двух прогонов — npm run computed-styles:compare.
//
// Превью загружается заново перед каждой story (SCREENSHOT_PAGE_PER=story):
// на общей странице в запись попадали бы порталы прежних stories, а их набор
// у базы и ветки разный. Сглаживание отдельных PNG от этого может отличаться
// от эталона — исход сравнения PNG в таком прогоне не важен.
process.env.SCREENSHOT_COMPUTED_STYLES = '1';
process.env.SCREENSHOT_PAGE_PER ||= 'story';
process.argv.splice(2, 0, 'compare');
await import('../screenshots/docker.js');
