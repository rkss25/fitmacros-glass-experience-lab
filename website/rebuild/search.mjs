// Same pure matcher for Articles and Support; no network, storage or private data.
export function normalize(value = '') {
  return String(value).normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');
}
const compare = (a,b) => a < b ? -1 : a > b ? 1 : 0;
const words = value => normalize(value).split(' ').filter(Boolean);
export function rankSearch(records, {query = '', category = '', kind = 'articles'} = {}) {
  if (!['articles','support'].includes(kind)) throw new Error('Invalid index kind');
  const q = normalize(query), tokens = [...new Set(words(q))];
  const eligible = records.filter(r => r.status === 'ready' && (!category || r.category === category));
  const ranked = [];
  for (const r of eligible) {
    const title = normalize(r.title), aliases = (r.aliases ?? []).map(normalize);
    const fields = [[words(r.title),8],[aliases.flatMap(words),6],[words(r.description ?? r.excerpt),3],[(r.headings ?? []).flatMap(words),2]];
    let score = 0, matched = true;
    for (const token of tokens) {
      let best = 0;
      for (const [field,weight] of fields) for (const word of field) {
        if (word === token) best = Math.max(best,weight);
        else if (word.startsWith(token)) best = Math.max(best,weight/2);
      }
      if (!best) {matched = false; break;} score += best;
    }
    if (matched) ranked.push({r, exact: q && title === q ? 2 : q && aliases.includes(q) ? 1 : 0, score});
  }
  return ranked.sort((a,b) => b.exact-a.exact || b.score-a.score || (kind==='articles' ? compare(b.r.publishedAt??'',a.r.publishedAt??'') : compare(normalize(a.r.title),normalize(b.r.title))) || compare(a.r.slug,b.r.slug)).map(x=>x.r);
}
