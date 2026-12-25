// Переносим только шесть файлов из проверенного экспорта и его манифест.
// После переименования байты меняются, поэтому суммы считаем заново.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const files = [
  'api',
  'atoms',
  'components',
  'design',
  'editorial',
  'glossary',
].map((name) => `${name}.json`);
const digest = (data) => createHash('sha256').update(data).digest('hex');
const readManifest = (dir) =>
  JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));

export function copyDocs(source, dest, version) {
  const manifest = readManifest(source);
  if (
    manifest.formatVersion !== 2 ||
    manifest.uiVersion !== version ||
    manifest.uiPackage !== '@daisforge/ui' ||
    Object.keys(manifest.sha256 ?? {}).length !== files.length
  )
    throw new Error('Проверьте версию и состав docs-export');
  fs.mkdirSync(dest, { recursive: true });
  for (const file of files) {
    const data = fs.readFileSync(path.join(source, file));
    if (digest(data) !== manifest.sha256[file])
      throw new Error(`Не совпадает SHA-256 в docs-export у ${file}`);
    fs.writeFileSync(path.join(dest, file), data);
  }
  fs.copyFileSync(
    path.join(source, 'manifest.json'),
    path.join(dest, 'manifest.json'),
  );
}

export function updateManifest(dir, lib) {
  const manifest = readManifest(dir);
  if (manifest.uiPackage !== lib)
    throw new Error('Не заменено имя пакета в docs-export');
  delete manifest.commit;
  for (const file of files)
    manifest.sha256[file] = digest(fs.readFileSync(path.join(dir, file)));
  fs.writeFileSync(
    path.join(dir, 'manifest.json'),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );
}
