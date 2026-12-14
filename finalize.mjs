// بيحط اللينك النهائي في index.html و robots.txt و sitemap.xml ويجهّز dist كامل.
import { readFile, writeFile, copyFile, mkdir } from 'node:fs/promises';

const url = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https?:\/\//.test(url)) {
    console.error('usage: node finalize.mjs https://example.com/base');
    process.exit(1);
}
const fill = (s) => s.split('__SITE_URL__').join(url);

await mkdir('dist', { recursive: true });
await writeFile('dist/index.html', fill(await readFile('index.tpl.html', 'utf8')));
await writeFile('dist/robots.txt', fill(await readFile('robots.txt', 'utf8')));
await writeFile('dist/sitemap.xml', fill(await readFile('sitemap.tpl.xml', 'utf8')));
await copyFile('src/logo-icon.svg', 'dist/icon.svg');
await copyFile('manifest.webmanifest', 'dist/manifest.webmanifest');
await copyFile('sw.js', 'dist/sw.js');
console.log('dist ready for', url);
