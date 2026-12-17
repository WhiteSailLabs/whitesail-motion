const products={plain:{title:'Basic',accent:'#bababa',values:['Outline','Show the idea.','Keep it simple.','One clear view.','Make it yours.','Try Outline','outline.example'],draw:basic}};
function basic(t,n,s){
 const bg=n%2?'#171719':'#f1f1ed',fg=n%2?'#f1f1ed':'#171719';
 rect(0,0,1920,1080,bg);
 tag('0'+(n+1)+'   /   04',1810,90,fg,'right');tag(data.name,110,90,fg);
 line(110,145,1810,145,fg,2);
 if(n===0){
  for(let i=0;i<14;i++)pose(1530,610,1,()=>rect(-180,-180,360,360,null,38,fg,3),i*.085+t*.16);
  reveal(85,s,()=>txt(data.first,110,470,169,fg,sans,700,'left',1070,-.07));
  reveal(85,s,()=>txt(data.second,110,635,169,fg,sans,700,'left',1070,-.07),.11);
 }else if(n===1||n===2){
  reveal(60,s,()=>mid(n===1?data.detail:data.benefit,960,251,88,fg));
  pose(960,702,.92+.08*ramp(s,1.3),()=>frameMedia(0,0,1136,639,t,()=>{
    rect(0,0,1440,810,'#dededa');rect(65,55,1310,700,'#fff',22);
    txt(data.name,130,132,39,'#111',sans,700);line(130,195,1300,195,'#999');
    for(let i=0;i<18;i++){const h=40+385*hash(i)*ramp(s-i*.04);rect(140+i*65,680-h,54,h,'#1d1d21',8)}
  }));
 }else{
  reveal(72,s,()=>mid(data.name,960,444,256,fg));
  reveal(50,s,()=>mid(data.call,960,655,76,fg),.15);
  reveal(30,s,()=>tag(data.url,960,824,fg,'center',1460),.24)
 }
}
