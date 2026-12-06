import assert from 'node:assert/strict';
import {readdir, readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const site = 'https://cdm-lifesupport.com';
const internalOnly = new Set(['scripts', 'node_modules']);
const pages = new Map();

async function collect(dir) {
  for (const item of await readdir(dir || '.', {withFileTypes: true})) {
    if (item.name.startsWith('.') || (!dir && internalOnly.has(item.name))) continue;
    const file = dir + item.name;
    if (item.isDirectory()) await collect(file + '/');
    else if (file.endsWith('.html')) pages.set('/' + file, await readFile(file, 'utf8'));
  }
}
await collect('');

function clean(url, source) {
  if (url.origin === site) assert(!/\.html\/?$|\/index\/?$/i.test(url.pathname),
    source + ' に旧形式のURLがあります ' + url.pathname);
}

for (const [path, html] of pages) {
  for (const m of html.matchAll(/\b(?:href|action|formaction)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) {
    const value = m[1] ?? m[2] ?? m[3];
    if (value && !value.startsWith('#') && !value.startsWith('?')) clean(new URL(value, site + path), path);
  }

  const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
    .find(match => match[1].includes('location.replace('));
  assert(script, path + ' に旧URLからの転送がありません');
  const oldPaths = path.endsWith('/index.html') ? [path, path.slice(0, -5)] : [path];
  for (const old of oldPaths) {
    const original = new URL(old + '?s=base#url-test', site);
    let target;
    runInNewContext(script[1], {location: {
      pathname: original.pathname, search: original.search, hash: original.hash,
      replace: value => { target = new URL(value, original); }
    }}, {timeout: 500});
    assert(target && target.origin === site, old + ' の転送先が正しくありません');
    clean(target, old);
    assert.equal(target.search, original.search, old);
    assert.equal(target.hash, original.hash, old);
    const file = target.pathname.endsWith('/') ? target.pathname + 'index.html' : target.pathname + '.html';
    assert(pages.has(file), old + ' の転送先がありません');
  }
}
for (const match of (await readFile('sitemap.xml', 'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g)) clean(new URL(match[1]), 'sitemap.xml');
console.log('公開する全' + pages.size + 'ページのリンクと旧URLからの転送を確認しました。');
