// Suivi des révisions, enregistré sur l'appareil. Une partie est créée à la 1re réponse.
const Suivi=(()=>{
  let memoire=[];
  const lire=()=>{try{const v=JSON.parse(localStorage.getItem("suivi"));return Array.isArray(v)?v:memoire}catch(e){return memoire}};
  const ecrire=v=>{memoire=v;try{localStorage.setItem("suivi",JSON.stringify(v))}catch(e){}};
  function debut(jeu,total){
    const id=Date.now()+"-"+Math.random().toString(36).slice(2,7),t0=Date.now();
    return {note(juste,question,reponse){
      const v=lire();let p=v.find(x=>x.id===id);
      if(!p){p={id,jeu,t:t0,fin:t0,total,n:0,score:0,err:[]};v.push(p)}
      p.n++;p.fin=Date.now();if(juste)p.score++;else p.err.push({q:String(question),r:String(reponse==null?"":reponse)});
      ecrire(v.slice(-400));
    }};
  }
  const jour=t=>{const d=new Date(t);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
  function bilan(){
    const v=lire(),jours=new Set(v.map(p=>jour(p.t)));
    let serie=0;const d=new Date();d.setHours(12,0,0,0);
    if(!jours.has(jour(d)))d.setDate(d.getDate()-1);
    while(jours.has(jour(d))){serie++;d.setDate(d.getDate()-1)}
    return {parties:v,pierres:v.reduce((s,p)=>s+p.score,0),jours:jours.size,serie};
  }
  return {debut,bilan};
})();
