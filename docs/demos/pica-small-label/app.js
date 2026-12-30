(function(global) {
  "use strict";
  const letters=["01110/10001/10001/11111/10001/10001/10001","11110/10001/10001/11110/10001/10001/11110","00100/01100/00100/00100/00100/00100/01110","01110/10001/00001/00010/00100/01000/11111"];
  function stockCard() {
    const width=192,height=96,data=new Uint8Array(width*height*4);
    function rect(x,y,w,h,color) {
      for(let j=y;j<y+h;j++) for(let i=x;i<x+w;i++) data.set([...color,255],(j*width+i)*4);
    }
    const dark=[22,36,67];
    rect(0,0,width,height,[226,234,247]); rect(8,8,176,80,[255,255,255]); rect(8,8,176,11,[205,252,231]); rect(26,30,104,3,dark);
    letters.forEach((pattern,id)=>pattern.split("/").forEach((line,y)=>[...line].forEach((bit,x)=>{
      if(bit==="1") rect(27+18*id+x*2,41+y*2,2,2,dark);
    })));
    for(let x=27;x<168;x+=3) rect(x,69,1,8,dark);
    return {data,width,height};
  }
  function nearest(s,w,h) {
    const out=new Uint8Array(w*h*4);
    // Compare one source pixel per output pixel, not a browser's default smoothing.
    for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
      const ix=Math.floor((x+.5)*s.width/w),iy=Math.floor((y+.5)*s.height/h),at=(iy*s.width+ix)*4;
      out.set(s.data.subarray(at,at+4),(y*w+x)*4);
    }
    return out;
  }
  async function compare(factory,w) {
    if(![96,64,48].includes(w)) throw Error("unsupported size");
    const source=stockCard(),h=w/2,picked=nearest(source,w,h);
    // Force the JS mode: same library path in index.html and the automated check.
    const mixed=await factory({features:["js"]}).resizeBuffer({src:source.data,width:source.width,height:source.height,toWidth:w,toHeight:h,filter:"mks2013"});
    return {source,w,h,picked,mixed};
  }
  function darkCount(pixels,threshold) {
    if(!Number.isInteger(threshold)||threshold<0||threshold>256) throw Error("invalid threshold");
    let count=0;
    for(let i=0;i<pixels.length;i+=4) if(pixels[i]<threshold) count++;
    return count;
  }
  global.PicaCard={stockCard,nearest,compare,darkCount};
  if(typeof document==="undefined") return;
  const status=document.getElementById("status");
  let run=0,current=null;
  const threshold=document.getElementById("threshold"), metrics=document.getElementById("metrics"), panels=document.getElementById("panels");
  function updateMetrics() {
    if(!current) { metrics.textContent="比較結果を待っています。"; return; }
    const t=Number(threshold.value), total=current.w*current.h;
    const pick=darkCount(current.picked,t), mix=darkCount(current.mixed,t);
    metrics.textContent="赤成分が "+t+" 未満：近い1点 "+pick+" / "+total+" px、Pica "+mix+" / "+total+" px。数が多いほど読みやすいという意味ではありません。";
  }
  threshold.addEventListener("change",updateMetrics);
  function paint(id,pixels,w,h) {
    const canvas=document.getElementById(id);
    canvas.width=w; canvas.height=h;
    const ct=canvas.getContext("2d"),img=ct.createImageData(w,h);
    img.data.set(pixels); ct.putImageData(img,0,0);
  }
  async function show(event) {
    const epoch=++run,w=Number(event?.currentTarget.dataset.width||64);
    for(const b of document.querySelectorAll("[data-width]")) b.setAttribute("aria-pressed",String(Number(b.dataset.width)===w));
    current=null; panels.hidden=true; updateMetrics();
    status.textContent="縮小中…";
    try {
      if(typeof global.pica!=="function") throw Error("missing library");
      const v=await compare(global.pica,w);
      if(epoch!==run) return;
      paint("source",v.source.data,v.source.width,v.source.height);
      paint("nearest",v.picked,v.w,v.h); paint("pica",v.mixed,v.w,v.h);
      current=v;updateMetrics();panels.hidden=false;
      status.textContent=v.w+" × "+v.h+" px。AB12と下の細い線を見比べてください。";
    } catch(err) {
      if(epoch===run) { current=null;panels.hidden=true; updateMetrics();status.textContent="比較を表示できません。ページと同梱ファイルがそろっているか確認してください。"; }
    }
  }
  for(const b of document.querySelectorAll("[data-width]")) b.addEventListener("click",show);
  show();
})(globalThis);
