import fs from 'fs';

const repo = 'C:/Users/accts/bookmethat-repo';
const p = repo + '/src/data/articles.ts';
let s = fs.readFileSync(p, 'utf-8');

const marker = '\n];\n      <h2>Nomad vs the Alternatives';
const mi = s.indexOf(marker);
if (mi === -1) throw new Error('tail marker not found');
s = s.slice(0, mi + 3) + '\n';

const imports = "import { ARTICLES_JAPAN_ESIM } from './articles-japan-esim';\n";
if (!s.includes(imports)) throw new Error('japan import not found');
s = s.split(imports).join('');

const spread = '  ...ARTICLES_JAPAN_ESIM,\n';
if (!s.includes(spread)) throw new Error('spread not found');
s = s.split(spread).join('');

fs.writeFileSync(p, s, 'utf-8');

const check = fs.readFileSync(p, 'utf-8');
if (check.includes('ARTICLES_JAPAN_ESIM')) throw new Error('still references ARTICLES_JAPAN_ESIM');
if (!check.trimEnd().endsWith('];')) throw new Error('file does not end cleanly');
console.log('articles.ts cleaned, chars:', check.length);