// IndexNow: сообщаем Bing, Яндексу и другим поисковикам, какие страницы изменились после публикации.
// Запускается в GitHub Actions после `npm run build`:
//   1. считает отпечаток каждой страницы из sitemap.xml и кладёт их в dist/indexnow.json;
//   2. сравнивает с отпечатками, опубликованными на сайте в прошлый раз;
//   3. печатает готовый запрос (JSON) со списком изменённых, новых и удалённых адресов — или пустую строку.
// Сам запрос отправляет шаг после публикации, когда файл ключа уже лежит на сайте.
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { SITE_URL, INDEXNOW_KEY } from '../site.config.mjs';

const DIST = join(import.meta.dirname, '..', 'dist');
const sitemap = await readFile(join(DIST, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

const hashes = {};
for (const url of urls) {
  const html = await readFile(join(DIST, new URL(url).pathname, 'index.html'), 'utf8');
  // Метки версий стилей/скриптов (?v=…) не считаем изменением страницы
  hashes[url] = createHash('sha1').update(html.replace(/\?v=[\w-]+/g, '')).digest('hex').slice(0, 12);
}
await writeFile(join(DIST, 'indexnow.json'), JSON.stringify(hashes) + '\n');

let old = {};
try {
  const res = await fetch(`${SITE_URL}/indexnow.json`, { cache: 'no-store' });
  if (res.ok) old = await res.json();
} catch {}

const changed = [
  ...urls.filter(u => old[u] !== hashes[u]),
  ...Object.keys(old).filter(u => !(u in hashes))
];
console.error(`IndexNow: страниц ${urls.length}, изменилось ${changed.length}`);

process.stdout.write(changed.length ? JSON.stringify({
  host: new URL(SITE_URL).host,
  key: INDEXNOW_KEY,
  keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
  urlList: changed.slice(0, 10000)
}) : '');
