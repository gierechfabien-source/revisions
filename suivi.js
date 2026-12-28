// Suivi des révisions, enregistré sur l'appareil. Une partie est créée à la 1re réponse.
const Suivi=(()=>{
  let memoire=[];
  const lire=()=>{try{const v=JSON.parse(localStorage.getItem("suivi"));return Array.isArray(v)?v:memoire}catch(e){return memoire}};
  const ecrire=v=>{memoire=v;try{localStorage.setItem("suivi",JSON.stringify(v))}catch(e){}};

  // Envoi automatique vers le Google Sheet « Suivi révisions »
  const garde=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
  const pose=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  const adresse=()=>"https://script.google.com/macros/s/AKfycbzj2QYYU2ySdXQd5bmZcYmMnaZnXtuJ4fijicCdmWTcHW86o88iVTqP7UGNINIA7xZK/exec";
  const attente=()=>{const e=garde("suivi-envoi",{});return lire().filter(p=>e[p.id]!==p.n)};
  let enCours=null;
  function envoyer(){
    if(enCours)return enCours.then(envoyer);
    const liste=attente();if(!liste.length)return Promise.resolve();
    enCours=(async()=>{
      for(const p of liste){
        await fetch(adresse(),{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain"},
          body:JSON.stringify({id:p.id,jeu:p.jeu,t:p.t,n:p.n,score:p.score,total:p.total,duree:Math.round((p.fin-p.t)/1000),
            err:p.err.map(x=>x.q+(x.r?" → "+x.r:""))})});
        const e=garde("suivi-envoi",{});e[p.id]=p.n;pose("suivi-envoi",e);
      }
    })();
    const fini=()=>{enCours=null};
    return enCours.then(fini,err=>{fini();throw err});
  }
  const tenter=()=>envoyer().catch(()=>{}); // pas de réseau : on réessaiera
  addEventListener("online",tenter);setTimeout(tenter,500);
  const renvoyer=()=>pose("suivi-envoi",{});
  function debut(jeu,total){
    const id=Date.now()+"-"+Math.random().toString(36).slice(2,7),t0=Date.now();
    return {note(juste,question,reponse){
      const v=lire();let p=v.find(x=>x.id===id);
      if(!p){p={id,jeu,t:t0,fin:t0,total,n:0,score:0,err:[]};v.push(p)}
      p.n++;p.fin=Date.now();if(juste)p.score++;else p.err.push({q:String(question),r:String(reponse==null?"":reponse)});
      ecrire(v.slice(-400));tenter();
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
  return {debut,bilan,envoyer,renvoyer,attente};
})();

// Bouton « retour » de la tablette : il remonte d'un écran au lieu de fermer l'appli.
(()=>{
  const arme=()=>{if(!(history.state&&history.state.garde))history.pushState({garde:1},"")};
  addEventListener("click",e=>{if(e.isTrusted&&!e.target.closest("a"))arme()},true);
  addEventListener("popstate",e=>{
    if(e.state&&e.state.garde)return;
    const menu=document.querySelector("#app .top button");
    if(menu)menu.click();
    else if(!/(\/|index\.html)$/.test(location.pathname))history.back();
  });
})();
