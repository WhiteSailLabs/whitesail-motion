const fields=['name','first','second','detail','benefit','call','url'], labels=['Product name','Hook · first line','Hook · second line','Demo headline','Feature headline','Call to action','Display URL'];
const positions=[1.65,5.8,9.5,13.8], buttons=[...document.querySelectorAll('.tools button')],music=new Audio();
let start=0, req=0, changed=new Set(), cancel=false, sourceURL, chosen=0;
function tell(msg,err=false){$('status').textContent=msg;$('status').classList.toggle('error',err)}
function values(){data=Object.fromEntries(fields.map((key,i)=>[key,$(key).value.trim()||products[style].values[i]]))}
const isClip=()=>asset?.tagName==='VIDEO';
const mediaTime=t=>clamp(t-3,0,Math.max(0,asset.duration-.05));
function updateUI(){
 $('seek').value=time;$('clock').textContent=time.toFixed(1)+' / 15s';
 const n=time<3?0:time<7?1:time<11.5?2:3;
 buttons.forEach((b,i)=>b.classList.toggle('active',n===i));
}
function draw(){stage(time);updateUI()}
function pause(){
 playing=false;cancelAnimationFrame(req);music.pause();if(isClip())asset.pause();
 $('play').textContent='▶';$('play').setAttribute('aria-label','Play')
}
function jump(t){
 pause();time=t;if(isClip())asset.currentTime=mediaTime(t);draw()
}
function syncAudio(){
 if($('music').checked && songs[style] && playing){
   music.currentTime=time+.021333;music.play().catch(()=>{if(playing)tell('Audio preview unavailable. Check your browser sound settings.',true)})
 }else music.pause()
}
function tick(){
 if(!playing)return;
 time=Math.min((performance.now()-start)/1000,15);
 if(isClip()){
  if(time>=3&&time<11.5&&time-3<asset.duration){
    if(Math.abs(asset.currentTime-mediaTime(time))>.16)asset.currentTime=mediaTime(time);
    if(asset.paused)asset.play().catch(()=>{})
  }else asset.pause()
 }
 draw();if(time>=15)pause();else req=requestAnimationFrame(tick)
}
function toggle(){
 if(playing)return pause();if(time>=14.95)jump(0);
 playing=true;start=performance.now()-time*1000;syncAudio();
 $('play').textContent='Ⅱ';$('play').setAttribute('aria-label','Pause');req=requestAnimationFrame(tick)
}
function select(key){
 style=key;pause();if(songs[key])music.src='data:audio/mp4;base64,'+songs[key].preview;
 $('song').hidden=!songs[key];
 fields.forEach((id,i)=>{if(!changed.has(id))$(id).value=products[key].values[i]});
 for(const b of $('choices').children)b.setAttribute('aria-pressed',String(b.dataset.key===key));
 values();jump(positions[0])
}
for(const [key,p] of Object.entries(products)){
 const b=document.createElement('button');b.innerHTML='<i style="background:'+p.accent+'"></i>'+p.title;
 b.dataset.key=key;b.onclick=()=>select(key);$('choices').append(b)
}
fields.forEach((id,i)=>{
 const label=document.createElement('label');label.textContent=labels[i];
 const input=document.createElement('input');input.id=id;input.maxLength=[26,38,38,42,38,35,60][i];input.spellcheck=false;
 input.oninput=()=>{input.value.trim()?changed.add(id):changed.delete(id);values();jump(positions[[3,0,0,1,2,3,3][i]])};
 input.onblur=()=>{if(!input.value.trim())input.value=products[style].values[i]};
 label.append(input);$('fields').append(label)
});
function clearMedia(){
 if(isClip()){asset.pause();asset.onseeked=null}
 asset=null;if(sourceURL)URL.revokeObjectURL(sourceURL);sourceURL=null;
 $('pick').value='';$('add').textContent='＋  Add screenshot or video';$('remove').hidden=true;
}
$('remove').onclick=()=>{chosen++;clearMedia();jump(5.8);tell('Sample restored.')};
$('add').onclick=()=>$('pick').click();
$('pick').onchange=async()=>{
 let f=$('pick').files[0];if(!f)return;
 const token=++chosen;pause();
 const video=f.type.startsWith('video/'), node=video?document.createElement('video'):new Image();
 const url=URL.createObjectURL(f);
 try{
  if(!/^(image\/(png|jpeg|webp)|video\/(mp4|webm|quicktime))$/.test(f.type))throw Error('Unsupported file');
  if(video){node.muted=true;node.playsInline=true;node.preload='auto'}
  await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('Timed out')),15000);
    node[video?'onloadeddata':'onload']=()=>{clearTimeout(timer);resolve()};
    node.onerror=()=>{clearTimeout(timer);reject(Error('Cannot load'))};node.src=url
  });
  if(token!==chosen||busy){URL.revokeObjectURL(url);return}
  if(video&&(!node.videoWidth||!isFinite(node.duration)||node.duration<=0))throw Error('Invalid video');
  clearMedia();asset=node;sourceURL=url;
  if(video)node.onseeked=()=>{if(!busy&&!playing)draw()};
  $('add').textContent=f.name;$('remove').hidden=false;tell('Media loaded locally. Click its name to replace it.');jump(5.8)
 }catch(e){URL.revokeObjectURL(url);$('pick').value='';tell('Cannot decode media. Choose a PNG, JPG, WebP, H.264 MP4 or WebM.',true)}
};
$('play').onclick=toggle;$('seek').oninput=()=>jump(+$('seek').value);
$('music').onchange=syncAudio;buttons.forEach((b,i)=>b.onclick=()=>jump(positions[i]));
$('reset').onclick=()=>{if((changed.size||asset)&&!confirm('Discard text and media edits?'))return;chosen++;changed.clear();clearMedia();$('music').checked=true;select(style);tell('Sample restored.')};
$('credit').onclick=e=>{e.preventDefault();$('licenses').showModal()};
function lock(v){
 busy=v;for(let el of document.querySelectorAll('header button,main button,main input'))el.disabled=v;
 $('stop').disabled=false;$('stop').hidden=!v
}
function addMusic(mux,src){
 const bytes=Uint8Array.from(atob(src),x=>x.charCodeAt(0));
 let offset=0,count=-1;
 while(offset<bytes.length&&count<703){
  if(bytes[offset]!==255||(bytes[offset+1]&240)!==240)throw Error('Damaged music stream');
  const len=((bytes[offset+3]&3)<<11)|(bytes[offset+4]<<3)|(bytes[offset+5]>>5);
  if(len<8||offset+len>bytes.length)throw Error('Invalid audio frame');
  if(count>=0){
   const dur=1024e6/48000;
   mux.addAudioChunkRaw(bytes.subarray(offset+7,offset+len),'key',Math.round(count*dur),Math.round(dur),count?undefined:{
    decoderConfig:{codec:'mp4a.40.2',numberOfChannels:2,sampleRate:48000,description:new Uint8Array([0x11,0x90])}
   })
  }
  count++;offset+=len
 }
 if(count!==703)throw Error('Incomplete music stream')
}
async function seekClip(t){
 if(!isClip()||t<3||t>=11.5)return;
 const pos=mediaTime(t);if(!asset.seeking&&Math.abs(asset.currentTime-pos)<.0001)return;
 await new Promise((resolve,reject)=>{
  let timer=setTimeout(()=>{asset.removeEventListener('seeked',done);reject(Error('Video seek timed out. Try a shorter H.264 recording.'))},6000);
  function done(){clearTimeout(timer);resolve()}
  asset.addEventListener('seeked',done,{once:true});asset.currentTime=pos
 })
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function render(){
 if(busy)return;pause();lock(true);cancel=false;
 let enc,fail;const config={codec:'avc1.420028',width:1920,height:1080,framerate:30,bitrate:10500000,avc:{format:'avc'}};
 try{
  tell('Checking H.264 encoder…');await fonts;
  if(!window.VideoEncoder||!(await VideoEncoder.isConfigSupported(config)).supported)throw Error('Open this file in desktop Google Chrome with H.264 encoding enabled.');
  const sound=$('music').checked&&songs[style];
  const mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:1920,height:1080,frameRate:30},...(sound?{audio:{codec:'aac',sampleRate:48000,numberOfChannels:2}}:{}),fastStart:'in-memory',firstTimestampBehavior:'offset'});
  if(sound)addMusic(mux,sound.stream);
  enc=new VideoEncoder({output:(chunk,meta)=>{try{mux.addVideoChunk(chunk,meta)}catch(e){fail=e}},error:e=>fail=e});enc.configure(config);
  for(let i=0;i<450;i++){
   if(cancel){tell('Export cancelled. Your edits are intact.');return}
   if(fail)throw fail;
   const t=i/30;await seekClip(t);stage(t);
   const frame=new VideoFrame(canvas,{timestamp:Math.round(i*1e6/30),duration:Math.round(1e6/30)});
   try{enc.encode(frame,{keyFrame:i%60===0||i===90||i===210||i===345})}finally{frame.close()}
   if(i%6===0){tell('Rendering frame '+(i+1)+' / 450 · '+Math.floor(i/4.5)+'%');await wait(0)}
   while(enc.encodeQueueSize>7&&!fail&&!cancel)await wait(5)
  }
  await enc.flush();if(fail)throw fail;mux.finalize();
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([mux.target.buffer],{type:'video/mp4'}));
  a.download=(data.name.replace(/[^a-z0-9_-]/gi,'')||'WhiteSail')+'-'+style+'.mp4';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);tell('MP4 ready. Check your Chrome downloads.')
 }catch(e){tell('Export failed. '+e.message,true);console.error(e)}
 finally{if(enc&&enc.state!=='closed')enc.close();lock(false);jump(time)}
}
$('export').onclick=render;$('stop').onclick=()=>{cancel=true};
const fonts=Promise.all([...document.fonts].map(x=>x.load()));
select(Object.keys(products)[0]);fonts.then(draw).catch(()=>tell('Cannot load the bundled fonts. Reopen your copy.',true));
