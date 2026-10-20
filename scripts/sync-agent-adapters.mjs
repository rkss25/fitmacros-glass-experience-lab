import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const check = process.argv.includes('--check');
const sources = [
  { from: '.agents/agents', to: '.claude/agents', kind: 'files' },
  { from: '.agents/skills', to: '.claude/skills', kind: 'skills' }
];
let mismatches = [];
for (const source of sources) {
  const dir = path.join(root, source.from);
  const target = path.join(root, source.to);
  const rel = source.kind === 'files'
    ? readdirSync(dir).filter(n => n.endsWith('.md')).map(n => [n, n])
    : readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => [path.join(e.name, 'SKILL.md'), path.join(e.name, 'SKILL.md')]);
  const expected = new Set(rel.map(([_, to]) => to));
  for (const [from, to] of rel) {
    const dest = path.join(target, to);
    const content = readFileSync(path.join(dir, from), 'utf8');
    if (check) {
      if (!existsSync(dest) || readFileSync(dest, 'utf8') !== content) mismatches.push(dest);
    } else {
      mkdirSync(path.dirname(dest), { recursive: true });
      writeFileSync(dest, content);
    }
  }
  if (existsSync(target)) {
    const found = source.kind === 'files'
      ? readdirSync(target).filter(n => n.endsWith('.md'))
      : readdirSync(target, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => path.join(e.name, 'SKILL.md'));
    for (const name of found) {
      if (!expected.has(name)) {
        if (check) mismatches.push(path.join(target, name));
        else rmSync(path.join(target, name.split(path.sep)[0]), { recursive: true, force: true });
      }
    }
  }
}
if (mismatches.length) { console.error('Agent adapter drift:\n' + mismatches.join('\n')); process.exit(1); }
console.log(check ? 'PASS generated Claude adapters match canonical source' : 'Synced Claude adapters from canonical .agents source');
