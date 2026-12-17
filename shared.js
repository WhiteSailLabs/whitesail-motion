// WhiteSail Motion — local rendering engine. Drawing units are 1920 × 1080.
const $=id=>document.getElementById(id), canvas=$('film'), c=canvas.getContext('2d',{alpha:false});
const pi=Math.PI, tau=pi*2, sin=Math.sin, cos=Math.cos, clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b));
const ease=x=>1-(1-clamp(x))**4, ramp=(s,d=.75)=>ease(s/d), smooth=x=>(1-cos(pi*clamp(x)))/2;
let style, data, asset, time=1.65, playing=false, busy=false;
const sans='DM',mono='Mono',serif='Serif',italic='Slant';
function pose(x,y,scale,fn,angle=0){c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);fn();c.restore()}
function rect(x,y,w,h,col,r=0,border='',line=1){c.beginPath();c.roundRect(x,y,w,h,r);if(col){c.fillStyle=col;c.fill()}if(border){c.lineWidth=line;c.strokeStyle=border;c.stroke()}}
function line(x,y,X,Y,color,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()}
function txt(msg,x,y,size,color,font=sans,weight=500,align='left',max=1770,spacing=0){
  c.save();c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;
  function set(n){c.font=weight+' '+n+'px '+font+',sans-serif';c.letterSpacing=(spacing*n)+'px'}
  set(size);let w=c.measureText(msg).width;
  if(w>max){size*=max/w;set(size)}
  c.fillText(msg,x,y);c.restore()
}
const mid=(v,x,y,n,col,face=sans,wt=700,width=1730,ls=-.05)=>txt(v,x,y,n,col,face,wt,'center',width,ls);
const tag=(v,x,y,col,align='left',max=740)=>txt(v,x,y,23,col,mono,400,align,max,.065);
function reveal(y,t,fn,delay=0){const p=ramp(t-delay,.72);if(!p)return;c.save();c.globalAlpha*=p;c.translate(0,y*(1-p));fn();c.restore()}
function shadow(fn,a=.3,blur=80){c.save();c.shadowColor='rgba(0,0,0,'+a+')';c.shadowBlur=blur;c.shadowOffsetY=30;fn();c.restore()}
function hash(n){return ((Math.sin(n*9501.73+711)*19534.47)%1+1)%1}
function gradient(x,y,w,h,colors){let g=c.createLinearGradient(x,y,x+w,y+h);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
function glow(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');rect(x-r,y-r,r*2,r*2,g)}
const grain=document.createElement('canvas');grain.width=grain.height=257;
{let g=grain.getContext('2d'),d=g.createImageData(257,257);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=255*hash(i);d.data[i+3]=255}g.putImageData(d,0,0)}
const paper=c.createPattern(grain,'repeat');
function noise(a){c.save();c.globalAlpha=a;c.fillStyle=paper;c.fillRect(0,0,1920,1080);c.restore()}
function frameMedia(x,y,w,h,t,fn,r=25){
 let W=w,H=h;
 if(asset){const ratio=(asset.videoWidth||asset.naturalWidth)/(asset.videoHeight||asset.naturalHeight);W=Math.min(w,h*ratio);H=W/ratio}
 pose(x,y,1,()=>{
  shadow(()=>rect(-W/2,-H/2,W,H,'#111117',r),.32);
  c.save();rect(-W/2,-H/2,W,H,null,r);c.clip();
  if(asset)c.drawImage(asset,-W/2,-H/2,W,H);
  else pose(-w/2,-h/2,w/1440,()=>fn(t));
  c.restore();rect(-W/2,-H/2,W,H,null,r,'#ffffff42',2);
 })
}
function stage(t){
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';
 let scene=t<3?0:t<7?1:t<11.5?2:3, s=t-[0,3,7,11.5][scene];
 let end=[3,7,11.5,15][scene];
 const p=products[style];c.save();p.draw(t,scene,s);c.restore();
 // A matched two-sided wipe covers every cut.
 if(scene<3 && t>end-.24){const q=smooth((t-end+.24)/.24);rect(0,1080*(1-q),1920,1081*q,p.accent)}
 if(scene>0 && s<.25)rect(0,0,1920,1081*(1-smooth(s/.25)),p.accent);
}
