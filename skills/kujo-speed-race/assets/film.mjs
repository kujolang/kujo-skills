import {createCanvas} from '@napi-rs/canvas';
import {readFileSync,writeFileSync} from 'node:fs';
import {once} from 'node:events';
import {logo} from './brand.mjs';
import {prepare,distance,position,beat} from './model.mjs';
const s=prepare(JSON.parse(readFileSync('race.json')));
const W=1080,H=1200,page=createCanvas(W,H),c=page.getContext('2d');
const B='#090909',P='#fafafa',G='#525252';
const clamp=x=>Math.min(1,Math.max(0,x));
function box(x,y,w,h,k=B){c.fillStyle=k;c.fillRect(x,y,w,h)}
function text(v,x,y,size,max,k=B,align='left'){
  c.font=size+"px 'Departure Mono'";
  const z=Math.min(size,Math.floor(size*max/Math.max(1,c.measureText(v).width)));
  if(z<24)throw Error('Shorten label: '+v);
  c.font=z+"px 'Departure Mono'";c.textBaseline='middle';c.textAlign=align;c.fillStyle=k;c.fillText(v,x,y);
}
const dots=createCanvas(W,178),d=dots.getContext('2d');
for(let x=0;x<W;x+=5)for(let y=0;y<178;y+=5){
 const a=90+46*Math.sin(x/124);
 if((x*71+y*31+x*y*17)%103 < 96*Math.exp(-(((y-a)/32)**2)))d.fillRect(x,y,4,4);
}
function brand(){
 logo(c,45,37,68);
 text(s.release,133,73,37,395);
 text(s.platform+'  /  '+s.date,1034,73,26,503,G,'right');
}
function circle(x,y,r,fill,edge,weight=3){
 c.beginPath();c.arc(x,y,r,0,2*Math.PI);
 if(fill){c.fillStyle=fill;c.fill()}
 if(edge){c.lineWidth=weight;c.strokeStyle=edge;c.stroke()}
}
function race(r,t){
 text(r.title,44,186,76,990);
 text(r.detail,48,269,34,985,G);
 const pitch=545/r.lanes.length;
 const radius=Math.min(42,pitch*.32),left=302+radius,right=797-radius;
 const xAt=a=>left+(right-left)*position(a);
 box(44,330,992,3);
 r.lanes.forEach((l,i)=>{
  const y=331+pitch*(i+.5),focus=l.name===s.focus;
  const h=Math.min(pitch-10,117);
  box(45,y-h/2,235,h,focus?B:'#e6e6e6');
  const fg=focus?P:B;
  text(l.name,63,y-h*.18,42,201,fg);
  text(l.tool,63,y+h*.22,29,201,fg);
  box(818,y-h/2,217,h,focus?B:'#e6e6e6');
  text(l.ms.toFixed(r.digits),1018,y-h*.16,42,186,fg,'right');
  text('ms',1018,y+h*.23,26,185,fg,'right');
  const dist=distance(t,r.min,l.ms),x=xAt(dist);
  for(let u=left;u<=right;u+=12)box(u,y,3,3,'#bcbcbc');
  for(const edge of [left-radius,right+radius]){
    const pulse=clamp(1-(Math.abs(x-edge)-radius)/60);
    box(edge-2,y-h*.37,4+3*pulse,h*.74,pulse>.7?B:'#acacac');
  }
  for(let j=5;j>0;j--){
    if(t<.019*j)continue;
    const trail=xAt(distance(t-.019*j,r.min,l.ms));
    circle(trail,y,radius-j*1.8,null,['','#666','#888','#aaa','#ccc','#ddd'][j],2);
  }
  circle(x,y,radius,focus?B:P,B,4);
  if(focus)logo(c,x-radius*.59,y-radius*.59,radius*1.18,true);
  else text(l.name[0],x,y+1,Math.round(radius*1.2),radius*1.7,B,'center');
 });
 box(44,876,992,3);
 text(r.method,540,918,30,978,G,'center');
 box(44,966,992,106);
 text(r.headline,540,1020,57,944,P,'center');
 text(s.subtitle,540,1127,32,1000,B,'center');
}
function recap(t){
 const a=s.summary;
 text(a.title,44,189,74,990);
 text(a.note,46,266,33,980,G);
 const pitch=540/a.rows.length;
 a.rows.forEach((r,i)=>{
   const y=336+i*pitch,progress=1-(1-clamp((t-.12*i)/.75))**3;
   text(r.label,46,y+28,39,645);
   text(r.wins+' / '+r.total,1034,y+28,43,320,B,'right');
   box(46,y+66,988,27,'#ddd');box(46,y+66,988*r.wins/r.total*progress,27);
 });
 c.drawImage(dots,0,861);
 box(0,1040,W,160);
 text(s.url,540,1117,67,965,P,'center');
}
function draw(t){
 box(0,0,W,H,P);brand();
 const i=Math.floor(t/beat),u=t%beat;
 if(i<s.races.length)race(s.races[i],u);else recap(u);
 if(i>0&&u<.18)for(let j=0;j<72;j++){
   const a=u*7.5-j*.003;
   box(W*clamp(a),120+j*15,W*(1-clamp(a)),16);
 }
}
if(process.argv.includes('--preview')){
 for(let i=0;i<s.duration/beat;i++){
   draw(beat*i+2.15);
   writeFileSync('race-'+i+'.png',page.toBuffer('image/png'));
 }
}else for(let i=0;i<s.duration*60;i++){
 draw(i/60);
 if(!process.stdout.write(Buffer.from(page.data())))await once(process.stdout,'drain');
}
