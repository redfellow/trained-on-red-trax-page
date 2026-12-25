// Red Trax. Zero-Two Numb: the battle. Made by production/40cycles/zero-two-numb/battle/build.mjs: change it there, not here
window.BATTLE=(function(){
"use strict";
const SONG={"dur":314.4,"beats":[0.009,0.4996,0.9969,1.4993,2.0069,2.513,3.0136,3.518,4.0213,4.5252,5.028,5.5297,6.0313,6.5274,7.0202,7.5191,8.0147,8.5169,9.0186,9.5269,10.038,10.5474,11.0613,11.578,12.093,12.6152,13.1419,13.6691,14.1941,14.7147,15.2352,15.753,16.2713,16.7836,17.2891,17.788,18.283,18.7708,19.2569,19.7419,20.2269,20.7108,21.1997,21.6908,22.1797,22.6686,23.1597,23.6524,24.1458,24.6391,25.133,25.6263,26.1197,26.613,27.1069,27.6013,28.0963,28.5913,29.0863,29.5808,30.0763,30.5713,31.0663,31.5619,32.0569,32.5513,33.0458,33.5408,34.0358,34.5308,35.0269,35.5236,36.018,36.5124,37.0074,37.5019,37.9958,38.4902,38.9841,39.4769,39.9697,40.4641,40.9586,41.4536,41.9486,42.4436,42.9391,43.4341,43.9297,44.4241,44.9191,45.4136,45.9074,46.4024,46.8963,47.388,47.8791,48.3691,48.8613,49.3558,49.8547,50.3502,50.8441,51.3386,51.8352,52.3324,52.8302,53.3274,53.8213,54.3108,54.8047,55.2991,55.7947,56.2886,56.783,57.2774,57.7713,58.2663,58.7619,59.2558,59.7497,60.2436,60.7386,61.2336,61.7286,62.223,62.718,63.2119,63.7058,64.2019,64.6969,65.1913,65.6863,66.1808,66.6763,67.1708,67.6652,68.1602,68.6541,69.148,69.643,70.1369,70.6313,71.1269,71.6197,72.1152,72.6108,73.1058,73.6013,74.0962,74.5941,75.0951,75.5945,76.106,76.6199,77.1338,77.6477,78.1616,78.6743,79.1804,79.6827,80.1854,80.6799,81.1749,81.6693,82.1638,82.6582,83.1527,83.6471,84.1421,84.636,85.1304,85.6243,86.1193,86.6138,87.1082,87.6027,88.0971,88.5921,89.0877,89.5827,90.0782,90.5721,91.0671,91.5627,92.0571,92.551,93.0449,93.5388,94.0338,94.5277,95.0221,95.5171,96.0099,96.5049,97.0004,97.4954,97.9904,98.4838,98.9782,99.4732,99.9671,100.4632,100.9571,101.451,101.9449,102.4382,102.9327,103.4266,103.921,104.4149,104.9071,105.4004,105.8921,106.3843,106.8771,107.3682,107.8599,108.3532,108.8482,109.3477,109.8438,110.3404,110.8366,111.3327,111.8304,112.3271,112.8216,113.3154,113.806,114.2993,114.7943,115.2882,115.7832,116.2777,116.7727,117.2671,117.761,118.2549,118.7488,119.2421,119.7377,120.231,120.7249,121.2193,121.7138,122.2082,122.7032,123.1982,123.6932,124.1866,124.6816,125.176,125.6699,126.1638,126.6582,127.1516,127.646,128.1393,128.6332,129.1271,129.6199,130.1127,130.6066,131.1004,131.5949,132.0882,132.5832,133.0771,133.571,134.0671,134.5627,135.0566,135.5504,136.0443,136.5388,137.0316,137.526,138.0199,138.5127,139.0054,139.4993,139.9932,140.486,140.9793,141.4732,141.9654,142.4554,142.9454,143.4354,143.926,144.416,144.9066,145.396,145.8854,146.3738,146.866,147.3593,147.8527,148.3449,148.8371,149.3304,149.8271,150.3266,150.826,151.3227,151.8188,152.316,152.8132,153.3077,153.801,154.2916,154.776,155.2627,155.746,156.2288,156.7104,157.1927,157.676,158.1566,158.6338,159.1138,159.5943,160.0804,160.5671,161.0588,161.556,162.0538,162.5549,163.0588,163.5682,164.0754,164.5788,165.081,165.5782,166.0688,166.5599,167.0499,167.5399,168.0254,168.5116,168.9993,169.4877,169.976,170.4643,170.9527,171.4416,171.9299,172.4177,172.906,173.3943,173.8827,174.371,174.8593,175.3477,175.836,176.3249,176.8138,177.3021,177.7904,178.2788,178.7671,179.2554,179.7404,180.231,180.7188,181.2049,181.6927,182.1804,182.6677,183.1549,183.6427,184.1338,184.6188,185.106,185.5949,186.0816,186.5688,187.0571,187.5443,188.0321,188.5193,189.0077,189.496,189.9827,190.471,190.9593,191.4466,191.9349,192.4227,192.9099,193.3966,193.8843,194.3732,194.8604,195.3482,195.8366,196.3249,196.8127,197.3004,197.7888,198.276,198.7638,199.2527,199.7404,200.2277,200.7138,201.201,201.6893,202.1766,202.6632,203.1504,203.6366,204.1238,204.6116,205.0999,205.5871,206.0743,206.5616,207.0493,207.5366,208.0243,208.5116,208.9982,209.4849,209.9721,210.4593,210.9466,211.4338,211.9199,212.4049,212.8877,213.3688,213.8449,214.3171,214.7899,215.2616,215.7338,216.2071,216.6782,217.1488,217.621,218.0966,218.5777,219.0588,219.5366,220.0077,220.4782,220.951,221.4232,221.8993,222.3816,222.8599,223.336,223.8193,224.3127,224.8043,225.2966,225.7916,226.2804,226.7627,227.2477,227.7321,228.2121,228.6877,229.1638,229.6399,230.1149,230.591,231.0688,231.5449,232.0216,232.4982,232.976,233.4538,233.9316,234.4093,234.8877,235.366,235.8438,236.3216,236.8004,237.2782,237.756,238.2332,238.7104,239.1877,239.6649,240.1427,240.6204,241.0982,241.576,242.0543,242.5316,243.0066,243.481,243.9554,244.431,244.9043,245.3771,245.8493,246.3238,246.8027,247.2821,247.7627,248.2421,248.7177,249.196,249.6777,250.1538,250.6316,251.1066,251.586,252.0604,252.5377,253.0177,253.4988,253.9771,254.4638,254.9488,255.4349,255.9216,256.4099,256.891,257.3682,257.8499,258.3316,258.8121,259.2899,259.766,260.2399,260.7171,261.1999,261.6866,262.1677,262.6488,263.1293,263.6099,264.091,264.5721,265.0527,265.5338,266.0149,266.4954,266.976,267.4566,267.9382,268.4193,268.9004,269.3816,269.8616,270.3416,270.8221,271.3027,271.7827,272.2627,272.7443,273.2254,273.706,274.1871,274.6677,275.1488,275.6299,276.1116,276.5927,277.0727,277.5527,278.0332,278.5138,278.9949,279.4754,279.956,280.4349,280.9149,281.3938,281.8738,282.3538,282.8338,283.3138,283.7938,284.2727,284.7571,285.2371,285.7116,286.1843,286.6554,287.1266,287.5967,288.0657,288.5352,288.9952,289.458,289.9282,290.3963,290.8652,291.3358,291.8091,292.2841,292.7602,293.243,293.7241,294.2047,294.6852,295.1663,295.6497,296.1313,296.6124,297.0952,297.5763,298.0586,298.5419,299.0241,299.5069,299.9858,300.4674,300.9491,301.4286,301.9091,302.3913,302.873,303.3563,303.838,304.3224,304.808,305.2886,305.7686,306.2463,306.723,307.1997,307.6752,308.1491,308.6236,309.0974,309.5808,310.0669,310.5574,311.0447,311.5286,312.013,312.5037,312.9901,313.4682,313.935]};
// The pictures of the battle, from the folder that pictures.mjs makes. The opening needs the coffee ship and its close-ups; the rest come while the song plays
const FIRST=["espresso-a","close-1","close-2","close-3"],ORDER=["craft-top","craft-under","craft-rim","craft-wall","craft-coffee","craft-engine","craft-front","craft-back","craft-strut","hawk-wing","hawk-gun","hawk-top","hawk-basket","hawk-stones","hawk-necktop","hawk-neckside","hawk-roof","hawk-front","hawk-logs","hawk-keel","hawk-pod","hawk-engine","hawk-under","blast-1","blast-2","sun","cloud-1","cloud-2","cloud-3","rock-1","rock-2","rock-3","rock-4","bridge","men","bottle-cap","bench-plank","hull-2","coffee-spoon","bucket","cube-panel","engine-cap","hull-1","cup-front","cup-side","cup-foam","cup-room","bath","bridge-empty"];
// Where a picture is solid, so that no shot hits the empty space beside a ship
function SOLID_AT(p){const w=96,h=Math.round(96*p.height/p.width),g=new OffscreenCanvas(w,h).getContext("2d",{willReadFrequently:true});g.drawImage(p,0,0,w,h);const a=g.getImageData(0,0,w,h).data;return(x,y)=>{const i=Math.floor(x*w),j=Math.floor(y*h);for(const [u,v] of[[0,0],[2,0],[-2,0],[0,2],[0,-2]]){const q=i+u,r=j+v;if(q<0||r<0||q>=w||r>=h||a[(r*w+q)*4+3]<200)return false}return true}}
async function PICTURE(base,n){let e;for(let i=0;i<3;i++)try{const r=await fetch(base+n+".webp");if(!r.ok)throw new Error("no picture "+n+" ("+r.status+")");return await createImageBitmap(await r.blob(),{premultiplyAlpha:"premultiply"})}catch(x){e=x;await new Promise(ok=>setTimeout(ok,600*(i+1)))}throw e}

// Whole worlds to fly through, drawn dot by dot: a river of coffee between dunes of milk foam, and the whirlpool that everybody ends up in.
// Each is a shape that says how far it is to the nearest thing, and rays walk along it. The ships fly in the same space: they go behind a dune, not over it
// Where the river and the whirlpool wind. The same in the shaders below
const RIVER=z=>16*Math.sin(z*.013)+9*Math.sin(z*.031+1),ARCH=130,FUNNEL=z=>[9*Math.sin(z*.021),7*Math.sin(z*.017+2)];
// Clouds, bubbles and grain, worked out once and laid side by side without a seam. r: large shapes, g: fine ones, b: bubbles, a: other large shapes
const MAP_F=`#version 300 es
precision highp float;in vec2 v;out vec4 o;
float h(vec2 p,float n,float s){p=mod(p,n);p=fract(p*vec2(.1031,.1130)+s*.317);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*17.3+p.y*3.1);}
float n1(vec2 p,float n,float s){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i,n,s),h(i+vec2(1,0),n,s),f.x),mix(h(i+vec2(0,1),n,s),h(i+1.,n,s),f.x),f.y);}
float cloud(vec2 u,float n,float s){float a=.5,k=0.;for(int i=0;i<6;i++){k+=a*n1(u*n,n,s+float(i));n*=2.;a*=.5;}return k;}
float bubbles(vec2 u,float n,float s){vec2 p=u*n,i=floor(p);float k=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 c=i+vec2(x,y);float r=.35+.62*h(c,n,s+3.);vec2 e=c+.2+.6*vec2(h(c,n,s),h(c,n,s+1.))-p;k=max(k,r*sqrt(max(0.,1.-dot(e,e)/(r*r))));}return k;}
void main(){vec2 u=v*.5+.5;o=vec4(cloud(u,4.,1.),cloud(u,24.,9.),max(bubbles(u,7.,2.),.62*bubbles(u,17.,5.)),cloud(u,5.,21.));}`;
const WORLD_HEAD=`#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform mat4 uView;uniform vec4 uProj;uniform vec3 uCam,uSunDir;uniform float uTime,uPx,uFold,uBeat,uK;uniform sampler2D uMap;uniform vec4 uL[8];uniform vec3 uLc[8];uniform vec4 uShip[2];
const vec3 KEY=normalize(vec3(-.55,.70,.46));
vec4 map(vec2 p,float lod){return textureLod(uMap,p,lod);}
vec3 lamps(vec3 P,vec3 N,vec3 V,float wet,out vec3 shine){vec3 c=vec3(0);shine=vec3(0);for(int i=0;i<8;i++){if(uL[i].w<=0.)continue;vec3 s=uL[i].xyz-P;float q=dot(s,s),k=uL[i].w/(1.+q*.05);s/=sqrt(q+.01);c+=uLc[i]*k*max(0.,(dot(N,s)+.25)/1.25);shine+=uLc[i]*k*pow(max(0.,dot(reflect(-s,N),V)),24.)*wet;}return c;}
void deep(vec3 P){float z=max(.05,-dot(vec3(uView[0].z,uView[1].z,uView[2].z),P-uCam));gl_FragDepth=clamp(.5+.5*(uProj.w/z-uProj.z),0.,1.);}
`;
const DUNES_F=WORLD_HEAD+`
float path(float z){return 16.*sin(z*.013)+9.*sin(z*.031+1.);}
float high(vec2 p,float t){ // the dunes. The river has cut its way through them
	float d=abs(p.x-path(p.y)),w=smoothstep(8.,30.,d);float big=map(p/330.,2.).r,mid=map(p/140.+.3,3.).a,l=max(0.,log2(t*uPx*8.)),b=map(p/118.,l).b,s=map(p/43.+.4,l+1.).b;
	return w*(4.+30.*max(0.,big-.36)+8.*(mid-.35)+(9.5*b+2.6*s)*(.35+.65*w))-1.3+1.5*s*smoothstep(6.,11.,d);
}
float arch(vec3 p){float i=floor(p.z/${ARCH}.+.5)*${ARCH}.;vec2 q=vec2(length(vec2(p.x-path(i),p.y+1.))-24.,p.z-i);vec2 e=max(abs(q)-vec2(.7,1.8),0.);return length(e)-1.6;}
void main(){
	vec3 dir=normalize(transpose(mat3(uView))*vec3(v/uProj.xy,-1.)),p;float t=.4,sea=dir.y<-1e-4?-uCam.y/dir.y:1e5,end=min(sea,330.),h=0.,a=0.;bool hit=false;
	for(int i=0;i<84;i++){p=uCam+dir*t;if(t>end||dir.y>0.&&p.y>38.)break;h=p.y-high(p.xz,t);a=arch(p);float k=min(h*.52,a);if(k<.0016*t){hit=true;break;}t+=max(k,.004*t);}
	vec3 c;if(!hit&&sea>330.)discard;if(!hit)t=sea;p=uCam+dir*t;vec3 V=-dir,N,shine;float low=max(0.,log2(t*uPx*3.));
	float dark=1.;for(int i=0;i<2;i++){if(uShip[i].w<=0.)continue;vec2 q=(p.xz-uShip[i].xz-KEY.xz/KEY.y*(p.y-uShip[i].y))/uShip[i].w;dark*=1.-.72*exp(-dot(q,q)*3.);}
	if(!hit){ // the coffee: black and shiny, with cream that the stream has drawn out into lines
		vec2 u=vec2(p.x-path(p.z),p.z);vec4 m=map(u/vec2(23.,150.)+vec2(0.,uTime*.02),low),w=map(u/vec2(19.,27.)+uTime*vec2(.02,.09),low),x=map(u/vec2(9.,13.)-uTime*vec2(.03,-.05),low);
		vec4 y=map(u/vec2(7.,2.3)+uTime*vec2(.05,.22),low);N=normalize(vec3((w.r-.5)*.30+(x.g-.5)*.12,1.,(w.a-.5)*.26+(x.r-.5)*.12+(y.g-.5)*.34*exp(-t*.012)));vec3 r=reflect(dir,N);r.y=abs(r.y);float s=dot(r,uSunDir),f=.04+.96*pow(1.-max(0.,dot(N,V)),5.);
		float shore=smoothstep(1.0,.05,-high(p.xz,t)),cream=smoothstep(.60,.66,m.r+.14*(w.g-.5))*.8;cream=max(cream,shore*smoothstep(.30,.55,w.b+.25*shore));
		c=vec3(.020,.007,.003)+vec3(1.,.05,.02)*(smoothstep(.950,.985,s)*1.9+.30*pow(max(0.,s),12.))*(.45+f);c+=vec3(.10,.014,.009)*f;vec3 l=lamps(p,N,V,3.,shine);
		c=mix(c,vec3(.62,.45,.30)*(.16+.5*max(0.,dot(N,KEY)))*(.7+.5*w.b),cream)*mix(1.,dark,.8);c+=l*mix(vec3(.03,.012,.005),vec3(.5,.38,.26),cream)+shine;
	}
	else{
		bool stone=a<h*.52;float e=.10+.004*t;
		if(stone){vec2 q=vec2(e,0);N=normalize(vec3(arch(p+q.xyy)-arch(p-q.xyy),arch(p+q.yxy)-arch(p-q.yxy),arch(p+q.yyx)-arch(p-q.yyx)));}
		else{float g=high(p.xz,t);N=normalize(vec3(g-high(p.xz+vec2(e,0),t),e,g-high(p.xz+vec2(0,e),t)));vec4 m=map(p.xz/17.,low),n=map(p.xz/5.,low);N=normalize(N+vec3(m.g-.5,0.,n.g-.5)*.45);}
		vec4 m=map(p.xz/71.,low),n=map(p.xz/11.+p.y*.02,low);float sun=1.;for(int i=1;i<9;i++){float s=float(i*i)*.55+.6;vec3 q=p+N*.4+uSunDir*s;sun=min(sun,.5+(q.y-high(q.xz,t+s))/(s*.10+.2));if(sun<0.)break;}sun=clamp(sun,0.,1.);
		vec3 base;if(stone){float i=floor(p.z/${ARCH}.+.5)*${ARCH}.,z=p.z-i;vec2 q=vec2(p.x-path(i),p.y+1.);float round_=atan(q.x,q.y)*24.;vec4 g=map(vec2(round_,z*1.3+length(q))/19.,low);base=vec3(.74,.56,.37)*(.62+.6*g.g);base=mix(base,vec3(.55,.03,.015),smoothstep(.12,.0,abs(abs(z)-1.45)-.32));base*=mix(.42,1.,smoothstep(.36,.46,g.r));base*=1.-.6*smoothstep(.05,.0,abs(fract(round_/6.)-.5)-.0);}
		else{base=vec3(.78,.62,.45)*(.62+.55*n.g);float soak=smoothstep(.575,.60,m.r+.05*(n.g-.5));base=mix(base,vec3(.115,.045,.018)*(.6+.8*n.g),soak);float b=map(p.xz/118.,low).b,b2=map(p.xz/43.+.4,low).b,b3=map(p.xz/9.,low).b;base*=(.40+.70*smoothstep(.0,.5,b))*(.55+.55*smoothstep(.0,.5,b2))*(.78+.34*b3);base=mix(base,vec3(.10,.04,.016),smoothstep(1.6,.0,p.y+.8*n.r));}
		float key=max(0.,dot(N,KEY)),rim=pow(1.-max(0.,dot(N,V)),3.);vec3 l=lamps(p,N,V,.3,shine);
		c=base*(vec3(.035,.028,.026)+vec3(.62,.52,.42)*key*key*dark+vec3(1.15,.085,.035)*max(0.,dot(N,uSunDir)+.12)*sun+l)+vec3(1.,.07,.03)*rim*.5*sun*(.4+base)+shine;
	}
	float far=1.-exp(-pow(t/210.,2.2)*2.2);c=mix(c,vec3(.075,.0075,.005)*(1.+2.2*pow(max(0.,dot(dir,uSunDir)),10.)),far);if(t>300.)c=mix(c,vec3(.075,.0075,.005)*(1.+2.2*pow(max(0.,dot(dir,uSunDir)),10.)),.6);
	o=vec4(c,1);deep(p);
}`;
const SWIRL_F=WORLD_HEAD+`
const float TAU=6.2831853,TW=.075;
vec2 mid(float z){return vec2(9.*sin(z*.021),7.*sin(z*.017+2.));}
float turn(vec2 q,float z){return atan(q.y,q.x)*uFold+z*TW*uFold*.5+uTime*1.1;} // the arms wind down the walls
float wall(vec3 p,out float s){vec2 q=p.xy-mid(p.z);float r=length(q),a=atan(q.y,q.x)/TAU;s=turn(q,p.z);vec4 m=map(vec2(a*2.+p.z*TW/TAU,p.z/95.),0.),n=map(vec2(a*6.+p.z*TW*3./TAU,p.z/37.+uTime*.05),0.);
	return 11.5+1.5*sin(s+2.2*(m.r-.5))+2.6*(m.a-.5)+.7*n.b-r;}
void main(){
	vec3 dir=normalize(transpose(mat3(uView))*vec3(v/uProj.xy,-1.)),p;float t=.3,s=0.,k=0.;
	for(int i=0;i<64;i++){p=uCam+dir*t;k=wall(p,s);if(k<.002*t+.01||t>190.)break;t+=max(k*.55,.02);}
	float x,e=.12+.004*t;vec3 q=vec3(e,0,0);float w=wall(p,s);vec3 N=-normalize(vec3(w-wall(p+q.xyy,x),w-wall(p+q.yxy,x),w-wall(p+q.yyx,x)));vec3 V=-dir,shine;
	vec2 c2=p.xy-mid(p.z);float a=atan(c2.y,c2.x)/TAU,low=max(0.,log2(t*uPx*9.));vec4 m=map(vec2(a*2.+p.z*TW/TAU,p.z/95.),low),n=map(vec2(a*6.+p.z*TW*3./TAU,p.z/37.+uTime*.05),low),g=map(vec2(a*16.+p.z*TW*8./TAU,p.z/11.),low);
	float f=sin(s+2.2*(m.r-.5)+3.4*(n.a-.5));float cream=smoothstep(.36,.62,f+.55*(g.g-.5)+.5*(n.b-.4)),edge=smoothstep(.20,.0,abs(f-.30+.55*(g.g-.5)+.5*(n.b-.4)))*.7,line=smoothstep(.10,.02,abs(fract(f*3.+n.r)-.5))*smoothstep(-.9,-.1,f)*.55;
	float foam=smoothstep(.30,.62,g.b)*cream;vec3 base=mix(vec3(.016,.005,.002)*(.6+.9*n.r),vec3(1.05,.84,.60)*(.50+.55*g.g)*(.42+.75*n.b),cream);base=mix(base,vec3(.52,.19,.045),max(edge,line)*(1.-.4*cream));
	float wet=mix(.55,.10,cream);N=normalize(N+vec3(g.g-.5,g.r-.5,0.)*mix(.10,.6,cream)*exp(-t*.03));
	vec3 l=lamps(p,N,V,wet,shine);float key=max(0.,dot(N,KEY)*.6+.4),open=.55+.45*smoothstep(-1.,.6,-f);
	vec3 c=base*(vec3(.030,.022,.018)+vec3(.74,.62,.50)*key*key*open+mix(l,vec3(dot(l,vec3(.4,.5,.1)))*vec3(1.,.62,.36),.6)*mix(.35,.55,cream))+shine*vec3(1.,.55,.3)*.5;c+=vec3(1.,.55,.28)*pow(max(0.,dot(reflect(dir,N),normalize(vec3(0.,.3,-1.)))),18.)*wet*.30;
	// far down something glows: red at first, and then there is nothing
	float far=1.-exp(-pow(t/88.,2.));vec3 glow=mix(vec3(.62,.040,.014),vec3(.002),uK)*(1.+.35*uBeat);c=mix(c,glow,far);if(uK>0.){float end=150.*(1.-uK)+10.;c*=(1.-smoothstep(min(10.,end-4.),end,t))*(1.-smoothstep(.80,1.,uK));}
	o=vec4(c,1);deep(p);
}`;
// Inside the broken mug: a shaft of pipes and ribs, full of beer. At its end there is foam, and the light of the sauna behind it. uK: how near the end is, 0 to 1
const LEAKWAY=z=>[5*Math.sin(z*.045),4*Math.sin(z*.037)],LEAK_END=-74;
const LEAK_F=WORLD_HEAD+`
uniform sampler2D uSkin;const float TAU=6.2831853;
vec2 mid(float z){return vec2(5.*sin(z*.045),4.*sin(z*.037));}
float tri(float x){return abs(fract(x*.5)*2.-1.);}
float wall(vec3 p){
	vec2 q=p.xy-mid(p.z);float r=mix(length(q),pow(dot(q*q,q*q),.25),.55),a=atan(q.y,q.x),z=abs(fract(p.z/9.)-.5)*9.;
	float R=7.-1.25*smoothstep(1.55,.55,z)-.55*step(.5,fract(a/TAU*8.+floor(p.z/9.)*.37))*smoothstep(1.2,1.5,z)*smoothstep(4.3,4.0,z);R+=.5*(map(vec2(a/TAU*3.,p.z/40.),1.).a-.5);
	float t=a+p.z*.035,s=(fract(t/TAU*5.)-.5)*TAU/5.;vec2 c=length(q)*vec2(cos(s),sin(s))-vec2(5.55,0.);float pipe=length(c)-.42-.13*smoothstep(.55,.4,abs(fract(p.z/4.5)-.5)*4.5);
	return min(R-r,pipe);
}
void main(){
	vec3 dir=normalize(transpose(mat3(uView))*vec3(v/uProj.xy,-1.)),p;float t=.2,k;for(int i=0;i<84;i++){p=uCam+dir*t;k=wall(p);if(k<.002*t||t>90.)break;t+=max(k*.66,.015);}
	float foamAt=dir.z<-.01?(${LEAK_END}.+1.6*(map(p.xy/31.,2.).b-.4)-uCam.z)/dir.z:1e4;bool foam=foamAt<t&&foamAt>0.;if(foam){t=foamAt;p=uCam+dir*t;}
	vec3 V=-dir,c,shine=vec3(0),ahead=normalize(vec3(mid(uCam.z-26.)-uCam.xy,-26.));float low=max(0.,log2(t*uPx*40.)),toward=max(0.,dot(dir,ahead));
	vec2 u2=vec2(atan(dir.y-ahead.y,dir.x-ahead.x)/TAU,.0);float ray=map(vec2(u2.x*2.,uTime*.03),2.).r*.6+map(vec2(u2.x*4.+.3,uTime*-.05),1.).a*.4;
	vec3 beer=vec3(.20,.036,.004)*(.25+.75*toward*toward*toward)+vec3(1.15,.44,.07)*(.16+.85*uK*uK)*pow(toward,mix(26.,5.,uK))*(.35+1.5*ray*ray);
	if(foam){vec4 a=map(p.xy/13.,low),b=map(p.xy/4.7+.3,low);float n=.35+.65*smoothstep(.0,.5,a.b),m=.55+.45*smoothstep(.0,.5,b.b);c=vec3(1.25,.92,.55)*n*m*(.5+.8*uK)*(.6+.6*a.g);}
	else{
		vec2 e=vec2(.03+.003*t,0.);vec3 N=normalize(vec3(wall(p+e.xyy)-wall(p-e.xyy),wall(p+e.yxy)-wall(p-e.yxy),wall(p+e.yyx)-wall(p-e.yyx)));vec2 q=p.xy-mid(p.z);float a=atan(q.y,q.x)/TAU,z=abs(fract(p.z/9.)-.5)*9.;
		bool pipe=length(q)<6.05&&abs(length(q)-5.55)<.62&&z>1.45;vec3 skin=textureLod(uSkin,vec2(tri(a*8.),tri(p.z/5.5)),max(0.,log2(t*uPx*190.))).rgb;vec4 g=map(vec2(a*6.,p.z/9.),low);
		vec3 base=skin*skin*1.5;if(pipe)base=vec3(.42,.22,.10)*(.55+.7*g.g);if(z<1.45){base=vec3(.30,.17,.09)*(.5+.8*g.g);float d=length(vec2((fract(a*18.)-.5)*2.2,z*1.6));c=vec3(2.6,.20,.05)*smoothstep(.42,.12,d)*step(.45,fract(floor(a*18.)*.618+floor(p.z/9.)*.37));}
		else c=vec3(0);
		vec3 l=lamps(p,N,V,.9,shine);float head=max(0.,dot(N,V)),caustic=smoothstep(.50,.72,map(p.zy/14.+uTime*vec2(.05,.03),low).a+.22*map(p.xz/6.-uTime*.05,low).b);
		vec3 fore=normalize(vec3(mid(p.z-20.),p.z-20.)-p);float cave=smoothstep(8.6,5.4,length(q))*.75+.25;c+=base*cave*(vec3(.07,.026,.014)+vec3(1.,.66,.32)*head*head*.75/(1.+t*t*.012)+vec3(1.5,.60,.12)*max(0.,dot(N,fore))*(.30+1.5*uK)+l+vec3(1.,.55,.16)*caustic*(.25+.5*uK))+shine*.5+vec3(1.,.6,.25)*pow(max(0.,dot(reflect(dir,N),fore)),14.)*(.12+.5*uK);
	}
	vec3 thru=exp(-t*vec3(.012,.036,.085));c=c*thru+beer*(1.-exp(-t*.042));float mote=smoothstep(.40,.62,map(dir.xy*5.+vec2(0.,uTime*.11)+uCam.xy*.05,1.).b);c+=beer*mote*.30;c*=.55+.45*smoothstep(1.35,.35,length(v));
	o=vec4(c,1);deep(p);
}`;
// The sauna behind the window, seen from within: he sits there, we go past him and out. The room is 11 wide and 8 high, the window is at z=-16
const ROOM_F=WORLD_HEAD+`
uniform sampler2D uSkin,uMen;
vec2 slab(vec3 o,vec3 i,vec3 a,vec3 b){vec3 x=(a-o)*i,y=(b-o)*i,n=min(x,y),f=max(x,y);return vec2(max(max(n.x,n.y),n.z),min(min(f.x,f.y),f.z));}
void main(){
	vec3 dir=normalize(transpose(mat3(uView))*vec3(v/uProj.xy,-1.)),iv=1./(dir+1e-6),lo=vec3(-5.5,0.,-16.),hi=vec3(5.5,8.,3.);if(uCam.z<-16.1)discard;
	float t=slab(uCam,iv,lo,hi).y;int id=0;vec3 p=uCam+dir*t;
	if(p.z<-15.98){vec2 w=abs(p.xy-vec2(0.,4.4))-vec2(3.0,2.7);if(max(w.x,w.y)<0.){vec3 q=uCam+dir*(-17.2-uCam.z)/dir.z;vec2 g=abs(q.xy-vec2(0.,4.4))-vec2(3.0,2.7);if(max(g.x,g.y)<0.)discard;id=4;}else if(max(w.x,w.y)<.45)id=5;}
	vec2 h=slab(uCam,iv,vec3(2.7,0.,-15.),vec3(5.5,2.1,1.));if(h.x<h.y&&h.x>0.&&h.x<t){t=h.x;id=1;}h=slab(uCam,iv,vec3(4.4,2.1,-15.),vec3(5.5,3.9,1.));if(h.x<h.y&&h.x>0.&&h.x<t){t=h.x;id=1;}
	h=slab(uCam,iv,vec3(-5.2,0.,-13.2),vec3(-2.6,3.0,-10.6));if(h.x<h.y&&h.x>0.&&h.x<t){t=h.x;id=2;}
	vec3 rock=vec3(0);for(int i=0;i<10;i++){float j=float(i);vec3 c0=vec3(-4.72+.55*mod(j,4.)+.27*step(3.5,j)-.05*step(7.5,j)+.3*step(7.5,j),2.98+.12*sin(j*5.)+.42*step(7.5,j),-12.75+.82*floor(j/4.)+.12*sin(j*3.)-.9*step(7.5,j)),o=uCam-c0;float r=.46+.10*sin(j*7.+1.),b=dot(o,dir),h2=b*b-dot(o,o)+r*r;if(h2>0.){float d=-b-sqrt(h2);if(d>0.&&d<t){t=d;id=3;rock=(o+dir*d)/r;}}}
	p=uCam+dir*t;vec3 V=-dir,N,shine;float low=max(0.,log2(t*uPx*60.));
	if(id==0||id==5){vec3 a=min(abs(p-lo),abs(p-hi));N=a.x<a.y&&a.x<a.z?vec3(-sign(p.x),0,0):a.y<a.z?vec3(0,p.y>4.?-1.:1.,0):vec3(0,0,p.z<-6.?1.:-1.);}
	else if(id==4)N=vec3(0,0,1);else if(id==3){vec4 r=map(p.xy/3.+p.z*.3,low);N=normalize(rock+(vec3(r.g,r.r,r.a)-.5)*.7);}else{vec3 c0=id==2?vec3(-3.9,1.5,-11.9):p.y>2.11?vec3(4.95,3.,-7.):vec3(4.1,1.05,-7.),s=id==2?vec3(1.3,1.5,1.3):p.y>2.11?vec3(.55,.9,8.):vec3(1.4,1.05,8.),d=abs((p-c0)/s);N=d.x>d.y&&d.x>d.z?vec3(sign(p.x-c0.x),0,0):d.y>d.z?vec3(0,1,0):vec3(0,0,sign(p.z-c0.z));}
	// boards along the room, or along the wall at its end
	vec2 u=abs(N.x)>.5?p.zy:abs(N.y)>.5?p.zx:p.xy;float wide=id==1?.55:.95,row=u.y/wide,i=floor(row),f=fract(row),gap=smoothstep(.0,.05+.03*low,min(f,1.-f));vec4 m=map(vec2(u.x/16.+i*.37,row*.21),low),n=map(vec2(u.x/5.+i*.71,row*.9),low);
	vec3 base=vec3(.80,.37,.10)*(.50+.45*fract(i*.618)*.6+.45*m.g+.35*(n.r-.5))*(.22+.78*gap),own=vec3(0);if(id==5)base=vec3(.42,.19,.06)*(.6+.6*n.g);if(id==4)base=vec3(.20,.12,.08);
	if(id==2){vec2 q=vec2(abs(N.x)>.5?(p.z+13.2)/2.6:(p.x+5.2)/2.6,p.y/3.);if(N.y>.5){vec4 r=map(p.xz/7.,low);own=vec3(1.9,.38,.05)*smoothstep(.36,.0,r.b)*(.8+.4*uBeat);base=vec3(.16,.10,.08)*(.4+1.6*r.b);}else{vec3 k=textureLod(uSkin,vec2(mix(.035,.29,q.x),mix(.93,.645,q.y)),max(0.,log2(t*uPx*110.))).rgb;base=k*k;own=k*k*1.6*smoothstep(.35,.7,k.r)*(.8+.4*uBeat);}}
	if(id==3){base=vec3(.13,.075,.05)*(.4+.9*n.g);own=vec3(2.2,.42,.05)*pow(max(0.,-N.y*.6+.55),2.)*(.8+.4*uBeat);}
	vec3 stove=vec3(-3.9,3.6,-11.9)-p;float q=dot(stove,stove);stove/=sqrt(q);vec3 l=lamps(p,N,V,.2,shine);
	vec3 c=base*(vec3(.20,.13,.08)+vec3(1.5,.62,.18)*(max(0.,dot(N,stove))*.85+.15)*13./(8.+q)*(.9+.25*uBeat)+vec3(1.1,.10,.05)*max(0.,-N.z*0.+dot(N,normalize(vec3(0.,4.6,-17.)-p)))*.55*smoothstep(17.,3.,length(p-vec3(0.,4.6,-16.)))+l)+own+shine*.3;
	float corner=min(min(abs(p.x-lo.x),abs(p.x-hi.x)),min(p.y,8.-p.y));{vec3 k=min(p-lo,hi-p);float a=min(k.x,k.y),d=max(min(k.x,k.y),min(max(k.x,k.y),k.z));c*=.30+.70*smoothstep(.0,2.6,abs(N.z)>.5?a:min(d,k.z+.8));}
	// him
	{vec3 at=vec3(3.25,0.,-8.6),to=normalize(vec3(uCam.x-at.x,0.,uCam.z-at.z)),r=vec3(to.z,0.,-to.x);float d=dot(at-uCam,to)/dot(dir,to);if(d>0.&&d<t+2.4&&p.x>2.6||d>0.&&d<t){vec3 g=uCam+dir*d;vec2 w=vec2(dot(g-at,r)/3.55+.5,g.y/5.4);if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){vec4 k=textureLod(uMen,vec2(w.x*.245,.99-w.y*.485),max(0.,log2(d*uPx*105.)));float a=smoothstep(.35,.65,k.a);vec3 s=k.rgb/max(k.a,.01);vec3 man=s*s*(vec3(.30,.20,.13)+vec3(1.5,.70,.26)*(.45+.55*smoothstep(1.,.0,w.x))*.85+l*.5);c=mix(c,man,a);if(a>.5)p=g;}}}
	c=mix(c,vec3(.34,.115,.03)*(.7+.5*map(dir.xy*1.7+uTime*.03,2.).r),1.-exp(-t*.020));o=vec4(c,1);deep(p);
}`;

// Zero-Two Numb: a space battle in worn print ink. Everything follows from the time in the song, so any moment can be drawn on its own.
// engine.js draws, song.js knows the beats, scenes.js tells what happens. ENGINE(canvas, sprites) gives {draw(scene)}.
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ease=x=>{x=clamp(x);return x*x*(3-2*x)},ramp=(t,a,b)=>ease((t-a)/(b-a));
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>add(a,b,-1),mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(...a),norm=a=>mul(a,1/(len(a)||1)),mix3=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)];
const rnd=(a,b=0,c=0)=>{let x=Math.imul(a|0,73856093)^Math.imul(b|0,19349663)^Math.imul(c|0,83492791);x^=x>>>16;x=Math.imul(x,0x7feb352d);x^=x>>>15;x=Math.imul(x,0x846ca68b);x^=x>>>16;return(x>>>8)/16777216};
const GLOW=0,BALL=1,SPARK=2,FIRE=3,RING=4,STEAM=5,BEAM=6,SHIELD=7,BUBBLE=8,JET=9,TOW=13;
const BONE=[1,.83,.6],RED=[1,.045,.018],AMBER=[1,.5,.12],LEAF=[.62,.86,.2],HOT=[1,.62,.3];

const NOISE=`
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
float dots(vec2 px,float size,float v){px=mat2(.866,.5,-.5,.866)*px/size;vec2 q=fract(px)-.5;return smoothstep(-.12,.12,v*.78-length(q));}
`;
const QUAD_V=`#version 300 es
out vec2 v;void main(){v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(v,0,1);}`;
// ---- Space itself: the red sun, torn rays, a planet, and the pattern behind it all
const BACK_F=`#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform float uTime,uAspect,uPx,uRays,uSpin,uDim;uniform vec4 uSun,uPlanet;uniform vec3 uSunInk,uFill;
uniform sampler2D uSunTex;uniform float uHasSun;uniform float uTrip,uTravel,uTwist,uFold,uFoldTo,uWipe,uStep,uStepAge,uPsy,uHole,uZoom;uniform vec2 uHub;uniform float uStars,uFoc;uniform vec3 uCF,uCR,uCU;
${NOISE}
const float TAU=6.2831853;
vec3 tone(float t){ // the colours of the paintings: red, rust, bone, and one dusky plum
	t=fract(t)*4.;vec3 c[4]=vec3[4](vec3(.80,.045,.022),vec3(.62,.20,.07),vec3(.58,.44,.30),vec3(.26,.07,.17));int i=int(t);return mix(c[i],c[(i+1)%4],smoothstep(.2,.8,fract(t)));
}
float ln(float d,float w){return 1.-smoothstep(w*.5,w*1.6,abs(d));}
float worn(vec2 p){return .55+.45*smoothstep(.30,.62,vn(p*9.));} // lines of old print, not of neon
float sn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
vec3 ripples(vec2 p,float fold){ // rings from the sun that bend on their way, like heat. Nothing is mirrored
	float r=length(p)+1e-4,far=smoothstep(.15,1.6,r);vec2 q=p*1.1+vec2(uTime*.035,-uTime*.02);
	float bend=(.7*sn(q*1.25+.8*sn(q*.9+uTime*.04))+.3*sn(q*2.3+4.)-.5)*far;
	float z=log(r)*2.1+bend*1.9-uTravel*.8,ring=floor(z),f=z-ring,w=max(fwidth(z)*1.1,.012);if(w>.5)return vec3(0);
	float lit=mod(ring,fold)==mod(-floor(uStep/fold),fold)?exp(-uStepAge*.9):0.;vec3 k=tone(ring*.27);
	return worn(p)*k*(ln(min(f,1.-f),w)*(.75+.5*lit)+ln(f-.16,w*.7)*.28+.10*exp(-f*5.)*(1.+lit));
}
vec3 figures(vec2 p,float fold){ // few and thin: triangles one inside another, squares when three becomes four
	vec3 c=vec3(0);float r=length(p)+1e-4,z=log(r)*1.35-uTravel*.8,base=floor(z);
	for(int j=-2;j<=2;j++){float id=base+float(j),R=exp((id+uTravel*.8)/1.35),lit=mod(id,fold)==mod(-floor(uStep/fold),fold)?exp(-uStepAge*.9):0.;
		float s=TAU/fold,a=atan(p.y,p.x)+uSpin*.18+uTwist*.35*log(R)+id*s*.5;a=mod(a,s)-s*.5;
		float d=r*cos(a)/R-(fold<3.5?.62:.80),w=max(uPx/R*1.5,.007);
		c+=tone(id*.27)*(ln(d,w)*(.85+.5*lit)+.07*(1.+lit)*exp(-abs(d)*11.)*step(d,0.));}
	return c*worn(p);
}
vec3 night(vec2 p){ // the far stars: they stand still in space, thousands of them, and a faint road of dust goes through them
	vec3 d=normalize(uCF+(uCR*p.x+uCU*p.y)/uFoc),c=vec3(0);vec2 q=vec2(atan(d.x,-d.z),asin(clamp(d.y,-1.,1.)));
	float road=q.y-.42*q.x-.10+.10*sin(q.x*2.3),dust=fbm(q*5.+3.),mist=exp(-road*road*16.);c+=mix(vec3(.030,.011,.007),vec3(.034,.024,.017),dust)*mist*smoothstep(.30,.75,dust);
	for(int i=0;i<4;i++){float n=16.*pow(1.95,float(i));vec2 g=q*n,id=floor(g);float h=h1(id+float(i)*17.3+.5),a=h1(id+float(i)*5.1+91.7);if(h<.93-.13*mist)continue;
		vec2 at=id+.15+.7*vec2(a,fract(a*37.7)),e=(at-g)/n*uFoc;float big=pow(fract(h*57.3),14.),s=uPx*(.75+1.5*big),l=.05+.34*pow(fract(a*91.3),2.)+1.5*big;l*=.86+.14*sin(uTime*(.6+2.*a)+h*40.);
		float r=length(e);vec3 ink=a<.10?vec3(1.,.36,.20):a<.42?vec3(1.,.80,.56):vec3(1.,.93,.83);c+=ink*l*(exp(-r*r/(s*s))+big*.10*exp(-r/(uPx*5.)));}
	return c;
}
vec3 weave(vec2 p,float fold){return (uPsy<.5?ripples(p,fold):figures(p,fold))*smoothstep(.02,.16,length(p));}
void main(){
	vec2 p=v*vec2(uAspect,1.),px=gl_FragCoord.xy;vec3 c=vec3(.0022,.0014,.0012);
	c+=vec3(.030,.003,.002)*pow(fbm(p*1.3+vec2(uTime*.01,3.)),2.5);
	vec2 s=p-uSun.xy;float r=length(s),R=uSun.z;if(uStars>.001)c+=night(p)*uStars;
	if(uRays>.001){ // torn paper rays, as in the paintings
		float a=mod(atan(s.y,s.x)+uSpin*.12,TAU),k=a/TAU*11.,i=mod(floor(k),11.),f=abs(fract(k)-.5);float w=.10+.16*h1(vec2(i,4.));
		float edge=w*smoothstep(R*.9,R*3.5,r)+.05*(fbm(vec2(r*9.,i*7.))-.5)+.02*(vn(vec2(r*60.,i))-.5);
		float m=smoothstep(.006,-.006,f-edge)*smoothstep(R*1.1,R*2.6,r-.5*h1(vec2(i,9.)));
		float g=.55+.45*vn(px*.35);c=mix(c,vec3(.17,.004,.004)*g*(.6+.6*fbm(p*14.)),m*uRays);
		float rim=smoothstep(.02,.0,abs(f-edge))*m;c+=vec3(.5,.3,.17)*rim*.16*uRays*step(.45,vn(px*.22));
	}
	if(uSun.w>0.){
		float m=smoothstep(uPx*1.5,-uPx*1.5,r-R-.004*(fbm(vec2(atan(s.y,s.x)*18.,2.))-.5));
		float shade=.55+.45*(s.y/R*.5+.5);float ink=.72+.28*dots(px,5.,.55+.35*shade)+.18*(fbm(p*30.)-.5);
		float g=atan(s.y,s.x),far=max(r-R,0.)/R;
		if(uHasSun>.5){vec2 q=s/R;float w=uTime*.012;q=mat2(cos(w),sin(w),-sin(w),cos(w))*q;q+=.012*vec2(vn(q*5.+uTime*.25),vn(q*5.+9.-uTime*.22));vec3 z=textureLod(uSunTex,q*.35+.5,max(0.,log2(1434.*uPx/(2.*R))*1.)).rgb;float lick=smoothstep(1.45,.98,r/R);z=z*z;vec3 hue=uSunInk/max(uSunInk.r,.001);
			float b=max(z.r,z.g);c=mix(c,vec3(0),smoothstep(1.,.985,r/R)*uSun.w);c+=(z*vec3(1.25,.85,.8)*uSunInk.r*1.75*(.55+.6*shade)+uSunInk*.10*step(r,R))*uSun.w*lick;}
		else c=mix(c,uSunInk*shade*ink,m*uSun.w);
		float tongue=far<.8?fbm(vec2(g*4.+sin(g*3.),far*7.-uTime*.35))*fbm(vec2(g*11.+3.,far*3.-uTime*.6)):.25,out_=(1.-m)*uSun.w;
		c+=uSunInk*out_*(.34*exp(-far*3.2)+.16*exp(-far*.9)*(.5+tongue));c+=vec3(1.2,.24,.05)*out_*smoothstep(.16,.42,tongue-far*1.1)*exp(-far*7.)*.9;
		c+=vec3(1.,.30,.10)*uSun.w*.55*exp(-abs(r-R)/R*46.);
	}
	if(uTrip>.001){
		vec2 h=(p-uHub)/uZoom;float rr=length(h);vec3 w=vec3(0);
		if(uWipe<=0.)w=weave(h,uFold);else if(uWipe>=1.)w=weave(h,uFoldTo);
		else{float e=uWipe*2.6;w=rr<e?weave(h,uFoldTo):uFold<.5?vec3(0):weave(h,uFold);w+=vec3(1.,.62,.36)*1.1*exp(-abs(rr-e)*40.);}
		w*=smoothstep(uHole*.6,uHole*1.6,rr);c+=w*uTrip;
	}
	if(uPlanet.w>0.){
		vec2 q=p-uPlanet.xy;float d=length(q)-uPlanet.z;float m=smoothstep(uPx*1.5,-uPx*1.5,d);
		vec2 g=q*2.2+vec2(uTime*.02,0.);float land=smoothstep(.50,.56,fbm(g*vec2(1.,2.6)+3.));float lit=smoothstep(-.42,.0,d);
		vec3 k=mix(vec3(.018,.012,.01),vec3(.62,.44,.29)*(.45+.55*dots(px,4.,lit*.9)),land*(.25+.75*lit));
		c=mix(c,k*uPlanet.w,m);c+=vec3(1.,.72,.45)*uPlanet.w*(.8*exp(-abs(d)*160.)+.16*exp(-max(d,0.)*22.)*(1.-m));
	}
	o=vec4(c*uDim+uFill*(.75+.5*fbm(p*1.6+uTime*.05)),1);
}`;
// ---- Stars that become streaks
const STAR_V=`#version 300 es
layout(location=0)in vec4 aSeed;uniform mat4 uView;uniform vec4 uProj;uniform vec3 uCam;uniform float uTravel,uStreak,uInk;uniform vec2 uSize;out vec2 v;out float vI;
void main(){
	vec3 box=vec3(150.,90.,170.);vec3 p=aSeed.xyz*box;p.z-=uTravel;p=mod(p-uCam+box*.5,box)-box*.5+uCam;
	vec4 a=uView*vec4(p,1.),b=uView*vec4(p+vec3(0,0,uStreak),1.);
	int id=gl_VertexID%6;vec2 k=vec2(id==1||id==2||id==4?1.:0.,id==2||id==4||id==5?1.:-1.);
	a.z=min(a.z,-.6);b.z=min(b.z,-.6);
	vec2 A=a.xy*uProj.xy/-a.z,B=b.xy*uProj.xy/-b.z;vec2 d=(B-A)*uSize;float l=length(d);d=l>.5?d/l:vec2(1,0);vec2 n=vec2(-d.y,d.x);
	float w=(.7+2.2*pow(aSeed.w,9.))*clamp(60./-a.z,.55,2.2)*uSize.y/1080.;vec2 at=mix(A-d*w/uSize*2.,B+d*w/uSize*2.,k.x)+n*k.y*w*2./uSize;
	float dist=-a.z;vI=uInk*(.25+.75*aSeed.w)*smoothstep(85.,50.,dist)*smoothstep(1.,5.,dist)/(1.+l*.006);v=vec2(k.x*2.-1.,k.y);gl_Position=vec4(at,0,1);
}`,STAR_F=`#version 300 es
precision highp float;in vec2 v;in float vI;out vec4 o;void main(){float a=smoothstep(1.,.2,abs(v.y))*smoothstep(1.,.75,abs(v.x));o=vec4(vec3(1.,.84,.64)*a*vI,0);}`;
// ---- The ships: flat cut-outs, lit by what goes off near them
const SHIP_V=`#version 300 es
layout(location=0)in vec2 aAt;uniform mat4 uView;uniform vec4 uProj;uniform vec3 uC,uR,uU;uniform float uFlip,uWave,uTime;out vec2 vUv;out vec3 vP;
void main(){vUv=vec2(uFlip>.5?1.-aAt.x:aAt.x,1.-aAt.y);vec2 q=aAt-.5;q.y+=uWave*.012*sin(aAt.x*9.+uTime*6.);vP=uC+uR*q.x+uU*q.y;vec4 a=uView*vec4(vP,1.);gl_Position=vec4(a.xy*uProj.xy,a.z*uProj.z+uProj.w,-a.z);}`,SHIP_F=`#version 300 es
precision highp float;in vec2 vUv;in vec3 vP;out vec4 o;uniform sampler2D uTex;uniform vec4 uL[8];uniform vec3 uLc[8];uniform vec3 uR,uU,uSunAt,uSunInk;uniform float uAmb,uAlpha,uFlip,uFog,uGlow,uTime,uDark;
// Close-ups of the same painting, each inside the one before, laid over it with a soft edge: uAt = left, top, width, height in parts of the whole
uniform sampler2D uClose1,uClose2,uClose3;uniform vec4 uAt1,uAt2,uAt3;uniform float uClose,uPlain;
vec4 near(vec4 c,sampler2D s,vec4 r){vec2 q=(vUv-r.xy)/r.zw,e=min(q,1.-q);vec4 n=texture(s,q);return mix(c,n,smoothstep(.0,.10,min(e.x,e.y)));}
void main(){
	vec4 t=texture(uTex,vUv);float whole=t.a;if(uClose>.5){t=near(t,uClose1,uAt1);t=near(t,uClose2,uAt2);t=near(t,uClose3,uAt3);}if(t.a<.004)discard;vec3 c=t.rgb/t.a;float lum=dot(c,vec3(.3,.6,.1));
	vec3 r=normalize(uR),u=normalize(uU);vec2 sz=vec2(textureSize(uTex,0));
	vec3 lit=vec3(uAmb);vec3 rim=vec3(0);
	vec3 s=uSunAt-vP;vec2 d=vec2(dot(s,r)*(uFlip>.5?-1.:1.),-dot(s,u));d/=max(length(d),1e-3);
	float e=whole-texture(uTex,vUv+d*7./sz).a;rim+=uSunInk*max(e,0.)*1.5;
	for(int i=0;i<8;i++){if(uL[i].w<=0.)continue;s=uL[i].xyz-vP;float q=dot(s,s);float k=uL[i].w/(1.+q*.16);lit+=uLc[i]*k;
		d=vec2(dot(s,r)*(uFlip>.5?-1.:1.),-dot(s,u));if(uPlain>.5)continue;d/=max(length(d),1e-3);e=whole-texture(uTex,vUv+d*9./sz).a;rim+=uLc[i]*max(e,0.)*k*1.4;}
	// what is painted red and bright shines by itself: lamps, stoves, engines, windows
	float hot=smoothstep(.12,.5,c.r-max(c.g*1.25,c.b*1.7))*smoothstep(.45,.9,c.r);
	if(uClose>.5){float rust=smoothstep(1.25,.95,length((vUv-vec2(.4069,.4100))/vec2(.0215,.0195)));hot*=1.-rust;c*=1.-.22*rust*step(c.g*1.8,c.r);} // the chip in the cup is bright and red too, but it is rust, not a lamp
	lit=uAmb+(lit-uAmb)/(1.+max(lit.r,max(lit.g,lit.b))*.42);vec3 k=c*c*(1.1-.1*c)*lit*1.15+c*hot*uGlow+rim*(.35+.65*lum);
	k=mix(k,vec3(.035,.007,.005),uFog)*(1.-uDark);o=vec4(k*t.a,t.a)*uAlpha;
}`;
// ---- Light, fire, sparks, steam: one instance each
const INK_V=`#version 300 es
layout(location=0)in vec4 aA;layout(location=1)in vec4 aB;layout(location=2)in vec4 aC;layout(location=3)in vec4 aD;
uniform mat4 uView;uniform vec4 uProj;uniform vec2 uSize;out vec2 v;out vec4 vC;flat out vec4 vD;out float vLong;
void main(){
	int id=gl_VertexID;vec2 k=vec2(id==1||id==2||id==4?1.:-1.,id==2||id==4||id==5?1.:-1.);int type=int(aD.x+.5);vC=aC;vD=aD;v=k;vLong=1.;
	vec4 a=uView*vec4(aA.xyz,1.);
	if(type==2||type==6||type==9||type==13){
		vec4 b=uView*vec4(aB.xyz,1.);float near=-.35;
		if(a.z>near&&b.z>near){gl_Position=vec4(2,2,2,1);return;}
		if(a.z>near)a=mix(b,a,(near-b.z)/(a.z-b.z));if(b.z>near)b=mix(a,b,(near-a.z)/(b.z-a.z));
		vec2 A=a.xy*uProj.xy/-a.z,B=b.xy*uProj.xy/-b.z,d=(B-A)*uSize;float l=length(d);d=l>.01?d/l:vec2(1,0);vec2 n=vec2(-d.y,d.x);
		float wa=aA.w*uProj.y/-a.z*uSize.y,wb=aA.w*uProj.y/-b.z*uSize.y,min_=1.3*uSize.y/1080.;vC*=min(1.,mix(wa,wb,.5)/min_);wa=max(wa,min_);wb=max(wb,min_);if(type==13)wa=max(wa*.16,min_);
		float w=k.x<0.?wa:wb;vec2 at=(k.x<0.?A-d*wa/uSize:B+d*wb/uSize)+n*k.y*w/uSize;vLong=l/max(.5*(wa+wb),1.);v.x=k.x*(1.+2./max(vLong,.01));float vz=mix(a.z,b.z,k.x*.5+.5)+.25;if(type==13){float most=max(wa,wb);v.y*=w/most;vD.y=wa/most;vD.w=wb/most;}gl_Position=vec4(at,min(.9999,(vz*uProj.z+uProj.w)/max(.1,-vz)),1);return;
	}
	float c=cos(aB.w),s=sin(aB.w);vec2 q=vec2(c*k.x-s*k.y,s*k.x+c*k.y)*aA.w;if(type==4||type==7)q*=vec2(1.,aB.x);if(type==11){vec2 z=vec2(k.x,k.y*aB.x)*aA.w;q=vec2(c*z.x-s*z.y,s*z.x+c*z.y);}
	a.xy+=q;if(a.z>-.3){gl_Position=vec4(2,2,2,1);return;}float vz=min(-.2,a.z+(type==3||type==4?aA.w*1.7:min(1.2,aA.w*.6)));gl_Position=vec4(a.xy*uProj.xy/-a.z,min(.9999,(vz*uProj.z+uProj.w)/-vz),1);
}`,INK_F=`#version 300 es
precision highp float;in vec2 v;in vec4 vC;flat in vec4 vD;in float vLong;out vec4 o;uniform float uTime;uniform sampler2D uBlast1,uBlast2;
${NOISE}
void main(){
	int type=int(vD.x+.5);float age=vD.y,seed=vD.z,x=vD.w,r=length(v);vec3 c=vC.rgb;float a=0.;vec3 k=vec3(0);
	if(type==0){k=c*(exp(-r*r*7.)-.0009)*max(0.,1.-r);}
	else if(type==1){ // a light ball: white heart, a skin that boils, slow spokes that turn
		float g=atan(v.y,v.x),t=uTime*2.+seed*40.;float n=fbm(vec2(g*1.6+sin(g)*2.,r*5.-t*1.4)+seed*9.);
		float core=smoothstep(.27,.12,r),skin=smoothstep(.36,.2,r+.12*(n-.5))*(.4+1.2*n);
		float sp=pow(abs(cos(g*3.+t*.45)),26.)*exp(-r*4.2)+.7*pow(abs(cos(g*4.-t*.3+1.)),40.)*exp(-r*5.);
		k=vec3(1.,.93,.8)*core*3.2+c*skin*1.9+c*sp*1.9*smoothstep(1.,.5,r)+c*.55*max(0.,exp(-r*4.)-.018);
	}
	else if(type==2){float y=1.-abs(v.y),l=smoothstep(-1.,1.,v.x);k=mix(c,vec3(1.,.9,.7),y*l*.7)*y*y*l*l*2.2*smoothstep(1.06,.98,v.x);}
	else if(type==3){ // an explosion in ink: a hot heart, then red, then black smoke with a lit edge
		float g=atan(v.y,v.x);vec2 p=v*(1.7+.7*age)+seed*31.;float n=fbm(p+fbm(p*1.7-uTime*.25)*1.5),lob=.5+.5*fbm(vec2(cos(g),sin(g))*2.4+seed*17.+age);
		float R=mix(.12,.94,1.-exp(-age*5.))*(.62+.5*lob),d=(R-r)/R+.7*(n-.5);float body=smoothstep(.0,.05,d);
		float heat=clamp(d*1.9+.55-age*1.75+.5*(n-.5),0.,1.2);
		vec3 hot=heat>.0?mix(mix(vec3(.02,.008,.006),vec3(.85,.045,.02),smoothstep(.06,.30,heat)),mix(vec3(1.25,.26,.03),vec3(2.1,1.45,.75),smoothstep(.66,1.02,heat)),smoothstep(.34,.66,heat)):vec3(0);
		float grain=.72+.5*vn(gl_FragCoord.xy*.55);hot*=mix(1.,grain,.6);
		hot+=vec3(1.,.4,.14)*.55*smoothstep(.10,.02,abs(d-.05))*(1.-age);
		a=body*(1.-smoothstep(.55,1.,age+.22*(n-.5)));k=hot*a;a*=.96;k*=vC.a;a*=vC.a;o=vec4(k,a);return;
	}
	else if(type==4){float R=mix(.05,.93,1.-pow(1.-age,2.4)),w=mix(.05,.010,age);float n=.6+.8*vn(vec2(atan(v.y,v.x)*14.+seed*9.,3.));float d=abs(r-R)/w;k=c*exp(-d*d)*(1.-age)*(1.-age)*1.5*n;k+=c*.14*smoothstep(R,R*.3,r)*smoothstep(0.,R,r)*(1.-age);}
	else if(type==5){ // steam: curls like in the paintings
		vec2 p=v*1.25+vec2(seed*19.,seed*7.-uTime*.16);float n=fbm(p+1.6*fbm(p*1.4+vec2(0.,-uTime*.12)));float d=1.-r+.95*(n-.55);
		float m=smoothstep(.30,.62,d),line=smoothstep(.07,.0,abs(fract(n*6.)-.5)-.02);
		a=m*vC.a;k=c*(.28+.75*smoothstep(.35,.8,n)+.28*line)*a;
	}
	else if(type==6){ // a phaser: a white core that shivers, a red skin, pulses running along it
		float y=abs(v.y),s=v.x*.5+.5;float n=vn(vec2(s*vLong*.22-uTime*38.,seed*9.)),m=vn(vec2(s*vLong*.05-uTime*21.,seed*5.+3.));
		float core=smoothstep(.20+.10*n,.03,y),skin=exp(-y*y*9.)*(.55+.7*m);float end=smoothstep(1.+2.2/max(vLong,.01),1.,abs(v.x));
		k=(vec3(1.,.80,.5)*core*2.2+c*skin*2.3+c*.25*exp(-y*3.)*(1.-y))*end;
	}
	else if(type==13){ // a tractor beam: a soft cone of light from the ship round what it carries, with rings that run home along it
		float s=clamp(v.x*.5+.5,0.,1.),y=abs(v.y)/mix(vD.y,vD.w,s),arc=sqrt(max(0.,1.-y*y)),in_=smoothstep(1.,.45,y);
		float f=fract(s*4.+.38*arc+uTime*1.3+seed),ring=smoothstep(.0,.6,f)*smoothstep(1.,.72,f);
		k=c*(.26*in_*in_+.20*ring*smoothstep(1.,.55,y))*smoothstep(1.,.78,s)*smoothstep(0.,.03,s)*mix(1.5,.75,s);
	}
	//LIGHT
	else if(type==8){float R=.86;k=c*(smoothstep(.09,.0,abs(r-R))*.8+.9*smoothstep(.16,.05,length(v-vec2(-.34,.38)))+.06*smoothstep(R,0.,r));a=.10*smoothstep(R,R-.04,r)*vC.a;}
	else if(type==9){ // beer from a hose: amber, with foam round it
		float s=v.x*.5+.5,wob=.26*sin(s*vLong*.42-uTime*13.)+.13*sin(s*vLong*.93-uTime*21.+seed*9.),y=abs(v.y+wob*s)*1.25;vec2 p=vec2(s*vLong*.30-uTime*9.,(v.y+wob*s)*2.4+seed*7.);float n=fbm(p*1.6);float w=(.52+.34*s)*sqrt(clamp((1.-abs(v.x)+2.2/vLong)*vLong*.42,0.,1.));float body=smoothstep(w,w-.12,y+.35*(n-.5));
		float round_=sqrt(max(0.,1.-y*y/max(w*w,.001))),foam=smoothstep(.60,.80,n+.34*y/max(w,.05)+.22*(vn(p*7.)-.5));k=mix(vec3(1.10,.40,.04)*(.18+1.25*n)*(.4+.8*round_),vec3(.80,.62,.40)*(.18+.75*vn(p*9.))*(.35+.8*round_),foam)*body+vec3(1.,.75,.4)*pow(round_,14.)*.35*body*step(.5,n);a=body;k*=vC.a;a*=vC.a;o=vec4(k,a);return;
	}
	o=vec4(k*(type==5?1.:vC.a),a);
}`;
const DOWN_F=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D uTex;uniform vec2 uStep;uniform float uCut;
vec3 s(vec2 p){vec3 c=min(texture(uTex,p).rgb,vec3(14.));float l=max(c.r,max(c.g,c.b));return uCut>0.?c*smoothstep(uCut*.6,uCut*1.7,l):c;}
void main(){vec2 p=v*.5+.5;vec3 c=s(p)*4.;c+=s(p+uStep*vec2(1,1))+s(p+uStep*vec2(-1,1))+s(p+uStep*vec2(1,-1))+s(p-uStep);o=vec4(c/8.,1);}`;
const UP_F=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D uTex;uniform vec2 uStep;uniform float uK;
void main(){vec2 p=v*.5+.5;vec3 c=vec3(0);for(int i=0;i<8;i++){float a=float(i)*.785398;c+=texture(uTex,p+vec2(cos(a),sin(a))*uStep*(mod(float(i),2.)<.5?1.5:1.)).rgb;}o=vec4(c/8.*uK,1);}`;
const BLUR_=`uniform sampler2D uDeep;uniform mat4 uView,uWas;uniform vec4 uProj,uWasP,uPane,uKeep[4];uniform vec3 uCam;uniform float uBlur;
vec3 spot(vec2 p){float z=uProj.w/(textureLod(uDeep,p,0.).r*2.-1.+uProj.z);vec2 q=(p*uSize-uPane.xy)/uPane.zw*2.-1.;return uCam+transpose(mat3(uView))*vec3(q/uProj.xy*z,-z);}
float ours(vec3 P){float k=0.;for(int i=0;i<4;i++)if(uKeep[i].w>0.)k=max(k,1.-smoothstep(.85,1.1,length(P-uKeep[i].xyz)/uKeep[i].w));return k;}
`;
// For a film: one of the moments that make up a picture, added to the others in light, before the print. The flights' own blur closes the gaps between the moments
const ADD_F=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D uTex;uniform float uTime,uShare;uniform vec2 uSize;
${BLUR_}
${NOISE}
void main(){vec2 p=v*.5+.5;vec3 c=texture(uTex,p).rgb;
	if(uBlur>0.){vec3 P=spot(p);float own=uKeep[0].w>0.?ours(P):0.;vec4 w=uWas*vec4(P,1.);vec2 was=(w.xy*uWasP.xy/max(.1,-w.z)*.5+.5)*uPane.zw+uPane.xy,run=(p-was/uSize)*uBlur*(1.-own);float l=length(run*vec2(uSize.x/uSize.y,1.));run*=min(1.,.02/max(l,1e-5));
		if(l>.0004){vec3 s=vec3(0);float n=0.,h=h1(gl_FragCoord.xy*.73+uTime*7.);for(int i=0;i<4;i++){vec2 q=clamp(p+run*((float(i)+h)/4.-.5),.001,.999);float k=1.001-(uKeep[0].w>0.?ours(spot(q)):0.);s+=min(texture(uTex,q).rgb,vec3(40.))*k;n+=k;}c=s/n;}}
	o=vec4(min(c,vec3(40.))*uShare,uShare);}`;
const LAST_F=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D uTex,uBloom,uMap;uniform float uTime,uAspect,uJolt,uFade,uWarp,uMist;uniform vec2 uSize,uHub;uniform vec4 uRipple,uOrb[4];
// Blur from the camera's own movement: where was what we see here a moment ago? What is near runs further than what is far. The ships fly along with us and stay sharp
${BLUR_}${NOISE}
vec3 at(vec2 p){return texture(uTex,p).rgb+texture(uBloom,p).rgb*.16;}
void main(){
	vec2 p=v*.5+.5;
	if(uRipple.w>.001){vec2 q=(p-uRipple.xy)*vec2(uAspect,1.)/uRipple.z;float f=exp(-dot(q,q)*1.5)*uRipple.w;vec2 w=vec2(vn(q*4.+vec2(3.,uTime*2.2)),vn(q*4.+vec2(uTime*-1.9,8.)))-.5;w+=.8*(vec2(vn(q*13.-uTime*3.1),vn(q*13.+uTime*2.7+5.))-.5);p+=w*f*uRipple.z*.13/vec2(uAspect,1.);} // something is there: the stars behind it swim
	vec2 d=p-uHub;float r=length(d*vec2(uAspect,1.));
	float j=uJolt*(.3+r)*.010;vec3 c=vec3(at(p+d*j*2.).r,at(p).g,at(p-d*j*2.).b);
	if(uBlur>0.){vec3 P=spot(p);float own=uKeep[0].w>0.?ours(P):0.;vec4 w=uWas*vec4(P,1.);vec2 was=(w.xy*uWasP.xy/max(.1,-w.z)*.5+.5)*uPane.zw+uPane.xy,run=(p-was/uSize)*uBlur*(1.-own);float l=length(run*vec2(uSize.x/uSize.y,1.));run*=min(1.,.055/max(l,1e-5));
		if(l>.0012){vec3 s=vec3(0);float n=0.,h=h1(gl_FragCoord.xy*.73+uTime);bool any=uKeep[0].w>0.;for(int i=0;i<7;i++){vec2 q=clamp(p+run*((float(i)+h)/7.-.5),.001,.999);float k=any?1.001-ours(spot(q)):1.;s+=texture(uTex,q).rgb*k;n+=k;}c=mix(c,s/n+texture(uBloom,p).rgb*.16,smoothstep(.0012,.0035,l));}}
	if(uWarp>.001){vec3 s=vec3(0);float n=h1(gl_FragCoord.xy+uTime);for(int i=0;i<8;i++)s+=at(p-d*(float(i)+n)/8.*uWarp*.22);c=mix(c,s/8.,.75);}
	if(uMist>.001){vec2 q=d*vec2(uAspect,1.)*3.4;float T=uTime*1.15,n=0.;for(int i=0;i<2;i++){float f=fract(T+float(i)*.5),w=1.-abs(f*2.-1.);vec2 g=q*exp(-f*1.5)+float(i)*7.+floor(T+float(i)*.5)*3.7;n+=w*fbm(g+1.3*fbm(g*1.2-uTime*.2));} // it rushes past
		float k=smoothstep(0.,.45,uMist*1.75-r*.55-(1.-n)*.55);c=mix(c,mix(vec3(.22,.07,.022),vec3(.80,.56,.36),smoothstep(.30,.68,n)),k);} // a cloud of steam
	// Drops of beer in front of everything: what is behind them is seen through them, upside down and small. x, y: the middle, z: how large in heights of the picture, w: how much of it is there; from 1 to 2 it turns cloudy, below zero it is a bubble of air
	vec2 wide=vec2(uAspect,1.);for(int i=0;i<4;i++){vec4 b=uOrb[i];if(b.z<=0.||b.w==0.)continue;vec2 q=(v*.5+.5-b.xy)*wide/b.z;float a=atan(q.y,q.x);q*=1.+.035*sin(a*2.+uTime*2.1+float(i))+.022*sin(a*3.-uTime*3.3+float(i)*2.);float s=length(q);if(s>=1.)continue;
		float z=sqrt(1.-s*s),e=smoothstep(1.,1.-5./(b.z*uSize.y)-.004,s);vec3 n=vec3(q,z);bool air=b.w<0.;
		if(air){vec3 k=at(b.xy+q*b.z*(1.-.45*s*s*s)/wide)*(1.04-.25*pow(s,6.));k+=vec3(1.,.72,.36)*(.55*pow(s,9.)*(.5+.5*n.y)+.9*pow(max(0.,dot(n,normalize(vec3(-.45,.55,.7)))),60.));c=mix(c,k,e*-b.w);continue;}
		vec2 look=uHub-q*(.50+.16*s*s)/wide*vec2(min(uAspect,1.5),min(1.,uAspect*1.1));vec3 k=vec3(at(look+q*.006).r,at(look).g,at(look-q*.006).b);
		float f=.10+.80*texture(uMap,q*.36+vec2(uTime*.013,-uTime*.021)+float(i)*.37).r;
		vec3 tint=exp(-z*vec3(.10,.62,1.9));k=k*1.55*tint+vec3(.42,.135,.012)*(.22+.55*smoothstep(.2,-.9,q.y)+.25*f)*(.35+.65*z);
		k+=vec3(1.,.50,.10)*(.75*smoothstep(.72,.96,s)*(.35+.65*smoothstep(-.4,.9,-q.y)));k*=1.-.65*smoothstep(.90,1.,s)*smoothstep(-.3,.6,q.y);
		float foam=smoothstep(.60,.64,f+.26*smoothstep(.45,1.,s)*smoothstep(.0,.9,q.y))*smoothstep(.55,.85,s);if(foam>0.){vec2 g=q*(1.+.5*s*s);float cells=1.25*texture(uMap,g*.9+float(i)*.31).b;k=mix(k,mix(vec3(.95,.38,.10),vec3(1.,.70,.38),.5+.5*n.y)*(.16+.95*cells)*(.68+.32*n.y),foam*.93);}
		k+=vec3(1.,.92,.75)*(1.7*smoothstep(.985,.997,dot(n,normalize(vec3(-.48,.52,.70))))+.35*pow(max(0.,dot(n,normalize(vec3(-.48,.52,.70)))),14.));c=mix(c,mix(k,vec3(.40,.085,.010)*(.65+.7*f),clamp(b.w-1.,0.,1.)),e*min(b.w,1.));}
	float m=max(c.r,max(c.g,c.b));vec3 t=1.-exp(-c*1.12);vec3 h=c/max(m,1e-4)*(1.-exp(-m*1.12));c=mix(h,t,.26);c=mix(c,c*c*(3.-2.*c),.55); // bright red stays red, very bright turns to bone
	vec2 px=gl_FragCoord.xy*1440./uSize.y;float l=dot(c,vec3(.3,.6,.1));
	float ink=dots(px,4.6,clamp(l*1.7,0.,1.));c*=mix(1.,.80+.28*ink,smoothstep(.015,.10,l)*(1.-smoothstep(.45,.85,l)));  // worn print
	float beat=floor(uTime*12.);float g=vn(px*.8+beat*17.)*.6+vn(px*.31+beat*5.)*.4;c*=.90+.20*g;c+=vec3(.0022,.0014,.001)*g;
	float dust=step(.9972,h1(floor(px/2.6)+floor(uTime*8.)*3.1));c+=vec3(.5,.4,.3)*dust*.10;
	c*=1.-.42*smoothstep(.55,1.25,r);c=pow(clamp(c*uFade,0.,1.),vec3(1./2.12));c+=(h1(gl_FragCoord.xy*.71+uTime)-.5)/255.;o=vec4(c,1);
}`;

function ENGINE(canvas,sprites,o={}){ // sprites: {name: ImageBitmap}. o.keep: the picture stays for a camera; o.parts: sizes the places are given in; o.samples
	const gl=canvas.getContext("webgl2",{alpha:false,antialias:false,preserveDrawingBuffer:!!o.keep,powerPreference:"high-performance"});if(!gl||!gl.getExtension("EXT_color_buffer_float"))throw new Error("this browser cannot draw it");
	gl.getExtension("OES_texture_float_linear");
	// All programs are built side by side in the background; the first use of one waits for it, unless `built` has already
	const soon=gl.getExtension("KHR_parallel_shader_compile"),made=[];
	const make=(vs,fs)=>{const p=gl.createProgram(),parts=[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].map(([t,s])=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h);return h});gl.linkProgram(p);made.push(p);let at=null;
		const finish=()=>{if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw new Error(parts.map(h=>gl.getShaderInfoLog(h)).join("\n")+gl.getProgramInfoLog(p)+"\n"+fs.split("\n").slice(0,3).join("\n"));
			at={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const u=gl.getActiveUniform(p,i),k=u.name.replace("[0]","");at[k]={l:gl.getUniformLocation(p,u.name),t:u.type}}};
		return{use(v={}){if(!at)finish();gl.useProgram(p);for(const k in v){const u=at[k];if(!u||v[k]==null)continue;const x=v[k];
			if(u.t===gl.FLOAT)gl.uniform1f(u.l,x);else if(u.t===gl.FLOAT_VEC2)gl.uniform2fv(u.l,x);else if(u.t===gl.FLOAT_VEC3)gl.uniform3fv(u.l,x);else if(u.t===gl.FLOAT_VEC4)gl.uniform4fv(u.l,x);else if(u.t===gl.FLOAT_MAT4)gl.uniformMatrix4fv(u.l,false,x);else gl.uniform1i(u.l,x)}}}};
	async function built(){if(soon)for(let i=0;i<250&&!gl.isContextLost()&&!made.every(p=>gl.getProgramParameter(p,soon.COMPLETION_STATUS_KHR));i++)await new Promise(ok=>setTimeout(ok,20))}
	const back=make(QUAD_V,BACK_F),star=make(STAR_V,STAR_F),ship=make(SHIP_V,SHIP_F),ink=make(INK_V,INK_F.replace("//LIGHT",()=>INK_LIGHT)),mug=make(MUG_V,MUG_F),craft=make(CRAFT_V,CRAFT_F),hawk=make(HAWK_V,HAWK_F),craftFar=make(QUAD_V,SCOUT(CRAFT_F)),hawkFar=make(QUAD_V,SCOUT(HAWK_F,`wlod=clamp(log2(max(1.,${(2048/1.2/HAWK.L).toFixed(1)}*t*uPix))+1.,0.,6.);`)),lit=make(SHIP_V,LIT_F),down=make(QUAD_V,DOWN_F),up=make(QUAD_V,UP_F),last=make(QUAD_V,LAST_F),dunes=make(QUAD_V,DUNES_F),swirl=make(QUAD_V,SWIRL_F),leak=make(QUAD_V,LEAK_F),den=make(QUAD_V,ROOM_F),mapper=make(QUAD_V,MAP_F),carver=make(QUAD_V,RELIEF_F);
	const none=gl.createVertexArray(),vao=(data,use,f)=>{const a=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,use);f();gl.bindVertexArray(null);return{a,b}};
	const solid=make(SOLID_V,SOLID_F(false)),hull=make(SOLID_V,SOLID_F(true)),model=d=>({...vao(d,gl.STATIC_DRAW,()=>{for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12)}}),n:d.length/9}),cube=model(CUBE),bench=model(BENCH);
	const STARS=2600,seeds=new Float32Array(STARS*4).map((_,i)=>rnd(i,5,7));
	const starV=vao(seeds,gl.STATIC_DRAW,()=>{gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(0,1)});
	const quadV=vao(new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),gl.STATIC_DRAW,()=>{gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)});
	const MAX=9000,inkData=new Float32Array(MAX*16),inkV=vao(inkData,gl.DYNAMIC_DRAW,()=>{for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribDivisor(i,1)}});
	const filter=(t,min,mag=gl.LINEAR)=>{gl.texParameteri(t,gl.TEXTURE_MIN_FILTER,min);gl.texParameteri(t,gl.TEXTURE_MAG_FILTER,mag);gl.texParameteri(t,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(t,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)};
	const tex={},shapes={},learn=(k,p)=>{if(k.endsWith("-shape"))shapes[k.slice(0,-6)]=SHAPE_AT(p)},aniso=gl.getExtension("EXT_texture_filter_anisotropic");gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
	const add_=(k,p)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,p);gl.generateMipmap(gl.TEXTURE_2D);filter(gl.TEXTURE_2D,gl.LINEAR_MIPMAP_LINEAR);if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,8);tex[k]={t,w:o.parts?.[k]?.w??p.width,h:o.parts?.[k]?.h??p.height}};for(const k in sprites){add_(k,sprites[k]);learn(k,sprites[k])} // more can come later
	const empty={t:gl.createTexture()};gl.bindTexture(gl.TEXTURE_2D,empty.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4)); // stands in until a picture has come
	const target=(w,h,deep)=>{const t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);filter(gl.TEXTURE_2D,gl.LINEAR);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);let z=null;if(deep){z=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,z);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,w,h);filter(gl.TEXTURE_2D,gl.NEAREST,gl.NEAREST);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,z,0)}return{t,f,w,h,z}};
	// the bird's shape, worked out once into a block: how far it is to the nearest part, everywhere round it
	let field=null,baked=0,baker=make(QUAD_V,HAWK_BAKE);function bake(many=320){if(baked>=320)return;if(!field){const t=field=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_3D,t);gl.texStorage3D(gl.TEXTURE_3D,1,gl.R16F,80,96,320);for(const[k,v]of[["MIN_FILTER","LINEAR"],["MAG_FILTER","LINEAR"],["WRAP_S","CLAMP_TO_EDGE"],["WRAP_T","CLAMP_TO_EDGE"],["WRAP_R","CLAMP_TO_EDGE"]])gl.texParameteri(gl.TEXTURE_3D,gl["TEXTURE_"+k],gl[v]);
		gl.bindTexture(gl.TEXTURE_3D,null)}const f=gl.createFramebuffer(),p=baker;gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,80,96);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);tex2(tex["hawk-wing"].t,1);for(const end=Math.min(320,baked+many);baked<end;baked++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,field,0,baked);p.use({uWing:1,uLayer:baked});full()}gl.deleteFramebuffer(f);gl.activeTexture(gl.TEXTURE0)}
	// the clouds and bubbles that the worlds are made of
	let grain=null;function clouds(){if(grain)return;const t=grain=gl.createTexture(),f=gl.createFramebuffer();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,10,gl.RGBA16F,512,512);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.viewport(0,0,512,512);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);mapper.use();full();
		gl.deleteFramebuffer(f);gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT)}
	// the relief of the mug's sides
	let carved=null;function carve(){if(carved)return;const t=carved=gl.createTexture(),f=gl.createFramebuffer();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,11,gl.RGBA16F,1024,1024);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.viewport(0,0,1024,1024);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);carver.use();full();gl.deleteFramebuffer(f);gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D);filter(gl.TEXTURE_2D,gl.LINEAR_MIPMAP_LINEAR)}
	const ORBS=a=>{const f=new Float32Array(16);(a||[]).slice(0,4).forEach((q,i)=>f.set(q,i*4));return f};
	let W=0,H=0,main,small=[],ahead=[],ms=null;
	function sharp(){const want=o.samples??4;if(ms&&ms.w===W&&ms.h===H&&ms.n===want)return ms;if(ms){gl.deleteFramebuffer(ms.f);gl.deleteRenderbuffer(ms.c);gl.deleteRenderbuffer(ms.d)}const f=gl.createFramebuffer(),c=gl.createRenderbuffer(),d=gl.createRenderbuffer(),n=Math.min(o.samples??4,gl.getParameter(gl.MAX_SAMPLES));gl.bindRenderbuffer(gl.RENDERBUFFER,c);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,gl.RGBA16F,W,H);gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,gl.DEPTH_COMPONENT24,W,H);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,c);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);return ms={n:want,f,c,d,w:W,h:H}}
	function size(){if(W===canvas.width&&H===canvas.height)return;W=canvas.width;H=canvas.height;for(const p of[main,...small,...ahead])if(p){gl.deleteTexture(p.t);gl.deleteFramebuffer(p.f);if(p.z)gl.deleteTexture(p.z)}main=target(W,H,true);small=[];ahead=[];for(let i=1;i<=6;i++)small.push(target(Math.max(2,W>>i),Math.max(2,H>>i)))}
	// Where the middle of the picture is: x to the right and y up, in parts of the whole. The view is drawn wider than the canvas and hangs over its edge
	let summed=null,adding=null;const mid={x:0,y:0},wideW=()=>W*(1+2*Math.abs(mid.x)),highH=()=>H*(1+2*Math.abs(mid.y)),aspect_=()=>canvas.width*(1+2*Math.abs(mid.x))/(canvas.height*(1+2*Math.abs(mid.y)));
	const view_=()=>gl.viewport(mid.x>=0?0:W-wideW(),mid.y>=0?0:H-highH(),wideW(),highH());
	const to=p=>{gl.bindFramebuffer(gl.FRAMEBUFFER,p?p.f:null);gl.viewport(0,0,p?p.w:W,p?p.h:H)},full=()=>{gl.bindVertexArray(none);gl.drawArrays(gl.TRIANGLES,0,3)};
	const tex2=(t,n=0)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,t)};

	// A frame: {t, cam:{at,to,roll,fov}, back:{...}, stars:{travel,streak,ink}, ships:[...], inks:[...], lights:[...], jolt, fade, warp}
	function camera(cam,aspect){
		const f=norm(sub(cam.to,cam.at));let r=norm(cross(f,[0,1,0])),u=cross(r,f);const c=Math.cos(cam.roll||0),s=Math.sin(cam.roll||0);[r,u]=[add(mul(r,c),u,s),add(mul(u,c),r,-s)];
		const y=1/Math.tan((cam.fov||50)*Math.PI/360)*Math.max(cam.least||.42,Math.min(1,aspect/1.45)); // on a tall screen one sees more above and below, not less at the sides
		
		return{at:cam.at,f,r,u,proj:[y/aspect,y,-1.0005,-.2001],view:new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-dot(r,cam.at),-dot(u,cam.at),dot(f,cam.at),1]),depth:p=>dot(sub(p,cam.at),f),
			screen(p){const d=sub(p,cam.at),z=Math.max(.01,dot(d,f));return[dot(d,r)*y/z,dot(d,u)*y/z,z,y/z]}}; // in units of half the height
	}
	// Puts a ship into the picture: which way its own right and up point, and where a pixel of its painting is in space
	function place(s,cam){
		const i=tex[s.is];if(!i)throw new Error("no picture "+s.is);const c=Math.cos(s.roll||0),n=Math.sin(s.roll||0),yaw=s.yaw||0,tilt=s.tilt||0;let r=add(mul(cam.r,c),cam.u,n),u=add(mul(cam.u,c),cam.r,-n);
		r=add(mul(r,Math.cos(yaw)),cam.f,Math.sin(yaw));u=add(mul(u,Math.cos(tilt)),cam.f,Math.sin(tilt));const w=s.w,h=s.w*i.h/i.w;
		return{...s,i,R:mul(r,w),U:mul(u,h),h,d:cam.depth(s.at),spot(x,y){const q=x/i.w,k=y/i.h,z=shapes[s.is]?.(q,k);return add(add(add(s.at,mul(r,w),(s.flip?1-q:q)-.5),mul(u,h),.5-k),cam.f,z?-DEEP(z.d,w):-.02*w)},
			normal(x,y){const z=shapes[s.is]?.(x/i.w,y/i.h);if(!z)return mul(cam.f,-1);return norm(add(add(mul(r,z.x*(s.flip?-1:1)),u,z.y),cam.f,-Math.sqrt(Math.max(.06,1-z.x*z.x-z.y*z.y))))}};
	}
	function draw(F){
		size();const aspect=aspect_(),VW=wideW(),VH=highH(),cam=F.eye||camera(F.cam,aspect),B=F.back||{},px=2/VH;gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);const deep=F.solid?.length?sharp():null;
		// the scouts of the 3D ships go first
		const pane=[mid.x>=0?0:W-VW,mid.y>=0?0:H-VH,VW,VH],where=s=>{const f=s.flap||0;return{uView:cam.view,uProj:cam.proj,uCam:cam.at,uC:s.at,uX:s.X,uY:s.Y,uZ:s.Z,uS:s.side,uPix:2/(cam.proj[1]*VH),uTime:F.t,uPane:pane,uFlap:[Math.cos(f),Math.sin(f)],uLow:HAWK_LOW(f),uFar:15}};
		if(baked<320&&F.ships.some(s=>s.hawk))bake();if(F.world||F.orbs)clouds();if(F.ships.some(s=>s.cup))carve();
		let scouts=0;for(const s of F.ships){s.far=null;if(!s.craft||s.a===0||s.d<-1.3*s.side)continue;const p=ahead[scouts]??=target(Math.ceil(W/8),Math.ceil(H/8));scouts++;to(p);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(s.hawk)tex2(tex["hawk-wing"].t,13);(s.hawk?hawkFar:craftFar).use({...where(s),uWing:13,uField:14});full();s.far=p.t}
		to(deep||main);view_();gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);if(!deep)gl.depthMask(false);
		gl.activeTexture(gl.TEXTURE0);
		const sunAt=B.sunAt||[0,0,-400],q=cam.screen(sunAt),seen=dot(sub(sunAt,cam.at),cam.f)>0,sunInk=B.sunInk||[.62,.018,.014];
		const L=new Float32Array(32),C=new Float32Array(24);const lights=[...F.lights].sort((a,b)=>b.k-a.k).slice(0,8);lights.forEach((l,i)=>{L.set([...l.at,l.k],i*4);C.set(l.ink,i*3)});
		if(deep){gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);for(const k of F.solid){const sauna=k.is==='sauna',g=sauna?SAUNA:HULL,z=-cam.at[2];
			const v={uView:cam.view,uProj:cam.proj,uCam:cam.at,uTime:F.t,uCurl:k.curl||0,uBeat:k.beat||0,uAge:k.age??9,uStep:k.step||0,uFold:k.fold||3,uLit:k.lit??1,uGreen:k.green||0,uL:L,uLc:C};
			(sauna?solid:hull).use({...v,uRow:Math.floor(z/g.dz)-(k.behind??2),uKind:sauna?2:0,uMen:0});if(sauna){tex2(tex.men.t);gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE)}const m=sauna?bench:cube;gl.bindVertexArray(m.a);gl.drawArraysInstanced(gl.TRIANGLES,0,m.n,g.cols*g.rows);gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
			if(!sauna){hull.use({...v,uRow:Math.floor(z/13.3),uKind:1});gl.drawArraysInstanced(gl.TRIANGLES,0,m.n,11)}}
			gl.depthMask(false)}
		// the space behind comes after the walls, and only where they leave it open: it is the most expensive thing in the picture
		if(deep)gl.depthRange(1,1);if(!F.world?.whole){tex2((tex.sun||empty).t);back.use({uSunTex:0,uHasSun:tex.sun?1:0,uTime:F.t,uAspect:aspect,uPx:px,uRays:0,uSpin:0,uDim:1,uTrip:0,uTravel:0,uTwist:0,uFold:3,uFoldTo:4,uWipe:0,uStep:0,uStepAge:9,uPsy:0,uHole:.1,uZoom:1,uHub:[0,0],uPlanet:[0,-9,1,0],uFill:[0,0,0],uStars:0,uFoc:cam.proj[1],uCF:cam.f,uCR:cam.r,uCU:cam.u,...B,uSun:[q[0],q[1],(B.sunR||60)*q[3],seen?(B.sun??1):0],uSunInk:sunInk});full()}
		gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
		const S=F.stars||{};if(!F.world?.whole){star.use({uView:cam.view,uProj:cam.proj,uCam:cam.at,uTravel:S.travel||0,uStreak:S.streak||.01,uInk:S.ink??1,uSize:[VW,VH]});gl.bindVertexArray(starV.a);gl.drawArraysInstanced(gl.TRIANGLES,0,6,STARS)}gl.depthRange(0,1);
		if(F.world){const w=F.world,s=new Float32Array(8);F.ships.filter(s=>s.craft&&s.a!==0).slice(0,2).forEach((q,i)=>s.set([...q.at,q.side*1.5],i*4));gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.ALWAYS);gl.depthMask(true);tex2(grain);
			if(w.is==="leak"||w.is==="room"){tex2((tex[w.is==="leak"?"cup-side":"cup-room"]||empty).t,1);tex2((tex.men||empty).t,2);tex2(grain)}({swirl,leak,room:den}[w.is]||dunes).use({uMap:0,uSkin:1,uMen:2,uView:cam.view,uProj:cam.proj,uCam:cam.at,uSunDir:norm(sub(sunAt,cam.at)),uTime:F.t,uPx:px/cam.proj[1],uFold:w.fold||4,uBeat:w.beat||0,uK:w.k||0,uL:L,uLc:C,uShip:s});full();gl.depthFunc(gl.LEQUAL);gl.depthMask(false);gl.enable(gl.BLEND)}
		// far things first; light and fire between the ships goes out in runs
		const MA=new Float32Array(32),MB=new Float32Array(32);(F.marks||[]).filter(m=>m.age<3.2).sort((a,b)=>(b.size*(3.2-b.age))-(a.size*(3.2-a.age))).slice(0,8).forEach((m,i)=>{MA.set([...m.at,m.size],i*4);MB.set([m.age,m.seed||0,0,0],i*4)});const key=norm(B.key||[-.55,.70,.46]);const all=[];for(const s of F.ships)all.push({d:s.d+(s.back||0),s});for(const k of F.inks)all.push({d:k.d??cam.depth(k.at),k});all.sort((a,b)=>b.d-a.d);
		let n=0;for(const x of all){if(!x.k)continue;if(n>=MAX){x.k=null;continue}const k=x.k,o=n*16;x.n=n++;inkData.set(k.at,o);inkData[o+3]=k.size;const e=k.to||[k.flat??1,0,0];inkData[o+4]=e[0];inkData[o+5]=e[1];inkData[o+6]=e[2];inkData[o+7]=k.roll||0;const c=k.ink||BONE;inkData[o+8]=c[0];inkData[o+9]=c[1];inkData[o+10]=c[2];inkData[o+11]=k.a??1;inkData[o+12]=k.is;inkData[o+13]=k.age||0;inkData[o+14]=k.seed||0;inkData[o+15]=k.x||0}
		gl.bindBuffer(gl.ARRAY_BUFFER,inkV.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,inkData,0,n*16);
		const run=(a,b)=>{ink.use({uView:cam.view,uProj:cam.proj,uSize:[VW,VH],uTime:F.t,uBlast1:1,uBlast2:2});tex2((tex["blast-1"]||empty).t,1);tex2((tex["blast-2"]||empty).t,2);gl.bindVertexArray(inkV.a);gl.bindBuffer(gl.ARRAY_BUFFER,inkV.b);for(let i=0;i<4;i++)gl.vertexAttribPointer(i,4,gl.FLOAT,false,64,a*64+i*16);gl.drawArraysInstanced(gl.TRIANGLES,0,6,b-a)};
		const cup=s=>{["front","side","foam","room"].forEach((n,i)=>tex2(tex["cup-"+n].t,i));tex2((s.demo&&tex.bridge||empty).t,4);tex2((s.demo&&tex.bath||empty).t,5);tex2(carved,6);mug.use({uRelief:6,uLit:s.lamp??1,uView:cam.view,uProj:cam.proj,uCam:cam.at,uC:s.at,uX:s.X,uY:s.Y,uZ:s.Z,uS:s.side,uReach:s.broken?1.75:1.12,uPix:2/(cam.proj[1]*VH),uTime:F.t,uAmb:s.amb??.62,uAlpha:s.a??1,uFog:s.fog??clamp((s.d-30)/170,0,.75),uGlow:s.glow??1.1,uBroken:s.broken?1:0,uKey:key,uSunK:B.sunK??B.sun??1,uDrop:s.broken?drops(F.t):null,uM:MA,uMa:MB,uL:L,uLc:C,uSunAt:sunAt,uSunInk:mul(sunInk,B.sun??1),uFront:0,uSide:1,uFoam:2,uRoom:3,uPicA:4,uPicB:5,uDemo:s.demo||0});gl.bindVertexArray(none);gl.drawArrays(gl.TRIANGLES,0,6);gl.activeTexture(gl.TEXTURE0)};
		const fly=s=>{HAWK.faces.forEach((n,i)=>tex2(tex["hawk-"+n].t,i));tex2(s.far,15);gl.activeTexture(gl.TEXTURE0+14);gl.bindTexture(gl.TEXTURE_3D,field);hawk.use({...where(s),uField:14,uHeat:s.heat??1,uAmb:s.amb??.62,uAlpha:s.a??1,uVeil:s.veil||0,uFog:s.fog??clamp((s.d-30)/170,0,.75),uGlow:s.glow??1.1,uThrust:s.thrust??.5,uFine:o.fine===false?0:1,uKey:key,uSunK:B.sunK??B.sun??1,uM:MA,uMa:MB,uL:L,uLc:C,uSunAt:sunAt,uSunInk:mul(sunInk,1.9),...HAWK_UNITS});gl.bindVertexArray(none);gl.drawArrays(gl.TRIANGLES,0,6);gl.activeTexture(gl.TEXTURE0)};
		const boat=s=>{CRAFT.faces.forEach((n,i)=>tex2(tex["craft-"+n].t,i));tex2(s.far,15);craft.use({...where(s),uAmb:s.amb??.62,uAlpha:s.a??1,uFog:s.fog??clamp((s.d-30)/170,0,.75),uGlow:s.glow??1.1,uThrust:s.thrust??.5,uFine:o.fine===false?0:1,uKey:key,uSunK:B.sunK??B.sun??1,uM:MA,uMa:MB,uL:L,uLc:C,uSunAt:sunAt,uSunInk:mul(sunInk,1.9),uTop:0,uUnder:1,uRim:2,uWall:3,uCoffee:4,uEngine:5,uFront:6,uBack:7,uStrut:8});gl.bindVertexArray(none);gl.drawArrays(gl.TRIANGLES,0,6);gl.activeTexture(gl.TEXTURE0)};
		let from=-1,upto=-1;const flush=()=>{if(from>=0){if(!deep){if(F.world){gl.enable(gl.DEPTH_TEST);gl.depthMask(false)}else gl.disable(gl.DEPTH_TEST)}run(from,upto)}from=-1};
		for(const x of all){if(x.k){if(from<0)from=x.n;upto=x.n+1;continue}if(!x.s)continue;flush();const s=x.s;if(!deep){const own=s.cup||s.craft;if(own||!s.plain&&!s.back&&!s.near){gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(!!own)}else gl.disable(gl.DEPTH_TEST)}if(s.a===0||s.d<(s.craft?-1.3*s.side:.4))continue;if(s.cup){cup(s);continue}if(s.craft){(s.hawk?fly:boat)(s);continue}const soft=s.blur>0;if(soft){tex2(s.i.t);gl.texParameterf(gl.TEXTURE_2D,gl.TEXTURE_MIN_LOD,s.blur)}const crisp=()=>{if(soft){tex2(s.i.t);gl.texParameterf(gl.TEXTURE_2D,gl.TEXTURE_MIN_LOD,-1000)}};
			if(shapes[s.is]&&!s.near){tex2(tex[s.is+"-shape"].t,1);tex2(s.i.t);lit.use({uView:cam.view,uProj:cam.proj,uCam:cam.at,uC:s.at,uR:s.R,uU:s.U,uFlip:s.flip?1:0,uWave:s.wave||0,uTime:F.t,uTex:0,uShape:1,uTurn:s.turn||[0,0],uBlur:0,uKey:key,uSunK:B.sunK??B.sun??1,uM:MA,uMa:MB,uL:L,uLc:C,uSunAt:sunAt,uSunInk:mul(sunInk,1.9),uAmb:s.amb??.62,uAlpha:s.a??1,uFog:s.fog??clamp((s.d-30)/170,0,.75),uGlow:s.glow??1.1,uDark:s.dark||0});gl.bindVertexArray(quadV.a);gl.drawArrays(gl.TRIANGLES,0,6);crisp();continue}const near=s.near&&s.near.every(n=>tex[n])?s.near:null;if(near)near.forEach((n,i)=>tex2(tex[n].t,i+1));tex2(s.i.t);const part=i=>near?o.parts[near[i]].at.map((x,j)=>x/(j%2?s.i.h:s.i.w)):[0,0,1,1];
			ship.use({uView:cam.view,uProj:cam.proj,uC:s.at,uR:s.R,uU:s.U,uFlip:s.flip?1:0,uWave:s.wave||0,uTime:F.t,uTex:0,uClose:near?1:0,uPlain:s.plain?1:0,uClose1:1,uClose2:2,uClose3:3,uAt1:part(0),uAt2:part(1),uAt3:part(2),uL:L,uLc:C,uSunAt:sunAt,uSunInk:mul(sunInk,B.sun??1),uAmb:s.amb??.62,uAlpha:s.a??1,uFog:s.fog??clamp((s.d-30)/170,0,.75),uGlow:s.glow??1.1,uDark:s.dark||0});gl.bindVertexArray(quadV.a);gl.drawArrays(gl.TRIANGLES,0,6);crisp()}
		flush();gl.disable(gl.DEPTH_TEST);
		if(deep){gl.disable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,deep.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,main.f);gl.blitFramebuffer(0,0,W,H,0,0,W,H,F.was?gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT:gl.COLOR_BUFFER_BIT,gl.NEAREST)}
		if(F.share){ // a film: this moment goes to the others, and only the last of them is finished into a picture
			summed??=target(W,H);adding??=make(QUAD_V,ADD_F);to(summed);if(F.first){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);tex2(main.t);tex2(F.was?main.z:empty.t,3);
			const keep=new Float32Array(16);F.ships.filter(s=>s.craft&&s.a!==0).slice(0,4).forEach((s,i)=>keep.set([...s.at,s.side*1.35],i*4));adding.use({uTex:0,uDeep:3,uTime:F.t,uShare:F.share,uSize:[W,H],uBlur:F.was?F.gap:0,uView:cam.view,uProj:cam.proj,uCam:cam.at,uWas:F.was?.view,uWasP:F.was?.proj,uPane:pane,uKeep:keep});full();tex2(empty.t,3);if(!F.finish)return}
		const src=F.share?summed:main;gl.disable(gl.BLEND);let p=src;small.forEach((s,i)=>{to(s);tex2(p.t);down.use({uTex:0,uStep:[1/p.w,1/p.h],uCut:i?0:.75});full();p=s});
		gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=small.length-1;i>0;i--){to(small[i-1]);tex2(small[i].t);up.use({uTex:0,uStep:[1/small[i].w,1/small[i].h],uK:.82});full()}
		gl.disable(gl.BLEND);to(null);tex2(src.t);tex2(small[0].t,1);tex2(grain||empty.t,2);const was=o.blur===0||F.share?null:F.was,keep=new Float32Array(16);if(was){tex2(main.z,3);F.ships.filter(s=>s.craft&&s.a!==0).slice(0,4).forEach((s,i)=>keep.set([...s.at,s.side*1.35],i*4))}else tex2(empty.t,3);
		last.use({uDeep:3,uBlur:was?.36*(o.blur??1):0,uView:cam.view,uProj:cam.proj,uCam:cam.at,uWas:was?.view,uWasP:was?.proj,uPane:pane,uKeep:keep,uTex:0,uBloom:1,uMap:2,uTime:F.t,uAspect:aspect,uJolt:F.jolt||0,uFade:F.fade??1,uWarp:F.warp||0,uMist:F.mist||0,uRipple:F.ripple||[0,0,1,0],uOrb:ORBS(F.orbs),uSize:[W,H],uHub:[.5+mid.x,.5+mid.y]});full();if(was)tex2(empty.t,3); // the depth is drawn into again next time
	}
	// Draws a frame into a single dot: enough for the graphics chip to get everything ready that it needs, so that it doesn't have to stop for it in the middle of a shot
	function rehearse(F){gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,1,1);try{draw(F)}finally{gl.disable(gl.SCISSOR_TEST)}}
	// The same for the big three, before any of their pictures are here: they take the longest. Each of these is one short stop
	const first=()=>[[craft],[hawk],[mug],[craft,1],[mug,1]].map(([p,many])=>()=>{size();const d=many?sharp():main;gl.bindFramebuffer(gl.FRAMEBUFFER,d.f);gl.viewport(0,0,1,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
		p.use(p===hawk?{...HAWK_UNITS,uFar:15,uField:14}:p===craft?{uTop:0,uUnder:1,uRim:2,uWall:3,uCoffee:4,uEngine:5,uFront:6,uBack:7,uStrut:8,uFar:15}:{uFront:0,uSide:1,uFoam:2,uRoom:3,uPicA:4,uPicB:5});gl.bindVertexArray(none);gl.drawArrays(gl.TRIANGLES,0,6);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND)}).concat([dunes,swirl,leak,den].map(p=>()=>{clouds();size();gl.bindFramebuffer(gl.FRAMEBUFFER,main.f);gl.viewport(0,0,1,1);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.ALWAYS);gl.depthMask(true);tex2(grain);p.use({uMap:0,uSkin:1,uMen:2});full();gl.depthFunc(gl.LEQUAL);gl.disable(gl.DEPTH_TEST)})).concat(()=>carve());
	// Until the graphics chip has done what it was given
	async function done(){const f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);if(!f)return;gl.flush();for(let i=0;i<100&&!gl.isContextLost();i++){await new Promise(ok=>setTimeout(ok,16));if(gl.getSyncParameter(f,gl.SYNC_STATUS)===gl.SIGNALED)break}gl.deleteSync(f)}
	return{draw,rehearse,bake,built,first,done,camera,place,tex,gl,mid,add(k,p){add_(k,p);learn(k,p)},stop(){for(const k in tex)delete tex[k];gl.getExtension("WEBGL_lose_context")?.loseContext()},get aspect(){return aspect_()}};
}

// Real 3D for the flights: the hull of the mug with its trench, and the endless sauna inside it. The idea comes from the flight of
// The Face of Singularity (site/flight.js): one model drawn hundreds of times in rows round the traveller, and a floor that rolls up into a tube.
// We fly towards -z. Row n lies at z = -(n+.5)*DZ, so every row looks the same whenever it is passed.
const HULL={cols:26,rows:78,dx:1.5,dz:1.9},SAUNA={cols:26,rows:46,dx:2.2,dz:2.7};SAUNA.R=SAUNA.cols*SAUNA.dx/(2*Math.PI);
const SOLID_HEAD=`#version 300 es
precision highp float;precision highp int;
uniform mat4 uView;uniform vec4 uProj;uniform vec3 uCam;uniform float uTime,uCurl,uBeat,uAge,uStep,uFold,uLit,uGreen;uniform int uRow,uKind;uniform sampler2D uMen;uniform vec4 uL[8];uniform vec3 uLc[8];
uint mash(uint x){x^=x>>16;x*=0x7feb352dU;x^=x>>15;x*=0x846ca68bU;x^=x>>16;return x;}
float rnd(int a,int b,int c){return float(mash(uint(a)*73856093U^mash(uint(b)*19349663U^uint(c)*83492791U))>>8)/16777216.;}
const float R=${SAUNA.R.toFixed(4)};
`;
const SOLID_V=SOLID_HEAD+`
layout(location=0)in vec3 aPos;layout(location=1)in vec3 aNor;layout(location=2)in vec3 aUv;
out vec3 vP,vN,vUv;out vec2 vFace;flat out vec4 vS;flat out vec3 vCell;out float vFar;
vec3 curl(vec3 p){float k=uCurl/R;if(k<.0008)return p;float a=p.x*k,r=1./k-p.y;return vec3(sin(a)*r,1./k-cos(a)*r,p.z);}
vec3 lean(vec3 n,float x){float a=x*uCurl/R;return vec3(n.x*cos(a)-n.y*sin(a),n.x*sin(a)+n.y*cos(a),n.z);}
void main(){
	vec3 p=aPos,n=aNor;int C=uKind==2?${SAUNA.cols}:${HULL.cols},i=gl_InstanceID%C,j=gl_InstanceID/C,row=uRow+j;vec4 s=vec4(rnd(row,i,1),rnd(row,i,2),rnd(row,i,3),rnd(row,i,4));
	if(uKind==0){ // one block of the hull. In the middle the floor of the trench, then its walls, then the open hull
		float x=(float(i)-float(C)*.5+.5)*${HULL.dx.toFixed(2)},a=abs(x),h,wide=1.;
		if(a<4.6){h=.25+.9*s.x*s.x;if(s.y>.93)h=1.9;wide=.94;}
		else if(a<7.6){h=6.2+1.6*floor(s.x*3.)*.5+(a>6.?.9:0.);wide=1.;}
		else{h=7.6+1.7*s.x*s.x+(s.y>.95?2.6:0.);wide=.93;if(s.y>.95)wide=.55;}
		vec3 size=vec3(${HULL.dx.toFixed(2)}*wide,h,${HULL.dz.toFixed(2)}*(a<4.6?.95:1.));p=vec3(x,0.,-(float(row)+.5)*${HULL.dz.toFixed(2)})+vec3(p.x*size.x,p.y*size.y,p.z*size.z);
		vFace=abs(n.y)>.5?vec2(size.x,size.z):abs(n.x)>.5?vec2(size.z,size.y):vec2(size.x,size.y);
	}
	else if(uKind==1){ // pipes and bridges over the trench
		int m=uRow+gl_InstanceID;s=vec4(rnd(m,3,1),rnd(m,3,2),rnd(m,3,3),rnd(m,3,4));float z=-(float(m)+.5)*13.3;float y=mix(4.9,6.6,s.x),h=mix(.35,1.2,s.y*s.y);
		vec3 size=vec3(10.4,h,mix(.5,2.4,s.z));p=vec3(0.,y,z)+vec3(p.x*size.x,p.y*size.y,p.z*size.z);vFace=abs(n.y)>.5?vec2(size.x,size.z):vec2(abs(n.x)>.5?size.z:size.x,size.y);if(m<2)p.y-=900.;
	}
	else{ // a bench with somebody on it
		bool who=aUv.z>1.5;float x=(float(i)-float(C)*.5+.5)*${SAUNA.dx.toFixed(2)};
		if(who){float nod=uBeat*.075*(s.x>.5?1.:-.35);p.y-=nod*smoothstep(.3,1.9,aPos.y);p.x+=(s.y-.5)*.3;p.y+=.03*sin(uTime*1.1+s.x*40.);}
		if(who&&s.z>.80)p.y-=900.;
		p.x+=x;p.z+=-(float(row)+.5)*${SAUNA.dz.toFixed(2)};vFace=vec2(1);float cx=x;vec3 q=curl(p);n=lean(n,cx);p=q;
	}
	vP=p;vN=n;vUv=aUv;vS=s;vCell=vec3(float(i),float(row),0.);vec4 v=uView*vec4(p,1.);vFar=-v.z;gl_Position=vec4(v.xy*uProj.xy,v.z*uProj.z+uProj.w,-v.z);
}`;
// Two programs from one text: the hull has no discard in it, so the graphics chip can skip all the walls that are behind others
const SOLID_F=hull=>SOLID_HEAD+`
in vec3 vP,vN,vUv;in vec2 vFace;flat in vec4 vS;flat in vec3 vCell;in float vFar;out vec4 o;
${NOISE}
float line(float d,float w){float f=max(fwidth(d),.0001);return 1.-smoothstep(w-f*.5,w+f*1.1,abs(d));}
// Pipes that turn corners, a maze like the one painted on the mug
vec2 maze(vec2 p,float seed){vec2 c=floor(p),f=fract(p);float k=h1(c+seed);if(k<.5)f.x=1.-f.x;float d;if(k<.14||k>.86)d=min(abs(f.x-.5),1.);else d=min(abs(max(f.x,f.y)-.5),abs(max(1.-f.x,1.-f.y)-.5));return vec2(d,k);}
void main(){
	float seen=1.;vec3 n=normalize(vN),c;vec3 lit=vec3(uKind==2?.05:.07);
	for(int i=0;i<8;i++){if(uL[i].w<=0.)continue;vec3 s=uL[i].xyz-vP;float q=dot(s,s);lit+=uLc[i]*uL[i].w*1.7*(.25+.75*max(0.,dot(n,s/sqrt(q+.01))))/(1.+q*.10);}
${hull?`	{
		vec2 q=(vUv.xy)*vFace,e=min(q,vFace-q);float edge=line(min(e.x,e.y),.035),in_=line(min(e.x,e.y)-.16,.014);
		float side=abs(n.y)>.5?1.:0.;vec2 m=maze(q*3.1+vS.xy*17.,floor(vS.z*50.));float pipe=smoothstep(.16,.13,m.x),pl=line(m.x-.16,.022)*step(.25,min(e.x,e.y)*4.);
		float far=smoothstep(60.,14.,vFar);
		vec3 dark=vec3(.026,.017,.013),bone=vec3(.62,.44,.29);
		float shade=side>.5?1.:.55+.25*abs(n.z);
		c=dark*(1.+1.2*pipe)*shade;float seams=line(min(abs(fract(q.y*.62+vS.x)-.5),abs(fract(q.x*.8+vS.y)-.5)),.012);c+=bone*(edge*.50+in_*.12+seams*.16+pl*.15*far*step(vS.w,.62))*(.5+.5*side)*(.55+.6*vn(vP.xz*3.+vP.y*3.));
		c*=.20+lit*2.3;c+=bone*edge*.035;c*=.72+.4*dots(gl_FragCoord.xy,5.,.42);c*=.45+.55*smoothstep(-1.,5.,vP.y+3.*side);
		// small lamps: red ones that run in threes or fours down the trench, amber windows
		vec2 g=vec2(fract(q.x*1.7+vS.x),fract(q.y*2.3+vS.y))-.5;float on=step(.90,h1(floor(vec2(q.x*1.7+vS.x,q.y*2.3+vS.y))+vS.z*91.));
		float lamp=smoothstep(.17,.09,length(g*vec2(.8,1.)))*on*step(.2,min(e.x,e.y));
		float run=mod(vCell.y,uFold)==mod(uStep,uFold)?exp(-uAge*2.6):0.;
		c+=lamp*mix(vec3(1.7,.07,.025),vec3(1.6,.62,.14),step(.6,vS.w))*(.35+1.5*run);
		float strip=step(1.55,vFace.y)*(1.-side)*step(abs(n.x)*0.+.5,abs(n.x))*line(q.y-5.35,.07);c+=strip*mix(vec3(1.9,.08,.03),vec3(.55,1.5,.08),uGreen)*(.16+1.5*run); // the light that runs along the walls
		c+=vec3(.55,.018,.012)*pow(max(0.,side),1.)*.10*(uKind==0?smoothstep(6.,8.,vP.y):.4);
		c=mix(vec3(.030,.0035,.0025)*(1.+.7*uBeat),c,exp(-max(0.,vFar-6.)*.026));
	}`:`	{
		float part=vUv.z,near=smoothstep(7.,26.,vFar),run=mod(vCell.x,uFold)==mod(uStep,uFold)?exp(-uAge*2.4):0.; // near rows rush by many times a second: they are evened out so that they do not flicker
		if(part<1.5){ // planks
			vec2 q=vUv.xy;float g=mix(.5,.65*vn(vec2(q.x*1.6+vS.x*40.,q.y*26.+vS.y*9.))+.35*vn(vec2(q.x*3.7+vS.x*70.,q.y*61.)),.35+.65*near),k=fract(q.y*3.);float gap=line(min(k,1.-k)*.33,.012);
			c=mix(vec3(.10,.036,.012),vec3(.50,.22,.075),g)*(.62+.50*vn(vec2(vP.z*.6+vCell.x*3.1,vCell.y*1.7)))*(.75+.5*dots(gl_FragCoord.xy,5.,.5));c*=1.-gap*(.25+.65*near);c*=c*2.4+.35;c*=.03+lit*3.1+vec3(1.,.42,.11)*uLit*(.07+.42*run)*mix(.62,.25+.75*max(0.,n.z*.9+n.y*.35),near);
		}
		else{ // a man in a suit, painted by Codex, six of them, some the other way round. They came straight from work
			float who=floor(vS.w*5.999);vec2 u=vUv.xy;if(fract(vS.w*37.)>.5)u.x=1.-u.x;vec2 at=vec2(mod(who,4.)+clamp(u.x,.004,.996),floor(who/4.)+clamp(1.-u.y,.004,.996))*vec2(.25,.5);
			vec4 t=texture(uMen,at);if(t.a<.05)discard;seen=clamp((t.a-.5)/max(fwidth(t.a),.0001)+.5,0.,1.);c=t.rgb/max(t.a,.01);float hot=smoothstep(.10,.45,c.r-max(c.g*1.25,c.b*1.7)),high=smoothstep(.95,.2,u.y);
			vec3 q=vec3(u.x*2.-1.,.3,.6);c=c*c*(.30+lit*3.2+vec3(1.,.55,.24)*(uLit*.75+.8*run)*(.35+.55*high))+c*hot*.16*(uLit+run);
		}
		c=mix(vec3(.085,.026,.007)*(uLit+.25*uBeat),c,exp(-max(0.,vFar-7.)*.030));
	}`}
	o=vec4(c,seen);
}`;
function boxes(list){const v=[];for(const [x0,x1,y0,y1,z0,z1,part=0,scale=1] of list){const f=(a,b,c,d,n,w,h)=>{for(const [p,u] of [[a,[0,0]],[b,[1,0]],[c,[1,1]],[a,[0,0]],[c,[1,1]],[d,[0,1]]])v.push(...p,...n,u[0]*w,u[1]*h,part)},W=(x1-x0)*scale,H=(y1-y0)*scale,D=(z1-z0)*scale,u=part===0?[1,1,1]:[W,H,D];
	f([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],u[0],u[1]);f([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],u[0],u[2]);f([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],u[2],u[1]);f([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],u[2],u[1]);f([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],u[0],u[2])}return v}
const CUBE=new Float32Array(boxes([[-.5,.5,0,1,-.5,.5]]));
const BENCH=new Float32Array((()=>{const v=boxes([[-1.09,1.09,.62,.74,-.35,.55,1],[-1.09,1.09,0,.62,-.30,.42,1],[-1.09,1.09,1.02,1.32,-.52,-.44,1],[-1.09,1.09,-.05,.03,.55,2.35,1]]);
	for(const [a,b] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])v.push((a-.5)*1.5,-.10+b*2.25,.60,0,0,1,a,b,2);return v})());

// Light that follows the shape of things. A flat painting with a map of its shape (parts/<name>-shape.webp: red and green = which way
// the surface leans, blue = how near it is) gets a lit side and a dark side, shadows of its own, and hits that scorch it.
const BURST=10,CHIP=11,THICK=.26,DEEP=(d,w)=>(d-.22)*THICK*w;
// Light that knows the shape of what it falls on. Used by the ship and by the flat paintings that have a map of their shape
const SHAPE_LIGHT=`
uniform vec3 uKey;uniform float uSunK;
vec3 shade(vec3 P,vec3 N,vec3 V,float open,float key,float sunny,float wet,out vec3 shine){
	float K=max(0.,dot(N,uKey));vec3 lit=vec3(uAmb)*(.17+.20*(N.y*.5+.5)+1.45*K*key)*open,add=vec3(0);shine=vec3(0);
	for(int i=0;i<8;i++){if(uL[i].w<=0.)continue;vec3 s=uL[i].xyz-P;float q=dot(s,s),k=uL[i].w/(1.+q*.16);s/=sqrt(q+.01);float f=max(0.,(dot(N,s)+.18)/1.18);add+=uLc[i]*k*(.10+1.35*f*f)*mix(.6,1.,open);shine+=uLc[i]*k*pow(max(0.,dot(reflect(-s,N),V)),22.)*wet;}
	lit+=add/(1.+max(add.r,max(add.g,add.b))*.40);
	vec3 s=normalize(uSunAt-P);float side=max(0.,dot(N,s)),rim=pow(1.-max(0.,dot(N,V)),3.);
	lit+=uSunInk*uSunK*(1.5*side*sunny+1.0*rim*smoothstep(-.45,.35,dot(N,s))*open);
	shine+=uSunInk*uSunK*pow(max(0.,dot(reflect(-s,N),V)),9.)*wet*sunny*1.6;return lit;
}`;
// Fresh hits: a hot spot that cools into soot. Used by the paintings, the coffee ship and the mug
const MARKS=`
uniform vec4 uM[8],uMa[8];
vec3 scorch(inout vec3 c,vec3 P){vec3 glow=vec3(0);for(int i=0;i<8;i++){float w=uM[i].w,age=uMa[i].x;if(w<=0.)continue;vec3 q=P-uM[i].xyz;float d=length(q)/w;if(d>1.6)continue;
	float n=fbm((q.xy+q.z*.7)/w*2.6+uMa[i].y*31.),x=d+.9*(n-.5),k=smoothstep(1.05,.35,x)*smoothstep(3.2,1.6,age);c*=1.-.82*k;
	float hot=smoothstep(.75,.05,x+age*.32)*exp(-age*1.1),crack=smoothstep(.10,.0,abs(fract(n*5.)-.5)-.03)*smoothstep(.9,.3,x)*exp(-age*.8);glow+=vec3(1.9,.62,.12)*hot*hot*2.2+vec3(1.7,.22,.03)*crack*.9;}return glow;}
`;
const LIT_F=`#version 300 es
precision highp float;in vec2 vUv;in vec3 vP;out vec4 o;
uniform sampler2D uTex,uShape;uniform vec3 uR,uU,uCam,uSunAt,uSunInk;uniform vec2 uTurn;uniform float uAmb,uAlpha,uFlip,uFog,uGlow,uTime,uDark,uBlur;uniform vec4 uL[8];uniform vec3 uLc[8];
${NOISE}
${SHAPE_LIGHT}
${MARKS}
void main(){
	vec3 r=normalize(uR),u=normalize(uU),f=normalize(cross(r,u));float side=uFlip>.5?-1.:1.,wide=length(uR);
	vec2 uv=vUv;if(dot(uTurn,uTurn)>1e-7)for(int i=0;i<4;i++)uv=vUv+uTurn*vec2(side,1.)*(texture(uShape,uv).b-.45); // near parts slide further than far ones: it turns a little
	vec4 t=texture(uTex,uv,uBlur);if(t.a<.004)discard;vec3 c=t.rgb/t.a;vec3 s=texture(uShape,uv).rgb;vec2 q=(s.rg*2.-1.)*vec2(side,1.)*.78;
	vec3 N=normalize(r*q.x+u*q.y+f*sqrt(max(.06,1.-dot(q,q)))),P=vP+f*(s.b-.22)*${THICK.toFixed(2)}*wide,V=normalize(uCam-P);
	// the drawn lines are grooves and edges
	float lum=dot(c,vec3(.3,.6,.1));vec2 px=1.6/vec2(textureSize(uTex,0));vec2 g=vec2(dot(texture(uTex,uv+vec2(px.x,0.)).rgb-texture(uTex,uv-vec2(px.x,0.)).rgb,vec3(.33)),dot(texture(uTex,uv+vec2(0.,px.y)).rgb-texture(uTex,uv-vec2(0.,px.y)).rgb,vec3(.33)));
	N=normalize(N-(r*g.x*side-u*g.y)*.55);
	vec2 to=vec2(dot(uKey,r)*side,-dot(uKey,u)*wide/length(uU));float up=dot(uKey,f),key=1.,open=1.;
	for(int i=1;i<=10;i++){float x=float(i)*.018;float h=texture(uShape,uv+to*x).b-(s.b+up*x/${THICK.toFixed(2)}+.03);key=min(key,1.-smoothstep(0.,.10,h));}
	for(int i=0;i<6;i++){float a=float(i)*1.047;open-=.16*smoothstep(.02,.28,texture(uShape,uv+vec2(cos(a),sin(a)*wide/length(uU))*.022).b-s.b);}
	float hot=smoothstep(.12,.5,c.r-max(c.g*1.25,c.b*1.7))*smoothstep(.45,.9,c.r);vec3 glow=scorch(c,P),shine,lit=shade(P,N,V,open,key,1.,.12,shine);
	// a thin bright edge towards the sun
	vec3 z=uSunAt-P;vec2 d=vec2(dot(z,r)*side,-dot(z,u));d/=max(length(d),1e-3);float e=max(0.,t.a-texture(uTex,uv+d*vec2(1.,wide/length(uU))*.006,uBlur).a);
	vec3 k=c*c*(1.1-.1*c)*lit*1.25+c*hot*uGlow+shine*(.3+lum)+uSunInk*uSunK*e*1.6*(.5+lum)+glow;
	k=mix(k,vec3(.035,.007,.005),uFog)*(1.-uDark);o=vec4(k*t.a,t.a)*uAlpha;
}`;
// Which way a painting leans at a place, and how near it is there: {x,y: right and up, d}
function SHAPE_AT(p){const w=96,h=Math.round(96*p.height/p.width),g=new OffscreenCanvas(w,h).getContext("2d",{willReadFrequently:true});g.drawImage(p,0,0,w,h);const a=g.getImageData(0,0,w,h).data;return(x,y)=>{const i=(Math.min(h-1,Math.max(0,Math.floor(y*h)))*w+Math.min(w-1,Math.max(0,Math.floor(x*w))))*4;return{x:a[i]/127.5-1,y:a[i+1]/127.5-1,d:a[i+2]/255}}}
// What light.js adds to the inks of engine.js
const INK_LIGHT=`
	else if(type==7){ // a shield that is hit: a curved wall of small cells that shows itself only round the hit
		float rr=dot(v,v);if(rr>1.)discard;vec3 n=vec3(v,sqrt(1.-rr)),H=vec3(x,vC.a,0.);H.z=sqrt(max(.05,1.-dot(H.xy,H.xy)));H=normalize(H);
		float ang=acos(clamp(dot(n,H),-1.,1.));vec3 t1=normalize(cross(vec3(0.,1.,.01),H)),t2=cross(H,t1);vec2 p=vec2(dot(n,t1),dot(n,t2))/(1.+max(dot(n,H),-.6))*13.;
		vec2 s=vec2(1.,1.7320508),a1=mod(p,s)-s*.5,a2=mod(p-s*.5,s)-s*.5,g=dot(a1,a1)<dot(a2,a2)?a1:a2;vec2 cell=p-g;g=abs(g);float edge=.5-max(dot(g,s*.5),g.x),net=smoothstep(.07,.015,edge),one=h1(floor(cell*3.+.5));
		float wave=exp(-pow((ang-age*1.55)*6.5,2.))*exp(-ang*2.3),near_=exp(-ang*4.2)*(1.-age),rim=pow(rr,5.)*exp(-ang*1.9);
		k=c*(net*1.5+.10+.5*one*one)*(wave*1.3+near_*1.6)+vec3(1.,.9,.7)*near_*near_*(.35+net)+c*rim*.55*(wave+(1.-age)*.35);k*=pow(1.-age,1.1)*smoothstep(1.,.985,rr);o=vec4(k,0);return;
	}
	else if(type==${BURST}){ // an explosion painted in sixteen moments, one fading into the next
		float f=clamp(age,0.,1.)*14.6+.6,i=floor(f),m=f-i;vec2 q=clamp(v*.5,-.488,.488)+.5;q.y=1.-q.y;vec2 A=vec2(mod(i,4.),floor(i/4.)),D=vec2(mod(min(i+1.,15.),4.),floor(min(i+1.,15.)/4.));vec2 ga=dFdx(v)*.125,gb=dFdy(v)*.125;
		vec3 c1=x>.5?textureGrad(uBlast2,(q+A)*.25,ga,gb).rgb:textureGrad(uBlast1,(q+A)*.25,ga,gb).rgb,c2=x>.5?textureGrad(uBlast2,(q+D)*.25,ga,gb).rgb:textureGrad(uBlast1,(q+D)*.25,ga,gb).rgb,z=mix(c1,c2,smoothstep(.0,1.,m));
		float l=max(z.r,max(z.g,z.b)),late=smoothstep(.45,.9,age);k=z*z*mix(3.4,1.25,smoothstep(.12,.6,age))*c;a=smoothstep(.015,.40,l)*mix(.55,.80,late);k*=vC.a;a*=vC.a;o=vec4(k,a);return;
	}
	else if(type==${CHIP}){ // a splinter of the hull, tumbling
		float d=-1.;for(int i=0;i<5;i++){float g=float(i)*1.2566+h1(vec2(seed*77.,float(i)))*.9;d=max(d,dot(v,vec2(cos(g),sin(g)))-.34-.42*h1(vec2(float(i),seed*53.)));}
		float w=fwidth(d)*1.2;a=smoothstep(w,-w,d);float line=smoothstep(.16,.03,abs(d+.05)),facet=.35+.65*step(0.,dot(v,vec2(cos(seed*40.),sin(seed*40.))));k=(vec3(.10,.065,.04)*facet+vec3(.62,.44,.27)*line*.7*facet+c*x)*a;k*=vC.a;a*=vC.a;o=vec4(k,a);return;
	}`;

// The mug as a real thing: a cube with a handle, foam on top and a lit sauna behind its window. When it is broken, the beer comes out
// and floats, since there is nothing here for it to fall on. Its faces are painted by Codex.
// Drawn by walking along each line of sight until it meets the shape, in the mug's own space: the cube is 1 wide, the front looks to +z.
const CUP={window:[0,.0075,.2065,.2075],hole:[.36,-.36,.42]}; // middle and half size of the window, middle of the hole
// The relief of its sides, worked out once: how far each place stands out from the wall. r: bare metal, g: with a broken screen in it, b: which shard, a: pipes
const RELIEF_F=`#version 300 es
precision highp float;in vec2 v;out vec4 o;
${NOISE}
float rag(vec2 p,vec2 c,float r){vec2 q=p-c;float a=atan(q.y,q.x);return length(q)-r*(1.+.16*sin(a*5.+c.x*40.)+.11*sin(a*11.+1.)+.09*sin(a*23.+c.y*70.));}
float plates(vec2 p,float n,float s){vec2 i=floor(p*n),f=fract(p*n);if(h1(i+vec2(s,3.))>.62){i.x=floor(i.x/2.);f.x=fract(p.x*n*.5);f.x=min(f.x,1.-f.x)*2.;f.x=min(f.x,.5);}float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y))/n;return floor(h1(i+s*7.)*3.99)/3.*smoothstep(.0,.004,e)-.25*(1.-smoothstep(.0,.004,e));}
float tube(float d,float r){return sqrt(max(0.,r*r-d*d));}
void main(){vec2 p=v*.5+.5;float metal=.020*plates(p,7.,1.)+.009*plates(p,19.,5.)*step(.45,vn(p*6.+9.)),pipe=0.;
	{float a=abs(p.y-.20-.03*step(.55,p.x)),b=abs(p.y-.255),c=abs(p.x-.80),d=abs(p.y-.83);pipe=max(max(tube(a,.017),tube(b,.012)),max(tube(c,.021)*step(.10,p.y),tube(d,.015)*step(p.x,.80)));if(pipe>0.){float cuff=step(.90,fract((c<.03?p.y:p.x)*6.));metal=max(metal*.4,pipe*1.1+.004+.006*cuff);}}
	float bent=0.,hole=min(rag(p,vec2(.29,.56),.135),min(rag(p,vec2(.63,.42),.075),rag(p,vec2(.58,.72),.045)));
	metal+=.016*(1.-smoothstep(.0,.05,hole))*(.4+vn(p*60.));metal=mix(metal,-.155,smoothstep(.003,-.003,hole));
	// the screen: shards at different depths, leaning each its own way, and some have fallen out
	vec2 q=(p-.5)/.86+.5,g=q*4.4,i=floor(g);float f1=9.,f2=9.;vec2 id=vec2(0),to=vec2(0);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 c=i+vec2(x,y),w=c+.12+.76*vec2(h1(c+3.),h1(c+31.))-g;float d=length(w);if(d<f1){f2=f1;f1=d;id=c;to=w;}else if(d<f2)f2=d;}
	float k=h1(id+57.),away=length((id+.5)/4.4-.5),rough=smoothstep(.16,.52,away),gone=step(.60,k)*step(.40,away),edge=(f2-f1)*.5/4.4*.86,shard=-.040-.045*rough*(h1(id+11.)-.35)+dot(to,vec2(h1(id+5.),h1(id+7.))-.5)*mix(.018,.055,rough);shard=mix(min(shard,-.052)-.030*rough,shard,smoothstep(.0008,mix(.0022,.0050,rough),edge));shard=mix(shard,-.155,gone*smoothstep(.0,.006,edge));
	float in_=min(min(q.x,1.-q.x),min(q.y,1.-q.y)),frame=.006+.024*plates(p,13.,2.);frame=max(frame,.022*step(.90,vn(p*17.)));in_+=.020*(vn(p*22.)-.45)*step(.55,vn(p*5.+4.)); // here and there the frame has been bitten too
	o=vec4(metal,mix(frame,shard,smoothstep(.0,.006,in_)),h1(id+77.),step(.0001,pipe));}`;
const MUG_V=`#version 300 es
uniform mat4 uView;uniform vec4 uProj;uniform vec3 uC,uCam;uniform float uS,uReach;out vec3 vP;
void main(){
	vec2 k=vec2(gl_VertexID==1||gl_VertexID==2||gl_VertexID==4?1.:-1.,gl_VertexID==2||gl_VertexID==4||gl_VertexID==5?1.:-1.);
	vec4 c=uView*vec4(uC,1.);float d=length(c.xyz),R=uReach*uS;vec3 p;
	if(d<R*1.04){p=vec3(k/uProj.xy*2.,-2.);gl_Position=vec4(k,min(.9999,(max(.3,-c.z)*-uProj.z+uProj.w)/max(.3,-c.z)),1.);}
	else{vec3 f=c.xyz/d,r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);p=c.xyz+(r*k.x+u*k.y)*R*d/sqrt(d*d-R*R);if(p.z>-.05)p*=1.;gl_Position=vec4(p.xy*uProj.xy,p.z*uProj.z+uProj.w,-p.z);}
	vP=uCam+transpose(mat3(uView))*p;
}`;
const MUG_F=`#version 300 es
precision highp float;in vec3 vP;out vec4 o;uniform mat4 uView;uniform vec4 uProj;
uniform sampler2D uFront,uSide,uFoam,uRoom,uPicA,uPicB,uRelief;uniform float uDemo,uLit;uniform vec3 uC,uX,uY,uZ,uCam,uSunAt,uSunInk;uniform float uS,uReach,uPix,uTime,uAmb,uAlpha,uFog,uGlow,uBroken;uniform vec4 uL[8];uniform vec3 uLc[8];uniform vec4 uDrop[7];
${NOISE}
${SHAPE_LIGHT}
${MARKS}
const vec4 WIN=vec4(${CUP.window.map(x=>x.toFixed(4)).join(",")});const vec3 HOLE=vec3(${CUP.hole.map(x=>x.toFixed(3)).join(",")});
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cut(vec2 p,vec2 b,float c){p=abs(p)-b;return max(max(p.x,p.y),(p.x+p.y+c)*.7071);} // a rectangle with its corners cut off
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float torn(vec3 p){vec3 q=p-HOLE;float g=atan(q.y,q.x+q.z*.7);return length(q*vec3(1.,.95,1.))-.30-.045*sin(g*5.+1.)-.028*sin(g*11.+q.z*9.)-.018*sin(g*23.);}
float foam(vec3 p){vec3 q=p-vec3(0.,.525,0.);float s=p.x+p.z,b=.5*sin(p.x*21.+1.)*sin(p.z*19.)+.3*sin(p.x*37.+p.z*11.)*sin(p.z*41.+2.)+.2*sin(p.x*9.-p.z*7.+uTime*.3),e=.5*sin(s*13.)+.3*sin(s*29.+2.)+.2*sin(s*47.);q.y+=.018*e*step(q.y,0.);return (box(q,vec3(.512,.060+.014*b,.512),.05)-.006*sin(p.x*52.)*sin(p.y*50.+p.x*9.)*sin(p.z*55.))*.75;}
float liquid(vec3 p){float d=9.;for(int i=0;i<7;i++){if(uDrop[i].w<=0.)continue;vec3 q=p-uDrop[i].xyz;d=smin(d,length(q)-uDrop[i].w,.09);}return d+.008*sin(p.x*17.+uTime*1.7)*sin(p.y*15.-uTime*1.3)*sin(p.z*16.+uTime);}
// how far it is to the nearest part, and which: 0 body, 1 room, 2 foam, 3 handle, 4 insides, 5 beer
bool wetRay=false;float fine=0.;
// Each side reads the relief turned another way, so that no two look alike. axis: 0 x, 1 y, 2 z
vec2 place(vec3 p,int axis){return axis==0?(p.x>0.?vec2(.5-p.z,.5-p.y):vec2(p.z+.5,p.y+.5)):axis==1?vec2(p.z+.5,p.x+.5):vec2(p.x+.5,.5-p.y);}
vec4 relief(vec3 p,int axis){return textureLod(uRelief,place(p,axis),fine);}
float out_(vec3 p,int axis){if(axis==1&&p.y>0.||axis==2&&p.z>0.)return 0.;vec4 r=relief(p,axis);return mix(r.r,r.g,uDemo);}
float body(vec3 p){float b=box(p,vec3(.5),.018);if(b>.075)return b-.035;vec3 a=abs(p)-.5;float d=max(a.x,max(a.y,a.z));if(d<-.17)return d;d=-9.;if(a.x>-.17)d=max(d,a.x-out_(p,0));if(a.y>-.17)d=max(d,a.y-out_(p,1));if(a.z>-.17)d=max(d,a.z-out_(p,2));return min(max(d,b-.034)*.92,.04);}
vec2 shape(vec3 p){
	vec2 h=vec2(body(p),0.);
	if(p.z>.2){float w=box(p-vec3(WIN.xy,.5),vec3(WIN.zw,.17),.0);if(-w>h.x)h=vec2(-w,1.);}
	if(uBroken>.5&&dot(p-HOLE,p-HOLE)<.26){float t=-torn(p);if(t>h.x)h=vec2(t*.72,4.);}
	float f=p.y<.39?.42-p.y:foam(p);if(f<h.x)h=vec2(f,2.);
	if(p.x>.36){vec2 q=p.xy-vec2(.52,.01);float ring=max(cut(q,vec2(.36,.36),.15),-cut(q,vec2(.225,.225),.09)),k=max(ring,abs(p.z)-.075);k=max(k,.47-p.x);k=min(k,min(box(p-vec3(.51,.30,0.),vec3(.022,.095,.105),.01),box(p-vec3(.51,-.28,0.),vec3(.022,.095,.105),.01)));if(k<h.x)h=vec2(k,3.);}
	else h.x=min(h.x,max(.12,.45-p.x));
	if(wetRay){float b=liquid(p);if(b<h.x)h=vec2(b*.85,5.);}
	return h;
}
float lod(float size,float far,float lean){return log2(max(1.,size*far*uPix/max(.25,lean)))-.35;}
void main(){
	mat3 m=mat3(uX,uY,uZ);vec3 eye=(uCam-uC)*m/uS,dir=normalize((vP-uCam)*m);
	float b=dot(eye,dir),q=b*b-dot(eye,eye)+uReach*uReach;if(q<0.)discard;
	// only the stretch of the line that can meet something: a box round the mug, and a ball round the beer
	vec3 iv=1./(dir+vec3(1e-6)),a0=(vec3(-.54,-.54,-.54)-eye)*iv,a1=(vec3(.90,.62,.54)-eye)*iv,lo=min(a0,a1),hi=max(a0,a1);float t=max(max(lo.x,lo.y),lo.z),end=min(min(hi.x,hi.y),hi.z);if(end<max(t,0.)){t=1e3;end=-1.;}
	if(uBroken>.5){vec3 g=eye-HOLE-vec3(.24,-.02,.24);float B=dot(g,dir),Q=B*B-dot(g,g)+.60;if(Q>0.){Q=sqrt(Q);wetRay=true;t=min(t,-B-Q);end=max(end,-B+Q);}}
	t=max(t,.002);if(end<t)discard;float near=1e3,at=t,id=-1.;vec2 h;
	float was=t;for(int i=0;i<110;i++){fine=max(0.,log2(1024.*t*uPix));h=shape(eye+dir*t);float w=h.x/(t*uPix);if(h.x<-.002&&t>was){float a=was,z=t;for(int j=0;j<5;j++){float m=.5*(a+z);if(shape(eye+dir*m).x<0.)z=m;else a=m;}at=z;id=h.y;near=0.;break;}if(w<near){near=w;at=t;id=h.y;}if(w<.35||t>end)break;was=t;t+=min(h.x,p_max(t));}
	if(near>1.)discard;float cover=near<.35?1.:1.-(near-.35)/.65;
	vec3 p=eye+dir*at;vec2 e=vec2(max(.0012,at*uPix*.8),0.);vec2 k_=vec2(1.,-1.);vec3 n=normalize(k_.xyy*shape(p+k_.xyy*e.x).x+k_.yyx*shape(p+k_.yyx*e.x).x+k_.yxy*shape(p+k_.yxy*e.x).x+k_.xxx*shape(p+k_.xxx*e.x).x+1e-6);
	float lean=max(.05,-dot(n,dir));vec3 P=uC+m*p*uS,N=m*n,V=-(m*dir);vec3 c=vec3(0);float wet=0.,own=0.;
	if(id<.5){vec3 a=abs(n);vec2 uv;float face;vec3 A=abs(p)-.5-vec3(out_(p,0),out_(p,1),out_(p,2));int on=A.x>A.y&&A.x>A.z?0:A.y>A.z?1:2;vec4 cut_=relief(p,on);float sunk=on==2&&p.z>0.||on==1&&p.y>0.?0.:out_(p,on),wall=1.-smoothstep(.55,.80,on==0?a.x:on==1?a.y:a.z);bool carved=!(on==2&&p.z>0.);
		if(a.z>a.x&&a.z>a.y){uv=vec2(n.z>0.?p.x+.5:.5-p.x,.5-p.y);c=n.z>0.?textureLod(uFront,uv,lod(1024.,at,lean)).rgb:textureLod(uSide,uv,lod(1024.,at,lean)).rgb;}
		else{uv=a.x>a.y?vec2(n.x>0.?.5-p.z:p.z+.5,.5-p.y):p.xz+.5;c=textureLod(uSide,uv,lod(1024.,at,lean)).rgb*1.15;}
		// for a while its sides are screens, as on the cubes of old demos: the sauna on one, the bridge on the next
		if(uDemo>0.&&carved&&wall<.5){a=on==0?vec3(1,0,0):on==1?vec3(0,1,0):vec3(0,0,1);uv=on==0?vec2(p.x>0.?.5-p.z:p.z+.5,.5-p.y):on==1?p.xz+.5:vec2(.5-p.x,.5-p.y);vec2 q=(uv-.5)/.86+.5+(vec2(cut_.b,fract(cut_.b*7.3))-.5)*.014,e=min(q,1.-q);float in_=smoothstep(-.012,-.020,sunk)*uDemo;bool room=on==0?p.x<0.:on==1;vec3 pic;
			if(room)pic=textureLod(uPicB,vec2(.1667+q.x*.6667,q.y),lod(1200.,at,lean)).rgb*1.15;
			else{vec4 b=textureLod(uPicA,vec2(q.x*.6667,q.y),lod(1200.,at,lean));float r=length((q-vec2(.66,.36))*vec2(1.,1.));vec3 sky=mix(vec3(.10,.012,.010),vec3(.95,.10,.05)*(.75+.35*vn(q*24.+uTime*.2)),smoothstep(.235,.225,r))+vec3(.55,.06,.03)*exp(-max(0.,r-.23)*14.)*step(.23,r);pic=b.rgb+sky*(1.-b.a);}
			c=mix(c,pic*(.82+.34*fract(cut_.b*3.7)),in_);own=.75*in_;}
		if(carved&&cut_.a>.5&&uDemo<.5)c=mix(c,vec3(.62,.42,.26)*(.6+.5*vn(p.xy*70.+p.z*50.)),.75);
		if(carved){float into=smoothstep(-.012,-.10,sunk);c=mix(c,vec3(.30,.20,.13)*(.6+.7*vn(p.xy*55.+p.z*47.)),wall*.8);own*=1.-wall;c=mix(c,vec3(.80,.26,.07),wall*uDemo*into*.35);own+=wall*uDemo*into*.22;
			if(sunk<-.085){float hole=smoothstep(-.115,-.14,sunk),k=fract((p.y+p.x*.3)*15.+.7*sin(p.z*9.)),rib=smoothstep(.0,.25,k)*smoothstep(1.,.6,k),lamp=step(.78,h1(floor(vec2((p.x+p.z)*9.,(p.y+p.x*.3)*15.))))*rib;vec3 guts=vec3(.42,.035,.02)*(.25+.9*rib)+vec3(1.1,.13,.03)*lamp;c=mix(mix(c,vec3(.10,.03,.02),uDemo),guts,hole);own=mix(mix(own,.2,uDemo),.25+.8*lamp,hole);}}
		vec2 g=min(uv,1.-uv);float w=at*uPix;float trim=1.-smoothstep(.014,.014+w*1.5,min(g.x,g.y));c=mix(c,vec3(.80,.60,.40)*(.55+.5*vn(p.xy*90.+p.z*70.)),trim*.62);
		if(uBroken>.5){float d=torn(p);c=mix(c,vec3(.85,.64,.42)*(.5+.6*vn(p.xy*60.)),(1.-smoothstep(.0,.022,d))*.8);c*=.35+.65*smoothstep(.0,.10,d);}
	}
	else if(id<1.5){vec3 q=p-vec3(WIN.xy,.33);vec2 u=q.xy/WIN.zw*.5+.5;
		if(n.z>.6){c=textureLod(uRoom,vec2(u.x,1.-u.y),lod(1024./.415,at,lean)).rgb*mix(.13,1.,uLit);own=1.15*uLit;}
		else{float deep=clamp((.5-p.z)/.17,0.,1.),k=fract((abs(n.x)>.5?p.y:p.x)*26.);c=mix(vec3(.30,.16,.07),vec3(.86,.44,.13),deep)*(.62+.38*smoothstep(.0,.14,min(k,1.-k)));own=.12+.75*deep;c*=mix(.22,1.,uLit);own*=uLit;}
	}
	else if(id<2.5){vec2 u=p.xz+.5;c=abs(n.y)>.45?textureLod(uFoam,u*1.0,lod(512.,at,lean)).rgb:textureLod(uFoam,vec2((p.x+p.z)*.5+.5,p.y-.05),lod(512.,at,lean)).rgb;c*=.86+.3*vn(p.xz*60.);wet=.15;}
	else if(id<3.5){vec3 k=vec3(.74,.54,.35);vec2 q=p.xy-vec2(.52,.01);float ring=max(cut(q,vec2(.36,.36),.15),-cut(q,vec2(.225,.225),.09)),z=.075-abs(p.z),flat_=abs(n.z),w=at*uPix; // dark metal with worn bright edges, as painted
		float edge=max(1.-smoothstep(.010,.012+w,abs(z)*step(.5,flat_)+abs(ring)+(1.-step(.5,flat_))),(1.-smoothstep(.012,.014+w,z))*(1.-step(.5,flat_))),inner=1.-smoothstep(.004,.006+w,abs(ring+.034));
		float side_=flat_>.5?-ring/.0675:z/.075,glint=pow(max(0.,1.-abs(q.y+q.x*.6-.16)*5.),2.)+pow(max(0.,1.-abs(q.y+q.x*.6+.20)*7.),2.);
		c=k*(.27+.30*glint+.10*step(.5,h1(floor(p.xy*210.+p.z*170.)))*(1.-side_*.5));c=mix(c,k*(.75+.4*vn(p.xy*80.)),clamp(edge+inner*.45*step(.5,flat_),0.,1.));if(p.x<.535)c=mix(c,k*.42,.6);wet=.5;}
	else if(id<4.5){float r=length(p-HOLE),k=fract(p.y*15.+.7*sin(p.x*9.)),j=fract((p.x+p.z)*8.);float rib=smoothstep(.0,.25,k)*smoothstep(1.,.6,k);c=vec3(.42,.035,.02)*(.25+.9*rib)+vec3(.35,.12,.05)*(1.-smoothstep(.02,.07,abs(j-.5)));float lamp=step(.72,h1(floor(vec2((p.x+p.z)*8.,p.y*15.))))*rib;c+=vec3(1.1,.13,.03)*lamp;own=.30+.7*lamp;c*=.55+.6*vn(p.xy*70.);}
	else{float f=fbm(p.xy*7.+p.z*5.+uTime*.15),thick=lean;float head=smoothstep(.54,.62,f+.10*n.y);vec3 beer=mix(vec3(1.05,.58,.12),vec3(.62,.20,.02),pow(thick,1.4));c=mix(beer,vec3(1.,.88,.66)*(.75+.35*vn(p.xy*70.)),head);own=mix(.34,.10,head);wet=mix(1.,.2,head);}
	vec3 glow=scorch(c,P);float open=1.;{float q=0.;for(int i=1;i<4;i++){float d=.03*float(i*i);q+=(d-shape(p+n*d).x)/float(i*i);}open=clamp(1.-q*4.5,.35,1.);}vec3 shine,lit=shade(P,N,V,open,1.,1.,wet,shine);
	vec3 s=normalize(uSunAt-P);float rim=pow(1.-lean,3.);
	float hot=smoothstep(.12,.5,c.r-max(c.g*1.25,c.b*1.7))*smoothstep(.45,.9,c.r);
	lit*=1.25;
	vec3 k=c*c*(1.1-.1*c)*lit*1.15+c*hot*uGlow*.8+c*c*own*(.35+.75*uGlow)+shine*.8+glow+uSunInk*rim*(.30+.5*max(0.,dot(N,s)+.3));
	if(id>4.5)k+=vec3(1.,.86,.6)*pow(max(0.,dot(reflect(dir,n),normalize(vec3(-.4,.7,.6)))),30.)*wet*(.25+uAmb);
	k=mix(k,vec3(.035,.007,.005),uFog*(id<1.5&&id>.5?.35:1.));o=vec4(k,1.)*cover*uAlpha;{float z=max(.05,-dot(vec3(uView[0].z,uView[1].z,uView[2].z),P-uCam));gl_FragDepth=clamp(.5+.5*(uProj.w/z-uProj.z),0.,1.);}
}`.replace("p_max(t)",".25");
// Where the beer is: it wells out of the hole, lets go and drifts away, each drop its own way
function drops(t){const out=new Float32Array(28);for(let i=0;i<7;i++){const life=7.5,x=((t/life+i/7)%1+1)%1,id=Math.floor(t/life+i/7),a=rnd(id,i,91)*6.283,b=rnd(id,i,92),v=[.45+.35*Math.cos(a),-.10+.45*Math.sin(a)+.15*b,.42+.4*b],far=x*(.25+.55*x);
	out.set([CUP.hole[0]+.04+v[0]*far,CUP.hole[1]+.06+v[1]*far,CUP.hole[2]-.02+v[2]*far,(.055+.06*rnd(id,i,93))*ease(x*5)*(1-ease((x-.86)/.14))],i*4)}return out}

// The coffee ship as a real thing: a saucer with a cup of coffee for a bridge, two engines on legs. Its surfaces are painted by Codex,
// flat and without light; the light, the shade and the shadows are made here. Drawn like the mug (mug.js), by walking along each line of
// sight, in the ship's own space: the saucer has radius 1, up is +y and the bow looks to +z.
const CRAFT={faces:["top","under","rim","wall","coffee","engine","front","back","strut"],engine:[.60,.50,-.34,-1.42],gun:[.46,.055,.86]};
const CRAFT_V=`#version 300 es
uniform mat4 uView;uniform vec4 uProj;uniform vec3 uC,uX,uY,uZ,uCam;uniform float uS;out vec3 vP;
void main(){
	// the box round the ship, as it lies on the screen: never more of the picture than that is walked through
	vec2 lo=vec2(9),hi=vec2(-9);float far=0.;bool in_=false;
	for(int i=0;i<8;i++){vec3 k=vec3((i&1)==0?-1.04:1.04,(i&2)==0?-.50:.74,(i&4)==0?-1.50:1.04),p=(uView*vec4(uC+(uX*k.x+uY*k.y+uZ*k.z)*uS,1.)).xyz;if(p.z>-.12){in_=true;continue;}vec2 q=p.xy*uProj.xy/-p.z;lo=min(lo,q);hi=max(hi,q);}
	if(in_){lo=vec2(-1);hi=vec2(1);}lo=max(lo-.004,-1.);hi=min(hi+.004,1.);if(any(greaterThanEqual(lo,hi))){gl_Position=vec4(2,2,2,1);return;}
	vec2 k=vec2(gl_VertexID==1||gl_VertexID==2||gl_VertexID==4?1.:0.,gl_VertexID==2||gl_VertexID==4||gl_VertexID==5?1.:0.),q=mix(lo,hi,k);
	float z=max(.3,-(uView*vec4(uC,1.)).z);gl_Position=vec4(q,min(.9999,(z*-uProj.z+uProj.w)/z),1.);
	vP=uCam+transpose(mat3(uView))*vec3(q/uProj.xy*2.,-2.);
}`;
const CRAFT_F=`#version 300 es
precision highp float;in vec3 vP;out vec4 o;uniform mat4 uView;uniform vec4 uProj;
uniform sampler2D uTop,uUnder,uRim,uWall,uCoffee,uEngine,uFront,uBack,uStrut,uFar;
uniform vec3 uC,uX,uY,uZ,uCam,uSunAt,uSunInk;uniform float uS,uPix,uTime,uAmb,uAlpha,uFog,uGlow,uThrust,uFine;uniform vec4 uL[8];uniform vec3 uLc[8];
${NOISE}
${SHAPE_LIGHT}
${MARKS}
const vec4 E=vec4(${CRAFT.engine.map(x=>x.toFixed(4)).join(",")}); // an engine: x, y, its front and its back
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
// how far it is to the nearest part, and which: 0 saucer, 1 cup, 2 coffee, 3 engine, 4 leg, 5 belly, 6 handle and lip
vec2 shape(vec3 p){
	float r=length(p.xz);vec2 q=vec2(r,p.y),h;
	h=vec2(smax(smax(dot(q-vec2(.965,.042),vec2(.196,.981)),dot(q-vec2(.965,-.045),vec2(.273,-.962)),.03),r-1.,.035),0.);
	if(p.y<.0){float b=smax(smax(dot(q-vec2(.60,-.13),vec2(.86,-.51)),dot(q-vec2(.50,-.30),vec2(.421,-.907)),.05),-p.y-.45,.05);if(b<h.x)h=vec2(b,5.);}
	if(p.z>-.60){ // the cup
		float o=dot(q-vec2(.355,.14),vec2(.984,.179)),lip=abs(o+.017)-.017,c=max(max(o,p.y-.425),.10-p.y),wall=length(max(vec2(lip,abs(p.y-.30)-.165),0.))+min(max(lip,abs(p.y-.30)-.165),0.)-.006,foot=max(r-.41,abs(p.y-.13)-.05);
		if(c<h.x)h=vec2(c,o>-.036?1.:2.);if(wall<h.x)h=vec2(wall,p.y>.455?6.:1.);if(foot<h.x)h=vec2(foot-.004,6.);
		vec2 g=vec2(length((p.xy-vec2(.385,.305))*vec2(1.,.92))-.112,p.z);float t=max(length(g)-.034,.30-p.x);if(t<h.x)h=vec2(t,6.);
	}
	if(p.z<-.05){ // the engines and their legs, both sides at once
		vec3 e=vec3(abs(p.x)-E.x,p.y-E.y,p.z);float s=(E.z-e.z)/(E.z-E.w),ring=1.-smoothstep(.165,.18,s),R=mix(.158,.150,s)+ring*(.012+.10*s)+.012*(step(abs(s-.24),.018)+step(abs(s-.80),.018)),a=length(e.xy);
		float d=max(a-R,max(e.z-E.z,E.w-e.z));d=max(d,-max(a-.128+.35*(E.z-e.z),E.z-.045-e.z));d=max(d,-max(a-.115,e.z-E.w-.03));d*=.92;if(d<h.x)h=vec2(d,3.);
		vec2 A=vec2(.27,.0),B=vec2(.575,.42),k=normalize(B-A);vec3 l=vec3(dot(vec2(abs(p.x),p.y)-(A+B)*.5,k),dot(vec2(abs(p.x),p.y)-(A+B)*.5,vec2(-k.y,k.x)),p.z+.76+.10*(p.y));
		float w=box(l,vec3(.26,.034,.115),.012);if(w<h.x)h=vec2(w,4.);
	}
	return h;
}
float lod(float size,float far,float lean){return log2(max(1.,size*far*uPix/max(.22,lean)))-.45;}
float shadow(vec3 p,vec3 d,float far){float t=.03,k=1.;for(int i=0;i<11;i++){float h=shape(p+d*t).x;k=min(k,.5+.5*h/(.045*t+.004));if(k<=0.||t>far)break;t+=clamp(h,.03,.24);}k=clamp(k,0.,1.);return k*k*(3.-2.*k);}
void main(){
	mat3 m=mat3(uX,uY,uZ);vec3 eye=(uCam-uC)*m/uS,dir=normalize((vP-uCam)*m);
	vec3 iv=1./(dir+vec3(1e-6)),a0=(vec3(-1.03,-.48,-1.47)-eye)*iv,a1=(vec3(1.03,.71,1.03)-eye)*iv,lo=min(a0,a1),hi=max(a0,a1);float t=max(max(max(lo.x,lo.y),lo.z),.002),end=min(min(hi.x,hi.y),hi.z);if(end<t)discard;
	{float f=texelFetch(uFar,ivec2(gl_FragCoord.xy)>>3,0).r;if(f>1e3)discard;t=max(t,f);}
	float near=1e3,at=t,id=-1.;vec2 h;
	for(int i=0;i<64;i++){h=shape(eye+dir*t);float w=h.x/(t*uPix);if(w<near){near=w;at=t;id=h.y;}if(w<.35||t>end)break;t+=min(h.x*.96,.4);}
	if(near>1.)discard;float cover=near<.35?1.:1.-(near-.35)/.65;
	vec3 p=eye+dir*at;vec2 e=vec2(max(.0011,at*uPix*.75),0.);vec3 n=normalize(vec3(shape(p+e.xyy).x-shape(p-e.xyy).x,shape(p+e.yxy).x-shape(p-e.yxy).x,shape(p+e.yyx).x-shape(p-e.yyx).x)+1e-6);
	float lean=max(.05,-dot(n,dir)),r=length(p.xz),turn=atan(p.x,p.z)/6.2831853+.5;vec3 P=uC+m*p*uS,N=m*n,V=-(m*dir),c=vec3(0);float wet=.10,own=0.;
	if(id<.5||id>4.5&&id<5.5){
		if(abs(n.y)<.62&&r>.95&&p.y>-.06){c=textureLod(uRim,vec2(fract(turn*2.),clamp(.5-p.y/.105,0.02,.98)),lod(1400.,at,lean)).rgb;}
		else if(n.y>0.)c=textureLod(uTop,vec2(p.x,-p.z)*.5+.5,lod(1024.,at,lean)).rgb;
		else{float R=p.y>-.135?r:.62*(1.-clamp(((.60-r)+(-p.y-.13))/.92,0.,1.));c=textureLod(uUnder,p.xz/max(r,1e-3)*R*.5+.5,lod(1024.,at,lean)).rgb;}
	}
	else if(id<1.5){float in_=step(dot(n.xz,p.xz),0.);c=in_>.5?vec3(.62,.46,.30)*(.7+.4*vn(p.xy*60.)):textureLod(uWall,vec2(fract(turn+.5),clamp(1.-(p.y-.145)/.325,.01,.99)),lod(1100.,at,lean)).rgb;wet=.30;}
	else if(id<2.5){vec2 u=p.xz/.31;float s=.03*sin(length(u-vec2(.3,.1))*17.-uTime*2.2);c=textureLod(uCoffee,u*(.5+s*.2)+.5,lod(1600.,at,lean)).rgb;N=normalize(N+m*vec3(s*2.,0.,s*1.4));wet=1.3;}
	else if(id<3.5){float s=(E.z-p.z)/(E.z-E.w),side=sign(p.x);vec2 q=vec2((p.x*side-E.x)*side,p.y-E.y);
		if(n.z>.55&&s<.12){c=textureLod(uFront,q*vec2(1.,-1.)/.27+.5,lod(2600.,at,lean)).rgb;own=(.55+1.1*uThrust)*smoothstep(.145,.02,length(q));}
		else if(n.z<-.55&&s>.9){float a=length(q);c=textureLod(uFront,q/.235+.5,lod(2600.,at,lean)).rgb;own=(.7+1.6*uThrust)*smoothstep(.125,.0,a);c=mix(textureLod(uBack,q/.30+.5,lod(2600.,at,lean)).rgb,c,smoothstep(.118,.112,a));}
		else{c=textureLod(uEngine,vec2(clamp(s,.005,.995),fract(atan(q.x,q.y)/6.2831853+.5)),lod(1500.,at,lean)).rgb;own=.10*uThrust*step(s,.18);}
		wet=.35;}
	else if(id<4.5){vec2 A=vec2(.27,.0),k=normalize(vec2(.305,.42));float v=dot(vec2(abs(p.x),p.y)-A,k)/.52,z=(p.z+.76+.10*p.y)/.23+.5;c=abs(n.z)>.6?vec3(.40,.29,.19)*(.7+.5*vn(p.xy*70.)):textureLod(uStrut,vec2(clamp(z,.02,.98),clamp(1.-v,.02,.98)),lod(1200.,at,lean)).rgb;}
	else{c=vec3(.84,.66,.44)*(.90+.14*vn(p.xy*160.+p.z*110.));c=mix(c,vec3(.10,.05,.03),.8*smoothstep(.62,.74,vn(p.xz*31.+p.y*23.))*step(.5,vn(p.xy*9.+p.z*7.)));wet=.35;}
	// Years of use: soot in broad patches, rust that has run, scraped edges. And the painted lines are grooves: they catch the light
	float pane=id>1.5&&id<2.5||id>5.5?0.:smoothstep(.80,.90,c.g)*smoothstep(.16,.30,c.g-c.b);
	if(id<.5||id>4.5||id>2.5&&id<4.5||id>.5&&id<1.5){
		float soot=fbm(p.xz*3.1+p.y*5.+7.),fine=fbm(p.xz*17.+p.y*23.),run=vn(vec2(turn*190.,p.y*3.+r*4.));
		c*=mix(1.,.60,smoothstep(.48,.76,soot+.35*(fine-.5)));c=mix(c,vec3(.30,.10,.045)*(.6+.8*fine),.42*smoothstep(.62,.84,run*.55+soot*.55)*step(.2,c.g));c*=.80+.40*fine;
		float g=dot(c,vec3(.3,.6,.1)),k=.0022/max(at*uPix,1e-4);vec3 gx=dFdx(P),gy=dFdy(P);float da=dFdx(g),db=dFdy(g);vec3 G=(cross(gy,N)*da+cross(N,gx)*db)/max(abs(dot(gx,cross(gy,N))),1e-7);float L=length(G);if(near<.35&&L>0.)N=normalize(N-G/L*min(L*uS*.010,.45)*clamp(k,0.,1.));
	}
	// where the shape leaves little room it is darker, and what stands in the light throws a shadow
	float open=1.;{float s=0.;for(int i=1;i<4;i++){float d=.035*float(i*i)*.62;s+=(d-shape(p+n*d).x)/float(i*i);}open=clamp(1.-s*5.2,.18,1.);}
	float key=1.,sunny=1.;if(uFine>.5){vec3 q=p+n*.012;if(dot(N,uKey)>0.)key=shadow(q,uKey*m,1.4);vec3 s=normalize(uSunAt-P);if(dot(N,s)>.12&&uSunK>.3)sunny=shadow(q,s*m,1.4);}
	vec3 glow=scorch(c,P),shine,lit=shade(P,N,V,open,key,sunny,wet,shine);
	float hot=smoothstep(.12,.5,c.r-max(c.g*1.25,c.b*1.7))*smoothstep(.45,.9,c.r);if(id<3.5&&id>2.5&&own<.01)hot*=.25;
	vec3 k=c*c*(1.1-.1*c)*lit*1.15+pane*vec3(1.5,.62,.13)*(.25+.75*uGlow)*(.75+.25*vn(floor(p.xz*40.)+3.))+c*hot*uGlow*.85+c*c*own*(.4+uGlow)*1.6+shine*(.35+.65*dot(c,vec3(.3,.6,.1)))+glow;
	k=mix(k,vec3(.035,.007,.005),uFog);o=vec4(k,1.)*cover*uAlpha;{float z=max(.05,-dot(vec3(uView[0].z,uView[1].z,uView[2].z),P-uCam));gl_FragDepth=clamp(.5+.5*(uProj.w/z-uProj.z),0.,1.);}
}`;
// The scout: one dot walks ahead for 8 x 8 of them, as far as none of them can have met the ship yet. 0: not known, 1e4: nothing there
const SCOUT=(F,uses="")=>{const i=F.indexOf("void main(){"),box=F.match(/\n\tvec3 iv=[^\n]*discard;\n/)[0];return F.slice(0,i)+`uniform vec4 uPane;
void main(){vec2 q=(gl_FragCoord.xy*8.-uPane.xy)/uPane.zw*2.-1.;vec3 far=uCam+transpose(mat3(uView))*vec3(q/uProj.xy*2.,-2.);mat3 m=mat3(uX,uY,uZ);vec3 eye=(uCam-uC)*m/uS,dir=normalize((far-uCam)*m);${box}	${uses}
	float wide=uPix*6.2;for(int i=0;i<56;i++){float h=shape(eye+dir*t).x-t*wide;if(h<t*uPix*.5)break;t+=min(h*.96,.5);if(t>end+t*wide){o=vec4(1e4);return;}}
	o=vec4(max(0.,t*.997-.002));}`};
// Where the ship is and which way it looks. to: the way the bow points; bank: how much it leans; w: how wide it is with its engines
function CRAFT_POSE(at,w,{to=[0,0,-1],up=[0,1,0],bank=0,...o}={},cam){
	const Z=norm(to);let X=norm(cross(up,Z)),Y=cross(Z,X);const c=Math.cos(bank),n=Math.sin(bank);[X,Y]=[add(mul(X,c),Y,n),add(mul(Y,c),X,-n)];const side=w*.44;
	const local=(x,y,z)=>add(add(add(at,X,x*side),Y,y*side),Z,z*side);
	return{craft:true,is:"craft",i:{w:1000,h:600},w,h:w*.6,side,at,X,Y,Z,R:mul(cam.r,w),U:mul(cam.u,w*.6),d:cam.depth(at),amb:.6,...o,local,gun:i=>local((i?1:-1)*CRAFT.gun[0],CRAFT.gun[1],CRAFT.gun[2]),engine:i=>local((i?1:-1)*CRAFT.engine[0],CRAFT.engine[1],CRAFT.engine[3])};
}
// A place on its skin, always the same for the same id, on the side that looks towards `eye`
function CRAFT_AIM(s,id,eye){let p,n;for(let i=0;i<12;i++){const k=rnd(id,i,61),a=rnd(id,i,62)*6.283,r=rnd(id,i,63),c=Math.cos(a),q=Math.sin(a);
	if(k<.45){r;const R=.48+.44*r;p=[c*R,.235-.2*R,q*R];n=[.19*c,.98,.19*q]}
	else if(k<.68){p=[c,0,q];n=[c,0,q]}
	else if(k<.84){p=[c*.33,.30,q*.33];n=[c*.98,.18,q*.98]}
	else{const x=r<.5?-1:1,E=CRAFT.engine;p=[x*E[0]+c*.16,E[1]+q*.16,mix(E[2]-.1,E[3]+.1,rnd(id,i,64))];n=[c,q,0]}
	const P=s.local(...p),N=add(add(mul(s.X,n[0]),s.Y,n[1]),s.Z,n[2]);if(dot(N,norm(sub(eye,P)))>.18)return{at:P,n:N}}return{at:s.local(...p),n:s.Y}}

// The sauna bird as a real thing: a log cabin for a head, a long neck, the stove in the middle, two engines, and wings of birch leaves that
// hang from the guns. Surfaces painted by Codex (parts/hawk-*, wing.py), drawn like the coffee ship (ship.js): walked through along each
// line of sight, in its own space. The muzzles are about 1 out from the middle, up is +y and the bow looks to +z.
const HAWK={faces:["front","logs","roof","necktop","neckside","gun","basket","stones","top","under","pod","engine","keel","wing"],A:[.38,.03,.03],B:[1.0,-.40,.24],S:[.27,.02],engine:[.145,-.055,-.88],stove:[0,.27,-.16]};
{const e1=norm(sub(HAWK.B,HAWK.A)),b=[0,-.40,-.92],e2=norm(add(b,e1,-dot(b,e1)));Object.assign(HAWK,{L:Math.hypot(...sub(HAWK.B,HAWK.A)),e1,e2,n:cross(e1,e2)})}
const HAWK_UNITS=Object.fromEntries(HAWK.faces.map((n,i)=>["u"+n[0].toUpperCase()+n.slice(1),i]));
// how low and how high it reaches with its wings like that
const HAWK_LOW=f=>{let lo=-.33,hi=.40;for(const a of[-.08,1.12])for(const b of[-.34,.75])for(const h of[-.34,.08]){const q=add(add(add(HAWK.A,HAWK.e1,a*HAWK.L),HAWK.e2,b*HAWK.L),HAWK.n,h*HAWK.L),y=HAWK.S[1]+(q[0]-HAWK.S[0])*Math.sin(f)+(q[1]-HAWK.S[1])*Math.cos(f);lo=Math.min(lo,y);hi=Math.max(hi,y)}return[lo-.02,hi+.02]};
const HAWK_V=CRAFT_V.replace("(i&1)==0?-1.04:1.04","(i&1)==0?-1.22:1.22").replace("(i&2)==0?-.50:.74","(i&2)==0?uLow.x:uLow.y").replace("(i&4)==0?-1.50:1.04","(i&4)==0?-.98:1.22").replace("uniform float uS;","uniform float uS;uniform vec2 uLow;");
const HAWK_F=(()=>{const v=a=>`vec3(${a.map(x=>x.toFixed(5)).join(",")})`,f=x=>x.toFixed(5);return`#version 300 es
precision highp float;precision highp sampler3D;in vec3 vP;out vec4 o;uniform mat4 uView;uniform vec4 uProj;uniform sampler3D uField;
uniform sampler2D uFront,uLogs,uRoof,uNecktop,uNeckside,uGun,uBasket,uStones,uTop,uUnder,uPod,uEngine,uKeel,uWing,uFar;
uniform vec3 uC,uX,uY,uZ,uCam,uSunAt,uSunInk;uniform float uS,uPix,uTime,uAmb,uAlpha,uFog,uGlow,uThrust,uFine,uHeat,uVeil;uniform vec2 uFlap,uLow;uniform vec4 uL[8];uniform vec3 uLc[8];
${NOISE}
${SHAPE_LIGHT}
${MARKS}
const vec3 A=${v(HAWK.A)},E1=${v(HAWK.e1)},E2=${v(HAWK.e2)},E3=${v(HAWK.n)};const vec2 S=vec2(${HAWK.S.map(f).join(",")});const float L=${f(HAWK.L)};
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
vec3 lift(vec3 q){vec2 d=q.xy-S;return vec3(S+vec2(d.x*uFlap.x+d.y*uFlap.y,-d.x*uFlap.y+d.y*uFlap.x),q.z);} // the wings can be raised
vec3 along(vec3 q){vec3 d=q-A;return vec3(dot(d,E1),dot(d,E2),dot(d,E3))/L;} // on the wing: along the gun, across it, above it
vec2 onwing(vec3 w){return vec2((w.x+.08)/1.20,(w.y*.84+.28)/.90);}
float wlod=0.;bool rough=false; // rough: for shadows, without the small things
const vec3 STONE[10]=vec3[10](vec3(0.1509,0.2500,0.0467),vec3(0.0576,0.2520,0.1471),vec3(-0.0791,0.2461,0.1368),vec3(-0.1563,0.2558,0.0234),vec3(-0.1157,0.2425,-0.1076),vec3(0.0119,0.2591,-0.1575),vec3(0.1306,0.2395,-0.0889),vec3(-0.0328,0.2811,0.0572),vec3(-0.0332,0.2999,-0.0571),vec3(0.0660,0.3016,-0.0002));
// how far it is to the nearest part, and which: 0 hull, 1 stove, 2 stones, 3 bone bands, 4 neck, 5 cabin, 6 its roof, 7 keel and porch, 8 shoulders, 9 engines, 11 guns, 12 leaves
vec2 body(vec3 p){
	vec3 q=vec3(abs(p.x),p.yz);vec2 h=vec2(1e3,0.);float d;
	{vec3 c=q-vec3(0.,-.035,-.20);d=box(c,vec3(.285,.085,.33),.012);d=max(d,dot(c.xz-vec2(.285,.17),vec2(.77,.64)));d=max(d,dot(c.xz-vec2(.285,-.20),vec2(.80,-.60)));d=smax(d,dot(c.xy-vec2(.285,-.01),vec2(.64,-.77)),.02);h=vec2(d,0.);
		float g=box(q-vec3(0.,-.015,-.60),vec3(.048,.075,.15),.014);if(g<h.x)h=vec2(g,3.);
		if(!rough){float v=box(vec3(q.x,p.y-.052,mod(p.z+.60,.10)-.05),vec3(.032,.018,.022),.004);v=max(v,abs(p.z+.60)-.15);if(v<h.x)h=vec2(v,3.);}}
	{vec2 r=vec2(length(p.xz-vec2(0.,-.16)),p.y);float t=max(r.x-.30,abs(r.y-.17)-.16);
		if(t>=h.x){}else if(t>.05)h=vec2(t,1.);
		else{float a=atan(p.x,p.z+.16)/6.2831853*8.,s=smoothstep(.10,.07,abs(fract(a+.5)-.5)); // eight straps
			float w=max(max(r.x-.248,r.y-.245),.03-r.y);w=max(w,-max(r.x-.232,.205-r.y));if(w<h.x)h=vec2(w,1.);
			float b=max(abs(r.x-.255)-.012-.002*s,min(abs(r.y-.078)-.040,min(abs(r.y-.243)-.009,max(abs(r.y-.14)-.11,(.5-s)*.05))));b*=.9;if(b<h.x)h=vec2(b,3.);
			if(rough){float e=length((p-vec3(0.,.235,-.16))*vec3(1.,2.4,1.))*.5-.115;if(e<h.x)h=vec2(e,2.);}else if(p.y>.15&&r.x<.25)for(float i=0.;i<10.;i++){vec3 k=p-vec3(0.,0.,-.16)-STONE[int(i)];float e=length(k*vec3(1.,1.25,1.))-(i<6.5?.074:.072);if(e*.74>h.x)continue;if(e<.02)e+=.020*(vn(k.xy*26.+i*7.)+vn(k.zy*29.+i*3.)-1.)+.006*(vn(k.xz*80.)-.5);e*=.74;if(e<h.x)h=vec2(e,2.);}}}
	{float s=clamp((p.z-.06)/.66,0.,1.),W=mix(.140,.088,s)+.045*smoothstep(.80,1.,s),H=mix(.082,.062,s),y=p.y-mix(-.005,-.075,s);float rib=.013*step(abs(p.z-.17),.022)+.013*step(abs(p.z-.60),.022)+.007*step(abs(p.z-.385),.014);
		d=max(max(abs(y)-H-rib,abs(p.z-.39)-.33),(q.x-W-rib+.55*max(y,0.)+.35*max(-y,0.))*.86)*.94;if(d<h.x)h=vec2(d,rib>0.?3.:4.);
		float v=max(box(vec3(q.x,y-H,mod(p.z-.06,.0943)-.047),vec3(.030,.012,.030),.004),abs(p.z-.385)-.19);if(v<h.x)h=vec2(v,3.);}
	{vec3 c=vec3(q.x,p.y+.10,p.z-.89);float t=box(c,vec3(.30,.235,.32),0.);
		if(t>=h.x){}else if(t>.04)h=vec2(t,5.);
		else{float f=clamp((p.z-.62)/.48,0.,1.),W=mix(.130,.200,f),E=mix(.185,.290,f*f*.6+f*.4),x=q.x/E,roof=(p.y-mix(.075,.122,f)+(.150*x-.052*x*x)*mix(.95,1.12,f))*.82;
			d=max(max((q.x-W)*.97,roof+.01),max(-.172-p.y,abs(p.z-.85)-.17));if(d<h.x)h=vec2(d,5.);
			float tip=1.075+.075*(1.-x);d=max(abs(roof)-.011,max((q.x-E)*.95,max(p.z-tip,.61-p.z)));if(d<h.x)h=vec2(d,6.);
			d=max(max(q.x-.017,abs(roof-.012)-.012),max(p.z-1.165,.60-p.z));if(d<h.x)h=vec2(d,3.);
			float bow=dot(vec2(q.x,p.z)-vec2(0.,1.185),vec2(.66,.75)),deck=max(max(abs(p.y+.180)-.012,q.x-W-.028),max(bow,.63-p.z));if(deck<h.x)h=vec2(deck,7.);
			float k=(-.19-p.y);d=max(max(q.x-W-.006+1.05*k,bow+.045+.75*k),max(-k,k-.125));d=max(d,(.66+k*.8)-p.z)*.72;if(d<h.x)h=vec2(d,7.);
			// the railing on the porch
			if(p.z>.96&&!rough){vec2 u=vec2(q.x,p.z)-vec2(.212,1.000);const vec2 K=vec2(-.75,.66);float along_=clamp(dot(u,K),0.,.20);vec2 e=u-K*along_;float r1=length(vec2(length(e),p.y+.105))-.0055,r2=length(vec2(length(e),p.y+.135))-.004,po=max(length(vec2(length(e),mod(along_+.02,.04)-.02))-.0045,abs(p.y+.137)-.034);d=min(min(r1,r2),po);d=max(d,.052-q.x);if(d<h.x)h=vec2(d,3.);}}}
	{vec3 e=vec3(q.x-.145,p.y+.055,p.z);float a=length(e.xy),s=(-.40-p.z)/.48,R=.118+.010*smoothstep(.30,.34,s)+.012*smoothstep(.86,.88,s)+.005*step(abs(fract(s*16.)-.5),.2)*step(.32,s)*step(s,.60);
		d=max(a-R,max(p.z+.38,-.88-p.z));d=max(d,-max(a-.104,p.z+.85));d*=.9;if(d<h.x)h=vec2(d,9.);}
	d=box(q-vec3(.215,-.045,.055),vec3(.075,.052,.085),.012);d=max(d,dot(q.zy-vec2(.14,-.01),vec2(.80,.60)));if(d<h.x)h=vec2(d,8.);
	return h;
}
vec2 wings(vec3 w,vec2 h){float d;
	{vec3 c=w-vec3(.375,.035,-.075);float t=box(c,vec3(.15,.13,.19),0.);
		if(t>=h.x){}else if(t<.03){c.xy=vec2(c.x*.906-c.y*.423,c.x*.423+c.y*.906);d=box(c,vec3(.105,.062,.155),.012);d=smax(d,dot(abs(c.yz)*vec2(sign(c.y),1.)-vec2(.02,.155),vec2(.70,.71)),.01);d=smax(d,dot(vec2(abs(c.x),c.y)-vec2(.085,.062),vec2(.72,.69)),.01);if(d<h.x)h=vec2(d,8.);}
		else h=vec2(t,8.);
		vec3 l=along(w);t=box(l-vec3(.52,.205,-.13),vec3(.62,.60,.20),0.)*L;
		if(t>=h.x){}else if(t>.02)h=vec2(t,12.);
		else{ // the gun
			float s=l.x,a=length(l.yz-vec2(0.,.030)),R=mix(.058,.042,s)+.010*(1.-smoothstep(.20,.215,s))+.007*(step(abs(s-.265),.018)+step(abs(s-.375),.014)+step(abs(s-.60),.018)+step(abs(s-.745),.014)+step(abs(s-.95),.022));
			if(s<.21)R+=.004*sin(atan(l.y,l.z-.030)*7.);d=max(a-R,max(-.02-s,s-1.02));d=max(d,-max(a-.031,.985-s));d*=L*.88;if(d<h.x)h=vec2(d,11.);
			// the leaves
			float bend=.52*l.y*l.y+.03*sin(l.x*5.),n=l.z+bend;vec2 u=onwing(l);
			if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.&&abs(n)<.12){float k=textureLod(uWing,u,wlod).a;if(k<.40)d=max(abs(n)-.004,(.40-k)*.375+.002)*L*.8;else{float up=(k-.42)*.062;d=max(n-up,-n-.004+up*.35)*L*.76;}if(d<h.x)h=vec2(d,12.);}
			else{d=max(t,abs(n)*L*.6-.05);d=max(d,.012);if(d<h.x)h=vec2(d,12.);}}}
	return h;
}
// The same, worked out beforehand into a block of 320 layers (see HAWK_BAKE): coarse, but it costs next to nothing. The body has 224 of them, a wing the rest
const vec3 B0=vec3(0.,-.36,-.94),B1=vec3(.37,.42,1.24),W0=vec3(.20,-.95,-.90),W1=vec3(1.24,.26,.52);
vec2 both(vec3 p){vec3 q=vec3(abs(p.x),p.yz),a=clamp(q,B0,B1),u=(a-B0)/(B1-B0),w=lift(q),b=clamp(w,W0,W1),v=(b-W0)/(W1-W0);
	return vec2(textureLod(uField,vec3(u.xy,(.5+u.z*223.)/320.),0.).r+length(q-a),textureLod(uField,vec3(v.xy,(224.5+v.z*95.)/320.),0.).r+length(w-b));}
float soft(vec3 p){vec2 b=both(p);return min(b.x,b.y-.005);}
// exact, but only for the part that is close by
vec2 shape(vec3 p){vec2 b=both(p),h=b.x>.045?vec2(b.x-.016,0.):body(p);if(b.y>.045)return vec2(min(h.x,b.y-.016),h.y);return wings(lift(vec3(abs(p.x),p.yz)),h);}
float lod(float size,float far,float lean){return log2(max(1.,size*far*uPix/max(.22,lean)))-.45;}
float shadow(vec3 p,vec3 d,float far){float t=.02,k=1.;for(int i=0;i<12;i++){float h=soft(p+d*t);k=min(k,.5+.5*h/(.045*t+.004));if(k<=0.||t>far)break;t+=clamp(h,.024,.30);}k=clamp(k,0.,1.);return k*k*(3.-2.*k);}
void main(){
	mat3 m=mat3(uX,uY,uZ);vec3 eye=(uCam-uC)*m/uS,dir=normalize((vP-uCam)*m);
	vec3 iv=1./(dir+vec3(1e-6)),a0=(vec3(-1.21,uLow.x,-.90)-eye)*iv,a1=(vec3(1.21,uLow.y,1.19)-eye)*iv,lo=min(a0,a1),hi=max(a0,a1);float t=max(max(max(lo.x,lo.y),lo.z),.002),end=min(min(hi.x,hi.y),hi.z);if(end<t)discard;
	{float f=texelFetch(uFar,ivec2(gl_FragCoord.xy)>>3,0).r;if(f>1e3)discard;t=max(t,f);}
	wlod=clamp(log2(max(1.,${f(2048/1.2/HAWK.L)}*t*uPix))-.6,0.,6.);
	float near=1e3,at=t,id=-1.;vec2 h;
	for(int i=0;i<88;i++){h=shape(eye+dir*t);float w=h.x/(t*uPix);if(w<near){near=w;at=t;id=h.y;}if(w<.35||t>end)break;t+=min(h.x*.96,.4);}
	if(near>1.)discard;float cover=near<.35?1.:1.-(near-.35)/.65;
	vec3 p=eye+dir*at;vec2 e=vec2(max(.0011,at*uPix*.75),0.);vec3 n=vec3(1e-6);bool feather=id>10.5||id>7.5&&id<8.5&&abs(p.x)>.29;for(int i=0;i<4;i++){vec3 k=vec3(i==0||i==3?1.:-1.,i==2||i==3?1.:-1.,i==1||i==3?1.:-1.),g=p+k*e.x*.7;n+=k*(feather?wings(lift(vec3(abs(g.x),g.yz)),vec2(1e3,0.)).x:body(g).x);}n=normalize(n);
	float lean=max(.05,-dot(n,dir)),side=sign(p.x);vec3 P=uC+m*p*uS,N=m*n,V=-(m*dir),c=vec3(0),q=vec3(abs(p.x),p.yz);float wet=.14,own=0.,thin=0.,worn=1.;const vec3 bone=vec3(.80,.66,.46);
	if(id<.5){if(n.y>.55)c=textureLod(uTop,vec2(p.x/.60+.5,.5-(p.z+.20)/.70),lod(2400.,at,lean)).rgb;else if(n.y<-.35)c=textureLod(uUnder,vec2(p.x/.9+.5,.5+(p.z+.1)/.9),lod(1700.,at,lean)).rgb;else c=textureLod(uNeckside,vec2(fract((p.z*side+p.x*.6)/.72+.5),.6+.4*clamp((.05-p.y)/.15,.02,.98)),lod(1900.,at,lean)).rgb;}
	else if(id<1.5){float a=atan(p.x,p.z+.16)/6.2831853;c=textureLod(uBasket,vec2(fract(a),clamp(1.-(p.y-.04)/.205,.01,.99)),lod(2100.,at,lean)).rgb;own=.35*uHeat*smoothstep(.12,.20,p.y);if(p.y<.225&&length(p.xz+vec2(0.,.16))<.24)c=vec3(.8,.16,.03);}
	else if(id<2.5){vec2 u=abs(n.y)>.6?p.xz:abs(n.x)>.6?p.zy:p.xy;c=textureLod(uStones,fract(u*3.1),lod(3000.,at,lean)).rgb;c=c*1.35;own=uHeat*.55*smoothstep(.35,.7,c.r);worn=0.;wet=.25;}
	else if(id<3.5){c=bone*(.86+.22*vn(p.xz*60.+p.y*47.));float b=vn(p.xz*vec2(38.,17.)+p.y*23.);c=mix(c,vec3(.36,.20,.11),.55*smoothstep(.55,.75,b));}
	else if(id<4.5){float s=(p.z-.06)/.66,y=p.y-mix(-.005,-.075,s),W=mix(.140,.088,s);if(n.y>.5)c=textureLod(uNecktop,vec2(1.-s,.5+p.x/W*.42),lod(2200.,at,lean)).rgb;else if(n.y<-.5)c=textureLod(uUnder,vec2(.5+p.x/.5,s*.8),lod(2200.,at,lean)).rgb;else c=textureLod(uNeckside,vec2(side>0.?1.-s:s,clamp(.5-y/.16,.01,.985)*.6),lod(2200.,at,lean)).rgb;}
	else if(id<5.5){if(n.z>.6)c=textureLod(uFront,vec2(.5+p.x/.40,clamp((.128-p.y)/.300,.01,.99)),lod(4600.,at,lean)).rgb;else if(n.z<-.6)c=textureLod(uLogs,vec2(.5+p.x/.40,clamp((.0-p.y)/.175,.01,.99)),lod(4000.,at,lean)).rgb;else c=textureLod(uLogs,vec2(.5-side*(p.z-.85)/.342,clamp((.0-p.y)/.172,.01,.99)),lod(4400.,at,lean)).rgb;}
	else if(id<6.5){float s=(p.z-.61)/.52;if(abs(n.y)<.35)c=bone*.62*(.8+.3*vn(p.xz*70.));else if(n.y<0.)c=vec3(.34,.20,.12)*(.8+.5*vn(vec2(p.x*60.,p.z*9.)));else c=textureLod(uRoof,vec2(clamp(side>0.?1.-s:s,.01,.99),clamp(q.x/mix(.185,.290,s*s*.6+s*.4),.015,.985)),lod(2900.,at,lean)).rgb;}
	else if(id<7.5){if(n.y>.6)c=vec3(.62,.42,.25)*(.72+.4*vn(vec2(p.x*120.,p.z*8.)))*(.55+.45*smoothstep(.0,.12,abs(fract(p.x*34.)-.5)));else if(n.y<-.72)c=textureLod(uUnder,vec2(.5+p.x/.5,p.z),lod(2200.,at,lean)).rgb;else c=textureLod(uKeel,vec2(clamp((1.18-p.z)/.54,.01,.99),clamp((-.168-p.y)/.15,.01,.99)),lod(2900.,at,lean)).rgb;}
	else if(id<8.5){vec3 w=q.x>.29?lift(q)-vec3(.375,.035,-.075):q-vec3(.215,-.045,.055);float big=step(.29,q.x);vec3 k=n;k.x*=side;if(big>.5){w.xy=vec2(w.x*.906-w.y*.423,w.x*.423+w.y*.906);k.xy=vec2(k.x*uFlap.x+k.y*uFlap.y,-k.x*uFlap.y+k.y*uFlap.x);k.xy=vec2(k.x*.906-k.y*.423,k.x*.423+k.y*.906);}
		float r=mix(.085,.155,big),u=abs(k.z)>.75?w.x/mix(.075,.105,big):w.z/r;if(k.y>.45)c=textureLod(uPod,vec2(.25+.24*w.z/r,.25+.22*w.x/mix(.075,.105,big)),lod(2600.,at,lean)).rgb;else if(k.y<-.6)c=textureLod(uUnder,p.xz+.5,lod(1800.,at,lean)).rgb;else c=textureLod(uPod,vec2(.25+.24*clamp(u,-1.,1.),.77-.23*w.y/mix(.052,.062,big)),lod(2600.,at,lean)).rgb;}
	else if(id<9.5){float s=(-.40-p.z)/.48;vec2 k=vec2(q.x-.145,p.y+.055);float a=length(k);if(p.z<-.835&&a<.107&&n.z<-.3){c=textureLod(uPod,(k*vec2(side,-1.)/.208*.86+.5)*vec2(.5,1.)+vec2(.5,0.),lod(4000.,at,lean)).rgb;own=(.55+1.5*uThrust)*smoothstep(.104,.0,a);}
		else{c=textureLod(uEngine,vec2(clamp(s,.005,.995),fract(atan(k.x*side,k.y)/6.2831853+.5)),lod(3000.,at,lean)).rgb;if(s>.60&&s<.84)own=.5*uThrust*smoothstep(.5,.8,c.r-c.b);}wet=.3;}
	else if(id<11.5){vec3 l=along(lift(q));float a=atan(l.y,l.z-.030)/6.2831853+.5;c=textureLod(uGun,vec2(clamp(l.x/1.02,.004,.996),fract(a*side)),lod(2500.,at,lean)).rgb;if(l.x>1.0||length(l.yz-vec2(0.,.03))<.033&&l.x>.97){c=vec3(1.,.55,.25);own=2.2;}wet=.3;}
	else{vec3 l=along(lift(q));vec2 u=onwing(l);c=textureLod(uWing,u,wlod).rgb/max(.42,textureLod(uWing,u,wlod).a);float up=l.z+.52*l.y*l.y+.03*sin(l.x*5.);if(up<.0)c=c.rgb*vec3(.80,.74,.66);thin=1.;worn=.4;wet=.10;}
	float pane=id>1.5&&id<2.5||id>11.5?0.:smoothstep(.79,.86,c.g)*smoothstep(.175,.225,c.g-c.b);
	if(worn>0.){
		float soot=fbm(p.xz*3.3+p.y*5.+3.),fine=fbm(p.xz*19.+p.y*23.);c*=mix(1.,mix(1.,.58,worn),smoothstep(.48,.76,soot+.35*(fine-.5)));if(thin<.5)c=mix(c,vec3(.30,.10,.045)*(.6+.8*fine),.34*smoothstep(.60,.82,fine*.5+soot*.6)*step(.2,c.g)*(1.-pane));c*=1.-.22*worn+.44*worn*(fine-.0)*.9;
		float g=dot(c,vec3(.3,.6,.1)),k=.0022/max(at*uPix,1e-4);vec3 gx=dFdx(P),gy=dFdy(P);float da=dFdx(g),db=dFdy(g);vec3 G=(cross(gy,N)*da+cross(N,gx)*db)/max(abs(dot(gx,cross(gy,N))),1e-7);float Q=length(G);if(near<.35&&Q>0.)N=normalize(N-G/Q*min(Q*uS*.007,.40)*clamp(k,0.,1.));
	}
	float open=1.;{float s=0.;for(int i=1;i<4;i++){float d=.030*float(i*i)*.62;s+=(d-soft(p+n*d))/float(i*i);}open=clamp(1.-s*mix(5.6,3.4,thin),.20,1.);}
	if(id>1.5&&id<2.5){float low=smoothstep(.62,.24,open);c+=vec3(1.,.26,.05)*low*.9;own+=uHeat*2.0*low;open=max(open,.5);}
	float key=1.,sunny=1.;if(uFine>.5){vec3 b=p+n*.010;if(dot(N,uKey)*uAmb>.03)key=shadow(b,uKey*m,1.3);vec3 s=normalize(uSunAt-P);if(dot(N,s)>.15&&uSunK>.3&&uFog<.5)sunny=shadow(b,s*m,1.3);}
	vec3 glow=scorch(c,P),shine,lit=shade(P,N,V,open,key,sunny,wet,shine);
	lit+=vec3(1.5,.42,.10)*uHeat*.55*exp(-14.*max(0.,length(vec2(max(0.,length(p.xz+vec2(0.,.16))-.24),p.y-.30))-.02))*step(id,12.5)*(id>1.5&&id<2.5?.3:1.); // the stove shines on what is round it
	{vec3 l=p-vec3(0.,.055,1.06);float d=length(l);lit+=vec3(2.2,1.15,.45)*uGlow*exp(-d*7.)*max(.15,dot(n,-l/max(d,1e-3)))*step(.98,p.z+.3*step(5.5,id));} // the lamp over the door
	if(thin>.5){vec3 s=normalize(uSunAt-P);lit+=uSunInk*uSunK*.42*max(0.,-dot(N,s))*open;} // leaves let the sun through
	float hot=smoothstep(.12,.5,c.r-max(c.g*1.25,c.b*1.7))*smoothstep(.45,.9,c.r)*(1.-thin);if(id<9.5&&id>8.5&&own<.01||id>5.5&&id<6.5||id>3.5&&id<4.5||id>7.5&&id<8.5)hot*=.18;if(id>4.5&&id<5.5)hot*=.35;
	vec3 k=c*c*(1.1-.1*c)*lit*1.15+pane*vec3(2.6,1.12,.26)*(.25+.75*uGlow)+c*hot*uGlow*.85+c*c*own*(.4+uGlow)*1.6+shine*(.35+.65*dot(c,vec3(.3,.6,.1)))+glow;
	k=mix(k,vec3(.035,.007,.005),uFog);
	if(uVeil>0.){float g=clamp(.62*vn(p.xz*6.+p.y*4.+vec2(0.,uTime*.9))+.23*vn(p.xz*19.-uTime*1.7)+.22*(1.-min(1.,length(p.xz)*.8)),0.,1.),s=smoothstep(uVeil*1.2-.36,uVeil*1.2,.12+.88*g),e=4.*s*(1.-s);k=mix(k,vec3(dot(k,vec3(.35,.5,.15)))*vec3(.62,1.05,.62),uVeil*.6)+vec3(.50,.95,.42)*e*(.35+.65*vn(p.zx*31.+uTime*4.));cover*=s;if(cover<.004)discard;} // it hides: the hull goes in patches, their edges glowing
	o=vec4(k,1.)*cover*uAlpha;{float z=max(.05,-dot(vec3(uView[0].z,uView[1].z,uView[2].z),P-uCam));gl_FragDepth=clamp(.5+.5*(uProj.w/z-uProj.z),0.,1.);}
}`})();
// One layer of the block
const HAWK_BAKE=HAWK_F.slice(0,HAWK_F.indexOf("void main(){"))+`uniform float uLayer;
void main(){wlod=2.;vec2 u=(gl_FragCoord.xy-.5)/vec2(79.,95.);if(uLayer<224.)o=vec4(body(mix(B0,B1,vec3(u,uLayer/223.))).x);else o=vec4(wings(mix(W0,W1,vec3(u,(uLayer-224.)/95.)),vec2(1e3,0.)).x);}`;
// Where the bird is and which way it flies. flap: how far the wings are up, in radians (0 = hanging as painted)
function HAWK_POSE(at,w,{to=[0,0,-1],up=[0,1,0],bank=0,flap=0,...o}={},cam){
	const s=CRAFT_POSE(at,w,{to,up,bank,...o},cam);s.side=w*.49;s.hawk=true;s.is="hawk";s.flap=flap;const c=Math.cos(flap),n=Math.sin(flap),local=(x,y,z)=>add(add(add(at,s.X,x*s.side),s.Y,y*s.side),s.Z,z*s.side);
	s.local=local;s.wing=(i,a,b,h)=>{const q=add(add(add(HAWK.A,HAWK.e1,a*HAWK.L),HAWK.e2,b*HAWK.L),HAWK.n,h*HAWK.L),x=q[0]-HAWK.S[0],y=q[1]-HAWK.S[1];return local((i?1:-1)*(HAWK.S[0]+x*c-y*n),HAWK.S[1]+x*n+y*c,q[2])};
	s.gun=i=>s.wing(i,1.03,0,.03);s.engine=i=>local((i?1:-1)*HAWK.engine[0],HAWK.engine[1],HAWK.engine[2]);s.spot=()=>local(...HAWK.stove);s.normal=()=>s.Y;return s;
}
// A place on its skin, always the same for the same id, on a side that looks towards `eye`
function HAWK_AIM(s,id,eye){for(let i=0;i<14;i++){const k=rnd(id,i,61),a=rnd(id,i,62),r=rnd(id,i,63),x=r<.5?-1:1;let p,n;
	if(k<.18){p=[(a-.5)*.14,.055-.07*r,.12+.5*r];n=[0,1,-.1]}
	else if(k<.32){p=[x*.18*a,.075-.07*a,.66+.40*((r*2)%1)];n=[x*.4,.9,0]}
	else if(k<.44){p=[x*.165,-.10,.72+.28*a];n=[x,0,0]}
	else if(k<.54){p=[(a-.5)*.2,-.24,.75+.2*r];n=[0,-1,.1]}
	else if(k<.66){const g=a*6.283;p=[Math.cos(g)*.25,.12,-.16+Math.sin(g)*.25];n=[Math.cos(g),0,Math.sin(g)]}
	else if(k<.76){const g=a*6.283;p=[x*.145+Math.cos(g)*.12,-.055+Math.sin(g)*.12,-.5-.25*((r*2)%1)];n=[Math.cos(g),Math.sin(g),0]}
	else{const u=.12+.75*a,up=(id+i)%2?1:-1,P=s.wing(x>0?1:0,u,.10+.22*((r*2)%1),.02*up),q=sub(s.wing(x>0?1:0,u,.2,1),s.wing(x>0?1:0,u,.2,0)),N=mul(norm(q),up);if(dot(N,norm(sub(eye,P)))>.15)return{at:P,n:N};continue}
	const P=s.local(...p),N=norm(add(add(mul(s.X,n[0]),s.Y,n[1]),s.Z,n[2]));if(dot(N,norm(sub(eye,P)))>.18)return{at:P,n:N}}return{at:s.local(0,.05,.2),n:s.Y}}

// The beats of the song, from song.json: {"dur", "beats":[seconds...]}. beat(t) and time(beat) work between and beyond them too
function CLOCK(song){
	const b=song.beats,n=b.length;
	const beat=t=>{if(t<=b[0])return(t-b[0])/(b[1]-b[0]);if(t>=b[n-1])return n-1+(t-b[n-1])/(b[n-1]-b[n-2]);let a=0,c=n-1;while(c-a>1){const m=(a+c)>>1;if(b[m]<=t)a=m;else c=m}return a+(t-b[a])/(b[c]-b[a])};
	const time=x=>{if(x<=0)return b[0]+x*(b[1]-b[0]);if(x>=n-1)return b[n-1]+(x-n+1)*(b[n-1]-b[n-2]);const i=Math.floor(x);return b[i]+(x-i)*(b[i+1]-b[i])};
	return{beat,time,dur:song.dur};
}

// What happens in the battle. Ships: the coffee ship, the sauna bird, and the mug, which has a sauna inside and does not mind.
function SCENES(engine,clock,parts,hard){
const M=[17,3,-58],SUN=[34,26,-420],FRONTOF=norm([-17,-1,70]); // where the mug is, and the way from it to us
let F,cam,t,B,NOTES=3,FOLD=3,PSY=0,DAY=1,FAR=0,FIRST=-1e9,VEIL=[0,0],LAMP=1,CEASE=1e9,PEACE=0; // the picture being made, its camera, the time and the beat; how many notes the music plays in a beat, and how many of everything there is
const P=(name,x,y)=>y===undefined?parts[name]?.[x]:parts[name]?.[x]?.[y];
const push=(is,at,size,o={})=>F.inks.push({is,at,size,...o}),light=(at,k,ink)=>{if(k>.01)F.lights.push({at,k,ink})};
const near=(p,k=1)=>cam.depth(p)-k;
// The coffee ship, in real 3D (ship.js). to: which way its bow points; without it, as in the painting of that name
const BOW={"espresso-b":[.62,-.30,.78],"espresso-front":[.12,-.28,1],"espresso-behind":[0,.16,-1]};
function craft(at,w,o={}){const s=CRAFT_POSE(at,w,{thrust:.55+.3*pulse(3),...o},cam);s.spot=()=>s.local(0,.2,.5);s.normal=()=>s.Y;F.ships.push(s);if(o.lamps!==0)for(const i of[0,1])push(GLOW,s.engine(i),w*.10*(1+.25*pulse(2.5)),{ink:RED,a:.5*(o.a??1)*clamp(.45-dot(s.Z,cam.f)*-.9),d:near(s.engine(i),.2)});return s}
function ship(is,at,w,o={}){if(BOW[is]&&engine.tex["craft-top"])return craft(at,w*1.04,{to:BOW[is],...o,bank:(o.bank||0)+(o.roll||0)});if(POSE[is]&&HAS()){const q=POSE[is],m=o.flip?-1:1;return hawk(at,w,{to:[q[0]*m,q[1],q[2]],...o,bank:(o.bank||0)+(o.roll||0)*(q[2]<0?-1:1)})}const s=engine.place({is,at,w,...o},cam);s.gun=i=>{const g=P(is,"guns",i)||[s.i.w*.5,s.i.h*.5];return s.spot(...g)};F.ships.push(s);
	if(o.lamps!==0)(P(is,"engines")||[]).forEach((_,i)=>{const e=s.spot(...P(is,"engines",i));if(is!="mug-a"&&is!="mug-b")push(GLOW,e,w*.085*(1+.25*pulse(2.5)),{ink:RED,a:.55,d:near(e,.3)})});return s}
// The sauna bird, in real 3D (hawk.js). to: which way it looks; as in the painting of that name if there is one
const POSE={"loyly-a":[0,-.34,.94],"loyly-b":[.46,-.34,.82],"loyly-side":[.80,-.34,.50],"loyly-behind":[0,.42,-.90]},HAS=()=>HAWK.faces.every(n=>engine.tex["hawk-"+n]);parts.hawk={stove:[500,200]};
function hawk(at,w,o={}){const s=HAWK_POSE(at,w*1.15,{thrust:.55+.3*pulse(3),heat:.85+.35*pulse(4),flap:.20+.22*Math.sin(t*1.5+w),...o},cam);F.ships.push(s);if(VEIL[0]||VEIL[1]){const p=sub(s.at,cam.at),z=Math.max(.1,dot(p,cam.f));s.veil=VEIL[0];if(s.veil>=1)s.a=0;F.ripple=[.5+.5*dot(p,cam.r)*cam.proj[0]/z,.5+.5*dot(p,cam.u)*cam.proj[1]/z,.5*w*cam.proj[1]/z,VEIL[1]]}if(o.lamps!==0)for(const i of[0,1])push(GLOW,s.engine(i),w*.10*(1+.25*pulse(2.5)),{ink:RED,a:.55*(o.a??1)*(1-VEIL[0])*clamp(.45+dot(s.Z,cam.f)*.9),d:near(s.engine(i),.2)});return s}
// The sauna bird on its way: the painting that suits the direction it flies in, one melting into the next. way: its direction
function bird(at,way,w,o={}){
	if(HAS()){const v=norm(way);return hawk(at,w,{to:v,...o,bank:(o.roll||0)*-clamp(dot(v,cam.f)*2.5,-1,1)})}
	const v=norm(way),to=norm(sub(cam.at,at)),k=dot(v,to),x=dot(v,cam.r),y=dot(v,cam.u),flip=x<0,m=flip?-1:1,lean=(o.roll||0);
	const views=[["loyly-behind",-1.01,-.52,clamp(-x*.5,-.5,.5)],["loyly-side",-.52,.30,m*(clamp(y,-.8,.8)*.75+.42)],["loyly-b",.30,.80,m*clamp(y*.6+.2,-.4,.5)],["loyly-a",.80,1.01,clamp(-x*.5,-.4,.4)]];let last;
	const i=Math.max(0,views.findIndex(q=>k<q[2])),q=views[i],turn=[clamp(x*.05,-.04,.04),clamp(-y*.05,-.03,.03)],size=n=>w*({"loyly-side":1.06,"loyly-behind":.92}[n]||1);
	const edge=.07,next=k>q[2]-edge&&i<3?views[i+1]:null;last=ship(q[0],at,size(q[0]),{turn,...o,flip:flip&&(i===1||i===2),roll:q[3]+lean});
	if(next){const z=ease((k-q[2]+edge)/edge),l=ship(next[0],at,size(next[0]),{turn,...o,flip:flip&&(i+1===1||i+1===2),roll:next[3]+lean,a:z*(o.a??1),lamps:0});l.d-=.05}
	return last}
// Keeps p clear of q: moves it along dir (always the same way within a shot, or it would jump) until it passes at R sideways and R*high along dir.
// It starts to give way early, so that it flies round and does not twitch
function apart(p,q,R,dir,high=1){const s=sub(p,q),k=dot(s,dir),r=Math.hypot(...sub(s,mul(dir,k))),e=.8*R,H=high*(r<e?Math.sqrt(R*R-r*r):.6*R-(r-e)*1.3333),w=R*.35,x=clamp(.5+.5*(H-k)/w),to=mix(k,H,x)+w*x*(1-x);return add(p,dir,to-k)}
const UP=[0,1,0];
// Something on a path: where it is at x and which way it is going
const going=(path,x)=>{const a=path(x);return{at:a,way:sub(path(x+.12),path(x-.12))}};
// What drifts between us and them: battle smoke that the blasts light up, and wreckage that goes past close to the camera, out of focus
function drift(o={}){
	const v=o.v??5,Z=cam.at[2],solids=F.ships.filter(s=>(s.craft||s.cup)&&s.a!==0);
	if(engine.tex["cloud-1"])for(let i=0;i<(o.clouds??6);i++){const L=96,z=((rnd(i,71)*L+t*v*.55)%L+L)%L-L+Z-7,D=Z-z,a=ease((L+4-D)/26)*ease((D-9)/14),wide=D*.75,side=(((i*.618+.2)%1)*2-1);if(a<.02)continue;
		ship("cloud-"+(1+i%3),[side*wide+3*Math.sin(t*.05+i),(rnd(i,73)*2-1)*wide*.5,z],D*.35+20,{amb:(o.fog??.40),a:a*.62,roll:rnd(i,74)*6+t*.012*(i%2?1:-1),lamps:0,fog:0,glow:.1,blur:1.8,plain:true})}
	if(engine.tex["rock-1"])for(let i=0;i<(o.rocks??3);i++){const L=70,x=(rnd(i,81)*L+t*v*1.7)/L,id=Math.floor(x)*7+i,z=(x-Math.floor(x))*L-L+Z,D=Z-z;if(D<1.2)continue;const a=rnd(id,82)*6.283,wide=2.2+2.6*rnd(id,85),is="rock-"+(1+Math.floor(rnd(id,84)*3.99)),e=norm([Math.cos(a)*1.5,Math.sin(a)*.95,0]);let r=(2.6+D*.10+3.2*rnd(id,83))*Math.hypot(Math.cos(a)*1.5,Math.sin(a)*.95);
		for(const s of solids){const q=sub(s.at,cam.at),p=apart(mul(e,r),[q[0],q[1],0],(s.cup?s.side*.95:s.side*(s.hawk?1.35:1.5))+wide*.5,e);r=dot(p,e)} // it keeps outside everything that flies, all the way
		ship(is,add(cam.at,[e[0]*r,e[1]*r,-D]),wide,{amb:.42*ease((L-D)/14),a:ease((L-D)/14)*ease((D-1.2)/1.2),roll:a*3+t*.7*(rnd(id,86)-.5),lamps:0,fog:clamp(D/90),glow:.3,blur:clamp((9-D)*.55,0,3.6)})}}
// The mug, in real 3D. w: as wide as the old painting with its handle. yaw turns its side towards us, tilt its foam. at: the middle of the painting
function mug(at,w,o={}){
	const side=w*.56,yaw=o.yaw??.56+.20*Math.sin(t*.19),tilt=o.tilt??.27+.10*Math.sin(t*.23+1),c=Math.cos(o.roll||0),n=Math.sin(o.roll||0),r=add(mul(cam.r,c),cam.u,n),u=add(mul(cam.u,c),cam.r,-n),b=mul(cam.f,-1);
	const Z0=add(mul(b,Math.cos(yaw)),r,-Math.sin(yaw)),X=add(mul(r,Math.cos(yaw)),b,Math.sin(yaw)),Y=add(mul(u,Math.cos(tilt)),Z0,Math.sin(tilt)),Z=add(mul(Z0,Math.cos(tilt)),u,-Math.sin(tilt)),win=CUP.window;
	const local=(x,y,z)=>add(add(add(m.at,X,x*side),Y,y*side),Z,z*side),m={cup:true,is:o.broken?"cup-broken":"cup",i:{w:1000,h:1000},w,side,X,Y,Z,at,amb:.6,lamp:LAMP,...o,local,spot:(x,y)=>local(x/1000-.5,.5-y/1000,.51),top:()=>local(.05,.6,.1),gun:i=>local(i?.44:-.44,-.2,.5)};
	if(o.spin!=null){ // it tumbles as the cubes of old demos do: every beat turns it a notch, and then it drifts on into the next. The mug's own up and right turn with it
		const n=Math.max(0,o.spin),i=Math.floor(n),step=i+.62*(1-Math.exp(-(n-i)*5))+.38*(n-i),go=ease(n/2),a=yaw*(1-go)-step*Math.PI/8,b_=mix(tilt,.46*Math.sin(step*Math.PI/9)+.10,go),c_=go*.42*Math.sin(step*Math.PI/11);
		const y0=add(mul(cam.u,Math.cos(c_)),cam.r,Math.sin(c_)),x0=add(mul(cam.r,Math.cos(c_)),cam.u,-Math.sin(c_)),z1=add(mul(b,Math.cos(a)),x0,-Math.sin(a)),x1=add(mul(x0,Math.cos(a)),b,Math.sin(a)),lean=v=>{const p=dot(v,y0),q=dot(v,b),s=dot(v,x0);return add(add(mul(x0,s),y0,p*Math.cos(b_)-q*Math.sin(b_)),b,p*Math.sin(b_)+q*Math.cos(b_))};
		for(const[k,v]of[[X,lean(x1)],[Y,lean(y0)],[Z,lean(z1)]])for(let j=0;j<3;j++)k[j]=v[j]}
	m.at=o.window?add(add(add(o.window,X,-win[0]*side),Y,-win[1]*side),Z,-.5*side):add(at,r,-.08*w);m.d=cam.depth(m.at);m.R=mul(X,w);m.U=mul(Y,w);F.ships.push(m);return m}
{const [x,y,a,b]=CUP.window,q=[[x-a,y+b],[x+a,y+b],[x+a,y-b],[x-a,y-b]].map(([x,y])=>[(x+.5)*1000,(.5-y)*1000]);for(const n of["cup","cup-broken"]){parts[n]={window:q,guns:[[60,700],[940,700]],stove:[(x-a*.62+.5)*1000,(.5-y+b*.5)*1000]};hard[n]=(x,y)=>x>.03&&x<.97&&y>.03&&y<.97&&!(n==="cup-broken"&&x>.5&&y>.52)}}
const pulse=(k=5)=>Math.exp(-k*(B-Math.floor(B))/2.2),seedOf=(...a)=>rnd(...a)*100;
const curve=(a,b,arc,k)=>add(mix3(a,b,k),arc,4*k*(1-k));

// ---- Weapons and what they do
function sparks(at,age,seed,n,speed,ink=HOT,way=[0,0,0]){
	for(let i=0;i<n;i++){const life=.35+1.1*rnd(seed,i,3);if(age>life)continue;const z=rnd(seed,i,1)*2-1,a=rnd(seed,i,2)*6.283,q=Math.sqrt(1-z*z),v=add(mul([Math.cos(a)*q,Math.sin(a)*q,z*.7],speed*(.25+1.1*rnd(seed,i,4)**2)),way,speed);
		if(at.n){const k=dot(v,at.n);if(k<0){v[0]-=2*k*at.n[0];v[1]-=2*k*at.n[1];v[2]-=2*k*at.n[2]}}const go=x=>add(at,v,(1-Math.exp(-2.6*x))/2.6),p=go(age),e=go(Math.max(0,age-.05));push(SPARK,e,.05+.05*rnd(seed,i,5),{to:p,ink:mix3(BONE,ink,clamp(age/life*1.6)),a:(1-age/life)**1.2,d:near(p,1)})}
}
// Splinters torn off the hull: they tumble away, hot at first
function chips(at,age,size,seed,n){for(let i=0;i<n;i++){const life=1.1+1.4*rnd(seed,i,31);if(age>life)continue;const z=rnd(seed,i,32)*2-1,a=rnd(seed,i,33)*6.283,q=Math.sqrt(1-z*z);let v=[Math.cos(a)*q,Math.sin(a)*q,z*.8];if(at.n){const k=dot(v,at.n);if(k<0)v=add(v,at.n,-2*k);v=add(v,at.n,.7)}
	const p=add(at,v,size*(1.6+3.4*rnd(seed,i,34))*(1-Math.exp(-1.5*age))/1.5),spin=(rnd(seed,i,35)-.5)*16;push(CHIP,p,size*(.045+.13*rnd(seed,i,36)**2),{seed:rnd(seed,i,37),roll:a+spin*age,flat:.25+.75*Math.abs(Math.cos(spin*.7*age+i)),x:1.6*Math.exp(-age*3),ink:HOT,a:ease((1-age/life)*3),d:near(p,1.4)})}}
function boom(at,age,size,seed,o={}){
	if(age<0||age>2.6)return;
	const life=o.life||1.25,n=at.n,x=n?dot(n,cam.r):0,y=n?dot(n,cam.u):0,jet=Math.hypot(x,y)>.42&&size<3.5;if(n)F.marks.push({at:[...at],age,size:size*.62,seed:rnd(seed,9)});
	if(!engine.tex["blast-2"]){for(let i=0;i<4;i++){const late=i*.07,a=(age-late)/life;if(a<0||a>1)continue;const off=[(rnd(seed,i,11)-.5)*size*.9*(i?1:0),(rnd(seed,i,12)-.5)*size*.9*(i?1:0),i*.1];push(FIRE,add(at,off),size*(i?.55+.4*rnd(seed,i,13):1),{age:a,seed:rnd(seed,i,14),d:near(at,1.2+i*.1),roll:rnd(seed,i,15)*6})}}
	else for(let i=0;i<(size>1.6?2:1);i++){const a=(age-i*.09)/(life*(1.05+.25*i));if(a<0||a>1)continue;const off=i?[(rnd(seed,i,11)-.5)*size*1.1,(rnd(seed,i,12)-.5)*size*1.1,0]:[0,0,0],lift=n?mul(n,size*.25*a):[0,0,0];push(BURST,add(add(at,off),lift),size*(i?1.0:1.55),{age:a,x:jet&&!i?1:0,ink:[1,1,1],d:near(at,1.3+i*.1),roll:jet&&!i?Math.atan2(y,x)+(rnd(seed,16)-.5)*.5:rnd(seed,i,15)*6.28})}
	chips(at,age,size,seed,o.chips??Math.round(4+size*3));
	if(age<.7)push(RING,at,size*2.3,{age:age/.7,seed:rnd(seed),ink:HOT,a:.75,flat:.45,roll:.3*(rnd(seed,3)-.5),d:near(at,1.5)});
	push(GLOW,at,size*2.6,{ink:AMBER,a:.8*Math.exp(-age*7),d:near(at,1.6)});sparks(at,age,seed,o.n??80,size*3.4,HOT,o.way);light(at,size*1.5*Math.exp(-age*3.2),HOT);
}
function phaser(a,b,on,age,size,seed,o={}){ // on: 0..1 how strong
	if(on<=0)return;const ink=o.ink||RED;push(BEAM,a,.42*size*(.75+.25*on),{to:b,ink,a:on,seed,d:o.d??Math.min(cam.depth(a),cam.depth(b))-.8});
	push(GLOW,a,1.8*size,{ink,a:on*.6,d:near(a)});push(GLOW,b,3.6*size,{ink:HOT,a:on*.7,d:near(b,1.6)});light(b,4.5*size*on,mix3(ink,HOT,.5));light(a,1.0*size*on,ink);
	for(let i=0,step=.05,n=Math.floor(t/step);i<9;i++)sparks(b,t-(n-i)*step,Math.round(seed*1000)+n-i,5,7*size,HOT,o.way);
}
function bolt(a,b,k,size,ink=RED){if(k<=0||k>=1)return;const p=mix3(a,b,k),e=mix3(a,b,Math.max(0,k-.11));push(BEAM,e,.24*size,{to:p,ink,seed:k,d:near(p,.8)});push(GLOW,p,1.7*size,{ink,a:.8,d:near(p,.9)});light(p,.8*size,ink)}
function ball(a,b,arc,k,size,ink,seed){ // a photon ball on its way
	if(k<=0||k>=1)return;const at=x=>curve(a,b,arc,x),p=at(k);push(BALL,p,size*(.55+.45*ease(k*6)),{ink,seed,d:near(p,1)});
	for(let i=1;i<22;i++){const x=k-i*.0085;if(x<=0)break;push(GLOW,at(x),size*.62*(1-i/22),{ink,a:.50*(1-i/22)**1.6,d:near(p,.6)})}
	light(p,1.5*size*size,ink);
}
function shield(s,hit,age,ink=AMBER){if(age<0||age>.9)return;const c=s.at,w=s.w*(s.craft?.66:.62),h=s.craft?s.w*.50:s.h*.78;const d=sub(hit,c);push(SHIELD,add(c,cam.f,-1),w,{flat:h/w,ink,age:age/.9,seed:1,x:clamp(dot(d,cam.r)/w,-.8,.8),a:clamp(dot(d,cam.u)/h,-.8,.8),d:s.d-1.4});light(hit,1.6*(1-age),ink)}
function steam(s,k=1,size=1){ // from the stove of the sauna bird, or of the mug
	const st=P(s.is,"stove");if(!st)return;if(s.veil)k*=(1-s.veil)**2;if(k<=0)return;const p=s.spot(...st),r=mul(s.R,1/s.w),u=norm(s.U),rate=5,life=2.6,n=Math.floor(t*rate);
	for(let i=0;i<rate*life;i++){const id=n-i,age=t-id/rate,x=age/life;if(x>1)continue;const w=(rnd(id,1)-.5);const at=add(add(p,u,s.w*(.02+.24*x*size)),r,s.w*(w*.10+.05*Math.sin(id+age*2.)*x)-(s.drift||0)*x*s.w);push(STEAM,at,s.w*(.045+.13*x)*size,{ink:BONE,a:.75*k*ease(x*8)*(1-x)**1.3,seed:rnd(id,2),roll:(rnd(id,3)-.5)*2+age*.3,d:s.d-.5+x*.2})}
	push(GLOW,p,s.w*.16*(1+.3*pulse()),{ink:RED,a:.8*k,d:s.d-.3});
}
function beer(a,b,on,size,seed){ // the mug strikes back
	if(on<=0)return;push(JET,a,.95*size,{to:b,a:on,seed,d:Math.min(cam.depth(a),cam.depth(b))-.9});light(b,2*size*on,AMBER);bubbles(b,3.2*size,9,seed*77,on)}
function bubbles(at,spread,n,seed,a=1,life=1.7){for(let i=0;i<n;i++){const x=((t+rnd(seed,i,1)*life)%life)/life,id=Math.floor((t+rnd(seed,i,1)*life)/life),v=[rnd(seed+id,i,2)-.5,rnd(seed+id,i,3)-.35,rnd(seed+id,i,4)-.5];push(BUBBLE,add(at,v,spread*2*Math.sqrt(x)),spread*(.03+.10*rnd(seed+id,i,5)),{ink:BONE,a:a*(1-x)*ease(x*8),d:near(at,2)})}}

// Every shot lands on the beat it belongs to. f(landing beat) says when it left, and what is drawn before and after
function landing(from,to,every,off,f){const a=Math.ceil((from-off)/every),b=Math.floor((to-off)/every);for(let i=a;i<=b;i++)if(off+i*every<=CEASE)f(off+i*every,i)}
const since=b=>t-clock.time(b);

// A place on a ship where there is ship. box: which part of the picture, 0..1. With `from`, the way there has to be solid too
// Where a line of sight meets the tumbling cube, a little beside its middle
function onCube(m,id){const x=(rnd(id,61)-.5)*.62*m.side,y=(rnd(id,62)-.5)*.62*m.side,o=add(add(add(m.at,cam.r,x),cam.u,y),cam.f,-2*m.side),q=sub(o,m.at),A=[m.X,m.Y,m.Z];let near=-1e9,n=m.Z;for(const e of A){const p=dot(q,e),v=dot(cam.f,e);if(Math.abs(v)<1e-4)continue;const h=(-Math.sign(v)*.5*m.side-p)/v;if(h>near){near=h;n=mul(e,-Math.sign(v))}}return{at:add(o,cam.f,near),n}}
function aim(s,id,box=[.18,.18,.82,.82],from,far=1){if(s.spin!=null){const q=[.5,.5];q.hit=onCube(s,id);return q}const has=hard[s.is],w=P(s.is,"window"),out=w&&[Math.min(...w.map(q=>q[0]))/s.i.w-.05,Math.min(...w.map(q=>q[1]))/s.i.h-.07,Math.max(...w.map(q=>q[0]))/s.i.w+.05,Math.max(...w.map(q=>q[1]))/s.i.h+.07];
	if(s.craft){const a=(s.hawk?HAWK_AIM:CRAFT_AIM)(s,id,cam.at),q=[.5,.5];q.hit=from?.hit?{at:mix3(from.hit.at,a.at,far),n:from.hit.n}:a;return q}const good=(x,y)=>has(x,y)&&!(out&&x>out[0]&&x<out[2]&&y>out[1]&&y<out[3]);let p=[.5,.5];for(let i=0;i<40;i++){p=[mix(box[0],box[2],rnd(id,i,61)),mix(box[1],box[3],rnd(id,i,62))];let ok=good(...p);if(ok&&from){p=[mix(from[0],p[0],far),mix(from[1],p[1],far)];for(let k=1;k<=4&&ok;k++)ok=good(mix(from[0],p[0],k/4),mix(from[1],p[1],k/4))}if(ok)return p}return from||p}
const hit_=(s,p)=>{const q=[...(p.hit?p.hit.at:s.spot(p[0]*s.i.w,p[1]*s.i.h))];q.n=p.hit?p.hit.n:s.normal?s.normal(p[0]*s.i.w,p[1]*s.i.h):s.Z;return q};
const FRONT=[.05,.06,.95,.94];let FACE=FRONT; // the front of the mug, or the part of it that shows

// ---- The fight. `four`: straight sixteenths instead of threes
const onMug=(m,i,s=1)=>hit_(m,aim(m,i*11+s,FACE)); // anywhere on the front, but never on the sauna window: the man inside is not to be disturbed
// Before there is an enemy the two ships fight each other, mostly out of habit
function spar(e,l,k=1){const landing=(a,b,every,off,f)=>{for(let i=Math.ceil((a-off)/every);i<=Math.floor((b-off)/every);i++)if(off+i*every>=FIRST&&off+i*every<=CEASE)f(off+i*every,i)}; // nothing is under way before the first shot
	const four=NOTES===4,lead=1.7,on=(s,i)=>hit_(s,aim(s,i));
	landing(B-2,B,4,0,(b,i)=>{const x=B-b,q=ramp(x,0,.06)*(1-ramp(x,1.35,1.6))*k,p0=aim(l,i*5),to=hit_(l,p0);phaser(e.gun(1),mix3(to,hit_(l,aim(l,i*5+1,undefined,p0,.45)),ease(x/1.5)),q,0,b<FIRST+1?1.7:.8,rnd(i,5));if(b<FIRST+1){boom(to,since(b),3.4,771,{n:140});push(GLOW,e.gun(1),9*Math.exp(-since(b)*5),{ink:HOT,a:.9*Math.exp(-since(b)*4),d:near(e.gun(1),2)})}if(x<1.6)shield(l,to,.45+.25*Math.min(x,1.6),AMBER)});
	for(const n of four?[2,2.25,2.5,2.75,3,3.25]:[2,2+1/3,2+2/3,3])landing(B-3,B+1,4,n,(b,i)=>{if(b<FIRST+.55)return;const id=i*9+Math.round(n*12),to=on(e,id);bolt(l.gun(id&1),to,(B-b+.55)/.55,.9);const a=since(b);if(a>=0){boom(to,a,e.w*.05,id,{n:18,life:.7})}});
	landing(B-3,B+lead,four?1:2,four?.5:1,(b,i)=>{if(b<FIRST+lead)return;const id=i*3+2,home=i%2===0,a=home?e:l,z=home?l:e,to=on(z,id);ball(a.gun(0),to,mul([rnd(id,1)-.5,.35+rnd(id,2),.5*rnd(id,3)],7),(B-b+lead)/lead,1.7,home?AMBER:LEAF,rnd(id,7));const age=since(b);if(age>=0){if(home)shield(z,to,.25+age,AMBER);boom(to,age,z.w*(home?.07:.11),id,{n:50})}});
}
// The enemy is made of what is left over. q: how much of it is there, 0..1
// Building, not fighting: nothing here may look like a weapon. Wide pale cones instead of thin red lines, and a glowing seam instead of an explosion
function tow(a,b,on,size,seed){if(on<=0)return;push(TOW,a,size,{to:mix3(a,b,1.12),ink:BONE,a:on*.8,seed,d:Math.min(cam.depth(a),cam.depth(b))-.8});push(GLOW,a,size*.5,{ink:BONE,a:on*.5,d:near(a)});light(b,1.6*on,BONE)}
function weld(at,age,size,seed){if(age<0||age>1.6)return;const k=Math.exp(-age*3.2);push(GLOW,at,size*(1.2+.8*k),{ink:HOT,a:.9*k,d:near(at,1.4)});light(at,1.5*k,HOT);sparks(at,age,seed+700,9,3.2,HOT)}
function build(m,e,l,q){
	const N=60,at=j=>{const f=j%6<3?0:j%6<5?1:2,u=.90*((j*.754878+.1)%1)-.45,v=.90*((j*.569840+.07)%1)-.45;return f===0?m.local(u,v,.52):f===1?m.local(.52,v,u):m.local(u,.53,v)},one=.10;m.a=ease((q-.86)/.14);const w=m.side*.24;
	for(let j=0;j<N;j++){const due=(j+1)/N*.88,x=clamp((q-due+one)/one);if(x<=0||m.a>=1)continue;const f=j%6<3?0:j%6<5?1:2,to=at(j),a=rnd(j,41)*6.283,from=add(m.at,m.rings?[Math.cos(a)*m.w*.3,(j%2?1:-1)*m.w*1.5,Math.sin(a)*m.w*.3]:[Math.cos(a)*m.w*1.5,Math.sin(a)*m.w*1.0,-m.w*.4*rnd(j,42)]),z=ease(x),p=add(mix3(from,to,z),[Math.sin(a)*(1-z)*z*m.w*.6,-Math.cos(a)*(1-z)*z*m.w*.6,0]);
		const s=ship(j%6===4?"hull-2":j%9===7?"engine-cap":"cube-panel",p,w*(.75+.5*rnd(j,43)),{roll:(1-z)*(3+4*rnd(j,44))*(j%2?1:-1)+(j%4)*Math.PI/2,amb:.34+.25*(1-z),lamps:0,glow:.8,a:1-m.a});if(z>.5){const g=(j%4)*Math.PI/2,c=Math.cos(g),n=Math.sin(g),h=s.h,E=f===1?mul(m.Z,-1):m.X,V=f===2?mul(m.Z,-1):m.Y,k=ease((z-.5)*2),lay=(a,b)=>{const q=mix3(a,b,k),l=Math.hypot(...q)||1;return mul(q,Math.hypot(...b)/l)};s.R=lay(s.R,mul(add(mul(E,c),V,n),s.w));s.U=lay(s.U,mul(add(mul(V,c),E,-n),h))}
		// a ship pulls it in with a tractor beam, the coffee ship one, the sauna bird the next, and it is welded where it lands
		const from_=j&1?l:e,on=ramp(x,.45,.62)*(1-ramp(x,.93,1));tow(from_.gun(1),p,on,s.w*.62,rnd(j,45));weld(to,(q-due)*32,m.w*.05,j)}
}
// Who is there to shoot at: the mug, a mug in the making, or only each other
function war(e,l,m,o,k=1){if(o.calm)return;if(o.quiet)return window_(m);if(!m)return spar(e,l,k);if(o.build!=null)return build(m,e,l,o.build);window_(m);foam(m);fight(e,l,m,NOTES===4,k)}
function fight(e,l,m,four,k=1){
	const lead=four?2:1.6;
	// ONE: the coffee ship's phaser. It holds for a beat and a half and drags across the mug
	landing(B-2,B,4,0,(b,i)=>{const x=B-b,on=ramp(x,0,.06)*(1-ramp(x,1.35,1.6))*k;const a=aim(m,i*5+3,FACE),c=aim(m,i*5+4,FACE,a,.4);phaser(e.gun(1),mix3(hit_(m,a),hit_(m,c),ease(x/1.5)),on,0,1,rnd(i,5),{way:[-.4,.2,.7]})});
	landing(B-5,B,4,1.5,(b,i)=>boom(hit_(m,aim(m,i*5+4,FACE,aim(m,i*5+3,FACE),.4)),since(b),m.w*.11,i*7+1,{way:[-.3,.2,.4]}));
	// the sauna bird answers: a gun for each note
	const notes=four?[2,2.25,2.5,2.75,3,3.25]:[2,2+1/3,2+2/3,3];
	for(const n of notes)landing(B-5,B+1,4,n,(b,i)=>{const id=i*9+Math.round(n*12),at=onMug(m,id),g=l.gun(id&1);bolt(g,at,(B-b+.55)/.55,1);const a=since(b);if(a>=0){boom(at,a,m.w*.045,id,{n:24,life:.8});}});
	// light balls both ways, in arcs
	landing(B-4,B+lead,four?1:2,four?.5:1,(b,i)=>{const id=i*3+2,home=i%2===0,a=home?e.gun(0):m.gun(i&1),target=home?onMug(m,id,6):hit_(i%4===1?e:l,aim(i%4===1?e:l,id,[.3,.3,.7,.7])),arc=mul([rnd(id,1)-.5,rnd(id,2)-.2,.6+rnd(id,3)*.6],home?13:9);
		ball(a,target,arc,(B-b+lead)/lead,home?2.7:2.5,home?AMBER:LEAF,rnd(id,7));const age=since(b);if(age>=0){if(home)boom(target,age,m.w*.085,id,{n:60});else{shield(i%4===1?e:l,target,age,LEAF);if(age<.6)push(RING,target,5,{age:age/.6,ink:LEAF,a:.7,seed:.3,d:near(target,2)});sparks(target,age,id,26,9,LEAF)}}});
	// and now and then beer
	landing(B-3,B,8,5,(b,i)=>{const x=B-b,on=ramp(x,0,.2)*(1-ramp(x,2.1,2.6));beer(m.top(),hit_(i&1?l:e,aim(i&1?l:e,i+900,[.3,.3,.7,.7])),on,1.15,rnd(i,2))});
}
const jolt=(every,off,k)=>{const x=((B-off)%every+every)%every;return k*Math.exp(-x*4.5)};
const sway=(a,b,s)=>[Math.sin(t*a+s)*.6,Math.sin(t*b+s*2)*.45,0];
function shake(c,k){const s=Math.floor(t*30),f=t*30-s,v=i=>mix(rnd(s,i,77)-.5,rnd(s+1,i,77)-.5,f);return{...c,at:add(c.at,[v(1),v(2),0],k),to:add(c.to,[v(3),v(4),0],k*1.6),roll:(c.roll||0)+v(5)*k*.03}}
// Only asking where the camera was a moment ago: then nothing after it is worked out
let PEEK=false;const SEEN={};
function open(c,back,stars={}){cam=engine.camera(c,engine.aspect);if(PEEK)throw SEEN;F.eye=cam;F.back={sunAt:SUN,sunR:120,sun:1,uSpin:t*.05,uRays:.8,...back};{const q=F.back;q.uStars=(q.uStars??1)*FAR;if(DAY<1){q.sunR=mix(2.4,q.sunR,DAY);q.sunK=(q.sun??1)*mix(.10,1,DAY);q.uRays*=DAY*DAY;q.uTrip=0}else q.sunR*=DAY}if(typeof F.back.uHub==="function")F.back.uHub=F.back.uHub();F.stars={travel:0,streak:.02,ink:.9,...stars}}
const sunHub=()=>{const q=cam.screen(SUN);return[q[0],q[1]]};
const third=()=>({uPsy:PSY,uFold:FOLD,uStep:Math.floor(B*NOTES),uStepAge:(B*NOTES-Math.floor(B*NOTES))/NOTES*2});

const led=(h,w)=>h?[mix(w[0],h.x,h.k),mix(w[1],h.y,h.k)]:w; // a hand on the page, k: how much it holds, 0..1
const SHOT={
	// The coffee ship from behind the shoulder, the mug ahead in front of the sun
	wide(u,b,o){const four=o.four,far=o.far,v=four?1.5:1,x=t*v+(o.turn||0);open(shake({least:far?.74:0,at:far?[-4+u*.5,-4,25-u*.3]:[-3+3*Math.sin(x*.21),2.2+1.4*Math.sin(x*.27),12-ease(u/7)*4],to:[far?4:5,far?-7:1.5,-40],fov:50,roll:(far?.03:.11)*Math.sin(t*.4)},o.calm?0:.10*pulse(6)+jolt(4,1.5,.4)),{uTrip:o.trip,uHub:sunHub,uZoom:1.5,uHole:.34,uTravel:B*(four?.5:.25),uTwist:four?.55:.35,...third()},{travel:-t*(four?26:9),streak:four?1.4:.3});
			const empty=o.sky==="empty"||o.sky==="duel",m=empty?null:mug(add(M,sway(.3,.23,1)),46,{broken:o.broken,amb:(o.lit||.5)+.12*pulse(),roll:.03*Math.sin(t*.3),a:o.build!=null?0:1});if(o.sky==="empty"){for(let i=0;i<5;i++)ship(["bottle-cap","bench-plank","hull-2","coffee-spoon","bucket"][i],[-14+9*i+u*(rnd(i,1)-.3),3+7*Math.sin(i*2.4)+u*.3*(rnd(i,2)-.5),-30-4*i],2.2+rnd(i,3)*1.5,{roll:i*2+t*.2*(i%2?1:-1),lamps:0,amb:.34});drift({v:3,rocks:0});return}
			// The bird sweeps across in long arcs, the coffee ship keeps close to us with its bow on the enemy
			const arc=far?x=>[6+13*Math.sin(x*.42),4.5+3.5*Math.sin(x*.61+1),-32+11*Math.cos(x*.42)]:x=>[4+21*Math.sin(x*.37+2),8+4.5*Math.sin(x*.53),-29+15*Math.cos(x*.37+2)],clear=m||o.build!=null?x=>apart(arc(x),M,far?31:30,FRONTOF):arc,g=going(clear,x),l=bird(o.off?add(g.at,[0,0,-o.off]):g.at,g.way,far?18:16,{roll:.14*Math.sin(x*.8)});
			const keep=x=>[-8.5+4*Math.sin(x*.33),-4.4+2*Math.sin(x*.47+1),-13+5.5*Math.sin(x*.29)],h=going(keep,x),e=far?craft(add(cam.at,[-1,-6.5,-9]),16,{a:0,lamps:0}):craft(h.at,14.5,{to:add(mul(h.way,.16),norm(sub(m?m.at:l.at,h.at)),.9),bank:-.42*Math.cos(x*.33)});
			steam(l);war(e,l,m,o);if(!o.calm)drift({v:four?16:6,rocks:far?0:3,clouds:o.long?1:6})},
	// Along with the sauna bird, close, guns towards the mug
	// only for looking at the models: node film.mjs <folder>/ 60 poses. U= turns them
	poses(u,b,o){open({at:[0,0,22],to:[0,0,0],fov:46},{},{});let i=0;for(const n of["loyly-a","loyly-b","loyly-side","loyly-behind"]){const[x,y,z]=POSE[n],a=(u-3)*.5,c=Math.cos(a),k=Math.sin(a);hawk([i%2?7.6:-7.6,i<2?4.2:-4.4,0],11,{to:[x*c+z*k,y,z*c-x*k],amb:.7,flap:(u-3)*.1});i++}},
	bird(u,b,o){const four=o.four,x=t*(four?1.35:1);open(shake({at:[-9+2.5*Math.sin(x*.24),6.8+1.2*Math.sin(x*.31),3-ease(u/6)*4],to:[7,1.5,-50],fov:52,roll:-.16+.12*Math.sin(t*.5)},.12*pulse(6)+jolt(4,1.5,.35)),{uTrip:o.trip,uHub:sunHub,uZoom:1.3,uHole:.4,uTravel:B*(four?.5:.25),uTwist:-.4,...third()},{travel:-t*(four?30:11),streak:four?1.8:.4});
			const m=mug(add(M,sway(.3,.23,1)),46,{broken:o.broken,amb:.5+.12*pulse(),roll:-.05,a:o.build!=null?0:1}),path=x=>[-7+4.5*Math.sin(x*.45),5.4+2.2*Math.sin(x*.6+1),-17.5+4*Math.sin(x*.35)],g=going(path,x),l=bird(g.at,add(mul(norm(g.way),.45),norm(sub(m.at,g.at)),.8),15,{roll:-.10+.22*Math.cos(x*.45)});
			const run=x=>[2+20*Math.sin(x*.40+1),-7+3*Math.sin(x*.52),-33+13*Math.cos(x*.40+1)],h=going(x=>apart(run(x),M,30,FRONTOF),x),e=craft(h.at,14,{to:h.way,bank:-.55*Math.sin(x*.40+1.6)});
			steam(l,1,1.2);FACE=[.52,.05,.95,.45];war(e,l,m,o);drift({v:four?16:7})},
	// In front of the mug's window: war outside, a quiet evening in the sauna inside
	sauna(u,b,o){const k=ease(u/6);open(shake({at:[mix(4,7.5,k),3.5,mix(-14,-33,k)],to:[8.6,3.4,-58],fov:44},jolt(4,1.5,.35)*.6),{uRays:.3,sun:.8});
		const m=mug([0,0,0],46,{window:[8.8,3.4,-46],yaw:.10+.05*Math.sin(t*.2),tilt:.06,amb:.55+.15*pulse(),glow:1.4});window_(m,1.6);const l=ship("loyly-b",add([-15,14,-36],sway(.7,.9,2)),14,{}),e=ship("espresso-b",add([-9,-7,-33],sway(.6,.8,3)),9,{});fight(e,l,m,NOTES===4,.9);drift({v:4,rocks:0})},
	// From the mug: both ships come at us
	charge(u,b,o){const four=o.four,k=o.k||0;open(shake({at:[0,0,12],to:[1.5*Math.sin(t*.5),.6*Math.sin(t*.37),-40],fov:58,roll:.13*Math.sin(t*.6)},.12*pulse(6)+jolt(2,1,.25)),{sunAt:[-20,8,-420],sunR:105,uTrip:o.trip,uHub:[-.05,.05],uZoom:1.2,uHole:.42,uTravel:-B*(four?.5:.25),uTwist:.5,...third()},{travel:t*(four?55:20),streak:four?3.2:.7});
			// They come out of the distance, and at the end they go past on both sides of us
			const z=x=>mix(-64,-13,ease(x*1.08))+34*ease((x-.74)/.26)**2,out=ease((k-.62)/.38),l=ship("loyly-a",add([mix(6,13,out),mix(4.6,8.5,out),z(k)],sway(.8,1.1,2),1-out),20,{roll:.10*Math.sin(t*1.1)-.35*out,turn:[-.035*out,.02*out]}),q=mix(.0,1,k),e=craft(add([mix(-8,-11.5,out),mix(-4.6,-6.4,out),z(k*.965)-4],sway(.7,.9,3),1-out),19,{to:[.16-.42*out,-.10-.10*out,1],bank:.10*Math.sin(t*.9)+.65*out});steam(l,1,1.3);drift({v:-9,rocks:0});if(o.sky==="duel")return spar(e,l);
			const dots=NOTES;landing(B-2,B+3,1/dots,0,(q,i)=>{const s=i%2?l:e,g=s.gun((i>>1)&1),goal=[(rnd(i,1)-.5)*22,(rnd(i,2)-.5)*13,15];ball(g,goal,[0,(rnd(i,3)-.5)*8,0],(B-q+1.6)/1.6*.97,1.0,i%2?LEAF:AMBER,rnd(i,4))});
			landing(B-2,B,4,0,(q,i)=>{const x=B-q,on=ramp(x,0,.06)*(1-ramp(x,1.2,1.5));phaser(l.gun(i&1),[(i&1?1:-1)*9,-7,8],on,0,.8,rnd(i,5))});
			landing(B-3,B,2,1,(q,i)=>{const s=i%2?l:e,at=hit_(s,aim(s,i+300));const a=since(q);shield(s,at,a,AMBER);boom(at,a,2.2,i+400,{n:40})})},
	// The silence: everybody out of coffee. Wreckage, drops and one light ball that nobody claims
	// out: we have just been blown out through the window, and drift back from it
	adrift(u,b,o){const k=o.k||0,q=o.out?(1-clamp(u/3.2))**3:0;open({at:mix3([-2+u*.35,1.5,12-u*.25],[4.3,-.3,-25],q),to:mix3([5,1.5,-40],[4.8,-.4,-60],q),fov:mix(48,62,q),roll:.02*u*.2},{uRays:.25*(1-k),sun:.55,uPlanet:[-.2,-3.15,2.5,.8]},{travel:-t*2,ink:1.1});
		const m=mug(add(M,sway(.21,.17,1)),44,{broken:o.broken,amb:o.wake!=null?mix(.10,.92,ease((t-o.wake)*1.3)):.26,roll:.05+.012*u,lamp:o.wake!=null?ease((t-o.wake)*8):1,glow:o.wake!=null?2.0*ease((t-o.wake)*3):.8}),flick=rnd(Math.floor(t*9),5)>.62?.35:1;ship("loyly-b",add([-13,9.5,-28],[-u*.10,u*.05,0]),16,{amb:.24,roll:.22+.035*u,glow:.35*flick,lamps:0});ship("espresso-b",add([-9,-5.5,-19],[u*.08,-u*.05,0]),16,{amb:.24,roll:-.16-.03*u,glow:.35*flick,lamps:0});
		wreck();drift({v:1.2,rocks:0,fog:.30});if(o.wake!=null){const y=t-o.wake;if(y>0){window_(m,1.4+3*Math.exp(-y*2));const w=m.spot(447,425);push(GLOW,w,(17*Math.exp(-y*1.6)+3)*ease(y*9),{ink:AMBER,a:.5*Math.exp(-y*1.2),d:m.d-.6});light(w,9*Math.exp(-y*1.2),AMBER)}}else window_(m,1.2);const x=u*.05,at=[mix(-16,14,(x*.9)%1),1.5+2*Math.sin(u*.33),-14];push(BALL,at,1.7,{ink:AMBER,seed:.4});light(at,2.6,AMBER);for(let i=0;i<26;i++){const p=[(rnd(i,1)-.5)*46+u*(rnd(i,4)-.5)*.5,(rnd(i,2)-.5)*24+u*(rnd(i,5)-.5)*.4,-8-rnd(i,3)*32];push(BUBBLE,p,.12+.42*rnd(i,6)**2,{ink:i%3?BONE:AMBER,a:.75})}},
	// The climb: the light gathers in a ring round the stove, first three, then more, faster and faster
	climb(u,b,o){const k=o.k||0,dim=o.count?1-ease((t-o.count[3]-.9)/1.8):0; // while it counts, the mug's lights are down, so that only the count is lit
		open(shake({at:[mix(-1,-3,k),mix(2,6,k),mix(16,1,k*k)],to:[mix(3,-5,k),mix(1,8,k),-40],fov:mix(48,58,k),roll:mix(0,-.22,k*k)},.25*k*k),{uRays:.3+.5*k,sun:.6+.4*k,uTrip:.62*k**4,uHub:()=>{const q=cam.screen([-10,10.5,-26]);return[q[0],q[1]]},uZoom:mix(2.2,1.1,k),uHole:.42,uTravel:B*.25,uTwist:mix(.2,1.3,k),...third()},{travel:-t*3-k*k*60,streak:.05+2.4*k**3});
		const m=mug(add(M,sway(.21,.17,1)),44,{broken:o.broken,amb:mix(o.count?mix(.74,.26,dim):.28,.5,ease(k*2)),lamp:1-.88*dim,roll:.06*(1-k)}),l=ship("loyly-b",add([-10,8.5,-26],sway(.6,.8,2)),17,{amb:mix(.3,.6,k),roll:.2*(1-k)*(1-k)-.05*k,glow:.4+1.3*k}),e=ship("espresso-b",add([-9,-6.5,-19],sway(.6,.8,3)),15,{amb:mix(.3,.6,k),roll:-.14*(1-k)});window_(m);steam(l,.4+.6*k,1+k);
		const st=l.spot(...P("loyly-b","stove"));wreck(st,k);const said=(o.count||[]).filter(x=>x<=t),four_=said.length>3,n=o.count?(four_?4+Math.floor(ease((k-.35)/.6)*6.99):3):FOLD+Math.floor(k*6.99),call=o.count?said.reduce((a,x)=>Math.max(a,Math.exp(-(t-x)*4)),0):0,turn=B*(Math.PI*2/12);for(let j=0;j<n;j++){const r=mix(9,3.4,k)+.8*Math.sin(B*Math.PI*2+j*2),a=turn*(1+2*k)+j*6.2832/n,row=o.count?1-ease((t-o.count[3]-1.1)/1.7):0,ink=o.count&&j<4?(j<3?AMBER:LEAF):j%3?AMBER:RED,step=Math.min(3.4,7.2/cam.proj[0]),place=j<4?add(add(add(cam.at,cam.f,15),cam.r,(j-1.5)*step),cam.u,-.6+.25*Math.sin(t*1.3+j)):st,f=x=>{const y=add(add(st,cam.r,Math.cos(x)*r),cam.u,Math.sin(x)*r*.62);return row>0&&j<4?mix3(y,place,row):y},on=o.count?(j<3?1:j===3?ease((t-o.count[3])*5):ease((4+ease((k-.35)/.6)*6.99-j)*2)):ease((k*6.99+FOLD-j)*2);if(call>.03){push(GLOW,f(a),mix(6,4.2,row)*call,{ink:HOT,a:.8*call});light(f(a),3*call,HOT)}push(BALL,add(f(a),cam.f,-Math.sin(a)*2),mix(1.9+1.3*call,1.55+.9*call,row)*on,{ink,seed:rnd(j),a:on});for(let i=1;i<16;i++)push(GLOW,f(a-i*.045),1.1*(1-i/16)*on*(1-row),{ink,a:.4*(1-i/16)*(1-row)})}
		if(o.count&&t<o.count[3]+.5){const p=add(add(add(cam.at,cam.f,15),cam.r,1.5*Math.min(3.4,7.2/cam.proj[0])),cam.u,-.6+.25*Math.sin(t*1.3+3)),x=t-o.count[3];push(RING,p,x<0?1.5:1.5+5*x,{age:x<0?.35:.35+x*1.3,ink:BONE,a:x<0?.45*ease((t-o.count[0]+.3)*3):.8*(1-x*2),seed:.3})}
		push(GLOW,st,mix(1,13,k*k),{ink:HOT,a:.5*k*k,d:l.d-1.2});light(st,5*k*k,HOT);sparks(st,(t*2)%1,Math.floor(t*2),Math.round(40*k),14*k,HOT);if(o.dark!=null)F.fade=1-ramp(t,o.dark,o.dark+.10)},
	// The round: the same ship three times, or four, wheeling about the mug
	round(u,b,o){const f=o.one?1:FOLD,v=o.four?1.35:1,turn=B*Math.PI*2/(o.four?14:18),none=o.sky==="duel",forge=o.build!=null,hit=pulse(6);
			// Two great wheels that lie on their side, the birds' above the coffee ships', so that nobody ever has to get out of the way: at the far end they are small, at the near end they fly past right in front of us
			const C=[0,0,none?-31:-39],tip=.25+.06*Math.sin(t*.13+(o.turn||0)),R1=none?21:28,R2=none?15:o.demo?21.5:20,wheel=(a,R,h,tip)=>[C[0]+Math.sin(a)*R,C[1]-Math.cos(a)*R*Math.sin(tip)+h,C[2]+Math.cos(a)*R*Math.cos(tip)];
			open({at:[1.5*Math.sin(t*.23),2+1.6*Math.sin(t*.19),4+1.5*Math.sin(t*.3)],to:[1.5*Math.sin(t*.17),-.6,-40],fov:56,roll:.24*Math.sin(B*.05)},{sunAt:[0,0,-420],sunR:92,uRays:o.one?.45:0,uTrip:o.one?0:.55,uHub:[0,0],uZoom:1,uHole:.30,uTravel:B*(o.four?.5:.25),uTwist:.65*Math.sin(B*.0982),...third(),...(o.wipe!=null?{uFold:0,uFoldTo:4,uWipe:o.wipe}:{})},{travel:-t*(o.four?40:12),streak:o.four?2.2:.5});
			const m=none?null:mug(C,(forge?26:o.demo?27:19)*(1+.05*hit*(forge?0:1)),{...(o.demo?{spin:B-clock.beat(t-u),demo:ease(u/1.2)}:{}),amb:.55+.3*hit,roll:.10*Math.sin(B*.3927),yaw:.62+.34*Math.sin(B*.196),tilt:.44+.16*Math.sin(B*.14+1),glow:1.5,a:forge?0:1,rings:true});let first;
			for(let j=0;j<f;j++){const a=turn+j*6.28318/f,g=-turn*.8+(j+.5)*6.28318/f,p=x=>wheel(x,R1,none?-5:-5.4,tip),q=x=>wheel(x,R2,o.one?12.5:none?7.9:9.6,.03),sa=p(a),la=q(g);
				const s=craft(sa,o.one?15:none?11.5:11,{to:sub(p(a+.05),sa),bank:.62}),l=bird(la,sub(q(g-.05),la),o.one?16:none?12.5:12,{roll:.12*Math.sin(t+j)});
				for(let i=1;i<20;i++){const x=i/20;for(const[path,at,w,ink,z]of[[p,a,-.17,AMBER,.9],[q,g,.17,RED,.8]]){const y=path(at+w*(1+x*3.2));push(GLOW,y,((1-x)*1.1+.2)*z,{ink,a:.32*(1-x)**1.5})}}if(!j)first=[s,l];if(forge)continue;
				const id=Math.floor(B),x=B-id,on=ramp(x,0,.05)*(1-ramp(x,.34,.52)),to=none?hit_(l,aim(l,id*4+j,[.3,.2,.7,.8])):hit_(m,aim(m,id*4+j,FACE)),mine=(id+j)%(o.demo?8:o.four?2:3)===0;if(mine)phaser(s.gun(1),to,on,0,.7,j+.1);if(mine)boom(to,since(id),o.demo?1.3:1.9,id*4+j,{n:20,life:.8});
				for(let k=0;k<NOTES;k++){const w=(B+k/NOTES)%1,n=Math.floor(B+k/NOTES),goal=none?s.at:m.at,off=[(rnd(n,j,k)-.5)*5,(rnd(n,j,k+9)-.5)*4,0];ball(l.gun(k&1),add(goal,off),[0,2.5,0],w,o.demo?.6:1.0,(k+j)%2?LEAF:AMBER,rnd(j,k))}}
			if(none)push(GLOW,C,9*(1+.3*hit),{ink:RED,a:.25+.3*hit});if(forge)build(m,...first,o.build);drift({v:o.four?18:7,clouds:4,rocks:2})},
	// The two of them, side by side, going round each other
	duel(u,b,o){const a=o.from!=null?o.from+u*(o.calm?.15:.36):t*.36+(o.turn||0)+.6,c=Math.cos(a),n=Math.sin(a),push_=ease(u/7);
		open(shake({at:[3.4*Math.sin(t*.21+1),1.2+1.6*Math.sin(t*.17),7-push_*3.2],to:[-.8*n,.4,-40],fov:50,roll:.16*Math.sin(t*.27)},o.calm?0:.10*pulse(6)+jolt(4,1.5,.4)),{sunAt:o.calm?[30,-52,-420]:[90,70,-420],sunR:120,uRays:.55,uTrip:(o.trip||0)*.8,uHub:sunHub,uZoom:1.4,uHole:.36,uTravel:B*.25,uTwist:.45*Math.sin(t*.1),...third()},{travel:-t*9,streak:.3});
		// They circle each other: whoever is in front fills the picture
		const wide=o.first?1.34-.34*ease((u-2)/5):1,at=add([-9.2*c*wide,-3.4+1.4*Math.sin(a*.7),-25+9.5*n],sway(.6,.8,3)),bird=apart(add([9.6*c*wide,3.4+1.4*Math.cos(a*.8),-26-9.5*n],sway(.7,.9,2)),at,20,UP,.60),way=norm(sub(bird,at)),run=[9.2*n,.6*Math.cos(a*.7),8.5*c];
		const e=craft(at,18-5*(wide-1)/.34,{to:mix3(add(mul(norm(run),.55),way,.75),[.42,.03,-.9],PEACE),bank:(-.30+.22*Math.sin(t*.7+1))*(1-PEACE)}),side=clamp((at[0]-bird[0])/9,-1,1),l=hawk(bird,18-5*(wide-1)/.34,{to:mix3([.80*side*(1.5-.5*side*side),-.34,.95-.45*side*side],[.42,.03,-.9],PEACE),bank:-side*(.10+.12*Math.sin(t*.8))*(1-PEACE)});steam(l);if(o.calm)return;spar(e,l);drift({v:5,rocks:o.first?0:3})},
	// On the coffee ship's tail, after the bird
	chase(u,b,o){const w=x=>[Math.sin(x*.27)*9+3*Math.sin(x*.61),Math.sin(x*.21+1)*4.4+1.6*Math.sin(x*.53),0],p=w(B),q=w(B+2.4),d=w(B+.6)[0]-w(B-.6)[0],rise=w(B+.6)[1]-w(B-.6)[1],hug=.5+.5*Math.sin(t*.42+1),at=[p[0]*.62-1.5*d,p[1]*.8+3.6,10-hug*3];
			open(shake({at,to:[q[0]*.62,q[1]*.62,-30],fov:62,roll:-d*.075},o.calm?0:.14*pulse(6)+jolt(4,1.5,.32)),{sunAt:o.calm?[60,50,-420]:[0,0,-420],sunR:110,uTrip:o.trip,uHub:()=>{const q=cam.screen([0,0,-420]);return[q[0],q[1]]},uZoom:1.2,uHole:.4,uTravel:B*.5,uTwist:.5,...third()},{travel:-t*(o.calm?16:46),streak:o.calm?.5:2.4});
			const e=craft([p[0],p[1]-1.4,-7],11.5,{to:[d*.30,rise*.10-.04,-1],bank:-d*.20,thrust:.9,amb:.6,lamps:0}),jink=[q[0]*1.5+5*Math.sin(B*.31),q[1]*1.4+5.5+2.5*Math.sin(B*.47),-30-6*hug],l=o.calm?null:bird(jink,[d*.55+.35*Math.cos(B*.31),rise*.3,-1],17,{roll:-d*.18+.12*Math.sin(t*2),amb:.6});if(l)steam(l,1,1.2);
			for(const x of[0,1]){const n=e.engine(x);push(GLOW,n,1.7*(1+.35*pulse(3)),{ink:RED,a:.7,d:e.d-3});for(let i=1;i<14;i++){const y=i/14;push(GLOW,add(n,[-d*.30*y*3,-rise*.3*y*3,y*7]),.75*(1-y)+.10,{ink:mix3(HOT,RED,y),a:.5*(1-y)**1.5,d:cam.depth(n)-y*7})}}
			if(o.calm)return;spar(e,l);drift({v:30,rocks:4,clouds:7})},
	// All light balls spent. One is left, and then it is not
	last(u,b,o){const L_=o.long||6,k=clamp(u/L_);F.fade=ease(u/.9);open({at:[0,1.2,13-u*.25],to:[0,.4,-40],fov:46},{uRays:0,sun:.18,sunAt:[62,40,-420]},{travel:-t*1.2,ink:.5});const e=ship("espresso-b",add([-4.5,-1.6,-19],sway(.3,.4,3)),17,{amb:.17,roll:-.10-.01*u,glow:.12+.25*(rnd(Math.floor(t*11),5)>.7?1:0)*(1-k),lamps:0});
		const y=u-(L_-2.0),on=y<0?1:Math.exp(-y*2.2)*(.6+.4*Math.sin(y*38)),p=[mix(-3,9,k),1.2+1.4*Math.sin(u*.7),-15];if(on>.02){push(BALL,p,1.9*on,{ink:AMBER,seed:.4});light(p,3.2*on,AMBER)}for(let i=0;i<7;i++){const x=y-i*.13;if(x>0&&x<3)push(STEAM,add(p,[.3*Math.sin(i*2+x),x*1.3,0]),.35+.5*x,{ink:BONE,a:.35*(1-x/3),seed:rnd(i,5)})}},
	// The opening: a galaxy in the dark, which turns out to be cream in the captain's coffee
	coffee(u,b,o){const k=o.k||0,z=-20,far=1.15*Math.exp(ease(k*1.04)*Math.log(27/1.15)),W=27,ship_=[0,0,z],mouth=[((690/1600)-.5)*W,(.5-335/934)*W*934/1600,z],look=mix3(mouth,[1.5,-.2,z],ease((k-.45)/.55));
		open({at:add(look,[0,0,far]),to:look,fov:50},{sunAt:[-150,95,-420],sunR:85,sun:ease((k-.35)*2.4),uRays:0,uStars:ease((k-.3)*3)},{travel:-t*3,ink:.5*ease((k-.3)*3)});
		const e=ship("espresso-a",ship_,W,{amb:mix(.30,.62,ease(k*1.6)),lamps:0,near:["close-1","close-2","close-3"]}),a0=t*.10,show=1-ease((k-.55)*2.4);
		if(show>0)for(let i=0;i<420;i++){const r=Math.sqrt(rnd(i,1)),arm=i%2*Math.PI,a=a0/(.25+r)*1.1+arm+r*4.6+(rnd(i,2)-.5)*(.9-.4*r),q=.078*r*W,p=add(mouth,[Math.cos(a)*q,Math.sin(a)*q*.235,.02]);push(GLOW,p,(.022+.05*rnd(i,3)**4)*W/27*(1.4-r*.5),{ink:i%7===0?AMBER:i%11===0?RED:BONE,a:show*(.5+.5*Math.sin(t*(1+rnd(i,4)*3)+i))*.75,d:e.d-.5})}
		push(GLOW,add(mouth,[0,0,.05]),.55,{ink:BONE,a:.55*show,d:e.d-.6});
		for(let i=0;i<9;i++){const id=Math.floor(t*1.6)-i,x=(t*1.6-id)/9;push(STEAM,add(mouth,[(rnd(id,1)-.5)*2.6+Math.sin(id+t)*.3,.4+x*4.6,.3]),.5+1.3*x,{ink:BONE,a:.30*ease(x*5)*(1-x)*ease((k-.4)*3),seed:rnd(id,2),d:e.d-.8})}},
	// The end: nobody won, the sauna is warm, and the last three balls go round and round
	truce(u,b,o){const k=o.k||0;open({at:[1,2.5,14+k*16],to:[3,1.5,-40],fov:48,roll:.02*Math.sin(t*.2)},{uRays:.35,sun:.8*(1-.5*k),uPlanet:[.1,-3.25,2.5,.9],uTrip:.3*(1-k),uHub:sunHub,uZoom:1.5,uHole:.4,uTravel:B*.125,uTwist:.2,uFold:3,uStep:Math.floor(B*3),uStepAge:B*3%1*.7},{travel:-t*1.5});
		const m=mug(add([13,3,-54],sway(.2,.17,1)),38,{broken:o.broken,amb:.42,roll:.02*Math.sin(t*.3)}),l=ship("loyly-b",add([-8,9,-34],sway(.4,.5,2)),14,{amb:.5,roll:.04*Math.sin(t*.4)}),e=ship("espresso-b",add([-10,-4.2,-24],sway(.35,.45,3)),15,{amb:.5});window_(m,1.6);foam(m);steam(l,.8);
		const c=m.at;for(let j=0;j<3;j++){const f=x=>{const a=x*Math.PI*2/3+j*2.094;return add(c,[Math.cos(a)*20,Math.sin(a)*7+2,4+Math.sin(a)*9])};push(BALL,f(B),1.7,{ink:[AMBER,RED,LEAF][j],seed:j*.3});for(let i=1;i<20;i++)push(GLOW,f(B-i*.05),1.0*(1-i/20),{ink:[AMBER,RED,LEAF][j],a:.4*(1-i/20)});light(f(B),1.6,[AMBER,RED,LEAF][j])}F.fade=1-ease((k-.86)/.14)},
	// ---- Before the war: one ship at a time, slowly, in the dark. A light glides along the hull
	// The coffee ship comes over our heads and goes on towards the only light there is
	pass(u,b,o){const L_=o.long||8,x=u/L_,k=x**1.5,at=[mix(-1.2,7,k),mix(6.4,8.6,k),mix(.5,-66,k)];open({at:[0,0,0],to:[mix(-.5,3.5,ease(x)),mix(15,6,ease(x*1.4)),-40],fov:60,roll:.05-.07*x},{sunAt:[62,40,-420]},{travel:-t*2.2,ink:.5});
		const e=craft(at,20,{to:[.10,.02,-1],bank:.05+.10*Math.sin(u*.4),thrust:.75+.2*pulse(2),amb:.42});light(e.local(.8*Math.cos(u*.8),-.6,mix(1.3,-1.4,ease(x*2.2))),3.4*(1-ease(x*2.2-1)),BONE);light(e.engine(0),1.6,RED);light(e.engine(1),1.6,RED)},
	// The bird: at first a red spark among the stars. It comes straight at us, never in a hurry, until there is nothing else to look at
	approach(u,b,o){const x=clamp(u/(o.long||9.3)),D=400*Math.pow(19.5/400,1-Math.pow(1-x,1.25)),off=1-ease(x*1.05);open({at:[0,0,0],to:[.5*Math.sin(t*.2),.3*Math.sin(t*.17),-40],fov:mix(40,48,x),roll:-.05+.07*x},{sunAt:[-120,-52,-420]},{travel:-t*1.5,ink:.4});
		const at=[D*(.13*off+.012*Math.sin(u*.8)),D*(.085*off+.075*ease(x*1.5-.5)),-D],l=hawk(at,23,{to:[-at[0]/D+.10*Math.sin(u*.55),mix(-.02,-.13,ease(x)),1],bank:.10*Math.sin(u*.7+.6),amb:mix(.10,.30,ease(x*1.3-.3)),flap:.12+.20*Math.sin(u*1.15),thrust:.8});steam(l,1.1,1.3);
		const near_=ease(x*1.6-.6),coal=l.local(0,.45,.1);light(coal,1.3+.5*pulse(3),AMBER);light(l.local(.9-.5*x,-.5,1.2),2.6*near_,BONE);light(l.local(-.8,.2,1.1),1.5*ease(x*2-.6),RED);
		// the stove is all that can be seen of it from far away
		push(GLOW,coal,Math.max(2.2,D*.016)*(1+.18*pulse(3)),{ink:RED,a:.85*(1-.65*near_)});push(GLOW,coal,Math.max(.8,D*.005),{ink:HOT,a:.9*(1-near_)})},
	// They pass each other for the first time, the sun coming up between them. Nobody says anything
	meet(u,b,o){const x=u/(o.long||8);open({at:[0,.4,9-u*.55],to:[0,.8,-40],fov:48,roll:.05*Math.sin(t*.3)},{sunAt:[0,8,-420],sunR:135},{travel:-t*3,ink:.5});
		const e=craft([mix(-23,13,x),-4.2+.4*Math.sin(t*.7),-19],17,{to:[1,-.05,.30],bank:.16+.05*Math.sin(t*.6),amb:.5}),l=hawk([mix(24,-13,x),7.4+.5*Math.sin(t*.6+1),-41],23,{to:[-1,-.16,.42],bank:-.10+.05*Math.sin(t*.5),amb:.5});steam(l);light(mix3(e.at,l.at,.5),1.2,HOT)},
	// ---- The worlds (world.js)
	// A race up a river of coffee, between dunes of milk foam and under the handles of cups long forgotten, into the sun. spiral: the camera starts far behind and closes in, turning all the way round once on the way; how many seconds that takes
	dunes(u,b,o){const v=44,Z=-(o.from||0)-u*v,x0=RIVER,cx=x0(Z)+2.2*Math.sin(u*1.1),high=6.6+1.5*Math.sin(u*.9+1),next=x0(Z-34),d=(x0(Z-12)-x0(Z+4))/16,x_=o.spiral?clamp(u/o.spiral):1,spin=o.spiral?ease(x_)*Math.PI*2:0,down=(1-ease(u/1.7))**1.5,rise=ease(1-(o.left??99)/1.5)**1.5,back=o.spiral?66*Math.pow(18/66,x_)-21:0,wide_=o.spiral?clamp(back/45):0;
		open(shake({at:[cx+(o.spiral?2.6*Math.sin(spin):0),high+4.5*wide_+(o.spiral?1.3*(1-Math.cos(spin)):0)+26*down+20*rise,Z],to:[mix(mix(cx,next,.8),x0(Z-24-back),wide_),mix(high-.9,6.2,o.spiral?.7:0)+10*down+34*rise,Z-34-back],fov:mix(64,56,wide_),roll:-d*.8+spin},.05*pulse(6)),{sunAt:[x0(Z-150)*.4,Z*0+46,Z-420],sunR:118,uRays:0},{travel:0,streak:.02,ink:0});F.back.uStars=.8;F.world={is:"dunes"};
		const g=(ahead,side,y,s)=>{const f=x=>{const up=16*ease(1-((o.left??99)+u-x)/1.5)**1.5,z=-(o.from||0)-x*v-ahead-(o.spiral?66*Math.pow(18/66,clamp(x/o.spiral,0,1.1))-21:0)-3*Math.sin(x*.7+s);return[x0(z)+side(x),y(x)+up,z]},a=f(u),n=sub(f(u+.1),f(u-.1));return{at:a,way:[n[0]*1.2,n[1]*1.5,n[2]]}};
		const E_=g(21,x=>-3.6+2.6*Math.sin(x*.8),x=>4.3+1.1*Math.sin(x*1.3),0),L_=g(31,x=>5.0+1.8*Math.sin(x*.8+.5),x=>9.6+1.2*Math.sin(x*1.1+2),2),bank=x=>Math.cos(x*.8)*.42;
		const e=craft(E_.at,9.6,{to:E_.way,bank:-bank(u)-d*.5,thrust:.95,amb:.55,fog:0}),l=hawk(L_.at,11,{to:L_.way,bank:-bank(u+.6)-d*.5,thrust:.9,amb:.55,fog:0});steam(l,.8,1);
		// the coffee flies up behind them
		for(const[s,k,ink]of[[e,1,AMBER],[l,.6,RED]]){for(let i=0;i<16;i++){const id=Math.floor(t*16)-i,y=(t*16-id)/16,z=s.at[2]+2+y*20,h=rnd(id,k*9);push(STEAM,[RIVER(z)+s.at[0]-RIVER(s.at[2])+(h-.5)*3*(1+y),.5+2.4*y*(1-y)*k*(1+h),z],(.5+1.5*y)*k,{ink:BONE,a:.42*(1-y)*ease(y*8)*k,seed:h})}for(const i of[0,1]){const p=s.engine(i);light(p,.7,ink);for(let j=1;j<12;j++)push(GLOW,add(p,[0,0,j*.55]),.42*(1-j/12)+.08,{ink:mix3(HOT,RED,j/12),a:.5*(1-j/12)})}}
		// and on the beat a light ball comes down out of the sky, and goes off in the river or in the foam
		landing(B-3,B+2,2,1,(q,i)=>{const at_=clock.time(q),z=-(o.from||0)-(at_-(t-u))*v-46-14*rnd(i,3),side=(i%2?1:-1)*(9+9*rnd(i,4)),to=[RIVER(z)+side,3+2*rnd(i,5),z],ink=i%4<2?LEAF:AMBER;ball(add(to,[side*1.5,46,-60]),to,[0,4,0],(B-q+2)/2,1.8,ink,rnd(i,6));const a=since(q);if(a>=0){boom(to,a,3.4,i*3+5,{n:60});light(add(to,[0,2,0]),9*Math.exp(-a*3.4),ink)}})},
	// The whirlpool: the coffee goes round one way and we the other, faster and faster, down into the dark. If both went the same way, nothing would seem to turn
	swirl(u,b,o){const L_=o.long||8.4,k=u/L_,v=mix(30,52,k),Z=-(30*u+22*u*u/(2*L_)),lap=2.6-(.75*u+.105*u*u),f=FUNNEL,on=(z,a,r)=>{const c=f(z);return[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,z]},up_=a=>[-Math.cos(a),-Math.sin(a),0];
		const at=on(Z,lap,5.4),to=on(Z-20,lap-.30,3.0),drop=ease((u-L_+1.7)/1.6);open(shake({at,to,fov:mix(68,86,k),roll:lap+Math.PI/2},.05*pulse(6)+.1*k),{sun:0,uRays:0},{ink:0});F.world={is:"swirl",whole:true,fold:FOLD,beat:pulse(4),k:drop};
		const go=(ahead,off,r)=>{const z=Z-ahead,a=x=>lap+off(u+x),p=on(z,a(0),r),q=on(z-4,a(0)-.12+off(u+.08)-off(u),r);return{at:p,way:sub(q,p),up:up_(a(0))}};
		const A=go(mix(12,14,k)+60*drop,x=>-.62+.35*Math.sin(x*.9),5.0),C=go(mix(19,15.5,k)+44*drop,x=>1.75+.45*Math.sin(x*.7+1),3.7),e=craft(A.at,8.2,{to:A.way,up:A.up,bank:.35*Math.cos(u*.9),thrust:.95,amb:.55*(1-drop),fog:0}),l=hawk(C.at,9,{to:C.way,up:C.up,bank:.30*Math.cos(u*.7+1),thrust:.9,amb:.55*(1-drop),fog:0});
		for(const[s,ink]of[[e,AMBER],[l,RED]])for(const i of[0,1]){const p=s.engine(i);light(p,.8*(1-drop),ink);const a0=Math.atan2(p[1]-f(p[2])[1],p[0]-f(p[2])[0]),r0=Math.hypot(p[1]-f(p[2])[1],p[0]-f(p[2])[0]);for(let j=1;j<16;j++)push(GLOW,on(p[2]+j*.8,a0+j*.03,r0),.40*(1-j/16)+.07,{ink:mix3(HOT,ink,j/16),a:.5*(1-j/16)*(1-drop)})}
		// what the war has left behind goes round with us
		["coffee-spoon","bottle-cap","cube-panel","bucket","hull-2","coffee-spoon","bench-plank","engine-cap","cube-panel","bottle-cap"].forEach((is,i)=>{const len_=110,d=((rnd(i,11)*len_-u*(5+7*rnd(i,12))*2.2)%len_+len_)%len_+3,z=Z-d,a=rnd(i,13)*6.283+u*(1.1+.8*rnd(i,14)),big={"coffee-spoon":2.4,"cube-panel":2.2,bucket:2}[is]||1.8;ship(is,on(z,a,8.4-1.2*rnd(i,15)),big,{roll:a*2+t*(rnd(i,16)-.5)*4,lamps:0,amb:.5*(1-drop)*ease(d/6),a:ease((d-24)/8)*ease((105-d)/20),fog:clamp(d/130),glow:.4})});
		// light balls, as many as the music has notes, on the far side of the spiral
		for(let j=0;j<FOLD;j++){const ink=[AMBER,RED,LEAF,BONE][j],h=x=>on(Z-26-6*Math.sin(x*.5+j),lap*.35+(x*Math.PI*2/8)+j*6.2832/FOLD,6.8),p=h(B);if(drop>=1)continue;push(BALL,p,1.0*(1-drop),{ink,seed:j*.2});light(p,(2.4+1.4*pulse())*(1-drop),ink);for(let i=1;i<20;i++)push(GLOW,h(B-i*.06),.6*(1-i/20),{ink,a:.42*(1-i/20)*(1-drop)})}
		light(add(at,mul(cam.f,9)),1.5*(1-drop),HOT);F.fade=1-ease((u-L_+.55)/.5)},
	// The bridge of the coffee ship. The captain has seen wars before
	// push: how much closer to the captain we get during the shot. dip: when the lights go down for a moment
	bridge(u,b,o){SHOT.wide(u,b,{...o,far:true});const up=o.nobody?ease((t-o.nobody)*1.4):1; // nobody: when the empty bridge cheers up
		const calm=o.sky==="empty"||o.quiet||o.calm,hit=calm?0:jolt(4,1.5,1),n=(o.near||0)+.12*ease(u/8)+(o.push||0)*ease(u/11.2),dip=o.dip?(y=>y<0?1:y<.22?.35:y<.42?1:y<.60?.5:mix(.5,1,ease((y-.6)/1.5)))(t-o.dip):1,w=6.05*(1+.34*n),off=o.nobody?[.10+.9*n,.24+.5*n]:[-.06+.98*n,-.10+.30*n];
		const tall=clamp((1-engine.aspect)*2.5,0,1),low=3/cam.proj[1];off[0]=mix(off[0],(o.nobody?.17:.27)*w,tall);off[1]=mix(off[1],Math.min(off[1],w/3-low-.03),tall); // a tall screen looks at the captain, or at the cup left behind
		room(o.nobody?"bridge-empty":"bridge",w,[off[0]+hit*.02*Math.sin(t*61),off[1]+hit*.03*Math.sin(t*53)],{amb:o.nobody?.17+.26*up+.12*up*pulse(4):(.34+.30*hit+.06*pulse(5))*dip,glow:o.nobody?.25+up*(.9+.9*pulse(3)):(.9+.5*pulse(3))*dip,roll:hit*.008*Math.sin(t*47)});
		const z=w/6.05,p=add(add(add(cam.at,cam.f,2.9),cam.r,off[0]-(o.nobody?.212:.202)*w),cam.u,off[1]-(o.nobody?.224:.150)*w);for(let i=0;i<7;i++){const id=Math.floor(t*1.8)-i,x=(t*1.8-id)/7;push(STEAM,add(add(p,cam.u,(.02+.55*x)*z),cam.r,((rnd(id,1)-.5)*.10+.05*Math.sin(id+t)*x)*z),(.05+.11*x)*z,{ink:BONE,a:.5*ease(x*6)*(1-x),seed:rnd(id,2),d:-150})}
		light(add(cam.at,cam.f,4),.9*hit,HOT)},
	// The mug's sauna, as painted: water on the stove on every other bar, and nobody says a word
	// In through the hole in the mug, up the shaft full of beer, through the foam into the sauna, past him and out of the window. A, C: when we are in, and when we are through the foam
	leak(u,b,o){const L_=o.long||7.8,A=2.1,C=L_-2.55,seen=p=>[.5+.5*dot(sub(p,cam.at),cam.r)*cam.proj[0]/Math.max(.1,cam.depth(p)),.5+.5*dot(sub(p,cam.at),cam.u)*cam.proj[1]/Math.max(.1,cam.depth(p))];
		if(u<A){const x=u/A,far=70*(1-x**1.7)+8;open(shake({at:[-8*(1-x)**2,-3*(1-x)**2,far-62],to:[-8*(1-x)**2,-3*(1-x)**2,far-162],fov:mix(48,66,ease(x)),roll:.10*(1-x)-.16*x},.05*pulse(6)),{sunAt:[60,60,-420],uRays:.4},{travel:-t*6-u*u*14,streak:.3+x});
			const m=mug([0,0,0],50,{broken:1,yaw:.50,tilt:-.30,roll:.05,amb:.62+.1*pulse(),glow:1.4}),h=m.local(CUP.hole[0]+.03,CUP.hole[1]+.02,CUP.hole[2]-.05);m.at=sub([0,0,-65],h);m.d=cam.depth(m.at);window_(m);foam(m);
			const l=bird(add([19-3*x,15+4*x,-66],sway(.7,.9,2)),[-.9,-.1,.5],15,{}),e=craft(add([-23-5*x,-9-4*x,-58],sway(.6,.8,3)),15,{to:[.75,.15,-.6],bank:.2});steam(l);fight(e,l,m,true,.75);
			for(let i=0;i<22;i++){const y=(rnd(i,31)+t*.09)%1,p=add(add([0,0,-65],[(rnd(i,32)-.5)*34*y,(rnd(i,33)-.5)*26*y,62*y]),[0,0,0]);push(BUBBLE,p,.25+.9*rnd(i,34)**2,{ink:i%3?AMBER:BONE,a:.8*ease(y*6)*ease((cam.at[2]-p[2]-1)/5)})}
			const c=seen([0,0,-65]),q=ramp(x,.66,.93);if(q>0)F.orbs=[[mix(c[0],.5,q),mix(c[1],.5,q),.05+2.6*q**2.2,Math.min(1,q*6)+ease((x-.80)/.18)]];return}
		if(u<C){const y=(u-A)/(C-A),z=-2+(LEAK_END+4)*(.82*y+.18*y*y),W=LEAKWAY,c=W(z),n=W(z-9),at=[c[0]+1.3*Math.sin(u*1.7),c[1]+1.1*Math.sin(u*1.3+1),z];
			open({at,to:[n[0],n[1],z-9],fov:72,roll:.22*Math.sin(u*.9)-.15},{sun:0,uRays:0},{ink:0});F.world={is:"leak",whole:true,beat:pulse(4),k:ease(y*1.05)};F.ripple=[.5,.5,.95,.30];
			light(add(at,[2,1,-9]),1.5,AMBER);for(let j=0;j<2;j++){const g=x=>{const a=x*Math.PI*2/8+j*3.14,k=W(z-15-3*j);return[k[0]+Math.cos(a)*3.2,k[1]+Math.sin(a)*3,z-15-3*j]};const p=g(B),ink=j?LEAF:HOT;push(BALL,p,.62,{ink,seed:j*.3});light(p,1.7,ink);for(let i=1;i<12;i++)push(GLOW,g(B-i*.07),.4*(1-i/12),{ink,a:.4*(1-i/12)})}
			for(let i=0;i<130;i++){const len_=46,d=((rnd(i,21)*len_+z*.55+u*2.4*rnd(i,25))%len_+len_)%len_+1.2,zz=z-d,k=W(zz),a=rnd(i,22)*6.283+.3*Math.sin(u*2+i),r=5.2*Math.sqrt(rnd(i,23)),s=.07+.34*rnd(i,24)**3;push(BUBBLE,[k[0]+Math.cos(a)*r,k[1]+Math.sin(a)*r,zz],s,{ink:i%4?AMBER:BONE,a:.85*ease((d-1.2)/2)*ease((len_-d)/14)})}
			const bub=(i,from,x0,y0,r)=>{const x=(u-from)/.85;return x>0&&x<1?[.5+x0*(.25+1.5*x*x),.5+y0*(.25+1.5*x*x),r*(.12+1.1*x*x),-ease(x*5)]:[0,0,0,0]},in_=1-ease((u-A)/.75);if(u>C-.30)F.mist=ease((u-C+.30)/.28);
			F.orbs=[bub(0,A+.5,.32,.20,.30),bub(1,A+1.25,-.36,-.12,.36),bub(2,A+2.1,.24,-.30,.34),in_>0?[.5,.5,3,2*in_]:[0,0,0,0]];return}
		// the foam gives way, and there he sits
		const y=(u-C)/(L_-C),z=mix(1.6,-20,y**1.75),out=ease((y-.45)/.55);open({at:[mix(-.9,0,ease(y*1.4)),mix(3.6,4.4,ease(y*1.3)),z],to:[mix(1.6,0,ease(y*1.5)),mix(3.7,4.5,ease(y*1.3)),z-14],fov:mix(66,56,y),roll:-.12*(1-y),least:.29},{sunAt:[-70,60,-420],sunR:110,uRays:.5},{travel:-t*4,streak:.2+.5*out});
		F.world={is:"room",beat:pulse(4)};F.mist=1-ease((u-C)/.60);push(GLOW,[-3.9,3.3,-11.9],2.0,{ink:RED,a:.20+.10*pulse(4)});light([-3.9,3.4,-11.4],1.5,AMBER);
		for(let i=0;i<16;i++){const id=Math.floor(t*7)-i,q=(t*7-id)/16;push(STEAM,[-3.9+(rnd(id,1)-.5)*1.5+q,3.2+4.4*q,-11.9+(rnd(id,2)-.5)*1.5+2*q],.5+1.7*q,{ink:mix3(BONE,AMBER,.3),a:.34*ease(q*7)*(1-q),seed:rnd(id,3),roll:rnd(id,4)*6})}
		const l=bird(add([13,13,-62],sway(.7,.9,2)),[-.8,-.15,.4],15,{}),e=craft(add([-13,-3,-54],sway(.6,.8,3)),14,{to:[.7,.25,-.5],bank:.2});steam(l);spar(e,l,ease(y*3))},
	// The same battle, seen in a drop of beer that comes floating past, and that somebody hits in the end
	drop(u,b,o){const L_=o.long||7.6,end=L_-1.15;SHOT.wide(u,b,o);const x=ease(u/2.1),x2=clamp((u-2.1)/(end-2.1)),at=[mix(1.12,.5,x)+.03*Math.sin(u*1.1)*x,mix(.80,.5,x)+.03*Math.sin(u*1.5+1)*x],fit=Math.min(1,cam.proj[1]/cam.proj[0]*.95),r=(mix(.10,.40,x)+.05*x2+.006*pulse(3))*fit;
		if(u<end){F.orbs=[[at[0],at[1],r,1],[at[0]+(r*.80+.05*Math.sin(u*.7))*fit,at[1]-r*.62-.06*(1-fit),(.055+.01*Math.sin(u*2))*fit,1],[at[0]-r*.72*fit,at[1]+r*.95+.02*Math.sin(u*1.3),.032*fit,1]];
			const q=clamp((u-end+1.0)/1.0);if(q>0){const p=add(add(add(cam.at,cam.f,mix(34,7,q)),cam.r,mix(17,1.1,q)),cam.u,mix(-9,.2,q)+3*Math.sin(q*3.14));push(BALL,p,.75,{ink:LEAF,seed:.3,d:.6});for(let i=1;i<14;i++){const k=Math.max(0,q-i*.02);push(GLOW,add(add(add(cam.at,cam.f,mix(34,7,k)),cam.r,mix(17,1.1,k)),cam.u,mix(-9,.2,k)+3*Math.sin(k*3.14)),.5*(1-i/14),{ink:LEAF,a:.4*(1-i/14)})}}return}
		const y=u-end,c=add(cam.at,cam.f,8),fly=(a,v,s)=>[.5+Math.cos(a)*(.16+v*y)*.62,.5+Math.sin(a)*(.16+v*y),s*fit*(1+.5*y),1-ease((y-.55)/.55)];F.orbs=[fly(.5,.95,.20),fly(2.3,.80,.25),fly(3.9,1.05,.17),fly(5.4,.75,.22)];
		boom(c,y,2.0,77,{n:60});sparks(c,y,78,70,11,AMBER);push(GLOW,c,8*Math.exp(-y*4),{ink:LEAF,a:.6*Math.exp(-y*4)});for(let i=0;i<70;i++){const a=rnd(i,41)*6.283,v=(2+9*rnd(i,42))*(1-Math.exp(-y*2.2))/1.2;push(BUBBLE,add(add(add(c,cam.r,Math.cos(a)*v),cam.u,Math.sin(a)*v),cam.f,(rnd(i,43)-.5)*6),.07+.30*rnd(i,44)**2,{ink:i%4?AMBER:BONE,a:.9*(1-ease(y/1.1))})}},
	// ---- The flights, in real 3D. The way is found by itself, or comes from a hand on the page: o.hand = {x, y, k}, x and y from -1 to 1
	// Low over the mug, down in the trench, towards the lit window at its end
	trench(u,b,o){const four=o.four,v=four?15:12,Z=x=>-x*v,way=x=>led(o.hand,[.62*Math.sin(x*.21)+.22*Math.sin(x*.47+1),.5*Math.sin(x*.16+2)+.2*Math.sin(x*.39)]),pos=x=>{const w=way(x);return[w[0]*2.6,3.1+w[1]*1.35,Z(x)]},at=pos(B),next=pos(B+1.1),turn=(way(B+.5)[0]-way(B-.5)[0]);
		open(shake({at,to:add(next,[0,.15,-6]),fov:four?74:66,roll:-turn*.75},.05+.10*pulse(6)+jolt(4,1.5,.16)),{sunAt:[at[0]*.8,34,at[2]-420],sunR:125,uRays:.7,uTrip:(o.trip||0)*1.1,uHub:()=>{const q=cam.screen([at[0]*.8,34,at[2]-420]);return[q[0],q[1]]},uZoom:1.2,uHole:.5,uTravel:B*.25,uTwist:.4,...third()},{travel:0,streak:four?5:2.5});
		const f=NOTES;F.solid.push({is:"hull",beat:pulse(5),fold:FOLD,step:-Math.floor(B*f)+3000*f,age:(B*f%1)/f*2,green:four?.8:0});
		const lead=four?1.6:1.2,wall=(x,i)=>{const s=rnd(i,1)<.5?-1:1;return[s*mix(3.9,4.5,rnd(i,2)),1+4*rnd(i,3),Z(x)-26-10*rnd(i,4)]};
		// our guns: a pair on every note, from under the camera into the walls ahead
		landing(B-7,B+1,1/f,0,(q,i)=>{if(rnd(i,9)<.25)return;const to=wall(q,i),from=add(add(add(at,cam.r,(i&1?1:-1)*1.5),cam.u,-1.15),cam.f,2.2);bolt(from,to,(B-q+.5)/.5,.75,i%f?RED:HOT);const a=since(q);if(a>=0&&to[2]<at[2]-1)boom(to,a,i%f?1.0:2.1,i,{n:i%f?12:46,life:1.1,way:[to[0]>0?-.6:.6,.3,.5]})});
		// light balls come up from towers and go past us
		landing(B-1,B+3,four?1:2,four?.5:1,(q,i)=>{const s=rnd(i,21)<.5?-1:1,a=[s*3.4,1,Z(q)-52],c=pos(q);ball(a,[c[0]+s*(1.2+rnd(i,22)),c[1]+(rnd(i,23)-.4)*2,c[2]+3],[-s*3,3.5,0],(B-q+lead*1.8)/(lead*1.8),.85,i%2?LEAF:AMBER,rnd(i,24))});
		{const w=pos(B+.55),D=o.end!=null?(o.end-B)*v:99,dive=ease((20-D)/17),q=mix3([w[0]*.9,w[1]-.15,0],[0,3.1,0],ease((34-D)/20));ship("espresso-behind",[q[0],q[1],at[2]-9.5-26*dive*dive],4.6,{roll:turn*1.3,amb:.5})}
		light(add(at,[0,.5,-6]),.9,HOT);
		if(o.end!=null){const D=(o.end-B)*v;if(D>0&&D<150){const m=mug([0,0,0],34,{window:[0,3.3,at[2]-D],yaw:0,tilt:0,amb:.34,glow:1.7,fog:clamp((D-40)/130,0,.6)});window_(m,1.8);light([0,3.3,at[2]-D+3],3,AMBER)}}},
	// Inside: benches without end, and the whole room rolls up round us
	inside(u,b,o){const four=o.four,v=four?13:9,c=o.curl??(four?mix(.3,1,ease((u-.4)/3)):mix(.12,1,ease((u-1)/4.8))),way=x=>led(o.hand,[.6*Math.sin(x*.19+1)+.2*Math.sin(x*.43),.45*Math.sin(x*.15)+.2*Math.sin(x*.37+2)]),w=way(B),n=way(B+1),base=mix(4.2,SAUNA.R,c),z=-B*v,lap=t*.42,hug=3.9*c*(1-(o.hand?.k||0)),at=[w[0]*mix(5,1.2,c)+Math.sin(lap)*hug,base+w[1]*mix(.9,1.2,c)-Math.cos(lap)*hug,z];
		open(shake({at,to:[n[0]*mix(5,2.6,c)*1.05+Math.sin(lap+.25)*hug*.72,mix(3.2,SAUNA.R,c)+n[1]*mix(.9,2.6,c)*.9-Math.cos(lap+.25)*hug*.72,z-11],fov:mix(62,82,c),roll:c*c*(u-1)*.30-(n[0]-w[0])*.6},.06*pulse(6)),{sun:0,uRays:0,uFill:[.030,.0075,.002]},{ink:0});
		const f=FOLD;F.solid.push({is:"sauna",curl:c,beat:pulse(4),fold:f,step:(four?1:-1)*-Math.floor(B)+12000,age:.12+(B%1)*.8,lit:.62+.10*pulse(3),behind:3});
		// the stove at the far end, red hot, and the steam that rolls towards us
		const deep=[0,mix(5,SAUNA.R,c),z-104];push(GLOW,deep,mix(26,30,c)*(1+.10*pulse()),{ink:RED,a:.75});push(GLOW,deep,11*(1+.15*pulse()),{ink:HOT,a:1.1});light([0,base,z-16],1.4,AMBER);light([0,base,z-40],2.4,AMBER);
		for(let i=0;i<34;i++){const id=Math.floor((B*v)/3.4)+i-1,zz=-id*3.4,d=at[2]-zz;if(d<1.5||d>100)continue;const a=rnd(id,1)*6.283,r=mix(5.5,SAUNA.R*.55,c)*(.45+.6*rnd(id,2)),p=[Math.cos(a)*r,Math.max(c>.9?-99:1.6,base+Math.sin(a)*r),zz];push(STEAM,p,1.7+2.2*rnd(id,3),{ink:AMBER,a:.17*ease((d-1.5)/7),seed:rnd(id,4),roll:a+t*.12})}
		// light balls stroll through the room, three or four at a time, and light up the faces
		for(let j=0;j<f;j++){const g=x=>{const a=x*Math.PI*2/8+j*6.2832/f;return[Math.cos(a)*mix(4.6,5.0,c),Math.max(c>.9?-99:2,base+Math.sin(a)*mix(1.8,5.0,c)),-x*v-15-3*Math.sin(x*.8+j)]},p=g(B),ink=[AMBER,RED,LEAF,BONE][j];push(BALL,p,1.15,{ink,seed:j*.23});for(let i=1;i<18;i++)push(GLOW,g(B-i*.022),.62*(1-i/18),{ink,a:.42*(1-i/18)});light(p,1.5+.6*pulse(),ink)}},
};
const foam=m=>{if(m.broken){const p=m.local(...CUP.hole);bubbles(p,13,30,5,1,3.4);light(p,1.6,AMBER);push(GLOW,p,7,{ink:RED,a:.22,d:m.d-m.side*.6});sparks(p,(t*1.5)%1,Math.floor(t*1.5),18,8,HOT)}};
// What is left of the last fight, turning slowly. When the climb begins it is drawn into the stove
const around=(p,i)=>{for(const s of F.ships){if(!s.craft||s.a===0)continue;const q=sub(p,s.at),out=norm([rnd(i,91)-.5,q[1]<0?-1:1,-.6]);p=apart(p,s.at,s.side*1.45+1.5,out)}return p};
const wreck=(to,k=0)=>{const all=["bucket","hull-2","coffee-spoon","engine-cap","bench-plank","cube-panel","bottle-cap","hull-1","bench-plank","bottle-cap","hull-2","cube-panel"].filter(n=>parts[n]);
	all.forEach((is,i)=>{const z=is==="coffee-spoon"?-7:-22-14*rnd(i,31),wide=(12-z)*.62,a=t*.05*(.5+rnd(i,32))+rnd(i,33)*6.28,rest=[2+wide*(((i*.754878+.12)%1)*2-1)+1.6*Math.sin(a),1.5+wide*.52*(((i*.56984+.3)%1)*2-1)+1.1*Math.cos(a*1.3),z],home=around(rest,i),q=to?ease((k*1.5-.5*rnd(i,34))**2):0;
		if(q>=.99)return;const w=({bucket:2.4,"coffee-spoon":.75,"bench-plank":.9,"bottle-cap":1.5,"cube-panel":3.4,"engine-cap":2.8}[is]||3.4)*(is==="coffee-spoon"?1:1.25)*(1-q*.8),swirl=q*(1-q)*6,above=to&&add(to,UP,21),p=to?add(mix3(mix3(home,above,q),mix3(above,to,q),q),[Math.sin(a+q*9)*swirl*.5,0,Math.cos(a+q*9)*swirl*.5]):home;
		ship(is,p,w,{amb:.26+.3*q,roll:rnd(i,35)*6.28+(i%2?1:-1)*(t*.16*(.4+rnd(i,36))+q*q*9),glow:.3,lamps:0,fog:clamp((-z-10)/50)})})};
const room=(is,w,off,o)=>{F.ships.push({...engine.place({is,at:add(add(add(cam.at,cam.f,3),cam.r,off[0]),cam.u,off[1]),w,lamps:0,fog:0,...o},cam),back:-120})};
function window_(m,k=1){const w=P(m.is,"window");if(!w)return;const c=w.reduce((a,q)=>[a[0]+q[0]/4,a[1]+q[1]/4],[0,0]),p=m.spot(...c);push(GLOW,p,m.w*.15,{ink:AMBER,a:.12*k*(1+.3*Math.sin(t*3)*Math.sin(t*7.3)),d:m.d-m.side*.55});steam(m,.55*k,.28)}

return function(time,shot,o={}){t=time;B=clock.beat(t);NOTES=o.straight?4:3;PSY=o.psy||0;FACE=FRONT;FOLD=o.four?4:3;DAY=o.day??1;FAR=o.far_??0;FIRST=o.first??-1e9;VEIL=o.veil||[0,0];LAMP=o.build!=null?0:1;CEASE=o.cease?clock.beat(o.cease):1e9;PEACE=o.cease?ease((t-o.cease)/1.6):0;F={t,solid:[],marks:[],ships:[],inks:[],lights:[],fade:1,warp:0,hub:[.5,.5]};const u=o.u??0;
	let was=null;const ago=.022;if(u>ago+.01&&/^(trench|inside|dunes|swirl|leak)$/.test(shot)){PEEK=true;t=time-ago;B=clock.beat(t);try{SHOT[shot](u-ago,B,{...o,u:u-ago,left:o.left==null?o.left:o.left+ago})}catch(e){if(e!==SEEN)throw e;was=cam}finally{PEEK=false}t=time;B=clock.beat(t)}
	SHOT[shot](u,B,o);if(was&&Math.hypot(...sub(was.at,cam.at))<3&&dot(was.f,cam.f)>.9)F.was=was;const calm=o.calm||/adrift|coffee|truce|last|pass|approach|meet|leak/.test(shot)?0:shot==="climb"?(o.k||0)*.6:o.sky==="empty"?0:1;F.mist=Math.max(F.mist||0,o.mist||0);F.jolt=(1-PEACE)*calm*(jolt(4,1.5,.7)+.25*pulse(7));if(o.four&&o.wipe!=null)F.warp=(1-o.wipe)**3*.7;return F};
}

// Which shot is on at a moment. [seconds, shot, options], each cut jumps to the nearest beat. Spoken lines are acted out:
//  10.5 room for mankind  18.5 and destroy enemies  40.9 status report  43.4 shields: zero  46.5 engines: two  48.5 crew: numb
//  65.1 fire something  66.8 at whom, captain?  72.9 surprise me  105.1 there is no enemy, captain  110.4 then make one
//  143.3 enemy created  147.1 approach to twinkler range  151.3 three  152.3 three  153.2 three  154.2 four  165.1 zero two numb
//  180.5 full speed  184.7 no destination  187.8 a passable day to die  246.1 status report  249.3 all light balls expended  252.1 crew: zero  255.6 morale: excellent
// The trench always ends at the lit window, and the next shot is inside it
const DUEL={sky:"duel"},CALM={sky:"duel",calm:1},SHOT1=75.6,HIDE=66.16,FORGE=[111.4,143.0],CUTS=[
	[0,"coffee"],
	// one ship at a time in the dark, then both, and nobody shoots
	[21.2,"pass",{long:7.9}],[29.1,"approach",{long:11.3}],
	[40.4,"bridge",{...CALM,off:9,push:.85,dip:44.25}],
	[51.4,"meet",{long:7.9}],[59.3,"duel",{...CALM,from:.35}],[64.3,"bridge",{...CALM,off:6,near:.1,push:1.0}],
	// the first shot, one against one
	[SHOT1,"duel",{...DUEL,from:.45,first:1}],[83.6,"chase",DUEL],[91.5,"duel",{...DUEL,from:3.4}],[97.4,"charge",DUEL],[101.2,"duel",{...DUEL,from:.2,cease:102.7}],
	[104.9,"bridge",{sky:"empty",near:.4}],
	[111.4,"wide",{forge:1}],[119.3,"round",{forge:1,one:1}],[125.2,"bird",{forge:1}],[131.1,"round",{forge:1,one:1,turn:2}],[137.0,"wide",{forge:1,turn:9}],
	[143.1,"adrift",{wake:143.6}],[145.3,"bridge",{near:.6,quiet:1,lit:.84}],[151.0,"climb",{count:[151.28,152.26,153.21,154.25],dark:166.62}],
	[167.05,"round",{wipe:1,demo:1}],[174.8,"wide"],[178.8,"bridge",{near:.5}],[181.7,"trench"],[189.5,"inside"],[197.3,"sauna"],[201.2,"dunes",{spiral:7.8,from:14}],[209.0,"wide",{broken:1}],
	[214.4,"leak",{long:7.75}],[222.2,"climb",{broken:1}],
	[229.2,"drop",{broken:1,long:7.65}],[236.8,"swirl",{long:8.35}],
	[245.2,"last",{long:5.9}],[251.1,"bridge",{near:.02,quiet:1,broken:1,nobody:255.6}],
	[258.8,"inside",{curl:1}],[266.5,"round",{demo:1}],[274.2,"trench"],[281.9,"inside",{curl:1}],
	[287.0,"adrift",{broken:1,out:1}],[290.4,"round",{three:1}],[298.1,"dunes",{three:1,from:924}],[302.4,"wide",{three:1,broken:1,cease:304.0}],
	[306.2,"truce",{broken:1}]];
// How much of the sun there is, 0 to 1: a red dot for a long time, coming up while they look at each other, and burning from the first shot on
const DAWN=[[0,0],[51.4,.01],[59.3,.13],[69.1,.27],[75.6,.36]];
function DAY_(t,shot1){if(t<shot1){const i=Math.max(1,DAWN.findIndex(q=>q[0]>t)),a=DAWN[i-1],b=DAWN[i]||DAWN.at(-1),k=clamp((t-a[0])/(b[0]-a[0]||1));return a[1]+(b[1]-a[1])*k}const x=t-shot1;return 1-.64*Math.exp(-x*7)+.20*Math.exp(-x*1.6)*(1-Math.exp(-x*7))}
function CUT(clock,t,hand){
	if(!CUT.at)CUT.at=CUTS.map(([x])=>x?clock.time(Math.round(clock.beat(x))):0);const A=CUT.at,i=Math.max(0,A.findLastIndex(x=>x<=t+1e-4)),[,shot,q={}]=CUTS[i],from=A[i],to=A[i+1]??clock.dur,four=t>=A[CUTS.findIndex(c=>c[2]?.wipe)]&&!(t>=290.2);
	const o={hand,trip:four?.42:0,psy:shot==="round"?1:0,...q,four,straight:t>75.4&&t<287.2,u:t-from,k:clamp((t-from)/(to-from))};
	const shot1=A[CUTS.findIndex(c=>c[2]?.first)];o.day=shot==="last"||q.nobody?0:q.sky==="empty"?.62:Math.abs(DAY_(t,shot1)-1)<.002?1:DAY_(t,shot1);o.far_=t<shot1||o.day===0?1:t<A[CUTS.findIndex(c=>c[2]?.wipe)]?.35:0;if(q.first)o.first=Math.round(clock.beat(from))-.01;
	{const soft=x=>{x=clamp(x);return x*x*(3-2*x)},out=clamp((t-HIDE)/.85),back=soft((t-shot1-.10)/.95);if(t>HIDE&&back<1){const x=t<shot1?out:1-back;o.veil=[x,t<shot1?soft((t-HIDE)/.4)*(.10+.42*(1-soft((t-HIDE-.45)/.8))):(.13+.6*soft((t-shot1)/.12))*(1-soft((t-shot1-.35)/.8))]}} // the bird is hidden: how much, and how much the stars swim there
	if(q.forge)o.build=clamp((t-FORGE[0])/(FORGE[1]-FORGE[0]));if(shot==="trench")o.end=clock.beat(to)+.14;if(q.wipe)o.wipe=clamp((clock.beat(t)-clock.beat(from))/4);
	// Some cuts happen in a cloud of steam: in through the window, and slower, down to the planet of milk foam and up again. [before, after] in seconds
	const cloud=i=>{const a=CUTS[i]?.[1],b=CUTS[i+1]?.[1];return a==="trench"&&b==="inside"?[.42,.80]:a==="inside"&&b==="adrift"?[.55,.85,.96]:a==="dunes"||b==="dunes"?[.70,1.0,.94]:null},soft=x=>{x=clamp(x);return x*x*(3-2*x)},c1=cloud(i),c0=cloud(i-1);o.left=to-t;if(c1)o.mist=c1[2]?c1[2]*clamp((t-to+c1[0])/c1[0]):soft((t-to+c1[0]+.04)/c1[0]);if(c0)o.mist=Math.max(o.mist||0,c0[2]?c0[2]*(1-clamp((t-from)/c0[1])):1-soft((t-from+.10)/.80));
	return[shot,o]}

// The battle as something that runs in a page. It has the same handles as the flight of The Face of Singularity (site/flight.js):
//   const b=await BATTLE(canvas,{base:"battle/",progress(opening,all){}});  (progress: how much is ready for the opening and for all of it, 0 to 1)
//    b.frame(songTime,dt,playing) for every picture;  b.stop() gives everything back
// It is there as soon as the opening can be drawn; the other pictures come after that. Everything but the steering follows from the time in the song.
async function BATTLE(canvas,o={}){
	let early=0,late=0;const tell=(a,b)=>{early+=a;late+=b;o.progress?.(Math.min(1,early/19),Math.min(1,(early+late)/(19+ORDER.length+29)))}; // 4 pictures, the programs and 14 pieces; then the other pictures and 29 pieces
	const base=o.base||"parts/",get=async u=>{const r=await fetch(u);if(!r.ok)throw new Error(u+" "+r.status);return r.json()},[parts,song]=await Promise.all([get(base+"parts.json"),typeof SONG==="object"?SONG:get(o.song||"song.json")]),clock=CLOCK(song),hard={},how={parts,samples:4};
	const first=await Promise.all(FIRST.map(async n=>{const p=await PICTURE(base,n);tell(1,0);return p})),E=ENGINE(canvas,{},how),scene=SCENES(E,clock,parts,hard),pause=ms=>new Promise(ok=>setTimeout(ok,ms));
	// The graphics chip needs a moment for everything it draws for the first time. It gets it all in small pieces before it is on: the opening before the battle shows, the rest during the opening.
	// Each piece: when in the song, and what of that picture
	const piece=(t,pick)=>()=>{const F=scene(t,...CUT(clock,t,null)),was={ships:F.ships,inks:F.inks};F.ships=pick==="inks"?[]:was.ships.filter(s=>pick(s));F.inks=pick==="inks"?was.inks:[];E.rehearse(F)};
	const put=(n,p)=>{hard[n]=SOLID_AT(p);E.add(n,p);p.close?.()};FIRST.forEach((n,i)=>put(n,first[i]));
	const want={x:0,y:0,at:-1e9,down:false},hand={x:0,y:0,k:0},times=[],steps=[1,.82,.68,.55,.45,.36];let step=o.step||0,frames=0,calm=0,shown="",slow=false,middle=0,settle=0;
	await E.built();tell(1,0);fit();for(const f of[...E.first(),piece(2,()=>false),piece(2,s=>s.near),piece(2,"inks")]){f();await E.done();tell(1,0);await pause(20)}
	let gone=false,all=false,failed=null;const FULL=21.0; // the opening lasts this long and needs only the first picture
	(async()=>{for(let i=0;i<ORDER.length&&!gone;i+=3){const n=ORDER.slice(i,i+3),p=await Promise.all(n.map(n=>PICTURE(base,n)));for(let j=0;j<n.length&&!gone;j++){put(n[j],p[j]);tell(0,1);await pause(30)}}
		const one=k=>{let n=0;return s=>k(s)&&!n++},parts_=[...Array(16)].map(()=>()=>E.bake(20)).concat(piece(78,one(s=>s.craft&&!s.hawk)),piece(78,one(s=>s.hawk)),piece(78,one(s=>s.is==="rock-1"||/^rock/.test(s.is))),piece(78,one(s=>s.plain)),piece(79.2,"inks"),piece(155,one(s=>s.cup)),piece(170,one(s=>s.cup)),piece(41.5,one(s=>s.is==="bridge")),piece(184,()=>false),piece(184,one(s=>s.craft)),piece(184,"inks"),piece(193,()=>false),piece(193,"inks"));
		for(const f of parts_){if(gone)return;f();await E.done();tell(0,1);await pause(30)}all=!gone})().catch(e=>{failed=e;console.warn("The battle can't go on:",e)});
	// The picture is as sharp as the machine manages: late pictures make it a step coarser, a long good spell a step finer. If the coarsest is still late, it says so
	function fit(){const d=Math.min(devicePixelRatio||1,2),r=canvas.getBoundingClientRect(),w=(r.width||innerWidth)*d,h=(r.height||innerHeight)*d,k=Math.min(1,(window.FILMING?4096:o.most||2200)/Math.max(w,h))*steps[step],W=Math.max(2,Math.round(w*k)),H=Math.max(2,Math.round(h*k));if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
		// the words of the page are at the lower left on a wide screen and at the bottom of a tall one: the picture's middle moves out of their way
		const s=o.words===false?0:1,wide=w/h;E.mid.x=s*(wide>1.25?.09:0);E.mid.y=s*(wide<.8?.13:0)}
	function measure(dt){times.push(dt*1000);if(times.length<30)return;const m=[...times].sort((a,b)=>a-b)[18];times.length=0;middle=m;if(settle>0){settle--;return}
		if(m>21){calm=0;if(step<steps.length-1){step=Math.min(steps.length-1,step+(m>45?2:1));settle=1}else if(m>38)slow=true}else if(m<17.6&&step>0&&++calm>25){step--;calm=0;settle=1}}
	// how.samples: how finely the edges of the 3D flights are drawn
	const can=t=>all||t<FULL;let even=-1;
	// For a film (film.mjs of the page): every picture is made of several moments while the shutter is open, as many as the movement asks for
	function film(t,shutter=.0117){
		const [shot,o]=CUT(clock,t,null),at=x=>Math.max(t-o.u,Math.min(t+Math.max(0,o.left-.002),t+x*shutter)),look=t=>scene(t,...CUT(clock,t,null)),H=canvas.height,spots=t=>{const F=look(t),c=F.eye;return F.ships.filter(s=>s.a!==0).slice(0,60).map(s=>[s.at,...(s.X?[s.X,s.Y,s.Z].map(v=>s.at.map((x,i)=>x+v[i]*s.side*.6)):[])].map(p=>c.screen(p)))};
		let most=0;const A=spots(at(-.5)),B=spots(at(.5));if(A.length===B.length)A.forEach((a,i)=>a.forEach((p,k)=>{const q=B[i][k];if(p[2]>.6&&q[2]>.6&&Math.abs(p[0])<2.2&&Math.abs(p[1])<1.4)most=Math.max(most,Math.hypot(p[0]-q[0],p[1]-q[1])*H/2)}));
		const n=/^(trench|inside|dunes|swirl|leak|drop)$/.test(shot)?8:Math.max(3,Math.min(10,Math.ceil(most/3)));how.samples=4;fit();const mid=n>>1;
		for(let i=0;i<n;i++){const k=(i+1+mid)%n,F=look(at((k+.5)/n-.5));Object.assign(F,{share:1/n,first:i===0,finish:i===n-1,gap:shutter/n/.022});E.draw(F)}shown=shot;frames++;film.made=(film.made||0)+n;return n;
	}
	function frame(t,dt=0,playing=true){
		if(gone||!can(t))return false;if(window.FILMING){if(!window.blind)film(t);return true}
		// the song's own clock moves in small uneven steps, sometimes backwards: this one runs evenly beside it, and jumps only when the listener does
		if(!playing||dt<=0||Math.abs(t-even-dt)>.12)even=t;else even+=dt+Math.max(-dt*.5,(t-even-dt)*.06);t=even;if(playing&&dt>0&&dt<.25&&document.visibilityState==="visible")measure(dt);
		how.samples=step?2:4;fit();const k=want.down||performance.now()-want.at<2500?1:0,s=1-Math.exp(-Math.min(dt,.1)*(k?5:1.6));hand.k+=(k-hand.k)*s;hand.x+=(want.x-hand.x)*s;hand.y+=(want.y-hand.y)*s;
		const c=CUT(clock,t,hand.k>.004?{...hand}:null);shown=c[0];E.draw(scene(t,...c));frames++;return true;
	}
	return{frame,film,can,clock,ready:()=>!gone,loaded:()=>all,lost:()=>E.gl.isContextLost()||!!failed,slow:()=>slow,show(){},rest(){canvas.width=canvas.height=1},words(){},
		aim(x,y){want.x=Math.max(-1,Math.min(1,x*2-1));want.y=Math.max(-1,Math.min(1,1-y*2));want.at=performance.now()},fast(on){want.down=on;if(on)want.at=performance.now()},
		flying:()=>shown==="trench"||shown==="inside",state:()=>({frames,step,middle,slow,all,W:canvas.width,H:canvas.height,shown}),stop(){gone=true;E.stop();canvas.width=canvas.height=1}};
}

return BATTLE;
})();
