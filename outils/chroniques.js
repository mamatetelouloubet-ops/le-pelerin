// Écrit les chroniques complètes de vies simulées, pour les relire comme un joueur : node outils/chroniques.js [nombreDeVies] > chroniques.txt
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','www','index.html'),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1];
const els={};const mk=id=>({id,innerHTML:"",value:"",style:{},querySelectorAll:()=>[],dataset:{},textContent:"",classList:{add(){},remove(){},contains(){return false}}});
global.document={getElementById:id=>els[id]||(els[id]=mk(id)),addEventListener:()=>{},querySelector:()=>null,querySelectorAll:()=>[]};
global.setInterval=()=>0;global.location={hash:""};global.navigator={};global.window={};global.matchMedia=()=>({matches:false});
const store={pelerin_intro:"1",pelerin_ange:"1"};
global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
let T=new Date(2026,11,13,10,0).getTime();Date.now=()=>T;
const N=+process.argv[2]||5;
let src=js.replace(/^\s*\{/,'').replace(/\}\s*$/,'');
src+=`;
const EMOS=["peur","colere","foi","ruse","pitie","courage"];
for(let k=0;k<${N};k++){LIVES=[];P=null;begin("hasard");P.revealed=true;P.t0=now();P.awakeSince=now();P.stage=rnd(3,5);P.nextAt=now()+3600e3;save();
 const o=[];o.push("=".repeat(70));
 o.push("VIE "+(k+1)+" — "+P.nom+" · "+headline());
 const id={};for(const key of ["sexe","age","reg","metier","job","temp","relig","rel","mode","why","peau","cheveux","origine","statut","famille"])if(P[key]!==undefined)id[key]=typeof P[key]==="object"?JSON.stringify(P[key]).slice(0,120):P[key];
 o.push("  "+JSON.stringify(id));if(P.goal)o.push("  Objectif : "+P.goal.txt);
 let q=0,ch=0;const vus=[];
 while(!P.done&&q++<9000){T+=20*60e3;tick();
  if(P.pending&&!vus.includes(P.pending.at)){vus.push(P.pending.at);ch++;const ev0=buildEvent(P.pending.ref),node=curNode(ev0),ev=asEv(ev0,node);
   o.push("  ◆ [choix] "+fmt(ev.t)+" — "+String(fmt(node.txt||ev.txt||"")).replace(/<[^>]+>/g,"").slice(0,400));
   o.push("      options : "+ev.ch.map(c=>fmt(c[0])).join(" | "));
   const r=Math.random();
   if(r<.55&&ev.ch.length>1&&!node.input){const st=emoState(),e=EMOS[Math.floor(Math.random()*6)],f=fuse(st,e),i=fuseChoice(ev.ch,f);P.pending.fz="souffle "+e+" sur "+st.n+" = "+f.n;P.emo={k:e,n:f.lvl?f.n:EMO[e][0],c:f.c,v:f.v,lvl:f.lvl?1:0,until:GT(now())+12*3600e3};answer(i)}
   else if(r<.8){answer(Math.floor(Math.random()*ev.ch.length))}
  }
  if(P.asleep===undefined&&false){}
 }
 for(const l of P.log)o.push("  J"+l.day+" · "+l.lieu+" · ("+l.how+") "+String(l.txt).replace(/<[^>]+>/g,""));
 o.push("  → "+ch+" choix, "+P.day+" jours");
 console.log(o.join(String.fromCharCode(10)));T+=3*864e5;}
`;
eval(src);
