import {createCanvas} from '@napi-rs/canvas';
import {writeFileSync} from 'node:fs';
import {once} from 'node:events';
import {logo} from './brand.mjs';
import {load} from './audit.mjs';
import {plan} from './timeline.mjs';
const {story:s,records,totals,moves}=load(),{fps,seconds}=plan();
const n=records.length, [A,B]=s.names;
const black='#080808',white='#fafafa',gray='#ababab',dim='#383838';
const page=createCanvas(1080,1080),c=page.getContext('2d');
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-(1-clamp(x))**4;
function rect(x,y,w,h,k=white){c.fillStyle=k;c.fillRect(x,y,w,h)}
function type(v,x,y,size,max=986,k=white,align='center'){
 c.font=size+"px 'Departure Mono'";
 const z=Math.min(size,Math.floor(size*max/Math.max(1,c.measureText(v).width)));
 if(z<25)throw Error('Shorten '+v);
 c.font=z+"px 'Departure Mono'";c.fillStyle=k;c.textBaseline='middle';c.textAlign=align;
 c.fillText(v,x,y);
}
function stripe(x,y,w,h){
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();rect(x,y,w,h,gray);
 c.strokeStyle=dim;c.lineWidth=4;c.beginPath();
 for(let i=-h;i<w;i+=11){c.moveTo(x+i,y+h);c.lineTo(x+i+h,y)}
 c.stroke();c.restore();
}
function token(x,y,d,id){
 if(!id)return rect(x-d/2,y-d/2,d,d,'#252525');
 rect(x-d/2,y-d/2,d,d,id===1?white:gray);
 if(id===2)rect(x-d*.31,y-d*.31,d*.62,d*.62,black);
}
const dust=createCanvas(1180,200),ctx=dust.getContext('2d');
ctx.fillStyle=white;
for(let x=0;x<1180;x+=5)for(let y=0;y<200;y+=5){
 const h=(y-95-44*Math.sin(x/110))/36;
 if((x*13+y*27+x*y*37)%101<65*Math.exp(-h*h))ctx.fillRect(x,y,3,3);
}
function header(t){
 logo(c,51,45,52,true);type('KUJO',126,72,37,160,white,'left');
 type(t<2.72||t>=18? n.toLocaleString("en-US")+" GAMES":s.title.toUpperCase(),1031,72,29,640,gray,'right');
}
function matchup(t){
 const a=ease(t*3.4),offset=(1-a)*220;
 const p=clamp(t*1.65);
 for(let j=0;j<4;j++)token(423+78*j,310-95*(1-ease((p-j*.14)*1.7)),52,1);
 type(s.title.toUpperCase(),540,477+offset,166,982);
 token(304-offset,655,38,1);token(635+offset,655,38,2);
 type(A,409-offset,655,51,166);type('vs',545,655,33,74,gray);
 type(B,748+offset,655,51,166,gray);
}
function compare(t){
 type('Same rules.',48,225,85,960,white,'left');
 type('Different priorities.',48,317,68,980,white,'left');
 s.weights.forEach(([a,b],i)=>{
   const y=448+i*188, w=984*ease((t-i*.26)*1.65),split=w*a/(a+b);
   token(68,y,35,i+1);type(s.names[i],110,y,46,440,white,'left');
   type(a+' : '+b,1032,y,39,360,white,'right');
   rect(48,y+43,split,72);stripe(52+split,y+43,Math.max(0,w-split-4),72);
 });
 rect(49,827,42,32);type(s.factors[0],110,843,37,360,white,'left');
 stripe(564,827,42,32);type(s.factors[1],623,843,37,390,white,'left');
 type(s.rule,540,972,37,976,gray);
}
// The first paired opening stays at the optical center during the pullback.
const cols=n===2000?50:2*Math.ceil(Math.sqrt(n)/2),rows=Math.ceil(n/cols);
const slots=Array.from({length:n},(_,i)=>{
 const row=Math.floor(i/cols),width=Math.min(cols,n-row*cols);
 return {x:i%cols-(width-1)/2,y:row-Math.floor((rows-1)/2)};
}).sort((a,b)=>a.x*a.x+a.y*a.y-b.x*b.x-b.y*b.y);
const tiles=slots.map((p,i)=>({...p,...records[i]}));
function boards(t){
 const zoom=clamp((t-3.2)/3.05),u=zoom*zoom*(3-2*zoom);
 const target=Math.min(1040/cols,1000/rows);
 const side=502*Math.pow(target/502,u);
 const vertical=side*(1+u*(n===2000?.18:0));
 if(zoom===0){
  type('Same opening. Sides swapped.',540,194,46);
  type('First to connect four wins.',540,897,38,954,gray);
 }
 for(const [i,g] of tiles.entries()){
  if(i>=2&&zoom===0)continue;
  const x=540+g.x*side,y=550+g.y*vertical-u*(10+(rows%2?0:vertical/2));
  if(x+side*.5<0||x-side*.5>1080||y+side*.5<0||y-side*.5>1080)continue;
  const cell=side*.131, ox=x-cell*3, oy=y+cell*2.5;
  if(zoom===0){
   token(x-168,y-side*.445,28,g.first);
   type(s.names[g.first-1]+' opens',x+22,y-side*.445,32,332);
  }
  c.save();if(i>=2)c.globalAlpha*=clamp(zoom*9);
  for(let a=0;a<7;a++)for(let b=0;b<6;b++)token(ox+a*cell,oy-b*cell,cell*.89,0);
  const start=i<2?0:2.53+1.42*(i/n);
  const progress=clamp((t-start)/(i<2?3.05:2.24))*g.drops.length;
  for(let j=0;j<progress;j++){
   const {x:a,y:b,player}=g.drops[j],f=clamp(progress-j);
   token(ox+a*cell,oy-(b+(5-b)*(1-f*f))*cell,cell*.77,player);
  }
  if(g.line&&progress===g.drops.length){
   const [a,b,h,k]=g.line;
   c.strokeStyle=white;c.lineWidth=Math.max(1,cell*.105);c.beginPath();
   c.moveTo(ox+a*cell,oy-b*cell);c.lineTo(ox+h*cell,oy-k*cell);c.stroke();
  }
  c.restore();
 }
}
let wall;
function results(t){
 if(!wall){
   boards(7);
   wall=createCanvas(1080,1080);wall.getContext('2d').drawImage(page,0,0);
   rect(0,0,1080,1080,black);
 }
 c.globalAlpha=.095;c.drawImage(wall,0,0);c.globalAlpha=1;
 type(n.toLocaleString('en-US')+' games',540,213,90);
 const count=Math.min(n,Math.floor(clamp((t-.22)/3.73)*n)),scores=[0,0,0];
 const across=n===2000?80:Math.ceil(Math.sqrt(n*2)),pitch=Math.min(69,940/across,418/Math.ceil(n/across));
 const rowPitch=n===2000?16:pitch,top=520-(Math.ceil(n/across)-1)*rowPitch/2;
 for(let i=0;i<n;i++){
   const x=540+(i%across-(across-1)/2)*pitch,y=top+Math.floor(i/across)*rowPitch;
   const k=records[i].winner;
   if(i<count)scores[k]++;
   if(i<count && k===0)rect(x-pitch*.33,y-1.5,pitch*.66,3,gray);
   else token(x,y,pitch*.71,i<count?k:0);
 }
 [1,0,2].forEach((id,j)=>{
   const x=202+338*j;type(String(scores[id]),x,835,103,310);
   if(id)token(x-105,924,28,id);else rect(x-120,922,30,4,gray);
   type(id?s.names[id-1]:'Draws',x+22,924,38,195);
 });
}
function finish(t){
 const k=ease(t*3);
 type(s.title.toUpperCase(),540,262+45*(1-k),110,950);
 type(totals[1]+' – '+totals[2],540,465,125,921);
 type(A,312,585,43,310);type(B,768,585,43,310,gray);
 type(totals[0]+' draws   /   '+moves.toLocaleString('en-US')+' moves',540,694,41,975,gray);
 type(s.url,540,958,42);
}
function draw(t){
 rect(0,0,1080,1080,black);
 if(t<2.72||t>=18){c.globalAlpha=.4;c.drawImage(dust,-50-45*Math.sin(t*1.5),t<2.72?802:701);c.globalAlpha=1}
 if(t<2.72)matchup(t);
 else if(t<6)compare(t-2.72);
 else if(t<13)boards(t-6);
 else if(t<18)results(t-13);
 else finish(t-18);
 if(t<9.2||t>=13)header(t);
}
if(process.argv.includes('--preview')){
 for(const t of [1,4.6,7.3,9.14,10,11,12.85,15,17.5,20]){
   draw(t);writeFileSync('frame-'+t+'.png',page.toBuffer('image/png'));
 }
}else for(let i=0;i<fps*seconds;i++){
 draw(i/fps);if(!process.stdout.write(Buffer.from(page.data())))await once(process.stdout,'drain');
}
