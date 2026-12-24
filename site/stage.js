// Red Trax. Coordinates in the choreography are in a 384 x 256 contact print.
// Only the transport and the pointer move the stage. No private animation loop.
function STAGE(host,opts){
'use strict';opts=opts||{};
const canvas=document.createElement('canvas');
canvas.setAttribute('aria-hidden','true');
canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:block';
const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});
if(!gl)return null;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let dead=false;
canvas.addEventListener('webglcontextlost',event=>{
 event.preventDefault();
 if(!dead){dead=true;canvas.remove();opts.lost?.()}
});
const common=`#version 300 es
precision highp float;
precision highp int;
uniform vec4 rect,cam,mouse,hit,tone,clock4,light,ball,story,hero,extra,impulse;
uniform int family,material,motif,loose; // loose: the painting is put together from pieces that move by themselves
#define T clock4.x
#define K hit.x
#define E hit.y
#define H hit.z
#define D tone.x
#define B tone.y
#define LIFE clock4.w
const vec3 fire=vec3(1.,.165,.032),hers=vec3(.09,.27,1.); // hers: the blue of the voice in Synaesthesia
float sat(float v){return clamp(v,0.,1.);}
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float bell(vec2 v){return exp(-dot(v,v));}
float veil(vec2 v){
 return cam.w>.5 ? 1.-smoothstep(.41,.66,v.y) : smoothstep(.36,.615,v.x);
}
vec2 imageUV(vec2 v){return ((v-rect.xy)/rect.zw-.5)/cam.z+.5+cam.xy;}
vec2 screenUV(vec2 q){return rect.xy+((q-.5-cam.xy)*cam.z+.5)*rect.zw;}
// Local pivots are in contact-print pixels. Falloff begins inside each object.
// The background is never transformed with the cutout.
float pad(vec2 p,vec2 origin,vec2 size){
 return 1.-smoothstep(.55,1.,length((p-origin)/size));
}
vec2 rotateAround(vec2 v,float angle){
 float s=sin(angle),c=cos(angle);return mat2(c,s,-s,c)*v;
}
vec2 mechanics(vec2 xy){
 vec2 p=xy*vec2(384.,256.),v=vec2(0.);
 float slow=sin(T*1.63),stroke=sin(3.14159*clock4.y),flex=.43+.53*E+.36*D;
 if(motif==1){ // asphalt only, never the wheel, traffic or driver
   float road=smoothstep(83.,97.,p.y)*(1.-smoothstep(102.,109.,p.y))*
      (1.-smoothstep(64.,81.,abs(p.x-222.)));
   v.y+=road*1.65*sin(.49*p.y-clock4.y*3.14159);
 }
 if(motif==2&&loose==0)v.x+=pad(p,vec2(313,40),vec2(32,16))*slow*1.6;
 if(motif==2) v.x+=pad(p,vec2(333,113),vec2(16,26))*(.21*sin(p.y*.59+T*5.)+.61*K);
 if(motif==3||motif==30){
   float sea=motif==3?smoothstep(83.,105.,p.y):smoothstep(119.,148.,p.y);
   if(motif==3)sea*=smoothstep(0.,36.,abs(p.x-250.)+max(0.,p.y-195.)*.6);
   v+=sea*vec2(.71*sin(.52*p.y+T*2.7),1.05*sin(.089*p.x+T*1.9)+.55*cos(p.y*.65-T*3.2));
 }
 if(motif==4&&loose==0)v+=pad(p,vec2(281,149),vec2(21,22))*vec2(1.45*stroke,.9*K);
 if(motif==4)v.y+=pad(p,vec2(305,203),vec2(72,34))*sin(.13*p.x+T*1.7)*1.12;
 if(motif==5)v.y+=pad(p,vec2(349,58),vec2(28,16))*stroke*1.67;
 if(motif==5)v.x+=smoothstep(119.,179.,p.y)*1.6*sin(.065*p.x+T*2.);
 if(motif==6){ // gavel recoil and the unloaded horns
   vec2 pivot=vec2(132,166);
   float tilt=pad(p,vec2(145,137),vec2(32,34))*(.033*stroke+.08*K+.45*story.z);
   v+=rotateAround(p-pivot,tilt)-(p-pivot);
   vec2 horns[7]=vec2[7](vec2(34,164),vec2(53,70),vec2(128,52),vec2(191,36),vec2(254,55),vec2(329,73),vec2(350,168));
   for(int i=0;i<7&&loose==0;i++){
     vec2 offset=p-horns[i];
     float rad=i==1||i==5?53.:(i==3?43.:(i==2||i==4?19.:29.));
     float swell=pow(max(0.,cos(clock4.y*1.571-float(i)*.83)),5.);
     v-=offset*(1.-smoothstep(rad*.74,rad*1.34,length(offset)))*(.027*K+.079*swell);
   }
 }
 // Second response on the opposite plane of each set.
 if(motif==7)v.x+=pad(p,vec2(225,53),vec2(24,22))*2.3*sin(T*1.74+p.y*.29);
 if(motif==8&&loose==0)v.y+=pad(p,vec2(238,46),vec2(23,26))*1.28*stroke;
 if(motif==9)v.y+=pad(p,vec2(276,132),vec2(27,18))*stroke*1.2;
 if(motif==10)v.x+=pad(p,vec2(193,83),vec2(28,22))*1.16*stroke;
 if(motif==11)v.x+=pad(p,vec2(233,84),vec2(30,18))*1.42*stroke;
 if(motif==7)v.y+=pad(p,vec2(272,27),vec2(85,24))*1.6*slow;
 if(motif==8)v.x+=sin(T*3.+p.y*.05)*1.7*(pad(p,vec2(187,116),vec2(24,46))-pad(p,vec2(344,121),vec2(23,51)));
 if(motif==9)v.x+=smoothstep(144.,212.,p.y)*2.1*sin(.053*p.x-T*2.);
 if(motif==10)v.y+=pad(p,vec2(275,129),vec2(30,18))*.78*stroke;
 if(motif==11)v.x+=smoothstep(107.,182.,p.y)*sin(p.y*.08-T*2.)*2.;
 if(motif==12&&loose==0)v.y+=pad(p,vec2(363,93),vec2(22,31))*1.42*sin(T*3.);
 if(motif==13)v.x+=pad(p,vec2(234,84),vec2(17,72))*.93*slow;
 if(motif==14)v.x+=pad(p,vec2(220,103),vec2(32,16))*1.57*slow;
 if(motif==15&&loose==0)v.y+=pad(p,vec2(331,111),vec2(23,31))*.81*slow;
 if(motif==16)v.x+=pad(p,vec2(275,79),vec2(17,30))*1.72*stroke;
 if(motif==17)v.x+=pad(p,vec2(302,109),vec2(28,20))*1.51*stroke;
 if(motif==12&&loose==0)v.x+=pad(p,vec2(275,110),vec2(113,64))*sign(p.x-275.)*.83*K;
 if(motif==13)v.y+=pad(p,vec2(195,184),vec2(111,63))*1.2*slow;
 if(motif==14)v.y+=pad(p,vec2(277,122),vec2(107,23))*(.71*K+.87*slow);
 if(motif==15&&loose==0)v.x+=pad(p,vec2(292,130),vec2(29,22))*(1.35*stroke+.86*K);
 if(motif==16)v.y+=pad(p,vec2(226,74),vec2(47,39))*(3.*sin(T*2.+p.x*.1)+K);
 if(motif==17)v+=pad(p,vec2(266,104),vec2(105,65))*(p-vec2(266,104))*.021*K;
 if(motif==18&&loose==0)v.y+=pad(p,vec2(126,161),vec2(55,40))*1.32*stroke;
 if(motif==19)v.x+=pad(p,vec2(247,184),vec2(35,47))*sin(T*2.7+.66*p.y)*.86;
 if(motif==20)v.y+=pad(p,vec2(239,49),vec2(46,27))*1.07*slow;
 if(motif==21)v.x+=pad(p,vec2(327,123),vec2(26,35))*1.7*stroke;
 if(motif==22)v.y+=pad(p,vec2(271,86),vec2(39,22))*slow;
 if(motif==18&&loose==0)v.x+=pad(p,vec2(113,224),vec2(51,48))*((2.15+4.*E)*slow+1.4*K);
 if(motif==19)v.y+=pad(p,vec2(262,81),vec2(68,76))*(.72*slow+1.15*K);
 if(motif==20)v.x+=pad(p,vec2(219,153),vec2(36,25))*(1.55*sin(T*2.6)+.84*stroke);
 if(motif==21)v.x+=pad(p,vec2(189,126),vec2(44,81))*1.3*slow;
 if(motif==22)v.x+=(pad(p,vec2(190,130),vec2(25,41))-pad(p,vec2(336,130),vec2(25,41)))*1.23*stroke;
 if(motif==23||motif==25||motif==28){
   vec2 lamp=light.xy*vec2(384,256);
   vec2 arm=p-lamp-vec2(0,39);
   float tilt=pad(p,lamp,vec2(36,46))*(motif==25?.104:.026)*(slow+.33*K);
   v+=rotateAround(arm,tilt)-arm;
 }
 if(motif==23)v.y+=pad(p,vec2(188,109),vec2(37,13))*1.3*sin(.12*p.x+T);
 if(motif==24&&loose==0)v.x+=pad(p,vec2(218,161),vec2(41,17))*1.9*sin(.12*p.x+T);
 if(motif==25)v.x+=pad(p,vec2(175,106),vec2(27,86))*sin(p.y*.039+T)*2.1;
 if(motif==26)v.x+=pad(p,vec2(323,119),vec2(17,53))*1.59*slow;
 if(motif==27)v.x+=pad(p,vec2(249,109),vec2(21,27))*1.23*slow;
 if(motif==24&&loose==0)v.x+=pad(p,vec2(322,40),vec2(40,25))*slow;
 if(motif==26)v.y+=pad(p,vec2(346,153),vec2(22,16))*.94*stroke;
 if(motif==27)v.y+=pad(p,vec2(360,135),vec2(19,31))*1.33*sin(T*2.3);
 if(motif==28){
   vec2 cradle=p-vec2(307,182);
   float tilt=pad(p,vec2(314,139),vec2(68,90))*.042*sin(T*1.39);
   v+=rotateAround(cradle,tilt)-cradle;
 }
 if(motif==29)v.y+=pad(p,vec2(331,120),vec2(32,21))*1.58*stroke;
 if(motif==31)v.y+=pad(p,vec2(341,61),vec2(39,39))*1.48*stroke;
 if(motif==33&&loose==0)v.x+=pad(p,vec2(294,87),vec2(21,19))*1.8*slow;
 if(motif==29)v.x+=pad(p,vec2(264,158),vec2(19,35))*sin(T*2.7)*.56;
 if(motif==30)v.y+=pad(p,vec2(268,100),vec2(118,43))*1.35*sin(T*1.65);
 if(motif==31)v.x+=pad(p,vec2(180,164),vec2(48,44))*1.18*slow;
 if(motif==32)v+=pad(p,vec2(230,149),vec2(75,41))*vec2(-1.6,.67)*stroke;
 if(motif==33&&loose==0)v.x+=pad(p,vec2(346,92),vec2(27,105))*(1.17*slow+3.*story.x);
 return xy+v*flex*LIFE/vec2(384,256);
}

// Depth: 0 far away, about .95 right in front of us. Things past 1 are always in front.
// room has the depth of the whole picture as it is this frame, loose pieces included. deep.x: how near the travelling light is
uniform sampler2D depthMap,room;
uniform vec4 deep,grade;
// How far the picture slides at a depth, as the camera and the pointer move
vec2 slide(float z){return (cam.xy*.8+(mouse.xy-.5)*.017*mouse.z)*(z-.45)*LIFE;}
// Parallax over a softened depth: the picture stretches a few pixels beside an outline instead of tearing at it.
vec2 parallax(vec2 q){
 float soft=0.;
 for(int k=0;k<4;k++)soft+=.25*textureLod(depthMap,q+vec2(k<2?-.012:.012,(k&1)==0?-.018:.018),4.).r;
 return slide(soft)*smoothstep(ball.z,ball.z+.14,length((q-ball.xy)*vec2(1.5,1.)));
}
`;
const quad=common+`
out vec2 uv;
void main(){
 vec2 a=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 uv=vec2(a.x,1.-a.y); gl_Position=vec4(2.*a-1.,0.,1.);
}`;
const paint=common+`
in vec2 uv;
out vec4 frag;
uniform sampler2D art,oldArt,disc,front;
uniform vec4 blend,spin;
// deep.z: how many blocks wide the picture is, like a web video that hasn't loaded, 0 when it is sharp
vec4 pixel(vec2 at){
 return deep.z>0.?textureLod(art,at,log2(float(textureSize(art,0).x)/deep.z)):texture(art,at);
}
float noise(vec2 p){
 vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);
}
 // The big wheel is a part of its own (parts/): it turns behind the head and the chain, a push on every beat.
 // When a drop hits it breaks loose. spin: angle, how far it turns within one frame, how far it jumps on its axle
vec3 wheel(vec3 col,vec2 q){
   vec2 at=q*vec2(1536.,1024.)-vec2(1063.,189.),local=rotateAround(at-spin.zw,-.167)/vec2(175.5,255.);
   float free=1.-texture(front,q).r;
   if(length(local)<1.02&&free>.001){
     vec4 iron=vec4(0.);
     float rightA=0.,leftA=0.;
     int n=spin.y>.02?7:1;
     for(int i=0;i<n;i++){
       float turn=spin.x-spin.y*float(i)/float(n);
       iron+=texture(disc,rotateAround(local,-turn)*.5+.5);
       rightA+=texture(disc,rotateAround(local+vec2(.022,.016),-turn)*.5+.5).a;
       leftA+=texture(disc,rotateAround(local-vec2(.016,.014),-turn)*.5+.5).a;
     }
     iron/=float(n);rightA/=float(n);leftA/=float(n);
     float cover=iron.a*step(length(local),1.)*free;
     // The furnace lights its right and lower edges, the windows its upper left. The light stays put while the iron turns.
     vec3 metal=iron.rgb*(vec3(1.05,.8,.72)*(.8+.35*max(0.,-local.x-local.y*.5))+vec3(.75,.16,.05)*max(0.,local.y*.6+local.x*.5));
     metal+=vec3(1.,.27,.07)*iron.a*(1.-rightA)*(.34+.3*K)+vec3(.42,.3,.2)*iron.a*(1.-leftA)*.4;
     col=mix(col,metal,cover);
   }
   // Loose, it grinds against its frame and throws sparks
   float wild=min(1.,spin.y*7.);
   if(wild>.02&&abs(at.x)<420.&&at.y>-160.&&at.y<330.){
     vec3 hot=vec3(0.);
     for(int i=0;i<24;i++){
       float id=floor(T*26.)-float(i),age=(T*26.-floor(T*26.)+float(i))/26.;
       vec2 r=vec2(hash(vec2(id,3.7)),hash(vec2(id,9.1)));
       if(r.y>wild)continue;
       float a=mix(-3.05,-1.75,r.x),v=mix(210.,430.,hash(vec2(id,5.3)));
       vec2 dir=vec2(cos(a),sin(a))*v,pos=vec2(-158.,128.)+dir*age+vec2(0.,520.)*age*age,go=normalize(dir+vec2(0.,1040.)*age);
       vec2 e=at-pos;float along=dot(e,go),side=dot(e,vec2(-go.y,go.x));
       hot+=vec3(1.,.52,.16)*(exp(-side*side*.3)*exp(-along*along*.012)+.1*exp(-dot(e,e)*.012))*(1.-smoothstep(.35,.85,age))*(.6+.6*r.x);
     }
     col+=hot*1.7*wild*(1.-texture(front,q).g);
   }
   return col;
}
void main(){
 vec3 black=vec3(.032,.015,.017);
 float edge=veil(uv);
 if(edge<.001){frag=blend.x<1.?vec4(texture(oldArt,vec2(uv.x,1.-uv.y)).rgb,1.):vec4(black,1);return;}
 vec2 q=imageUV(uv),m=imageUV(mouse.xy),ar=vec2(1.5,1);
 if(deep.z>0.){vec2 n=vec2(deep.z,deep.z/1.5);q=(floor(q*n)+.5)/n;}
 if(extra.w<0.){vec3 rest=pixel(q).rgb;if(motif==0&&extra.x>.5)rest=wheel(rest,q);frag=vec4(mix(black,rest,edge),1.);return;}
 vec2 md=(q-m)*ar;
 float hand=bell(md*5.)*mouse.z;
 vec3 map=deep.z>0.?textureLod(depthMap,q,2.).rgb:texture(depthMap,q).rgb;
 vec3 raw=pixel(q).rgb;
 float luma=dot(raw,vec3(.32,.54,.14));
 if(extra.x<.5)map=vec3(.25+.55*luma,luma*luma,material==1?smoothstep(.35,.68,q.y):luma*.18);
 if(family==7||blend.w>0.){float now=deep.z>0.?textureLod(room,q,0.).r:texture(room,q).r;map.gb*=1.-(family==7?1.:min(1.,blend.w))*max(smoothstep(.04,.12,abs(now-map.r)),blend.w-1.);map.r=now;} // nothing behind a loose piece shines through it
 map.gb*=1.-deep.w; // deep.w: 1 where everything the light knows is under sheets
 float d=map.r,g=map.g,f=map.b;
 vec2 normal=deep.z>0.?vec2(0.):vec2(dFdx(d),dFdy(d))*grade.xy;
 vec3 N=normalize(vec3(-normal*.038,1.));
 vec2 par=parallax(q);
 q=mechanics(q);
 float water=float(material==1);
 f*=mix(1.,smoothstep(.37,.43,q.y),water); // the sky keeps still, only the sea ripples
 float w=sin(133.*q.y+T*2.+3.*sin(18.*q.x+T));
 float haze=noise(q*vec2(33.,18.)+vec2(.41*T,T*1.45))-.5;
 float wave=sin(length(md*vec2(1.,3.))*125.-extra.y*6.)*hand*smoothstep(.5,.6,q.y);
 q+=par+LIFE*(f*(mix(vec2(haze*.009,sin(q.x*62.+T)*.002),vec2(w*.005,w*.0017),water)+md.yx*vec2(-.15,.15)*hand)+md*wave*.042*water);
 vec2 from=(q-hero.xy)*ar;
 float dist=length(from);
 float push=bell(from*6.);
 float lamp=bell((q-light.xy)/light.zw);
 float split=hit.w*(.0009+.002*D)*(family==1?2.4:1.);
 // 1 where nothing stands between us and the light, 0 where something hides it. What hides it only gets a lit edge
 float open=1.-smoothstep(deep.x-.02,deep.x+.06,(deep.z>0.?textureLod(room,q,0.):texture(room,q)).r);
 vec3 col=pixel(q).rgb;
 if(split>.00008){
   col.r=pixel(q+vec2(split,split*.3)).r;
   col.b=pixel(q-vec2(split,0)).b;
   if(family==1)col=mix(col,floor(col*8.+.5)/8.,hit.w*.46);
 }
 if(motif==0&&extra.x>.5)col=wheel(col,q);
 // The press wheel in the archive
 if(motif==32&&loose==0){
   vec2 px=q*vec2(384.,256.),center=vec2(197.,42.),radius=vec2(18.,27.),local=(px-center)/radius;
   float cut=1.-smoothstep(.80,.98,length(local));
   vec2 spin=center+rotateAround(local,-clock4.y*.245)*radius;
   col=mix(col,pixel(spin/vec2(384.,256.)).rgb,cut*LIFE);
 }
 if(motif==1){
   vec2 px=q*vec2(384.,256.);
   float brake=bell((px-vec2(220.,81.))/vec2(89.,6.))*smoothstep(.34,.74,col.r-col.g);
   col+=vec3(1.,.145,.04)*brake*hit.w;
   float road=smoothstep(82.,86.,px.y)*(1.-smoothstep(102.,108.,px.y));
   float roll=fract(clock4.y*.5);
   for(int i=0;i<2;i++){
     float side=i==0?-1.:1.;
     vec2 dash=vec2(222.+side*26.*(1.+roll),83.+22.*roll);
     col+=vec3(1.,.66,.35)*bell((px-dash)/vec2(1.05,3.8))*road*.56*LIFE;
   }
   float lampRun=fract(clock4.y*.5);
   col+=vec3(1.,.68,.37)*bell((px-vec2(303.+41.*lampRun,64.+15.*lampRun))/vec2(7.,2.))*sin(lampRun*3.14159)*LIFE;
 }
 if(motif==2){
   float scan=fract(T*.48);
   col+=vec3(.69,.17,.045)*bell((q-vec2(.862,.34+.21*scan))*vec2(29,93))*LIFE;
 }
 if(motif==3)col+=vec3(1.,.75,.43)*bell((q-vec2(.844,.45))*vec2(18.,6.))*w*.24*LIFE;
 // Short multiscale gather around emissive pigment. The map is linear data.
 vec3 bloom=vec3(0);
 for(int i=0;i<8;i++){
   float k=float(i);
   vec2 o=vec2(cos(k*2.4),sin(k*2.4))*(.003+k*.0037);
   vec3 c=pixel(q+o).rgb;
   bloom+=c*c*c;
 }
 vec3 warm=mix(vec3(1.,.45,.17),vec3(1.,.16,.024),D*.64+B*.26);
 vec2 ld=mix(-from,-md,hand);
 float diffuse=max(0.,dot(N,normalize(vec3(ld,.17))));
 float rim=1.-N.z;
 // Dust shafts diverge from the local illuminant and follow the moving thread.
 vec2 ray=q-light.xy;
 float shaft=0.;
 if(ray.y>0.){
   float a=ray.x/(ray.y+.12);
   shaft=pow(.5+.5*sin(a*22.+T*.39+hero.x*2.+2.*sin(9.*a+T*.21)),4.)
        *exp(-abs(a)*1.45-ray.y*3.)*smoothstep(.0,.08,ray.y);
 }
 float sweep=exp(-abs(q.x-hero.x+.27*(q.y-hero.y))*19.);
 float heat=(.5+.5*sin(T*2.1+q.y*11.))*.3+.7;
 col*=.83+LIFE*(.085*E+.106*hit.w);
 col+=bloom*.024*(.55+E+.7*D+hand);
 col+=warm*(g*(.06+.23*hit.w+.14*heat+.32*push)+lamp*(.028+.09*hit.w+.08*E)+shaft*(.12+.27*E+.19*D))*LIFE;
 vec3 before=col;
 col+=warm*((.04+g*.2+diffuse*.22+rim*.27)*(push*hero.z*open+sweep*(.22+.35*D))+rim*.5*push*hero.z*(1.-open))*LIFE;
 col+=vec3(1.,.59,.31)*hand*(.08+.31*diffuse+.23*rim+.16*g);
 col+=fire*exp(-abs(dist-impulse.x*.64)*110.)*LIFE*impulse.y*(.14+.45*rim)*mix(.35,1.,open);
 col+=warm*water*wave*.18;
 // Analytic lacquer sphere. No extra head is painted in empty collars.
 vec2 h=(q-ball.xy)*ar/max(ball.z,.001);
 float r=dot(h,h);
 if(r<1.&&ball.z>0.){
   vec3 n=vec3(h,sqrt(1.-r));
   vec2 to=mix(hero.xy,m,mouse.z)-ball.xy;
   vec3 L=normalize(vec3(to*ar*2.8+vec2(.09,-.24),.32));
   float spec=max(dot(n,normalize(L+vec3(0,0,1))),0.);
   col+=vec3(1.,.69,.44)*(pow(spec,94.)*.54+pow(spec,14.)*.115)*(.45+.55*E+mouse.z)*LIFE;
   col+=fire*pow(r,12.)*max(dot(n,L),0.)*.65*LIFE;
 }
 if(material==17)col*=1.-.4*smoothstep(.57,.61,q.x+.18*sin(5.*q.y+T))*(1.-q.y);
 // Long-exposure core with anamorphic scatter. Move the air before the impact.
 vec2 lens=from*vec2(1.,1.+.22*float(family));
 float flare=bell(lens*vec2(7.,260.))*.52+bell(lens*vec2(64.,18.))*.38;
 col+=(fire*bell(lens*16.)*.64+vec3(1.,.72,.38)*(flare+bell(lens*82.)))*LIFE*hero.z*open*(family==4?.43:family==6?.55:1.);
 // Material reactions. story.x is a local lyric envelope, story.y its progress.
 if(material==2){
   float streak=abs(abs(q.x-.58)-(.255-q.y)*.87);
   col+=warm*exp(-streak*152.)*step(q.y,.255)*(.2+.46*story.x)*(.5+.5*cos(q.y*73.-T*3.))*LIFE;
 }
 if(material==1){
   float ring=abs(length((q-hero.xy)*vec2(1.,4.))-fract(clock4.y*.25)*.21);
   col+=vec3(1.,.7,.45)*exp(-ring*155.)*smoothstep(.42,.65,q.y)*(.24+.54*story.x)*LIFE;
 }
 if(material==3)col+=fire*bell((q-vec2(.864,.447))*vec2(24,7))*(.5+.5*sin(195.*q.y-T*4.))*.32*LIFE;
 if(material==1&&family==0){
   for(int i=0;i<5;i++){
     vec2 stone=vec2[5](vec2(.40,.88),vec2(.599,.77),vec2(.706,.65),vec2(.78,.575),vec2(.83,.51))[i];
     float arrival=story.x*exp(-abs(story.y*5.8-float(i)-.6)*2.1);
     float reach=bell((q-stone)*vec2(9.+float(i),70.));
     col+=vec3(1.,.72,.36)*reach*(arrival+.32*push)*LIFE;
   }
 }
 
 // Bids propagate outwards in the hand-printed ink. Ripples hit the next horn.
 if(family==1){
   float dots=.5+.5*cos(q.x*890.)*cos(q.y*590.);
   col*=1.-dots*.19*(K+story.x)*LIFE;
   float pressure=0.;
   for(int i=0;i<3;i++){
     vec2 hub=i==0?vec2(.5,.15):(i==1?vec2(.143,.27):vec2(.86,.27));
     if(material==5)hub=vec2(.71,.104);
     if(material==6)hub=i==1?vec2(.613,.174):vec2(.817,.174);
     if(material==7)hub=vec2(.732,.51);
     vec2 z=(q-hub)*ar;
     if(material==5)z.y*=4.2;
     float v=fract(clock4.y*.25+float(i)*.328);
     float radius=(material==5?.235:.125)+v*.41;
     pressure+=exp(-abs(length(z)-radius)*242.)*(1.-v);
   }
   if(material>=4&&material<=7)col+=vec3(1.,.51,.21)*pressure*(.23+.82*story.x+.5*D)*LIFE;
 }
 if(material==8||material==12){
   float splitPhase=story.x*3.14159;
   float amp=.009+.018*E+.022*D+.019*story.x;
   float axis=material==8?.716:.704;
   for(int i=0;i<2;i++){
     float z=q.y*36.-T*3.3+float(i)*splitPhase;
     float y=axis+amp*(sin(z)+.39*sin(z*1.52))*sin(3.14159*q.y);
     col+=vec3(1.,.34+.3*float(i),.18)*exp(-abs(q.x-y)*415.)*(.22+.61*story.x)*LIFE;
   }
 }
 if(material==9){
   vec2 mouth=vec2(.701,.32);
   float v=fract(clock4.y*.5);
   float sound=abs(length((q-mouth)*ar)-v*.24);
   col+=warm*exp(-sound*181.)*(1.-v)*(.32+.68*story.x)*LIFE;
 }
 if(material==10){
   float pathLength=length((q-vec2(.684,.41))*vec2(1.,2.23));
   float r=fract(pathLength*8.-clock4.y*.25);
   col+=fire*exp(-abs(r-.5)*18.)*(.26+story.x+D)*LIFE;
 }
 if(material==11)col*=1.-story.x*.71*smoothstep(.57,.72,q.x)*smoothstep(.26,.46,q.y);

 
 // A telephone connection that gradually eliminates the other participant.
 if(material==13){
   float agree=smoothstep(.29,.57,story.y)*story.x;
   float x=sat((q.x-.514)/.38);
   for(int i=0;i<2;i++){
     float side=i==0?-1.:1.;
     float y=.45+(1.-agree)*side*.068+.06*sin(28.*x-T*4.+(1.-agree)*side*1.57)*sin(3.14159*x);
     col+=vec3(1.,.51,.34)*exp(-abs(q.y-y)*285.)*sin(x*3.14159)*(.51+story.x)*LIFE;
   }
 }
 if(material==14){
   float traceX=.52+.19*smoothstep(.0,.48,abs(q.y-.41))+.12*story.y;
   float ink=exp(-430.*abs(q.x-traceX-.022*sin(26.*q.y)));
   col+=fire*ink*story.x*LIFE;
 }
 if(material==16||material==22){
   vec2 z=material==16?q-vec2(.676,.423):q-vec2(.918,.53);
   float trail=exp(-abs(z.x+.024*sin(z.y*27.+T*1.35))*112.);
   col+=vec3(.67,.47,.35)*trail*smoothstep(-.28,-.02,z.y)*step(z.y,0.)*(.23+story.x*.48)*LIFE;
 }
 if(material==18){
   // Bedtime stars switch on in the order the son finds the words.
   vec2 stars[7]=vec2[7](vec2(271,11),vec2(292,23),vec2(317,17),vec2(341,16),vec2(335,46),vec2(363,32),vec2(375,6));
   for(int i=0;i<7;i++){
     vec2 v=q*vec2(384.,256.)-stars[i];
     float on=smoothstep(float(i)*1.48,float(i)*1.48+.92,story.z);
     col+=vec3(1.,.62,.26)*on*(.43*bell(v/9.)+bell(v/2.1));
   }
   col+=vec3(1.,.49,.12)*bell((q-vec2(.805,.535))*vec2(7.,14.))*(.3+.22*story.x)*LIFE;
   col+=vec3(.39,.17,.04)*lamp;
 }
 if(material==19){
   vec2 pins[7]=vec2[7](vec2(194,51),vec2(341,44),vec2(179,107),vec2(344,128),vec2(172,177),vec2(316,201),vec2(266,72));
   vec2 pt=q*vec2(384.,256.);
   for(int i=0;i<6;i++){
     vec2 a=pins[i],v=pins[i+1]-a;
     float k=sat(dot(pt-a,v)/dot(v,v)),tight=smoothstep(.0,.33,story.y-float(i)*.089);
     float wire=length(pt-a-v*k-vec2(0.,(1.-tight)*17.*sin(k*3.14159)));
     col+=vec3(1.,.049,.016)*exp(-wire*1.54)*(.12+story.x*tight)*LIFE;
   }
 }
 if(material==20){
   float wide=story.x*smoothstep(.0,.57,story.y);
   float spill=smoothstep(.53,.68,q.y)*smoothstep(.0,.1,q.x-.72+max(0.,q.y-.6)*wide*1.56);
   col+=fire*(spill*.44+bell((q-vec2(.78,.55))*vec2(5.,4.))*.66)*wide*(loose==1?.22:1.)*LIFE;
 }
 if(material==21)col+=vec3(1.,.79,.44)*bell((q-vec2(.79+.12*story.y,.43-.074*story.y))*vec2(20.,27.))*story.x*LIFE;

 if(family==6){vec3 add=max(col-before,vec3(0));col=before+mix(add,dot(add,vec3(.5,.35,.15))*1.5*hers,deep.y);} // the light that travels is hers
 if(deep.z>0.){float top=max(col.r,max(col.g,col.b));col*=mix(1.,floor(top*14.+.5)/14./max(top,.001),.7);} // and in few shades
 float grey=dot(col,vec3(.33,.51,.16));
 col=mix(col,grey*vec3(.84,.9,1.03),tone.z*.27);
 if(family!=6)col*=vec3(1.+D*.19+B*.085,1.-B*.07,1.-.21*D);
 col+=fire*(.075*D+.052*B)*(.34+g+rim);
 if(motif==3||motif==5||motif==9){
   float hot=smoothstep(.72,1.23,col.g);
   col.b=mix(col.b,max(col.b,col.g*.81),hot);
 }
 col*=grade.z;
 if(material==15&&extra.w>=0.){
   float time=story.z,release=story.y;
   float x=sat((q.x-.515)/.401);
   float age=time+1.94-x*4.4;
   float z=mod(x*4.4,.86);
   float rhythm=.093*exp(-abs(z-.41)*58.)-.043*exp(-abs(z-.49)*47.);
   float traceY=.49-step(x,.44)*rhythm;
   float trace=exp(-abs(q.y-traceY)*368.)*smoothstep(.0,.08,age)*(1.-smoothstep(.14,1.98,age));
   col+=vec3(1.,.18,.08)*trace*step(.515,q.x)*step(q.x,.916);
   float sweep=bell((q-vec2(.835,.1+.53*smoothstep(.0,1.42,release)))*vec2(3.,4.4));
   col+=warm*sweep*smoothstep(.0,.62,release)*(1.-smoothstep(1.42,2.4,release))*.3;
 }
 float keep=0.;
 if(blend.x<1.){
   float torn=noise(q*vec2(26.,38.))*.074+noise(q*5.)*.18;
   float radius=length((q-blend.yz)*ar);
   float boundary=radius*.56+torn-.15*d;
   if(family==1)boundary=.83*(1.-q.x)+torn+.034*hash(vec2(floor(q.y*70.),0));
   if(family==2||family==4)boundary=.7*(1.-q.y)+.11*sin(q.x*9.)+torn;
   float e=boundary-mix(-.27,1.63,blend.x);
   keep=smoothstep(-.075,.075,e);
   col+=warm*exp(-abs(e)*49.)*(.46+.33*g);
 }
 float grain=hash(gl_FragCoord.xy+floor(T*15.)*step(.01,LIFE))-.5;
 col+=grain*.031;
 // Soft shoulder keeps the whites in the paper and the sunrise distinct.
 vec3 shoulder=max(col-.77,vec3(0));
 col=min(col,vec3(.77))+.23*(1.-exp(-shoulder*4.35));
 col*=1.-.13*dot(q-.5,q-.5);
 vec3 seen=mix(black,col,edge*grade.w);
 if(keep>0.)seen=mix(seen,texture(oldArt,vec2(uv.x,1.-uv.y)).rgb+warm*exp(-((keep-.5)*(keep-.5)*9.))*.2*edge,keep);
 frag=vec4(seen,1.);
}`;
// The same sampled spine drives the moving lamp, filaments, and ballistic wakes.
// Each instance is a long ribbon or a tapered quad. No per-particle CPU uploads.
const trail=common+`
uniform highp sampler2D spine;
uniform int mode;
uniform vec4 field,history[12];
out vec4 color;
out vec2 local;
out vec2 shift; // how far the painting itself has moved here
out float near;
flat out int kind;
vec2 point(float v){
 float j=sat(v)*254.;
 return mix(texelFetch(spine,ivec2(int(j),0),0).xy,texelFetch(spine,ivec2(int(j)+1,0),0).xy,fract(j));
}
// How near the light's route is there. For a moment in the lyrics it comes to the front
float nearAt(float v){
 float j=sat(v)*254.;
 return mix(mix(texelFetch(spine,ivec2(int(j),0),0).z,texelFetch(spine,ivec2(int(j)+1,0),0).z,fract(j)),1.1,story.x);
}
float seed(float i){return hash(vec2(i+3.1,17.87));}
void main(){
 float i=float(gl_InstanceID),a=seed(i),b=seed(i+4591.),c=seed(i+9282.),d=seed(i+19152.);
 float side=float(gl_VertexID%2)*2.-1.,stepN=float(gl_VertexID/2);
 float phase=hero.w,amp=field.x;
 vec2 pos,dir=vec2(1,0);
 float fade=-1.,power=1.,size=.001,lengthQ=.001;
 float z=2.; // in front of everything
 vec2 base=vec2(-1.); // what a spark flies off from
 vec3 tint=mix(vec3(1.,.11,.025),vec3(1.,.82,.48),b*b);
 if(family==2)tint=mix(vec3(1.,.32,.22),vec3(1.,.91,.73),b);
 if(family==4)tint=mix(vec3(1.,.35,.095),vec3(1.,.83,.47),b);
 if(family==5)tint=mix(vec3(1.,.035,.013),vec3(1.,.45,.19),b*b);
 if(family==6)tint=mix(mix(vec3(1.,.4,.14),vec3(1.,.8,.5),b),mix(hers,vec3(.35,.55,1.),b*b),deep.y);
 local=vec2(stepN*2.-1.,side);
 kind=mode;
 if(mode==7){
   // A continuous thread tied to the props. Tension replaces curved slack on a drop.
   float v=stepN/160.;
   float end=material==14?clamp(story.y*1.65,0.,1.):1.;
   pos=point(v*end);z=nearAt(v*end)+.05;
   dir=normalize(point(v*end+.003)-point(v*end-.003)+vec2(.0001));
   vec2 normal=vec2(-dir.y,dir.x);
   float slack=(1.-D)*(1.-story.x);
   float sway=sin(18.85*v)*.014*slack*sin(T*1.2+v*3.);
   pos+=normal*(sway+side*(i<.5?.0021:.005)*field.y);
   power=(i<.5?.86:.22)*(.83+K*.46+D*.31);
   tint=vec3(1.,.019,.008);
   if(material==14){tint=vec3(1.,.11,.03);power*=story.x*3.1;}
   local.x=0.;
 }else if(mode<2){
   float v=mode==0?stepN/160.:a;
   float path=abs(phase-field.w*v*(.59+E*.18));
   path=1.-abs(1.-path);
   float vis=1.-smoothstep(.72,1.,v);
   float angle=v*12.+a*6.28-T*(.92+c);
   float lane=(floor(b*5.)-2.)*.43+.12*(c-.5);
   pos=point(path);
   dir=normalize((point(path+.006)-point(path-.006))*vec2(1.5,1)+vec2(.0001));
   vec2 perp=vec2(-dir.y,dir.x);
   float bend=sin(angle+lane*2.)*cos(angle*.53+lane)*.065*amp;
   if(family==2)bend=.018*sin(v*32.+lane*5.+T*2.);
   if(family==4)bend=.053*sin(v*7.+T+lane);
   if(family==5)bend*=.11;
   if(family==3)bend+=.045*sin(v*13.+T*1.86+lane*.32)*sin(v*3.14);
   if(family==1)bend*=.34;
   // Where faces, cloth and quiet rooms are, the tail stays on its line: loose strands look like scratches there
   float tidy=family>=2||material==3?.2:1.;
   bend*=tidy;
   float width=(.008+v*.061)*(.58+E+D*.6)*tidy;
   pos+=perp*(bend+lane*width+sin(28.*path+T*1.6+c*5.)*width*.36)*smoothstep(0.,.26,v);
   // The wake winds round the route: half of every turn is further away
   z=nearAt(path)+cos(angle+lane*2.)*(.03+.3*v)*smoothstep(0.,.2,v);
   if(mode==0){
     size=(.00054+.00098*c+.00032*K)*field.y;
     pos+=perp*side*size;
     power=vis*(1.-v*.73)*(.24+.54*c)*(tidy<1.?.34:1.);
     local.x=0.;
   }else{
     pos+=vec2(sin(angle),cos(2.*angle))*(d-.45)*v*(.09+.13*D)*tidy;
     if(family==4)pos+=vec2(.042*sin(T+29.*c),-.16*c)*v;
     power=vis*(1.-v)*(.35+.56*d)*(.68+.32*sin(4.*T+37.*c)+H*.5)*(tidy<1.?.3:1.);
     size=(.00048+.0019*c*c)*field.y;
     lengthQ=size*(1.2+6.*d*d+K*4.);
     if(b>.987){size*=3.;lengthQ*=3.;power*=.61;}
     if(d>.992){
       float glint=pow(.5+.5*cos(T*2.7+a*62.),7.);
       lengthQ+=glint*.029;size+=glint*.0016;power+=vis*glint*.65;
       dir=vec2(1.,.04);
     }
   }
 }else if(mode==2){
   // Energy thrown off the moving contact. Drag, release and gravity vary per spark.
   float age=fract(impulse.z*.25+d*.12);
   if(d<.32)age=sat(impulse.w*(1.16+.63*b)+d*.18);
   float ang=6.283*a;
   dir=vec2(cos(ang),sin(ang));
   float reach=(1.-pow(1.-age,2.+b*4.))*(.1+.36*c)*(.42+E*.66+D*.72+K*.11);
   pos=point(1.-abs(1.-abs(phase-age*.23*field.w)))+dir*reach*vec2(.74,1.);
   pos.y+=age*age*(family==4?-.24:.27);
   base=point(phase);z=nearAt(phase);
   // Reserve free radial expansion for the downbeat. Else use the material.
   if(impulse.y<.56||tone.w<.5){
     vec2 origin=point(phase);
     if(motif==0){
       age=fract(impulse.z*.25+c*5.3+b*2.1);fade=(1.-age)*.6;
       float arc=-2.35+b*.7; // where the chain runs over the small gear
       vec2 rim=vec2(.894,.269)+vec2(.065,.098)*vec2(cos(arc),sin(arc));
       dir=normalize(vec2(-sin(arc)+a*.3-.1,cos(arc)-.1*b));
       pos=rim+dir*reach*.65+vec2(0.,.3*age*age);base=rim;
     }else if(motif==1){
       dir=normalize(vec2((a-.5)*2.,.35+b*.4));
       pos=vec2(.58,.255)+dir*reach*.49;base=vec2(.58,.255);
     }else if(motif==2||motif==10){
       // What was his head is drawn out of the collar and into the screen. The kid's bids rise from the laptop to the giant.
       vec2 src=motif==2?vec2(.556,.385):vec2(.748,.495),end=motif==2?vec2(.862,.385):vec2(.722,.225);
       age=fract(impulse.z*.125+c*7.3+b*3.1); // a stream, not a puff
       float u=age*age*(3.-2.*age),bow=motif==2?.07+.17*b:.012;
       vec2 loose=vec2(cos(ang),sin(ang))*(.006+.03*c)*(1.-.7*u);
       pos=mix(src,end,u)-vec2(0.,bow*4.*u*(1.-u))+loose+vec2(motif==10?.035*sin(5.*u+a*6.3)*u:0.,0.);
       z=mix(motif==2?.6:1.,motif==2?.72:.8,u);
       dir=normalize((end-src-vec2(0.,bow*4.*(1.-2.*u)))*vec2(1.5,1.));
       fade=4.*u*(1.-u)*(motif==2?1.:(b>.62?0.:.26));
     }else if(motif==4||motif==20||motif==32){
       dir=normalize(vec2(a-.63,-.25-b));
       vec2 contact=motif==4?vec2(.757,.641):(motif==20?vec2(.574,.606):vec2(.79,.43));
       pos=contact+dir*reach*.27+vec2(0.,age*age*.09);base=contact;
     }else if(motif==5||motif==9){
       dir=normalize(vec2(.43*(a-.5),-1.));
       pos=vec2(.72+.48*(b-.5),motif==5?.5:.84)+dir*reach;
     }else if(motif==6||motif==17){
       float k=floor(7.*a);
       float arc=3.45+k*.47;
       dir=vec2(cos(arc),sin(arc));
       pos=(motif==6?vec2(.5,.63):vec2(.68,.4))+dir*vec2(.88,motif==6?1.:.38)*(.19+reach);z=motif==6?.14+.9*c:z;
     }else if(motif==12||motif==16||motif==19){
       float signX=motif==12?sign(a-.5):-1.;
       dir=normalize(vec2(signX,(b-.5)*.81));
       vec2 vent=motif==12?vec2(.72+.22*signX,.404):(motif==16?vec2(.69,.33):vec2(.63,.3));
       pos=vent+dir*reach*.66;
     }else if(motif==14||motif==15||motif==22||motif==31){
       pos=point(fract(phase+age*.25+b*.11))+vec2(sin(ang),cos(ang))*reach*.1;
     }else if(material==1){
       if(a<.7&&motif==3){
         // The sun glitters on the water: every glint has its place, wider apart the nearer it is, and twinkles
         float v=b*b,tw=fract(T*(.35+.4*d)+c*9.7);
         pos=vec2(.845+(fract(a*91.7)-.5)*(.035+.2*v)*(.6+.4*sin(b*40.)),.385+.6*v);
         dir=vec2(1.,0.);
         age=.55-.3*v;z=-1.;
         fade=pow(sin(tw*3.14159),6.)*(.55+1.3*H+.5*K)*smoothstep(.0,.03,v+.02);
       }else{
         // Drops jump where the light touches the water
         age=fract(impulse.z*.25+c*5.3+b*2.1);
         vec2 leap=vec2((fract(a*57.3)-.5)*.09,-.05-.11*c)*(.6+.5*E+.5*D);
         pos=origin+leap*age*vec2(1.6,2.2)+vec2(0.,.3*age*age);
         dir=normalize((leap*vec2(1.6,2.2)+vec2(0.,.6*age))*vec2(1.5,1.)+vec2(.0001));
         fade=(1.-age)*.7*smoothstep(.45,.52,origin.y)*step(pos.y,1.2);
       }
     }else if(family==4||family==1||family==5){
       dir=normalize(vec2((a-.5)*.83,1.));
       pos=mix(origin,light.xy,.59)+dir*reach;
     }else{
       vec2 slope=point(phase+.02)-point(phase-.02);
       dir=normalize(slope+vec2(.001,.0)+vec2(a-.5,b-.5)*.085);
       pos=origin-dir*reach*.66;
     }
   }
   size=(.00053+.0021*b*b)*field.y; lengthQ=size*(1.4+12.*(1.-age)*c);
   power=(1.-age)*(.23+b*.85)*(.32+D*1.3+impulse.y*1.45+K*.56)*smoothstep(.0,.11,age);
   if(fade>=0.)power*=fade/max(.25,1.-age);
   // Sparks start on the thing they fly off from, and half of them fly away from us
   if(z>-.5&&base.x>=0.)z=max(z,texture(room,base).r+.05)+(fract(a*37.3+c*11.9)-.55)*reach*2.4;
   else if(z<-.5)z=texture(room,vec2(.06,pos.y)).r+.07; // glitter lies on the water, behind whoever stands in it
 }else if(mode==3){
   // Different focal planes drift against the moving camera.
   pos=fract(vec2(a+T*(c-.4)*.009,b-T*(.004+d*.025)));
   pos.x+=sin(7.*pos.y+T*.6+c*20.)*.024;
   size=(.00065+.0021*c*c)*field.y;
   lengthQ=size;
   if(d>.96){size*=5.;lengthQ=size;power=.24;}
   power*=.12+.32*b+.17*sin(a*79.+T*2.);
   power*=.45+.65*E;
   // From the far wall to right before our eyes. The biggest and softest are the nearest
   z=lengthQ>.007*field.y?1.15+.5*b:.06+1.3*fract(b*7.31+d*3.7);
   pos+=(pos-.5)*(z-.45)*(cam.z-1.)*.8;
  }else if(mode==6){
   float v=impulse.x;
   float x=hero.x-(.77+a*1.14)*v;
   pos=vec2(x,hero.y+(.05+.49*v)*(b-.5)+.095*sin(7.*x+T+c));
   dir=normalize(vec2(1.,(b-.5)*.3));
   size=.00084*field.y;lengthQ=size*(5.+12.*c);
   power=sin(v*3.14159)*(.14+.58*d);z=.25+1.1*c;
 }else{
   vec4 state=history[gl_InstanceID%12];
   float age=state.w;
   dir=vec2(sin(a*6.28),cos(a*6.28));
   pos=imageUV(state.xy)+dir*age*(.014+.14*c)*vec2(.67,1.);
   pos.y-=age*age*.05;
   size=(.00065+.002*b)*field.y;lengthQ=size*(1.+3.*c);
   power=state.z*(1.-age)*(.48+.42*b);
 }
 // The painting's own movement at this spot, and the particle's, which depends on how near it is
 shift=mechanics(pos)-pos+parallax(pos);near=z;
 if(z<1.9)pos-=slide(min(z,1.6));
 vec2 delta=pos-imageUV(mouse.xy);
 float attraction=mouse.z*bell(delta*5.);
 pos+=vec2(-delta.y,delta.x)*attraction*(.5+.32*sin(extra.y*3.+d*4.));
 power+=attraction*.22;
 // Concentrated contact points need fewer sparks per pixel than open air.
 if(mode==2&&(motif==4||motif==20||motif==32)){
   power*=.18;
   if(c>.45)power=0.;
 }
 if(motif==20&&mode!=7)power*=.36;
 if(mode==2&&(motif==12||motif==16||motif==19))power=0.;
 if(mode==2&&motif==13)power*=.25;
 if(mode==2&&motif==1)power*=.62;
 if(mode==2&&family==4)power*=.41;
 if(motif==28)tint=vec3(1.,.68,.17);
 if(family==5&&mode==2)power*=.43;
 if(family==4&&mode!=0){lengthQ=size;size*=1.35;}
 if(family==6&&mode!=0)power*=.3; // a voice, not an explosion
 if(family==2&&mode==2)power*=.28;
 if(family==2&&mode==0)power*=1.85;
 // Nearer is bigger and brighter
 if(z<1.9){float scale=.62+.5*z;size*=scale;lengthQ*=scale;power*=.72+.33*z;}
 if(mode!=0&&mode!=7){
   if(mode==2&&((family==1&&d>.84)||(family==5&&d>.966))){
     float fold=cos(2.*T+b*13.+local.x*.33);
     power*=.52+.46*abs(fold);
     float turn=sin(a*35.+T*1.5);
     pos.y+=.037*turn;
     tint=mix(vec3(.71,.064,.023),vec3(1.,.81,.57),.5+.5*fold);
     dir=vec2(sin(T+a*12.),cos(T+a*12.));
     size*=4.65;lengthQ=size*2.15;size*=.12+.88*abs(fold);kind=5;
   }
   pos+=(dir*lengthQ*local.x+vec2(-dir.y,dir.x)*size*side)*vec2(.667,1.);
 }
 vec2 v=screenUV(pos);
 gl_Position=vec4(2.*v.x-1.,1.-2.*v.y,0.,1.);
 float visibility=veil(v);
 if(cam.w<.5){
   float outside=smoothstep(.45,.6,v.x);
   visibility=mode==6?mix(.20,1.,outside):visibility*outside;
 }
 color=vec4(tint,power*visibility*LIFE*field.z);
 if(mode==6)color.a=min(color.a,.21);
}`;
const dust=common+`
in vec4 color;
in vec2 local;
in vec2 shift;
in float near;
flat in int kind;
out vec4 frag;
void main(){
 float a=exp(-dot(local,local)*2.65);
 if(kind==5){
   float edge=.89+.074*sin(local.y*16.)+.04*sin(local.y*51.);
   if(abs(local.x)>edge)discard;
   a=abs(local.y-.66)<.054||abs(local.x+.69)<.028?.09:.91;
 }
 // Hidden by whatever is nearer than it is
 if(near<1.){
   vec2 q=imageUV(vec2(gl_FragCoord.x,grade.y-gl_FragCoord.y)/grade.xy)+shift;
   a*=1.-smoothstep(near-.015,near+.045,texture(room,q).r);
 }
 frag=vec4(color.rgb*color.a*a,1.);
}`;
function program(vs,fs){
 const p=gl.createProgram();
 for(const [kind,text] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
   const shader=gl.createShader(kind);gl.shaderSource(shader,text);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(p,shader);gl.deleteShader(shader);
 }
 gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 const loc={};
 gl.useProgram(p);
 for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){
   const k=gl.getActiveUniform(p,i).name.replace('[0]','');loc[k]=gl.getUniformLocation(p,k);
 }
 for(const [unit,name] of ['art','depthMap','oldArt','spine','disc','front','room'].entries())if(loc[name])gl.uniform1i(loc[name],unit);
 return {p,loc};
}
let bg,threads;
let pieces=null;
try{bg=program(quad,paint);threads=program(trail,dust);if(window.PARTS&&window.MOVES)pieces=window.PARTS(gl,window.MOVES)}catch(e){console.error(e);return null}
host.append(canvas);
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,t)=>a+(b-a)*t;
const {sin,cos,exp}=Math;
const textures=new Set();
function texture(linear=true){
 const tex=gl.createTexture();textures.add(tex);gl.bindTexture(gl.TEXTURE_2D,tex);
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,linear?gl.LINEAR:gl.NEAREST);
 return tex;
}
const curve=texture(false),path=new Float32Array(1024);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,256,1,0,gl.RGBA,gl.FLOAT,null);
const neutral=texture();
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([128,0,0,255]));
// The painting that is on and the next one. Each is decoded off the main thread and sent to the GPU a piece a frame,
// so that a scene change finds its painting ready. The others would only fill the memory of the graphics card.
const store=new Map(),uploads=[],failed=new Set();
// Paintings that come in pieces, because something in them turns
const WHEEL={forty:{disc:'forty-disc.png',front:'forty-front.png'}};
function load(pic,src){
 let r=store.get(pic);
 if(r)return r;
 r={pic,art:null,map:null,ready:false};store.set(pic,r);
 const root=(opts.base||'').replace(/\/?$/,'/');
 const get=async(url,key)=>{const img=new Image();img.src=url;await img.decode();return {img,key}};
 const own=WHEEL[pic]||{},info=pieces?.has(pic)&&window.PIECES?.[pic],parts=Object.entries(own).map(([key,file])=>get((opts.base?root:'')+'parts/'+file,key));
 if(info){r.info=info;for(const file of info.files)parts.push(get((opts.base?root:'')+'parts/'+pic+'/'+file,'parts/'+file.replace(/\.\w+$/,'')))}
 const art=own.art||info?null:get(src?.(pic)||(opts.base?root:'')+'scene-'+pic+'.jpg','art'),map=get((opts.base?root:'')+(info?'parts/'+pic+'/map.png':'maps/'+pic+'.png'),'map').catch(()=>null);
 Promise.all([art,map,...parts]).then(got=>{if(!dead&&store.get(pic)===r)uploads.push({r,got:got.filter(Boolean)})},
   ()=>{store.delete(pic);if(dead||current?.pic!==pic)return;
    if(!failed.has(pic)){failed.add(pic);setTimeout(()=>{if(!dead&&current?.pic===pic)current.tex=load(pic,src)},1500)} // the network may have blinked
    else{console.warn('Stage image unavailable',pic);opts.lost?.()}});
 return r;
}
function upload(){
 const at=uploads.findIndex(u=>u.r===current?.tex);if(at<0&&previous)return; // the next one can wait until the change is over
 const n=Math.max(0,at),job=uploads[n];
 if(store.get(job.r.pic)!==job.r){uploads.splice(n,1);return}
 const one=job.got.shift();
 if(one){const {img,key}=one;
   const tex=texture(),piece=key.startsWith('parts/');
   if(piece)(job.r.parts||={})[key.slice(6)]=tex;
   else job.r[key]=tex;
   gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,piece);
   if(key==='parts/suit-row')gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
   if(key==='parts/print')gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
   gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
   gl.generateMipmap(gl.TEXTURE_2D);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 }
 if(!job.got.length){uploads.splice(n,1);job.r.ready=true;failed.delete(job.r.pic)}
}
let wanted=new Set();
function preload(pics,src){wanted=new Set(pics);for(const pic of pics)load(pic,src);tidy()}
function tidy(){ // a painting goes once nothing shows it
 for(const [pic,r] of store){
   if(wanted.has(pic)||r===current?.tex||r===active?.tex||r===previous?.tex)continue;
   store.delete(pic);
   for(const tex of [r.art,r.map,r.disc,r.front,...Object.values(r.parts||{})])if(tex){gl.deleteTexture(tex);textures.delete(tex)}
 }
}
// What the outgoing scene looks like this very frame, while the next one burns through it
const film=gl.createFramebuffer(),reel=texture();
// Calibrated centre and radius of the visible sphere, followed by its conductor's route.
const work={
 forty:[[285,91,31],[[48,144],[175,111],[254,91],[326,58],[352,29],[324,8],[286,48],[254,91],[300,193],[380,162]]],
 'forty-wheel':[[331.5,78,35.8],[[35,39],[130,20],[166,27],[191,47],[223,65],[256,46],[288,25],[325,64],[358,84]]],
 'forty-screen':[[333,106,14],[[91,188],[201,152],[271,158],[326,164],[336,127],[333,98],[283,36],[201,100]]],
 'forty-sea':[[273,33,20],[[96,239],[152,224],[230,197],[271,168],[299,148],[318,130],[326,111],[325,78],[240,102]]],
 'forty-meeting':[[306,77,24],[[121,172],[195,96],[251,99],[308,77],[343,147],[293,164],[258,164],[196,222]]],
 'forty-uplifting':[[281,66,17],[[53,166],[171,105],[200,67],[274,24],[360,55],[309,109],[241,133],[137,209]]],
 
 price:[[190,163,18],[[50,77],[83,138],[149,175],[185,212],[209,154],[192,38],[230,114],[264,139],[330,72]]],
 'price-alt':[[275,68,16],[[146,158],[206,98],[232,56],[214,28],[273,14],[332,25],[290,40],[243,39],[317,109],[370,148]]],
 'price-towns':[[266,141,13],[[236,45],[201,64],[176,116],[207,153],[262,193],[322,154],[364,103],[344,63],[312,44]]],
 'price-duel':[[310,31,0],[[254,10],[230,60],[196,150],[230,168],[290,168],[318,150],[290,60],[254,20]]],
 'price-empty':[[165,73,0],[[167,70],[180,110],[150,170],[225,185],[290,170],[240,120],[190,88],[167,72]]],
 'price-feast':[[347,65,23],[[176,60],[196,110],[178,158],[250,178],[330,150],[262,60],[205,84],[168,120]]],
 'price-harvest':[[338,71,20],[[140,204],[212,157],[253,127],[289,83],[282,44],[252,90],[207,138],[174,198]]],
 'price-kid':[[277,44,23],[[104,216],[230,151],[285,134],[270,116],[202,86],[235,42],[307,32],[349,88]]],
 'price-receipt':[[286,44,18],[[212,82],[254,93],[300,100],[289,137],[209,158],[286,187],[153,210],[62,251]]],
 voice:[[310,101,36],[[176,104],[207,108],[260,84],[275,28],[275,92],[275,196],[293,131],[346,99],[377,83]]],
 'voice-alt':[[283,81,43],[[192,204],[216,101],[231,26],[279,13],[332,25],[329,107],[318,208],[256,222]]],
 'voice-detour':[[291,42,33],[[175,123],[211,117],[264,112],[368,123],[315,136],[224,134],[187,122],[211,116],[267,102]]],
 'voice-square':[[299,53,9],[[340,89],[332,105],[315,123],[291,135],[242,162],[193,191],[92,234]]],
 'voice-ribbon':[[346,74,37],[[182,92],[207,82],[244,89],[255,64],[237,43],[212,50],[221,76],[259,95],[283,82],[315,79]]],
 'voice-parliament':[[353,121,33],[[266,103],[220,77],[206,107],[265,133],[333,98],[264,57],[159,88],[213,151],[320,153]]],

 
 first:[[224,59,91],[[77,10],[104,62],[73,131],[123,163],[157,184],[117,202],[104,250],[151,213],[262,89]]],
 'first-station':[[281,85,7],[[134,215],[232,168],[330,153],[357,73],[274,6],[193,54],[212,142],[265,110],[280,82]]],
 'first-sketch':[[303,81,55],[[194,175],[202,159],[222,135],[216,121],[201,121],[201,115],[203,110],[200,106],[198,101],[208,87],[209,77],[218,61],[247,42]]],
 'first-mirror':[[242,63,29],[[149,167],[208,101],[241,145],[281,113],[298,44],[347,11],[376,61],[336,160],[308,102]]],
 'first-agents':[[198,101,23],[[178,105],[192,144],[230,167],[268,117],[309,169],[327,136],[353,104]]],
 legacy:[[173,54,26],[[101,166],[145,117],[185,117],[223,86],[235,57],[253,91],[303,127],[263,173]]],
 'legacy-kitchen':[[251,46,24],[[172,158],[233,154],[260,110],[247,85],[269,72],[251,46],[320,45]]],
 'legacy-rage':[[241,47,18],[[157,185],[237,155],[301,151],[313,123],[355,76],[312,21],[239,41],[204,112]]],
 'legacy-hall':[[281,58,24],[[196,155],[211,95],[231,38],[276,55],[318,27],[344,86],[359,154]]],
 'legacy-shave':[[209,60,37],[[168,183],[232,132],[257,92],[314,32],[357,84],[364,141],[311,132]]],
 'legacy-cradle':[[241,47,21],[[189,112],[243,98],[296,50],[338,87],[349,139],[299,151],[269,132],[293,102]]],
 path:[[275,69,23],[[161,144],[202,98],[259,118],[330,127],[348,39],[301,16],[240,60],[281,91]]],
 'path-fishing':[[204,64,11],[[224,101],[249,74],[271,55],[278,65],[280,98],[281,134],[270,143]]],
 'path-photos':[[270,72,8],[[194,51],[341,44],[179,107],[344,128],[172,177],[316,201],[266,72]]],
 'path-archive':[[280,47,24],[[139,154],[221,136],[270,167],[329,155],[354,87],[304,110],[273,87]]],
 'path-doors':[[326,56,11],[[193,155],[212,155],[230,155],[248,155],[262,155],[276,154]]],
 'synaesthesia-kitchen':[[285,143,0],[[352,205],[322,190],[262,192],[222,166],[222,126],[262,98],[312,102],[326,128],[322,150]]],
 'synaesthesia-offer':[[223,54,27],[[283,128],[280,148],[285,170],[294,152],[291,128],[299,104],[311,84],[312,66]]],
 synaesthesia:[[328,97,33],[[150,178],[196,172],[236,128],[262,86],[283,52],[250,30],[226,60],[254,104]]],
 'synaesthesia-wall':[[286,169,5.6],[[206,196],[232,150],[268,104],[318,70],[360,96],[340,146],[296,190],[250,210]]],
 'synaesthesia-bench':[[285,143,0],[[184,204],[204,150],[222,64],[262,44],[292,70],[300,130],[270,190],[230,206]]],
 'synaesthesia-tin':[[285,143,0],[[240,214],[270,206],[300,200],[330,206],[352,190],[320,176]]],
 singularity:[[320.5,93,35.5],[[238,118],[246,168],[286,158],[352,136],[372,80],[312,44],[214,40],[146,82],[158,126],[238,118]]],
 'singularity-sun':[[322.8,123.8,26.2],[[286.8,34.0],[236.7,51.6],[217.9,66.3],[241.5,69.4],[293.7,59.0],[343.8,41.4],[362.6,26.7],[339.0,23.6],[286.8,34.0],[236.7,51.6],[217.9,66.3]]],
 'singularity-row':[[309,86.8,25],[[178,122],[201,196],[268,206],[329,214],[362,150],[340,60],[258,14],[190,44],[140,70],[178,122]]],
 'singularity-blanket':[[285,143,0],[[217,134],[206,186],[252,220],[322,230],[374,196],[378,84],[332,44],[250,40],[184,74],[217,134]]],
 'singularity-face':[[285,143,0],[[176,60],[196,190],[262,226],[330,214],[368,150],[356,50],[272,16],[200,30],[176,60]]],
 'singularity-tunnel':[[305.3,85.3,8.8],[[222,217],[185,202],[182,115],[182,60],[227,33],[288,33],[366,38],[366,104],[366,170],[323,217],[260,120],[222,217]]],
 'singularity-morning':[[319.3,73.3,14.3],[[159,92],[212,81],[269,89],[300,30],[366,10],[353,90],[340,140],[249,151],[180,150],[159,92]]],
 remember:[[278.9,122.6,5],[[178,166],[186,120],[205,92],[238,112],[262,140],[292,104],[318,92],[340,122],[352,150],[306,168]]],
 'remember-bees':[[273.5,83.7,0],[[196,40],[232,30],[262,58],[300,96],[330,128],[352,92],[326,36],[284,20]]],

};
// How near the light is at every point of its route above: 1 and more passes in front of everything, .3 behind a man
// but in front of the wall. It only changes sides where nothing hides it
const FRONT=1.1,depths={
 forty:[.5,.4,1.05,.6,.25,.15,.2,.55,FRONT,FRONT],
 'forty-wheel':[1,.95,.4,.3,.3,.3,.6,FRONT,FRONT],
 'forty-screen':[1,1,FRONT,FRONT,.85,.8,.3,.5],
 'forty-sea':[1,1,.63,.61,.47,.38,.25,.16,.4],
 'forty-meeting':[.9,.33,.25,.3,FRONT,FRONT,FRONT,FRONT],
 'forty-uplifting':[.8,.5,.22,.18,.2,.45,.75,1.05],
 price:[.7,.25,.9,FRONT,.9,.6,.3,.6,.7],
 'price-alt':[.85,.3,.3,.5,.2,.4,.9,.35,.45,.75],
 'price-towns':[.5,.2,.5,.5,.85,.5,.5,.2,.5],
 'price-duel':[.2,.3,.6,.7,.7,.6,.3,.2],
 'price-empty':[.1,.3,.7,.8,.8,.5,.2,.1],
 'price-feast':[.2,.4,.7,.95,.95,.6,.3,.5],
 'price-harvest':[1,.95,.85,.45,.12,.13,.45,.75],
 'price-kid':[FRONT,FRONT,FRONT,FRONT,FRONT,.3,.3,FRONT],
 'price-receipt':[.85,.85,.75,.8,.85,.93,1,FRONT],
 voice:[1,FRONT,FRONT,.35,.3,.95,1,FRONT,1],
 'voice-alt':[1,.95,.5,.3,.3,.95,1,1],
 'voice-detour':[.5,.35,.3,.46,.62,.58,.5,.45,.3],
 'voice-square':[.55,.6,.68,.75,.8,.9,1],
 'voice-ribbon':[.8,.8,.85,.8,.6,.5,.5,.8,1,1],
 'voice-parliament':[.3,.15,.22,.42,.35,.13,.3,.6,.65],
 first:[1,FRONT,FRONT,FRONT,1,.4,.4,1,FRONT],
 'first-station':[.6,.42,.3,.3,.55,.58,.56,.6,.6],
 'first-sketch':Array(13).fill(.62),
 'first-mirror':[.95,.95,.95,.95,.4,.36,.36,.36,.36],
 'first-agents':[1,1,1,.2,1,1,1],
 legacy:[.35,.95,1,.5,.25,.4,.85,.9],
 'legacy-kitchen':[.85,.85,.9,.5,.3,.3,.15],
 'legacy-rage':[.2,.3,.3,.45,.15,.13,.25,.3],
 'legacy-hall':[.5,.35,.2,.3,.4,.3,.95],
 'legacy-shave':[1,FRONT,FRONT,.5,.36,.36,.36],
 'legacy-cradle':[1,1,.25,.35,.8,.95,.95,.4],
 path:[.7,.25,.65,.75,.4,.3,.3,.35],
 'path-fishing':[.75,.65,.62,.62,.62,.4,.55],
 'path-photos':Array(7).fill(.85),
 'path-archive':[.6,.65,.95,1,1,1,1],
 'path-doors':Array(6).fill(.47),
 'synaesthesia-kitchen':Array(9).fill(FRONT),
 'synaesthesia-offer':Array(8).fill(FRONT),
 synaesthesia:[.6,.6,.45,.4,.3,.2,.2,.3],
 'synaesthesia-wall':[.5,.45,.4,.4,.4,.4,.5,.6],
 'synaesthesia-bench':[.3,.3,.3,.3,.3,.3,.3,.3],
 'synaesthesia-tin':Array(6).fill(.3),
 singularity:[.72,.72,.5,.4,.2,.12,.08,.1,.72,.72],
 'singularity-sun':[0.1,0.1,0.3,0.3,0.3,0.3,0.3,0.1,0.1,0.1,0.3],
 'singularity-row':[.74,.85,.88,.9,.6,.2,.2,.12,.12,.74],
 'singularity-blanket':[.8,.88,.92,.95,.9,.2,.12,.1,.2,.8],
 'singularity-face':Array(9).fill(.95),
 'singularity-tunnel':[.74,.74,.7,.7,.7,.7,.74,.74,.74,.74,.1,.74],
 'singularity-morning':[.3,.2,.5,.15,.1,.56,.6,.6,.4,.3],
 remember:[.6,.55,.5,.25,.2,.2,.2,.5,.6,.7],
 'remember-bees':Array(8).fill(.3),
};
function sample(points,near){
 for(let i=0;i<256;i++){
   const k=i/255*(points.length-1),j=Math.floor(k),v=k-j;
   path[4*i+2]=mix(near?.[j]??FRONT,near?.[j+1]??near?.[j]??FRONT,ease(v));
   for(let a=0;a<2;a++){
     const at=n=>points[Math.min(points.length-1,Math.max(0,j+n))][a];
     const b=at(0),c=at(1),m=(c-at(-1))*.5,n=(at(2)-b)*.5;
     path[4*i+a]=(mix(b,c,ease(v))+v*(1-v)*(m*(1-v)-n*v))/(a?256:384);
   }
 }
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,curve);
 gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,256,1,gl.RGBA,gl.FLOAT,path);
}
let origin=[.72,.38],lastLead=origin;
let W,H,tier=0,avg=16.7,lastNow=0,previous=null,current=null,active=null,lastT=-1,
    seekAt=-Infinity,transition=-1,phaseClock=0,rest=0,historyTime=0;
const scales=[1,.74,.55],cursor=[.72,.35,0,0],target=cursor.slice(),history=new Float32Array(48);
function resize(){
 if(dead)return;
 W=Math.max(1,host.clientWidth);H=Math.max(1,host.clientHeight);
 const scale=Math.min(2,devicePixelRatio||1,1920/W)*scales[tier];
 canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);
 gl.viewport(0,0,canvas.width,canvas.height);
}
resize();
function pointer(x,y,speed){
 if(speed==null){target[2]=target[3]=0;return}
 const a=clamp(x/W),b=clamp(y/H);
 target[3]=Math.max(target[3],clamp(Math.hypot(a-target[0],b-target[1])*22),clamp(speed/1000));
 target[0]=a;target[1]=b;target[2]=1;
}
function indexAt(arr,t,value=x=>x){
 let lo=0,hi=arr.length;
 while(lo<hi){const m=(lo+hi)>>1;if(value(arr[m])<=t)lo=m+1;else hi=m}
 return lo-1;
}
// Integrate energy once. This gives continuously changing velocity without
// a free-running simulation. A direct seek has exactly the same distance.
const integrals=new WeakMap();
function distanceAt(s,t){
 if(!s?.loud)return [t*.23,1];
 let cache=integrals.get(s);
 if(!cache){
   const sum=new Float32Array(s.loud.length+1),env=new Float32Array(sum.length);
   for(let i=0;i<s.loud.length;i++){
     sum[i+1]=sum[i]+(.035+.117*s.loud[i]+.063*s.low[i])/s.hz;
     // Keep the room lit between syllables. Very short gaps cannot strobe it.
     let level=0;
     for(let j=-9;j<=6;j++)level+=s.loud[i+j]||0;
     env[i]=ease(level/1.26);
   }
   // A shared refractory window for all exposure accents. Every kick still
   // gets its mechanical response, even if a snare has just spent the light.
   const lights=[];
   const accents=[...(s.kick||[]),...(s.snare||[]).map(([t,v])=>[t,v*.67])];
   const drops=(s.sections||[]).filter(section=>section.kind==='drop').map(section=>[section.t,1]);
   for(const event of accents.concat(drops).sort((a,b)=>a[0]-b[0])){
     if(event[0]-(lights.at(-1)?.[0]??-1)<.35)continue;
     if(drops.some(([t])=>event[0]<t&&event[0]>t-.35))continue;
     lights.push(event);
   }
   cache={sum,env,lights};integrals.set(s,cache);
 }
 const n=Math.max(0,Math.min(cache.sum.length-2,t*s.hz)),i=Math.floor(n);
 return [mix(cache.sum[i],cache.sum[i+1],n-i),mix(cache.env[i],cache.env[i+1],n-i)];
}
// How far the picture has moved in, 0 to 1. One slow movement through the whole song: in over one part and out over the next,
// always in during a build and out during a drop, never faster than all the way in eight seconds. It never starts over.
const nears=new WeakMap();
function nearAt(s,t){
 const parts=s?.sections;if(!parts?.length)return 0;
 let stops=nears.get(s);
 if(!stops){
   stops=[0];let way=1;
   parts.forEach((part,i)=>{
     const length=(parts[i+1]?.t??part.t+16)-part.t,now=stops[i];
     way=part.kind==='build'?1:part.kind==='drop'?-1:now>.6?-1:now<.4?1:way;
     stops.push(clamp(now+way*Math.min(1,length/8)));
   });
   nears.set(s,stops);
 }
 const i=indexAt(parts,t,x=>x.t);if(i<0)return 0;
 return mix(stops[i],stops[i+1],ease((t-parts[i].t)/((parts[i+1]?.t??parts[i].t+16)-parts[i].t)));
}
function scoreAt(t,s){
 const sample=a=>{if(!a)return .35;const k=t*s.hz,i=Math.floor(k);return mix(a[i]||0,a[i+1]||0,k-i)};
 const beat=s?.beats||[],idx=indexAt(beat,t),first=indexAt(beat,s?.beat0||0);
 const b=idx<0?(beat.length?(t-beat[0])/(beat[1]-beat[0])-first:t*2):idx-first+(t-beat[idx])/((beat[idx+1]||beat[idx]+.45)-beat[idx]);
 const sections=s?.sections||[],j=indexAt(sections,t,x=>x.t);
 const part=sections[j]||{kind:'verse',t:0,level:.4},age=t-part.t;
 const progress=clamp(age/((sections[j+1]?.t||part.t+16)-part.t));
 function event(arr,rate){
   if(!arr)return [0,1];
   const k=indexAt(arr,t,x=>x[0]);if(k<0)return [0,1];
   const dt=t-arr[k][0];return [arr[k][1]*exp(-dt*rate),dt];
 }
 const pulse=pulseAt(s,idx),[thump,elapsed]=event(s?.kick,9),kick=thump*mix(.35,1,pulse),hat=event(s?.hat,15)[0],snare=event(s?.snare,10)[0];
 const loud=sample(s?.loud),low=sample(s?.low),high=sample(s?.high),mid=sample(s?.mid);
 const energy=clamp(loud*.48+low*.27+mid*.15+high*.1);
 const [distance,live]=distanceAt(s,t),near=nearAt(s,t);
 const accent=event(s&&integrals.get(s)?.lights,7)[0];
 const down=indexAt(beat,part.t+.09);
 const firstBeat=age<(beat[down+1]-beat[down]||.43);
 // What a part has built up does not vanish when the next one starts: it lets go, fast on a drop and slowly elsewhere
 const past=sections[j-1],length=past?part.t-past.t:0,hit=part.kind==='drop',cold=k=>['break','outro'].includes(k);
 const out=k=>past?1-ease(age/k):0;
 const drop=hit?part.level*(.65+.35*exp(-age*.42)):past?.kind==='drop'?past.level*(.65+.35*exp(-length*.42))*out(1.2):0;
 // Loose pieces land on a drop within a fifth of a second instead of being somewhere else in the next frame
 const land=hit&&past?.kind!=='drop'?ease(age/.2):1;
 const build=Math.max(part.kind==='build'?ease(progress):0,past?.kind==='build'?out(hit?.4:1.6):0);
 const cool=Math.max(cold(part.kind)?ease(age*.65):0,past&&cold(past.kind)?ease(length*.65)*out(1.2):0);
 const impact=part.kind==='drop'?exp(-age*.92):0;
 return {b,firstBeat,kick,hat,snare,accent,energy,drop,land:drop*land,build,cool,near,impact,pulse,bass:mix(pulse,pulseAt(s,idx+1),clamp(b-Math.floor(b))),age,elapsed,live,distance,loud};
}
// Belts, trains and cars run on beats, twice as fast in a drop. Counted from the start, so a seek lands right.
// Where loose pieces do the moving, the drawn light steps back
const CALM={'path-doors':.45,'first-sketch':.3,'first-agents':.45,'path-photos':.35,'path-fishing':.5,'voice-parliament':.34,'voice-detour':.5,'voice-square':.25,'voice-ribbon':.7,'legacy-rage':.5,'legacy-shave':.6,'remember-bees':.6,singularity:.42,'singularity-sun':.6,'singularity-row':.4,'singularity-blanket':.3,'singularity-face':.3,'singularity-tunnel':.45,'singularity-morning':.25};
// Where the bass has gone there is nothing to push them: they glide on slowly, without a beat.
const strides=new WeakMap(),pulseAt=(s,i)=>s?.pulse?.[Math.max(0,i)]??1;
function stridesAt(s,t,even){ // even: the wheel, which keeps its pace in a drop
 const beats=s?.beats;if(!beats?.length)return t*2;
 let sums=strides.get(s);
 if(!sums){
   sums=[new Float32Array(beats.length+1),new Float32Array(beats.length+1)];
   beats.forEach((b,i)=>{
     const kind=s.sections[indexAt(s.sections,b+.05,x=>x.t)]?.kind,pace=mix(.36,1,pulseAt(s,i));
     sums[0][i+1]=sums[0][i]+Math.max(.36,({drop:2,build:1.5,break:.5,outro:.5}[kind]||1)*pace);
     sums[1][i+1]=sums[1][i]+pace;
   });
   strides.set(s,sums);
 }
 const sum=sums[even?1:0],i=Math.max(0,Math.min(beats.length-1,indexAt(beats,t))),u=clamp((t-beats[i])/((beats[i+1]||beats[i]+.45)-beats[i]));
 return mix(sum[i],sum[i+1],mix(u,ease(u/.72),pulseAt(s,i)));
}
// SLAYR is remembered as it was first seen, a web video in blocks. How many blocks wide the picture is, 0 when it is sharp.
// It loads while he remembers, is all there on the drop, breaks up with every Re-mem-ber and is gone in the end.
function blocksAt(r,t,s){
 if(r.song!=='remember')return 0;
 const all=re=>r.lines.filter(l=>re.test(l.x)),ask=all(/^Do you remember\.\.\./)[0],what=all(/^What the future/)[0],likes=all(/^like, like/).flatMap(l=>l.w),end=all(/^Do you remember\?/)[0];
 const drop=s?.sections?.find(x=>x.kind==='drop')?.t??0,count=a=>a.filter(x=>x<=t).length;
 if(t<drop){
   if(t>=drop-.5)return 48; // the hold before the drop
   if(what&&t>=what.t)return 128+Math.floor(count(likes)/4)*32;
   return ask?[64,72,84,96][count(ask.w)]:64;
 }
 for(const l of all(/^Re-mem-ber/)){const k=Math.floor((t-l.t+.02)/.42);if(k>=0&&k<4)return [48,72,56,112][k]}
 if(end&&t>=end.t)return [192,144,112,88,68,52,40,30,24][Math.min(8,Math.floor((t-end.t)/.55))];
 return 0;
}
// 1 while the hall is awake, 0 under its sheets. They fly off on a drop and come back with the quiet part after "So long"
const SHEETS=[[142.2,8],[196.4,4]]; // when they start to come down, and how long it takes
function awakeAt(s,t){
 let v=0;
 for(const part of s?.sections||[])if(part.kind==='drop'&&t>=part.t)v=Math.max(ease((t-part.t)/.45),0);
 for(const [at,long] of SHEETS)if(t>=at&&!(s?.sections||[]).some(x=>x.kind==='drop'&&x.t>at&&t>=x.t))v=1-ease((t-at)/long);
 return v;
}
// The factory wheel: a push on every beat, until a drop tears it loose. It races, jumps on its axle and is caught again.
// Every drop adds its own share of turns and no share is ever taken back, so a seek lands right and nothing jumps.
function wheelAt(s,t){
 let turn=.2618*stridesAt(s,t,true),speed=0,shake=0;
 for(const [i,part] of (s?.sections||[]).entries()){
   if(part.kind!=='drop'||part.t>t+4)continue;
   const age=t-part.t,V=11.5*part.level,slow=3.4;
   if(age<0){ // it strains against the brake before it goes
     if(s.sections[i-1]?.kind==='build')shake=Math.max(shake,.3*(1+age/4)**2);
     continue;
   }
   if(s.sections[i-1]?.kind==='drop')continue;
   const lag=.28;
   turn+=V*(slow*(1-exp(-age/slow))-lag*(1-exp(-age/lag)));
   const v=V*(exp(-age/slow)-exp(-age/lag));
   speed+=v;shake=Math.max(shake,Math.min(1,v/7));
 }
 return [turn,speed/60,shake*(9*sin(t*13.1)+5*sin(t*17.7+1)),shake*(7*sin(t*15.3+2)+5*sin(t*11.9))];
}
// What moves.js gets to know. g grows with the song: calm in the verses, full in the drops.
function mood(r,t,s,a,still,mx,my,hand,rect,x,y,scale){
 const l=indexAt(r.lines,t,k=>k.t),line=r.lines[l],w=line?.w||[],k=indexAt(w,t);
 const end=line?Math.min(r.lines[l+1]?.t??Infinity,(w.at(-1)??line.t)+.9):0;
 const u=k<0?0:(k+clamp((t-w[k])/((w[k+1]??end)-w[k]||1)))/w.length;
 const at=(m,i)=>((m-rect[i])/rect[2+i]-.5)/scale+.5+(i?y:x);
 return {t:still?0:t,clock:still?0:t+rest,b:still?0:a.b,stride:still?0:stridesAt(s,t),strideAt:x=>stridesAt(s,x),beatAt:x=>scoreAt(x,s).b,pulse:a.pulse,bass:a.bass,kick:still?0:a.kick,snare:still?0:a.snare,hat:still?0:a.hat,
   drop:still?0:a.land,build:still?0:a.build,impact:still?0:a.impact,energy:a.energy,loud:a.loud,age:a.age,life:still?0:a.live,
   g:still?0:a.live*clamp(.34+.3*a.energy+.3*a.build+.66*a.land),still,
   awake:r.song==='remember'?awakeAt(s,t):0,line:l,sung:still?1:u,text:line?.x||'',lines:r.lines,mouse:[at(mx,0)*1536,at(my,1)*1024,still?0:hand]};
}
const timed={
 'forty-sea':[/stepping stones/,4,4.7],
 'forty-wheel':[/Twenty-three/,0,5],
 'forty-meeting':[/wear your face/,9,3],
 forty:[/misfires/,1,3.8],
 
 price:[/^(Going (once|twice)|Sold)/,0,2.65],'price-alt':[/^Going (once|twice)/,0,2.65],
 'price-receipt':[/Thank you for your purchase/,0,5],'price-kid':[/bidding with/,1,5],
 'voice-ribbon':[/^I'll speak for you/,0,4.2],voice:[/^His says/,0,5],
 'voice-alt':[/three fifteen/,0,2.9],'voice-parliament':[/million mouths/,1,4.8],
 'voice-detour':[/diversion/,0,4.25],'voice-square':[/No incident/,0,5],

 
 first:[/^Are you real/,0,3.8],'first-sketch':[/you sketch/,8,5],
 'first-agents':[/Your agent calls/,0,8],'first-mirror':[/make this sound/,0,4],
 legacy:[/^Leave on the light/,0,5],'legacy-kitchen':[/finish your coffee/,3,5],
 'legacy-rage':[/weren't fucking here/,0,5],'legacy-cradle':[/going to be a dad/,0,8],
 'synaesthesia-offer':[/^A little more like you/,0,4],
 'path-photos':[/Then I saw/,0,6],'path-doors':[/^Wider/,0,5],
 path:[/Now with sources/,0,6],'path-archive':[/corrected both/,3,5],

};
function moments(pic,lines){
 const def=timed[pic];if(!def)return [];
 const [re,i,duration]=def;
 return lines.filter(l=>re.test(l.x)).map(l=>({l,start:l.w?.[i]??l.t,duration:pic==='voice-ribbon'&&l.w?l.w.at(-1)-l.w[i]+1.2:duration}));
}
function scene(data){
 if(dead)return;
 if(canvas.parentNode!==host)host.append(canvas);
 if(current?.file===data.file&&current.pic===data.pic){current.box=data.box;return}
 const pic=data.pic,lines=data.lines||[];
 const defaults={forty:[74,36,54,30,44,55],price:[50,64,50,45,34,72],legacy:[45,21,61,24,36,55],
   path:[72,27,54,38,28,48],first:[60,30,55,33,45,48],voice:[72,41,72,41,36,58],
   'price-alt':[72,26,71,11,36,18],'forty-uplifting':[73,26,72,32,38,58],'voice-alt':[74,32,72,31,34,44]};
 const focus=data.focus?.(pic)||defaults[pic]||[72,32,72,32,44,55];
 const [ball,points]=work[pic]||[[focus[0]*3.84,focus[1]*2.56,0],[[70,152],[211,76],[315,121],[244,177]]];
 const at=(key,n)=>lines.find(l=>l.x.startsWith(key))?.w?.[n]??Infinity;
 const r={...data,lines,ball,points,focus,motif:Object.keys(work).indexOf(pic),cues:moments(pic,lines),
   dad:lines.find(l=>/going to be a dad/.test(l.x))?.t??0,
   quiet:at('His heart went quiet',3),back:at('I kept the lights',3)};
 r.tex=load(pic,data.src);
 current=r;
}
function place(r){
 const b=typeof r.box==='function'?r.box(r.pic):r.box;
 if(b?.w>0&&b?.h>0)return r.rect=[b.x/W,b.y/H,b.w/W,b.h/H];
 if(r.rect)return r.rect; // on its way out: the page has let go of it, so it burns where it was
 const ph=W<800,ww=ph?W:W*(r.pic.includes('-')?.73:.62),hh=ph?H*.66:H;
 const w=Math.max(ww,hh*1.5),h=w/1.5;
 const [x,y]=r.focus;
 return [(W-ww+Math.max(ww-w,Math.min(0,ww*.62-w*x/100)))/W,Math.max(hh-h,Math.min(0,hh*.42-h*y/100))/H,w/W,h/H];
}
// How sharp the picture is drawn. It gives way only when every other frame comes late for seconds on end, and only if a smaller
// picture helps: a busy computer or a slow screen is not faster for it. When there is time again, it is sharp again.
// Hiccups while songs change, after a seek or on the way back to the window say nothing about the computer.
let times=[],stuck=0,late=0,early=0,tried=null,patience=4,holdUntil=0,holdFor=60000;
function step(to,was){tried={from:tier,was};tier=to;resize()}
function pace(ms,now,playing){
 if(ms<=4)return;
 // Under six pictures a second there is nothing to measure: a few of those in a row and the picture gets smaller at once
 if(ms<180||ms>3000||!playing||uploads.length||current!==active||now-seekAt<1500)stuck=0;
 else if(++stuck>=4&&tier<scales.length-1){stuck=0;late=0;early=0;patience=Math.min(40,patience*2);times=[];step(tier+1,ms);tried=null;return}
 if(!playing||ms>=180||uploads.length||previous||current!==active||now-seekAt<1500){times=[];return}
 times.push(ms);if(times.length<90)return;
 const middle=times.sort((a,b)=>a-b)[45];times=[];
 const slow=middle>20.5;
 if(tried){
   const {from,was}=tried;tried=null;
   if(tier>from&&middle>was*.85){tier=from;resize();holdUntil=now+holdFor;holdFor*=2;late=0;return} // smaller, but no faster
   if(tier<from&&slow){tier=from;resize();patience=Math.min(40,patience*2);early=0;return} // sharper was too much
 }
 if(slow){
   early=0;
   if(++late>=(middle>30?1:2)&&tier<scales.length-1&&now>holdUntil){late=0;step(tier+1,middle)}
 }else{
   late=0;
   if(++early>=patience&&tier>0){early=0;step(tier-1,middle)}
 }
}
function frame(t,dt,bands,playing=true){
 if(dead||!current)return;
 const now=performance.now(),ms=now-lastNow;lastNow=now;
 if(ms<180&&ms>4&&playing)avg+=.06*(ms-avg);
 pace(ms,now,playing);
 const sec=Math.min(.09,Math.max(0,dt>1?dt*.001:dt||ms*.001||0));
 const still=reduce.matches,step=t-lastT,jump=step<-.02||step>.42;
 if(uploads.length)upload();
 // A burn belongs to music that runs on. After a seek, and whenever time runs backwards, the right painting is simply there.
 if(jump){rest=0;history.fill(0);seekAt=now;transition=-1;previous=null}
 if(!playing&&!still)rest+=sec*.09;
 else if(playing)rest*=exp(-sec*4);
 phaseClock+=sec;
 lastT=t;
 if(current!==active&&current.tex.ready){
   const burns=active&&active.file===current.file&&playing&&!still&&now-seekAt>250;
   previous=burns?active:null;active=current;transition=burns?t:-1;origin=lastLead;dark=0;tidy();
 }
 if(!active)return;
 // Still on its way: a song that runs on keeps its painting, but after a seek the wrong one fades to dark
 if(current!==active&&(now-seekAt<4000||active.file!==current.file))dark=Math.min(1,dark+sec*5);
 for(let k=0;k<4;k++)cursor[k]+= (target[k]-cursor[k])*(1-exp(-sec*(k<2?9:5)));
 target[3]*=exp(-sec*6);
 for(let k=3;k<history.length;k+=4)history[k]=clamp(history[k]+sec/.85);
 historyTime+=sec;
 if(historyTime>.048){historyTime=0;history.copyWithin(4,0,44);history.set([cursor[0],cursor[1],cursor[2]*cursor[3],0])}
 // Ignition grows from the outgoing light over three measured beats.
 const beats=window.SCORE?.[active.file]?.beats,startBeat=beats?indexAt(beats,transition):-1;
 const transitionTime=startBeat>=0&&beats[startBeat+3]?beats[startBeat+3]-beats[startBeat]:1.32;
 const blend=transition<0?1:ease((t-transition)/transitionTime);
 if(blend>=1&&previous){previous=null;tidy()}
 if(previous){
   gl.bindFramebuffer(gl.FRAMEBUFFER,film);
   if(reel.w!==canvas.width||reel.h!==canvas.height){
     reel.w=canvas.width;reel.h=canvas.height;gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,reel);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,reel.w,reel.h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
     gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,reel,0);
   }
   const lead=lastLead;
   render(previous,t,bands,still,1);
   lastLead=lead;
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 }
 render(active,t,bands,still,blend);
}
// Puts a painting's pieces together, off screen, and hands the picture on to the light
function assemble(r,state){
 const target=gl.getParameter(gl.FRAMEBUFFER_BINDING);
 const sheet=pieces.compose(r.tex,r.pic,state,tier>1||W<500?.625:1);
 gl.bindFramebuffer(gl.FRAMEBUFFER,target);gl.viewport(0,0,canvas.width,canvas.height);
 return sheet;
}
let dark=0,spun=null;
function render(r,t,bands,still,blend){
 const {file,pic}=r,s=window.SCORE?.[file],a=scoreAt(t,s);
 if(spun!==r){spun=r;sample(r.points,depths[pic])}
 const family=['forty','price','first','voice','legacy','path','synaesthesia','remember'].indexOf(r.song);
 const material=({'forty-sea':1,'path-fishing':1,'forty-wheel':2,'forty-screen':3,price:4,'price-alt':5,'price-towns':6,'price-kid':7,
 voice:8,'voice-ribbon':9,'voice-parliament':10,'voice-square':11,'voice-alt':12,
 'first-agents':13,'first-sketch':14,'legacy-hall':15,'legacy-kitchen':16,'legacy-rage':17,
 'legacy-cradle':18,'path-photos':19,'path-doors':20,'path-archive':21,'legacy-shave':22})[pic]||0;
 let life=still?0:a.live;
 const clock=still?0:t+rest;
 const drift=W<800&&cursor[2]<.01;
 const [mx,my,hand]=drift?[.64+.24*sin(clock*.32),.30+.13*cos(clock*.45),.21]:cursor;
 const K=still?0:a.kick,D=still?0:a.drop,B=still?0:a.build,E=a.energy;
 const hats=still?0:clamp(a.hat+(bands?.[80]||0)/1900);
 const rect=place(r),[hx,hy,rad]=r.ball,[,,gx,gy,gw,gh]=r.focus;
 const travel=a.b*.071+a.distance+rest*.095;
 let direction=Math.floor(travel)%2===0?1:-1;
 let phase=1-Math.abs(1-((travel%2+2)%2));
 // Keep the head moving forwards. Slow the approach and accelerate the tail.
 phase=phase*.64+.36*ease(phase);
 if(pic==='singularity-sun'){phase=.2+.8*(((travel*.6)%1+1)%1);direction=1} // round and round the sun: the join is behind it
 let intensity=1,grade=1,story=0,u=0,mode=0;
 for(const cue of r.cues){
   if(t<cue.start||t>=cue.start+cue.duration)continue;
   u=(t-cue.start)/cue.duration;story=ease(u*7)*ease((1-u)*5);const leave=1-ease((u-.86)/.14);
   if(pic==='price')mode=Math.sin(Math.PI*ease((t-cue.start)/.7));
   if(pic==='forty-sea'){phase=mix(phase,.1+.78*ease(u),story);direction=1}
   if(pic==='forty-meeting')phase=mix(phase,.56+.25*u,story);
   if(pic==='forty')phase=mix(phase,.19+.36*u,story);
   
   if(pic==='voice-ribbon'){
     const w=cue.l.w,k=Math.max(0,indexAt(w,t)),next=w[k+1]??(cue.start+cue.duration);
     phase=mix(phase,(k+ease((t-w[k])/(next-w[k])))/w.length,ease(u*14)*leave);direction=1;
   }
   if(pic==='price-receipt'||pic==='voice-detour'||pic==='voice-square'){phase=mix(phase,ease(u),story);direction=1}
   if(pic==='price-kid')phase=mix(phase,.25+u*.44,story);

 
   if(pic==='first-sketch'||pic==='path-photos'||pic==='path-archive'){
     phase=mix(phase,ease(u),story);direction=1;
   }
   if(pic==='first')phase=mix(phase,1,story);
   if(pic==='legacy-cradle')phase=mix(phase,.3+.44*ease(u),story);

 }
 
 if(pic==='legacy-hall'&&Number.isFinite(r.quiet)&&Number.isFinite(r.back)){
   // Cut the moving lamp on the sung consonant. Only the flat trace survives.
   const loss=ease((t-r.quiet+.08)/.24),returning=ease((t-r.back)/1.12);
   mode=t-r.quiet;u=t-r.back;
   grade=1-.86*loss*(1-returning);intensity=1-loss*(1-returning);
   if(!still)life=Math.max(life,intensity*.67);
   phase=mix(phase,.667+.333*ease(u/1.85),returning*(1-ease((u-2.2)/1.7)));
 }
 if(family===4)intensity*=pic==='legacy-rage'?1.04:.56;
 if(family===2)intensity*=.76;
 // Synaesthesia: her voice is the only blue there is. It comes with the machine's offer; before that hardly anything moves
 let blue=0;
 if(family===6){
   const from=re=>r.lines.find(l=>re.test(l.x))?.t??Infinity,offer=from(/^Would you like me to/),yes=from(/^A little more like you/),save=from(/^Would you like to save/);
   if(pic==='synaesthesia-kitchen'){blue=t>offer?1:0;intensity*=blue?.45*ease((t-save)/3):.16*(1-ease((t-from(/^I waited for the blue/))/1.4))}
   else if(pic==='synaesthesia-offer'){blue=1;intensity*=ease((t-offer)/2.2)*(.3+.7*ease((t-yes)/2.5))}
   else intensity*={'synaesthesia-wall':.05+.16*D,'synaesthesia-bench':.08,'synaesthesia-tin':.05}[pic]??.14; // before that there is only lamplight
 }
 const blocks=still?0:blocksAt(r,t,s);if(blocks)intensity*=.25;
 if(pic==='remember'&&!still)intensity*=.12+.88*awakeAt(s,t); // under the sheets there is nothing to light
 intensity*=CALM[pic]??1;
 let deepAt=0;
 if(pic==='singularity'&&!still){const last=r.lines.filter(l=>/^What did you expect/.test(l.x)).at(-1)?.w.at(-1)??Infinity;deepAt=ease((t-last-2.1)/1.6);intensity*=1-.55*deepAt}
 if(pic==='singularity'&&!still){ // whole-picture effects that leave nothing of the painted light: the loader and the stars, the credits, the solid
   const ours=r.lines.find(l=>/^OUR/.test(l.x))?.w.at(-1)??Infinity;
   deepAt=Math.max(deepAt,1-ease((t-10.4)/1.4),ease((t-14.3)/.8)*(1-ease((t-39.1)/.8)),ease((t-ours-.4)/.5)*(1-ease((t-ours-8)/.5)));
   if(t<11.8)intensity*=ease((t-10.4)/1.4);
   const says=(r.lines.filter(l=>/^The man who owns/.test(l.x)).at(-1)?.t??Infinity)-11.7;deepAt=Math.max(deepAt,ease((t-says)/.3)*(1-ease((t-says-4.3)/.5)));
 }
 if(pic==='singularity-sun'&&!still)intensity*=1-ease((t-(r.lines.at(-1).w?.at(-1)??Infinity)-1.6)/.2);
 if(pic==='singularity-sun'&&!still&&t>r.lines.at(-2)?.w?.at(-1)+.5&&t<r.lines.at(-1).t)intensity*=.35; // the greetings are to be read
 if(pic==='forty-meeting')intensity*=.72;
 if(pic==='price-harvest')intensity*=.6;
 if(pic==='price-empty')intensity*=.5; // so does the cloth
 if(pic==='price-receipt')intensity*=.42; // white paper burns out
 if(pic==='path-doors')phase=mix(phase,.37+.53*ease(u),story);

 if(pic==='first'){ // the phone has left his ear: the light has nothing to follow
   const gone=r.lines.filter(l=>/^And so are you/.test(l.x)).at(-1)?.t??Infinity;intensity*=1-.75*ease((t-gone-1.5)/6);
 }
 if(pic==='voice-ribbon'){ // once her voice is gone there is nothing left to travel
   const gone=r.lines.findIndex(l=>/^We lost our voice/.test(l.x));
   if(gone>=0&&t>=r.lines[gone].t)intensity*=.12+.88*(1-ease((t-r.lines[gone].w[1]-.9)/1.4));
 }
 if(pic==='legacy-cradle'){
   mode=t-r.dad;
   if(!still)life=Math.max(.77,life);
 }
 const hands=[mx,my,W<800&&cursor[2]<.01?0:hand];
 const cool=family===6?0:pic==='singularity'||pic==='singularity-tunnel'||pic==='singularity-morning'?1:family!==4?a.cool:pic==='legacy-hall'?1:pic==='legacy'&&t>195&&t<218?.33:0;
 const j=phase*254,ix=Math.floor(j)*4;
 const lead=k=>mix(path[ix+k],path[ix+4+k],j%1);
 const push=(.007+.012*D+.005*B)*K*ease(a.elapsed/.06)*[1.1,1.35,.67,.95,.5,.75,.6,1.1][Math.max(0,family)];
 const strength=life*(.47+E*.67+D*.22);
 const sectionPush=.074*a.near;
 const steady=still?0:1; // the camera's own slow movement does not flinch when the music gets quieter for a moment
 const scale=still?1:1.028+sectionPush+strength*(.009*sin(clock*.32)+push)*(1-a.impact*ease(a.age/.35));
 // Push about the face rather than the centre of the frame. Bound drift by
 // available overscan so no stretched texture edge can enter the picture.
 const margin=.49*(1-1/scale);
 const limit=x=>Math.max(-margin,Math.min(margin,x));
 const x=limit(steady*(.016*sin(clock*.43)+.008*(mx-.5)*hand+(hx/384-.5)*sectionPush));
 const y=limit(steady*(.009*cos(clock*.28)+.008*(my-.5)*hand+(hy/256-.5)*sectionPush));
 const lit=(still?1:grade*(.47+.53*life))*(1-.85*ease(dark)),arrive=ease(blend*1.4);
 if(dark||blend<1)intensity*=arrive*(1-dark);
 const uniforms={
 rect,cam:[x,y,scale,W<800?1:0],mouse:[mx,my,still?0:hand*life,cursor[3]],
 hit:[K,E,hats,still?0:a.accent],
 tone:[D,B,still?0:cool,a.firstBeat?1:0],clock4:[clock,a.b,a.age,life],
 light:[gx/100,gy/100,gw/185,gh/185],ball:deepAt>0||pic==='path-doors'&&!still&&t<(r.lines.find(l=>/^Wider/.test(l.x))?.t??0)+.8?[-1,-1,.01,0]:[hx/384,hy/256,rad/256,0],
 story:[story,u,mode,intensity],hero:[lead(0),lead(1),intensity*(.71+.52*K+.55*story+.56*D),phase],
 impulse:[ease(a.age/1.52),a.impact,a.b,a.elapsed],extra:[r.tex.map?1:0,phaseClock,rest,still?-1:hats],
 grade:[canvas.width,canvas.height,lit,1],
 spin:r.tex.disc&&!still?wheelAt(s,t):[0,0,0,0],
 blend:[blend,(origin[0]-rect[0])/rect[2],(origin[1]-rect[1])/rect[3],still?0:deepAt>0?1+deepAt:pic==='singularity-tunnel'?ease((t-(r.lines.find(l=>/^Artificial/.test(l.x))?.t??Infinity))/.9):0], // the last one: the painted hall has gone dark behind the cube, or we have left the painting for the tunnel
 deep:[mix(lead(2),FRONT,story),blue,blocks,pic==='remember'&&!still?1-awakeAt(s,t):0],
 field:[.44+E*.65+D*.6,W<800?1.52:Math.min(1.72,Math.max(1.25,925/H)),intensity*(.62+E*.47+D*.36+story*.29),direction],
 };
 lastLead=[rect[0]+((lead(0)-.5-x)*scale+.5)*rect[2],rect[1]+((lead(1)-.5-y)*scale+.5)*rect[3]];
 function bind({p,loc}){
   gl.useProgram(p);
   for(const name in uniforms)if(loc[name])gl.uniform4fv(loc[name],uniforms[name]);
   if(loc.family)gl.uniform1i(loc.family,family);
   if(loc.material)gl.uniform1i(loc.material,material);
   if(loc.motif)gl.uniform1i(loc.motif,r.motif);
   if(loc.loose)gl.uniform1i(loc.loose,r.tex.info?1:0);
 }
 const art=r.tex.info?assemble(r,mood(r,t,s,a,still,...hands,rect,x,y,scale)):r.tex.art;
 for(const [unit,tex] of [art,r.tex.map||neutral,blend<1?reel:neutral,curve,r.tex.disc||neutral,r.tex.front||neutral,r.tex.info?pieces.depth:r.tex.map||neutral].entries()){
   gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex)
 }
 gl.disable(gl.BLEND);bind(bg);gl.drawArrays(gl.TRIANGLES,0,3);
 if(still||!life||intensity<.001)return;
 bind(threads);gl.uniform4fv(threads.loc.history,history);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
 const quality=1-tier*.2;
 for(const [kind,n] of [10,2750,970,940,288,0,1100,2].entries()){
   if(kind===7&&family!==5&&material!==14)continue;
   if(!n||kind===6&&(a.impact<.15||a.age>=1.52))continue;
   // MAX keeps the occasional travelling wake from accumulating under lyrics.
   gl.blendEquation(kind===6?gl.MAX:gl.FUNC_ADD);
   gl.uniform1i(threads.loc.mode,kind);
   gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,kind===0||kind===7?322:4,Math.floor(n*quality));
 }
 gl.blendEquation(gl.FUNC_ADD);gl.disable(gl.BLEND)
}
function stop(){
 dead=true;canvas.remove();
 for(const tex of textures)gl.deleteTexture(tex);
 gl.deleteProgram(bg.p);gl.deleteProgram(threads.p);
 textures.clear();
}
return {scene,frame,pointer,resize,stop,preload,quality:()=>({tier,pic:active?.pic,burning:!!previous,dark,width:canvas.width,height:canvas.height,fps:1000/avg})};
}
