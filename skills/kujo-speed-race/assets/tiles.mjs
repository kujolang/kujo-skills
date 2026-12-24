import {createCanvas,loadImage} from '@napi-rs/canvas';
import {readFileSync} from 'node:fs';
import {logo} from './brand.mjs';

const files=new Map([['Blood','Blood.svg'],['Rust','Rust.svg'],['GNU','GNU.svg']]);

async function icon(name){
 const file=files.get(name);
 if(!file)throw Error('Register official artwork in tiles.mjs for '+name);
 let svg=readFileSync(file,'utf8');
 // Use Blood's original droplet and transform without the rounded favicon plate.
 if(name==='Blood')svg=svg.replace(/<rect[^>]+\/>/,'').replace('#dc1f3a','#000');
 const image=await loadImage(Buffer.from(svg));
 // Normalize transparent margins without stretching the artwork.
 const w=image.width,h=image.height,ctx=createCanvas(w,h).getContext('2d');
 ctx.drawImage(image,0,0);
 const pixels=ctx.getImageData(0,0,w,h).data;
 let left=w,top=h,right=-1,bottom=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(pixels[(y*w+x)*4+3]){
  left=Math.min(left,x);top=Math.min(top,y);
  right=Math.max(right,x);bottom=Math.max(bottom,y);
 }
 if(right<0)throw Error('Empty artwork: '+file);
 return {image:ctx.canvas,left,top,width:right-left+1,height:bottom-top+1};
}

export async function tiles(races){
 const icons=new Map();
 for(const {lanes} of races)for(const {name} of lanes){
  if(name!=='Kujo'&&!icons.has(name))icons.set(name,await icon(name));
 }
 const cache=new Map();
 return (ctx,name,x,y,side)=>{
  const key=name+'/'+side;
  if(!cache.has(key)){
   const tile=createCanvas(side,side),c=tile.getContext('2d');
   c.imageSmoothingQuality='high';
   c.fillStyle='white';c.fillRect(0,0,side,side);
   if(name==='Kujo')logo(c,side*(1-1527/1536)/2,0,side);
   else{
    const {image,left,top,width,height}=icons.get(name);
    const scale=side*.82/Math.max(width,height);
    const w=width*scale,h=height*scale;
    c.drawImage(image,left,top,width,height,(side-w)/2,(side-h)/2,w,h);
    c.lineWidth=3;c.strokeRect(1.5,1.5,side-3,side-3);
   }
   cache.set(key,tile);
  }
  ctx.drawImage(cache.get(key),Math.round(x-side/2),Math.round(y-side/2));
 };
}
