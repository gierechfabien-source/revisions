// Moteur commun : chaque page de jeu fournit TITRE, CLE et GAMES.
const app=document.getElementById("app");
let save={stars:{},miss:{}},run=null;
try{const s=JSON.parse(localStorage.getItem(CLE));if(s&&s.stars&&s.miss)save=s}catch(e){}
const store=()=>{try{localStorage.setItem(CLE,JSON.stringify(save))}catch(e){}};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function el(tag,txt,cls,parent=app){const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;parent.appendChild(e);return e}
const bare=w=>w.replace(/[.,!?;]/g,"");
const stars=n=>"★".repeat(n)+"☆".repeat(3-n);

function menu(){
  run=null;app.textContent="";
  el("a","← Accueil","lien").href="index.html";
  el("h1",TITRE);
  const list=el("div",null,"col");
  GAMES.forEach((g,i)=>{
    const b=el("button",null,"menu",list);b.style.background=g.col;
    el("span",g.nom,"",b);el("span",stars(save.stars[g.id]||0),"stars",b);
    b.onclick=()=>start(i);
  });
}
function start(i){
  const g=GAMES[i],miss=save.miss[g.id]||[];
  const old=mix(g.qs.filter(q=>miss.includes(q.q))).slice(0,6);
  const rest=mix(g.qs.filter(q=>!old.includes(q))).slice(0,10-old.length);
  run={g:i,ids:mix(old.concat(rest)).map(q=>g.qs.indexOf(q)),n:0,score:0};
  run.p=Suivi.debut(TITRE+" · "+g.nom,run.ids.length);
  ask();
}
function ask(){
  const g=GAMES[run.g],q=g.qs[run.ids[run.n]];
  app.textContent="";scrollTo(0,0);
  const top=el("div",null,"top");
  el("button","← Menu","",top).onclick=menu;
  el("span",(run.n+1)+" / "+run.ids.length+"  ·  "+run.score+" juste(s)","",top);
  el("h2",g.nom);
  const card=el("div",null,"card centre");card.style.background=g.col;
  if(q.c)el("small",q.c,"",card);
  el("div",q.ordre?"Du plus ancien au plus récent":q.q,"",card);
  if(q.ordre)ordre(q);else if(q.tap)toucher(q);else choix(q);
}
function choix(q){
  const list=el("div",null,"col");
  const opts=q.o.length>1?mix([q.a,...q.o]):[q.a,...q.o].sort().reverse();
  opts.forEach(o=>{const b=el("button",o,"",list);
    b.onclick=()=>{
      [...list.children].forEach(c=>{c.disabled=true;if(c.textContent===q.a)c.classList.add("ok")});
      if(o!==q.a)b.classList.add("ko");
      answer(q,o===q.a,o);
    };
  });
}
function toucher(q){
  const box=el("div",null,"words"),words=q.q.split(" ");
  const btns=words.map(w=>{const b=el("button",bare(w),"",box);b.onclick=()=>b.classList.toggle("sel");return b});
  const go=el("button","Valider","next");
  go.onclick=()=>{
    if(!btns.some(b=>b.classList.contains("sel")))return;
    const target=q.s.split(" "),all=words.map(bare);
    const from=all.findIndex((_,i)=>target.every((t,k)=>all[i+k]===t));
    let good=true;const choisi=words.filter((_,i)=>btns[i].classList.contains("sel")).join(" ");
    btns.forEach((b,i)=>{const must=i>=from&&i<from+target.length,sel=b.classList.contains("sel");
      if(must!==sel)good=false;b.disabled=true;b.classList.remove("sel");
      if(must)b.classList.add("ok");else if(sel)b.classList.add("ko")});
    go.remove();answer(q,good,choisi);
  };
}
function ordre(q){
  const list=el("div",null,"col");let choisis=[];
  const show=()=>btns.forEach(([b,t])=>{const n=choisis.indexOf(t);b.textContent=(n<0?"":(n+1)+". ")+t;b.classList.toggle("sel",n>=0)});
  let melange=mix(q.ordre);while(melange.join()===q.ordre.join())melange=mix(q.ordre);
  const btns=melange.map(t=>{const b=el("button",t,"",list);
    b.onclick=()=>{choisis=choisis.includes(t)?choisis.filter(x=>x!==t):choisis.concat(t);show()};return [b,t]});
  const go=el("button","Valider","next");
  go.onclick=()=>{
    if(choisis.length<q.ordre.length)return;
    btns.forEach(([b,t])=>{b.disabled=true;b.classList.remove("sel");b.classList.add(choisis.indexOf(t)===q.ordre.indexOf(t)?"ok":"ko")});
    go.remove();answer(q,choisis.join()===q.ordre.join(),choisis.join(" > "));
  };
}
function answer(q,good,donne){
  run.p.note(good,q.q||"Remettre dans l'ordre",donne);
  const id=GAMES[run.g].id,miss=new Set(save.miss[id]||[]);
  good?miss.delete(q.q):miss.add(q.q);save.miss[id]=[...miss];store();
  if(good)run.score++;
  const fb=el("div",null,"fb "+(good?"ok":"ko"));fb.setAttribute("role","status");
  el("strong",good?"Bravo ! ":"Presque ! ","",fb);el("span",q.x,"",fb);
  const next=el("button",run.n+1<run.ids.length?"Suivant →":"Voir mes étoiles","next");
  next.onclick=()=>{run.n++;run.n<run.ids.length?ask():end()};
  next.scrollIntoView({block:"nearest"});
}
function end(){
  const g=GAMES[run.g],s=run.score,t=run.ids.length,n=s===t?3:s>=t*.8?2:s>=t*.5?1:0,i=run.g;
  save.stars[g.id]=Math.max(n,save.stars[g.id]||0);store();run=null;app.textContent="";
  el("h1",n===3?"Sans faute !":n===2?"Très bien !":n===1?"Ça vient !":"On recommence ?");
  const card=el("div",null,"card centre");card.style.background=g.col;
  el("div",stars(n),"stars",card).style.fontSize="56px";
  el("div",s+" bonnes réponses sur "+t,"",card);
  const list=el("div",null,"col");
  el("button","Rejouer (les erreurs reviennent)","next",list).onclick=()=>start(i);
  el("button","Choisir un autre jeu","",list).onclick=menu;
}
menu();
