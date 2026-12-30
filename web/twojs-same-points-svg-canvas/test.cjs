const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8');
const path=require('node:path'), RealTwo=require(path.resolve(process.argv[3]||'vendor.cjs'));
const code=html.match(/<script>\n([\s\S]*?)<\/script>/)[1];
function el(){return {disabled:true,children:[],style:{},attrs:{},events:{},textContent:'',append(x){this.children.push(x)},replaceChildren(...xs){this.children=xs},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this.events[k]=f}}}
const names=['status','svg','canvas','highlight','reset','coordinates','focus-label'];
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}
function run(mode){const elements=Object.fromEntries(names.map(x=>['#'+x,el()])),buttons=['warm','cool'].map(sample=>({...el(),dataset:{sample}})),views=[];
class Two{static Types=RealTwo.Types;constructor(options){if(mode==='fail'&&options.type===RealTwo.Types.canvas)throw Error('no canvas');this.options=options;this.dots=[];views.push(this)}appendTo(e){this.element=e;return this}clear(){this.dots=[]}makeLine(){return {}}makeCircle(x,y,r){const d=new RealTwo.Circle(x,y,r);this.dots.push(d);return d}update(){}}
const context={document:{querySelector:k=>elements[k],querySelectorAll:()=>buttons,createElement:el},...(mode==='missing'?{}:{Two})};vm.runInNewContext(code,context);return{elements,buttons,views}}
const {elements:e,buttons:b,views:v}=run('ok');
eq(v.map(x=>x.options.type),[RealTwo.Types.svg,RealTwo.Types.canvas]);
const a=[[40,48],[114,72],[206,104],[278,152]],c=[[44,140],[96,86],[156,128],[220,62],[280,92]];
function check(points,selected){
for(const view of v){eq(view.dots.map(d=>[d.translation.x,d.translation.y]),points);eq(view.dots.map(d=>d.radius),points.map((_,i)=>selected&&i===2?11:7));eq(view.dots.filter(d=>d.fill==='#8b5200').length,selected?1:0);eq(view.dots.every(d=>d.stroke==='none'),true)}
eq(e['#coordinates'].children.map(tr=>tr.children.map(td=>td.textContent)),points.map(([x,y],i)=>[String(i+1),String(x),String(y),selected&&i===2?'強調':'通常']));
eq(e['#highlight'].attrs['aria-pressed'],String(selected));eq(e['#status'].textContent.includes(points.length+' 個'),true);
}
check(a,false);b[1].events.click();check(c,false);e['#highlight'].events.click();check(c,true);b[0].events.click();check(a,true);e['#reset'].events.click();check(a,false);eq(b[0].attrs['aria-pressed'],'true');eq(b[1].attrs['aria-pressed'],'false');
for(const mode of ['missing','fail']){const x=run(mode);eq(x.buttons.every(b=>b.disabled),true);eq(x.elements['#highlight'].disabled,true);eq(x.elements['#reset'].disabled,true);eq(x.elements['#status'].textContent.includes(mode==='missing'?'読み込めません':'開始できません'),true)}
console.log(n+' assertions passed (real Two.Circle; mock DOM and renderer)');
