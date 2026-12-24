// Reproduce the example from the archived Kujo 1.11.0 Linux reports.
import { readFileSync as read } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const root = process.argv[2];
const file = (build, name) => JSON.parse(read(join(root, 'release-results-'+build, name+'.json')));
const mid = xs => [...xs].sort((a,b)=>a-b)[Math.floor(xs.length/2)];
function search(s,k) {
  const ns=s.samples[k].map(x=>x.wall_ns);
  assert.equal(ns.length,11);
  assert.deepEqual(s.deviations[k],[]);
  assert.equal(mid(ns),s.summary[k].median_wall_ns);
  return mid(ns);
}
function find(r,k) {
  const v=r.results[k], seconds=v.samples.map(x=>x.wall_s);
  assert.deepEqual(r.failures,{});
  assert.deepEqual(v.output,r.results.fd.output);
  assert.equal(mid(seconds),v.median.wall_s);
  return mid(seconds);
}
const sets=['stable','tag'].map(build=>{
  const passes=[20261211,20261212,20261213].map(seed=>{
    const a=file(build,'search-'+seed);
    assert.equal(a.order_seed,seed);
    assert.equal(a.cache,'warm');
    assert.equal(a.metadata.kujo_commit,'82c79a67849d8b8c1ddf6998df3a64dea2c7aadc');
    assert.equal(a.repetitions,11);
    assert.equal(a.warmups,2);
    assert.equal(a.launch_order,'rotating');
    assert.equal(new Set(a.scenarios.map(s=>s.name)).size,26);
    assert.equal(a.scenarios.length,26);
    assert.ok(a.scenarios.every(s=>!s.skipped));
    return a.scenarios;
  });
  const files=['warm','cold','wide','wide-cold','million','real','real-cold'].flatMap(name=>{
    const f=file(build,name);
    assert.ok(f.complete);
    return f.reports.map(r=>({...r,cache:f.cache}));
  });
  assert.equal(files.length,168);
  assert.equal(new Set(files.map(r=>[r.corpus,r.threads,r.workload,r.cache].join(':'))).size,168);
  return {passes,files};
});
const {passes,files}=sets[0];
const lanes=(keys,names,tools,measure)=>keys.map((k,i)=>({name:names[i],tool:tools[i],ms:measure(k)}));
function grep(key,title,detail,bytes) {
  const rows=passes.map(pass=>pass.find(r=>r.name===key));
  for(const r of rows) {
    assert.equal(r.bytes,bytes);
    assert.ok(r.args.includes('-j1'));
  }
  return {title,detail,method:'3 passes × 11 runs   /   median of medians',
    lanes:lanes(['kujo_grep','bgrep','upstream','rgrep'],['Kujo','Blood','Rust','GNU'],
      ['kujo grep','bgrep','ripgrep','grep'],k=>mid(rows.map(r=>search(r,k)))/1e6)};
}
const million=files.find(r=>r.corpus==='generated-1000000' && r.threads===1 && r.workload==='all');
assert.ok(million.cache.startsWith('warm'));
const data={
  release:'Kujo 1.11.0',date:'2026-12-22',platform:'Ubuntu 24.04 x64',
  subtitle:'Warm cache   /   1 thread   /   Blood stable',
  source:'https://github.com/kujolang/kujo/blob/4912b50864377d5169cd7be9298d668b5d385b51/docs/find/evidence/blood-1.11.0/README.md',
  url:'kujolang.ai',focus:'Kujo',rival:'Blood',
  races:[
    grep('common-count-lines','Count matching lines','320,000 matching lines  /  17.28 MB',17281248),
    grep('fixed-pattern-file-10000','10,000 fixed patterns','64-byte input  /  1 matching line',64),
    {title:'Find one million files',detail:'List all files  /  generated tree',method:'3 warm runs   /   median wall time',
      lanes:lanes(['kujo','bfd','fd','find'],['Kujo','Blood','Rust','GNU'],['kujo find','bfd','fd','find'],k=>{
        assert.equal(million.results[k].samples.length,3);
        return Math.round(find(million,k)*1e9)/1e6;
      })}
  ],
  summary:{title:'Kujo wins vs Blood',note:'All comparisons   /   lower median wins',
    rows:sets.flatMap(({passes,files},i)=>{
      const build=i?'Blood 0.0.19':'Published';
      const all=passes.flat();
      return [
        {label:build+'  /  grep',wins:all.filter(r=>search(r,'kujo_grep')<search(r,'bgrep')).length,total:all.length},
        {label:build+'  /  find',wins:files.filter(r=>find(r,'kujo')<find(r,'bfd')).length,total:files.length}
      ];
    })}
};
console.log(JSON.stringify(data,null,2));
