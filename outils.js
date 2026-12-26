// Petites fonctions communes aux nouvelles pages.
const app=document.getElementById("app");
function el(tag,txt,cls,parent=app){const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;parent.appendChild(e);return e}
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hasard=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const norme=s=>s.trim().toLowerCase().replace(/’/g,"'").replace(/\s+/g," ");
const espace=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
function dire(textes,langue){
  if(!window.speechSynthesis)return;speechSynthesis.cancel();
  textes.filter(Boolean).forEach(t=>{const u=new SpeechSynthesisUtterance(t);u.lang=langue;u.rate=.75;speechSynthesis.speak(u)});
}
function accueil(titre){app.textContent="";scrollTo(0,0);el("a","← Accueil","lien").href="index.html";el("h1",titre)}
function tete(retour,texte){app.textContent="";scrollTo(0,0);const t=el("div",null,"top");el("button","← Menu","",t).onclick=retour;el("span",texte,"",t)}
function champ(label,chiffres){
  const i=el("input",null,"champ");i.autocomplete="off";i.spellcheck=false;i.setAttribute("autocorrect","off");i.setAttribute("autocapitalize","off");
  if(chiffres)i.inputMode="numeric";i.setAttribute("aria-label",label);return i;
}
function retourJuste(juste,texte,dernier,suite){
  const f=el("div",null,"fb "+(juste?"ok":"ko"));f.setAttribute("role","status");
  el("strong",juste?"Bravo ! ":"Presque ! ","",f);el("span",texte,"",f);
  const b=el("button",dernier?"Voir mon résultat":"Suivant →","next");b.onclick=suite;b.scrollIntoView({block:"nearest"});
}
function bilanFin(score,total,encore,menu){
  app.textContent="";el("h1",score===total?"Sans faute !":score>=total*.8?"Très bien !":"Ça vient !");
  const c=el("div",null,"card centre");el("div",score+" sur "+total,"gros",c);
  el("div","+ "+score+" pierre(s) pour ton château 🏰","",c);
  const col=el("div",null,"col");el("button","Encore !","next",col).onclick=encore;
  el("button","Choisir un autre jeu","",col).onclick=menu;
  el("a","Voir mon château","lien",col).href="mon-chateau.html";
}
