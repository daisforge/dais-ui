const [,, mode, file] = process.argv;
(async () => {
  try {
    if (mode === 'cjs') require(file); else await import(file);
    console.log('OK  ', mode, file.split('/ui-kit/')[1]);
  } catch (e) {
    const where = (e.stack || '').split('\n').find((l) => /\.css|chunks\//.test(l)) || '';
    console.log('FAIL', mode, file.split('/ui-kit/')[1], '→', e.code || e.name, String(e.message).split('\n')[0].slice(0, 110), '|', where.trim().replace(/^.*\/(node_modules|dist\/packages\/ui-kit)\//, '$1/').slice(0, 120));
  }
})();
