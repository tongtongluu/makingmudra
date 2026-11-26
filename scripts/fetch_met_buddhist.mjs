// 重新抓取 Met 佛教艺术全量数据（约 1,600 件）→ met_buddhist_full.csv
// 用法：node fetch_met_buddhist.mjs   （Node 18+）
// 注意：Met 的旧 /v1/search 已于 2026-10-01 停用，这里用 /v1.1/search（分页）。
// 请求太快会被 Incapsula 拦截返回 403，所以每次请求间隔约 400ms，遇到 403 退避 30s。
// 如果命令行被拦，可把 main() 里的逻辑粘贴到浏览器打开 collectionapi.metmuseum.org 后的控制台执行。
import { writeFileSync } from 'node:fs';
const BASE = 'https://collectionapi.metmuseum.org/public/collection';
const QUERIES = ['q=Buddha','q=Bodhisattva','q=Guanyin','q=Avalokiteshvara','q=Dunhuang','q=mudra',
  'q=Amitabha','q=Maitreya','q=Shakyamuni','q=Vairocana','q=Tara&departmentId=6','q=arhat','q=luohan',
  'q=mandala&departmentId=6'];
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getJSON(url) {
  for (let t = 0; t < 4; t++) {
    const r = await fetch(url);
    if (r.status === 200) return r.json();
    if (r.status === 404) return null;
    await sleep(30000 * (t + 1));
  }
  throw new Error('failed ' + url);
}
const csvCell = v => { const s = String(v ?? ''); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
async function main() {
  const ids = new Set();
  for (const q of QUERIES) {
    for (let off = 0; ; off += 500) {
      const r = await getJSON(`${BASE}/v1.1/search?${q}&limit=500&offset=${off}`);
      (r?.objectIDs || []).forEach(i => ids.add(i));
      await sleep(400);
      if (!r?.objectIDs || off + 500 >= r.total) break;
    }
  }
  console.log('ids:', ids.size);
  const cols = ['objectID','title','objectName','culture','period','dynasty','objectDate','objectBeginDate','objectEndDate',
    'medium','classification','department','country','region','tags','isPublicDomain','primaryImageSmall','additionalImagesCount',
    'GalleryNumber','isHighlight','objectURL','objectWikidata_URL'];
  const lines = [cols.join(',')];
  let n = 0;
  for (const id of ids) {
    const o = await getJSON(`${BASE}/v1/objects/${id}`);
    if (o) {
      const row = { ...o, tags: (o.tags || []).map(t => t.term).join('|'), additionalImagesCount: (o.additionalImages || []).length };
      lines.push(cols.map(c => csvCell(row[c])).join(','));
    }
    if (++n % 100 === 0) console.log(n, '/', ids.size);
    await sleep(400);
  }
  writeFileSync('met_buddhist_full.csv', '﻿' + lines.join('\n'));
  console.log('done', lines.length - 1);
}
main();
