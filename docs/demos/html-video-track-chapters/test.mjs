import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8'), vtt=fs.readFileSync('chapters.vtt','utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
class Element{listeners={};children=[];readyState=0;currentTime=0;error=null;textContent='';value='';addEventListener(n,f){this.listeners[n]=f}emit(n){this.listeners[n]?.()}replaceChildren(...c){this.children=c}}
const ids=Object.fromEntries(['clip','chapters','buttons','source-note','status','time','media-file','active-chapter'].map(k=>[k,new Element]));
ids.chapters.track={cues:null};const doc={getElementById:k=>ids[k],createElement:()=>new Element};
vm.runInNewContext(script,{document:doc});let count=0;const check=(x,y)=>{assert.equal(x,y);count++};
const v=ids.clip,b=ids.buttons,t=ids.chapters;
check(b.children.length,3);check(b.children.every(x=>x.disabled),true);
v.readyState=1;v.emit('loadedmetadata');check(b.children.every(x=>!x.disabled),true);
b.children[1].emit('click');check(v.currentTime,2);check(ids.status.textContent.includes('2秒'),true);v.emit('seeked');check(ids.time.value,'2.0秒');check(ids['active-chapter'].value,'二つの四角');
b.children[2].emit('click');check(v.currentTime,4);v.emit('seeked');check(ids['active-chapter'].value,'三角の目印');
t.track.cues=[{startTime:1,endTime:3,text:'新しい章'},{startTime:6,endTime:7,text:'範囲外'},{startTime:-1,endTime:1,text:'負数'},{startTime:3,endTime:4,text:''}];t.emit('load');check(b.children.length,1);check(b.children[0].textContent,'1秒：新しい章');check(ids['source-note'].textContent.includes('WebVTTから'),true);b.children[0].emit('click');check(v.currentTime,1);v.emit('seeked');check(ids['active-chapter'].value,'新しい章');v.currentTime=3;v.emit('timeupdate');check(ids['active-chapter'].value,'章の範囲外');
t.emit('error');check(b.children.length,3);check(ids['source-note'].textContent.includes('固定'),true);
v.emit('error');check(b.children.every(x=>x.disabled),true);check(ids.status.textContent.includes('再生できません'),true);
check((vtt.match(/ --> /g)||[]).length,3);check(vtt.includes('00:00:04.000 --> 00:00:06.000'),true);
console.log({passed:count});