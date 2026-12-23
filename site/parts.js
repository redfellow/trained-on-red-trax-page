// Red Trax. Paintings that are put together every frame from a back and loose pieces (parts/<name>/).
// Everything is placed in painting pixels, 1536 x 1024, y down. moves.js says what goes where and when.
function PARTS(gl,moves,reduced){
'use strict';
const W=1536,H=1024;
const vs=`#version 300 es
precision highp float;
uniform vec4 a,b,frame;uniform vec4 far;
out vec3 st;
void main(){
 int i=gl_VertexID; // top left, top right, bottom left, bottom right
 vec2 p=i==0?a.xy:i==1?a.zw:i==2?b.xy:b.zw;
 float q=i==0?far.x:i==1?far.y:i==2?far.z:far.w;
 vec2 c=vec2(float(i&1),float(i>>1));
 st=vec3(mix(frame.xy,frame.zw,c)*q,q);
 gl_Position=vec4(p/vec2(1536.,1024.)*2.-1.,0.,1.);
}`;
const fs=`#version 300 es
precision highp float;
in vec3 st;
layout(location=0) out vec4 frag;
layout(location=1) out vec4 deep; // how near it is, for the particles
uniform sampler2D art,front,order,ground;
uniform float z;
uniform vec4 tint,hide,shape;uniform vec2 size;uniform vec4 span;
void main(){
 vec2 uv=st.xy/st.z,at=gl_FragCoord.xy/size;
 vec4 c=texture(art,uv);
 float keep=1.-min(1.,dot(texture(front,at).rgb,hide.rgb));
 // span: only what the order picture says lies between two moments is there
 if(shape.x>.5){float o=texture(order,uv).r;keep*=smoothstep(span.x-span.z,span.x+.001,o)*(1.-smoothstep(span.y,span.y+span.z,o));}
 // shape.y: fade towards the top, shape.z: towards the bottom, both as a share of the height
 if(shape.y>0.)keep*=smoothstep(0.,shape.y,uv.y);
 if(shape.z>0.)keep*=1.-smoothstep(1.-shape.z,1.,uv.y);
 c*=keep*tint.a;
 frag=vec4(c.rgb*tint.rgb,c.a*(1.-shape.w));
 // z: -1 has no depth of its own (light, smoke, shadows), -2 is the background with its map
 float near=z<-1.5?texture(ground,uv).r:z,solid=z<-.5&&z>-1.5?0.:frag.a;
 deep=vec4(near*solid,0.,0.,solid);
}`;
const p=gl.createProgram();
for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
 const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
 gl.attachShader(p,s);
}
gl.linkProgram(p);
if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
const loc=Object.fromEntries(['a','b','frame','far','art','front','order','tint','hide','shape','size','span','z','ground'].map(k=>[k,gl.getUniformLocation(p,k)]));
const board=gl.createFramebuffer(),sheet=gl.createTexture(),depth=gl.createTexture(),blank=gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D,blank);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
for(const tex of [sheet,depth]){gl.bindTexture(gl.TEXTURE_2D,tex);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)}
let made=0;
function size(scale){
 if(made===scale)return;made=scale;
 gl.bindTexture(gl.TEXTURE_2D,sheet);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,Math.round(W*scale),Math.round(H*scale),0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.bindTexture(gl.TEXTURE_2D,depth);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,Math.round(W*scale),Math.round(H*scale),0,gl.RED,gl.UNSIGNED_BYTE,null);
 for(const k of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);
}
const names={},broken=new Set();
let own,now='';
const bind=(unit,tex)=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex)};
const HIDE={R:[1,0,0,0],G:[0,1,0,0],B:[0,0,1,0],RG:[1,1,0,0]};
const FLAT=[1,1,1,1],WHOLE=[0,0,1,1],WHITE=[1,1,1];
// How near the loose pieces are, on the scale of the depth maps: 0 the far wall, .95 right before us. Two depths and two widths
// mean the wider it is drawn, the nearer it is. What is not here (light, smoke, shadows, reflections, ink) hides nothing.
const NEAR={
 forty:{'suit-row':.16,'suit-far':[.18,.5,40,190],'suit-mid':[.2,.62,25,200],'suit-side':[.3,.7,70,298],'suit-near':[.28,.8,54,330]},
 'forty-wheel':{car:[.06,.32,10,300]},'forty-screen':{reflection:.45,hand:.82},'forty-meeting':{head:[.16,.5,24,97],hand:.8},
 'forty-uplifting':{'crowd-far':.5,'crowd-mid':.68,suit:.78,'crowd-near':.92},'forty-sea':{stone:[.36,.8,56,534]},
 price:{horn:[.18,.46,90,400],gavel:.78},'price-towns':{horn:.4},'price-harvest':{dish:[.2,.92,20,560]},
 first:{receiver:.85,cord:.9},'first-sketch':{arm:.88},'first-station':{man:[.2,.42,15,120],train:[.1,.95,20,2600]},'first-mirror':{mirror:.24},'first-agents':{chair:.32},
 path:{stack:.17},'path-archive':{sheet:[.3,.84,90,560]},'path-photos':{photo:[.42,.68,240,420],thread:.4},'path-fishing':{boat:.52,rod:.45},'path-doors':{door:.24,arm:.45,grip:.45},
 voice:{head:.8},'voice-parliament':{member:[.1,.42,14,90]},'voice-detour':{walk:[.32,.55,10,42],back:[.32,.55,10,42]},'voice-square':{sweeper:.52,broom:.6},'voice-ribbon':{woman:.64},
 legacy:{page:.72},'legacy-hall':{child:.24},'legacy-kitchen':{cup:.78,glove:.7,man:.84},
 singularity:{head:.9,hand:.82,mark:.6,lamp:.08,cloth:.05},'singularity-sun':{head:.9,hand:.82,mark:.6,sun:.2},
 'singularity-row':{player:.66,head:.62,fan:.88,stick:.8,screen:.74},'singularity-blanket':{'boy-1':.52,'boy-2':.6,'boy-3':.68,screen:.78},'singularity-tunnel':{mark:.74,man:.6,gamers:.92},'singularity-morning':{mark:[.2,.56,11,95],head:.7,fan:.6,sleeper:.62,chest:.88},
 remember:{cover:.5,fly:.4,man:.6,arm:.6,crowd:.9,cone:.35,mid:.35,bee:.7},'remember-bees':{head:.92,bee:.97,wing:.97,hand:.97,cone:.45,mid:.45,blur:.98},
 synaesthesia:{ribbon:.55,head:.7,lamp:.4,reel:.36},'synaesthesia-wall':{man:.7,card:.3,hole:.29},'synaesthesia-bench':{arm:.5,wave:.5,drop:.52,hand:.8},'synaesthesia-tin':{hand:.75,pen:.6},
 'synaesthesia-offer':{head:.62,arm:.72,tape:.76,woman:.2,curtain:.45},'synaesthesia-kitchen':{curtain:.3,petal:.86},
};
const LIGHT=/shadow|steam|breath|glow|light|reflection-|^blue|laser|lamps|floor|screens|column|bee-reflection|glass|seam/;
function nearness(name,c){
 if(name==='back')return -2;
 const all=NEAR[now];if(!all||LIGHT.test(name))return -1;
 const n=all[name]??all[name.split('-')[0]];if(n===undefined)return -1;
 if(typeof n==='number')return n;
 const w=Math.max(Math.hypot(c[1][0]-c[0][0],c[1][1]-c[0][1]),Math.hypot(c[3][0]-c[2][0],c[3][1]-c[2][1]));
 return n[0]+(n[1]-n[0])*Math.min(1,Math.max(0,(w-n[2])/(n[3]-n[2])));
}
// Four corners: top left, top right, bottom left, bottom right
function quad(name,c,o={}){
 const tex=own[name];if(!tex)return;
 const alpha=o.alpha??1;if(alpha<=.002)return;
 bind(0,tex);
 gl.uniform4f(loc.a,...c[0],...c[1]);gl.uniform4f(loc.b,...c[2],...c[3]);
 gl.uniform4fv(loc.far,o.flat?FLAT:perspective(c));
 gl.uniform4fv(loc.frame,o.frame||WHOLE);
 gl.uniform4f(loc.tint,...(o.tint||WHITE),alpha);
 gl.uniform4fv(loc.hide,HIDE[o.behind]||[0,0,0,0]);
 if(o.order){bind(2,own[o.order]||blank);gl.uniform4f(loc.span,o.from??-1,o.to??1,o.soft??.02,0)}
 gl.uniform1f(loc.z,o.near??nearness(name,c));
 gl.uniform4f(loc.shape,o.order?1:0,o.fadeTop||0,o.fadeBottom||0,o.glow?1:0);
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
}
// Texture weights that make a flat picture sit in perspective between any four corners
function perspective([a,b,c,d]){
 const x1=d[0]-a[0],y1=d[1]-a[1],x2=b[0]-c[0],y2=b[1]-c[1],cross=x1*y2-y1*x2;
 if(Math.abs(cross)<1e-6)return FLAT;
 const ax=a[0]-c[0],ay=a[1]-c[1],u=(x2*ay-y2*ax)/cross,v=(x1*ay-y1*ax)/cross;
 if(!(u>0&&u<1&&v>0&&v<1))return FLAT;
 return [1/(1-u),1/v,1/(1-v),1/u];
}
// A piece at its pivot. s: size, sx/sy: squash, turn in radians, lean: the top leans over by this share of the height
function put(name,x,y,o={}){
 const i=names[now]?.[name];if(!i)return;
 const s=o.w?o.w/i.w:o.s??1,sx=s*(o.sx??1),sy=s*(o.sy??1),[px,py]=o.pivot||i.pivot||[i.w/2,i.h/2];
 const f=o.frame||WHOLE,n=Math.sin(o.turn||0),m=Math.cos(o.turn||0),lean=o.lean||0;
 const at=(u,v)=>{const dy=(v*i.h-py)*sy,dx=(u*i.w-px)*sx-dy*lean;return [x+dx*m-dy*n,y+dx*n+dy*m]};
 quad(name,[at(f[0],f[1]),at(f[2],f[1]),at(f[0],f[3]),at(f[2],f[3])],{...o,flat:true});
}
const api={quad,put,size:name=>names[now]?.[name]||{w:1,h:1},W,H};
function compose(tex,pic,state,scale=1){
 own=tex.parts;now=pic;names[pic]=tex.info.sprites||tex.info;
 size(scale);
 gl.bindFramebuffer(gl.FRAMEBUFFER,board);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,sheet,0);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,gl.TEXTURE_2D,depth,0);
 gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);
 const w=Math.round(W*scale),h=Math.round(H*scale);
 gl.viewport(0,0,w,h);gl.useProgram(p);
 gl.uniform1i(loc.art,0);gl.uniform1i(loc.front,1);gl.uniform1i(loc.order,2);gl.uniform1i(loc.ground,3);
 gl.uniform2f(loc.size,w,h);
 bind(1,own.front||blank);bind(2,blank);bind(3,tex.map||blank);
 gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 quad('back',[[0,0],[W,0],[0,H],[W,H]],{flat:true});
 try{moves[pic](api,state,tex.info.place)}
 catch(e){if(!broken.has(pic)){broken.add(pic);console.error('Moves',pic,e)}} // the painting stays, without the piece
 gl.disable(gl.BLEND);
 bind(0,sheet);gl.generateMipmap(gl.TEXTURE_2D);
 return sheet;
}
return {compose,depth,has:pic=>!!moves[pic]};
}
