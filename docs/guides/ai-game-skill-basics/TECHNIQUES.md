# AIゲーム制作：32のプログラム技術集

連載の自作教材で使ったコードを、探しやすいように並べました。ここにあるコードは説明用の抜粋です。単独で実行する汎用ライブラリではありません。完成HTMLを開くと、必要な画面・初期状態・操作処理も確認できます。まず教材を遊び、コードの一部分を変え、結果を比べてください。

## 1. 完成条件

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-request-card/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99b02cdeddf87ea6179a613cda26e45c47397d44/docs/demos/papanda-skill-request-card/index.html)

```javascript
function makeSpec(kind,goal){
  if(!["星","月"].includes(kind)||![2,3].includes(goal))
    throw Error("設定外");
  return {kind,goal};
}
```

```javascript
$("play").onclick=()=>{
  if(phase!=="playing")return;
  if(++count===spec.goal)phase="finished";
  render();
};
```

## 2. HP・得点・当たり判定

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-08-game-words/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-08-game-words/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {hp:3,score:0};
  if(!s.hp)return s;
  return a==='gem'?{...s,score:s.score+10}:a==='hit'?{...s,hp:s.hp-1}:s;
}
```

## 3. 未確定条件の質問

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-09-ask-first/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-09-ask-first/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {goal:false,input:false,retry:false};
  return ['goal','input','retry'].includes(a)?{...s,[a]:!s[a]}:s;
}
```

## 4. 画面設計

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-10-wireframe/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-10-wireframe/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {wide:false,hidden:false};
  if(a==='phone'||a==='wide')return {...s,wide:a==='wide'};
  return a==='bad'?{...s,hidden:!s.hidden}:s;
}
```

## 5. 段階分け

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-11-small-tasks/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-11-small-tasks/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {done:0,message:'ルールから始めよう'};
  const order=['rule','play','art'];
  return a===order[s.done]?{done:s.done+1,message:'完了した仕事を保存'}:{...s,message:'まだ前の仕事が残っている'};
}
```

## 6. 最小の一周

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-first-play-loop/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99b02cdeddf87ea6179a613cda26e45c47397d44/docs/demos/papanda-skill-first-play-loop/index.html)

```javascript
function initial(){
  return {phase:"idle",count:0};
}
```

```javascript
function transition(state,action){
  if(action==="start"&&state.phase==="idle"||
     action==="retry"&&state.phase!=="idle")
    return {phase:"playing",count:0};
  if(action!=="light"||state.phase!=="playing")return state;
  const count=state.count+1;
  return {phase:count===3?"finished":"playing",count};
}
```

```javascript
function act(action){
  state=transition(state,action);
  render();
}
$("start").onclick=()=>act("start");
$("play").onclick=()=>act("light");
$("retry").onclick=()=>act("retry");
```

## 7. PC・スマホの入力

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-input-actions/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99b02cdeddf87ea6179a613cda26e45c47397d44/docs/demos/papanda-skill-input-actions/index.html)

```javascript
function actionForKey(key){
  return {"ArrowLeft":"left","ArrowRight":"right"}[key]||null;
}
function move(p,a){
  return a==="left"?Math.max(0,p-1):
         a==="right"?Math.min(4,p+1):p;
}
```

```javascript
function act(a,source){
  p=move(p,a);
  last=source+" → "+a;
  render();
}
$("left").onclick=()=>act("left","画面ボタン");
$("right").onclick=()=>act("right","画面ボタン");
```

```javascript
$("game").addEventListener("keydown",e=>{
  const a=actionForKey(e.key);
  if(!a||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();
  if(!e.repeat)act(a,"キー");
});
```

## 8. 主人公の形

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-12-character-shape/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-12-character-shape/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {hat:0,scarf:0,small:false};
  if(a==='hat'||a==='scarf')return {...s,[a]:1-s[a]};
  return a==='size'?{...s,small:!s.small}:s;
}
```

## 9. 表情

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-13-character-emotion/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-13-character-emotion/index.html)

```javascript
function step(s, a) {
  return {face:{happy:'happy',surprise:'surprise',rest:'rest',reset:'normal'}[a]||s.face};
}
```

## 10. 歩くコマ

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-14-walk-frames/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-14-walk-frames/index.html)

```javascript
function step(s, a) {
  return {frame:a==='reset'?0:(s.frame+(a==='next'?1:a==='back'?3:0))%4};
}
```

## 11. 背景

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-15-background-layers/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-15-background-layers/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {x:0,same:false};
  return a==='same'?{...s,same:!s.same}:a==='step'?{...s,x:(s.x+10)%100}:s;
}
```

## 12. 座標

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-17-coordinates/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-17-coordinates/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {x:1,y:1};
  let d={right:[1,0],left:[-1,0],up:[0,-1],down:[0,1]}[a]||[0,0];
  return {x:Math.max(0,Math.min(3,s.x+d[0])),y:Math.max(0,Math.min(2,s.y+d[1]))};
}
```

## 13. マス地図

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-16-tile-map/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-16-tile-map/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {x:0,y:0};
  let d={right:[1,0],left:[-1,0],up:[0,-1],down:[0,1]}[a];
  if(!d)return s;
  let x=s.x+d[0],y=s.y+d[1];
  return x>=0&&x<4&&y>=0&&y<3&&!(x===1&&y<2)?{x,y}:s;
}
```

## 14. 当たり判定

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-18-hitbox/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-18-hitbox/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {x:0,wide:false};
  if(a==='wide')return {...s,wide:!s.wide};
  return {...s,x:Math.max(0,Math.min(100,s.x+(a==='right'?10:a==='left'?-10:0)))};
}
```

## 15. ジャンプ

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-19-jump/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-19-jump/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {h:0,v:0};
  if(a==='jump'&&s.h===0&&s.v===0)return {h:0,v:4};
  if(a!=='tick')return s;
  let h=s.h+s.v;
  return h<=0?{h:0,v:0}:{h,v:s.v-1};
}
```

## 16. 敵の往復

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-20-enemy-patrol/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-20-enemy-patrol/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {x:0,dir:1};
  if(a!=='tick')return s;
  let x=s.x+s.dir;
  return {x,dir:x===4?-1:x===0?1:s.dir};
}
```

## 17. HPと無敵時間

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-21-health-shield/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-21-health-shield/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {hp:3,wait:0};
  if(s.hp===0)return s;
  if(a==='tick')return {...s,wait:Math.max(0,s.wait-1)};
  return a==='hit'&&s.wait===0?{hp:s.hp-1,wait:2}:s;
}
```

## 18. 得点ルール

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-22-score-rules/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-22-score-rules/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {score:0,bonus:false};
  if(a==='bonus')return {...s,bonus:!s.bonus};
  return {...s,score:s.score+(a==='red'?1:a==='blue'?(s.bonus?5:1):0)};
}
```

## 19. 難易度

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-23-difficulty/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-23-difficulty/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {limit:s.limit,turn:0,score:0};
  if(a==='easy'||a==='hard')return {limit:a==='easy'?5:3,turn:0,score:0};
  if(s.score===3||s.turn>=s.limit)return s;
  return ['take','miss'].includes(a)?{...s,turn:s.turn+1,score:s.score+(a==='take'?1:0)}:s;
}
```

## 20. 保存と復元

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-24-save-load/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-24-save-load/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {score:0,saved:null,message:'未保存'};
  if(a==='plus')return {...s,score:s.score+1};
  if(a==='save')return {...s,saved:JSON.stringify({score:s.score}),message:'保存した'};
  if(a==='bad')return {...s,saved:'{"score":-1}',message:'壊れた例'};
  if(a==='load'){try{let p=JSON.parse(s.saved);
  if(!p||!Number.isInteger(p.score)||p.score<0)throw Error();
  return {...s,score:p.score,message:'読み込んだ'}}catch{return {...s,message:'保存を読めないので現在の点数を維持'}}}return s;
}
```

## 21. 画面幅

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-25-responsive/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-25-responsive/index.html)

```javascript
function step(s, a) {
  return {width:a==='wide'?480:240};
}
```

## 22. 色以外の目印

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-26-color-and-labels/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-26-color-and-labels/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {result:'未選択',mono:false};
  if(a==='mono')return {...s,mono:!s.mono};
  return {...s,result:a==='win'?'成功':a==='lose'?'失敗':s.result};
}
```

## 23. 版の比較

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-29-version-compare/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-29-version-compare/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {goal:3,saved:3};
  if(a==='modify')return {...s,goal:2};
  if(a==='save')return {...s,saved:s.goal};
  if(a==='restore')return {...s,goal:s.saved};
  return s;
}
```

## 24. 共通の状態と検査

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-common-game-tests/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99ef6a86c93a6b8f07b5a22494d7f472bca9c2ba/docs/demos/papanda-skill-common-game-tests/index.html)

```javascript
function initial() {
  return {phase:"idle",turn:0,score:0,result:"未開始"};
}
function transition(kind,s,a){
  if(a==="start"||a==="retry")
    return {phase:"playing",turn:0,score:0,result:"進行中"};
  if(s.phase!=="playing"||!rules[kind].choices.includes(a))return s;
  const turn=s.turn+1,score=s.score+rules[kind].score(a,s.turn);
  return {phase:turn===3?"finished":"playing",turn,score,
    result:turn===3?(score===3?"クリア":"再挑戦できます"):"進行中"};
}
```

```javascript
let s=initial();
const before=transition("star",s,"星");
console.log(before===s); // true
s=transition("star",s,"start");
console.log(s.phase==="playing" && s.score===0 && s.turn===0);
```

## 25. 配色変更

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-palette-invariance/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99ef6a86c93a6b8f07b5a22494d7f472bca9c2ba/docs/demos/papanda-skill-palette-invariance/index.html)

```css
:root {
  --card: #202945;
  --ink: #f4f7ff;
  --accent: #a9f1dc;
}
:root[data-theme=milk] {
  --card: #fff8ed;
  --ink: #32251f;
  --accent: #f4ca9e;
}
.card {
  background: var(--card);
}
```

```javascript
function setTheme(next){
  theme=next;
  document.documentElement.dataset.theme=next;
  document.getElementById("themeName").textContent=
    next==="aurora"?"オーロラ":"ミルクティー";
  document.querySelectorAll("[data-theme-button]").forEach(
    b=>b.setAttribute("aria-pressed",
      String(b.dataset.themeButton===next))
  );
}
```

```javascript
const target=["月","星","月"];
function transition(s,action){
  if(action==="start"||action==="retry")
    return {phase:"playing",step:0,score:0,result:"進行中"};
  if(s.phase!=="playing"||!["月","星"].includes(action))return s;
  const step=s.step+1;
  const score=s.score+(target[s.step]===action?1:0);
  return {phase:step===3?"finished":"playing",step,score,
    result:step===3?(score===3?"クリア":"再挑戦できます"):"進行中"};
}
```

```javascript
function replay(inputs){
  let s=initial();
  return inputs.map(a=>{
    s=transition(s,a);
    return {...s};
  });
}
```

## 26. 不具合の再現

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-27-bug-replay/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-27-bug-replay/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {score:0,bug:false,log:'開始'};
  if(a==='bug')return {...s,bug:!s.bug};
  if(a==='take')return {...s,score:s.score+1,log:s.log+' → 星'};
  if(a==='retry')return {...s,score:s.bug?s.score:0,log:s.log+' → 再挑戦'};
  if(a==='replay')return ['take','take','retry'].reduce((state,action)=>step(state,action),{...s,score:0,log:'開始'});
  return s;
}
```

## 27. 入力の中断

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-pointercancel-scope/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99ef6a86c93a6b8f07b5a22494d7f472bca9c2ba/docs/demos/papanda-skill-pointercancel-scope/index.html)

```javascript
function initial(){return {position:0,held:false,id:null}}
function reduce(s,event,fixed){
  if(event.type==="reset")return initial();
  if(event.type==="down"&&s.id===null)
    return {...s,held:true,id:event.id};
  if(event.type==="up"&&s.id===event.id)
    return {...s,held:false,id:null};
  if(event.type==="cancel"&&fixed&&s.id===event.id)
    return {...s,held:false,id:null};
  if(event.type==="tick"&&s.held)
    return {...s,position:Math.min(12,s.position+1)};
  return s;
}
```

```javascript
function stop(id){
  real=reduce(real,{type:"cancel",id},true);
  if(!real.held&&timer!==null){
    clearInterval(timer);
    timer=null;
  }
  render();
}
```

## 28. 機能追加

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-28-add-feature/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-28-add-feature/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {...s,count:0};
  if(a==='effect')return {...s,effect:!s.effect};
  return a==='take'&&s.count<3?{...s,count:s.count+1}:s;
}
```

## 29. 画像で修正

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-30-visual-feedback/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-30-visual-feedback/index.html)

```javascript
function step(s, a) {
  return {overlap:a==='fix'?false:true};
}
```

## 30. 完成確認

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-verification-matrix/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99ef6a86c93a6b8f07b5a22494d7f472bca9c2ba/docs/demos/papanda-skill-verification-matrix/index.html)

```javascript
function initial(){return {phase:"idle",lights:[false,false,false]}}
function transition(s,a){
  if(a==="start"||a==="retry")
    return {phase:"playing",lights:[false,false,false]};
  if(s.phase!=="playing"||!Number.isInteger(a)||a<0||a>2)return s;
  const lights=s.lights.map((v,i)=>i===a?!v:v);
  return {phase:lights.every(Boolean)?"finished":"playing",lights};
}
```

```javascript
function runStatic(){
  return [
    {name:"文書言語の指定",ok:document.documentElement.lang==="ja"},
    {name:"開始・再挑戦が標準ボタン",
      ok:["start","retry"].every(id=>
        document.getElementById(id).tagName==="BUTTON")},
    {name:"3つの操作ボタンが存在",
      ok:lamps.length===3&&lamps.every(b=>
        b.tagName==="BUTTON"&&b.hasAttribute("aria-pressed"))}
  ];
}
```

## 31. テストの範囲

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-31-test-vs-eyes/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-31-test-vs-eyes/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {bad:false,title:false,checked:false};
  if(a==='logic')return {...s,bad:!s.bad,checked:false};
  if(a==='title')return {...s,title:!s.title,checked:false};
  return a==='test'?{...s,checked:true}:s;
}
```

## 32. 完成ゲーム

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-32-lighthouse-adventure/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/006894055e9e8674beab87cab407c23fc93653e2/docs/demos/papanda-ai-game-basic-32-lighthouse-adventure/index.html)

```javascript
function step(s, a) {
  if(a==='reset')return {x:0,y:0,stars:[],hp:3,phase:'playing'};
  if(s.phase!=='playing')return s;
  let d={right:[1,0],left:[-1,0],up:[0,-1],down:[0,1]}[a];
  if(!d)return s;
  let x=s.x+d[0],y=s.y+d[1];
  if(x<0||x>4||y<0||y>3||x===2&&y===1)return s;
  let key=x+','+y,stars=[...s.stars],hp=s.hp;
  if(['1,0','4,0','3,3'].includes(key)&&!stars.includes(key))stars.push(key);
  if(key==='2,2')hp--;
  return {x,y,stars,hp,phase:hp<=0?'lost':key==='4,3'&&stars.length===3?'won':'playing'};
}
```
