import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export function audit(story,games){
  const {names,weights,factors}=story;
  assert.equal(names.length,2);
  assert.notEqual(names[0],names[1]);
  assert.equal(factors.length,2);
  for(const label of [...names,...factors,story.title,story.rule,story.source,story.url])
    assert.ok(typeof label==='string' && label.trim()&&!/[\r\n]/.test(label));
  assert.equal(weights.length,2);
  for(const pair of weights)assert.ok(pair.length===2&&pair.every(w=>Number.isInteger(w)&&w>0&&w<=99));
  assert.ok(games.length>=16 && games.length<=2000 && games.length%2===0);
  let moves=0;
  const openings=new Set(), totals=[0,0,0];
  const records=games.map(({first,moves:cols,winner},i)=>{
    assert.equal(first,1+i%2);
    assert.ok(cols.length>=7 && cols.length<=42);
    if(i%2===0)openings.add(cols.slice(0,4).join(''));
    else assert.deepEqual(cols.slice(0,4),games[i-1].moves.slice(0,4));
    const board=Array.from({length:7},()=>[]), drops=[];
    let line=null;
    for(const [n,x] of cols.entries()){
      assert.ok(!line,'Moves after a win');
      assert.ok(Number.isInteger(x)&&x>=0&&x<7&&board[x].length<6,'Illegal drop');
      const player=n%2?3-first:first;
      const y=board[x].length;
      board[x].push(player);
      drops.push({x,y,player});
      for(const [dx,dy] of [[1,0],[0,1],[1,1],[1,-1]]){
        let a=0,b=0;
        while(board[x-(a+1)*dx]?.[y-(a+1)*dy]===player)a++;
        while(board[x+(b+1)*dx]?.[y+(b+1)*dy]===player)b++;
        if(a+b>=3)line=[x-a*dx,y-a*dy,x+b*dx,y+b*dy];
      }
    }
    assert.ok(line||cols.length===42,'Incomplete game');
    assert.equal(winner,line?drops.at(-1).player:0,'Incorrect result');
    moves+=cols.length;totals[winner]++;
    return {first,winner,drops,line};
  });
  assert.equal(openings.size,games.length/2,'Repeated opening');
  return {records,totals,moves};
}
export function load(){
 const story=JSON.parse(readFileSync('story.json'));
 return {story,...audit(story,JSON.parse(readFileSync('matches.json')))};
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
 const {totals,moves,records}=load();
 console.log({games:records.length,moves,draws:totals[0],firstBot:totals[1],secondBot:totals[2]});
}
