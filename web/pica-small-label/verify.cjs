"use strict";
const fs=require("node:fs");
const path=require("node:path");
const dir=path.join(__dirname,"../../docs/demos/pica-small-label");
const pica=require(path.join(dir,"vendor/pica.min.js"));
require(path.join(dir,"app.js"));
async function verify(P, factory, log) {
  let pass=0; const ok=b=>{if(!b)throw Error("failure "+pass);pass++};
  const src=P.stockCard().data;
  for(const w of [96,64,48]) {
    const d=await P.compare(factory,w);
    ok(d.picked.length===w*w*2 && d.mixed.length===w*w*2);
    ok(d.picked.some((p,i)=>p!==d.mixed[i]));
    ok(d.mixed.every((p,i)=>i%4!==3||p===255));
    ok(d.source.data.every((p,i)=>p===src[i]));
    const dark=pixels=>pixels.filter((p,i)=>i%4===0&&p<100).length;
    log([w,d.h,dark(d.picked),dark(d.mixed)].join(", "));
  }
  try{await P.compare(factory,80);throw Error("bad size accepted");}catch(e){ok(e.message==="unsupported size");}
  log(pass+" checks passed");
}

verify(globalThis.PicaCard,pica,console.log).catch(err=>{console.error(err);process.exitCode=1});
