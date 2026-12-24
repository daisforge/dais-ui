// Минимальный комплект с настоящими контрольными суммами для обоих этапов упаковки.
import { createHash } from 'node:crypto';

export function docsFixture(
  version,
  text = "import { Button } from '@daisforge/ui'",
) {
  const sha256 = {};
  const data = {};
  for (const name of [
    'api',
    'atoms',
    'components',
    'design',
    'editorial',
    'glossary',
  ]) {
    const file = `${name}.json`;
    data[file] = JSON.stringify({ name, text });
    sha256[file] = createHash('sha256').update(data[file]).digest('hex');
  }
  data['manifest.json'] = JSON.stringify({
    formatVersion: 2,
    uiVersion: version,
    uiPackage: '@daisforge/ui',
    commit: 'abc',
    sha256,
  });
  return data;
}
