const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(process.argv[2],'utf8'),app=html.match(/<script>([\s\S]*?)<\/script>/)[1],nodes=new Map();
class E{constructor(id){this.id=id;this.value=({quantity:'2',price:'480',mode:html.includes('topicの共通祖先')?'branch':'VIRTUAL',path:'logs/app.log',rule:'normal'})[id]||'';this.checked=false;this.textContent='';this.style={};this.className={baseVal:''}}click(){this.onclick?.()}change(v){this.value=v;this.onchange?.()}input(v){this.value=v;this.oninput?.()}}
const document={getElementById(id){if(!html.includes('id="'+id+'"'))throw Error('missing '+id);if(!nodes.has(id))nodes.set(id,new E(id));return nodes.get(id)}};
const results=[];vm.runInNewContext(app+'\n'+fs.readFileSync(process.argv[3],'utf8'),{document,results});console.log(JSON.stringify(results));
