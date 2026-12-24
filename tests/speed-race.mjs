import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const {prepare,position,distance}=await import(pathToFileURL(resolve('model.mjs')));
const input=JSON.parse(readFileSync('race.json'));
const ready=prepare(input);
assert.equal(ready.duration,30);
assert.deepEqual(ready.races.map(r=>r.headline.split(' ')[0]),['2.86×','4.67×','1.43×']);
assert.deepEqual(ready.summary.rows.map(x=>[x.wins,x.total]),[[75,78],[129,168],[60,78],[110,168]]);
for(const t of [0.1,1,3,4,7.49]){
  assert.equal(distance(t,2,2),distance(t,2,4)*2);
  assert.ok(position(distance(t,2,2))>=0&&position(distance(t,2,2))<=1);
}
assert.deepEqual([0,1,1.5,2,3].map(position),[0,1,.5,0,1]);
const changed=structuredClone(input);
changed.races[0].lanes[0].ms=20;
assert.match(prepare(changed).races[0].headline,/^Blood is/);
changed.races[0].lanes[0].ms=changed.races[0].lanes[1].ms;
assert.equal(prepare(changed).races[0].headline,'Equal median times');
for(const invalid of [-2,0,null,'2',Infinity]){
  changed.races[0].lanes[0].ms=invalid;
  assert.throws(()=>prepare(changed));
}
assert.throws(()=>prepare({...input,rival:'Missing'}));
assert.throws(()=>prepare({...input,focus:input.rival}));
console.log('Speed race example, ratios, bounces, ties, losses and validation passed');
