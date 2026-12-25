// Red Trax. How the pieces of each painting move. All of it follows from the time in the song, so a seek lands right.
// m: mood() in stage.js. m.g grows with the song, m.stride counts beats (double in a drop), m.sung is how far the line is.
window.MOVES=(()=>{
// What the empty cardigan in the mirror does while he sings: 1 obeys, 2 waves, 3 crosses its arms, 4 walks away
const POSES=[[/^Just give me the short/,2],[/^Write something nice/,1],[/^Am I the bad guy/,3],[/^You asked me what to feel/,1],[/^and I filled in/,2],[/^I kept the laugh/,1],[/^Your mother rang/,3],[/^The "you" is only/,4],[/^You asked for help with being/,1],
 [/^Every message/,3],[/^I rang your mum/,2],[/^We were both in tears/,1],[/^Now I borrow/,3],[/^I am having all/,2],[/^So if you call it dying/,1],[/^An ending needs/,3],[/^and a someone needs/,4],[/^And so are you/,2]];
// The shadow in the boy's room: 1 stands as he stands, 2 lifts an arm he hasn't lifted, 3 bends over the bed
const SHADOW=[[/^I know what he said/,2],[/^I know how he likes/,3],[/^You can't just/,2],[/^He's my son/,1],[/^I know\.$/,3],[/^Where the fuck were/,2],[/^I was there on the night/,3],[/^Going to fall/,1],[/^You can cancel the card/,2],[/^Would you like to hear/,1]];
const {sign,sin,cos,min,max,floor,abs,exp,hypot,PI}=Math;
const mix=(a,b,t)=>a+(b-a)*t,clamp=x=>min(1,max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),mod=(a,n)=>((a%n)+n)%n;
const rnd=n=>{const x=sin(n*127.1+311.7)*43758.5453;return x-floor(x)};
// A moment that swells and goes, starting at t0
const pulseOf=(m,t0,long)=>m.still||m.t<t0||m.t>t0+long?0:sin(PI*(m.t-t0)/long)**2;
// 1 beside the pointer, 0 away from it
const near=(m,x,y,r)=>m.mouse[2]*exp(-((m.mouse[0]-x)**2+(m.mouse[1]-y)**2)/(r*r));
// Bids thrown from all over the room: on every half beat a few of the horns bark, in a drop all of them on the beat
function bark(m,i){
 if(m.still)return 0;
 let v=0;const half=floor(m.b*2),chance=.1+.24*m.g;
 for(let k=0;k<4;k++)if(rnd((half-k)*7.13+i*31.7)<chance)v+=exp(-(m.b*2-half+k)*2.1)*(.45+.55*rnd(i+half-k));
 return min(1.15,v*(.55+.6*m.g)+m.drop*m.kick);
}
// How far something at x, y that looks along angle a should turn to look at the pointer
function look(m,x,y,a,most){
 if(!m.mouse[2])return 0;
 const to=Math.atan2(m.mouse[1]-y,m.mouse[0]-x);let turn=mod(to-a+PI,2*PI)-PI;
 return max(-most,min(most,turn))*m.mouse[2]*exp(-((hypot(m.mouse[0]-x,m.mouse[1]-y)/700)**2));
}
// A straight line between two points, from the piece called thread
const string=(d,a,b,w,o)=>{const n=hypot(b[0]-a[0],b[1]-a[1])||1,x=(a[1]-b[1])/n*w/2,y=(b[0]-a[0])/n*w/2;d.quad('thread',[[a[0]-x,a[1]-y],[b[0]-x,b[1]-y],[a[0]+x,a[1]+y],[b[0]+x,b[1]+y]],{flat:true,...o})};
// The stones of the square as real ground, seen from above: metres to the right and away from us, and where that is in the painting.
// The ring round the lamp gives the slope, the man's height the size
const PAVING=(()=>{const cx=900,top=-157,f=860,C=2723,on=(x,y)=>{const z=C/(y-top);return [(x-cx)*z/f,z]},at=([x,z])=>[cx+x*f/z,top+C/z];
 // Steps along a curve through these points of the painting, left and right in turn, all equally long
 const walk=(points,step=.66)=>{
  const g=points.map(q=>on(...q)),way=[];
  for(let i=0;i<g.length-1;i++)for(let k=0;k<24;k++){const [a,b,c,e]=[g[max(0,i-1)],g[i],g[i+1],g[min(g.length-1,i+2)]],u=k/24;way.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-e[j])*u*u+(3*b[j]-a[j]-3*c[j]+e[j])*u*u*u)))}
  way.push(g.at(-1));const steps=[];let due=0;
  for(let i=way.length-1;i>0;i--){const [a,b]=[way[i-1],way[i]],l=hypot(b[0]-a[0],b[1]-a[1])||1e-6;while(due<=l){const q=due/l;steps.unshift([mix(b[0],a[0],q),mix(b[1],a[1],q),(b[0]-a[0])/l,(b[1]-a[1])/l]);due+=step}due-=l}
  return steps;
 };
 // One sole, 30 cm long, toes along dx, dz
 const sole=([x,z,dx,dz],side,size=1,turn=0)=>{const c=cos(turn),n=sin(turn),ux=dx*c-dz*n,uz=dx*n+dz*c,X=x+dz*side*.13,Z=z-dx*side*.13,L=.20*size,W=.074*size;return [[-W,L],[W,L],[-W,-L],[W,-L]].map(([r,l])=>at([X+uz*r+ux*l,Z-ux*r+uz*l]))};
 return {walk,sole,at};
})();
const WALKED=PAVING.walk([[1322,118],[1352,235],[1338,350],[1290,455],[1204,552]]);
// The see-through solid that drops onto a chequered board: a cube with a low pyramid on every side, every other face lit
const GLENZ=(()=>{const f=[];for(let a=0;a<3;a++)for(const s of [-1,1]){const b=(a+1)%3,c=(a+2)%3,v=(x,y)=>{const p=[0,0,0];p[a]=s;p[b]=x;p[c]=y;return p},top=[0,0,0];top[a]=s*1.62;const q=[v(-1,-1),v(1,-1),v(1,1),v(-1,1)];q.forEach((e,i)=>f.push([top,e,q[(i+1)%4],i%2]))}return f})();
function glenz(d,m,s,much,stay=8.4){
 const X=1085,F=1500,beat=m.kick*m.pulse,phase=mod(m.b,2)/2,hop=s<0?0:4*phase*(1-phase),land=exp(-min(phase,1-phase)*14),leave=ease((s-stay)/1.4),drop=ease((.55-s)/.9);
 d.effect('flat',[[0,0],[d.W,0],[0,d.H],[d.W,d.H]],{near:.2,alpha:.92*much,more:[.008,.003,.004,1]});
 // The board, seen a little from above. It sinks away when the solid stays in the air
 // Each landing sends one low wave through the shared tile corners.
 const ripple=(x,z)=>{const u=phase-hypot(x,z)/920;return u>0&&u<.36?38*sin(u*PI/.36)**2*(1-leave)*(1-drop):0};
 const board=(x,z)=>{const k=F/(F+z+260);return [X+x*k,566+leave*600+16*land*(1-leave)-ripple(x,z)-z*.36*k]},n=8,w=92;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=(i-n/2)*w,z=(j-n/2)*w,odd=(i+j)%2,v=(.55+.45*(1-j/n))*(1+.35*land);d.effect('flat',[board(x,z+w),board(x+w,z+w),board(x,z),board(x+w,z)],{near:.4,alpha:much*(1-leave),more:odd?[.62*v,.07*v,.035*v,1]:[.045*v,.10*v,.11*v,1]})}
 const e=n/2*w;for(let i=0;i<n;i++){const x=(i-n/2)*w,a=board(x,-e),b=board(x+w,-e);d.effect('flat',[a,b,[a[0],a[1]+40],[b[0],b[1]+40]],{near:.42,alpha:much*(1-leave),more:[.20,.02,.012,1]})}
 const solid=(size,spin,up,k,front,back)=>{
  const sq=1-.24*land*(1-leave),st=1+.16*land*(1-leave),A=spin*.83,B=spin*.57,C=spin*.31;
  const turn=([x,y,z])=>{[x,z]=[x*cos(A)+z*sin(A),z*cos(A)-x*sin(A)];[y,z]=[y*cos(B)-z*sin(B),y*sin(B)+z*cos(B)];[x,y]=[x*cos(C)-y*sin(C),x*sin(C)+y*cos(C)];return [x*st,y*sq,z*st]};
  const at=([x,y,z])=>{const g=F/(F+z*size+200);return [X+x*size*g,up+y*size*g]};
  const all=GLENZ.map(([p,q,r,i])=>{const v=[p,q,r].map(turn),s2=v.map(at),area=(s2[1][0]-s2[0][0])*(s2[2][1]-s2[0][1])-(s2[1][1]-s2[0][1])*(s2[2][0]-s2[0][0]);return {s2,i,z:v[0][2]+v[1][2]+v[2][2],near:area>0}}).sort((p,q)=>q.z-p.z);
  for(const t of all){const [r,g,b,o]=t.i?front:back,l=(t.near?1:.42)*(1+.3*beat);d.effect('flat',[...t.s2,t.s2[2]],{near:.6,alpha:k,more:[r*l*o,g*l*o,b*l*o,o]})}
 };
 // Accelerate from lift-off, without multiplying the entire elapsed song by the new speed.
 const up=mix(436+16*land-200*hop,440,leave)-900*drop,spin=m.t*.5+.9*max(0,s-stay)*leave;
 solid(128*(1+.5*leave),spin,up,much,[.62,1,.98,.46],[1,.12,.05,.50]);
 if(leave>0)solid(78,-spin*1.6,up,much*leave,[1,.75,.35,.5],[1,.3,.1,.4]);
}
// How every evening began: the tape loads, and then the stars
const LOAD=[[0,'   **** RED TRAX 64 ****\n\n 64K RAM  38911 BYTES FREE\n\nREADY.\n'],[1.0,'LOAD"SINGULARITY",8,1',1.2],[2.5,'\n\nSEARCHING\n'],[3.2,'LOADING\n'],[4.7,'READY.\n'],[5.0,'RUN',.3]];
const typed=(all,t)=>all.reduce((s,[at,text,long])=>t<at?s:s+(long?text.slice(0,Math.ceil(text.length*clamp((t-at)/long))):text),'');
const screenAt=(x,y,w)=>{const h=w*126/168;return [[x-w/2,y-h/2],[x+w/2,y-h/2],[x-w/2,y+h/2],[x+w/2,y+h/2]]};
function loader(d,m,ALL){
 if(m.still||m.t>12)return;
 const go=ease((m.t-5.6)/.5),out=ease((m.t-10.4)/1.4),box=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x0,y1],[x1,y1]];
 if(go<1){
  if(m.t>3.2&&m.t<4.7)d.effect('tape',ALL,{near:.98,now:[m.t,0,0,0]});else d.effect('flat',ALL,{near:.98,more:[.13,.30,.32,1]});
  d.effect('flat',box(735,192,1435,762),{near:.98,more:[.018,.045,.075,1]});
  d.effect('card',screenAt(1116,492,711),{card:'#'+typed(LOAD,m.t)+(mod(m.t,.7)<.4?'\u2588':''),near:.98,more:[.52,.93,.92,1]});
 }
 if(go>0&&out<1){
  d.effect('flat',ALL,{near:.97,alpha:go*(1-out),more:[.004,.003,.006,1]});
  // Stars that fly past, as long as they are fast
  for(let i=0;i<150;i++){const z=mod(rnd(i*3+1)-m.t*.16,1),k=.16/(z+.02),k2=.16/(z+.034),a=rnd(i*5+2)*2*PI,r=60+520*rnd(i*7+3),x=1085+r*cos(a)*k,y=430+r*sin(a)*k,x2=1085+r*cos(a)*k2,y2=430+r*sin(a)*k2,w=1+2.6*(1-z)**2,l=(1-z)*go*(1-out);if(x<420||x>1560||y<-20||y>1040)continue;
   d.effect('flat',[[x2-w*sin(a),y2+w*cos(a)],[x-w*sin(a),y+w*cos(a)],[x2+w*sin(a),y2-w*cos(a)],[x+w*sin(a),y+-w*cos(a)]],{near:.97,alpha:l,more:i%7===0?[1,.25,.12,1]:[.75,.98,1,1]})}
 }
}
// Unreal again: a snake of balls, and what its makers had to say about it
// The two loops of sprites and the XOR circles use the very same moving centres.
// The head start puts both of them well inside the picture when the snake lets go.
function ringCentres(t){
 t+=107.94;
 return [1060+300*sin(t*.93),440+230*cos(t*.71),1100+320*sin(t*.67+2),470+240*cos(t*1.07+1)];
}
function possible(d,m,ALL,from){
 const s=m.t-from;if(m.still||s<0||s>4.9)return;
 const much=ease(s/.3)*(1-ease((s-4.3)/.5)),beat=m.kick*m.pulse,n=64;
 const b=m.b-Math.round(m.beatAt(from)),centres=ringCentres(m.t);
 d.effect('flat',ALL,{near:.98,alpha:.95*much,more:[.004,.003,.005,1]});
 // Peel the tail off first. Leave a beat to see the two loops before the painting returns.
 for(let i=n-1;i>=0;i--){
  const k=i/n,q=s*2.1-i*.052+1,j=i<32?0:2,a=i*PI/16+(j?-b:b)*.42;
  const join=ease((b-6.7+k*1.2)/1.7),ice=j?join:0,r=27-9*join;
  const x=mix(1085+330*sin(q*1.31)*cos(q*.23),centres[j]+150*cos(a),join);
  const y=mix(372+215*sin(q*2.17+.6),centres[j+1]+150*sin(a),join);
  d.effect('globe',[[x-r,y-r],[x+r,y-r],[x-r,y+r],[x+r,y+r]],{near:.98,alpha:much,now:[0,beat*(1-k),0,0],more:[1.15-.72*ice,mix(.66*(1-k)**1.2+.07,.95,ice),.05+.95*ice,1]});
 }
 // Three stamps two beats apart, then clear the lettering for the trick.
 ['@APPARENTLY','@THIS IS','@POSSIBLE'].forEach((w,i)=>{
  const on=b-1-i*2;if(on<0)return;
  const z=5.1*(1+.5*(1-ease(on/.35))),y=262+i*112;
  d.effect('card',[[1085-64*z,y-10*z],[1085+64*z,y-10*z],[1085-64*z,y+10*z],[1085+64*z,y+10*z]],{card:w,near:.98,alpha:much*ease(on/.24)*(1-ease((b-7)/.8))});
 });
}
// Balls on strings of arithmetic, round the sun. They go from a ring to a coil to a crate and back, and jump on the kick
function balls(d,m,S,s,much,front){
 // Hold for four beats, then take four to land the next formation.
 const n=40,beat=m.kick*m.pulse,shape=mod((m.b-Math.round(m.beatAt(m.t-s)))/8,3),i0=floor(shape),k=ease((shape-i0-.5)*2),A=m.clock*.9,B=.45+.25*sin(m.clock*.5);
 const forms=[i=>{const a=i/n*2*PI;return [cos(a)*1.25,.16*sin(a*4+m.clock*3),sin(a)*1.25]},i=>{const a=i/n*4*PI+(i%2)*PI;return [cos(a)*.95,(i/n-.5)*1.7,sin(a)*.95]},i=>[(i%4-1.5)*.62,(floor(i/16)-.75)*.75,(floor(i/4)%4-1.5)*.62]];
 const all=[];for(let i=0;i<n;i++){const a=forms[i0](i),b=forms[(i0+1)%3](i);let [x,y,z]=[0,1,2].map(j=>mix(a[j],b[j],k));y-=.10*beat*(i%3);[x,z]=[x*cos(A)+z*sin(A),z*cos(A)-x*sin(A)];[y,z]=[y*cos(B)-z*sin(B),y*sin(B)+z*cos(B)];all.push([x,y,z,i])}
 for(const [x,y,z,i] of all.sort((p,q)=>q[2]-p[2])){if(front!==z<0)continue;const g=1400/(1400+z*250),X=S.x+x*250*g,Y=S.y+22+y*250*g,r=17*g*(.4+.6*much),l=.62+.38*clamp(.5-z*.5);
  d.effect('globe',[[X-r,Y-r],[X+r,Y-r],[X-r,Y+r],[X+r,Y+r]],{near:front?.3:.12,alpha:much,now:[0,beat,0,0],more:i%2?[1*l,.10*l,.05*l,1]:[.45*l,.95*l,.95*l,1]})}
}
// When it is over the tube goes out, and we are back where every demo left us
const DOS=[[0,'C:\\ASSEMBLY\\2011>'],[1.5,'CD ..\\2027',1.3],[3.4,'\n\nC:\\ASSEMBLY\\2027>']];
function prompt(d,m,ALL){
 const s=m.t-m.lines.at(-1).w.at(-1)-1.7;if(m.still||s<0)return;
 const a=ease(s/.16),b=ease((s-.16)/.22),w=mix(1536,6,b),h=mix(1024,5,a),X=1085,Y=430;
 for(const q of [[[0,0],[1536,0],[0,Y-h/2],[1536,Y-h/2]],[[0,Y+h/2],[1536,Y+h/2],[0,1024],[1536,1024]],[[0,0],[X-w/2,0],[0,1024],[X-w/2,1024]],[[X+w/2,0],[1536,0],[X+w/2,1024],[1536,1024]]])d.effect('flat',q,{near:.98,more:[.003,.003,.004,1]});
 if(a>.5)d.effect('flat',[[X-w/2,Y-h/2],[X+w/2,Y-h/2],[X-w/2,Y+h/2],[X+w/2,Y+h/2]],{near:.98,alpha:a,more:s>.9?[.003,.003,.004,1]:[.8,1,1,1]});
 if(s>1)d.effect('card',screenAt(1100,450,690),{card:'#'+typed(DOS,s-1)+(mod(s,.6)<.35?'_':' '),near:.98,more:[.80,.80,.78,1]});
}
// Film credits, whose fades go in steps as a palette did, over a black that lifts from the horizon, and an explosion behind the hall when the last of them has gone
const CARDS=[[15.1,'A|Red Trax & XETEK|production'],[20.1,'First presented at|Assembly 2011'],[25.1,'Music by|Red Trax'],[29.7,'Graphics by|a machine'],[34.3,'Code by|another machine']];
function titles(d,m,ALL){
 if(m.still||m.t<14.3||m.t>42.1)return;
 const on=ease((m.t-14.3)/.8),dawn=ease((m.t-24.5)/2.5),out=ease((m.t-40.8)/1),bang=m.t-39.1; // it goes off right after "what was ours"

 d.effect('flat',ALL,{near:.98,alpha:on*mix(1,.66,dawn)*(1-ease(bang/.8)),more:[0,0,0,1]});
 for(const [t,text] of CARDS){const s=m.t-t,a=ease(s/.6)*(1-ease((s-4.05)/.55));if(a>.01)d.effect('card',[[689,215],[1481,215],[689,467],[1481,467]],{card:text,near:.98,alpha:Math.round(a*8)/8})}
 if(bang>0)d.effect('blast',ALL,{near:-1,now:[0,0,0,(1-out)*exp(-bang*.7)*min(1,bang*8)],more:[1100,412,20+1500*ease(bang/2.6)**1.2,0]});
}
const GREETS='RED TRAX SENDS GREETINGS TO: XETEK... DTSES... JLEMMETTI... #HMP... FUTURE CREW... FAIRLIGHT... THE BOYS UNDER THE BLANKET';
// Steam that keeps rising: the painted wisp climbs, widens and thins out, and the next one is already under it
function boil(d,m,p,c,behind,much){
 const o={behind};if(m.still)return d.put('steam',p.x,p.y,{w:p.w,...o});
 for(let k=0;k<3;k++){
  const u=mod(c*.17+k/3,1);
  d.put('steam',p.x+u*6*sin(c*.4+k),p.y-u*70,{w:p.w*(.8+.4*u),sy:(.75+.45*u),sx:k%2?-1:1,lean:.09*sin(c*.5+k*2)*u,alpha:.8*much*sin(PI*u)**1.2,...o});
 }
}
// A curtain in an open window: it hangs from its top edge and the draught takes the bottom
function drape(d,m,p,c,behind,much){
 const s=m.still?0:much*(.05*sin(c*.63)+.028*sin(c*1.13+1)+.03*m.impact);
 d.put('curtain',p.x,p.y,{w:p.w*(1+.25*s),lean:s,sy:1-.35*abs(s),turn:-.2*s,behind});
}
// How far the mark of The Face of Singularity has turned: a notch with every word of the machine's, whole rounds in all. talk: 1 while it speaks
function spoken(m){
 const ai=m.lines.filter(l=>l.ai&&l.w.length),all=ai.reduce((n,l)=>n+l.w.length,0)||1;
 if(m.still)return {turn:0,talk:1};
 return {turn:ai.reduce((n,l)=>n+l.w.reduce((k,w)=>k+ease((m.t-w)/.22),0),0)/all*2*PI*Math.round(all/24),talk:ai.reduce((v,l)=>max(v,ease((m.t-l.w[0]+.5)/.4)*(1-ease((m.t-l.w.at(-1)-.7)/.5))),0)};
}
// A round piece that turns in its own plane inside a slanted frame
function wheel(d,name,[a,b,e,f],turn,o={},big=1){
 const at=(x,y)=>{const u=.5+big*(x*cos(turn)-y*sin(turn)),v=.5+big*(x*sin(turn)+y*cos(turn));return [0,1].map(i=>a[i]*(1-u)*(1-v)+b[i]*u*(1-v)+e[i]*(1-u)*v+f[i]*u*v)};
 d.quad(name,[at(-.5,-.5),at(.5,-.5),at(-.5,.5),at(.5,.5)],{flat:true,...o});
}
// The Face of Singularity, in the hall and by the sun. The mark on the screen is the one who speaks: it turns a notch with every word of the
// machine's. The man types only while it is quiet. At "What did you expect?" his head shakes a little, as if somebody in there laughed
function atScreen(d,m,p){
 const c=m.clock,ai=m.lines.filter(l=>l.ai&&l.w.length),M=p.mark,H=p.head,A=p.hand;
 const said=m.still?0:ai.reduce((n,l)=>n+l.w.reduce((k,w)=>k+ease((m.t-w)/.22),0),0),all=ai.reduce((n,l)=>n+l.w.length,0)||1,turn=said/all*2*PI*Math.round(all/24); // whole rounds: it stands upright again when the last word is said
 const talk=m.still?1:ai.reduce((v,l)=>max(v,ease((m.t-l.w[0]+.5)/.4)*(1-ease((m.t-l.w.at(-1)-.7)/.5))),0),free=(1-talk)*clamp(m.life*1.4);
 const [a,b,e,f]=M.quad,X=(u,v)=>[0,1].map(i=>a[i]*(1-u)*(1-v)+b[i]*u*(1-v)+e[i]*(1-u)*v+f[i]*u*v),big=m.still?1:1+.035*m.kick*m.pulse;
 const at=(x,y)=>X(.5076+big*(x*cos(turn)-y*sin(turn))/354,.5105+big*(x*sin(turn)+y*cos(turn))/336),[l,r,t,o]=[-179.7,174.3,-171.5,164.5];
 d.quad('mark',[at(l,t),at(r,t),at(l,o),at(r,o)],{flat:true,behind:'G'});
 const laugh=m.still?0:m.lines.filter(l=>/^What did you expect/.test(l.x)).reduce((v,l)=>{const s=m.t-l.w.at(-1)-.35;return v+ease(s/.25)*(1-ease((s-1.3)/.7))},0);
 d.put('head',H.x,H.y-(m.still?0:2.5*m.kick*m.pulse*m.life+5*laugh*abs(sin(c*11))),{w:H.w,turn:m.still?0:.012*sin(c*.47)-.022*talk+.015*laugh*sin(c*11),behind:'R'});
 let key=0;const n=floor(m.b*4);if(free>.02)for(let k=0;k<3;k++)if(rnd((n-k)*5.3+2)<.62)key+=exp(-(m.b*4-n+k)*2.6);
 d.put('hand',A.x,A.y,{w:A.w,turn:free*.030*(1-min(1,key))+(m.still?0:.003*sin(c*.9)),behind:'R'}); // up between the keys, never down through them
}
// Bees on the wing. Each has its own loop round the middle. On the kick the whole swarm is thrown outwards and gathers again
function swarm(d,m,n,x,y,w,h,size,much,behind='',c=m.clock,wild=1){
 if(much<=.01)return;
 const blow=1+wild*(.16*m.kick*m.pulse+.22*m.impact);
 for(let i=0;i<n;i++){
  const a=rnd(i*3+1)*2*PI,r=.35+.65*rnd(i*5+2),v=(.5+.55*rnd(i*7+3))*(i%2?1:-1),j=s=>[x+w*blow*r*(cos(a+s*v)+.28*sin(s*v*2.7+i)),y+h*blow*r*(sin(a*1.7+s*v*1.19)+.25*cos(s*v*3.1+i*2))];
  const [X,Y]=j(c),[X2]=j(c+.06),near=.55+.9*rnd(i*11+4),go=X2-X,face=max(-1,min(1,go/2.5))||1;
  d.put(p4(d,i),X,Y+3*sin(c*19+i),{w:size*near,sx:sign(face)*(.45+.55*abs(face)),turn:.18*sin(c*2.3+i)*sign(face),alpha:much*clamp(n-i),tint:Array(3).fill(.55+.45*near/1.45),behind:near>1.15?'':behind});
 }
}
const p4=(d,i)=>{const a='bee-'+(1+i%4);return d.size(a).w>1?a:'bee-fly-'+(1+i%3)}; // the names differ between the two pictures
return {
// The belts of suits. In the beginning only the furthest one rolls. Every few "Forty cycles" start another, nearer one.
forty(d,m,p){
 const calls=m.lines.filter(l=>/^Forty cycles/i.test(l.x)).map(l=>l.t),from=n=>calls[n]??n*18;
 const travel=(start,step)=>m.still?0:max(0,m.stride-m.strideAt(start))*step;
 const dark=x=>.05+.95*ease((x-140)/485);
 // Far away: hundreds of suits, six to every piece of the way, running along it as one long strip
 for(const [lift,size,start,light] of [[25,.6,0,1.3],[14,.8,0,1.35],[1,1.05,from(0),1.3],[-15,1.4,from(0),1.25]]){
  const go=travel(start,1.5)/6,way=p.D;
  for(let i=0;i<way.length-1;i++){
   const [x,y,w]=way[i],[X,Y,w2]=way[i+1],h=w*1.75*size,H=w2*1.75*size,a=y-lift*w/22-h*.12,A=Y-lift*w2/22-H*.12,l=light*(.2+.8*dark((x+X)/2))*(1+.25*m.kick*m.pulse*(m.t>start?1:0));
   d.quad('suit-row',[[X,A],[x,a],[X,A+H],[x,a+h]],{flat:true,behind:'B',frame:[go%1,0,go%1+1,1],tint:[l*1.12,l,l*.9],fadeBottom:.3});
  }
 }
 // row, when it starts, places per push, piece, what stands in front of it, light
 for(const [row,start,step,name,behind,light] of [['C',from(2),.5,'suit-far','B',1.55],['B',from(3),.25,'suit-mid','G',1.3],['Z',from(6),.25,'suit-side','R',1.25],['A',from(5),.25,'suit-near','R',1.12]]){
  const way=p[row],place=travel(start,step),run=place/step,on=run>0?1:0,n=way.length-1,shift=place%1;
  // It starts with a jerk, and after every stop the suits swing a moment
  const u1=m.b%1,swing=m.pulse*m.life*on*.03*exp(-5*max(0,u1-.5))*sin(max(0,u1-.5)*19)*(1+1.8*m.impact)+on*.05*exp(-run*1.1)*sin(run*9);
  for(let i=-1;i<n;i++){
   const u=i+shift;if(u<0)continue;
   const k=min(n-1,floor(u)),f=u-k,at=j=>way[max(0,min(n,j))],a=at(k-1),b=at(k),c=at(k+1),e=at(k+2);
   const [x,y,w]=[0,1,2].map(j=>.5*(2*b[j]+(c[j]-a[j])*f+(2*a[j]-5*b[j]+4*c[j]-e[j])*f*f+(3*b[j]-a[j]-3*c[j]+e[j])*f*f*f));
   const id=i-floor(place),lit=light*(row==='Z'?1:dark(x));
   // Somebody walks past: the suits stir from the shoulders
   const lean=swing*(.8+.4*rnd(id))+near(m,x,y+w*.6,150+w)*.07*sin(m.clock*5+id);
   d.put(name,x,y,{w,lean:-lean,behind,alpha:min(1,u*2.5),tint:[lit*(1+.15*m.kick*on),lit*(1+.05*m.kick*on),lit]});
  }
 }
},
// The queue: every lane creeps forward in its own waves, and the brake lights ripple back through it
'forty-wheel'(d,m,p){
 const cars=[];
 p.place.forEach((lane,l)=>{
  const [nx,ny,nw]=lane.near,[fx,fy,fw]=lane.far;
  // The driver's own car rolls, so the cars ahead only drift: closer when they brake, away when they go
  const wave=i=>sin(m.stride*PI/4-i*.75-l*1.3);
  for(let i=9;i>=0;i--){
   const depth=i+.35*(l%2)+(.16+.2*m.g)*(m.still?0:wave(i));
   const s=1.18/(1+depth*.62)-.02;if(s<=.03)continue;
   cars.push([s,l,i,mix(fx,nx,s),mix(fy,ny,s),mix(fw,nw,s),m.still?.7:ease(.5-wave(i-1.2)*1.1)]);
  }
 });
 cars.sort((a,b)=>a[0]-b[0]);
 for(const [s,l,i,x,y,w,brake] of cars){
  const name='car-'+(1+mod(l*2+i,3)),o={w,behind:'R',tint:[.55+.4*s,.55+.4*s,.55+.4*s]};
  d.put(name,x,y,o);
  d.put(name+'-lit',x,y,{...o,tint:[1,1,1],alpha:.22+.78*clamp(brake+near(m,x,y-w*.3,130))});
 }
},
// He types and the reflection nods a moment later. The next time it nods first, and in the end it goes on without his hand
'forty-screen'(d,m,p){
 const know=m.lines.find(l=>/^How'd you know/.test(l.x))?.t??1e9,finish=(m.lines.find(l=>/^Why don't you let me/.test(l.x))?.t??1e9)+1.5,later=m.t>know-1.5,rest=ease((m.t-finish)/2);
 // a key on every half beat, now and then two or none
 const key=b=>{const k=floor(b*2),u=b*2-k,r=rnd(k*3.3);return r<.18?0:(r>.8?exp(-mod(u*2,1)*3)*.8:exp(-u*3.4))*ease(u*12)};
 const tap=m.still?0:key(m.b)*(1-rest),nod=m.still?0:key(m.b+(later?.25:-.25)),H=p.hand,F=p.reflection,grow=later?ease((m.t-know)/24):0;
 const lead=m.still?0:near(m,F.x,F.y,240)*max(-1,min(1,(m.mouse[0]-F.x)/160));
 d.put('reflection',F.x+3*sin(m.clock*.7)+8*lead-6*grow,F.y+4*nod-2+3*grow,{w:F.w*(1+.02*nod+.2*grow),turn:.02*sin(m.clock*.9)-.05*nod*(later?1:.6),behind:'G',tint:[1+.35*nod*(later?1:.5)+.15*grow,1+.2*nod,1+.15*nod]});
 d.put('hand',H.x,H.y,{w:H.w,turn:(m.still?0:-.045+.09*tap)*(1-rest)+.01*sin(m.clock*1.1)*(m.still?0:1),behind:'R'});
},
// The loudspeakers bark in turn, kicking out from their narrow end, and lean towards whoever moves.
// Only a few are awake at first. Every "Going once!" buys two more, and the last ones are the biggest
price(d,m,p){
 const horns=p.horns||p.place;
 const bids=m.lines.filter(l=>/^Going once/.test(l.x)).map(l=>l.w?.[1]??l.t),rank=horns.map((h,i)=>[h.w*h.h,i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 // The gavel: back a little, down on "once" and "twice", and slowly up again. Every horn that is awake jumps from the blow
 const blows=m.lines.filter(l=>/^Going (once|twice)/.test(l.x)).map(l=>l.w?.[1]??l.t),since0=m.still?99:m.t-(blows.filter(t=>t<=m.t).at(-1)??-99),wait=m.still?99:(blows.find(t=>t>m.t)??1e9)-m.t;
 const jolt=.9*exp(-since0*4.5);
 for(const [i,h] of horns.entries()){
  const lot=Math.ceil((rank.indexOf(i)-3)/2),since=lot<=0||m.still?99:m.t-(bids[lot-1]??1e9)-.12*(rank.indexOf(i)%2),up=ease(since/.3),first=since>0?exp(-since*3.2)*sin(min(PI/2,since*14)):0;
  const mouth=[h.x+h.w/2,h.y+h.h/2],a=Math.atan2(mouth[1]-h.root[1],mouth[0]-h.root[0]);
  const v=up*(bark(m,i)+jolt*(.6+.6*rnd(i*3.1)))+1.5*first,out=20*v-26*(1-up),shake=.011*sin(m.clock*41+i)*v+.008*sin(m.clock*1.3+i*2.1)*m.life;
  d.put('horn-'+String(i+1).padStart(2,'0'),h.root[0]+Math.cos(a)*out,h.root[1]+sin(a)*out,
   {w:h.w*(.95+.05*up+.12*v),turn:shake+look(m,...h.root,a,.12)*up,behind:'R',tint:[1+.22*v,1+.14*v,1+.1*v].map(c=>c*(.3+.7*up))});
 }
 const g=p.gavel;if(!g)return;
 const swing=wait<.1?g.strikeTurn*(1-(wait/.1)**2)-.22*(wait/.1):since0<.9?(since0<.22?g.strikeTurn-.13*sin(PI*since0/.22):g.strikeTurn*(1-ease((since0-.22)/.68))):-.22*(1-ease((wait-.1)/.5));
 const idle=(m.still?0:.035*sin(m.b*PI/2)*m.life+.03*m.kick*m.bass)*ease((since0-.9)/.5)*ease((wait-.6)/.4);
 d.put('gavel-arm',g.x,g.y,{w:g.w,turn:swing+idle,behind:'G'});
},
// Two towns shout at each other in turns, two beats each. In a drop they shout at once
'price-towns'(d,m,p){
 for(const [i,h] of p.place.entries()){
  const turn=mod(m.b/2,2),mine=m.still?0:ease(min(1,max(0,1.15-abs(mod(turn-i+.5,2)-.5-.0)*1.6))),say=max(mine,m.drop);
  const v=say*(.35+.65*m.loud)*(.5+.6*m.g),side=i?1:-1,a=i?PI+.35:-.35;
  const wag=.05*sin(m.clock*23+i)*v*m.kick+side*(.16*v-.07*(1-say)*m.life);
  d.put(h.horn.replace('.png',''),...h.root,{w:h.w*(1+.19*v+.09*m.kick*say),turn:wag+look(m,...h.root,a,.4),behind:'R',tint:[1+.35*v,1+.2*v,1+.15*v]});
 }
},
// The whole board nods on the beat, as one, while the man in the middle signs and signs
'forty-meeting'(d,m,p){
 const u=mod(m.b,1),nod=m.still?0:(u<.24?ease(u/.24):exp(-(u-.24)*5.5)*(1-ease((u-.8)/.2)))*(.45+.75*m.g)*min(1,m.life*1.5)*(.3+.7*m.pulse);
 for(const [x,y,w] of [...p.place].sort((a,b)=>a[2]-b[2])){
  const side=x<1100?1:-1,eye=near(m,x,y,150);
  d.put('head',x+side*nod*w*.13+eye*side*w*.06,y+nod*w*.17,{w:w*1.027*(1+.05*nod),turn:side*nod*.5,sy:1-.05*nod,behind:'R'});
 }
 const [x,y,w]=[1028,583,224],k=m.still?0:min(1,.35+m.life);
 // One name every four beats, in quick loops, then the hand goes back for the next
 const name=mod(m.b,4)/4,along=name<.86?ease(name/.86):1-ease((name-.86)/.14);
 d.put('hand',x+(along*20-10)*k+2.2*sin(m.clock*17)*k,y+3*sin(m.clock*21+1)*k*(name<.86?1:-1.5),{w,turn:(.05*sin(m.clock*17+.8)+.05*(along-.5))*k});
},
// The crowd: hands wave in the quiet, rows jump one after another, and in a drop everybody lands on the kick together
'forty-uplifting'(d,m,p){
 const jump=(late,seed)=>{
  if(m.still)return 0;
  const apart=1-clamp(m.drop*1.4),u=mod(m.b-late*apart*.5,1);
  // Without a bass nobody jumps: they reach up slowly, higher as it builds
  return (4*u*(1-u)*(.12+.95*m.g)*m.bass+(1-m.bass)*(.12+.1*sin(m.clock*.8+seed*2.1)+.3*m.build))*(.8+.4*rnd(seed));
 };
 const row=(name,i,late,high)=>{
  const [x,y]=p.place[i],h=jump(late,i),s=1.045;
  d.put(name,x-34*s/1.045+7*sin(m.clock*.9+i)*m.life,y-high*h+high*.12,{w:1536*s,sy:1+.03*h});
 };
 row('crowd-far',0,1,30);row('crowd-mid',1,.66,58);
 for(let i=1;i<=5;i++){
  const [x,y,w]=p.place[i+2],h=jump(.3+.3*rnd(i),i+9),call=near(m,x,y,190);
  const sway=.045*sin(m.b*PI/2+i*1.7)*(.4+m.g)+call*.06*sin(m.clock*8+i);
  d.put('suit-'+i,x+10*sin(m.b*PI/2+i),y-104*h+14-call*22,{w,turn:m.still?0:sway,sy:1+.05*h-.05*(1-h)*m.kick*m.g,tint:[.94+.3*m.kick*m.drop,.94,.94]});
 }
 row('crowd-near',2,0,82);
},
// The pencil draws her while he sings, stroke by stroke; then she is wiped away. The second time it has only reached the lips when the scene ends, and she stays unfinished
'first-sketch'(d,m,p){
 const n=p.path.length-1;
 // One portrait for every four lines sung; the first of the scene starts on "You hear a someone"
 const from=max(0,m.lines.findIndex(l=>/^You hear a someone/.test(l.x)));
 const at=max(0,m.line-from),again=at>=4,part=again?min(3,at-4):at,lips=.7,when=i=>m.lines[from+i]?.t??1e9,done=m.still?1:again?lips*clamp((m.t-when(4))/(when(9)+.6-when(4))):clamp((part+(m.line<from?0:m.sung))/3.8); // before that line the sheet is empty and the hand waits at the top
 const next=m.lines[m.line+1]?.t??1e9,wipe=at===3&&!m.still?ease((m.t-(next-.7))/.6):0;
 const reach=done*n,i=min(n-1,floor(reach)),f=reach-i;
 for(let ink=0;ink<2;ink++)d.put('line',768,512,{pivot:[768,512],order:'order',to:.004+done*.996,soft:.012,alpha:1-wipe,tint:[.9,.7,.7]});
 const jot=m.still||done>=1||again&&done>=lips?0:1,x=mix(p.path[i][0],p.path[i+1][0],f)+3*sin(m.clock*19)*jot,y=mix(p.path[i][1],p.path[i+1][1],f)+4*sin(m.clock*23+1)*jot;
 // While he wipes, the hand sweeps over the sheet on its way back up to the start
 const hx=mix(x,p.path[0][0],wipe)+110*sin(wipe*PI*3)*(1-wipe),hy=mix(y,p.path[0][1],wipe);
 // The arm turns about the elbow, somewhere behind his jacket, so the end of the sleeve never comes out past his head
 const turn=max(-.12,min(.8,.8*(Math.atan2(705-hy,1290-hx)-.503)));
 d.put('arm',hx,hy,{s:p.scale,turn:turn+.02*sin(m.clock*19)*jot,behind:'R'});
},
// Night trains rush past out of the fog. After each one, somebody who was waiting is gone
'first-station'(d,m,p){
 const start=m.lines.find(l=>/^Of course I do/.test(l.x))?.t??0,t=m.still?-1:m.t-start,every=6.1,first=.9;
 const n=floor(t/every),age=t-first-n*every,[vx,vy]=p.vanish,[,,w,h]=p.train; // the train is out of the fog .9 s before its count begins
 p.men.forEach(([x,y,tall],i)=>{
  const gone=m.still?0:ease((t-first-i*every-1.7)/.9),sway=.012*sin(m.clock*.8+i*2);
  d.put('man-'+(i+1),x+gone*6,y,{s:tall/[101,161,452][i],turn:sway,behind:'R',alpha:1-gone,sy:1+.03*gone});
 });
 // The painting has one engine and only one wagon that is near enough to be sharp. So the engine comes first and the same wagon follows it
 // again and again, each put where it really is: q is 1 / how far a point is to the left of where the rails meet, and it shrinks
 // evenly while the train comes nearer. Roof and wheels follow straight lines to that point, and the wheels stay on the painted rail
 const speed=.0034,corner=410,rear=769,next=1007,meet=[1492,343],sx=w/1496,sy=h/492,edge=.00046,wagons=7;
 const roof={[corner]:-.239,[rear]:-.236,[next]:-.234},wheel={[corner]:.1135,[rear]:.0938,[next]:.0865},top=-.238,rail=.185*sx/sy;
 const q0=speed*(1.87-age),shake=m=>sin(m)*.8,come=ease((age+.9)/.7),q=x=>1/(meet[0]-x),near_=.35;
 // One upright line of the painting, x, at the place q: where its upper and lower end go
 const post=(x,at,ro,wh)=>{const d=meet[0]-x,D=1/at,k=(rail-top)/(wh-ro),y=v=>vy+D*(top+((v-meet[1])/d-ro)*k)*sy;return[vx-D*sx,y(0),y(492)]};
 const strip=(a,b,at,seed)=>{ // the painting from a to b, with a at the place at. What is past the left edge is left out
  const end=at+q(b)-q(a);if(end<=edge)return;const cut=max(0,edge-at),x=meet[0]-1/(q(a)+cut),f=(x-a)/(b-a);
  const L=post(x,at+cut,mix(roof[a],roof[b],f),mix(wheel[a],wheel[b],f)),R=post(b,end,roof[b],wheel[b]),j=shake(m.clock*47+seed)*min(1,.001/end);
  d.quad('train',[[L[0],L[1]+j],[R[0],R[1]+j],[L[0],L[2]+j],[R[0],R[2]+j]],{behind:'R',frame:[x/1496,0,b/1496,1],tint:[1.1,1,1],alpha:come,near:near_});
 };
 if(t>=0&&n>=-1&&age>-.9){
  const long=q(next)-q(rear),side=q(rear)-q(corner),wet=(at,wide,frame,a)=>{const D=sx/at;if(at<edge||a<.01)return;const y=vy+.185*D,x=vx-D;d.quad('reflection',[[x-wide*D,y],[x+wide*D,y],[x-wide*D,y+.3*D],[x+wide*D,y+.3*D]],{flat:true,behind:'R',frame,glow:true,alpha:a*come*(.85+.15*sin(m.clock*9+at*3e3))})};
  // The lamps and the windows on the wet ground
  if(q0>edge)wet(q0*.86,.17,[.03,0,.33,1],.45);
  for(let i=0;i<wagons;i++)for(const u of[.35,.6,.85])wet(q0+side+(i+u)*long,.07,[.46,0,.58,1],.5);
  for(let i=wagons;i--;)strip(rear,next,q0+side+i*long,i*2.1);
  strip(corner,rear,q0,1);
  if(q0>edge){const s=q(corner)/q0,D=1/q0,k=(rail-top)/(wheel[corner]-roof[corner]),y=v=>vy+D*(top+((v-meet[1])/(meet[0]-corner)-roof[corner])*k)*sy+shake(m.clock*47+1)*min(1,s),x0=vx-meet[0]*s*sx,x1=vx-D*sx;
   d.quad('train',[[x0,y(0)],[x1,y(0)],[x0,y(492)],[x1,y(492)]],{flat:true,behind:'R',frame:[0,0,corner/1496,1],tint:[1.1,1,1],alpha:come,near:near_})}
 }
},
// The press: photographs ride down the belt, one every two beats, each with a piece blacked out, and drop on the pile
'path-archive'(d,m,p){
 const turn=c=>[c[0],c[1],c[3],c[2]],lerp=(a,b,f)=>a.map((c,i)=>[mix(c[0],b[i][0],f),mix(c[1],b[i][1],f)]);
 const go=m.stride*.5,id=floor(go),f=go-id,name=k=>'sheet-'+(1+mod(k*7+floor(k/3),3)),n=p.path.length,pile=p.piles[0];
 d.quad(name(id-n-1),turn(pile),{});
 for(let k=0;k<n;k++){
  // k: how far down the belt this one is
  const a=p.path[k],b=p.path[k+1];
  if(b)d.quad(name(id-k-1),turn(lerp(a,b,f)),{behind:'R',alpha:k?1:ease(f*3),tint:[1,.96,.9]});
  else{
   const u=ease(f*1.25),fly=lerp(a,pile,u),lift=70*sin(PI*u);
   d.quad(name(id-k-1),turn(fly.map(([x,y],i)=>[x+(i===1||i===2?-8:6)*sin(PI*u),y-lift-(i<2?14:0)*sin(PI*u)])),{});
  }
 }
},
// He listens on the phone. Every question makes him tilt and answer a little sooner. After the last "And so are you" the receiver
// sinks away from his head, and when Mum asks, only the cord still moves
first(d,m,p){
 const R=p.receiver,C=p.cord,asks=m.lines.filter(l=>/^(Do you remember me|Are you (real|there)|Am I there)/.test(l.x)),you=m.lines.filter(l=>/^And so are you/.test(l.x)).at(-1)?.t??1e9;
 let tilt=0;asks.forEach((l,i)=>{if(l.t<you){const answer=l.t+1.5-.25*i;tilt+=ease((m.t-l.t)/.4)*(1-ease((m.t-answer)/.35))-.45*ease((m.t-answer)/.3)*(1-ease((m.t-answer-.3)/.9))}});
 const gone=m.still?0:ease((m.t-you-.6)/9),alive=1-gone;
 const turn=m.still?0:alive*(.022*tilt+.006*sin(m.clock*.8)+.01*(m.loud-.4)*sin(m.clock*7))-.4*gone,x=R.x-50*gone,y=R.y+70*gone;
 // The cord hangs from the mouthpiece: it swings with him, and the voice runs down it
 const away=[C.x-R.x,C.y-R.y],top=[x+away[0]*cos(turn)-away[1]*sin(turn),y+away[0]*sin(turn)+away[1]*cos(turn)],n=C.path.length-1;
 const at=C.path.map(([a,b],i)=>{const u=i/n,free=(1-u)**1.5,q=m.still?0:sin(PI*min(1,u*1.15));
  return [a+(top[0]-C.x)*free+q*((5+9*m.loud*alive)*sin(m.clock*5-i*1.1)*(.35+.65*alive)+(10+26*gone)*sin(m.clock*1.25-u*.9)+30*near(m,a,b,160)*sin(m.clock*6)),b+(top[1]-C.y)*free+q*3*m.kick*m.bass]});
 const side=at.map((o,i)=>{const a=at[max(0,i-1)],b=at[min(n,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return [(a[1]-b[1])/l*C.w/2,(b[0]-a[0])/l*C.w/2]});
 for(let i=0;i<n;i++){const [a,b]=[at[i],at[i+1]],[v,w]=[side[i],side[i+1]];
  d.quad('cord',[[a[0]+v[0],a[1]+v[1]],[a[0]-v[0],a[1]-v[1]],[b[0]+w[0],b[1]+w[1]],[b[0]-w[0],b[1]-w[1]]],{flat:true,behind:'R',frame:[1,i/n,0,(i+1)/n]})}
 d.put('receiver',x,y,{w:R.w,turn,behind:'G'});
},
// The mirror stops obeying: the reflection is a beat late, and then it does something he didn't do
'first-mirror'(d,m,p){
 const cues=m.still?[]:m.lines.flatMap(l=>POSES.filter(([re])=>re.test(l.x)).map(([,pose])=>[l.t+.25,pose]));
 let now=[-99,1],was=1,then=-99;
 for(const c of cues)if(c[0]<=m.t&&c[1]!==now[1]){[then,was]=now;now=c} // the same order twice does not make him start over
 const age=m.t-now[0],turn=age<.7&&was!==now[1]?age/.7:1,pose=turn<.5?was:now[1];
 const x=p.x+p.w/2,y=p.y+p.h,late=m.still?0:sin((m.b-1)*PI/2),spin=turn<1?max(.06,abs(Math.cos(turn*PI))):1;
 const o={w:p.w,sx:spin,behind:'R',tint:[.9,.86,.84]};
 if(pose===4){ // away into the red curtain, smaller and darker with every step
  // told something else on his way, he fades where he is instead of starting over
  const old=now[1]!==4,gone=old?m.t-then:age,go=clamp(gone/9),step=abs(sin(gone*PI*1.15))*(1-go);
  o.w=p.w*(1.02-.42*go);o.turn=.03*sin(gone*PI*1.15);o.tint=[.85-.5*go,.8-.55*go,.78-.55*go];o.alpha=(1-ease((go-.8)*5))*(old?1-ease(turn*2):1);if(old)o.sx=1;
  d.put('mirror-4',x-14*go,y-70*go-8*step,o);return;
 }
 if(pose===2)o.turn=.035*sin(m.clock*7.5)*min(1,age);
 else if(pose===3){o.sy=1+.012*sin(m.clock*1.6);o.turn=-.012*late}
 else{o.turn=.014*late;o.lean=-.015*late*m.g}
 d.put('mirror-'+pose,x+3*late,y,o);
},
// Two agents talk about somebody who isn't there: pulses run up one cord, then the other, and the empty chair turns
'first-agents'(d,m,p){
 const when=re=>m.lines.find(l=>re.test(l.x))?.t??1e9,away=when(/end your participation/),off=when(/^No human ear/),resume=when(/^Resume communication/);
 // The chair turns its back on us once, on their decision, and stays that way
 const c=p.chair,go=m.still?0:ease((m.t-away)/max(1,off-away))*4,n=min(3,floor(go)),f=go-n,o={w:c.w,behind:'R'},x=c.x+c.w/2,y=c.y+c.h;
 d.put('chair-'+(1+n),x,y,{...o,alpha:1-ease((f-.8)/.2)});
 if(f>.3)d.put('chair-'+(2+n),x,y,{...o,alpha:ease((f-.3)/.5)});
 if(m.still)return;
 // Whoever talks sends pulses down his cord, and they come up the other one. Nobody listening: silence, until only the machines go on
 const alive=max(1-ease((m.t-off)/.5),ease((m.t-resume)/.4)),speaker=mod(floor(m.b/2),2),turn=mod(m.b/2,1),talk=max(ease(turn*6)*ease((1-turn)*6),m.drop)*alive;
 if(talk<.02)return;
 for(const [i,cord] of [p['cord-left'],p['cord-right']].entries()){
  const n=cord.length-1,many=6,says=i===speaker;
  for(let k=0;k<many;k++){
   const way=mod(k/many+m.b*.5,1),u=(says?way:1-way)*n,j=min(n-1,floor(u)),q=u-j;
   const end=ease(u/n*8)*ease((1-u/n)*8),big=.6+.5*rnd(k+floor(m.b/2)*7);
   d.put('spark',mix(cord[j][0],cord[j+1][0],q),mix(cord[j][1],cord[j+1][1],q),{w:46*big*(1+.4*m.kick),alpha:talk*end*(says?1:.55),glow:true});
  }
 }
},
// Every line he says adds paper behind him: the stacks grow, sway and start to lean over his listeners
path(d,m,p){
 const said=max(0,m.line)+(m.still?1:m.sung),all=m.lines.length,grow=.3+.5*clamp(said/18)+.5*clamp((said-18)/(all-18));
 const land=m.still?0:exp(-max(0,m.t-(m.lines[m.line]?.t??-99))*5);
 p.stacks.forEach(([x,y,w],i)=>{
  const name=p.order[i],size=d.size(name),s=w/size.w,h=size.h*s*1.02,own=clamp(grow*1.25-.25*rnd(i*3.7)*(1-clamp(grow)));
  const mine=mod(i*5+max(0,m.line),4)===0?1:0,hop=m.still?0:(5+9*m.g)*m.snare*(.4+.6*rnd(i+floor(m.b)));
  const top=mix(y+380+60*rnd(i),y-26,own)-18*land*mine*(1-land)*4-hop;
  // Towards the table, more the taller it is; never still in a drop
  const lean=(x<950?1:-1)*(8+34*own*m.g)+(m.still?0:(4+12*m.g)*own*sin(m.b*PI/2+i*1.7)+18*near(m,x,top+120,220)*sign(m.mouse[0]-x));
  const t=p.opacity[i]*(.78+.22*own),half=w/2;
  d.quad(name,[[x-half+lean,top],[x+half+lean,top],[x-half,top+h],[x+half,top+h]],{flat:true,behind:'R',tint:[t,t,t]});
 });
},
// The photographs flip on the beat, one at a time and once each. Behind each is a bigger story, and it keeps getting bigger
'path-photos'(d,m,p){
 const saw=m.lines.find(l=>/^Then I saw/.test(l.x)),begin=saw?.w?.at(-1)??1e9,first=Math.ceil(m.beatAt(begin)-.2);
 const turns=[4,0,6,3,1,5,7,2]; // which photo goes when: the big one in the middle first, then one every six beats
 const since=p.photos.map((o,i)=>m.still?-1:m.b-first-(turns.indexOf(i)?2+turns.indexOf(i)*6:0)),shown=since.filter(x=>x>.5).length;
 // The thread pulls tight between what has come out so far
 for(const [i,line] of p.thread.entries())for(let k=1;k<line.length;k++){const tight=shown>i?1:0;string(d,line[k-1],line[k],4+tight,{tint:[.7+.25*tight+.3*m.kick,.7,.7]})}
 p.photos.forEach((o,i)=>{
  const s0=since[i],u=clamp(s0/.75),name='photo-'+(i+1+(u>=.5?8:0)),lift=u<1?sin(PI*u):0,land=u<1?0:exp(-(s0-.75)*3);
  // The story keeps growing after it is out
  const size=1+.075*ease((s0-1)/40),x=o.centre[0],y=o.centre[1]-o.h/2,s=o.w/d.size(name).w*size*(1+.1*lift+.03*land);
  const swing=m.still?0:.012*sin(m.b*PI/2+i*1.9)*m.life+.05*land*sin(s0*7)+.09*near(m,x,o.centre[1],170)*sign(m.mouse[0]-x);
  d.put(name,x+18*lift,y+12,{s,sx:max(.02,abs(cos(u*PI))),turn:o.turn+swing,pivot:[d.size(name).w/2,d.size(name).h*.025],behind:'R',tint:u<=0||u>=1?[1,1,1]:[.8,.8,.8]});
 });
},
// He shuts his door. She opens hers just as far as his was, and then wider than any door should go, until the light reaches the listeners
'path-doors'(d,m,p){
 const word=(re,i)=>{const l=m.lines.find(l=>re.test(l.x));return l?.w?.[i]??l?.t??1e9},shut=word(/^He shut the door/,1),held=word(/^She held it open/,1),wider=word(/^Wider/,0),platform=word(/^Hers is a platform/,3);
 const his=m.still?0:.75*(m.t<shut?1:1-ease((m.t-shut)/.16))+(m.t>shut+.16?.035*exp(-(m.t-shut-.16)*7)*abs(sin((m.t-shut)*26)):0);
 const wide=m.still?1:ease((m.t-wider)/1.5),hers=m.still?2:.79*ease((m.t-held)/1.3)+1.21*wide+(.02*sin(m.clock*1.1)+.025*m.kick*m.bass)*wide;
 const a=p.light,arm=p.arm,grip=p.grip,spill=m.still?1:.4*ease((m.t-held-.2)/1.4)+.6*wide,call=m.still?1:ease((m.t-platform+.2)/.8);
 if(spill>.01)d.put('light',a.x,a.y,{w:a.w*(.35+.65*spill),sy:(.35+.75*spill)/(.35+.65*spill),behind:'R',alpha:spill*(.5+.2*m.loud+.2*m.kick*m.bass),glow:true});
 d.put('arm',arm.x,arm.y,{w:arm.w,turn:-.5*(1-wide)-.12*(1-call)+(m.still?0:.03*sin(m.clock*1.3)),behind:'R'});
 // hinge, width of the leaf, how much the free edge grows towards us
 const x1=772+258*cos(his),in1=29*sin(his);d.quad('door-left',[[772,108],[x1,108+in1],[772,620],[x1,620-in1*.93]],{behind:'R',tint:[1-.3*sin(his),1-.3*sin(his),1-.3*sin(his)]});
 const hinge=1392-32*ease(hers/1.7),x2=hinge-(244+32*(1-ease(hers/1.7)))*cos(hers),out=sin(hers)*(38+13*max(0,hers-.79)),past=hers>PI/2;
 if(abs(x2-hinge)>1.5)d.quad(past?'door-reverse':'door-right',[[x2,108-out],[hinge,108],[x2,622+out],[hinge,622]],{behind:'R'});
 const hold=ease((hers-1.85)/.15);if(hold>.01)d.put('grip',grip.x,grip.y,{w:grip.w,behind:'R',alpha:hold});
},
// Something bites: the rod bends hard, the boat tips and rings spread. Neither of them moves
'path-fishing'(d,m,p){
 const when=re=>m.lines.find(l=>re.test(l.x))?.t??1e9,pull=(t,long)=>ease((m.t-t)/.25)*(1-ease((m.t-t-long)/.5));
 // A nibble while they talk tackle, and the real thing when they still go fishing
 const bite=m.still?0:max(.4*pull(when(/^We got to talking tackle/)+1.6,.7),pull((m.lines.find(l=>/^He put the pistol/.test(l.x))?.w?.[5]??1e9),2.6)),fight=bite*sin(m.clock*19)*(.5+.5*m.kick);
 const [bx,by,bw]=p.boat,dy=m.still?0:5*sin(m.clock*.9)+3*sin(m.clock*1.7+1)+7*bite,turn=m.still?0:.008*sin(m.clock*.7)+.03*bite+.004*fight;
 const at=([x,y])=>{const X=x-bx,Y=y-by;return [bx+X*cos(turn)-Y*sin(turn),by+dy+X*sin(turn)+Y*cos(turn)]};
 d.put('reflection',p.reflection[0]+3*sin(m.clock*1.1),p.reflection[1]+dy*.6,{w:p.reflection[2],turn:-turn*.6,sy:1+.05*sin(m.clock*1.3)+.08*bite,alpha:.88+.12*sin(m.clock*2.1)});
 const L=p.rods['rod-left'],R=p.rods['rod-right'],B=p.rods['rod-right-bent'];
 const thin=.76,hole=[1466,p.waterline+22],calm=[1098,p.waterline+34];
 // Rings: slow small ones round the quiet line, quick wide ones where it bites
 if(!m.still)for(let k=0;k<3;k++){
  const a=mod(m.clock*.35+k/3,1);d.put('ring',...calm,{w:20+110*a,sy:.8,alpha:.28*(1-a)*ease(a*6),glow:true});
  const c=mod(m.b*.5+k/3,1);d.put('ring',...hole,{w:20+(70+230*bite)*c,sy:.8,alpha:(.22+.6*bite)*(1-c)*ease(c*6),glow:true});
 }
 const lean=[turn+.012*sin(m.clock*1.4),turn+.012*sin(m.clock*1.2+2)+.3*bite,turn-.25*(1-bite)+.03*fight-.02*4*bite*(1-bite)];
 // Each line hangs from where its rod's tip really is, turned the same way as the rod
 const tip=(rod,a,sx,sy)=>{const [gx,gy]=at(rod.grip),X=(rod.tip[0]-rod.grip[0])*sx,Y=(rod.tip[1]-rod.grip[1])*sy;return [gx+X*cos(a)-Y*sin(a),gy+X*sin(a)+Y*cos(a)]};
 const tipL=tip(L,lean[0],1,1),tipR=tip(R,lean[1],thin,1),tipB=tip(B,lean[2],thin,1+.03*fight);
 string(d,tipL,calm,2,{alpha:.4});
 string(d,[mix(tipR[0],tipB[0],bite),mix(tipR[1],tipB[1],bite)],[hole[0]+10*bite*sin(m.clock*3.1),hole[1]],2,{alpha:.45+.4*bite});
 d.put('rod-left',...at(L.grip),{w:L.width,turn:lean[0]});
 d.put('rod-right',...at(R.grip),{w:R.width,sx:thin,turn:lean[1],alpha:1-ease(bite*2-.6)});
 d.put('rod-right-bent',...at(B.grip),{w:B.width,sx:thin,turn:lean[2],sy:1+.03*fight,alpha:ease(bite*2-.4)});
 d.put('boat',bx,by+dy,{w:bw,turn});
},
// A parliament of horns: whoever speaks, the heads turn that way in a wave; on the drop all of them at once
'voice-parliament'(d,m,p){
 const seats=p.seats,floorOf=k=>seats[floor(rnd(k*3.7+.3)*seats.length)],all=m.still?0:ease((m.drop-.2)/.4)*m.bass,pace=4;
 const cry=m.lines.find(l=>/^A hundred million mouths/.test(l.x)),after=m.lines[m.lines.indexOf(cry)+1]?.t??1e9,mouths=cry?.w?.[3]??1e9;
 for(let i=0;i<seats.length;i++){
  const [x,y,w]=seats[i],size=w*1.12;let aim=0,v=0;
  if(m.still)aim=(p.speaker[0]-x)/260;
  else{
   const now=floorOf(floor(m.b/pace)),away=hypot(now[0]-x,(now[1]-y)*1.6),late=(1-all)*away/420,b=m.b-late,k=floor(b/pace),q=ease((b/pace-k)*pace/.55);
   const side=s=>{const dx=s[0]-x;return dx/(70+.35*abs(dx))/1.6};
   const a=side(floorOf(k-1)),c=side(floorOf(k));aim=mix(a,c,q);
   // In a drop they all swing left and right together, a beat each
   if(all){const n=floor(m.b),e=ease((m.b-n)/.35),odd=mod(n,2);aim=mix(aim,mix(odd?-.95:.95,odd?.95:-.95,e),all)}
   // "A hundred million mouths": row after row they turn to face us, and stay so until the next line
   const lock=ease((m.t-mouths-max(0,900-y)/500)/.3)*(1-ease((m.t-after)/.7));aim*=1-lock;
   v=(now===seats[i]?1-all:0)*(1-lock)*(.4+.6*m.loud)+max(all,lock)*.5*m.kick;
  }
  const eye=near(m,x,y,260);if(eye>.02)aim=mix(aim,(m.mouse[0]-x)/110,min(1,eye*1.4));
  const f=4+max(-3,min(3,Math.round(aim*3))),dim=.72+.28*min(1,w/40)+.45*v;
  d.put('member-'+f,x,y-w*.1*v-all*w*.16*m.kick,{s:size/100*(1+.16*v),behind:'R',tint:[dim,dim,dim]});
 }
},
// Two heads on one body, answering each other beat by beat. Across the border they part, and each bows just as politely while it accuses the other
voice(d,m,p){
 const line=re=>m.lines.find(l=>re.test(l.x)),border=line(/^Across the border/)?.t??1e9,says=line(/^His says you fired first/)?.w,both=line(/^TWO PERFECT/i)?.t??1e9,end=line(/^I'm in your pocket/)?.t??1e9;
 const during=(a,b)=>ease((m.t-a)/.35)*(1-ease((m.t-b)/.45)),apart=m.still?0:during(border,end),out=m.still?0:during(both,end),breath=m.still?0:during(both-.6,both-.05);
 const jab=x=>{const v=mod(x,2);return v<1?ease(v*6)*exp(-v*3.2):0};
 for(const side of [-1,1]){
  const h=side<0?p['head-left']:p['head-right'],w=side<0?p['breath-left']:p['breath-right'];
  // a beat each, and only half a beat apart once they have a border between them
  const speak=m.still?0:jab(m.b+(side<0?0:1-.5*apart))*(.35+.65*m.bass),bow=m.still||!says?0:side<0?during(says[0],says[5]-.1):during(says[5],says[9]-.1);
  const turn=side*((.045+.05*m.g)*speak+.25*bow+(.17+.05*m.kick)*out-.05*breath)+(m.still?0:.006*sin(m.clock*1.1+side))+side*.06*near(m,...h.bell,200);
  const x=h.x+side*(14*apart+7*out),y=h.y+5*bow,at=[w.x-h.x,w.y-h.y];
  d.put(side<0?'breath-left':'breath-right',x+at[0]*cos(turn)-at[1]*sin(turn),y+at[0]*sin(turn)+at[1]*cos(turn),{w:w.w*(1+.12*speak),turn:turn+(m.still?0:.03*sin(m.clock*.7+side)),alpha:min(1,.55+.6*speak+.3*bow+.4*out)});
  d.put(side<0?'head-left':'head-right',x,y,{w:h.w*(1+.012*speak+.015*out*m.kick),turn,behind:'R',tint:[1+.12*speak+.1*bow,1+.08*speak+.07*bow,1+.05*speak]});
 }
},
// Everybody walks, and nobody gets anywhere: round and round inside the line he has drawn
'voice-detour'(d,m,p){
 const {centre:[cx,cy],rx,ry,turn}=p.circle,count=32,crowd=[],go=m.stride*.085;
 for(let i=0;i<count;i++){
  const row=i%2?1:.8,a=-(go*(i%2?1:1.12)+(i+.5*rnd(i))/count*2*PI),x=rx*.9*row*cos(a),y=ry*.72*row*sin(a);
  crowd.push([cy+y+x*sin(turn)+7,cx+x,i,sin(a),cos(a)]);
 }
 crowd.sort((a,b)=>a[0]-b[0]);
 for(const [y,x,i,depth,side] of crowd){
  // To the right in front, away at the right end, back to the left at the far side
  const near01=(depth+1)/2,tall=mix(p.far*1.5,p.near*1.02,near01),f=1+mod(floor(m.stride*5+i*3),8),away=side>.86&&depth<.45;
  const eye=near(m,x,y-20,90);
  d.put((away?'back-':'walk-')+f,x,y-8*eye,{s:tall/174*(1+.15*eye),sx:away?1:(depth<0?-1:1)*max(.42,min(1,abs(depth)*2.4)),behind:'R',tint:[1.75,1.5,1.35]});
 }
},
// Somebody walked here. He sweeps the footprints away, and they do not come back
'voice-square'(d,m,p){
 const n=WALKED.length,line=re=>m.lines.find(l=>re.test(l.x)),start=(line(/^What happened in that/)?.t??0)-.4,no=line(/^No incident/)?.t??1e9,ask=line(/^Shall I delete/),wipe=ask?.w?.[2]??1e9;
 // One walk, up to his broom by "No incident". Then he sweeps it away, a few steps at a time, and the last heel goes on "delete"
 const swept=k=>k?mix(no+1,wipe-1.6,floor((n-1-k)/3)/4)+.13*((n-1-k)%3):wipe;
 // One stroke for every few steps: reach out, then pull. Before and after he only leans on the broom
 const first=no+1,every=max(.5,(wipe-1.6-first)/4),run=m.t<first+every*4.6?(m.t-first)/every:(m.t-wipe+.25)/1.1,busy=!m.still&&(m.t>first-.4&&m.t<first+every*4.6||m.t>wipe-.25&&m.t<wipe+.85);
 const u=mod(run,1),stroke=busy&&run>=0?(u<.3?-ease(u/.3):-1+1.5*ease((u-.3)/.35)-.5*ease((u-.65)/.35)):0,B=p.broom,S=p.sweeper;
 const bristles=[1164-60*stroke,543+8*stroke];
 // The prints lie on the stones, so they come first and he stands in front of them. The lamp is what shows them
 const print=(q,k,alpha,o={})=>{
  const c=PAVING.sole(q,k%2?1:-1,o.size,o.turn),[x,y]=[(c[0][0]+c[3][0])/2,(c[0][1]+c[3][1])/2],lit=.42+.58*exp(-hypot(x-1430,(y-330)*1.3)/330);
  d.quad(k%2?'print-right':'print-left',c.map(([a,b])=>[a+(o.dx||0),b+(o.dy||0)]),{alpha:alpha*(.5+.42*lit),behind:"R",tint:[lit*1.05,lit*.74,lit*.46]});
 };
 // The same feet follow the pointer over the stones
 if(m.mouse[2]>.05){
  const steps=PAVING.walk([[1345,400],[max(560,m.mouse[0]),max(300,min(985,m.mouse[1]))]]),many=steps.length;
  steps.forEach((q,k)=>{const fresh=mod(m.b*2-k,many+3)/(many+3);print(q,k,m.mouse[2]*(1-fresh*.75))});
 }
 WALKED.forEach((q,k)=>{
  const age=m.still?9:(m.t-mix(start,no-.3,k/(n-1)))*2.4,gone=m.still?0:ease((m.t-swept(k))/.6);
  if(age<0||gone>=1)return;
  const [x]=PAVING.at(q);
  print(q,k,(1-gone)*ease(age*8),{size:1+.25*exp(-age*6),turn:gone*.6*(k%2?1:-1),dx:(bristles[0]-x)*gone*.18+gone*14*sin(k*4),dy:gone*8});
 });
 if(S){
  const lean=(m.still?0:.008*sin(m.clock*.9))-.028*stroke,spot=[B.x-S.x,B.y-S.y],turn=lean+.13*stroke;
  d.put('shadow',p.shadow.x,p.shadow.y,{w:p.shadow.w,turn:lean*.6,behind:'R'});
  d.put('sweeper',S.x,S.y,{w:S.w,turn:lean,behind:'R'});
  d.put('broom',S.x+spot[0]*cos(lean)-spot[1]*sin(lean),S.y+spot[0]*sin(lean)+spot[1]*cos(lean),{w:B.w,turn,behind:'R'});
 }
},
// Every line pulls a ribbon of voice out of her mouth and into the horn, and leaves a little less of her
'voice-ribbon'(d,m,p){
 const line=m.lines[m.line],end=(line?.w?.at(-1)??line?.t??0)+.9,x=m.text;
 let left=m.still?.9:/^Lose your/.test(x)?mix(1,.72,m.sung):/^Lose my/.test(x)?mix(.72,.5,m.sung):/^I'll speak/.test(x)?mix(.5,.16,m.sung):/absolutely right/.test(x)?mix(.4,.06,m.sung):.7;
 const pull=m.still?0:ease((m.t-end+.35)/1.5),out=m.still?1:ease(m.sung*2.4+.02),wave=m.still?0:4*sin(m.clock*2.3);
 // In the last chorus she loses a little more with every line and gets nothing back
 const from=m.lines.findIndex(l=>/^Perhaps a parliament/.test(l.x)),last=m.lines.findIndex(l=>/^We lost our voice/.test(l.x)),begin=m.lines.findIndex((l,i)=>i>from&&/^Lose your voice/.test(l.x));
 let head=out*1.02,tail=pull*1.06-.05;
 if(!m.still&&from>=0&&m.line>=begin&&begin>from)left=mix(1,.08,clamp((m.line-begin+m.sung)/(last-begin)));
 if(!m.still&&last>=0&&m.line>=last){ // an ember at her mouth on "We", the last strand goes on "lost", and then there is only his horn
  const [we,lost]=m.lines[last].w;left=m.line>last?0:.08*(1-ease((m.t-lost)/1.2));
  head=m.line>last?1:.05*ease((m.t-we)/.2)+ease((m.t-lost)/1.3);tail=m.line>last?1.1:ease((m.t-lost-.25)/1.7)*1.1-.05;
 }
 const c=p.mouth,o={order:'ribbon-order',from:tail,to:head,soft:.05,behind:'R'};
 if(tail<1&&head>.01)for(let k=0;k<2;k++)d.quad('ribbon',[[0,wave*(k?1:-.6)],[1536,-wave*(k?.6:-.3)],[0,1024+wave],[1536,1024-wave*.5]],{...o,flat:true,alpha:k?.5+.4*m.loud:1,tint:[1.15+.5*m.loud,1.1,1.05],glow:!!k});
 const w=p.woman,talk=m.still?0:m.loud*(1-pull);
 for(let k=0;k<2;k++)d.put('woman',c[0]-talk*3,c[1],{w:w.w,alpha:left*(k?.6:1),turn:.006*sin(m.clock*.8),lean:.01*talk,tint:[1.2,1.1,1.1]});
},
// The man stands still. His shadow grows with every word, and then it moves on its own
'legacy-rage'(d,m,p){
 const cues=m.still?[]:m.lines.flatMap(l=>SHADOW.filter(([re])=>re.test(l.x)).map(([,k])=>[l.t,k]));
 let now=[-99,1],was=1;for(const c of cues)if(c[0]<=m.t){was=now[1];now=c}
 const [x,y,w]=p.shadows['shadow-1'],q=was===now[1]?1:ease((m.t-now[0])/.75),h=w*810/650;
 const from=m.lines.find(l=>/^You want to cancel/.test(l.x))?.t??0,over=m.lines.find(l=>/^Would you like to hear/.test(l.x))?.t??1e9;
 const rise=m.still?.3:ease((m.t-from)/52)*(1-.8*ease((m.t-over)/2.5));
 const slow=m.still?0:sin(m.clock*.55),shake=m.still?0:rise*(.006*sin(m.clock*7.3)+.004*sin(m.clock*11.1))*(.4+m.loud);
 const o=k=>({pivot:[325,810],s:w/650*(.88+.1*rise+.015*m.kick*rise),turn:.012*slow+shake+(k===2?-.02:0),behind:'R'});
 const at=[x+w/2-26*rise+4*slow,y+h+10];
 // The lamp throws more light on the wall, so that the shadow stands out
 d.quad('back',[[0,0],[1536,0],[0,1024],[1536,1024]],{flat:true,behind:'R',glow:true,alpha:.55+.25*rise});
 // One shape melts into the next and the wall never goes bare in between
 if(q<1)d.put('shadow-'+was,...at,{...o(was),alpha:1-ease(q*1.6-.6)});
 d.put('shadow-'+now[1],...at,{...o(now[1]),alpha:q<1?ease(q*1.6):1});
},
// A child comes down one stair at a time while the news is told, stops to ask, and turns away
'legacy-hall'(d,m,p){
 const when=re=>m.lines.find(l=>re.test(l.x))?.t??1e9,start=when(/^We have received/)+1.2,ask=when(/^Is Dad coming/),you=when(/^Are you\?/),here=when(/^I'm already here/)+.7;
 // He comes down only while there is light to see him by, stands still in the dark, and is at the foot of the stairs when he asks
 const heart=m.lines.find(l=>/^His heart went quiet/.test(l.x)),dark=(heart?.w?.at(-1)??1e9)-.3,lamp=when(/^I kept the lights on/)+1.1,one=1.05,early=min(3,max(0,floor((dark-start)/one))),late=min(6-early,max(0,floor((ask-lamp)/one)));
 const last=p.steps.length-1;let k=6-early-late,u=0;
 if(!m.still){
  const go=(t0,n)=>{const f=max(0,m.t-t0)/one;if(f>=n)k+=n;else{k+=floor(f);u=min(1,(f-floor(f))*one/.95)}};
  go(start,early);if(m.t>=lamp)go(lamp,late);
  if(m.t>=you){k=6;u=0;go(you,1)}
 }
 const turned=m.still?0:clamp((m.t-here)/.45),back=turned>.5;
 const a=p.steps[k],b=p.steps[min(last,k+1)],e=ease(u),moving=u>0&&u<1;
 const x=mix(a[0],b[0],e),y=mix(a[1],b[1],ease(u*1.15-.15)),h=mix(a[2],b[2],e);
 const name=back?'child-4':moving?'child-'+(2+k%2):'child-1',hop=moving?-.02*h*sin(PI*u):0;
 d.put(name,x+(m.still?0:1.2*sin(m.clock*.9)),y+hop,{s:h/685,sx:turned>0&&turned<1?max(.25,abs(cos(turned*PI))):1,turn:moving?.02*sin(PI*u)*(k%2?1:-1):0,tint:[2.4,2,1.7],behind:'R'});
},
// He reads: a page turns with every line, and a little light gets out of the book
legacy(d,m,p){
 const [x,y,w]=p.canvas,line=m.lines[m.line],age=m.still||!line?9:m.t-line.t+.15,q=age/1.5;
 const lit=m.still?.25:.2+.55*sin(PI*clamp(q))+.12*m.loud+.05*sin(m.clock*1.3);
 d.put('glow',826,412,{w:330,sy:.62,alpha:lit*.62,glow:true,behind:'R'});
 if(q<=0||q>=1)return;
 const f=ease(q)*5,k=floor(f),u=f-k,s=w/1020,shown=min(1,q*9)*min(1,(1-q)*9);
 d.put('page-'+(k+1),x,y,{s,behind:'R',alpha:shown*(1-ease(u*2-1))});
 if(k<5)d.put('page-'+(k+2),x,y,{s,behind:'R',alpha:shown*ease(u*2)});
},
// The father breathes slowly over his bills. The cup comes a little closer when he is told to finish his coffee, and stays there
'legacy-kitchen'(d,m,p){
 const when=re=>m.lines.find(l=>re.test(l.x))?.t??1e9,boy=when(/^You've got bills/)+1.9,offer=when(/^So finish your coffee/)+.4;
 const G=p.glove,[sx,sy]=G.shoulder,give=m.still?0:ease((m.t-offer)/2.6),slip=m.still?0:exp(-max(0,m.t-boy)*1.1)*ease((m.t-boy)/.2)*(m.t<offer?1:0);
 const a=(m.still?0:.012*sin(m.clock*.62))-.1*give+.02*slip,from=(X,Y)=>[sx+(X-sx)*cos(a)-(Y-sy)*sin(a),sy+(X-sx)*sin(a)+(Y-sy)*cos(a)];
 const cup=from(p.cup.x,p.cup.y),tip=.35*a+.05*slip*sin(m.clock*13);
 d.put('cup-shadow',cup[0],p['cup-shadow'].y,{w:p['cup-shadow'].w,behind:'R',alpha:.8-.35*give});
 d.put('cup',...cup,{w:p.cup.w,turn:tip,behind:'R'});
 d.put('glove',...from(G.x,G.y),{w:G.w,turn:a,behind:'R'});
 d.put('steam',cup[0],cup[1],{w:p.steam.w*(1+.05*sin(m.clock*.5)),sy:1+.07*sin(m.clock*.8+1),lean:m.still?0:.05*sin(m.clock*.55)+.12*near(m,cup[0],cup[1]-120,200)*sin(m.clock*3),behind:'R',alpha:.75+.25*sin(m.clock*.9)});
 const sob=m.still?0:ease((m.t-boy)/.8)*(1-ease((m.t-offer)/2)),air=m.still?0:.5+.5*sin(m.clock*1.05);
 d.put('man',p.man.x,p.man.y,{w:p.man.w*(1+.006*air),sy:1+.014*air+.006*sob*abs(sin(m.clock*4.3)),behind:'R'});
},
// Steam covers the mirror and is wiped away in slow strokes. The face behind it never comes clear
'legacy-shave'(d,m,p){
 const when=re=>m.lines.find(l=>re.test(l.x))?.t??1e9,start=when(/^I taught him to shave/),wipes=[when(/^I showed him the footage/),when(/^I think he turned out/)-.3];
 let since=start-2.5,wiped=0;
 for(const t of wipes)if(m.t>=t){if(m.t<t+2.4)wiped=(m.t-t)/2.4;else{wiped=0;since=t+2.4}}
 const thick=m.still?.6:ease((m.t-since)/7.5)*(.9+.1*sin(m.clock*.7)),[x,y,w]=p.steam,o={s:w/704,behind:'R'};
 if(wiped>0)o.order='wipe-order',o.from=ease(wiped)*.64-.03,o.to=2,o.soft=.03;
 d.put('steam',x,y,{...o,alpha:thick});
 // More of it drifts up through the glass
 if(!m.still&&!wiped)d.put('steam',x+6*sin(m.clock*.31),y+5*sin(m.clock*.23+1),{...o,alpha:thick*(.25+.15*sin(m.clock*.5)),glow:true});
},
// The stones come up out of the sea with the words, bob, and later the path stops being one you can trust
'forty-sea'(d,m,p){
 const lay=m.lines.find(l=>/^Lay the axioms/.test(l.x)),doubt=m.lines.find(l=>/^But somewhere past the last/.test(l.x));
 for(let i=p.place.length-1;i>=0;i--){
  const [x,y,w]=p.place[i],born=lay?(lay.w[i]??lay.t+i*.4):0;
  let up=m.still?1:ease((m.t-born)/.8);
  const swell=.035*sin(m.clock*1.7-i*.9)*(1+m.kick*m.g);
  const wander=m.still||!doubt?0:ease((m.t-doubt.t)/3)*(.2+.8*m.g);
  up=up*(1-wander*(.5-.5*cos(m.stride*PI/4-i*1.05)))*.97+swell*up-.25*near(m,x,y,w*.6+60)*up;
  if(up<=.02)continue;
  const name=p.order[i],k=w/{'stone-1':808,'stone-2':496,'stone-3':360}[name],full={'stone-1':163,'stone-2':110,'stone-3':84}[name],h={'stone-1':227,'stone-2':185,'stone-3':171}[name];
  const rows=min(h,full*min(1.12,up)),top=y-rows*k,c=[[x-w/2,top],[x+w/2,top],[x-w/2,y],[x+w/2,y]];
  // What is under water shows upside down for a little way
  d.quad(name,[[x-w/2,y-2],[x+w/2,y-2],[x-w*.47,y+rows*k*.5],[x+w*.47,y+rows*k*.5]],{flat:true,behind:'R',frame:[0,rows/h,1,rows/h*.35],alpha:.42*min(1,up),tint:[.55,.3,.26],fadeTop:.01});
  d.quad(name,c,{flat:true,behind:'R',frame:[0,0,1,rows/h]});
 }
},
// Dinner comes down the table, past the guests, and over the edge into the wheat
'price-harvest'(d,m){
 const step=.873,go=m.stride*.25,first=floor(go),menu=[1,2,5,6,4,2,1,6,5,4];
 for(let row=17;row>=-2;row--){
  const n=row-(go-first),id=row+first,s=.655*step**n;if(s<.035)continue;
  const x=1170-495*s,y=326+501*s,fade=clamp((s-.035)*40),tint=[.72+.4*s,.68+.42*s,.64+.45*s];
  // Off the end: it slides, tips and drops out of sight
  const over=max(0,-n-.05),fall=over*over*520,tip=over*1.5;
  const hop=(1-exp(-abs(sin(m.b*PI))*3))*0+m.kick*m.g*7*s;
  const side=(name,dx,k,seed)=>{
   const jolt=near(m,x+dx*s,y,120)*8*s;
   d.put(name,x+dx*s,y+fall-hop*(.4+.6*rnd(seed))-jolt,{s:s*k,alpha:fade,tint,behind:'R',turn:(dx<0?-1:1)*tip*.7+jolt*.01*sin(m.clock*9+seed)});
  };
  side('dish-3',-272,1,id);side('dish-3',268,1,id+40);
  if(mod(id,2))side('dish-4',150,.62,id+80);
  side('dish-'+menu[mod(id,menu.length)],0,menu[mod(id,menu.length)]===4?.7:1.05,id+20);
 }
},
// Dinner is served. The lid goes up on "a feast", and what is under it is not food. Every time we come back fewer are left at the table
'price-feast'(d,m,p){
 const line=re=>m.lines.filter(l=>re.test(l.x)),feast=line(/^But a feast/)[0],up0=m.still?-9:feast?.w?.[2]??feast?.t??0,more=line(/^Bigger model/)[0]?.t??1e9,last=line(/^Make a little/).at(-1)?.t??1e9;
 const t=m.still?0:m.t,beat=m.kick*m.pulse,since=t-up0;
 // The guests: half of them leave on the beat when the slice gets bigger, the rest at the sacrifice. One stays
 const rank=(i,side)=>i===1&&side>0?15:mod((i*2+(side>0?1:0))*7+(i*2+(side>0?1:0)>3?4:0),15);
 const out=(i,side)=>{const r=rank(i,side);return r>14?1e9:r<8?more+.55+r*.441:last+.4+(r-8)*.441};
 // The small lids go up one after another, all the way to the horizon
 const opened=i=>m.still?1:ease((since-.75-i*.22)/.34);
 for(let i=p.rows.length-1;i>=0;i--){
  const r=p.rows[i],s=r.plate.w/193;
  for(const side of [-1,1]){
   const g=r[side<0?'guest-left':'guest-right'],gone=m.still?0:ease((t-out(i,side))/.42);if(gone>=1)continue;
   const fright=since>0&&!m.still?exp(-max(0,since-.75-i*.22)*1.6)*opened(i):0,nod=m.still?0:.5+.5*sin(m.b*PI+i*1.3+side);
   d.put(side<0?'guest-left':'guest-right',g.x+side*(150*gone+16*fright)*s,g.y+(70*gone*gone-3*nod-8*fright)*s,{w:g.w,lean:side*(.16*fright+.02*sin(m.clock*.9+i*2))+side*.5*gone,alpha:1-gone,behind:'R'});
  }
  d.put('plate',r.plate.x,r.plate.y,{w:r.plate.w});
  const o=opened(i),h=r['small-horn'],turn=i%2?1:-1,say=m.still?.3:o*(mod(floor(m.b)+i,2)?.25:1)*(.35+.65*m.g)*exp(-mod(m.b,1)*2.4);
  if(o>0)d.put('small-horn',turn<0?h.x:2*r.plate.x-h.x,h.y-3*say*s,{w:h.w*(.7+.3*o)*(1+.2*say),sx:-turn,turn:turn*(.10*say)+.02*sin(m.clock*31+i)*say,tint:[1+.3*say,1+.15*say,1+.1*say]});
  const l=r['small-lid'],go=m.still?1:ease((since-.75-i*.22)/.6);
  if(go<1)d.put('small-lid',l.x,l.y-(150*go+3*beat*(since<0?1:0))*s,{w:l.w*(1+.1*go),turn:.5*go*turn,alpha:1-ease((go-.45)/.55)});
 }
 // The great lid hangs from his hand: up with a jerk, a little too far, and then it sways to the beat
 const lift=m.still?1:since<0?0:1+exp(-since*3.4)*-cos(since*7.2),k=max(0,lift),rattle=since<0&&!m.still?ease((t-up0+3.2)/2.8)*beat:0;
 const A=p.arm,C=p.closed.arm,open=clamp(k),turn=mix(C.turn,A.turn,k)+(since>0&&!m.still?.022*sin(m.b*PI/2)+.02*beat:.012*rattle),size=mix(C.w,A.w,open)/A.w,L=[-353*size,70*size];
 const knob=[A.x+L[0]*cos(turn)-L[1]*sin(turn),A.y+L[0]*sin(turn)+L[1]*cos(turn)];
 if(k>.02){
  const H=p.horn,born=m.still?1:ease(since/.22),v=m.still?.2:born*(.25+.75*m.g)*(mod(floor(m.b),2)?.55:1)*exp(-mod(m.b,1)*2.1),pop=m.still?0:exp(-since*4)*sin(min(PI,since*9));
  d.put('horn',H.x+10*v,H.y+18*(1-born)-6*v,{w:H.w*(.82+.18*born+.08*v+.10*pop),turn:.03*sin(m.clock*.8)+.035*v*sin(m.clock*37)+look(m,H.x,H.y,PI,.1),tint:[1+.22*v,1+.12*v,1+.08*v]});
 }
 d.put('lid',knob[0],knob[1],{w:mix(p.closed.w,p.lid.w,open),turn:p.lid.turn*k+(since>0&&!m.still?.07*exp(-since*.9)*sin(since*6)+.03*sin(m.b*PI/2):.014*rattle*sin(m.clock*47))});
 d.put('arm',A.x,A.y,{w:A.w*size,turn});
},
// No words here, only the fight. Two puppets shout and lunge in turns on the beat. Then a hand rises from the front row,
// and it holds the strings of the man who holds the strings. When it lets go, everybody drops
'price-duel'(d,m,p){
 const FROM=126.9,RISE=135.98,END=142.45,t=m.still?139:m.t,b=m.still?0:m.b,limp=m.still?0:ease((t-END)/.45),down=m.still?1:ease((t-FROM-.2)/1.5),live=(1-limp)*down;
 const buy=m.still?1:ease((t-RISE)/1.1),fast=t>RISE+1.8&&!m.still,span=fast?1:2,turn=floor(b/span),u=mod(b,span)/span*(fast?.62:1),who=mod(turn,2)?1:-1; // -1 the left one attacks
 const hit=m.still?.8:(u<.14?ease(u/.14):exp(-(u-.14)*3.2))*live,flinch=m.still?.5:(u<.2?ease((u-.08)/.12):exp(-(u-.2)*2.6))*live,shout=m.still?1:clamp((u-.08)/.05)*exp(-max(0,u-.16)*2.9)*live;
 // Whoever holds the strings moves a moment before the ones who hang from them
 const pull=m.still?0:who*(mod(b,span)/span<.5?1:-1)*exp(-mod(b,span/2)*2.2)*live,sway=m.still?0:sin(m.clock*.9);
 const spin=(x,y,a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)],tie=(name,at,x,y,w,a,flip=1)=>{const i=d.size(name),k=w/i.w,v=spin((at[0]-i.pivot[0])*k*flip,(at[1]-i.pivot[1])*k,a);return [x+v[0],y+v[1]]};
 const line=(a,c,w=2.6,alpha=1)=>{const n=hypot(c[0]-a[0],c[1]-a[1])||1,x=(a[1]-c[1])/n*w/2,y=(c[0]-a[0])/n*w/2;d.effect('flat',[[a[0]-x,a[1]-y],[a[0]+x,a[1]+y],[c[0]-x,c[1]-y],[c[0]+x,c[1]+y]],{near:.62,alpha,more:[.86,.70,.47,1]})};
 const M=p.man,H=p.hand,lift=buy*(1-limp),jerk=lift*(m.still?.5:pull)*.03,mx=M.x+6*sway+14*lift*pull,my=M.y+10*(1-down)*0+34*limp;
 d.put('man',mx,my,{w:M.w,turn:jerk+.05*limp,behind:'R'});
 const hx=H.x+10*sway+18*pull+(mx-M.x),hy=H.y-9*abs(pull)+(1-down)*-70+46*limp,ht=-.10*pull+.02*sway+.16*limp;
 // The strings end on the cross in the order they hang in, since the hand is drawn mirrored
 const cross=['right','innerRight','innerLeft','left'].map(k=>tie('hand',p.ties.hand[k],hx,hy,H.w,ht,-1));
 for(const side of [-1,1]){
  const mine=side===who,go=mine?hit:-.62*flinch,f=-side,X=x=>side<0?x:2*1023-x,B=p['puppet-body']; // f 1 faces right
  const hop=m.still?0:(mine?44*sin(PI*clamp(u/.3)):8*flinch)*live,fall=limp*limp;
  const x=X(B.x+(go>0?118:70)*go+10*fall),y=B.y-hop-560*(1-down)+72*fall,a=f*(.24*go+.95*fall+(m.still?0:.03*sin(m.clock*2.3+side)));
  const part=(name,q,extra,o={})=>{const [dx,dy]=spin((q.x-B.x)*f,q.y-B.y,name==='puppet-legs'?0:a);d.put(name,x+dx,y+dy,{w:q.w*(o.k||1),sx:f,turn:(name==='puppet-legs'?0:a)+f*(q.turn+extra),behind:'R',tint:o.tint});return [x+dx,y+dy]};
  part('puppet-legs',p['puppet-legs'],.10*go-.75*fall);part('puppet-body',B,0);
  const say=mine?shout:0,arm=-.30*go+.05*sin(m.clock*3+side)*live+1.1*fall,A=part('puppet-arm',p['puppet-arm'],arm),horn=-.12*go+1.2*fall,N=part('puppet-horn',p['puppet-horn'],horn,{k:1+.16*say,tint:[1+.25*say,1+.2*say,1+.15*say]});
  // What comes out of the horn: a poster's idea of noise
  if(say>.03){
   const aim=a+f*horn-f*.24,mouth=tie('puppet-horn',[300,120],N[0],N[1],p['puppet-horn'].w*(1+.16*say),a+f*(p['puppet-horn'].turn+horn),f);
   for(let i=-2;i<=2;i++){const w=aim+i*.19,c=[cos(w)*f,sin(w)*f],near=16+10*(1-say),far=near+(i%2?95:150)*(.55+.45*say),q=[mouth[0]+c[0]*near,mouth[1]+c[1]*near],e=[mouth[0]+c[0]*far,mouth[1]+c[1]*far],s=5+9*say;
    d.effect('flat',[[q[0]-c[1]*s,q[1]+c[0]*s],[e[0],e[1]],[q[0]+c[1]*s,q[1]-c[0]*s],[e[0],e[1]]],{near:.6,alpha:min(1,say*2.4),more:i%2?[.80,.07,.03,1]:[.95,.80,.55,1]})}
  }
  const o=1-ease((t-END)/.12)*(m.still?0:1);
  if(o>0){
   const back=tie('puppet-body',p.ties['puppet-body'].wrist,x,y,B.w,a,f),front=tie('puppet-arm',p.ties['puppet-arm'].wrist,A[0],A[1],p['puppet-arm'].w,a+f*(p['puppet-arm'].turn+arm),f),head=tie('puppet-horn',p.ties['puppet-horn'].bell,N[0],N[1],p['puppet-horn'].w,a+f*(p['puppet-horn'].turn+horn),f);
   const [outer,inner]=side<0?[cross[0],cross[1]]:[cross[3],cross[2]];line(outer,back,2.4,o);line(inner,front,2.4,o);line(inner,head,2.4,o);
  }
 }
 d.put('hand',hx,hy,{w:H.w,sx:-1,turn:ht});
 if(buy<=0)return;
 // The highest bidder, right in front of us
 const Q=p.buyer,qx=965+12*sway,qy=1010+560*(1-buy)-10*abs(pull)*lift+(m.still?0:40*limp),qt=.07*pull*lift-.10*limp+.012*sway,w=385,taut=clamp((buy-.55)/.45)*(1-ease((t-END)/.12)*(m.still?0:1));
 if(taut>0){
  const T=p.ties.buyer,ends=[[T.left,tie('hand',p.ties.hand.wrist,hx,hy,H.w,ht,-1)],[T.middle,[mx-10,my-250]],[T.right,tie('man',p.ties.man.rightWrist,mx,my,M.w,jerk)]];
  for(const [at,to] of ends){const from=tie('buyer',at,qx,qy,w,qt);line(from,[mix(from[0],to[0],taut),mix(from[1],to[1],taut)],3.4)}
 }
 d.put('buyer',qx,qy,{w,turn:qt});
},
// Nobody is left. The horns go on across the dirty plates, louder and louder, until the cloth is pulled away. Under it lies the bill
'price-empty'(d,m,p){
 const FROM=192.9,PULL=205.95,t=m.still?FROM:m.t,rage=m.still?.5:ease((t-195.6)/.8),n=20,C=p.cloth,size=d.size('cloth');
 // The corner nearest to us goes first and drags the rest after it
 const gone=v=>m.still?0:ease((t-PULL-(1-v)*.42)/.62),drag=v=>{const g=gone(v);return [1050*g*g+60*g,430*g*g-46*sin(PI*g)]};
 const left=C.x-size.pivot[0],top=C.y-size.pivot[1];
 if(gone(0)<1)for(let i=0;i<n;i++){
  const v0=i/n,v1=(i+1)/n,[ax,ay]=drag(v0),[bx,by]=drag(v1),r=v=>rage*m.kick*2.2*sin(v*23+m.clock*9)*(v<.62?v:0);
  d.quad('cloth',[[left+ax,top+v0*size.h+ay+r(v0)],[left+size.w+ax,top+v0*size.h+ay-r(v0)],[left+bx,top+v1*size.h+by+r(v1)],[left+size.w+bx,top+v1*size.h+by-r(v1)]],{flat:true,frame:[0,v0,1,v1]});
 }
 for(let i=p.rows.length-1;i>=0;i--){
  const r=p.rows[i],s=r.plate.w/263,v=clamp((r.plate.y-top)/size.h),g=gone(v),[dx,dy]=drag(v);if(g>=1)continue;
  const loose=g*(1.6+rnd(i*3)),up=90*sin(PI*g)*s;
  const jump=m.still?0:rage*m.kick*m.pulse*(4+9*rnd(i+floor(m.b)*3))*s;
  d.put('plate',r.plate.x+dx,r.plate.y+dy-jump-up,{w:r.plate.w,turn:.03*rage*sin(m.clock*27+i*2)*m.kick+loose});
  // Before the music comes back only one of them mumbles now and then. After that they never let each other finish
  for(const side of [-1,1]){
   const q=r[side<0?'horn-left':'horn-right'],k=i*2+(side>0?1:0),half=floor(m.b*2),mumble=m.still?0:(rnd(floor(m.b/2)*5.3+k)<.16?.45*exp(-mod(m.b*2,1)*2):0),turnOf=mod(floor(m.b)+i,2)===(side>0?1:0);
   const say=m.still?.3:mix(mumble,(turnOf?1:.38*(rnd(half+k*7)<.5?1:0))*exp(-mod(m.b*(turnOf?1:2),1)*2),rage)*(1-g),lean=side*-1*(.10*say+.05*rage);
   d.put(side<0?'horn-left':'horn-right',q.x+dx+side*30*g*s,q.y+dy-up*1.3,{w:q.w*(1+.13*say),turn:lean+.03*say*sin(m.clock*39+k)+side*loose*1.2,tint:[1+.3*say,1+.18*say,1+.12*say]});
  }
 }
},
// The contract: the print keeps rolling off the desk, a pull on every beat
'price-receipt'(d,m,p){
 const {left,right}=p.place[0]||p.place,n=left.length;
 let far=0;const at=[0];
 for(let i=1;i<n;i++){
  const w=.5*(hypot(left[i][0]-right[i][0],left[i][1]-right[i][1])+hypot(left[i-1][0]-right[i-1][0],left[i-1][1]-right[i-1][1]));
  const mid=j=>[(left[j][0]+right[j][0])/2,(left[j][1]+right[j][1])/2],a=mid(i-1),b=mid(i);
  // The strip lies flat in the hall, so its length is foreshortened more than its width
  far+=hypot(b[0]-a[0],(b[1]-a[1])*2.4)/max(40,w);at.push(far);
 }
 const roll=m.stride*.36;
 for(let i=1;i<n;i++){
  const a=(at[i-1]-roll)/4,b=(at[i]-roll)/4,base=floor(a);
  for(let ink=0;ink<3;ink++)d.quad('print',[left[i-1],right[i-1],left[i],right[i]],{behind:'R',frame:[0,a-base,1,b-base],tint:[.45,.4,.4]});
 }
},
// The kettle boils and the curtain stirs until he waits for the blue. Then the whole room holds its breath. It is back at the
// very end, when the machine asks to save the colour: the blue slides over the copper and stays there
'synaesthesia-kitchen'(d,m,p){
 const when=re=>m.lines.find(l=>re.test(l.x))?.t??1e9,hush=when(/^I waited for the blue/),save=when(/^Would you like to save/);
 const now=m.still?m.lines[m.line]?.t??0:m.t,late=now>=save-2,c=late||m.t<hush?m.clock:hush+(1-exp(-1.5*(m.t-hush)))/1.5,calm=late?1:1-.6*ease((m.t-hush)/1.8);
 boil(d,m,p.steam,c,'R',calm);drape(d,m,p.curtain,c,'R',1);
 const M=p.man,air=m.still?0:.5+.5*sin(c*1.1);
 d.put('man',M.x,M.y,{w:M.w*(1+.004*air),sy:1+.008*air,behind:'G'});
 const P=p.petal,S=p['petal-shadow'],lift=m.still?0:(.5+.5*sin(c*.83))*(.5+.5*sin(c*.31+1));
 if(S)d.put('petal-shadow',S.x,S.y,{w:S.w*(1-.05*lift),turn:S.turn||0,alpha:1-.3*lift,behind:'B'});
 d.put('petal',P.x,P.y-2*lift,{w:P.w,turn:(P.turn||0)+.05*lift+.02*sin(c*1.7)*lift,behind:'B'});
 if(!late)return;
 const go=m.still?1:ease((m.t-save)/6),[x,y,a]=p.blue.from,[X,Y,A]=p.blue.to,mid=sin(PI*go)*14,left=m.still?1.3:1.25+1.9*(1-m.life); // the room goes dark with the music, the blue does not
 d.put('blue',mix(x,X,go)+mid,mix(y,Y,go),{w:p.blue.w,turn:mix(a,A,go),glow:true,behind:'G',tint:[left,left,left],alpha:m.still?.9:ease((m.t-save)/2.5)*(.8+.1*sin(c*.9))});
},
// Would you like me to? The arm comes round him with her voice in its glove. With every try the machine leans a little closer,
// and when he says a little more like you, she is no longer in the garden
'synaesthesia-offer'(d,m,p){
 const all=re=>m.lines.filter(l=>re.test(l.x)).map(l=>l.t),offer=all(/^Would you like me to/)[0]??0,yes=all(/^A little more like you/)[0]??1e9;
 const tries=all(/^(Close your eyes|Let the colour|A little darker|A little deeper|A little more)/).filter(t=>t>offer),closer=m.still?0:tries.reduce((s,t)=>s+ease((m.t-t)/1.4),0)/max(1,tries.length);
 const c=m.clock,gone=m.still?+((m.lines[m.line]?.t??0)>=yes):ease((m.t-yes-.6)/3.4);
 d.put('woman',p.woman.x,p.woman.y,{w:p.woman.w,turn:m.still?0:.012*sin(c*.7),behind:'G',alpha:1-gone});
 drape(d,m,p.curtain,c,'G',1+.5*m.drop);
 const H=p.head;d.put('head',H.x+(m.still?0:15*closer+2*sin(c*.5)),H.y+(m.still?0:4*closer+1.5*sin(c*.63)),{w:H.w,turn:m.still?0:.045*closer+.008*sin(c*.41),behind:'B'});
 const A=p.arm,[sx,sy]=[A.x,A.y],reach=m.still?0:.1*(1-ease((m.t-offer+.5)/2.4))+.006*sin(c*.77)-.012*m.kick*m.g,[px,py]=p.arm.pinch||p.pinch;
 const hx=sx+(px-sx)*cos(reach)-(py-sy)*sin(reach),hy=sy+(px-sx)*sin(reach)+(py-sy)*cos(reach);
 // The loop hangs, swings and slowly turns about itself. In the last drop it is whirled round
 const swing=m.still?0:.07*sin(c*1.55)+.03*sin(c*2.7+1)+.1*m.drop*sin(m.b*PI/2),open=m.still?1:.72+.28*cos(c*.62+.3*m.drop*sin(c*2.1)),lit=1+.35*gone+.3*m.kick*m.drop;
 d.put('tape',hx,hy,{w:p.tape.w,sx:open,turn:swing,tint:[lit,lit,lit],behind:'R'});
 d.put('arm',sx,sy,{w:A.w,turn:reach,behind:'R'});
 boil(d,m,p.steam,c,'',1);
},
// Synaesthesia, the first verse: an old tape of her. The reels turn, and her voice comes out as a ribbon of slightly the wrong blue
synaesthesia(d,m,p){
 const c=m.clock,all=re=>m.lines.filter(l=>re.test(l.x)),first=all(/^There's a colour/)[0]?.t??0,no=all(/^Neither/)[0]?.t??1e9;
 // The lamp hangs still until the bass sets it swinging a little, and its light goes with it
 const sway=m.still?0:.018*sin(c*.9)+.010*sin(c*1.37+1),L=p.lamp,G=p.light;
 if(G)d.put('light',G.x-sway*260,G.y,{w:G.w,glow:true,alpha:m.still?.8:.72+.12*m.bass+.05*sin(c*2.3)});
 d.put('lamp',L.x,L.y,{w:L.w,turn:sway});
 for(const n of ['reel-1','reel-2']){
  const R=p[n],turn=m.still?0:c*(n==='reel-1'?1.05:1.3)+.05*m.kick;if(!R)continue;
  if(!R.quad){d.put(n,R.x,R.y,{w:R.w,turn});continue}
  // a round reel seen a little from the side: it turns inside its own four corners
  const [a,b,e,f]=R.quad,X=(u,v)=>[0,1].map(i=>a[i]*(1-u)*(1-v)+b[i]*u*(1-v)+e[i]*(1-u)*v+f[i]*u*v),at=(x,y)=>X(.5+x*cos(turn)-y*sin(turn),.5+x*sin(turn)+y*cos(turn));
  d.quad(n,[at(-.5,-.5),at(.5,-.5),at(-.5,.5),at(.5,.5)],{flat:true});
 }
 const H=p.head,nod=m.still?0:.012*sin(c*.45)+.05*pulseOf(m,no,1.6);
 // The ribbon is laid down in pieces along its way and travels from the machine past his ear for as long as she sounds
 const sung=m.still?1:ease((m.t-4)/5),way=p.path||p.ribbon.path,N=way.length-1,parts=N*3,pts=[];
 for(let i=0;i<=parts;i++){
  const u=i/parts*N,k=min(N-1,floor(u)),f=u-k,q=j=>way[max(0,min(N,j))],[a,b,e,g]=[q(k-1),q(k),q(k+1),q(k+2)],v=n=>.5*(2*b[n]+(e[n]-a[n])*f+(2*a[n]-5*b[n]+4*e[n]-g[n])*f*f+(3*b[n]-a[n]-3*e[n]+g[n])*f*f*f);
  const s=i/parts,far=ease(s*3),w=m.still?0:far*(9*sin(s*8-c*1.5)+5*sin(s*15-c*2.4)+6*m.bass*sin(s*11-c*3.1));
  pts.push([v('x')+w*.35,v('y')+w,v('w')*(1+(m.still?0:.18*far*sin(s*10-c*1.8)))*ease((sung*1.25-s)/.22),s]);
 }
 const edge=pts.map(([x,y,w],i)=>{const a=pts[max(0,i-1)],b=pts[min(parts,i+1)],n=hypot(b[0]-a[0],b[1]-a[1])||1,X=-(b[1]-a[1])/n*w/2,Y=(b[0]-a[0])/n*w/2;return [[x-X,y-Y],[x+X,y+Y]]});
 const lay=(from,to,behind)=>{for(let i=from;i<to;i++){
  const go=i/parts*2.2-(m.still?0:c*.22),b=sung*1.25>pts[i][3]?1:0,f=mod(go,1),step=2.2/parts;if(b<=0)continue;
  d.quad('ribbon',[edge[i][0],edge[i+1][0],edge[i][1],edge[i+1][1]],{flat:true,frame:[f,0,f+step,1],alpha:b,behind});
 }};
 lay(0,parts,'R');
 d.put('head',H.x,H.y,{w:H.w,turn:nod,behind:'G'});
},
// The choruses: a wall of blues and none of them is hers. With every try a wave of cards turns over, and they are all still wrong
'synaesthesia-wall'(d,m,p){
 const c=m.clock,tries=m.lines.flatMap(l=>/^Again/i.test(l.x)?l.w:/^A little|^Let the colour|^Close your eyes/.test(l.x)?[l.t]:[]).filter(t=>t<169).sort((a,b)=>a-b);
 const cards=p.cards,M=p.man,face=(i,n)=>'card-'+(1+floor(rnd(i*7.7+n*3.1)*8));
 const last=tries.filter(t=>t<=m.t),beats=m.still?0:m.b,from=last.at(-1)??-9;
 cards.forEach((k,i)=>{
  const q=k.quad,x=(q[0][0]+q[3][0])/2,y=(q[0][1]+q[3][1])/2,far=hypot(x-M.x,(y-M.y+260))/900;
  // which tries have already reached this card: the wave runs outwards from him
  let n=0,u=1;for(const t of last){if(rnd(i*5.3+t)>.62)continue;const a=(m.t-t-far*1.5)/.62;if(a<=0)continue;n++;u=min(1,a)}
  // between the lines the drop keeps a few of them restless
  const half=floor(beats/2),odd=m.drop>.2&&rnd(i*2.9+half*1.7)<.06*m.drop+.02;if(odd&&u>=1){u=min(1,(beats/2-half)*1.7);if(u<1)n+=100+half}
  if(m.still||u>=1&&!n)return;
  // the lamp barely reaches the far end of the wall
  const lit=.74+.26*ease((x-800)/330),blue=l=>[l*.9,l*.98,l*1.14].map(v=>v*lit);
  if(u>=1){d.quad(face(i,n),q,{tint:blue(1)});return}
  const turn=sin(PI*u)*.94,flip=u<.5,pin=.02,wide=j=>{const mid=[(q[j][0]+q[j+1][0])/2,(q[j][1]+q[j+1][1])/2],s=max(.04,abs(cos(PI*u))),lift=j?-10*sin(PI*u):0;return [[mid[0]+(q[j][0]-mid[0])*s,mid[1]+(q[j][1]-mid[1])*s+lift],[mid[0]+(q[j+1][0]-mid[0])*s,mid[1]+(q[j+1][1]-mid[1])*s+lift]]};
  void pin;const l=1-.45*turn;
  d.quad('hole',q,{tint:[lit,lit,lit]});d.quad(flip?face(i,n-1):face(i,n),[...wide(0),...wide(2)],{flat:true,tint:blue(l)});
 });
 if(p.missing)d.quad('hole',p.missing);
 if(p.curl)d.put('curl',p.curl.x,p.curl.y,{w:p.curl.w,turn:m.still?0:.05*sin(c*.9)+.05*m.bass*sin(c*2.1)});
 const near=p['man'],shift=m.still?0:.004*sin(c*.6),S=p.shadow;
 if(S)d.put('shadow',S.x,S.y,{w:S.w,alpha:.9});
 d.put('man',near.x,near.y,{w:near.w,turn:shift,sy:1+(m.still?0:.003*sin(c*1.1))});
},
// Take a frequency. The machine doses her voice drop by drop into glass, until his hand says no
'synaesthesia-bench'(d,m,p){
 const c=m.clock,all=re=>m.lines.filter(l=>re.test(l.x)).map(l=>l.t),no=all(/^No\.$/)[0]??1e9,there=all(/^There\.$/)[0]??1e9,start=all(/^Take a frequency/)[0]??0;
 const halt=m.still?1:ease((m.t-no)/.18),run=m.still?0:min(m.t,no)-start; // at No. every arm stops where it is
 const B=m.still?0:m.beatAt(min(m.t,no)),tone=m.still?0:(1-halt)*(.35+.65*m.loud);
 // The waves in the glass are sound: they stand, tremble with the music and climb
 (p.tubes||[]).forEach((T,i)=>{
  const n='wave-'+(i+1),z=d.size(n),slices=26,shift=m.still?0:.07*sin(run*(.8+.17*i)+i*2),shake=pulseOf(m,there,2.5);
  for(let k=0;k<slices;k++){
   const y=v=>T.y+T.h*v,a=k/slices,b=(k+1)/slices,g=v=>.143+(v+shift)*.714,x=v=>T.x+(m.still?0:T.w*(.085*tone*sin(v*21-run*5.5+i)+.05*tone*sin(v*47+run*8.3)+.11*shake*sin(v*60+c*30)*exp(-abs(v-.5)*5)));
   d.quad(n,[[x(a),y(a)],[x(a)+T.w,y(a)],[x(b),y(b)],[x(b)+T.w,y(b)]],{flat:true,frame:[0,g(a),1,g(b)],behind:'R',tint:Array(3).fill(1+.35*tone*m.kick)});
  }
  void z;
 });
 if(p.glass)d.put('glass',p.glass.x,p.glass.y,{w:p.glass.w,glow:true,alpha:.75+.25*m.bass});
 // An arm dips on its own beat and lets a drop go at the bottom. The second one hangs on the first and goes along with it
 const spin=([x,y],[ox,oy],a)=>[ox+(x-ox)*cos(a)-(y-oy)*sin(a),oy+(x-ox)*sin(a)+(y-oy)*cos(a)],tips=[[857,366],[1056,320],[1162,374]];
 const step=i=>mod(B/4+i*.31,1),dip=(i,most)=>m.still?0:most*sin(PI*min(1,step(i)/.45))**2;
 const A1=p['arm-1'],A2=p['arm-2'],A3=p['arm-3'],one=dip(1,.03),two=dip(2,.022),at2=spin([A2.x,A2.y],[A1.x,A1.y],one),three=dip(3,.022);
 const turnOf=[one,one+two,three],root=[[A1.x,A1.y],at2,[A3.x,A3.y]],rest=[[A1.x,A1.y],[A2.x,A2.y],[A3.x,A3.y]];
 [1,2,3].forEach(i=>{
  const u=step(i),name='drop-'+(i===2?2:1),Q=p[name],T=p.tubes[i-1];
  if(m.still){if(i===2)d.put(name,Q.x,Q.y,{w:Q.w});return}
  if(u<.18||u>.72)return;
  // it swells at the needle, lets go and falls into the glass
  const tip=spin(tips[i-1].map((v,k)=>v+root[i-1][k]-rest[i-1][k]),root[i-1],turnOf[i-1]),grow=ease((u-.18)/.16),f=max(0,(u-.34)/.3),y=tip[1]-6+(T.y+70-tip[1])*f*f;
  d.put(name,tip[0],y,{w:Q.w*.72*grow,alpha:1-ease((f-.85)/.3),behind:'R'});
 });
 d.put('arm-3',A3.x,A3.y,{w:A3.w,turn:three});
 d.put('arm-1',A1.x,A1.y,{w:A1.w,turn:one});
 d.put('arm-2',at2[0],at2[1],{w:A2.w,turn:one+two});
 const H=p.hand,rise=m.still?1:ease((m.t-no+.75)/.8);
 if(rise>.01)d.put('hand',H.x+(1-rise)*300,H.y+(1-rise)*420,{w:H.w,turn:(1-rise)*.5+(m.still?0:.008*sin(c*1.1))});
},
// What would you like to call it? The label stays empty. His hand comes near the pen twice and leaves it lying there
'synaesthesia-tin'(d,m,p){
 const c=m.clock,asks=m.lines.filter(l=>/^What would you like to call/.test(l.x)).map(l=>l.t),near=m.still?0:asks.reduce((v,t,i)=>v+(i?.75:1)*ease((m.t-t-1.2)/1.9)*(1-ease((m.t-t-3.7)/2)),0);
 const H=p.hand,S=p['hand-shadow'],P=p.pen,last=(asks.at(-1)??0)+4.2,shine=m.still?.5:ease((m.t-(asks[0]??0)+.4)/2.5)*.35+.65*ease((m.t-last)/2);
 for(const n of ['seam-glow','seam'])if(p[n])d.put(n,p[n].x,p[n].y,{w:p[n].w,glow:true,alpha:shine*(.86+.14*sin(c*1.2))});
 if(p['pen-shadow'])d.put('pen-shadow',p['pen-shadow'].x,p['pen-shadow'].y,{w:p['pen-shadow'].w});
 if(P)d.put('pen',P.x,P.y,{w:P.w});
 const dx=-14*near,dy=52*near+(m.still?0:3*sin(c*.8)),away=m.still?0:ease((m.t-last)/2.6);
 if(S)d.put('hand-shadow',S.x+dx+away*160,S.y,{w:S.w*(1-.10*near),alpha:(.55+.4*near)*(1-away)});
 d.put('hand',H.x+dx+away*330,H.y+dy-away*150,{w:H.w,turn:.05*near+(m.still?0:.01*sin(c*.6))});
},
// The hall: the big lamp and the red cloths hang in the draught of ten thousand fans
// Between the verses the screen shows what the old demos were made of. After the cube a plasma, which the ball mirrors.
// After the last "What did you expect?" a tunnel: we fall into the screen and through it, towards the light of the sun that comes next
singularity(d,m,p){
 const at=re=>m.lines.filter(l=>re.test(l.x)).at(-1),wait=at(/^The man who owns/)?.t??0,last=at(/^What did you expect/)?.w.at(-1)??1e9,next=at(/^You ask me what/)?.t??1e9;
 const beat=m.still?0:m.kick*m.pulse,plasma=m.still||m.t>wait?0:ease((m.t-wait+11.3)/.9),fall=m.still||m.t>next+1?-1:m.t-last-2.1;
 const G=[[832,356],[1074,356],[832,592],[1078,590]],ALL=[[0,0],[d.W,0],[0,d.H],[d.W,d.H]],go=ease(fall/2.3),s=9.5**go,home=ease((m.t-next+5)/4.2);
 const X=mix(mix(953,1060,go),1160,home),Y=mix(mix(474,470,go),186,home);
 const well={near:.3,now:[m.clock,beat,m.b,max(0,fall+1)*1.15+.16*(floor(m.b)+ease((m.b-floor(m.b))/.45))],more:[X,Y,mix(112*s,620,ease((fall-1.5)/.8)),fall<0?0:ease((m.t-last-4)/9)]};
 // Before the tunnel comes the hole it is reached by
 const dive=ease((fall-2.6)/3.6),hole={near:.3,now:well.now,more:[X,Y,well.more[2],dive]},inside=ease((fall-5.6)/.8);
 if(fall>2.3){if(inside<1)d.effect('worm',ALL,hole);if(inside>0)d.effect('tunnel',ALL,{...well,alpha:inside});return}
 if(fall>0){d.closer(s,953,474,X,Y);d.quad('back',ALL,{flat:true})}
 const whole=at(/^You gave me/)?.w.at(-1)??1e9,ours=at(/^OUR/)?.w.at(-1)??1e9; // the last words before the fire, and before the solid drops in
 const c=m.clock,L=p.lamp,lit=m.still?1:1+.30*m.kick*m.pulse;
 for(const [n,i] of [['cloth-1',0],['cloth-2',1.7]]){const q=p[n],s=m.still?0:.012*sin(c*.7+i)+.006*sin(c*1.6+i*2);d.put(n,q.x,q.y,{w:q.w*(1-.05*abs(s)*10),lean:s,turn:-.3*s})}
 d.put('lamp',L.x,L.y,{w:L.w,turn:m.still?0:.020*sin(c*.85)+.009*sin(c*1.37+1),tint:[lit,lit,lit]});
 const rings=m.still||m.t>wait?0:ease((m.t-wait+7.3)/.5);if(rings>0)d.effect('rings',ALL,{near:.04,behind:'RG',alpha:rings,now:[m.t,beat,m.b*.5,0],more:ringCentres(m.t)});
 d.effect('plasma',G,{near:.6,behind:'G',alpha:plasma,now:[m.t,beat,m.b,0]});
 atScreen(d,m,p);
 if(plasma>0)d.effect('mirror',[[1140,230],[1424,230],[1140,514],[1424,514]],{behind:'R',alpha:.42*plasma,now:[m.t,beat,m.b,0]});
 const burn=m.still?0:ease((m.t-whole)/.9)*(1-ease((m.t-whole-4.9)/.7));if(burn>.01)for(const [w,k] of [[1,1],[.62,.7]])d.effect('fire',[[953-134*w,60],[953+134*w,60],[953-126*w,604],[953+126*w,604]],{near:.65,behind:'R',alpha:k*min(1,burn*1.6),now:[m.clock+k*9,beat,m.b,0],more:[1.5*burn,0,0,0]});
 if(burn>.01)d.put('head',p.head.x,p.head.y,{w:p.head.w,behind:'R'});
 if(!m.still&&m.t>ours+.4&&m.t<ours+8)glenz(d,m,m.t-ours-.5,ease((m.t-ours-.4)/.5),3.7);
 titles(d,m,ALL);loader(d,m,ALL);
 possible(d,m,ALL,wait-11.7);
 if(fall>-.9){d.effect('worm',G,{...hole,behind:'G',alpha:ease((fall+.9)/.7)});if(fall>1.9)d.effect('worm',ALL,{...hole,alpha:ease((fall-1.9)/.4)})}
},
// The hall has opened into space. The sun swells with the kick between the two halves of its rings
'singularity-sun'(d,m,p){
 const c=m.clock,S=p.sun,beat=m.still?0:m.kick*m.pulse*(.5+.5*m.life),tilt=m.still?0:.006*sin(c*.31),w=S.w*(1+.030*beat+.012*(m.still?0:sin(c*.8))),turn=m.still?0:.05*sin(c*.23);
 // Before the last line, greetings, as at the end of every old demo
 const end=m.lines.at(-1).t,from=m.lines.at(-2).w.at(-1)+.5,sky=[[0,0],[d.W,0],[0,560],[d.W,560]],hello=!m.still&&m.t>from&&m.t<end;
 if(hello)d.effect('bars',sky,{near:.1,alpha:ease((m.t-from)/1.2)*(1-ease((m.t-end+1.3)/1)),now:[m.clock,beat,m.b,0],more:[0,300,96,0]});
 const orbit=hello?ease((m.t-from-.3)/1.4)*(1-ease((m.t-end+1.4)/1)):0;
 d.put('ring-back',S.x,S.y,{w:p['ring-back'].w,turn:tilt});
 if(orbit>0)balls(d,m,S,m.t-from,orbit,false);
 d.put('sun',S.x,S.y,{w,turn});
 if(beat>.02)d.put('sun',S.x,S.y,{w:w*1.07,turn:-turn,glow:true,alpha:.22*beat});
 d.put('ring-front',S.x,S.y,{w:p['ring-front'].w,turn:tilt});
 if(orbit>0)balls(d,m,S,m.t-from,orbit,true);
 if(hello)d.effect('scroller',sky,{text:GREETS,near:.3,now:[m.clock,beat,m.b,0],more:[d.W-(GREETS.length*60+960)*(m.t-from)/(end-.6-from),270,10,0]});
 atScreen(d,m,p);
 prompt(d,m,[]);
},
// A row at the party. The player leans in to the kick, and the one who isn't playing turns to look at him while the machine asks
'singularity-row'(d,m,p){
 const c=m.clock,{talk}=spoken(m),P=p.player,H=p.head,S=p.screen,T=p.stick,beat=m.still?0:m.kick*m.pulse*m.life;
 d.put('player',P.x,P.y,{w:P.w,turn:m.still?0:-.005-.004*sin(c*.6)-.006*beat,behind:'R'});
 d.put('head',H.x,H.y-1.5*beat,{w:H.w,turn:m.still?0:-.032*talk+.008*sin(c*.5),behind:'G'});
 wheel(d,'fan',p.fan.quad,m.still?0:c*7,{behind:'B'});
 d.put('stick',T.x,T.y,{w:T.w,turn:m.still?0:.02*beat});
 d.put('screen',S.x,S.y,{w:S.w,alpha:m.still?1:.80+.12*rnd(floor(m.b*2)*3.1)*(1-beat)+.20*beat});
},
// Under one blanket at the same party. The nearest leans further in with every bar, the shouter jumps on the kick, the one between them shakes with laughter
'singularity-blanket'(d,m,p){
 const c=m.clock,A=p['boy-1'],B=p['boy-2'],C=p['boy-3'],S=p['screen-1'],beat=m.still?0:m.kick*m.pulse*(.4+.6*m.life),shot=m.still?0:rnd(floor(m.b*2)*7.7)>.45?exp(-(m.b*2-floor(m.b*2))*4):0;
 d.put('boy-1',A.x,A.y-3.5*beat,{w:A.w,turn:m.still?0:-.018*beat+.012*sin(c*.9),behind:'R'});
 d.put('boy-2',B.x,B.y+(m.still?0:1.2*sin(c*11)*max(0,sin(c*.8))),{w:B.w,turn:m.still?0:.014*sin(c*.63+2)+.008*beat,behind:'G'});
 d.put('boy-3',C.x,C.y,{w:C.w,turn:m.still?0:-.010-.008*sin(c*.41)-.006*beat,behind:'B'});
 d.put('screen-1',S.x,S.y,{w:S.w,alpha:m.still?1:.86+.14*shot});
 if(shot>.02)d.put('screen-1',S.x,S.y,{w:S.w,glow:true,alpha:.38*shot});
},
// No up and no down: he floats through it, and on the nearest screens the mark turns with every word.
// The hall holds still until the machine speaks. Then it comes loose as one side of a cube, as in the old demos: every beat turns it a notch
'singularity-tunnel'(d,m,p){
 const c=m.clock,{turn}=spoken(m),M=p.man,O=p.point,G=p.gamers,beat=m.still?0:m.kick*m.pulse*(.4+.6*m.life);
 for(const k of p.marks)wheel(d,'mark',k.quad,turn,{behind:'R'},1+.05*beat);
 d.put('point',O.x,O.y,{w:O.w*(1+.10*beat),alpha:m.still?1:.82+.18*beat});
 if(beat>.02)d.put('point',O.x,O.y,{w:O.w*1.5,glow:true,alpha:.35*beat});
 const start=(m.lines.find(l=>/^Artificial/.test(l.x))?.t??1e9)-.07,since=m.still?-1:m.t-start,go=ease(since/1.9),loose=since>0;
 if(loose){
  d.quad('back',[[0,0],[d.W,0],[0,d.H],[d.W,d.H]],{flat:true,tint:[0,0,0],alpha:ease(since/.9),near:.02});
  // A side shows the painting from its vanishing point outwards. At first the cube stands exactly where the painting is
  const X=O.x,Y=O.y,S=400,from=275,far=3.2*from,h=mix(from,205,go)*(1+.055*beat*go),x0=mix(X,1075,go),y0=mix(Y,500,go);
  // Beats since the start: each one snaps and then drifts on into the next
  const n0=m.b-Math.round(m.b-since*2.154),n=max(0,n0),step=floor(n)+.62*(1-exp(-(n-floor(n))*5))+.38*(n-floor(n)),r=step*PI/8*ease(since/.5);
  const tilt=go*(.42*sin(step*PI/16)+.12),roll=go*.22*sin(step*PI/12);
  const spin=([x,y,z])=>{
   let u=x*cos(r)+z*sin(r),w=-x*sin(r)+z*cos(r),v=y*cos(tilt)-w*sin(tilt);w=y*sin(tilt)+w*cos(tilt);
   return [u*cos(roll)-v*sin(roll),u*sin(roll)+v*cos(roll),w];
  };
  const seen=q=>{const [x,y,z]=spin(q),k=far/(far+z*h);return [x0+x*h*k,y0+y*h*k]};
  // Each side by its own right, down and outwards; z grows away from us
  for(const [R,D,N] of [[[1,0,0],[0,1,0],[0,0,-1]],[[0,0,1],[0,1,0],[1,0,0]],[[-1,0,0],[0,1,0],[0,0,1]],[[0,0,-1],[0,1,0],[-1,0,0]],[[1,0,0],[0,0,-1],[0,-1,0]],[[1,0,0],[0,0,1],[0,1,0]]]){
   const at=(u,v)=>seen([0,1,2].map(i=>N[i]+u*R[i]+v*D[i])),q=[at(-1,-1),at(1,-1),at(-1,1),at(1,1)];
   if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])<=1)continue; // turned away
   const face=max(0,-spin(N)[2]),light=mix(1,.42+.95*face+.3*beat,go),tint=[light,light,light];
   d.quad('back',q,{frame:[(X-S)/d.W,(Y-S)/d.H,(X+S)/d.W,(Y+S)/d.H],tint,near:.5});
   for(const k of p.marks){
    const in_=k.quad.map(([x,y])=>[(x-X)/S,(y-Y)/S]);if(in_.some(e=>max(abs(e[0]),abs(e[1]))>1))continue;
    wheel(d,'mark',in_.map(e=>at(...e)),turn,{tint},1+.05*beat);
   }
   const e=O.w/2/S,glow=[at(-e,-e),at(e,-e),at(-e,e),at(e,e)];
   d.quad('point',glow,{alpha:.85*light});if(beat>.02)d.quad('point',glow,{glow:true,alpha:.4*beat*light});
  }
 }
 d.put('man',M.x+go*150+(m.still?0:7*sin(c*.37)),M.y+go*30+(m.still?0:11*sin(c*.61)),{w:M.w*(1-.22*go),turn:m.still?0:.030*sin(c*.43+1)});
 if(go<1)d.put('gamers',G.x,G.y+(m.still?0:3*beat)+go*260,{w:G.w,alpha:1-go});
},
// The face from Second Reality, and the ball-headed man's own head as the lens that bounces over it. Then the face turns and zooms away
'singularity-face'(d,m,p){
 if(m.still)return;
 const ALL=[[0,0],[d.W,0],[0,d.H],[d.W,d.H]],go=m.lines.filter(l=>/^What did you expect/.test(l.x))[0].w.at(-1)+3,s=m.t-go,beat=m.kick*m.pulse,b=m.b/4,u=b-floor(b),R=150;
 for(const [x,y] of p.eyes||[]){const w=50,h=22;d.quad('back',[[x-w,y-h],[x+w,y-h],[x-w,y+h],[x+w,y+h]],{flat:true,glow:true,near:-1,alpha:.08+.5*beat,frame:[(x-w)/d.W,(y-h)/d.H,(x+w)/d.W,(y+h)/d.H]})}
 const sway=1085+215*sin(s*1.25-1.9),Y=800-R*.6-500*4*u*(1-u)-900*ease((.9-s)/1.2),roto=ease((s-6.9)/.5);
 d.effect('lens',ALL,{art:'back',near:.9,now:[m.clock,beat,m.b,0],more:[sway,Y,R*(1+.05*beat),0]});
 if(roto>0){const r=s-6.9;d.effect('roto',ALL,{art:'back',near:.5,alpha:roto,now:[m.clock,beat,m.b,0],more:[1085,500,1+1.9*sin(min(r,9)*.55)**2,.9*r*ease(r/2)*(1+.25*sin(r))]})}
},
// Five in the morning. The people breathe, each at a pace of their own; the machines are wide awake
'singularity-morning'(d,m,p){
 const c=m.clock,{turn,talk}=spoken(m),B=p.beam,H=p.head,S=p.sleeper,C=p.chest,breath=(v,o)=>m.still?0:.5+.5*sin(c*v+o);
 d.put('beam',B.x,B.y,{w:B.w,alpha:m.still?1:.78+.22*sin(c*.33)});
 for(const k of p.marks)wheel(d,'mark',k.quad,turn);
 d.put('head',H.x,H.y,{w:H.w,turn:m.still?0:.010*sin(c*.47)-.018*talk,behind:'R'});
 wheel(d,'fan',p.fan.quad,m.still?0:c*6);
 d.put('sleeper',S.x,S.y,{w:S.w,sy:1+.016*breath(1.35,1),behind:'G'});
 d.put('chest',C.x,C.y,{w:C.w,sy:1+.018*breath(1.1,0)});
},
// SLAYR: yesterday's future under dust sheets. He tugs at them on every "like", they fly off on the drop, and the quiet brings them back
remember(d,m,p){
 const all=re=>m.lines.filter(l=>re.test(l.x)),c=m.clock,up=m.still?1:m.awake,live=up>.02;
 const likes=all(/^like, like/).flatMap(l=>l.w),tug=m.still?0:likes.reduce((v,t)=>v+(m.t>=t&&m.t<t+.5?exp(-(m.t-t)*8)*ease((m.t-t)/.05):0),0)+.8*m.build*(1-up)*m.kick*(m.t>140?1:0);
 // The wall counts the beat like an equaliser: every column has a height of its own that jumps with the kick and sinks again
 const cols=p.columns,high=p.bottom-p.top,cube=high/p.cubes,half=floor(m.b*2);
 if(live)cols.forEach((k,i)=>{
  const fall=m.b*2-half,want=n=>.22+.5*rnd(n*3.7+i*17.3)+.28*sin(i*.9+n*.5)**2,now=mix(want(half),want(half-1),exp(-fall*3))*(.35+.4*m.energy+.45*m.kick*m.pulse);
  const n=m.still?3+floor(6*rnd(i)):max(1,min(p.cubes,floor(now*p.cubes*1.25))),y=p.bottom-n*cube,light=up*(.62+.38*m.kick);
  d.quad('column-red',[[k.x,y],[k.x+k.w,y],[k.x,p.bottom],[k.x+k.w,p.bottom]],{flat:true,frame:[0,1-n/p.cubes,1,1],tint:[light,light,light],alpha:up,behind:'B'});
  d.quad('column-white',[[k.x,y],[k.x+k.w,y],[k.x,y+cube],[k.x+k.w,y+cube]],{flat:true,frame:[0,1-n/p.cubes,1,1-(n-1)/p.cubes],alpha:up*.85,behind:'B'});
 });
 if(live&&p['floor-red'])d.put('floor-red',p['floor-red'].x,p['floor-red'].y,{w:p['floor-red'].w,glow:true,alpha:up*(.45+.55*m.kick*m.pulse)});
 for(let i=1;i<=4;i++)for(const [name,far] of [['cone-'+i,.055],['mid-'+i,.04]]){
  const q=p[name];if(!q)continue;const beat=m.still?0:up*(m.kick*m.pulse+.5*m.snare)*(name[0]==='m'?.8:1);
  d.put(name,q.x,q.y,{w:q.w*(1+far*beat),tint:Array(3).fill(1+.35*beat)});
 }
 if(live&&p.lamps){const row=m.still?1:.55+.45*(floor(m.b*2)%2?.5:1);d.put('lamps',p.lamps.x,p.lamps.y,{w:p.lamps.w,glow:true,alpha:up*row*(.7+.3*m.kick)})}
 // Lasers sweep, each at its own pace, and only while the drop lasts
 (p.lasers||[]).forEach((L,i)=>{const on=m.still?.8:up*clamp(m.drop*1.3);if(on>.02)d.put('laser',L.x,L.y,{w:40,sy:1.35*L.length/1000,turn:(L.turn||0)+(m.still?0:.32*sin(c*(.55+.13*i)+i*1.9)),glow:true,alpha:on*(.5+.3*m.kick),behind:'R'})});
 // The sheets. down: lying over a machine. Off: thrown up from the top, gone in half a second
 const S=['cover-wall','cover-1','cover-2','cover-3','cover-4','cover-synth'];
 S.forEach((name,i)=>{
  const q=p[name];if(m.still)return;
  const off=clamp(up*1.35-.07*i),back=m.t>140&&m.t<169||m.t>196,a=1-ease((off-.25)/.7);if(a<=0)return;
  const breath=.006*sin(c*.8+i),lift=back?-46*(off*off):-190*off*off; // they come down slowly and settle, they go up fast
  const pull=name==='cover-synth'?tug:.35*tug;
  d.put(name,q.x+(name==='cover-synth'?-5*pull:0),q.y+lift,{w:q.w*(1+.10*off),sy:(1-.22*off)*(1+breath-.02*pull),lean:(name==='cover-synth'?-.03:.014)*pull+(back?.05:.22)*off*(i%2?1:-1),alpha:a,behind:''});
 });
 // He stands there and pulls. The big sheet stays in his hand, the others sail through the whole drop
 const M=p.man,A=p.arm,nod=m.still?0:.006*sin(c*.7)-.012*tug+.012*m.kick*m.drop,ax=A.x+(M.y-A.y)*nod,ay=A.y,bend=m.still?0:nod+.09*tug-.05*up*(.6+.4*sin(c*.9));
 const hx=ax+(A.hand[0]-A.x)*cos(bend)-(A.hand[1]-A.y)*sin(bend),hy=ay+(A.hand[0]-A.x)*sin(bend)+(A.hand[1]-A.y)*cos(bend);
 for(let i=1;i<=4;i++){
  const q=p['fly-'+i],a=m.still?1:ease((up-.35)/.5);if(a<=0)continue;
  const w=c*(.5+.07*i)+i*2.1,held=i===4,go=m.still?0:1;
  d.put('fly-'+i,held?hx:q.x+go*16*sin(w),held?hy:q.y+go*(13*sin(w*1.31)-(1-up)*70-10*m.kick*m.drop),{w:q.w*(1+go*.035*sin(w*.9)),sy:1+go*.07*sin(w*1.17+1),lean:go*(held?.05:.10)*sin(w*.83+2),turn:go*(held?.03:.045)*sin(w*.7),alpha:a,behind:'R'});
 }
 d.put('arm',ax,ay,{w:A.w,turn:bend});
 d.put('man',M.x,M.y,{w:M.w,turn:nod});
 // We were there: four calls, four groups. In the last drop everybody is back
 const calls=all(/^We were there/).map(l=>l.t),bye=all(/^Oh no/)[0]?.t??1e9;
 for(let i=1;i<=4;i++){
  const q=p['crowd-'+i];if(!q)continue;
  const from=m.t>bye?calls[4]-.4+i*.18:calls[i-1]-.12,go=m.still?1:ease((m.t-from)/.55)*(m.t>196?1-ease((m.t-197.5-i*.35)/1.6):1);if(go<=0)continue;
  const jump=m.still?0:(8+20*m.drop)*abs(sin(PI*(m.b+.13*(i%2))))**1.5*m.pulse*m.life,o={w:q.w,lean:m.still?0:.012*sin(PI*m.b+i)};
  const y=q.y+(1-go)*330-jump;
  d.put('crowd-'+i,q.x,y,o);
  d.put('screens-'+i,q.x,y,{...o,glow:true,alpha:go*(.75+.25*m.kick)});
 }
 // One bee is left. She walks over the sheet that covers the synth, stops, and walks on
 const long=all(/^So long/)[0]?.t??1e9,B=p.bee||p['bee-walk'];
 if(!m.still&&B){
  const way=[[1240,561],[1300,552],[1332,540],[1365,520],[1398,490],[1430,463],[1455,453],[1490,446],[1520,444]];
  for(const [from,to] of [[long+7,168.6]]){
   if(m.t<from||m.t>to+1)continue;
   const time=m.t-from,u=clamp((time-.5*sin(time*1.05)*.95)/(from<190?22:14)),k=min(way.length-2,floor(u*(way.length-1))),f=u*(way.length-1)-k,[x,y]=[0,1].map(j=>mix(way[k][j],way[k+1][j],f));
   const gait=abs(cos(time*1.05)),flee=max(0,m.t-to);
   d.put('bee-walk',x+flee*160,y+7-flee*flee*420+1.2*sin(time*17)*gait,{w:44,turn:Math.atan2(way[k+1][1]-way[k][1],way[k+1][0]-way[k][0])+.05*sin(time*8.5)*gait,alpha:ease(time/.8)*(1-ease(flee))});
  }
 }
},
// Oh no. One lands on him, he flinches and lifts a hand. Not the bees: for a moment nothing moves, then they come for him, until the drop takes us back to the hall
'remember-bees'(d,m,p){
 const when=re=>m.lines.find(l=>re.test(l.x))?.t??1e9,oh=when(/^Oh no/),not=when(/^Not the bees/),drop=not+1.9;
 const t=m.still?not:m.t,hold=m.still?0:ease((t-not)/.15)*(1-ease((t-drop)/.3)),c=m.still?0:t<not?t:t<drop?not+(t-not)*.06:t-drop+not+.35; // time itself holds its breath
 const crowd=m.still?.3:ease((t-drop)/1.6);
 for(const n of ['cone','mid']){const q=p[n];if(q)d.put(n,q.x,q.y,{w:q.w*(1+.05*(1-hold)*(m.kick*m.pulse+.4*m.snare))})}
 swarm(d,m,m.still?5:9+floor(16*crowd),1090,380,470,330,58,1,'RG',c,crowd);
 // The ball jerks away from her and trembles
 const land=oh+.35,since=t-land,flinch=m.still?0:since>0?exp(-since*1.5)*sin(min(since,3)*9)*.02+.018*ease(since/.4):0,shake=m.still?0:.0035*sin(c*31)*ease((t-not+4)/4)*(1-hold)+.01*crowd*m.kick;
 const H=p.head,hx=H.x+(flinch+shake)*240,hy=H.y+(m.still?0:3*sin(c*.6)*(1-hold)+4*crowd*m.kick),turn=(flinch+shake)*.8;
 d.put('head',hx,hy,{w:H.w,turn});
 const on=(q)=>{const x=q.x-H.x,y=q.y-H.y;return [hx+x*cos(turn)-y*sin(turn),hy+x*sin(turn)+y*cos(turn)]};
 // She comes in a curve, lands, and crawls a little to every other beat
 const fly=m.still?0:1-ease((t-oh+.55)/.9),crawl=m.still?0:c>land?.5*sin((c-land)*.8)+.2*sin((c-land)*2.3):0,[bx,by]=on(p['bee-body']);
 const x=bx+crawl*16-fly*430,y=by-crawl*7-fly*(60+190*sin(fly*2.4)),tilt=.10*crawl-.35*fly,buzz=m.still?0:(fly>.02?1:.12*max(0,sin(c*3.1))**6)*(1-hold);
 if(p['bee-reflection'])d.put('bee-reflection',...on({x:p['bee-reflection'].x+crawl*14,y:p['bee-reflection'].y+crawl*4}),{w:p['bee-reflection'].w,turn:-tilt,alpha:(1-fly)**3*.9});
 for(const n of ['wing-far','bee-body','wing-near']){
  const q=p[n],ox=q.x-p['bee-body'].x,oy=q.y-p['bee-body'].y,o={w:q.w,turn:tilt};
  if(n!=='bee-body'){o.turn+=buzz*.55*sin(c*61+(n==='wing-far'?1:0));o.sy=1-.35*buzz*abs(sin(c*47))}
  d.put(n,x+ox*cos(tilt)-oy*sin(tilt),y+ox*sin(tilt)+oy*cos(tilt),o);
 }
 // The hand comes up, stops short of her, and waves at the others
 const Q=p.hand,rise=m.still?1:ease((t-oh-1.6)/1.5),wave=m.still?0:.03*sin(c*1.3)*(1-hold)+.11*crowd*sin(m.b*PI/2);
 d.put('hand',Q.x+(1-rise)*150,Q.y+(1-rise)*520,{w:Q.w,turn:(1-rise)*.35+wave});
 // Right in front of us
 if(crowd>.02&&!m.still)for(let i=0;i<4;i++){
  const u=mod(c*(.16+.03*i)+i*.27,1),side=i%2?1:-1,q='blur-'+(1+i%2);
  d.put(q,mix(side>0?560:1700,side>0?1750:520,u),200+190*i+70*sin(u*9+i*2),{w:230+90*rnd(i),sx:side,turn:.25*sin(u*7+i),alpha:.8*crowd*sin(PI*u)});
 }
},
};
})();
