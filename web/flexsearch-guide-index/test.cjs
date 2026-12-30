const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const file=fs.readFileSync(process.argv[2]||'index.html','utf8');
const vendor=fs.readFileSync(process.argv[3]||'vendor.cjs','utf8');
function element(){return {children:[],textContent:'',disabled:true,value:'',events:{},append(...xs){this.children.push(...xs)},replaceChildren(...xs){this.children=xs},addEventListener(n,f){this.events[n]=f}}}
const elems=Object.fromEntries(['query','message','results','title-count','index-count','title-results','terms'].map(k=>['#'+k,element()]));
const buttons=[...file.matchAll(/data-query="([^"]*)"/g)].map(m=>({...element(),dataset:{query:m[1]}}));
const ctx={setTimeout,clearTimeout,document:{querySelector:k=>elems[k],querySelectorAll:()=>buttons,createElement:element}};
vm.createContext(ctx);vm.runInContext(vendor,ctx);vm.runInContext(file.match(/<script>\n([\s\S]*?)<\/script>/)[1],ctx);
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}
eq(elems['#query'].disabled,false);eq(elems['#terms'].children.length,3);eq(buttons.every(b=>!b.disabled),true);
for(const [query,title,index] of [['返却',0,1],['備品',2,2],['点検',0,0],['返却 ケーブル',0,1],['返却ケーブル',0,0],['返す',1,0],['ケー',0,0],['会議室',1,1],['備品 貸出',0,1],['返却 貸出',0,0],['',0,0]]){
  elems['#query'].value=query;elems['#query'].events.input();
  eq(elems['#title-count'].textContent,query?title+'件':'未検索');eq(elems['#index-count'].textContent,query?index+'件':'未検索');
  eq(elems['#title-results'].children.length,title);eq(elems['#results'].children.length,index);
}
buttons.find(x=>x.dataset.query==='返却').events.click();eq(elems['#query'].value,'返却');eq(elems['#results'].children[0].children[0].textContent,'A：備品を返す');
buttons.find(x=>x.dataset.query==='').events.click();eq(elems['#index-count'].textContent,'未検索');eq(elems['#results'].children.length,0);
const changed=file.replace('備品 返却 ケーブル"', '備品 返却 ケーブル 返す"');const script=changed.match(/<script>\n([\s\S]*?)<\/script>/)[1].split('const field')[0];const c2={setTimeout,clearTimeout};vm.createContext(c2);vm.runInContext(vendor,c2);vm.runInContext(script+';globalThis.answer=makeSearch(FlexSearch.Index)("返す").hits.map(x=>x.id).join(",")',c2);eq(c2.answer,'A');console.log(n+' assertions passed');