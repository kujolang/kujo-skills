import assert from 'node:assert/strict';
export const beat=7.5;
export function prepare(s){
  const words=(...xs)=>assert.ok(xs.every(x=>typeof x==='string'&&x.trim()&&!/[\r\n]/.test(x)),'Missing or multiline label');
  words(s.release,s.date,s.platform,s.subtitle,s.source,s.url,s.focus,s.rival);
  assert.notEqual(s.focus,s.rival);
  assert.ok(Array.isArray(s.races)&&s.races.length>0&&s.races.length<=8);
  const races=s.races.map(r=>{
    words(r.title,r.detail,r.method);
    assert.ok(Array.isArray(r.lanes)&&r.lanes.length>=2&&r.lanes.length<=8);
    const ids=new Set();
    for (const l of r.lanes){
      words(l.name,l.tool);
      assert.ok(!ids.has(l.name),'Duplicate name');
      ids.add(l.name);
      assert.ok(Number.isFinite(l.ms)&&l.ms>0,'Times must be positive milliseconds');
    }
    const get=k=>r.lanes.find(x=>x.name===k)?.ms;
    assert.ok(get(s.focus)&&get(s.rival),'Missing comparison');
    const min=Math.min(...r.lanes.map(x=>x.ms));
    const digits=[2,3,4,5,6].find(d=>min.toFixed(d)>0&&new Set(r.lanes.map(l=>l.ms.toFixed(d))).size===new Set(r.lanes.map(l=>l.ms)).size);
    assert.ok(digits,'Use distinguishable millisecond values');
    const ratio=get(s.rival)/get(s.focus);
    const headline=ratio===1?'Equal median times':Math.abs(ratio-1)<.005?'Within 0.5% of '+s.rival:
      ratio>1?ratio.toFixed(2)+'× as fast as '+s.rival:s.rival+' is '+(1/ratio).toFixed(2)+'× as fast';
    return {...r,min,digits,headline};
  });
  if(s.summary){
    words(s.summary.title,s.summary.note);
    assert.ok(s.summary.rows.length>0&&s.summary.rows.length<=5);
    for(const r of s.summary.rows){
      words(r.label);
      assert.ok(Number.isSafeInteger(r.wins)&&Number.isSafeInteger(r.total)&&r.total>0&&r.wins>=0&&r.wins<=r.total);
    }
  }
  return {...s,races,duration:beat*(races.length+Number(!!s.summary))};
}
// Integrated common tempo. One unit travels the full lane once.
export function distance(t,min,ms){
  const ramp=Math.min(t,3);
  return (.8*t+.25*ramp*ramp+1.5*Math.max(0,t-3))*min/ms;
}
export const position=d=>1-Math.abs(1-d%2);
