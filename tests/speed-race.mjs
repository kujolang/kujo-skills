import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const {prepare,position,distance}=await import(pathToFileURL(resolve('model.mjs')));
const input=JSON.parse(readFileSync('race.json'));
const ready=prepare(input);
assert.equal(ready.duration,22.5);
assert.deepEqual(ready.races.map(r=>r.headline.split(' ')[0]),['2.86×','4.67×','1.43×']);
assert.equal(input.summary,undefined);
assert.equal(prepare({...input,summary:{title:"Legacy recap"}}).duration,22.5);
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

import {createHash} from 'node:crypto';
for(const [file,digest] of Object.entries({
  'Blood.svg':'a05a842b6a0c830278b7b22ce3ddc8b0e8585d7e8087268d254b8beeb7cbfb15',
  'Rust.svg':'6d6e0fd29e2015bec5ca9bdbdc11ede1e84fb792c560599b58e564346825a229',
  'GNU.svg':'7c299c0c4ca04f9a53e62bee5e6a0dce3dba89ef44de605bf4e954d34de5ca10'
}))assert.equal(createHash('sha256').update(readFileSync(file)).digest('hex'),digest,file);
