import fs from 'fs';

const repo = 'C:/Users/accts/bookmethat-repo';
const p = repo + '/src/data/articles.ts';
let s = fs.readFileSync(p, 'utf-8');

const imp = /^import \{ ARTICLES_JAPAN_ESIM \} from '\.\/articles-japan-esim';\r?\n/m;
if (!imp.test(s)) throw new Error('import line missing');
s = s.replace(imp, '');

const spread = /^  \.\.\.ARTICLES_JAPAN_ESIM,\r?\n\];/;
const m = spread.exec(s);
if (!m) throw new Error('spread/close not found');
s = s.slice(0, m.index) + '  },\n];\n';

fs.writeFileSync(p, s, 'utf-8');

const check = fs.readFileSync(p, 'utf-8');
if (check.includes('ARTICLES_JAPAN_ESIM')) throw new Error('still references ARTICLES_JAPAN_ESIM');
if (!check.trimEnd().endsWith('];')) throw new Error('file does not end cleanly');
if (check.includes('Nomad vs the Alternatives')) throw new Error('stray tail block remains');
console.log('articles.ts cleaned, chars:', check.length, 'lines:', check.split('\n').length);