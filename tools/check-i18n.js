// Lists _t('...') literal keys used in the page that have no Greek entry; also seed strings with no DATA_EL entry.
// Usage: node tools/check-i18n.js orggraph.html   (both counts should be 0)
const fs=require('fs'); const src=fs.readFileSync(process.argv[2]||'orggraph.html','utf8');
const KEEP_AS_IS=new Set(['type:','prop:','Agri-Tech Expo 2026']); // dynamic key prefixes and brand names
const js=src.slice(src.indexOf('<script>')+8,src.lastIndexOf('</script>'));
// evaluate the dictionaries in isolation
const start=js.indexOf('const I18N={'), end=js.indexOf('function localizeKG');
const dictSrc=js.slice(start,end);
const ctx={}; new Function('ctx',dictSrc+';ctx.I18N=I18N;ctx.DATA_EL=DATA_EL;')(ctx);
const el=ctx.I18N.el, missing=new Set();
const re=/_t\(\s*(['"`])((?:\\.|(?!\1).)*)\1/g; let m;
while((m=re.exec(js))){ const k=m[2].replace(/\\'/g,"'").replace(/\\"/g,'"'); if(m[1]==='`'&&k.includes('${')) continue; if(el[k]===undefined&&!KEEP_AS_IS.has(k)) missing.add(k); }
// keys passed through _t indirectly
['High impact','Medium impact','Low impact','Backlog','In progress','Review','Blocked','Done','joined','left','started','ended','new relation','relation ended','changed','deleted','edited','task created','hand-off','Note','Owner']
  .forEach(k=>{ if(el[k]===undefined) missing.add(k); });
// phrases + ontology descriptions
const schemaSrc=js.slice(js.indexOf('const SCHEMA = {'),js.indexOf('function buildSeed'));
const c2={}; new Function('c',schemaSrc+';c.SCHEMA=SCHEMA;')(c2);
Object.values(c2.SCHEMA.edgeTypes).forEach(e=>{ if(el[e.phrase]===undefined) missing.add('phrase: '+e.phrase); if(el[e.desc]===undefined) missing.add('desc: '+e.desc); });
Object.values(c2.SCHEMA.nodeTypes).forEach(n=>{ if(el[n.desc]===undefined) missing.add('desc: '+n.desc); });
console.log('UI keys missing Greek:',missing.size); [...missing].forEach(k=>console.log('  ',k));
// seed strings
const seedSrc=js.slice(js.indexOf('function buildSeed'),js.indexOf('/* =====================================================================\n   3.'));
const c3={}; new Function('c',schemaSrc+seedSrc+';c.kg=buildSeed();')(c3);
const miss2=new Set(); const chk=s=>{ if(typeof s==='string'&&s&&!/^\d{4}-\d\d-\d\d$/.test(s)&&ctx.DATA_EL[s]===undefined&&!KEEP_AS_IS.has(s)) miss2.add(s); };
const kg=c3.kg; ['company','note','sector'].forEach(k=>chk(kg.meta[k]));
kg.nodes.forEach(n=>{ if(n.type!=='External'||!/^[A-Z]/.test(n.label)||n.label.includes('Co-op')) chk(n.label); Object.entries(n.props).forEach(([k,v])=>{ if(k!=='due') chk(v); }); (n.history||[]).forEach(h=>chk(h.note)); });
kg.edges.forEach(e=>Object.values(e.props).forEach(chk)); kg.events.forEach(ev=>{chk(ev.before);chk(ev.after);chk(ev.note);});
console.log('Seed strings missing Greek:',miss2.size); [...miss2].forEach(k=>console.log('  ',k));
