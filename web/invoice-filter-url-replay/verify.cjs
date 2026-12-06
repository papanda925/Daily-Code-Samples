const fs=require('node:fs'), vm=require('node:vm'), a=require('node:assert/strict');
function el(value='', choices=[]){return {value,options:choices.map(value=>({value})),children:[],event:{},dataset:{},textContent:'',addEventListener(k,v){this.event[k]=v},replaceChildren(){this.children=[]},append(n){this.children.push(n)},insertRow(){const r=el();r.insertCell=()=>{const c=el();r.append(c);return c};this.append(r);return r}}}
function run(id,by,opts={}){
 const p=fs.readFileSync(__dirname+'/index.html','utf8');
 const code=p.match(/<script>([\s\S]*?)<\/script>/)[1];
 a.ok(!/(?:fetch\(|XMLHttpRequest|https?:\/\/|localStorage|innerHTML|<script src)/.test(p));
 vm.runInNewContext(code,{URL,URLSearchParams,location:new URL(opts.url||'https://example.invalid/'),document:{getElementById:n=>by[n]??(by[n]=el()),createElement:()=>el(),querySelectorAll:()=>opts.buttons||[]}});
}
let n=0;
{
 const dep=()=>el('all',['all','sales','general','accounts']), st=()=>el('all',['all','open','done']);
 for(const [query,want] of [['','5件、49,500円'],['?department=sales&status=open','1件、12,000円'],['?department=sales','2件、27,000円'],['?department=accounts&status=done','0件、0円'],['?department=sales&department=all','結果は表示していません。条件を初期化してください。'],['?status=unknown','結果は表示していません。条件を初期化してください。']]){
  const by={dep:dep(),st:st()};run('D04',by,{url:'https://example.invalid/'+query});a.equal(by.sum.textContent,want);n++;
  if(by.link.disabled){by.reset.event.click();a.equal(by.sum.textContent,'5件、49,500円');n++;}
  else {by.link.event.click(); const url=new URL(by.preview.href);a.equal(url.searchParams.get('department'),by.dep.value);a.equal(url.searchParams.get('status'),by.st.value);n++;}
 }
}
console.log('Node/V8・模擬DOM: '+n+'件合格');
