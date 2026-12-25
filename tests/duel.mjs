import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const {audit,load}=await import(pathToFileURL(resolve('audit.mjs')));
const {story,totals,moves}=load();
assert.deepEqual(totals,[141,957,902]);
assert.equal(moves,47708);
for(const change of [
 g=>g[0].winner=0,
 g=>g[0].moves.push(0),
 g=>g[1].first=1,
 g=>g[1].moves[0]=0,
 g=>g[0].moves[5]=7,
 g=>g[0].moves.pop(),
 g=>g.splice(2,2,g[0],g[1])
]){
 const games=JSON.parse(readFileSync('matches.json'));
 change(games);
 assert.throws(()=>audit(story,games));
}
console.log('Verified paired openings, move legality, totals and rejection cases');
