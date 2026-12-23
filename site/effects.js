// Album light score. All geometry is in a 384 × 256 study of the uncropped painting.
function EFFECTS(host) {
  function score({song,lines,file}) {
    const list=[];
    function cue(pattern,id,duration,word=0,offset=0,last=false){
      const l=last?lines.filter(l=>pattern.test(l.x)).pop():lines.find(l=>pattern.test(l.x));
      if(!l)return;
      const start=(l.w?.[word]??l.t)+offset;
      list.push({id,start,duration,line:l});
    }
    switch(song){
      case 'forty':
        cue(/misfires/,file==='08.mp3'?'sun':'sparks',3.8,1);
        cue(/^Twenty-three/,'headlights',4.6);
        cue(/stepping stones/,'stones',5,4);
        cue(/wear your face/,'ink',3.6,9);
        break;
      case 'price':
        cue(/^Going twice/,file==='07.mp3'?'halo':'hammer',2.4,0,0,file!=='07.mp3'); // the last call: by then every horn is showing
        cue(/other town/,'horns',4.4,8);
        cue(/bidding with/,'money',5.3,2);
        cue(/^Thank you for your purchase/,'receipt',4.5);
        break;
      case 'voice':
        cue(/slight diversion/,'road',4.2);
        cue(/^No incident/,'erase',4.5);
        cue(/^I'll speak for you tonight/,'ribbon',4.2);
        cue(/^His says/,file==='06.mp3'?'phone':'border',5);
        cue(/million mouths/,'chamber',5);
        break;
      case 'first':
        cue(/loudspeaker/,'station',4,4);
        cue(/you sketch/,'profile',4.6,8);
        cue(/^Your agent calls/,'agents',7.4);
        cue(/^Are you real/,'echo',4,0,0,true);
        break;
      case 'legacy':
        cue(/^Leave on the light/,'dust',6);
        cue(/^His heart/,'pulse',4.4,0,-1.7);
        cue(/^I kept the lights/,'light',4,3);
        cue(/^I'm going to be a dad/,'cradle',7);
        break;
      case 'path':
        cue(/still go fishing/,'lake',4,6);
        cue(/^Then I saw/,'thread',5);
        cue(/corrected both/,'redact',4,4);
        cue(/^Wider/,'door',5);
        cue(/^Now with sources/,'sources',5);
    }
    return list;
  }
  const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
  canvas.setAttribute('aria-hidden','true');
  Object.assign(canvas.style,{position:'absolute',inset:'0',pointerEvents:'none',zIndex:'0',mixBlendMode:'screen'});
  host.append(canvas);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const cream='#fff1ca',red='#ff3928',gold='#ff974e',tau=Math.PI*2;
  const {sin,cos,exp}=Math, clamp=x=>Math.min(1,Math.max(0,x));
  function ease(x){x=clamp(x);return x*x*(3-2*x)}
  const rand=i=>{const x=sin(i*14.919+42)*39271;return x-Math.floor(x)};
  const sprites=[red,gold,cream].map(color=>{
    const a=document.createElement('canvas');a.width=a.height=96;
    const g=a.getContext('2d'),r=g.createRadialGradient(48,48,0,48,48,48);
    for(const [x,v] of [[0,'ff'],[.16,'b0'],[.42,'47'],[1,'00']])r.addColorStop(x,color+v);
    g.fillStyle=r;g.fillRect(0,0,96,96);return a;
  });
  let box,pic,cues=[],dirty=false,dead=false,width,height,ratio,left,alpha=1;
  function resize(){
    width=host.clientWidth;height=host.clientHeight;
    ratio=Math.min(2,window.devicePixelRatio||1,1920/Math.max(1,width));
    left=width<800?0:Math.floor(width*.45);
    canvas.width=Math.round((width-left)*ratio);canvas.height=Math.round(height*ratio);
    Object.assign(canvas.style,{left:left+'px',width:(width-left)+'px',height:height+'px',maskImage:width<800?
      'linear-gradient(black 40%,transparent 65%)':'linear-gradient(90deg,transparent,black 27.3%)'});
    dirty=false;
  }
  resize();
  function clear(){
    if(dirty){c.clearRect(0,0,canvas.width,canvas.height);dirty=false}
  }
  function scene(data){
    if(dead)return;
    clear();box=data.box;pic=data.pic;cues=score(data);
    if(canvas.parentNode!==host)host.append(canvas);
  }
  function glow(x,y,w,h,a=1,k=1){
    if(a<=0)return;
    c.globalAlpha=clamp(a*alpha);c.drawImage(sprites[k],x-w,y-h,w*2,h*2);
  }
  function pen(color,w,a){
    c.globalAlpha=clamp(alpha*a);c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function line(points,w=.5,a=1,color=cream){
    c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    pen(color,w,a);
  }
  function ring(x,y,w,h,a=1,color=cream,rot=0,thick=.53){
    c.beginPath();c.ellipse(x,y,w,h,rot,0,tau);pen(color,thick,a);
  }
  // Draw only a travelling interval of a parametrised curve.
  function trace(fn,lo,hi,w,a,color=cream){
    lo=clamp(lo);hi=clamp(hi);if(hi<=lo)return;
    c.beginPath();for(let i=0;i<=72;i++)c.lineTo(...fn(lo+(hi-lo)*i/72));
    pen(color,w,a);
  }
  function comet(fn,v,length=.3){
    trace(fn,v-length,v,2.1,.42,red);trace(fn,v-length*.8,v,.52,.98);
    const [x,y]=fn(clamp(v));glow(x,y,13,10,.88);glow(x,y,3,3,1,2);
  }
  function draw({id,line:l,start,duration},t){
    const s=t-start,u=s/duration,p=ease(u),alt=pic.endsWith('-alt');
    alpha=ease(u/.12)*ease((1-u)/.26);
    switch(id){
    case 'sparks':case 'sun':{
      const rave=id==='sun',x=rave?277:326,y=rave?119:58; // the decks, or where the chain meets the gear
      glow(x,y,43,23,1-p);glow(x,y,16,8,1-p,2);
      for(let i=0;i<152;i++){
        const a=rand(i),b=rand(i+201),d=rand(i+401),v=(u-.2*d)/(rave?.38+.38*b:.45+.4*b);
        if(v<0||v>1)continue;
        const h=1-Math.pow(1-v,2+3*d),dx=(a-(rave?.5:.74))*(rave?150:235),dy=-(rave?14+b*61:4+b*46);
        const X=x+dx*h,Y=y+dy*h+v*v*(rave?26:118);
        const f=Math.sqrt(1-v)*(.55+b*.45);
        line([X,Y,X-dx*(1-h)*.09,Y-dy*(1-h)*.09-4*v],rave?.48+.68*d:.8+.9*d,f,i%3?gold:cream);
        if(i%2===0)glow(X,Y,rave?4:6.5,rave?4:6.5,f*.9);
      }break}
    case 'headlights':{
      // Receding lamp rows meet at (223,65) in the uncropped painting.
      const depth=ease(u)*1.32-.16;
      for(const [x,y] of [[166,27],[181,39],[191,47],[198,51],[203,54],[206,56],[210,58],[214,60],[218,62],
                          [288,25],[268,38],[256,46],[248,50],[243,52],[239,55],[235,57],[231,59],[227,62]]){
        const d=1-(65-y)/40,r=2+16*(1-d),a=exp(-(((depth-d)/.16)**2));
        glow(x,y,r,r*.79,a);glow(x,y,r*.33,r*.2,a,2);
      }
      // Reflections brighten in place without crossing the driver's head.
      glow(316,67,22,6,.58*(1-p));glow(212,35,8,3,.48*(1-p));
      glow(223,65,13,5,.82*p);break}
    case 'stones':
      [[148,231,53],[230,204,44],[272,171,37],[300,149,28],[317,131,17],[324,121,12],[325,98,22]].forEach(([x,y,r],i)=>{
        const a=exp(-(((u*8-i-.35)/.94)**2));
        glow(x,y,r*1.6,10,a);glow(x,y,r,1.8,a,2);
        trace(v=>[x+r*(2*v-1),y-3*sin(Math.PI*v)],0,1,.62,a);
      });break;
    case 'ink':{
      const v=ease(u*1.6);
      comet(q=>[292+36*q,163+3*sin(q*26)*sin(q*Math.PI)],v,.88);
      glow(309,209,43,9,.58*v,0);break}
    case 'hammer':case 'halo':
      for(let i=0;i<3;i++){
        const v=clamp((u-.14*i)*1.5);
        if(id==='halo')ring(272,27,60+20*v,14+12*v,1-v,i===1?red:cream);
        else for(const [x,y,r] of [[192,43,38],[54,73,45],[330,73,45]])
          for(const [w,o] of [[4.2,.22],[1.5,1]])ring(x,y,r*.55+62*v,r*.5+54*v,(1-v)*o,cream,0,w);
      }
      glow(id==='halo'?272:198,id==='halo'?27:143,85,24,(1-p)*.67);break;
    case 'horns':
      for(let i=0;i<4;i++){
        const v=clamp((u-i*.14)*1.85);
        for(const sign of [-1,1])trace(q=>[275+sign*(31-48*v+10*cos(q*Math.PI)),46+(q-.5)*(39+48*v)],0,1,.56,(1-v)*.94,sign===1?cream:gold);
      }glow(275,46,19,45,sin(p*Math.PI));break;
    case 'money':case 'sources':
      for(let i=0;i<58;i++){
        const a=rand(i),b=rand(i+123),v=clamp((u-.32*rand(i+80))*(1.3+b*.5));
        const x=(id==='money'?278:271)+(a-.5)*174*(1-(1-v)**3);
        const y=(id==='money'?131:99)-sin(v*Math.PI)*(32+b*80)+65*v*v;
        c.save();c.translate(x,y);c.rotate(8*a+v*(b-.5)*9);
        c.globalAlpha=alpha*.89*sin(v*Math.PI);c.fillStyle=i%4?cream:red;
        c.fillRect(-6,-2,6+b*9,5*cos(v*7+a*3));c.restore()
      }break;
    case 'receipt':
      comet(q=>[296-64*q+sin(q*14)*q*74,99+147*q],p);break;
    case 'station':
      for(let i=0;i<3;i++){let v=clamp((u-i*.19)*1.7);ring(268-v*29,84,48+38*v,58+43*v,1-v,gold,-.3)}
      glow(268,85,53,24,.65);break;
    case 'profile':{
      const pts=[[246,44],[222,64],[209,79],[210,88],[197,101],[203,104],[203,109],[201,112],[205,115],[204,121],[216,123],[220,130],[213,142],[196,158]];
      const face=q=>{const z=q*(pts.length-1),i=Math.min(pts.length-2,Math.floor(z)),k=z-i;
        return [pts[i][0]*(1-k)+pts[i+1][0]*k+66*ease((u-.47)/.53),pts[i][1]*(1-k)+pts[i+1][1]*k]};
      comet(face,ease(u*2),1);break}
    case 'agents':case 'border':case 'phone':{
      const meet=id==='agents',mobile=id==='phone',x=mobile?268:275;
      const lock=meet?ease((t-(l.t+2.6))/1.85):ease((s-1.6)/1.2);
      for(const sign of [-1,1]){
        const curve=q=>{
          const val=sin(28*q-s*4+(sign<0?0:Math.PI*(meet?1-lock:lock)))*sin(Math.PI*q);
          return meet?[202+123*q,117+sign*12*(1-lock)+val*10]:
            [x+sign*2+val*12,32+151*q];
        };
        trace(curve,0,1,2,.29,red);trace(curve,0,1,.63,.94,sign<0?cream:gold);
      }
      if(meet)glow(264,117,72,15,.58*lock);break}
    case 'echo':
      glow(259,89,16,24,.92);ring(258,85,5+18*p,6+19*p,1-p);break;
    case 'road':
      comet(q=>[279+91*cos(3.3+q*5.7),124+12*sin(3.3+q*5.7)],p,.32);break;
    case 'erase':
      [[344,90],[338,99],[331,110],[325,118],[316,123],[307,130]].forEach(([x,y],i)=>{
        const v=clamp(u*1.6-i*.12);glow(x,y,5,7,sin(Math.PI*v),2);
        for(let j=0;j<7;j++)glow(x+rand(j)*8*v,y-v*rand(j+i)*23,.85,.85,sin(Math.PI*v),2)
      });break;
    case 'ribbon':{
      const words=l.w.filter(w=>w<=start+duration);
      const i=Math.max(0,words.filter(w=>w<=t).length-1),r=(i+ease((t-words[i])/((words[i+1]??(start+duration))-words[i])))/words.length;
      const ribbon=q=>[183+92*q+18*sin(q*tau),91-42*sin(Math.PI*q)**4-8*sin(tau*q)];
      for(let k=0;k<6;k++)trace(q=>{const [x,y]=ribbon(q);return [x,y+sin(q*14+s*3+k*.8)*3]},r-.6,r,.65,.72,red);
      comet(ribbon,r,.32);break}
    case 'chamber':
      for(let i=0;i<5;i++){const v=clamp((u-i*.115)*1.8);ring(262,105,4+126*v,2+56*v,1-v,i%2?red:cream)}
      glow(262,105,42,19,.82);break;
    case 'dust':case 'cradle':{
      const x=id==='dust'?235:297;
      glow(x,62,54,60,.44);
      for(let i=0;i<78;i++){
        const a=rand(i),b=rand(i+91);
        glow(x+(a-.5)*95+4*sin(7*b+s),49+97*b-22*u,.45+a,.45+a,.7*sin(Math.PI*b),2);
      }
      if(id==='cradle')glow(310,138,52,16,.68*p);
      break}
    case 'pulse':{
      const quiet=l.w[3],head=205+143*u;
      const wave=q=>{
        const d=(start+q*duration-quiet);
        let y=0;
        if(d<0){
          const z=(d+2.55)%.85;
          y=6*exp(-(((z-.28)/.065)**2))-26*exp(-(((z-.37)/.035)**2))+13*exp(-(((z-.44)/.04)**2));
        }
        return [205+143*q,122+y]
      };
      trace(wave,u-.57,u,2.4,.6,red);trace(wave,u-.57,u,.52,.96);
      glow(head,wave(u)[1],9,9,.86,0);break}
    case 'light':
      glow(318,28,69,75,.92);
      glow(322,24+135*p,75,38,.78);
      glow(359,153,16,11,p,2);break;
    case 'lake':
      for(let i=0;i<4;i++){const v=clamp(1.7*u-.16*i);ring(271,144,72*v,12*v,.85*(1-v),gold)}
      glow(271,144,9,38,.65);break;
    case 'thread':{
      const pins=[[194,51],[341,44],[179,107],[344,128],[172,177],[316,201],[266,72]];
      for(let i=1;i<pins.length;i++){
        const [x,y]=pins[i-1],[X,Y]=pins[i],v=ease((u-i*.068)*4);
        const strand=q=>[x+(X-x)*q,y+(Y-y)*q+27*(1-v)*sin(Math.PI*q)];
        trace(strand,0,v,1.6,.82,red);trace(strand,0,v,.28,.84);
        glow(...strand(v),8,8,v,0);
      }break}
    case 'redact':
      for(let i=0;i<9;i++)line([302,113-i*1.35,302+52*p,113-i*1.35-19*p],1.6,.72);
      glow(302+52*p,108-19*p,10,14,.91);break;
    case 'door':{
      const v=ease(u*1.56);
      c.beginPath();c.moveTo(278,155);c.lineTo(342,155);c.lineTo(343+51*v,246);c.lineTo(276-184*v,246);c.closePath();
      c.globalAlpha=alpha*.37;c.fillStyle=red;c.fill();
      glow(313,145,35+93*v,16+63*v,.8,0);
      glow(305,153,59,7,.9);glow(283,94,12,100,.72);break}
    }
  }
  // No wall clock, analyser smoothing or retained particle state.
  function frame(t,dt,bands){
    if(dead)return;
    clear();
    if(reduce.matches||!box)return;
    const cue=cues.find(q=>t>=q.start&&t<q.start+q.duration);
    if(!cue)return;
    const b=box();if(!b||!(b.w>0&&b.h>0))return;
    if(canvas.parentNode!==host)host.append(canvas);
    c.save();c.setTransform(ratio*b.w/384,0,0,ratio*b.h/256,(b.x-left)*ratio,b.y*ratio);
    c.beginPath();c.rect(0,0,384,256);c.clip();c.lineCap='round';c.lineJoin='round';
    draw(cue,t);c.restore();dirty=true;
  }
  return {scene,frame,resize,stop(){dead=true;canvas.remove();canvas.width=canvas.height=0}};
}
