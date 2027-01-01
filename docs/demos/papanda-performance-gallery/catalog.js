(function(root){
'use strict';
const groups=[
['表情・顔',[
['smile','にこっ','育成：交流に成功','smile',{}],
['grin','にっこり','RPG：仲間と会う','grin',{headTilt:.10}],
['serious','きりっ','RPG：出発・決意','serious',{headPitch:-.09}],
['surprise','びっくり','探索：発見','surprised',{headPitch:-.12,bob:.06}],
['thinking','うーん','クイズ：考え中','thinking',{headTilt:.17,armR:1.4,armRP:-.35}],
['sad','しょんぼり','育成：失敗','sad',{headPitch:.20,tilt:.08}],
['angry','むっ','対話：不満','angry',{headPitch:.12,armL:.45,armR:.45}],
['shy','てれる','交流：ほめられる','shy',{headTilt:-.18,headYaw:.18}],
['sleepy','ねむい','育成：疲労','sleepy',{headPitch:.23,headTilt:.06}],
['wink','ウインク','会話：合図','wink',{headTilt:-.10}]
]],
['あいさつ・意思表示',[
['wave','手を振る','交流：あいさつ','smile',{armR:1.76,armRO:.20,hz:1.1}],
['bow','おじぎ','会話：礼儀','smile',{pitch:.30,pitchO:.15,hz:.45}],
['nod','うなずく','会話：同意','smile',{headPitchO:.24,hz:.9}],
['shake','首を振る','会話：否定','thinking',{headYawO:.44,hz:1}],
['point','指し示すしぐさ','案内：目的地','serious',{armR:1.45,armRP:-.55,headYaw:.20}],
['open-arms','歓迎','交流：仲間を迎える','grin',{armL:1.15,armR:1.15,bobO:.03,hz:.75}],
['clap','拍手のしぐさ','達成：お祝い','grin',{armL:.95,armR:.95,armLP:-.85,armRP:-.85,armLO:.37,armRO:-.37,hz:2}],
['thanks','ありがとう','依頼：報酬を受け取る','happy',{armL:.68,armR:.68,armLP:-.45,armRP:-.45,headPitchO:.13,hz:.55}],
['cheer','がんばれ','スポーツ：応援','happy',{armL:1.96,armR:1.96,armLO:.28,armRO:.28,bobO:.08,hz:1.5}],
['quiet','しーっのしぐさ','探索：静かにする','serious',{armR:1.55,armRP:-1.05,headTilt:-.12}]
]],
['感情・反応',[
['celebrate','やった！','クリア：成功','happy',{armL:2.25,armR:2.25,bobO:.23,hz:1.35}],
['disappointed','がっくり','クイズ：不正解','sad',{drop:.14,pitch:.24,headPitch:.22}],
['panic','あわあわ','時間制限：残りわずか','surprised',{armL:1.45,armR:1.45,armLO:.34,armRO:-.34,tiltO:.17,hz:2.1}],
['curious','興味津々','探索：珍しいもの','thinking',{headTilt:.23,headYawO:.18,hz:.5}],
['determined','よし、やるぞ','RPG：挑戦開始','serious',{armL:.80,armR:.80,armLP:-.45,armRP:-.45,pitch:.09,bobO:.035,hz:.7}],
['scared','こわい','探索：危険の予告','surprised',{drop:.15,armL:1.24,armR:1.24,armLP:-.55,armRP:-.55,tiltO:.06,hz:2.4}],
['relief','ほっとした','育成：回復','smile',{pitchO:.09,headPitchO:.08,bobO:.03,hz:.35}],
['laugh','わっはっは','交流：面白い出来事','grin',{tiltO:.12,headPitchO:.10,bobO:.055,hz:1.8}],
['proud','得意げ','コレクション：成果','smile',{headPitch:-.22,armL:.55,armR:.55,armLP:-.45,armRP:-.45}],
['apology','ごめんね','交流：謝罪','sad',{pitch:.16,headPitch:.20,armL:.48,armR:.48,armLP:-.35,armRP:-.35}]
]],
['移動・基本動作',[
['idle','待機','全ジャンル：操作待ち','smile',{bobO:.02,hz:.4}],
['walk','歩く','RPG：通常移動','smile',{legLO:.48,legRO:-.48,armL:.32,armR:.32,armLPO:-.45,armRPO:.45,bobO:.045,hz:1.0}],
['run','走る','アクション：急ぐ','serious',{legLO:.82,legRO:-.82,armL:.48,armR:.48,armLPO:-.7,armRPO:.7,bobO:.13,pitch:.13,hz:1.7}],
['backstep','後ずさり','アクション：退避','surprised',{legLO:-.48,legRO:.48,pitch:-.13,zO:.16,armL:.45,armR:.45,hz:.85}],
['sidestep','横歩き','アクション：回避','serious',{xO:.34,tiltO:.13,legZO:.36,armLO:.14,armRO:-.14,hz:.8}],
['jump','ジャンプ','アクション：段差','happy',{bobO:.38,armL:1.20,armR:1.20,legBend:.12,hz:.85}],
['spin','くるっと回る','ダンス：演出','grin',{spin:1,armL:.9,armR:.9,hz:.45}],
['sneak','そーっと歩く','探索：静かな移動','serious',{drop:.12,pitch:.15,legLO:.29,legRO:-.29,armLP:-.35,armRP:-.35,hz:.6}],
['crouch','低い姿勢','アクション：隠れる','serious',{drop:.24,pitch:.20,headPitch:-.08,legBend:.35,armL:.65,armR:.65}],
['look-around','見回す','探索：周囲確認','thinking',{headYawO:.56,headTiltO:.08,hz:.4}]
]],
['日常・育成',[
['sit','座るしぐさ','育成：休む','smile',{drop:.34,legBend:.85,armL:.38,armR:.38}],
['sleep','すやすや','育成：睡眠','sleepy',{pitch:-1.28,height:-.62,bobO:.016,hz:.35}],
['wake','起き上がるしぐさ','育成：朝','surprised',{drop:.11,pitch:-.22,pitchO:.22,armL:.85,armR:.85,hz:.5}],
['yawn','あくび','育成：疲労','surprised',{armR:.85,armRP:-.95,headPitch:-.18,headPitchO:.08,hz:.35}],
['stretch','伸びをする','育成：準備運動','grin',{armL:2.5,armR:2.5,armLO:.11,armRO:.11,bobO:.06,hz:.45}],
['eat','食べるしぐさ','牧場：食事','smile',{armL:.78,armR:.78,armLP:-.95,armRP:-.95,headPitchO:.15,hz:1.15}],
['drink','飲むしぐさ','育成：水分補給','smile',{armR:.9,armRP:-1.2,headPitch:-.20,armRPO:.10,hz:.55}],
['read','読書のしぐさ','育成：学習','thinking',{headPitch:.28,armL:.57,armR:.57,armLP:-.65,armRP:-.65}],
['type','入力のしぐさ','仕事シミュレーション','serious',{headPitch:.12,armL:.34,armR:.34,armLP:-.6,armRP:-.6,armLPO:.13,armRPO:-.13,hz:2.25}],
['clean','おそうじのしぐさ','生活：片付け','smile',{armR:.71,armRP:-.45,armRO:.40,tiltO:.10,xO:.10,hz:.85}]
]],
['遊び・仕事・ゲーム反応',[
['dance','ダンス','リズム：踊る','happy',{armL:1.0,armR:1.0,armLO:.35,armRO:-.35,tiltO:.20,bobO:.13,hz:1}],
['sing','歌うしぐさ','アイドル：ライブ','happy',{armR:1.0,armRP:-.70,armL:.8,headTiltO:.16,hz:.75}],
['explain','説明するしぐさ','学習：ヒント','smile',{armR:1.45,armRO:.18,headPitchO:.07,hz:.55}],
['lift','持ち上げるしぐさ','パズル：荷物','serious',{armL:.75,armR:.75,armLP:-1.1,armRP:-1.1,drop:.12,pitchO:.15,hz:.65}],
['push','押すしぐさ','パズル：箱','serious',{pitch:.23,armL:.43,armR:.43,armLP:-1.1,armRP:-1.1,armLPO:.18,armRPO:.18,hz:.8}],
['pull','引っ張るしぐさ','パズル：レバー','serious',{pitch:-.20,armL:.48,armR:.48,armLP:-.85,armRP:-.85,armLPO:.25,armRPO:.25,hz:.8}],
['throw','投げるしぐさ','スポーツ：投球','serious',{armR:1.68,armRP:.1,armRPO:1.0,tiltO:.09,headYaw:.12,hz:.7}],
['catch','受け止めるしぐさ','スポーツ：キャッチ','surprised',{armL:1.0,armR:1.0,armLP:-.85,armRP:-.85,drop:.14,armLO:.24,armRO:.24,hz:.7}],
['balance','バランスを取る','パズル：足場','thinking',{armL:1.40,armR:1.40,tiltO:.26,xO:.14,legZO:.15,hz:.75}],
['victory','勝利の決めポーズ','RPG：結果画面','grin',{armR:2.5,armL:.70,tilt:-.12,headPitch:-.06}]
]]
].map(([name,rows])=>Object.freeze({name,items:Object.freeze(rows.map(([id,label,use,expression,params])=>Object.freeze({id,label,use,expression,params:Object.freeze(params)})))}));
const all=Object.freeze(groups.flatMap(g=>g.items));
const byId=Object.freeze(Object.fromEntries(all.map(x=>[x.id,x])));
function poseAt(id,t){
 const clip=byId[id];if(!clip||!Number.isFinite(t))throw new Error('Invalid clip');
 const p=clip.params,w=2*Math.PI*(p.hz??.7)*t,s=Math.sin(w),c=Math.cos(w),abs=Math.abs(s);
 return {id,expression:clip.expression,x:(p.xO??0)*s,y:(p.height??0)-(p.drop??0)+(p.bob??0)+(p.bobO??0)*abs,z:(p.zO??0)*s,pitch:(p.pitch??0)+(p.pitchO??0)*s,tilt:(p.tilt??0)+(p.tiltO??0)*s,yaw:(p.spin??0)*w,headYaw:(p.headYaw??0)+(p.headYawO??0)*s,headPitch:(p.headPitch??0)+(p.headPitchO??0)*s,headTilt:(p.headTilt??0)+(p.headTiltO??0)*s,armL:(p.armL??.23)+(p.armLO??0)*s,armR:(p.armR??.23)+(p.armRO??0)*s,armLP:(p.armLP??0)+(p.armLPO??0)*s,armRP:(p.armRP??0)+(p.armRPO??0)*s,legL:(p.legBend??0)+(p.legLO??0)*s,legR:(p.legBend??0)+(p.legRO??0)*s,legZ:(p.legZO??0)*c};
}
const api=Object.freeze({groups:Object.freeze(groups),all,byId,poseAt});
if(typeof module==='object'&&module.exports)module.exports=api;else root.PapandaPerformanceCatalog=api;
})(typeof globalThis!=='undefined'?globalThis:this);
