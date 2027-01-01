/** Papanda performance renderer, identity from Character Model 3D v1.0.0
 * Based on approved animated WebGL demo commit dd8bb5030dff4830e1c58c4fb5edbac0a080ddcc.
 * Identity is fixed; use angle, motion, expression, time only for performances.
 */
(function(root){
  'use strict';
  const PALETTE=Object.freeze({face:'#FFF8F0',body:'#4A3425',eyes:'#222222',cheeks:'#FFD7C2',accent:'#E6F3FE'});
  const EXPRESSIONS=Object.freeze({smile:0,surprised:1,thinking:2,happy:3,grin:4,serious:5,sad:6,angry:7,shy:8,sleepy:9,wink:10});
  const MOTIONS=Object.freeze(['pose']);
  function create(canvas,{pixelRatio=1}={}){
    if(!canvas||typeof canvas.getContext!=='function')throw new Error('canvas required');
    if(!Number.isFinite(pixelRatio)||pixelRatio<=0)throw new Error('pixelRatio must be positive');
    const gl=canvas.getContext('webgl',{antialias:true,alpha:false,preserveDrawingBuffer:false});
    if(!gl)throw new Error('WebGL is unavailable');
    let expressionValue=0;
const vsrc=`attribute vec3 pos;
attribute vec3 norm;
uniform mat4 mvp;
uniform mat4 model;
uniform vec3 invScale;
uniform mediump float kind;
varying vec3 n;
varying vec3 local;
void main(){
  local=pos;
  vec3 p=pos;
  if(kind>0.5){p.x*=1.05-0.14*p.y;p.y=sign(p.y)*pow(abs(p.y),0.83);}
  gl_Position=mvp*vec4(p,1.0);
  n=normalize(mat3(model)*(norm*invScale));
}`;
const fsrc=`precision mediump float;
varying vec3 n;
varying vec3 local;
uniform vec3 color;
uniform mediump float kind;
uniform mediump float expression;
const vec3 cream=vec3(1.0,0.97255,0.94118);
const vec3 brown=vec3(0.29020,0.20392,0.14510);
const vec3 ink=vec3(0.13333,0.13333,0.13333);
const vec3 blush=vec3(1.0,0.84314,0.76078);
float oval(vec2 p,vec2 at,vec2 r,float a){
  vec2 v=p-at;float c=cos(a),s=sin(a);
  v=mat2(c,-s,s,c)*v;
  float k=length(v/r);
  return 1.0-smoothstep(0.95,1.03,k);
}
float seg(vec2 p,vec2 a,vec2 b){
  vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.0,1.0));
}
float smile(vec2 p){
  float d=10.0;
  d=min(d,seg(p,vec2(-.15,-.26),vec2(-.10,-.30)));
  d=min(d,seg(p,vec2(-.10,-.30),vec2(-.05,-.30)));
  d=min(d,seg(p,vec2(-.05,-.30),vec2(0.0,-.265)));
  d=min(d,seg(p,vec2(0.0,-.265),vec2(.05,-.30)));
  d=min(d,seg(p,vec2(.05,-.30),vec2(.10,-.30)));
  d=min(d,seg(p,vec2(.10,-.30),vec2(.15,-.26)));
  return 1.0-smoothstep(.011,.022,d);
}
void main(){
 vec3 N=normalize(n);
 float d=max(dot(N,normalize(vec3(-.4,.8,1.0))),0.0);
 vec3 c=color*(.94+.06*d);
 if(kind>0.5){
   vec2 p=local.xy;
   if(local.z>0.12){
     c=mix(c,brown,oval(p,vec2(-.39,-.015),vec2(.223,.315),-.44));
     c=mix(c,brown,oval(p,vec2(.39,-.015),vec2(.223,.315),.44));
     c=mix(c,cream,oval(p,vec2(-.31,.035),vec2(.116,.168),-.15));
     c=mix(c,cream,oval(p,vec2(.31,.035),vec2(.116,.168),.15));
     c=mix(c,ink,oval(p,vec2(-.295,.04),vec2(.095,.143),-.15));
     c=mix(c,ink,oval(p,vec2(.295,.04),vec2(.095,.143),.15));
     c=mix(c,vec3(1.0),oval(p,vec2(-.268,.095),vec2(.035,.044),0.));
     c=mix(c,vec3(1.0),oval(p,vec2(.322,.095),vec2(.035,.044),0.));
     c=mix(c,vec3(1.0),oval(p,vec2(-.322,-.03),vec2(.015,.022),0.));
     c=mix(c,vec3(1.0),oval(p,vec2(.268,-.03),vec2(.015,.022),0.));
     if(expression==4.0 || expression==8.0 || expression==9.0 || expression==10.0){
       for(int i=0;i<2;i++){
         float side=i==0?-1.0:1.0;
         if(expression!=10.0 || i==0){
           vec2 center=vec2(side*.30,.04);
           c=mix(c,brown,oval(p,center,vec2(.121,.19),0.));
           float ey=expression==9.0?-.025:.05;
           float dd=min(seg(p,center+vec2(-.077,ey),center+vec2(0.,ey+.035)),seg(p,center+vec2(0.,ey+.035),center+vec2(.077,ey)));
           c=mix(c,cream,1.0-smoothstep(.009,.017,dd));
         }
       }
     }
     if(expression==5.0 || expression==7.0 || expression==6.0){
       float b=expression==6.0?-.05:.06;
       float el=min(seg(p,vec2(-.43,.30+b),vec2(-.19,.30-b)),seg(p,vec2(.19,.30-b),vec2(.43,.30+b)));
       c=mix(c,ink,1.0-smoothstep(.010,.023,el));
       if(expression==6.0)c=mix(c,vec3(.62,.82,.96),oval(p,vec2(-.37,-.20),vec2(.026,.075),0.));
     }
     c=mix(c,blush,oval(p,vec2(-.65,-.29),vec2(.139,.105),.0));
     c=mix(c,blush,oval(p,vec2(.65,-.29),vec2(.139,.105),.0));
     if(expression==8.0){
       c=mix(c,blush,oval(p,vec2(-.65,-.27),vec2(.17,.13),0.));
       c=mix(c,blush,oval(p,vec2(.65,-.27),vec2(.17,.13),0.));
     }
     c=mix(c,ink,oval(p,vec2(0.,-.17),vec2(.082,.045),0.));
     if(expression==1.0){
       c=mix(c,ink,oval(p,vec2(0.,-.28),vec2(.077,.078),0.));
       c=mix(c,blush,oval(p,vec2(0.,-.315),vec2(.047,.026),0.));
     }else if(expression==2.0||expression==6.0||expression==7.0){
       float dd=min(seg(p,vec2(-.13,-.31),vec2(0.,-.27)),seg(p,vec2(0.,-.27),vec2(.13,-.31)));
       c=mix(c,ink,1.0-smoothstep(.011,.022,dd));
     }else if(expression==3.0||expression==4.0){
       c=mix(c,ink,oval(p,vec2(0.,-.28),vec2(.13,.075),0.));
       c=mix(c,blush,oval(p,vec2(0.,-.31),vec2(.071,.026),0.));
     }else if(expression==5.0||expression==9.0){c=mix(c,ink,oval(p,vec2(0.,-.28),vec2(.063,.014),0.));}else c=mix(c,ink,smile(p));
   }
 }
 // Very gentle cel-style silhouette line, with no shiny plastic highlights.
 float rim=smoothstep(.07,.23,abs(dot(N,normalize(vec3(0.,.13,1.)))));
 c=mix(brown*.68,c,rim);
 if(kind<-.5)c=color;
 gl_FragColor=vec4(c,1.);
}`;
function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vsrc));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fsrc));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
const attrs={p:gl.getAttribLocation(prog,'pos'),n:gl.getAttribLocation(prog,'norm')},u={mvp:gl.getUniformLocation(prog,'mvp'),model:gl.getUniformLocation(prog,'model'),invScale:gl.getUniformLocation(prog,'invScale'),color:gl.getUniformLocation(prog,'color'),kind:gl.getUniformLocation(prog,'kind'),expression:gl.getUniformLocation(prog,'expression')};
const V=[],I=[];let stacks=24,sectors=32;for(let i=0;i<=stacks;i++){const p=Math.PI*i/stacks;for(let j=0;j<=sectors;j++){const t=2*Math.PI*j/sectors;V.push(Math.sin(p)*Math.cos(t),Math.cos(p),Math.sin(p)*Math.sin(t));}}
for(let i=0;i<stacks;i++)for(let j=0;j<sectors;j++){let a=i*(sectors+1)+j,b=a+sectors+1;I.push(a,b,a+1,a+1,b,b+1)}
const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);for(const a of [attrs.p,attrs.n]){gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,0,0)}
const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);gl.enable(gl.DEPTH_TEST);
const ident=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
function mul(a,b){let r=new Array(16).fill(0);for(let c=0;c<4;c++)for(let i=0;i<4;i++)for(let k=0;k<4;k++)r[c*4+i]+=a[k*4+i]*b[c*4+k];return r}
function T(x,y,z){let m=ident();m[12]=x;m[13]=y;m[14]=z;return m}
function S(x,y,z){let m=ident();m[0]=x;m[5]=y;m[10]=z;return m}
function RX(a){let m=ident(),c=Math.cos(a),s=Math.sin(a);m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m}
function RY(a){let m=ident(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m}
function RZ(a){let m=ident(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m}
const chain=(...ms)=>ms.reduce(mul,ident());
function persp(aspect){let f=1/Math.tan(Math.PI/7.7),n=.1,F=50;return [f/aspect,0,0,0,0,f,0,0,0,0,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0]}
// Character Sheet v1: use the source color values as material colors.
const rgb=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
const white=rgb('#FFF8F0'),black=rgb('#4A3425'),nose=rgb('#222222'),eye=rgb('#FFFAF4'),pink=rgb('#FFD7C2'),base=rgb('#C7E5FA'),shadow=rgb('#A9D0EC');let VP;
function ell(parent,x,y,z,sx,sy,sz,c,rz=0,rx=0,kind=0){const m=chain(parent,T(x,y,z),RZ(rz),RX(rx),S(sx,sy,sz));gl.uniformMatrix4fv(u.mvp,false,new Float32Array(mul(VP,m)));gl.uniformMatrix4fv(u.model,false,new Float32Array(m));gl.uniform3fv(u.invScale,new Float32Array([1/(sx*sx),1/(sy*sy),1/(sz*sz)]));gl.uniform3fv(u.color,new Float32Array(c));gl.uniform1f(u.kind,kind);gl.uniform1f(u.expression,expressionValue);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0)}

  function draw({angle=0,pose={expression:'smile',armL:.23,armR:.23}}={}){
    if(!Number.isFinite(angle)||!Object.hasOwn(EXPRESSIONS,pose.expression))throw new Error('Invalid pose');
    for(const [key,value] of Object.entries(pose))if(!['expression','id'].includes(key)&&!Number.isFinite(value))throw new Error('Invalid pose field '+key);
    expressionValue=EXPRESSIONS[pose.expression];
    const v=k=>pose[k]??0;
const d=Math.min(2,pixelRatio),w=Math.max(1,Math.round(canvas.clientWidth*d)),h=Math.max(1,Math.round(canvas.clientHeight*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.clearColor(230/255,243/255,254/255,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
VP=chain(persp(w/h),T(0,-.12,-(w/h<1?5.9:5.3)),RX(.075),T(0,-.035,0));
const world=ident();ell(world,0,-1.35,0,1.75,.045,1.15,base,0,0,-1);ell(world,0,-1.29,0,.95,.014,.60,shadow,0,0,-1);
const root=chain(T(v('x'),v('y'),v('z')),RY(angle+v('yaw')),RZ(v('tilt')),RX(v('pitch')));
// Rounded proportions and matte color from Character Sheet v1.
ell(root,0,-.57,-.04,.66,.62,.43,black);
ell(root,0,-.60,.25,.49,.39,.245,white);
ell(root,0,-.65,-.40,.17,.17,.18,black);
for(const side of [-1,1]){
  const leg=chain(root,T(side*.30,-.80,0),RX(v(side<0?'legL':'legR')),RZ(side*v('legZ')));
  ell(leg,0,-.24,.03,.23,.24,.24,black,side*.03);
  ell(leg,0,-.35,.16,.24,.12,.24,black,side*.03);
}
const head=chain(root,T(0,.38,.12),RY(v('headYaw')),RZ(v('headTilt')),RX(v('headPitch')));
for(const side of [-1,1]) ell(head,side*.73,.52,-.055,.29,.30,.25,black,-side*.14);
// Face details are painted on a single 3D surface instead of floating eyeballs.
ell(head,0,.09,0,.99,.73,.65,white,0,0,1);
function arm(side){
 const sway=side<0?(pose.armL??.23):(pose.armR??.23);
 const shoulder=chain(root,T(side*.55,-.31,.025),RZ(sway*side),RX(v(side<0?'armLP':'armRP')));
 ell(shoulder,0,-.235,0,.185,.38,.205,black);
 ell(shoulder,0,-.44,.006,.186,.18,.19,black);
}
arm(-1);arm(1);

  }
  function dispose(){gl.deleteBuffer(vb);gl.deleteBuffer(ib);gl.deleteProgram(prog);}
  return Object.freeze({draw,dispose});
  }
  const model=Object.freeze({version:'performance-v1.0.0',palette:PALETTE,motions:MOTIONS,expressions:Object.freeze(Object.keys(EXPRESSIONS)),create});
  if(typeof module==='object'&&module.exports)module.exports=model;else root.PapandaPerformanceModel=model;
})(typeof globalThis!=='undefined'?globalThis:this);
