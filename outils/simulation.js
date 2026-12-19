// Simulation du jeu en accéléré, sans navigateur : node outils/simulation.js [nombreDeVies]
// Vérifie : textes cassés, synchronisation des notifications prévues, répétitions, rythme, fins de vie.
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','www','index.html'),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1];
const els={};const mk=id=>({id,innerHTML:"",value:"",style:{},querySelectorAll:()=>[],dataset:{},textContent:""});
global.document={getElementById:id=>els[id]||(els[id]=mk(id)),addEventListener:()=>{}};
global.setInterval=()=>0;global.location={hash:""};global.navigator={};global.window={};
const store={pelerin_intro:"1",pelerin_ange:"1"};
global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
let T=new Date(2026,11,13,10,0).getTime();Date.now=()=>T;
const N=+process.argv[2]||10;
let src=js.replace(/^\s*\{/,'').replace(/\}\s*$/,'');
src+=`;
const R2={vies:0,textesCasses:0,ecartsNotifications:0,choix:0,jours:0,memeQuePrecedent:0,fins:{},fetes:{}};const exemples=[];
for(let k=0;k<${N};k++){LIVES=[];P=null;begin("hasard");P.revealed=true;P.t0=now();P.awakeSince=now();P.stage=rnd(3,5);P.nextAt=now()+3600e3;save();const t0=T;R2.vies++;
 const auto=k%2==0;const FC=auto?forecast().filter(n=>n.body!=="Tu es là ? J'ai besoin de toi…"&&!/fatigue/.test(n.body)).map(n=>n.at):null;const RP=[],titres=[];
 let q=0;while(!P.done&&q++<9000){T+=20*60e3;tick();
  if(P.pending&&!RP.includes(P.pending.at)){RP.push(P.pending.at);R2.choix++;const ev=buildEvent(P.pending.ref);const t=fmt(ev.t);if(titres.slice(-1).includes(t))R2.memeQuePrecedent++;titres.push(t);if(P.pending.ref.t==="fe")R2.fetes[t]=(R2.fetes[t]||0)+1;
   const txt=app.innerHTML.replace(/<[^>]+>/g," ");if(/undefined|NaN|\\$\\{|\\{e\\}|\\[object/.test(txt)){R2.textesCasses++;if(exemples.length<5)exemples.push(txt.replace(/\\s+/g," ").slice(0,300))}
   if(!auto){let g2=0;while(P.pending&&g2++<6){const nd=curNode(buildEvent(P.pending.ref));answer(Math.floor(Math.random()*nd.ch.length))}}}
  if(!auto&&!P.pending&&!asleep()&&new Date(T).getHours()===23)sleepNow(now(),false);}
 if(auto){const a=FC.slice(0,Math.min(FC.length,RP.length));if(JSON.stringify(a)!==JSON.stringify(RP.slice(0,a.length)))R2.ecartsNotifications++}
 R2.jours+=(T-t0)/864e5;const f=P.log[P.log.length-1].how.slice(0,24);R2.fins[f]=(R2.fins[f]||0)+1;T+=3*864e5;}
{LIVES=[];P=null;begin("hasard");P.revealed=true;P.mode="voy";P.dest=9;P.t0=now();P.awakeSince=now();P.stage=5;P.nextAt=now()+999*864e5;
 const T0=T;T=T0+5.5*864e5;syncTime(T);const d0=P.day,s0=P.step,dt0=headline().match(/ (\\d+) (\\S+) (\\d+)/)[0];passerJours(3);syncTime(T);const dt1=headline().match(/ (\\d+) (\\S+) (\\d+)/)[0];
 R2.testTroisJours=(P.day===d0+3&&P.step===s0&&dt0!==dt1)?"ok (jour "+d0+" →"+" jour "+P.day+","+dt0+" →"+dt1+", même étape)":"ÉCHEC jour "+d0+"→"+P.day+" étape "+s0+"→"+P.step;
 if(!R2.testTroisJours.startsWith("ok"))R2.textesCasses++;T=T0;}
R2.choixParJour=(R2.choix/R2.jours).toFixed(1);R2.joursParVie=(R2.jours/R2.vies).toFixed(1);
console.log(JSON.stringify(R2,null,1));exemples.forEach(e=>console.log("TEXTE CASSÉ :",e));
process.exit(R2.textesCasses||R2.ecartsNotifications?1:0);`;
eval(src);
