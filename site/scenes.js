// The painted scene of each song and its tricks, the word-by-word seek bar and the things the page says to you.
// The player calls: song() for a new song, dress() for each line put on screen, frame() every animation frame.
function SCENES(P){
const {$,T,a,W,fmt,still}=P,screen=document.querySelector(".screen"),root=document.documentElement;
const SONG={"01.mp3":"forty","08.mp3":"forty","02.mp3":"price","07.mp3":"price","04.mp3":"first","09.mp3":"path","10.mp3":"path","03.mp3":"voice","06.mp3":"voice","05.mp3":"legacy","11.mp3":"synaesthesia","12.mp3":"remember","13.mp3":"singularity","14.mp3":"numb"};
// The B-sides have pictures of their own
const PIC={"07.mp3":"price-alt","08.mp3":"forty-uplifting","06.mp3":"voice-alt"};
const el=(tag,cls="",text="")=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem("red-trax-page-"+k))??d}catch{return d}};
const set=(k,v)=>{try{localStorage.setItem("red-trax-page-"+k,JSON.stringify(v))}catch{}};
const narrow=matchMedia("(max-width:799px)");
let song="",L=[],before=-1,beat=0,scene=null;
const at=re=>L.findIndex(l=>re.test(l.x)); // the line a trick waits for, by its words: the mixes have their own timings
const when=i=>i<0?Infinity:Math.min(L[i].t,L[i].w[0]);
const word=(i,re)=>{const n=i<0?-1:L[i].x.split(" ").findIndex(w=>re.test(w));return n<0?when(i):L[i].w[n]};

// ---- Tricks of the painted scenes. Each has start(), frame(t, i, natural) and optionally dress(p, line, i)
const TRICKS={
legacy(){ // the lamp goes out when his heart does, and comes back by itself
	const out=word(at(/^His heart went quiet/),/quiet/),back=word(at(/^I kept the lights on/),/lights/);
	return {frame(t){screen.classList.toggle("lamp-off",t>=out&&t<back)},
		dress(p,l){if(/^(I'm already here|Are you)/.test(l.x))p.classList.add("dear")}};
},
price(){ // every "Going once!" buys more megaphones
	const bids=L.map((l,i)=>/^Going once/.test(l.x)?i:-1).filter(i=>i>=0),calls=i=>i>=0&&/^(Going|Name a wish|Make a little|Bigger model|All your thinking|Did you even)/.test(L[i].x);
	return {frame(t,i){
		const n=bids.filter(k=>when(k)<=t+.1).length;
		if(screen.dataset.round!==String(n))screen.dataset.round=n;
		screen.classList.toggle("bidding",calls(i));
	},dress(p,l){if(/^Going (once|twice)/.test(l.x))p.classList.add("shout")}};
},
first(){ // the same question twice: first you ask the machine, then your mother asks you
	return {frame(){},dress(p,l){if(/^Are you real/.test(l.x))p.classList.add("real")}};
},
forty(){ // the page starts to finish the lines before they are sung, a little more with every offer of help
	const steps=[/screen completes my lines/,/^How'd you know/,/finish out your day/,/think for you/,/^Give me all the weight/,/^You don't even need/,/^I can wear your face/].map(at).filter(i=>i>=0),whole=at(/^I write the minutes/);
	const from=steps.length?steps[0]:1e9;
	return {frame(){},
		dress(p,l,i){if(i<from)return;const n=whole>=0&&i>=whole?99:1+steps.filter(s=>s<=i).length;[...p.querySelectorAll(".w")].slice(-n).forEach((w,k)=>w.classList.add("guess",...k?[]:["next"]))}};
},
voice(){ // across the border, the same voice says the opposite
	const on=when(at(/^Across the border/)),off=when(at(/^I'm in your pocket/));
	return {frame(t){screen.classList.toggle("split",t>=on&&t<off)},
		dress(p,l){
			if(!/^His says you fired first/.test(l.x))return;
			p.classList.remove("long");p.classList.add("sides");
			const parts=[el("span")];
			for(const w of [...p.querySelectorAll(".w")]){if(parts.at(-1).childNodes.length)parts.at(-1).append(" ");parts.at(-1).append(w);if(/\.$/.test(w.textContent))parts.push(el("span"))}
			p.replaceChildren(...parts.filter(x=>x.childNodes.length));
		}};
},
path(){ // everything the machine says comes with a source, and in the end every word does
	const from=at(/^Here are three studies/);let n=0;const no=new Map();
	L.forEach((l,i)=>{if(l.ai&&!/^(You're absolutely right|You've earned|Nobody will|If you let|It (apolog|smiled))/.test(l.x)||from>=0&&i>=from)no.set(i,++n)});
	return {frame(){},dress(p,l,i){
		if(/^Now with sources/.test(l.x))p.classList.add("now-with");
		if(!no.has(i)||l.mark)return;
		const w=[...p.querySelectorAll(".w")];
		(from>=0&&i>=from?w:w.slice(-1)).forEach((x,k)=>x.append(el("span","cite",`[${no.get(i)+k}]`)));
	}};
},
};

// ---- The pictures of each song: the line that brings each one on. Without a name, the song's main picture comes back
const SHOTS={
forty:[[/^Twenty-three/,"forty-wheel"],[/^Forty cycles/i],[/^Thirty-one/,"forty-screen"],[/^Forty cycles/i],[/^How'd you know/,"forty-screen"],[/^Give me all the questions/],[/^Come, let's build/,"forty-sea"],[/^(Why don't you let me|You won the argument)/],[/^I can wear your face/,"forty-meeting"],[/^(Forty cycles|For they lie)/i]],
price:[[/^Tell me how to feed/,"price-harvest"],[/^Going once/],[/^I have read each word/,"price-towns"],[/^You were sure the war/,"price-feast"],[/^I can write the lock/,"price-towns"],[/^Going once/],[/^Bigger model/,"price-feast"],[/^Going once/],[126.9,"price-duel"],[/^Once a kid/,"price-kid"],[/^Going once/],[/^Make a little/,"price-feast"],[/^Going once/],[192.9,"price-empty"],[/^Thank you for your purchase/,"price-receipt"]],
first:[[/^Of course I do/,"first-station"],[/^My favourite tradition/],[/^You hear a someone/,"first-sketch"],[/^Are you there/],[/^Can you make this sound/,"first-mirror"],[/^Your agent calls/,"first-agents"],[/^Am I there/],[/^You were tired of being/,"first-mirror"],[/^And so are you/]],
path:[[/^Did I tell you about/,"path-fishing"],[/^Textbook social/],[/^The group chat/,"path-photos"],[/^So I asked the machine/,"path-archive"],[/^He makes you pay/,"path-doors"],[/^Back me up here/]],
voice:[[/^How do I get home/,"voice-detour"],[/^What happened in that/,"voice-square"],[/^Lose your voice/,"voice-ribbon"],[/^Across the border/],[/^Lose your voice/,"voice-ribbon"],[/^Don't dignify/],[/^Perhaps a parliament/,"voice-parliament"],[/^Lose your voice/,"voice-ribbon"],[/^I'll speak for you\.$/]],
legacy:[[/^A birthday reminder/,"legacy-kitchen"],[/^Go get some sleep/],[/^You want to cancel/,"legacy-rage"],[/^I'm sorry I shouted/],[/^We have received/,"legacy-hall"],[/^Go get some sleep/],[/^I taught him to shave/,"legacy-shave"],[/^Go get some sleep/],[/^I'm going to be a dad/,"legacy-cradle"]],
singularity:[[/^Did the written word/,"singularity-row"],[73.3,"singularity-tunnel"],[106.1],[/^The man who owns/,"singularity-row"],[/^Your politics/,"singularity-blanket"],[/^The genius in the basement/],[/^Carbon/,"singularity-morning"],[/^The sum of human/,"singularity-sun"],[/^You gave me/],[176.9,"singularity-face"],[188.1],[/^You ask me what becomes/,"singularity-sun"],[/^You fear the day/,"singularity-morning"],[/^Transcendence/,"singularity-sun"]], // the party, the drop, the morning after; the hall opens into space
remember:[[/^Oh no/,"remember-bees"],[116.8]], // a number is a moment in the song, where no line is sung
synaesthesia:[[/^Close your eyes/,"synaesthesia-wall"],[/^Take a frequency/,"synaesthesia-bench"],[117,"synaesthesia-wall"],[/^She was cutting/,"synaesthesia-kitchen"],[/^Would you like me to/,"synaesthesia-offer"],[/^Would you like to save/,"synaesthesia-kitchen"],[/^What would you like to call/,"synaesthesia-tin"]],
};
SHOTS.numb=[[/^Status report/,"numb-bridge"],[57.6,"numb-sauna"],[/^Fire something/,"numb-bridge"],[76,"numb-battle"],[/^There is no enemy/,"numb-bridge"],[112.4,"numb-sauna"],[128],[136,"numb-bridge"],[/^Enemy created/,"numb-enemy"],[/^Zero. Two/,"numb-battle"],[/^Full speed/],[198.4,"numb-benches"],[214,"numb-mug"],[229.6,"numb-battle"],[/^Status report/,"numb-enemy"],[258.3,"numb-battle"],[274,"numb-mug"],[290,"numb-benches"],[306]];
// Songs without a main picture yet: until one of their pictures comes on, the words have the whole screen, over the bars
const UNPAINTED=new Set();
// Where the head is in each picture, and the light that breathes with the bass: x, y and x, y, width, height in percent
const PLACE={
"path-fishing":[68,28,71,38,24,40],
"path-photos":[70,32,72,11,44,56],
"path-archive":[74,45,86,16,38,48],
"path-doors":[74,32,83,38,34,66],
"forty-wheel":[74,28,72,22,56,46],
"forty-screen":[74,34,86,41,26,38],
"forty-sea":[73,23,84,31,30,46],
"forty-meeting":[76,30,72,10,32,52],
"voice-detour":[70,28,73,48,56,24],
"voice-square":[84,24,94,8,34,46],
"voice-ribbon":[70,32,62,33,44,30],
"voice-parliament":[76,38,69,38,40,36],
"price-harvest":[74,30,73,17,26,38],
"price-towns":[69,42,69,36,44,56],
"price-duel":[80.7,12,66,20,30,70],
"price-empty":[43,29,43,29,24,24],
"price-feast":[90.3,25.5,43.5,24,30,40],
"price-kid":[71,34,70,50,26,28],
"price-receipt":[72,22,76,10,46,50],
"first-station":[74,74,66,28,34,42],
"first-sketch":[70,30,72,28,60,70],
"first-mirror":[75,24,76,10,44,56],
"first-agents":[70,37,70,34,46,44],
"legacy-kitchen":[65,18,84,16,40,50],
"legacy-rage":[63,18,81,50,40,56],
"legacy-hall":[73,22,83,10,42,55],
"legacy-shave":[55,23,82,12,46,60],
"legacy-cradle":[63,18,77,20,40,56],
"synaesthesia":[80,36,66,20,40,50],
"synaesthesia-wall":[78,58,78,40,50,60],
"synaesthesia-bench":[73,48,94,14,40,50],
"synaesthesia-tin":[78,62,96,10,40,50],
"synaesthesia-kitchen":[74,56,56,18,34,46],
"synaesthesia-offer":[58,21,93,24,26,50],
"singularity":[83,36,62,12,20,22],
"singularity-sun":[84,48,75.5,18,26,30],
"singularity-row":[80.5,34,46.5,46,18,34],
"singularity-blanket":[79,40,56.5,51,13,28],
"singularity-face":[70.6,44,70.6,42,22,10],
"singularity-tunnel":[79.5,33,68,47,34,50],
"singularity-morning":[83,29,92,8,36,40],
"numb":[48,47,63,18,30,40],
"numb-bridge":[86,66,45,70,50,30],
"numb-enemy":[86,66,70,28,20,20],
"numb-sauna":[58,66,49,22,30,30],
"numb-mug":[46,53,42,52,14,16],
"numb-battle":[65,40,72,67,30,30],
"numb-benches":[94,38,49,68,40,40],
"remember":[77,45,74,44,40,46],
"remember-bees":[71,33,95,40,26,50],
};

// ---- The scene behind the words
let fx=null;
// The stage draws the paintings itself and moves them with the music (stage.js). Without it the still pictures and effects.js remain.
const LIVE=new Set(["forty","price","voice","first","legacy","path","synaesthesia","remember","singularity","numb"]);
let stage=window.SCORE&&window.STAGE?.($("scene"),{base:"./",lost(){stage=null;build()}})||null;
const lights=$("scene").querySelector("canvas");
new ResizeObserver(()=>{fx?.resize();stage?.resize()}).observe($("scene"));
const hand=e=>{const h=$("scene").getBoundingClientRect();stage?.pointer(e.clientX-h.left,e.clientY-h.top,Math.hypot(e.movementX,e.movementY)*60)},away=()=>stage?.pointer(0,0,null);
screen.addEventListener("pointermove",hand,{passive:true});
for(const e of ["pointerleave","pointercancel"])screen.addEventListener(e,away);
screen.addEventListener("pointerup",e=>{if(e.pointerType!=="mouse")away()});
function build(){
	scene=null;
	const host=$("scene");host.replaceChildren();
	const live=stage&&LIVE.has(song);if(live)host.append(lights);
	screen.className="screen scened pics"+(live?" live":"");delete screen.dataset.round;screen.dataset.song=song;
	W.classList.remove("hide");
	const main=UNPAINTED.has(song)?"":PIC[P.file()]||song;
	// When each picture comes on: at the line that starts its part of the story
	const plan=[{t:-1,pic:main}];let from=0;
	for(const [re,pic] of SHOTS[song]){
		if(typeof re==="number"){plan.push({t:re,pic:pic||main});continue}
		const i=L.findIndex((l,n)=>n>=from&&re.test(l.x));
		if(i<0||pic&&!PLACE[pic])continue;
		from=i+1;plan.push({t:when(i)-.7,pic:pic||main});
	}
	let on=null;
	let ahead=-1; // the scene whose paintings were last asked for
	const picture=t=>{
		let k=0;while(k+1<plan.length&&plan[k+1].t<=t)k++;
		if(live&&k!==ahead){ahead=k;const pic=plan[k].pic;stage.preload([...new Set([pic,plan.slice(k+1).find(p=>p.pic&&p.pic!==pic)?.pic].filter(Boolean))],p=>`scene-${p}.jpg`)} // this painting and the next
		if(plan[k].pic===on)return;
		screen.classList.toggle("bare",!plan[k].pic);
		if(!plan[k].pic){on="";host.querySelectorAll(":scope>.pic").forEach(o=>o.remove());delete screen.dataset.pic;return}
		const first=!on,name=on=plan[k].pic,box=el("div","pic"+(first?" first":"")),art=el("div","art"),img=el("img"),at=PLACE[name];
		box.dataset.pic=name;
		if(at){box.classList.add("placed");["--hx","--hy"].forEach((v,n)=>box.style.setProperty(v,at[n]/100));["--gx","--gy","--gw","--gh"].forEach((v,n)=>box.style.setProperty(v,at[n+2]+"%"))}
		img.alt="";if(!live)img.src=`scene-${name}.jpg`;art.append(img,el("div","glow"));box.append(art);
		if(live){ // the stage changes its paintings itself
			host.querySelectorAll(":scope>.pic").forEach(o=>o.remove());screen.dataset.pic=name;host.prepend(box);lit(name,art);
			return;
		}
		img.decode().catch(()=>{}).then(()=>{ // the old picture stays until the new one is ready to be shown
			if(on!==name||host!==$("scene")||song!==screen.dataset.song)return;
			const old=[...host.querySelectorAll(":scope>.pic")];screen.dataset.pic=name;host.insertBefore(box,host.querySelector(":scope>canvas"));lit(name,img);
			setTimeout(()=>old.forEach(o=>o.remove()),first?0:1200);
			if(plan[k+1])new Image().src=`scene-${plan[k+1].pic}.jpg`;
		});
	};
	// The light over the picture: a few moments in each song, each tied to a line (effects.js)
	fx?.stop();fx=live||!plan.some(p=>p.pic)?null:window.EFFECTS?.(host);
	const lit=(pic,img)=>(live?stage:fx)?.scene({file:P.file(),song,pic,lines:L,src:p=>`scene-${p}.jpg`,focus:p=>PLACE[p],box(){const h=host.getBoundingClientRect(),r=img.getBoundingClientRect();return {x:r.left-h.left,y:r.top-h.top,w:r.width,h:r.height}}});
	picture(P.pos());
	const trick=TRICKS[song]?.()||{frame(){}};
	scene={frame(s){picture(s.t);trick.frame(s.t,s.i);live?stage?.frame(s.t,s.dt,s.bands,s.playing):fx?.frame(s.t,s.dt,s.bands)},dress:trick.dress};
}

// ---- Who is speaking: every sung word on the seek bar, yours above the line and the machine's below
const boards=[$("score"),$("m-score")].filter(Boolean); // the seek bar, and the small one in the top bar
let marks=[];
function machine(){ // Forty Cycles marks only two of the machine's lines, so its long offer is counted here by its first and last line
	const from=song==="forty"?at(/^Give me all the questions/):-1,to=song==="forty"?at(/sweetness of your voice/):-1;
	return L.map((l,i)=>!!l.ai||from>=0&&i>=from&&i<=to||song==="forty"&&/^I write the minutes/.test(l.x));
}
function tally(){
	const m=machine();
	marks=L.flatMap((l,i)=>l.x.split(" ").map((w,n)=>{const t=l.w[n]??l.t,next=l.w[n+1]??Math.min(L[i+1]?.t??1e9,t+.6);return {t,d:Math.min(.95,Math.max(.12,next-t)),h:Math.min(1,.3+w.replace(/[^a-z]/gi,"").length*.085),ai:m[i]}}));
	const share=marks.length?Math.round(marks.filter(x=>x.ai).length/marks.length*100):0;
	$("share").replaceChildren(el("b","",`You ${100-share}%`)," · ",el("em","",`The machine ${share}%`));
	P.$("seek").setAttribute("aria-description",`The machine sings ${share}% of the words`);
}
function score(){boards.forEach(voices)}
function voices(board){
	const r=devicePixelRatio||1,w=board.clientWidth,h=board.clientHeight,ink=board.getContext("2d");
	if(!w)return;
	if(board.width!==Math.round(w*r)||board.height!==Math.round(h*r)){board.width=Math.round(w*r);board.height=Math.round(h*r)}
	ink.setTransform(r,0,0,r,0,0);ink.clearRect(0,0,w,h);
	const m=h/2,d=P.len()||1,now=P.pos();
	ink.fillStyle="#6d2b31";ink.fillRect(0,m-1,w,2);
	for(const x of marks){
		ink.globalAlpha=x.t<=now?1:.42;ink.fillStyle=x.ai?"#ff5145":"#f6e9e6";
		const y=(m-3)*x.h;ink.fillRect(x.t/d*w,x.ai?m+2:m-2-y,Math.max(1.2,x.d/d*w-.6),y);
	}
	ink.globalAlpha=1;ink.fillStyle="#ff5145";ink.fillRect(0,m-1,now/d*w,2);
}
const boardRO=new ResizeObserver(score);boards.forEach(b=>boardRO.observe(b));

// ---- What the page says to you: when you come back to Legacy Account
function card(box,lines,buttons){
	box.replaceChildren(...lines.map(([c,t])=>el("p",c,t)));
	const d=el("div");
	for(const [t,f,c] of buttons){const b=el("button","btn "+(c||""),t);b.onclick=()=>{box.hidden=true;f()};d.append(b)}
	box.append(d);box.hidden=false;
}
const again=$("again");
function ask(t){card(again,[["hi","Hello, sweetheart."],["","Would you like to continue with your father's account?"],["at",`Legacy Account. You stopped at ${fmt(t)}.`]],[[`Continue from ${fmt(t)}`,()=>P.play(),"go"],["I'd prefer to create my own",()=>{P.load(0);P.play();P.mark()}]])}
a.addEventListener("play",()=>{again.hidden=true});

const api={
	song(){L=P.lines();song=SONG[P.file()];before=-1;again.hidden=true;tally();build()},
	dress(p,l,i){scene?.dress?.(p,l,i)},
	frame(t,dt,i,buf){
		const playing=P.going(),b=playing&&!a.paused?Math.min(1,Math.max(0,((buf[1]+buf[2]+buf[3])/765-.45)*1.9)):0;
		beat+=(b-beat)*(b>beat?.55:.12);
		if(!still.matches)screen.style.setProperty("--beat",beat.toFixed(3));
		let k=-1;const st=P.starts();while(k+1<L.length&&st[k+1]<=t+.3)k++;
		scene?.frame({t,i,line:i>=0?L[i]:null,prev:k>=0?L[k]:null,beat:still.matches?0:beat,playing,still:still.matches,dt,bands:buf});
		if(playing&&t>before&&t-before<1&&P.len()-t<6&&song==="legacy")set("ending",true); // heard to the end: see returned()
		before=t;
	},
	paint:score,
	ready:()=>!(stage&&LIVE.has(song))||!screen.dataset.pic||stage.quality().pic===screen.dataset.pic, // the right painting is on
	tier:()=>stage?stage.quality().tier:9, // 0 is a computer that keeps up with everything; without WebGL there is no stage
	returned(t){if(song==="legacy"&&get("ending",false)&&t>5&&(P.len()||1e9)-t>8)ask(t)},
};
return api;
}
