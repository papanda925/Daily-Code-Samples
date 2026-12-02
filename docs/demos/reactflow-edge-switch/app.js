import React from "https://esm.sh/react@18.3.1";
import {createRoot} from "https://esm.sh/react-dom@18.3.1/client?deps=react@18.3.1";
import {ReactFlow} from "https://esm.sh/@xyflow/react@12.3.6?deps=react@18.3.1,react-dom@18.3.1";
// 状態を文字で表示する。教材は個人情報や外部ファイルを取得しない。
function out(value){document.querySelector("#out").textContent=value;}
try{(function(){const v=document.querySelector("#v"),root=createRoot(document.querySelector("#scene"));const nodes=[{id:"a",position:{x:0,y:70},data:{label:"開始"}},{id:"b",position:{x:190,y:0},data:{label:"確認"}},{id:"c",position:{x:190,y:140},data:{label:"保留"}}];function draw(){root.render(React.createElement(ReactFlow,{nodes,edges:[{id:"e",source:"a",target:v.value}],nodesDraggable:false,nodesConnectable:false,fitView:true}));out("ノード3 / 辺1 / a → "+v.value);}v.onchange=draw;draw();})();}catch(e){out("読み込み・実行エラー："+e.message);console.error(e);}
