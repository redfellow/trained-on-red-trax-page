// Red Trax. The Face of Singularity as a place to fly through: a LAN party without end. You steer the voice, a light that
// wakes the screens it passes. The song decides what the hall is: rows of desks, a tunnel, swells, open space.
// Everything but the steering follows from the time in the song, so a seek lands right.
window.FLIGHT=(function(){
"use strict";
const COLS=30,ROWS=36,DX=2.4,DZ=3.1,R=COLS*DX/(2*Math.PI),N=COLS*ROWS;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const ramp=(t,a,b)=>ease((t-a)/(b-a));
// Between these moments (in seconds) every quality of the hall glides from one value to the next
const keys=(...k)=>t=>{let i=0;while(i<k.length-1&&k[i+1][0]<=t)i++;const a=k[i],b=k[i+1];return b?mix(a[1],b[1],ease((t-a[0])/(b[0]-a[0]))):a[1]};
const WORLD={
	curl:keys([0,0],[73.3,0],[74.9,1],[84.2,1],[88.4,0],[171.4,0],[173,1],[202.2,1],[206.5,0]),
	swell:keys([0,.15],[47,.25],[54.9,.7],[73,.7],[88,.3],[103.3,.5],[111,2.1],[142,2.1],[150,.5],[206,.25]),
	life:keys([0,.0],[19,.04],[32,.12],[47.4,.2],[54.9,.6],[72.8,.66],[73.8,1],[84.7,1],[89,.36],[103.3,.55],[110,.8],[145,.8],[149,.45],[164,.7],[171.4,.8],[172.2,1],[202.6,1],[204.4,.0],[219,.02],[229.8,.35],[230.8,1],[253,1]),
	party:keys([0,0],[47,.0],[56,1],[202,1],[204.4,0],[230,0]),       // the coloured tubes
	album:keys([0,0],[146,0],[158,.75],[171,1],[202,1],[206,0],[229,0],[233,.6]), // how many screens show the album's own paintings
	space:keys([0,0],[230.2,0],[235,1]),
	stars:keys([0,0],[202.5,0],[208,1]),
	haze:keys([0,.6],[47,1],[73.4,1],[74.5,.7],[88,1],[202,1],[206,.55],[230,.5],[233,.2]),
	speed:keys([0,3.4],[19,4],[32,5],[47.4,6],[54.9,8.5],[72.9,9.5],[73.6,27],[83.8,27],[88,7],[103.3,9],[111,12],[145,12],[150,7],[164.3,8],[171.2,10],[171.9,31],[201.8,31],[206,4],[223,4.5],[230,9],[231,20],[236,2],[253,.8]),
	ball:keys([0,.028],[73,.05],[146,.075],[203,.1],[222.6,.11],[226,.2],[229.8,.21],[234,.3],[250,.33]) // how big the red ball is in the view
};

const COMMON=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DArray;
uniform vec3 uCam,uVoice,uTint;uniform mat3 uTurn;uniform vec4 uLens;uniform vec2 uBend;
uniform float uTime,uCurl,uSwell,uSpace,uHaze,uLife,uParty,uAlbum,uBeat,uFlare,uEnd;uniform int uRow;
uniform vec4 uRing[6];uniform vec2 uRingInk[6];
const float DX=${DX.toFixed(2)},DZ=${DZ.toFixed(2)},R=${R.toFixed(4)};const int COLS=${COLS},ROWS=${ROWS};
uint mash(uint x){x^=x>>16;x*=0x7feb352dU;x^=x>>15;x*=0x846ca68bU;x^=x>>16;return x;}
vec3 air(){return vec3(.03,.0105,.0075)*(.45+.75*uParty+.25*uBeat*uParty)*uHaze*(1.-.75*uSpace);}
float rnd(int a,int b,int c){return float(mash(uint(a)*73856093U^mash(uint(b)*19349663U^uint(c)*83492791U))>>8)/16777216.;}
// Long swells that roll towards us
float swell(vec2 p){return uSwell*(sin(p.x*.13+p.y*.071-uTime*.9)+.7*sin(p.x*-.09+p.y*.12-uTime*1.17));}
// The floor rolls up sideways into a tube, x along its wall
vec3 curl(vec3 p){p.y+=swell(p.xz)*(1.-uCurl);float k=uCurl/R;if(k<.0008)return p;float a=p.x*k,r=1./k-p.y;return vec3(sin(a)*r,1./k-cos(a)*r,p.z);}
vec3 lean(vec3 n,float x){float a=x*uCurl/R;return vec3(n.x*cos(a)-n.y*sin(a),n.x*sin(a)+n.y*cos(a),n.z);}
vec3 view(vec3 p){vec3 v=p-uCam;v.xy+=uBend*v.z*abs(v.z);return uTurn*v;}
vec4 lens(vec3 v){return vec4(v.xy*uLens.xy,(v.z*(uLens.w+uLens.z)-2.*uLens.w*uLens.z)/(uLens.w-uLens.z),v.z);}
// Where a sung word has got to on its way over the hall
vec3 rings(vec3 p){vec3 c=vec3(0);for(int i=0;i<6;i++){float d=length(p-uRing[i].xyz)-uRing[i].w*24.;c+=mix(vec3(1.,.8,.5),vec3(1.,.2,.1),uRingInk[i].x)*uRingInk[i].y*exp(-d*d*.16);}return c;}
`;
// ---- The desks: monitor, table, tower, keyboard and whoever sits there. part: 0 case, 1 glass, 2 table and gear, 3 tube, 4 person, 5 standby lamp
const DESK_V=COMMON+`
layout(location=0)in vec3 aPos;layout(location=1)in vec3 aNor;layout(location=2)in vec3 aUv;layout(location=3)in vec2 aWake;
out vec3 vPos,vNor,vUv,vRing;flat out vec4 vSeed;flat out vec3 vState;out float vFar;
void main(){
	int i=gl_InstanceID%COLS,j=gl_InstanceID/COLS,n=uRow+j;int part=int(aUv.z+.5);
	vec4 s=vec4(rnd(n,i,1),rnd(n,i,2),rnd(n,i,3),rnd(n,i,4));
	vec3 q=aPos;vec3 nor=aNor;
	bool person=part==4,gone=(person&&s.y>.62)||(part==3&&s.z>.55);
	if(part<2||part==5){ // the monitors stand a little askew
		float a=(s.x-.5)*.42,c=cos(a),d=sin(a);q.xz=mat2(c,d,-d,c)*q.xz;nor.xz=mat2(c,d,-d,c)*nor.xz;q*=.9+.22*s.w;
	}
	if(person){q.x+=(s.z-.5)*.5;q.y+=.05*sin(uTime*1.3+s.x*40.)+uBeat*.05*step(.4,s.x);}
	float x=(float(i)-float(COLS)*.5+.5)*DX+(s.y-.5)*.24,z=(float(n)+.5)*DZ+(s.z-.5)*.3;
	bool monitor=part<2||part==5;
	vec3 at=vec3(x,monitor?1.04:0.,z),flat_=curl(at+q);vec3 fn=lean(nor,x);
	// In space every monitor has its own place on a loose shell round the red ball, with its screen towards us
	if(uSpace>0.){
		float b=(float((n%ROWS)*COLS+i)+s.x)*2.39996+uTime*.16/(.7+s.y),rr=16.+12.*s.y,h=(s.z-.5)*(1.2+2.6*s.w*s.w);
		vec3 o=vec3(cos(b)*rr,h+sin(b)*rr*.3,sin(b)*rr*.92);o.xy=mat2(.97,.24,-.24,.97)*o.xy;
		bool last=(n%ROWS)*COLS+i==777;if(last)o=vec3(3.2,-6.6,-15.); // the last lamp of the party, where it can be seen
		vec3 ball=vec3(uCam.xy,uCam.z+44.);float e=smoothstep(0.,1.,clamp(uSpace*1.7-s.z*.7,0.,1.));
		float a=(s.x-.5)*1.2+uTime*.1*(s.w-.5);vec3 w=q*1.15;w.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*w.xz;
		vec3 there=ball+o+w;
		if(!monitor){there=flat_+vec3((s.x-.5)*30.,-30.*s.y-14.,s.z*20.)*uSpace;gone=gone||uSpace>.96;}
		flat_=mix(flat_,there,e);
	}
	float on=step(s.w,uLife)*step(.5,uLife+.5);on=max(on,aWake.x);
	if(uEnd>0.)on*=1.-smoothstep(0.,.06,uEnd-(aWake.y>.5?.35+.6*s.x:.45*s.x)); // the ones you woke go out last
	vPos=flat_;vNor=fn;vUv=aUv;vSeed=s;vState=vec3(on,step(rnd(n,i,5),uAlbum),(n%ROWS)*COLS+i==777?1.:0.);vRing=rings(flat_);
	vec3 v=view(flat_);vFar=v.z;gl_Position=gone?vec4(2,2,2,1):lens(v);
}`;
const DESK_F=COMMON+`
in vec3 vPos,vNor,vUv,vRing;flat in vec4 vSeed;flat in vec3 vState;in float vFar;out vec4 o;
uniform sampler2DArray uArt;
vec3 hue(float h){return h<.36?vec3(1.,.13,.07):h<.58?vec3(1.,.5,.1):h<.78?vec3(.35,1.,.22):h<.92?vec3(1.,.16,.5):vec3(.25,.75,.9);}
void main(){
	int part=int(vUv.z+.5);float on=vState.x;vec3 c;
	vec3 L=uVoice-vPos;float d2=dot(L,L);vec3 lit=uTint*(uFlare*7./(3.+d2))*max(.12,dot(normalize(vNor),normalize(L)));
	float haze=exp(-max(0.,vFar)*.021*uHaze);
	if(part==1){
		vec2 u=vUv.xy,e=(u-.5)*2.;float edge=(1.-smoothstep(.86,1.,max(abs(e.x),abs(e.y))))*(1.-smoothstep(1.1,1.5,length(e)));
		// A tube warms up from a line in the middle
		float open=smoothstep(.0,1.,on);vec2 w=vec2(u.x,.5+(u.y-.5)/max(.02,open));float in_=step(0.,w.y)*step(w.y,1.);
		w=.5+(w-.5)*(1.+.05*dot(e,e));
		float layer=floor(vSeed.x*15.99)+(vState.y>.5?16.:0.);
		vec3 art=texture(uArt,vec3(w,layer)).rgb;art=layer>15.5?pow(art,vec3(1.55))*2.1+vec3(.02,.008,.006):art*art*1.15;
		float line=.86+.14*sin(u.y*300.);line=mix(line,.93,smoothstep(6.,22.,vFar));
		float beat=.78+.34*uBeat*step(.35,vSeed.y);
		c=art*line*in_*edge*beat*(1.+1.6*(1.-open))*step(.01,on)*1.55;
		c+=vRing*(.2+.8*art)*.7*edge;
		// Dark glass still mirrors the light that goes by
		vec3 r=reflect(normalize(vPos-uCam),normalize(vNor));float g=pow(max(0.,dot(r,normalize(L))),40.);c+=uTint*g*uFlare*.5*exp(-d2*.012)+vec3(.012,.009,.008)*edge;
	}
	else if(part==3){c=hue(vSeed.z*1.8)*uParty*(1.1+.7*uBeat);if(uParty<.02)c=vec3(.01);}
	else if(part==5){float p=on>.5?0.:.5+.5*sin(uTime*.9+vSeed.x*50.);c=on>.5?vec3(.25,1.,.2)*.8:vec3(1.,.07,.03)*(.35+.8*p);if(uEnd>.9)c*=vState.z*1.6;}
	else if(part==4){
		// Heads and shoulders against the glow
		vec2 p=vUv.xy;float head=length((p-vec2(0.,.66))/vec2(.86,1.06))-.2,neck=max(abs(p.x)-.1,abs(p.y-.4)-.16);
		float sh=length((p-vec2(0.,-.12))/vec2(1.18,.98))-.46,body=min(min(head,neck),sh);
		if(vSeed.w>.45){float cup=length((vec2(abs(p.x),p.y)-vec2(.185,.64))/vec2(.6,1.))-.09,band=p.y<.66?1.:abs(length((p-vec2(0.,.66))/vec2(.86,1.06))-.235)-.02;body=min(body,min(cup,band));}
		if(body>0.)discard;
		float rim=smoothstep(-.05,-.004,body);rim*=rim*(.25+.75*smoothstep(.2,.8,p.y));
		c=vec3(.012,.007,.006)*(1.+uParty)+vec3(1.,.55,.26)*rim*(on*.42+.03)*(.75+.4*uBeat)*smoothstep(3.,8.,vFar)*smoothstep(-.1,.75,p.y+.25)+lit*.4*(.12+rim)+vRing*rim*.4;
	}
	else{
		vec3 base=part==0?mix(vec3(.34,.27,.19),vec3(.5,.43,.32),vSeed.y):vec3(.24,.13,.08);
		vec3 own=part==2?vec3(1.,.6,.32)*on*.75*max(0.,vNor.y):vec3(1.,.55,.3)*on*.16*step(vNor.z,-.5);
		c=base*(lit+own+vRing*.35+vec3(.06,.036,.03)*(.6+uParty)+hue(vSeed.z*1.8)*uParty*.12*step(vSeed.z,.55));
	}
	c=mix(air(),c,haze);
	o=vec4(c,1.);
}`;
// ---- Points of light: dust in the air, stars, lamps under the roof, sparks
const DOT_V=COMMON+`
layout(location=0)in vec4 aSeed;out vec3 vInk;out float vSoft;uniform float uStars,uPix,uRush,uTravel;uniform int uKind;
void main(){
	vec3 p;float size;vSoft=1.;
	if(uKind==0){ // dust, everywhere round us
		vec3 box=vec3(26.,15.,46.);p=aSeed.xyz*box+vec3(0.,uTime*.12*(aSeed.w-.3),0.);p.z=uCam.z+mod(p.z-uCam.z,box.z);p.xy=uCam.xy+mod(p.xy-uCam.xy+vec2(sin(uTime*.4+aSeed.w*9.),0.),box.xy)-box.xy*.5;
		vec3 L=uVoice-p;float near=1./(1.+dot(L,L)*.09);vInk=(uTint*near*uFlare*.9+vec3(1.,.45,.2)*.05*uParty)*(.3+aSeed.w);size=.035+.05*aSeed.w;
	}
	else if(uKind==1){ // stars
		float a=aSeed.x*6.2832,h=aSeed.y*2.-1.;p=uCam+vec3(sqrt(1.-h*h)*cos(a),h,sqrt(1.-h*h)*sin(a))*150.;
		vInk=mix(vec3(1.,.82,.6),vec3(1.,.4,.25),step(.8,aSeed.z))*uStars*(.35+.9*aSeed.w*aSeed.w)*(.8+.2*sin(uTime*2.+aSeed.z*60.));size=.8+1.3*aSeed.w*aSeed.w;
	}
	else{ // the red lamps under the roof
		float n=floor(uCam.z/13.)+floor(aSeed.x*8.),side=floor(aSeed.y*3.)-1.;p=vec3(side*13.+sin(n*3.)*1.5,10.8,n*13.);
		vInk=vec3(1.,.19,.07)*1.1*(1.-uCurl)*(1.-smoothstep(0.,.2,uSpace))*(.25+.75*uParty)*exp(-max(0.,p.z-uCam.z)*.02);size=.85;vSoft=0.;
	}
	vec3 v=view(p);gl_Position=v.z<.6?vec4(2,2,2,1):lens(v);gl_PointSize=min(90.,size*uPix/max(.6,v.z));
	if(uKind==0){vInk*=(1.-smoothstep(30.,46.,v.z))*smoothstep(.6,2.5,v.z);}
}`;
const DOT_F=`#version 300 es
precision highp float;in vec3 vInk;in float vSoft;out vec4 o;
void main(){float d=length(gl_PointCoord-.5)*2.;float a=vSoft>.5?exp(-d*d*5.)*(1.-smoothstep(.7,1.,d)):exp(-d*d*22.)*1.6+exp(-d*d*4.)*.22*(1.-smoothstep(.5,1.,d));o=vec4(vInk*a,0.);}`;
// ---- The red ball: the cover's head, far off on the horizon and at last right in front of us
const BALL_V=COMMON+`out vec2 vP;uniform vec4 uBall;
void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vP=p*3.2;gl_Position=vec4(uBall.xy+p*3.2*uBall.z*vec2(uLens.x/uLens.y,1.),uBall.w,1.);}`;
const BALL_F=COMMON+`in vec2 vP;out vec4 o;uniform float uGlow,uShow;
void main(){
	float r=length(vP),a=(1.-smoothstep(.985,1.,r));vec3 c=vec3(0);
	if(r<1.){
		vec3 n=vec3(vP,-sqrt(1.-r*r));float key=max(0.,dot(n,normalize(vec3(-.5,.75,-.75)))),rim=pow(1.+n.z,3.);
		c=vec3(.62,.022,.016)*(.16+.95*key)+vec3(1.,.13,.05)*rim*.55;
		c+=vec3(1.,.86,.74)*(pow(key,70.)*.9+smoothstep(.965,.985,dot(n,normalize(vec3(-.42,.6,-.68))))*.35);
		vec3 q=reflect(vec3(0,0,1),n);c+=vec3(1.,.5,.25)*.06*(1.-smoothstep(.0,.1,abs(fract(q.x*5.+uTime*.03)-.5)-.18))*(1.-smoothstep(-.7,.2,q.y))*uSpace; // the screens in the lacquer
		c+=uTint*.25*uFlare*pow(max(0.,dot(n,normalize(vec3(uVoice.xy-uCam.xy,-6.)))),8.);
	}
	float halo=exp(-max(0.,r-1.)*2.1)*.5+exp(-max(0.,r-1.)*.9)*.16;halo*=(1.-smoothstep(1.8,3.2,r));
	c+=vec3(1.,.11,.035)*halo*uGlow*(1.-a*.8);o=vec4(c*uShow,a*uShow);
}`;
// ---- The voice: threads that wind round each other, and the light they are drawn out by
const LINE_V=COMMON+`layout(location=0)in vec4 aAt;layout(location=1)in vec4 aInk;out vec4 vInk;out float vSide;
void main(){vInk=aInk;vSide=aAt.w;vec3 v=uTurn*aAt.xyz;gl_Position=lens(v);}`;
const LINE_F=`#version 300 es
precision highp float;in vec4 vInk;in float vSide;out vec4 o;void main(){float s=max(0.,1.-vSide*vSide);o=vec4(vInk.rgb*(s*s*.55+pow(s,14.)*1.3)*vInk.a,0.);}`;
const HEAD_V=COMMON+`out vec2 vP;uniform float uSize;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vP=p;vec3 v=view(uVoice);v.xy+=p*uSize;gl_Position=lens(v);}`;
const HEAD_F=COMMON+`in vec2 vP;out vec4 o;
void main(){float r=length(vP),g=exp(-r*r*260.)*2.4+exp(-r*r*46.)*.75+exp(-r*4.6)*.32;
	g+=exp(-abs(vP.y)*70.)*exp(-vP.x*vP.x*7.)*.6*uFlare;                       // the long smear of an old lens
	g*=(1.-smoothstep(.55,1.,r));o=vec4((uTint*g+vec3(1.,.93,.82)*exp(-r*r*420.)*1.4)*(uFlare<.4?uFlare*1.525:.35+.65*uFlare),0.);}`;
// ---- The finished picture: bloom, grain, and calm under the words
const FULL_V=`#version 300 es
out vec2 vP;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;vP=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const BLUR_F=`#version 300 es
precision highp float;in vec2 vP;out vec4 o;uniform sampler2D uTex;uniform vec2 uStep;uniform float uCut;
void main(){vec3 c=vec3(0);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)*.075);vec3 s=min(texture(uTex,vP+uStep*float(i)).rgb,vec3(6.));if(uCut>0.)s*=smoothstep(uCut*.55,uCut*1.5,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}o=vec4(c/w,1.);}`;
const LAST_F=`#version 300 es
precision highp float;in vec2 vP;out vec4 o;uniform sampler2D uTex,uNear,uWide;uniform float uTime,uRush,uWords,uIn;uniform vec4 uVeil;
float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
	vec2 c=vP-.5;float far=dot(c,c);vec2 k=c*far*.012*(1.+2.*uRush);
	vec3 s=vec3(texture(uTex,vP+k).r,texture(uTex,vP).g,texture(uTex,vP-k).b);
	s+=texture(uNear,vP).rgb*.75+texture(uWide,vP).rgb*.8;
	s*=1.-far*.75;
	vec2 q=(vP-uVeil.xy)/uVeil.zw;s*=1.-.8*uWords*exp(-dot(q,q)*1.2);
	s=1.-exp(-s*1.35);s=pow(s,vec3(.86,.9,.93));s+=(n(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.032;
	o=vec4(s*uIn,1.);
}`;

function build(){ // one desk, about 1.5 wide. x to the right, y up, z away from us; the screen looks at us
	const v=[];
	const face=(a,b,c,d,part,uv=[[0,0],[1,0],[1,1],[0,1]])=>{
		const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];
		let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n)||1;n=n.map(x=>-x/l);
		for(const [p,k] of [[a,0],[b,1],[c,2],[a,0],[c,2],[d,3]])v.push(...p,...n,uv[k][0],uv[k][1],part);
	};
	// Sides counter-clockwise seen from outside with z away from us; taper: how much narrower the far end is
	const box=(x0,x1,y0,y1,z0,z1,part,taper=1,open=false)=>{
		const cx=(x0+x1)/2,cy=(y0+y1)/2,f=(x,y,z)=>z===z1?[cx+(x-cx)*taper,cy+(y-cy)*taper,z]:[x,y,z];
		if(!open)face(f(x0,y0,z0),f(x1,y0,z0),f(x1,y1,z0),f(x0,y1,z0),part);
		face(f(x1,y0,z0),f(x1,y0,z1),f(x1,y1,z1),f(x1,y1,z0),part);face(f(x0,y0,z1),f(x0,y0,z0),f(x0,y1,z0),f(x0,y1,z1),part);
		face(f(x0,y1,z0),f(x1,y1,z0),f(x1,y1,z1),f(x0,y1,z1),part);
	};
	const X=.78,Y0=.12,Y1=1.32,x=.64,y0=.27,y1=1.2,z=-.02;
	for(const [a,b,c,d] of [[-X,-x,Y0,Y1],[x,X,Y0,Y1],[-x,x,Y0,y0],[-x,x,y1,Y1]])face([a,c,-.06],[b,c,-.06],[b,d,-.06],[a,d,-.06],0);
	face([-x,y0,z],[x,y0,z],[x,y1,z],[-x,y1,z],1);
	box(-X,X,Y0,Y1,-.06,.42,0,1,true);box(-.6,.6,.25,1.2,.42,1.1,0,.62,true);box(-.4,.4,0,.13,.1,.75,0);
	face([.5,.17,-.075],[.56,.17,-.075],[.56,.215,-.075],[.5,.215,-.075],5);
	box(-1.2,1.2,.94,1.02,-1.15,1.05,2);box(-.5,.42,1.02,1.07,-.88,-.55,2);
	box(.92,1.14,1.02,1.9,-.1,.7,2);box(.905,.93,1.1,1.84,-.13,-.1,3);
	face([-.72,.55,-1.5],[.72,.55,-1.5],[.72,2.1,-1.5],[-.72,2.1,-1.5],4,[[-.65,-.25],[.65,-.25],[.65,1.12],[-.65,1.12]]);
	return new Float32Array(v);
}

const PROGRAMS=[[DESK_V,DESK_F],[DOT_V,DOT_F],[BALL_V,BALL_F],[LINE_V,LINE_F],[HEAD_V,HEAD_F],[FULL_V,BLUR_F],[FULL_V,LAST_F]];
const context=canvas=>canvas.getContext("webgl2",{antialias:false,alpha:false,powerPreference:"high-performance"});
// The programs are compiled side by side, and nobody waits for them here: begun(canvas) says when they are done.
// So a flight can be made ready behind a painting without a stutter
function begin(canvas){
	const gl=context(canvas);if(!gl)return null;
	const list=PROGRAMS.map(([vs,fs])=>{
		const p=gl.createProgram();
		for(const [k,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o);p["s"+k]=o}
		return p;
	});
	for(const p of list)gl.linkProgram(p);
	const side=gl.getExtension("KHR_parallel_shader_compile");
	return canvas.begun={list,done:()=>!side||gl.isContextLost()||list.every(p=>gl.getProgramParameter(p,side.COMPLETION_STATUS_KHR))};
}

function flight(canvas,{file,lines,art,gently=false}){ // gently: a painting is showing meanwhile, so the pictures come one at a time
	const gl=context(canvas);
	if(!gl)return null;
	const S=window.SCORE?.[file],reduce=matchMedia("(prefers-reduced-motion: reduce)"),phone=matchMedia("(pointer:coarse)").matches;
	const hdr=!!gl.getExtension("EXT_color_buffer_float")||!!gl.getExtension("EXT_color_buffer_half_float");
	function program(p){
		if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error("flight: "+(gl.getProgramInfoLog(p)||"")+Object.keys(p).filter(k=>k[0]==="s").map(k=>gl.getShaderInfoLog(p[k])).join("\n"));
		const at={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)-1;i>=0;i--){const n=gl.getActiveUniform(p,i).name;at[n.replace("[0]","")]=gl.getUniformLocation(p,n)}
		return {p,at};
	}
	const [desk,dot,ball,line,head,blur,last]=(canvas.begun||begin(canvas)).list.map(program);
	const buffer=(data,use=gl.STATIC_DRAW)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,use);return b};
	const vao=f=>{const a=gl.createVertexArray();gl.bindVertexArray(a);f();gl.bindVertexArray(null);return a};
	const attr=(i,n,stride,off,div=0)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,stride*4,off*4);if(div)gl.vertexAttribDivisor(i,div)};
	const model=build(),wakes=new Float32Array(N*2);let wakeBuf;
	const deskV=vao(()=>{buffer(model);attr(0,3,9,0);attr(1,3,9,3);attr(2,3,9,6);wakeBuf=buffer(wakes,gl.DYNAMIC_DRAW);attr(3,2,2,0,1)});
	const seeds=new Float32Array(4*900);let seed=7;for(let i=0;i<seeds.length;i++){seed=(seed*16807)%2147483647;seeds[i]=seed/2147483647}
	const dotV=vao(()=>{buffer(seeds);attr(0,4,4,0)}),none=vao(()=>{});
	const TRAIL=72,THREADS=4,ribbon=new Float32Array(THREADS*TRAIL*2*8);let ribbonBuf;
	const lineV=vao(()=>{ribbonBuf=buffer(ribbon,gl.DYNAMIC_DRAW);attr(0,4,8,0);attr(1,4,8,4)});
	const orbit=new Float32Array(242*2*8);let orbitBuf;const orbitV=vao(()=>{orbitBuf=buffer(orbit,gl.DYNAMIC_DRAW);attr(0,4,8,0);attr(1,4,8,4)});
	// ---- What the screens show: 16 pictures of the party, 16 of the album. Until they are here the screens stay dark
	const size=phone?256:512,tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);
	gl.texStorage3D(gl.TEXTURE_2D_ARRAY,Math.log2(size)+1,gl.RGBA8,size,size,32);
	gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
	for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,gl.CLAMP_TO_EDGE);
	const aniso=gl.getExtension("EXT_texture_filter_anisotropic");if(aniso)gl.texParameterf(gl.TEXTURE_2D_ARRAY,aniso.TEXTURE_MAX_ANISOTROPY_EXT,4);
	let gone=false,arrived=0;
	const loaded=Promise.all(art.map(async(src,k)=>{
		const im=new Image();im.src=src;await im.decode();
		const c=document.createElement("canvas");c.width=c.height=size;const g=c.getContext("2d"),w=im.naturalWidth/4,h=im.naturalHeight/4;
		for(let i=0;i<16&&!gone;i++){
			g.setTransform(1,0,0,-1,0,size);g.drawImage(im,(i%4)*w,(i>>2)*h,w,h,0,0,size,size); // rows from the bottom up
			gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,k*16+i,size,size,1,gl.RGBA,gl.UNSIGNED_BYTE,c);
			if(gently||i%4===3)await new Promise(requestAnimationFrame);
		}
		if(!gone){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);arrived++}
	})).catch(e=>console.warn("The screens of the flight did not load:",e));
	// ---- Pictures in between
	let W=0,H=0,scale=1,scene=null,mid=[];
	function picture(w,h){
		const t=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,t);
		if(hdr)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
		const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
		return {t,f,w,h};
	}
	const drop=p=>{if(!p)return;gl.deleteTexture(p.t);gl.deleteFramebuffer(p.f);if(p.ms){gl.deleteFramebuffer(p.ms);gl.deleteRenderbuffer(p.c);gl.deleteRenderbuffer(p.d)}};
	function resize(){
		const cw=canvas.clientWidth,ch=canvas.clientHeight,k=Math.min(devicePixelRatio||1,phone?1.6:1.5,1920/Math.max(1,cw))*scale,w=Math.max(2,Math.round(cw*k)),h=Math.max(2,Math.round(ch*k));
		if(w===W&&h===H)return;
		W=canvas.width=w;H=canvas.height=h;drop(scene);mid.forEach(drop);
		scene=picture(w,h);
		const s=Math.min(4,gl.getInternalformatParameter(gl.RENDERBUFFER,hdr?gl.RGBA16F:gl.RGBA8,gl.SAMPLES)?.[0]||0);
		scene.ms=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,scene.ms);
		scene.c=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,scene.c);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,hdr?gl.RGBA16F:gl.RGBA8,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,scene.c);
		scene.d=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,scene.d);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,scene.d);
		const a=[Math.max(2,w>>2),Math.max(2,h>>2)],b=[Math.max(2,w>>4),Math.max(2,h>>4)];mid=[picture(...a),picture(...a),picture(...b),picture(...b)];
	}
	// ---- The song: how far the flight has got, and when every word is sung
	const STEP=.05,way=[0];for(let i=0;i<6000;i++)way.push(way[i]+WORLD.speed(i*STEP)*STEP);
	const travelled=t=>{const x=clamp(t/STEP,0,way.length-2),i=Math.floor(x);return mix(way[i],way[i+1],x-i)};
	const words=lines.flatMap(l=>l.w.map(w=>({t:w,ai:l.ai?1:0}))).sort((a,b)=>a.t-b.t);
	const before=t=>{let a=0,b=words.length;while(a<b){const m=(a+b)>>1;if(words[m].t<=t)a=m+1;else b=m}return a-1};
	const level=(arr,t)=>{if(!arr||!S)return .5;const x=clamp(t*S.hz,0,arr.length-1.001),i=Math.floor(x);return mix(arr[i]||0,arr[i+1]||0,x-i)};
	function beatAt(t){const b=S?.beats;if(!b)return 0;let a=0,c=b.length;while(a<c){const m=(a+c)>>1;if(b[m]<=t)a=m+1;else c=m}const age=t-(b[a-1]??-9);return Math.exp(-age*5)*clamp((level(S.low,t)-.3)*2.2)}
	// ---- Steering
	const aim={x:.1,y:.05},at={x:0,y:0,vx:0},cam={x:0,y:3.2,roll:0};let moved=-1e9,fast=false,rush=0,extra=0,lastT=-1,clock=0,ink=0,flare=.4,shownIn=0;
	const woken=new Map(),trail=[],marks=[],PATH=240,flown=new Float32Array(PATH*2);let steered=-1;let slow=0,frames=0;
	const world={curl:0,swell:0,life:0,party:0,album:0,space:0,stars:0,haze:1,speed:5,ball:.03};
	function swellAt(x,z){return world.swell*(Math.sin(x*.13+z*.071-clock*.9)+.7*Math.sin(x*-.09+z*.12-clock*1.17))*(1-world.curl)}

	function frame(t,dt,playing,ms){
		if(gone||gl.isContextLost())return;
		resize();
		const calm=reduce.matches,sec=clamp(dt,0,.09);
		// A smaller picture when most pictures come late for two seconds
		if(playing&&ms>4&&ms<200){slow=ms>21?slow+ms:Math.max(0,slow-ms*1.5);if(slow>2000&&scale>.5){scale*=.78;slow=0}}
		for(const k in world)world[k]=WORLD[k](t);
		if(calm){world.swell*=.2}
		const jump=t<lastT-.02||t>lastT+.5;lastT=t;if(jump){trail.length=0;marks.length=0}
		clock=t+(playing?0:0);
		rush+=((fast&&playing&&world.space<.5&&!calm?1:0)-rush)*(1-Math.exp(-sec*3.2));
		if(playing)extra+=rush*sec*Math.max(9,world.speed*.9);
		const travel=calm?t*4:travelled(t)+extra;
		// Nobody steers: the light finds its own way
		const own=ease((performance.now()-moved-2600)/1800),ax=mix(aim.x,.62*Math.sin(t*.43)+.2*Math.sin(t*.97+1),own),ay=mix(aim.y,.45*Math.sin(t*.31+2)+.16*Math.sin(t*.83),own);
		// What was flown is kept, a spot for every second of the song before the lights go out
		{const n=clamp(Math.floor(t/202*PATH),0,PATH-1);if(t<202&&playing&&n!==steered){steered=n;flown[n*2]=at.x;flown[n*2+1]=at.y||.001}}
		const pull=1-Math.exp(-sec*5.5),px=at.x;at.x+=(ax-at.x)*pull;at.y+=(ay-at.y)*pull;at.vx+=((at.x-px)/Math.max(.008,sec)-at.vx)*(1-Math.exp(-sec*5));
		const c=world.curl,sp=world.space,asp=W/H,z=travel,base=mix(mix(3.5,R,c),6,sp)+swellAt(cam.x,z+5)*(1-sp);
		cam.x+=((mix(4.4,1.9,c)*at.x)*(1-sp)-cam.x)*(1-Math.exp(-sec*2.6));
		cam.y+=(base+at.y*mix(.9,2,c)*(1-sp)-cam.y)*(1-Math.exp(-sec*(jump?1e4:3.4)));
		const turn=calm?0:1,yaw=(-at.x*.1+Math.sin(t*.11)*.05)*turn,pitch=(mix(.12,.0,Math.max(c,sp))-at.y*.05)*(1),roll=(clamp(at.vx*-.09,-.2,.2)+c*Math.sin((t-73.5)*.21)*.5*(1-sp))*turn;
		cam.roll+=(roll-cam.roll)*(1-Math.exp(-sec*4));
		const [cy,sy,cp,sip,cr,sr]=[Math.cos(yaw),Math.sin(yaw),Math.cos(pitch),Math.sin(pitch),Math.cos(cam.roll),Math.sin(cam.roll)];
		// Rows of the view: right, up, ahead. Yaw, then pitch, then roll
		const r0=[cy,0,sy],r2a=[-sy,0,cy],u1=[-sip*r2a[0]*-1,cp,-sip*r2a[2]*-1],f1=[r2a[0]*cp,-sip,r2a[2]*cp];
		const right=[0,1,2].map(i=>r0[i]*cr+u1[i]*sr),up=[0,1,2].map(i=>u1[i]*cr-r0[i]*sr);
		const T=[right[0],up[0],f1[0],right[1],up[1],f1[1],right[2],up[2],f1[2]];
		const fov=mix(1.12,1.5,Math.max(c*.55,rush*.8)*turn),fy=1/Math.tan(fov/2)*(asp<1?.92:1),fx=fy/asp,NEAR=.12,FAR=190;
		// The voice flies ahead of us
		const ahead=mix(7.2,6,rush),reachX=ahead/fx*.62,reachY=ahead/fy*.5,vz=z+ahead;
		const voice=[cam.x+at.x*reachX,cam.y+at.y*reachY-.3+(1-c)*.1,vz];
		const shake=(1-ink)*flare*.05*turn;voice[0]+=shake*Math.sin(t*31)*Math.sin(t*7.3);voice[1]+=shake*Math.sin(t*27+2)*Math.sin(t*5.9);
		if(c<.5&&sp<.5)voice[1]=Math.max(voice[1],2.75+swellAt(voice[0],vz));
		const w=before(t+.04),word=words[w],age=word?t-word.t:9;
		ink+=((word&&age<3?word.ai:ink)-ink)*(1-Math.exp(-sec*7));
		flare+=((age<.5?1.25:.52)+.25*level(S?.loud,t)-flare)*(1-Math.exp(-sec*(age<.12?22:4)));
		const tint=[1,mix(.8,.2,ink),mix(.5,.09,ink)];
		// Every sung word sends out a ring from where the light was
		if(word&&age<.12&&playing&&marks[0]?.t!==word.t&&!(marks[0]&&word.t-marks[0].t<.3)){marks.unshift({t:word.t,p:voice.slice(),ai:word.ai});marks.length=Math.min(6,marks.length)}
		const ring=new Float32Array(24),ringInk=new Float32Array(12);marks.forEach((m,i)=>{const a=Math.max(0,t-m.t);ring.set([...m.p,a],i*4);ringInk.set([m.ai,.85*Math.exp(-a*1.5)*(calm?.4:1)],i*2)});
		// Screens wake where the light goes by, and remember it
		const row=Math.floor(z/DZ)-1;
		for(let j=0;j<ROWS;j++){
			const n=row+j,dz=(n+.5)*DZ-vz,close=Math.abs(dz)<9;
			for(let i=0;i<COLS;i++){
				const key=n*COLS+i,k=j*COLS+i;let v=woken.get(key)||0;
				if(close&&sp<.1&&v<1){
					let x=(i-COLS/2+.5)*DX,y=1.7;
					if(c>.01){const q=c/R,an=x*q,rr=1/q-y;x=Math.sin(an)*rr;y=1/q-Math.cos(an)*rr}else y+=swellAt(x,(n+.5)*DZ);
					const d=Math.hypot(x-voice[0],y-voice[1],dz),reach=3.4+1.6*rush+1.1*Math.min(1,flare);
					if(d<reach)v=Math.min(1,v+sec*4.5*(1.4-d/reach));else if(v>0)v=Math.min(1,v+sec*4);
					if(v>0)woken.set(key,v);
				}
				else if(v>0&&v<1){v=Math.min(1,v+sec*4);woken.set(key,v)}
				if(sp>0){const id=((n%ROWS)*COLS+i)*7;v=0;wakes[k*2+1]=(id*.61803)%1<clamp(woken.size/900,.12,.9)?1:0}else wakes[k*2+1]=v>0?1:0;
				wakes[k*2]=v*(1-ramp(t,202.6,204.2)*(t<230?.0:0));
			}
		}
		if(woken.size>4000){for(const k of woken.keys())if(k<(row-60)*COLS)woken.delete(k)}
		gl.bindBuffer(gl.ARRAY_BUFFER,wakeBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,wakes);

		const bendX=(Math.sin(travel*.011)*.0032+at.x*.0007)*(1-sp)*turn,bendY=Math.sin(travel*.0083+1)*.0012*c*(1-sp)*turn;
		const quiet=1-ramp(t,248.6,251);const beat=(calm?.3:1)*(playing?beatAt(t):0),end=clamp((t-240.5)/11.5);
		function use(p){
			gl.useProgram(p.p);const u=p.at,f=(k,v)=>{if(u[k])gl.uniform1f(u[k],v)};
			if(u.uCam)gl.uniform3f(u.uCam,cam.x,cam.y,z);if(u.uVoice)gl.uniform3fv(u.uVoice,voice);if(u.uTint)gl.uniform3fv(u.uTint,tint);
			if(u.uTurn)gl.uniformMatrix3fv(u.uTurn,false,T);if(u.uLens)gl.uniform4f(u.uLens,fx,fy,NEAR,FAR);if(u.uBend)gl.uniform2f(u.uBend,bendX,bendY);
			f("uTime",clock);f("uCurl",c);f("uSwell",world.swell);f("uSpace",sp);f("uHaze",world.haze);f("uLife",world.life);f("uParty",world.party);f("uAlbum",world.album);f("uBeat",beat);f("uFlare",flare*quiet);f("uEnd",end);
			if(u.uRow)gl.uniform1i(u.uRow,row);if(u.uRing)gl.uniform4fv(u.uRing,ring);if(u.uRingInk)gl.uniform2fv(u.uRingInk,ringInk);
			return f;
		}
		gl.bindFramebuffer(gl.FRAMEBUFFER,scene.ms);gl.viewport(0,0,W,H);const air=(.45+.75*world.party+.25*beat*world.party)*world.haze*(1-.75*sp);gl.clearColor(.03*air,.0105*air,.0075*air,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
		gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);
		// The desks
		if(arrived){use(desk);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);gl.uniform1i(desk.at.uArt,0);gl.bindVertexArray(deskV);gl.drawArraysInstanced(gl.TRIANGLES,0,model.length/9,N)}
		// The ball stands at the end of the hall, behind everything until the hall is gone
		gl.enable(gl.BLEND);gl.depthMask(false);
		{
			const f=use(ball),far=mix(150,44,sp),q=[-cam.x*(1-c)*.6,mix(mix(9,0,c),0,sp)+(sp?0:0),far],v=[q[0]+bendX*far*far,q[1]+bendY*far*far,far];
			const e=[0,1,2].map(i=>T[i]*v[0]+T[3+i]*v[1]+T[6+i]*v[2]);
			gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform4f(ball.at.uBall,e[0]*fx/e[2],e[1]*fy/e[2],world.ball*(asp<1?.75:1)*(1+.02*beat),(e[2]*(FAR+NEAR)-2*FAR*NEAR)/(FAR-NEAR)/e[2]);
			f("uGlow",.55+.35*level(S?.low,t)+.5*sp);f("uShow",ramp(t,0,6)*(1-ramp(t,249.5,252.8)));gl.bindVertexArray(none);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
		}
		gl.blendFunc(gl.ONE,gl.ONE);
		{
			const f=use(dot);f("uPix",H*fy*.5);f("uStars",world.stars);f("uRush",rush);f("uTravel",travel);gl.bindVertexArray(dotV);
			gl.uniform1i(dot.at.uKind,0);gl.drawArrays(gl.POINTS,0,phone?320:800);
			if(world.stars>0){gl.uniform1i(dot.at.uKind,1);gl.drawArrays(gl.POINTS,0,900)}
			if(c<1&&sp<.3){gl.uniform1i(dot.at.uKind,2);gl.drawArrays(gl.POINTS,0,60)}
		}
		// The threads. Kept as seen from the camera, so that a turn of the hall does not tear them
		if(playing||!trail.length)trail.unshift({p:voice.slice(),t,f:flare,g:ink});
		while(trail.length>TRAIL*3||trail.length&&t-trail.at(-1).t>1.6)trail.pop();
		let count=0;
		if(trail.length>4){
			for(let k=0;k<THREADS;k++){
				let o=k*TRAIL*16;
				const at_=n=>{const x=n/(TRAIL-1)*(trail.length-1),i=Math.min(trail.length-2,Math.floor(x)),h=x-i,a=trail[i],b=trail[i+1],q=a.p.map((v,j)=>mix(v,b.p[j],h)),ag=t-mix(a.t,b.t,h),wd=(.05+.42*ease(ag/.7))*(k?1:.0),an=ag*7+k*2.1+t*1.5;return [q[0]+Math.cos(an)*wd-cam.x,q[1]+Math.sin(an)*wd-cam.y,q[2]-z-ag*Math.max(0,11-world.speed)*(1-.4*sp),a.f,a.g,ag]};
				let prev=at_(0);
				for(let n=0;n<TRAIL;n++){
					const q=at_(n),nx=at_(Math.min(TRAIL-1,n+1)),dx=nx[0]-prev[0],dy=nx[1]-prev[1],dz=nx[2]-prev[2];prev=q;
					// Across the thread, as seen from here
					let sx=dy*q[2]-dz*q[1],sy_=dz*q[0]-dx*q[2],sz=dx*q[1]-dy*q[0];const l=Math.hypot(sx,sy_,sz)||1,near=clamp((q[2]-.5)/1.6),wide=(k?.022:.075)*(.6+.5*q[3]);sx*=wide/l;sy_*=wide/l;sz*=wide/l;
					const fade=near*(1-n/(TRAIL-1))*(k?.55:.95)*(.35+.6*q[3])*quiet,g=mix(.74,.17,q[4]),b=mix(.4,.07,q[4]),zz=Math.max(.2,q[2]);
					for(const s of [-1,1]){ribbon[o++]=q[0]+sx*s;ribbon[o++]=q[1]+sy_*s;ribbon[o++]=zz+sz*s;ribbon[o++]=s;ribbon[o++]=1;ribbon[o++]=g;ribbon[o++]=b;ribbon[o++]=fade}
				}
			}
			count=TRAIL*2;use(line);gl.bindBuffer(gl.ARRAY_BUFFER,ribbonBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,ribbon);gl.bindVertexArray(lineV);
			for(let k=0;k<THREADS;k++)gl.drawArrays(gl.TRIANGLE_STRIP,k*count,count);
		}
		// "It's us": the way that was flown closes into an orbit round the red ball
		const drawn=ramp(t,222.7,225.4),leave=1-ramp(t,246,251);
		if(drawn>0&&leave>0){
			const far=mix(60,44,sp),cx=0,cyy=mix(mix(9,0,c),0,sp)*far/mix(150,44,sp);let o=0,last_=null;const turnBy=t*.12;
			const spot=n=>{const m=((n%PATH)+PATH)%PATH,s=m/PATH*202;let x=0,y=0;for(let k=-7;k<=7;k++){const j=(m+k+PATH)%PATH,q=j/PATH*202;x+=flown[j*2]||flown[j*2+1]?flown[j*2]:.62*Math.sin(q*.43)+.2*Math.sin(q*.97+1);y+=flown[j*2+1]||(.45*Math.sin(q*.31+2)+.16*Math.sin(q*.83))}
				x/=15;y/=15;const an=m/PATH*6.2832+turnBy,rr=(world.ball*far/fy)*(1.62+.3*x),dx=Math.cos(an)*rr,dy=Math.sin(an)*rr*.42+y*rr*.2,dd=Math.sin(an)*rr*.9;return [cx+dx*.97-dy*.24,cyy+dy*.97+dx*.24,far-dd*.0+dd]};
			for(let n=0;n<=PATH;n++){
				const q=spot(n),nx=spot(n+1),dx=nx[0]-q[0],dy=nx[1]-q[1],l=Math.hypot(dx,dy)||1,wide=.1*far/44,shows=ramp(drawn*1.06-n/PATH,0,.05)*leave,lead=Math.exp(-Math.abs(drawn-n/PATH)*40)*(drawn<1?2.2:0);
				for(const s of [-1,1]){orbit[o++]=q[0]-dy/l*wide*s;orbit[o++]=q[1]+dx/l*wide*s;orbit[o++]=q[2];orbit[o++]=s;const h=n%PATH/PATH;orbit[o++]=1;orbit[o++]=mix(.72,.2,.5+.5*Math.cos(h*6.2832));orbit[o++]=mix(.42,.08,.5+.5*Math.cos(h*6.2832));orbit[o++]=shows*(1.1+lead+.4*beat)}
			}
			const f=use(line);gl.bindBuffer(gl.ARRAY_BUFFER,orbitBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,orbit);gl.enable(gl.DEPTH_TEST);gl.bindVertexArray(orbitV);gl.drawArrays(gl.TRIANGLE_STRIP,0,(PATH+1)*2);
		}
		{const f=use(head);f("uSize",2.5);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(none);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
		gl.disable(gl.BLEND);gl.depthMask(true);
		gl.bindFramebuffer(gl.READ_FRAMEBUFFER,scene.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,scene.f);gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.COLOR_BUFFER_BIT,gl.NEAREST);
		// Bloom, near and wide
		gl.activeTexture(gl.TEXTURE1);gl.useProgram(blur.p);gl.uniform1i(blur.at.uTex,1);
		const pass=(from,to,x,y,cut)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,to.f);gl.viewport(0,0,to.w,to.h);gl.bindTexture(gl.TEXTURE_2D,from.t);gl.uniform2f(blur.at.uStep,x/to.w,y/to.h);gl.uniform1f(blur.at.uCut,cut);gl.drawArrays(gl.TRIANGLES,0,3)};
		pass(scene,mid[0],1,0,.62);pass(mid[0],mid[1],0,1,0);pass(mid[1],mid[2],1,0,0);pass(mid[2],mid[3],0,1,0);
		gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.useProgram(last.p);
		gl.bindTexture(gl.TEXTURE_2D,scene.t);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,mid[1].t);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,mid[3].t);
		shownIn=Math.min(1,shownIn+sec*1.1*(arrived?1:0));
		gl.uniform1i(last.at.uTex,1);gl.uniform1i(last.at.uNear,2);gl.uniform1i(last.at.uWide,3);gl.uniform1f(last.at.uTime,t);gl.uniform1f(last.at.uRush,rush);gl.uniform1f(last.at.uWords,veil.on);gl.uniform1f(last.at.uIn,ease(shownIn));gl.uniform4f(last.at.uVeil,...veil.at);
		gl.drawArrays(gl.TRIANGLES,0,3);frames++;
	}
	const veil={on:0,at:[.3,.2,.4,.25]};
	return {
		frame,loaded,
		aim(x,y){aim.x=clamp(x*2-1,-1,1);aim.y=clamp(1-y*2,-1,1);moved=performance.now()}, // 0 to 1 over the picture
		fast(on){fast=on;if(on)moved=performance.now()},
		words(on,box){veil.on+=((on?1:0)-veil.on)*.12;if(box)veil.at=box},
		ready:()=>arrived===art.length,
		lost:()=>gl.isContextLost(),
		show(){shownIn=1}, // at once, without rising from black
		rest(){drop(scene);mid.forEach(drop);scene=null;mid=[];W=H=0;canvas.width=canvas.height=1}, // out of sight for now: only the screens' pictures stay
		state:()=>({frames,scale,W,H,woken:woken.size,world:{...world}}),
		stop(){gone=true;gl.getExtension("WEBGL_lose_context")?.loseContext()}
	};
}
return Object.assign(flight,{begin});
})();
