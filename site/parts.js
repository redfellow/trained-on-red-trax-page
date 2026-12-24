// Red Trax. Paintings that are put together every frame from a back and loose pieces (parts/<name>/).
// Everything is placed in painting pixels, 1536 x 1024, y down. moves.js says what goes where and when.
function PARTS(gl,moves,reduced){
'use strict';
const W=1536,H=1024;
const vs=`#version 300 es
precision highp float;
uniform vec4 a,b,frame;uniform vec4 far;uniform vec3 view; // view: how much closer we are, and how far the painting has slid
out vec3 st;
void main(){
 int i=gl_VertexID; // top left, top right, bottom left, bottom right
 vec2 p=i==0?a.xy:i==1?a.zw:i==2?b.xy:b.zw;
 float q=i==0?far.x:i==1?far.y:i==2?far.z:far.w;
 vec2 c=vec2(float(i&1),float(i>>1));
 st=vec3(mix(frame.xy,frame.zw,c)*q,q);
 gl_Position=vec4((p*view.x+view.yz)/vec2(1536.,1024.)*2.-1.,0.,1.);
}`;
const fs=`#version 300 es
precision highp float;
in vec3 st;
layout(location=0) out vec4 frag;
layout(location=1) out vec4 deep; // how near it is, for the particles
uniform sampler2D art,front,order,ground;
uniform float z;
uniform vec4 tint,hide,shape;uniform vec2 size;uniform vec4 span;uniform vec3 view;
void main(){
 vec2 uv=st.xy/st.z,at=(gl_FragCoord.xy/size-view.yz/vec2(1536.,1024.))/view.x;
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
// What the old demos drew with nothing but arithmetic: 1 plasma, 2 plasma mirrored in a ball, 3 the tunnel, 4 copper bars, 5 the scroller
const old=`#version 300 es
precision highp float;
in vec3 st;
layout(location=0) out vec4 frag;
layout(location=1) out vec4 deep;
uniform sampler2D front,words,art;
uniform int kind;
uniform float z;
uniform vec4 tint,hide,now,more; // now: seconds, kick, beat, anything. more: a middle in painting pixels, a size, anything
uniform vec2 size;uniform vec3 view;
const vec3 ICE=vec3(.50,.95,.93),RED=vec3(1.,.13,.05);
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 plasma(vec2 q){
 float t=now.x;q=(floor(q*vec2(56.,52.))+.5)/vec2(56.,52.);
 vec2 eye=q-.5-.32*vec2(sin(t*.7),cos(t*.9));
 float v=sin(q.x*8.+t*1.5)+sin(q.y*7.-t*1.2)+sin((q.x+q.y)*7.+t)+sin(length(eye)*15.-t*3.-now.y*1.4);
 v=floor(sin(v*1.9+t*.6)*7.+.5)/7.;
 return (v>0.?ICE*v:RED*-v)*(.95+.5*now.y)+vec3(.05,.01,.015);
}
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
// How far the tunnel has bent aside at a depth. It straightens out far away, so there is one far end
vec2 bent(float d,float t){float k=4.*(1.-exp(-d*.25));return .10*(vec2(sin(k*.62+t*.8),cos(k*.5+t*.63))-vec2(sin(t*.8),cos(t*.63)))*min(1.,d*.3);}
vec4 tunnel(vec2 px){
 vec2 p=(px-more.xy)/more.z;float t=now.x,unit=1./(more.z*size.x/1536.),d=.5/max(length(p),.004);
 for(int i=0;i<4;i++)d=.5/max(length(p-bent(d,t)),.004);
 float end=length(p-bent(60.,t));p-=bent(d,t); // end: how far from the light we look
 float r=max(length(p),.004),turn=atan(p.y,p.x)/6.28318+.045*sin(t*.5)*min(d,9.)+t*.035;
 vec2 g=vec2(turn*12.,(d+now.w)*3.8),id=vec2(mod(floor(g.x),12.),floor(g.y)),f=fract(g)-.5;
 float foot=max(d/r*unit*3.8,unit/r*1.9),aa=max(foot,.012),far=smoothstep(.22,.7,foot);
 float h=hash(id),lit=h>.12?.55+.45*hash(id+floor(now.z*2.)*.37):.06;
 float glass=1.-smoothstep(-aa,aa,box(f,vec2(.35,.32),.11)),shell=1.-smoothstep(-aa,aa,box(f,vec2(.44,.42),.06));
 float a=1.5708*(floor(now.z)+smoothstep(0.,.35,fract(now.z)))*(h>.5?1.:-1.)+h*6.28;vec2 e=vec2(f.x*cos(a)-f.y*sin(a),f.x*sin(a)+f.y*cos(a));
 float ring=1.-smoothstep(.018,.018+aa,abs(length(f)-.2));ring=max(ring,(1.-smoothstep(.015,.015+aa,abs(e.y-.09)))*step(length(f),.2));
 vec3 light=h>.93?RED:ICE,c=mix(vec3(.022,.014,.012),vec3(.17,.12,.085)*(.6+.8*(f.y+.5)),shell);
 c=mix(c,light*lit*(1.-.55*dot(f,f)*4.)*(1.-.88*ring),glass);
 float lamp=step(.6,hash(id+7.))*(1.-smoothstep(.02,.02+aa,length(f-vec2(.47,.3))));c+=lamp*(hash(id+3.)>.5?RED:vec3(.2,1.,.3));
 c=mix(c,ICE*.27+vec3(.03,.01,0.),far);
 // Every beat sends a wave of light away from us
 float wave=exp(-abs(d-.6-fract(now.z)*7.)*1.6)*(1.-fract(now.z))*(.5+.5*now.y);
 c*=(1.15+1.5*wave)*exp(-d*.17);
 c+=vec3(1.,.55,.18)*(more.w*(.0275/(end*end+.035)+.5*exp(-end*3.)))+vec3(1.,.8,.55)*.0022/(end*end+.004);
 return vec4(c,1.);
}
vec4 bars(vec2 px){
 vec4 c=vec4(0);
 for(int i=0;i<6;i++){
  float a=now.x*1.9+float(i)*.46,y=(px.y-more.y-more.z*sin(a))/(15.+3.*now.y);
  if(abs(y)<1.){float s=1.-y*y,top=pow(max(0.,1.-abs(y+.3)),6.);c=vec4(mix(vec3(.22,.015,.01),vec3(1.,.27,.07),s*s)*(.62+.38*cos(a))+vec3(1.,.8,.6)*top*.55,1.);}
 }
 return c;
}
float ink(vec2 px){
 float x=floor(px.x/5.)*5.,y=px.y-more.y-38.*sin(x*.0075+now.x*3.1)-7.*sin(x*.017-now.x*2.3);
 ivec2 k=ivec2(floor(vec2(px.x-more.x,y)/more.z)),most=textureSize(words,0);
 return k.x<0||k.y<0||k.x>=most.x||k.y>=most.y?0.:texelFetch(words,k,0).r;
}
vec4 scroller(vec2 px){
 float x=floor(px.x/5.)*5.,y=(px.y-more.y-38.*sin(x*.0075+now.x*3.1)-7.*sin(x*.017-now.x*2.3))/more.z/7.,on=ink(px),under=ink(px-vec2(7.,8.));
 vec3 c=y<.5?mix(vec3(.45,.88,.95),vec3(1.),smoothstep(0.,.42,y)):mix(vec3(.16,.46,.62),vec3(.70,1.,.98),smoothstep(.5,.85,y));
 return on>.5?vec4(c*(1.+.25*now.y),1.):vec4(0.,0.,0.,.9*under);
}
// Second Reality, Future Crew, Assembly 1993. A lens over a face, the same face turning and zooming, circles through circles, a wave from an explosion
vec4 lens(vec2 px){
 vec2 q=(px-more.xy)/more.z;float l=length(q);if(l>1.03)return vec4(0);
 vec2 at=more.xy+q*more.z*mix(.42,1.,l*l*l);vec3 c=texture(art,at/vec2(1536.,1024.)).rgb;
 float edge=smoothstep(.72,1.,l),shine=exp(-dot(q-vec2(.42,-.46),q-vec2(.42,-.46))*38.)+.35*exp(-dot(q+vec2(.45,-.5),q+vec2(.45,-.5))*20.);
 c=c*mix(vec3(1.45,.88,.80),vec3(.9,.10,.06),edge)+vec3(.12,.006,.003)*(.6+.4*l)+vec3(.55,.05,.02)*edge*edge*.7+vec3(1.,.86,.8)*shine*.75;
 return vec4(c*(1.+.25*now.y),1.)*(1.-smoothstep(1.-1.5/more.z,1.+1.5/more.z,l));
}
vec4 roto(vec2 px){
 vec2 p=(px-more.xy)*more.z;float a=more.w;p=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));
 vec2 cell=vec2(740.,860.),g=mod(p+cell*.5,cell);
 return vec4(textureGrad(art,(g+vec2(1085.,500.)-cell*.5)/vec2(1536.,1024.),vec2(more.z/1536.,0.),vec2(0.,more.z/1024.)).rgb*(1.+.3*now.y),1.);
}
vec4 rings(vec2 px){
 // Sample the interference on a 320 by 200 grid behind the full-resolution painting.
 px=(floor(px/vec2(4.8,5.12))+.5)*vec2(4.8,5.12);
 float t=now.x;vec2 a=more.xy,b=more.zw;
 float w=46.,u=length(px-a)-now.z*w,v=length(px-b)+now.z*w,e=1.6;
 float A=smoothstep(-e,e,abs(mod(u,w*2.)-w)-w*.5),B=smoothstep(-e,e,abs(mod(v,w*2.)-w)-w*.5),x=A+B-2.*A*B;
 vec3 c=mix(vec3(.02,.006,.006),mix(RED*.85,ICE*.8,smoothstep(.35,.65,.5+.5*sin(length(px-vec2(1282.,400.))*.006-t*1.5))),x);
 return vec4(c*(.62+.38*now.y),1.);
}
vec4 blast(vec2 px){
 vec2 q=(px-more.xy)*vec2(1.,3.2);float l=length(q),r=more.z,k=now.w,ring=exp(-(l-r)*(l-r)/((14.+r*.07)*(14.+r*.07))),haze=(1.-smoothstep(r*.2,r,l))*.35;
 vec3 c=mix(vec3(1.,.35,.10),vec3(1.,.95,.88),ring)*(ring*1.3+haze)+vec3(1.,.8,.55)*exp(-length(px-more.xy)/(30.+r*.12))*1.4;
 return vec4(c*k,0.);
}
// Fire the way it was done on a 286: rows of heat that climb, cool and flicker, in four colours
vec3 heat(float h){return h<.33?mix(vec3(0.),vec3(.75,.05,.01),h*3.):h<.66?mix(vec3(.75,.05,.01),vec3(1.,.55,.06),h*3.-1.):mix(vec3(1.,.55,.06),vec3(1.,.97,.75),min(1.,h*3.-2.));}
float soft(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),b.x),b.y);}
// The glass of the monitor holds it on three sides; only the top is open
vec4 fire(vec2 uv,vec2 px){
 vec2 q=(floor(uv*vec2(72.,96.))+.5)/vec2(72.,96.);float up=1.-q.y,t=now.x;
 float n=.55*soft(vec2(q.x*7.,q.y*6.+t*3.4))+.30*soft(vec2(q.x*15.,q.y*12.+t*5.6))+.15*soft(vec2(q.x*31.,q.y*24.+t*8.));
 float side=1.-pow(abs(q.x-.5)*2.,3.),h=clamp((n*1.75+.18-.9*smoothstep(.72,.98,up)-up*(1.75-.45*now.y)/max(more.x,.05)-pow(abs(q.x-.5)*2.,2.5)*up*1.9)*side,0.,1.);
 vec2 g=(px-vec2(952.,474.-.045*(px.x-952.)))/vec2(116.,113.);g.y=max(g.y,0.);g=g*g*g;float glass=1.-smoothstep(.86,1.04,dot(g,g));
 h=floor(h*12.)/12.;return vec4(heat(h),smoothstep(0.,.35,h)*glass);
}
vec4 globe(vec2 uv){
 // A 12-pixel sprite with eight shade levels and a fixed checker dither.
 vec2 cell=floor(uv*12.),q=(cell+.5)/6.-1.;
 float l=dot(q,q);if(l>1.)return vec4(0);
 vec3 n=vec3(q,sqrt(1.-l));
 float d=max(0.,dot(n,normalize(vec3(-.45,-.6,.65))));
 float shade=floor(d*7.+.25+.5*mod(cell.x+cell.y,2.))/7.;
 return vec4((more.rgb*(.10+.95*shade)+vec3(.9)*smoothstep(.88,1.,d))*(.8+.3*now.y),1.);
}
// Unreal, Future Crew, Assembly 1992: a grid that sinks into a hole. more.w takes the camera from the rim to straight above and down into it
vec4 worm(vec2 px){
 vec2 p=(px-more.xy)/more.z;float unit=1./(more.z*size.x/1536.),k=more.w,A=.36;
 float tilt=mix(.50,1.5707,smoothstep(0.,.75,k)),away=mix(3.7,1.15,smoothstep(.1,1.,k));
 vec3 C=vec3(0.,sin(tilt),-cos(tilt))*away,F=normalize(vec3(0.,-.32*(1.-k),0.)-C),R=vec3(1.,0.,0.),U=cross(F,R),d=normalize(F*1.05+R*p.x-U*p.y);
 if(d.y>-.02)return vec4(.004,.004,.006,1.);
 float t=C.y/-d.y,gap=0.,r=1.;vec3 q;
 for(int i=0;i<26;i++){q=C+d*t;r=max(length(q.xz),.03);gap=q.y+A/r;t+=max(gap,0.)*.8/(-d.y+A/(r*r)*.75);}
 float slope=A/(r*r),turn=atan(q.z,q.x)/6.28318+now.x*.035+.10/(r+.25),u=log(r)*3.6+now.z*.5,foot=t*unit*1.3;
 vec2 g=abs(fract(vec2(turn*28.,u))-.5),wide=vec2(6.28318*r/28.,r/3.6*sqrt(1.+slope*slope));
 vec2 aa=max(foot/wide*vec2(1.,1.+.5/max(-d.y,.12)),.015),line=1.-smoothstep(vec2(.055),vec2(.055)+aa*1.5,.5-g),glow=exp(-(.5-g)*11.)*.42;
 line*=min(vec2(1.),.10/aa+.25);
 float l=max(max(line.x,line.y),max(glow.x,glow.y)),wave=exp(-49.*(fract(u*.125)-.5)*(fract(u*.125)-.5));
 vec3 c=mix(vec3(.13,.60,.80),vec3(.70,1.,1.),line.x*line.y);c=mix(c,vec3(1.,.16,.06),wave*(.35+.65*now.y));
 float dark=exp(-max(0.,t-3.)*.16)*mix(1.,smoothstep(-7.,-.6,q.y),.85);
 return vec4(c*l*dark*(1.2+.4*now.y),1.);
}
// The border of a computer that is reading a tape
vec4 tape(vec2 px){float y=floor(px.y/7.),k=hash(vec2(floor(y/ (2.+floor(3.*hash(vec2(floor(now.x*7.),3.))))),floor(now.x*7.)));return vec4(k<.34?vec3(.03,.04,.10):k<.67?vec3(.42,.05,.03):vec3(.22,.50,.52),1.);}
void main(){
 vec2 uv=st.xy/st.z,sheet=gl_FragCoord.xy/size,at=(sheet-view.yz/vec2(1536.,1024.))/view.x,px=sheet*vec2(1536.,1024.);
 vec4 c=vec4(0);
 if(kind==1){vec2 e=abs(uv-.5)*2.;c=vec4(plasma(uv)*(1.-.45*pow(max(e.x,e.y),4.))*(.90+.10*sin(uv.y*340.)),1.);}
 if(kind==2){vec2 q=uv*2.-1.;float r=length(q);if(r<1.)c=vec4(plasma(.5+q*.5*asin(r)/max(r,.01)/1.2)*(1.-smoothstep(.86,1.,r))*(1.-smoothstep(-.9,.30,q.x-.2*q.y)),0.);}
 if(kind==3)c=tunnel(px);
 if(kind==4)c=bars(px);
 if(kind==5)c=scroller(px);
 if(kind==6)c=lens(px);
 if(kind==7)c=roto(px);
 if(kind==8)c=rings(px);
 if(kind==9)c=blast(px);
 if(kind==10)c=more; // one plain colour
 if(kind==12)c=fire(uv,px);
 if(kind==13)c=globe(uv);
 if(kind==14)c=tape(px);
 if(kind==15)c=worm(px);
 if(kind==11)c=texture(art,uv)*vec4(more.x>0.?more.rgb:vec3(1.),1.); // a card with words
 c*=(1.-min(1.,dot(texture(front,at).rgb,hide.rgb)))*tint.a;
 frag=c;deep=vec4(max(z,0.)*c.a,0.,0.,z<0.?0.:c.a);
}`;
function link(fs){
const p=gl.createProgram();
for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
 const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
 gl.attachShader(p,s);
}
gl.linkProgram(p);
if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
return p;
}
const spots=(p,all)=>Object.fromEntries(all.map(k=>[k,gl.getUniformLocation(p,k)]));
const p=link(fs),loc=spots(p,['a','b','frame','far','art','front','order','tint','hide','shape','size','span','z','ground','view']);
let demo=null,view=[1,0,0]; // demo is made when a song first asks for it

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
 'price-duel':{man:.34,hand:.6,puppet:.55,buyer:.95},'price-empty':{cloth:.3,horn:[.2,.8,22,252],plate:[.2,.7,23,263]},
 'price-feast':{guest:[.2,.55,28,158],'small-horn':[.2,.6,16,87],'small-lid':[.2,.6,27,150],horn:.84,lid:.88,arm:.9},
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
// Letters of five by seven dots, a column at a time, the lowest bit on top
const FONT={'#':'147F147F14',A:'7E1111117E',B:'7F49494936',C:'3E41414122',D:'7F4141221C',E:'7F49494941',F:'7F09090901',G:'3E4149497A',H:'7F0808087F',I:'00417F4100',J:'2040413F01',K:'7F08142241',L:'7F40404040',M:'7F020C027F',N:'7F0408107F',O:'3E4141413E',P:'7F09090906',Q:'3E4151215E',R:'7F09192946',S:'4649494931',T:'01017F0101',U:'3F4040403F',V:'1F2040201F',W:'3F4038403F',X:'6314081463',Y:'0708700807',Z:'6151494543',
 0:'3E5149453E',1:'00427F4000',2:'4261514946',3:'2141454B31',4:'1814127F10',5:'2745454539',6:'3C4A494930',7:'0171090503',8:'3649494936',9:'064949291E','*':'2A1C7F1C2A',',':'0050300000',':':'0036360000','"':'0007000700','&':'3649552250','\\':'0204081020','>':'4122140800','-':'0808080808','_':'4040404040','/':'2010080402','\u2588':'7F7F7F7F7F','.':'0060600000','!':'00005F0000'};
function write(text){
 const w=text.length*6,data=new Uint8Array(w*7);
 [...text].forEach((l,i)=>{const f=FONT[l];if(f)for(let x=0;x<5;x++)for(let y=0;y<7;y++)if(parseInt(f.substr(x*2,2),16)>>y&1)data[y*w+i*6+x]=255});
 bind(4,demo.words);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);const flip=gl.getParameter(gl.UNPACK_FLIP_Y_WEBGL);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,w,7,0,gl.RED,gl.UNSIGNED_BYTE,data);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,flip);
 for(const k of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 demo.text=text;
}
const cards=new Map();
// A page of a text screen in the same dotted letters: rows of 28, on nothing
function page(text){
 const w=28*6,h=14*9,data=new Uint8Array(w*h*4);
 text.slice(1).split('\n').slice(0,14).forEach((row,j)=>[...row].slice(0,28).forEach((l,i)=>{const f=FONT[l];if(f)for(let x=0;x<(l==='\u2588'?6:5);x++)for(let y=0;y<7;y++)if(parseInt(f.substr(Math.min(x,4)*2,2),16)>>y&1)data.fill(255,((j*9+1+y)*w+i*6+x)*4,((j*9+1+y)*w+i*6+x)*4+4)}));
 const t=gl.createTexture();bind(5,t);const flip=gl.getParameter(gl.UNPACK_FLIP_Y_WEBGL);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,data);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,flip);
 for(const k of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 if(cards.size>60)for(const [k,old] of cards)if(k.startsWith('#')){gl.deleteTexture(old);cards.delete(k)}
 cards.set(text,t);return t;
}
function outline(text){
 const word=text.slice(1),w=128,h=20,data=new Uint8Array(w*h*4),X=Math.floor((w-word.length*12)/2),fill=new Set();
 [...word].forEach((l,i)=>{const f=FONT[l];if(f)for(let x=0;x<5;x++)for(let y=0;y<7;y++)if(parseInt(f.substr(x*2,2),16)>>y&1)for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])fill.add((X+i*12+x*2+a)+','+(3+y*2+b))});
 const put=(x,y,c,a)=>{if(x>=0&&y>=0&&x<w&&y<h)data.set([c*a/255,c*a/255,c*1.02*a/255>255?255:c*a/255,a],(y*w+x)*4)};
 for(const k of fill){const [x,y]=k.split(',').map(Number);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(!fill.has((x+a)+','+(y+b)))put(x+a,y+b,255-((y+b)*5|0),255)}
 for(const k of fill){const [x,y]=k.split(',').map(Number);put(x,y,0,96)}
 return dots(text,data,w,h);
}
function dots(text,data,w,h){
 const t=gl.createTexture();bind(5,t);const flip=gl.getParameter(gl.UNPACK_FLIP_Y_WEBGL),pre=gl.getParameter(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,data);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,flip);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pre);
 for(const k of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 cards.set(text,t);return t;
}
function card(text){
 if(cards.has(text))return cards.get(text);
 if(text[0]==='#')return page(text);
 // A word in outline, big enough to stand behind: "@" and the word
 if(text[0]==='@')return outline(text);
 // Credits as they were drawn in 1993: fat pixels, chrome from sky to fire, a dark edge and a hard shadow
 const w=220,h=70,data=new Uint8Array(w*h*4),dot=(x,y,c,a=255)=>{if(x>=0&&y>=0&&x<w&&y<h)data.set([c[0]*a/255,c[1]*a/255,c[2]*a/255,a],(y*w+x)*4)};
 const sky=[[236,255,255],[214,250,250],[176,236,238],[136,214,218],[104,194,202],[74,160,174],[50,118,136],[150,26,14],[186,36,16],[216,56,20],[238,88,26],[250,126,40],[255,184,84],[255,232,170]],small=[[255,244,226],[250,226,196],[240,204,164],[226,178,132],[210,150,104],[190,122,80],[168,96,60]];
 const rows=text.split('|'),big=rows.length>1?1:0;let y=big?4:28;
 rows.forEach((row,k)=>{
  const n=k===big?2:1,up=row.toUpperCase(),on=(x,v)=>{const f=x<0||v<0||v>6?0:FONT[up[Math.floor(x/6)]];return f&&x%6<5?parseInt(f.substr(x%6*2,2),16)>>v&1:0},L=up.length*6,px=[],X=Math.floor((w-L*n+n)/2);
  for(let v=0;v<7;v++)for(let x=0;x<L;x++){
   if(n===1){if(on(x,v))px.push([x,v]);continue}
   // Twice the size with the stairs filled in
   const c=on(x,v),u=on(x,v-1),d=on(x,v+1),l=on(x-1,v),e=on(x+1,v),q=[l===u&&l!==d&&u!==e?u:c,u===e&&u!==l&&e!==d?e:c,l===d&&l!==u&&d!==e?l:c,d===e&&l!==d&&u!==e?e:c];q.forEach((b,i)=>b&&px.push([x*2+(i&1),v*2+(i>>1)],[x*2+(i&1)+1,v*2+(i>>1)]))}
  for(const [x,v] of px)for(const s of n===2?[2,3]:[1])dot(X+x+s,y+v+s,[0,0,0],200);
  if(n===2)for(const [x,v] of px)for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1],[1,1]])dot(X+x+a,y+v+b,[34,4,4]);
  for(const [x,v] of px)dot(X+x,y+v,(n===2?sky:small)[v]);
  y+=n===2?24:16;
 });
 return dots(text,data,w,h);
}
const KINDS={plasma:1,mirror:2,tunnel:3,bars:4,scroller:5,lens:6,roto:7,rings:8,blast:9,flat:10,card:11,fire:12,globe:13,tape:14,worm:15};
function effect(kind,c,o={}){
 const alpha=o.alpha??1;if(alpha<=.002)return;
 if(!demo){const q=link(old);demo={p:q,loc:spots(q,['a','b','frame','far','front','words','art','kind','z','tint','hide','now','more','size','view']),words:gl.createTexture(),text:null}}
 const l=demo.loc;if(o.text&&o.text!==demo.text)write(o.text);
 bind(5,o.card?card(o.card):own[o.art]||blank);bind(4,demo.words);gl.useProgram(demo.p);gl.uniform1i(l.art,5);
 gl.uniform4f(l.a,...c[0],...c[1]);gl.uniform4f(l.b,...c[2],...c[3]);gl.uniform4fv(l.far,FLAT);gl.uniform4fv(l.frame,WHOLE);
 gl.uniform1i(l.front,1);gl.uniform1i(l.words,4);gl.uniform1i(l.kind,KINDS[kind]);gl.uniform1f(l.z,o.near??-1);
 gl.uniform4f(l.tint,1,1,1,alpha);gl.uniform4fv(l.hide,HIDE[o.behind]||[0,0,0,0]);gl.uniform4fv(l.now,o.now||[0,0,0,0]);gl.uniform4fv(l.more,o.more||[0,0,1,0]);
 gl.uniform2f(l.size,Math.round(W*made),Math.round(H*made));gl.uniform3fv(l.view,view);
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.useProgram(p);
}
// Come s times closer: what is at x, y in the painting is then seen at X, Y
function closer(s,x,y,X=x,Y=y){view=[s,X-x*s,Y-y*s];gl.uniform3fv(loc.view,view)}
const api={quad,put,effect,closer,size:name=>names[now]?.[name]||{w:1,h:1,pivot:[0,0]},W,H};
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
 gl.uniform2f(loc.size,w,h);closer(1,0,0);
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
