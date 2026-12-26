// Bouton « Installer » de l'accueil.
(()=>{
  if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
  const installee=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
  if(installee||window.top!==window)return;
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  let demande=null;
  const app=document.getElementById("app"),b=document.createElement("button"),aide=document.createElement("p");
  b.textContent="📲 Installer sur l'écran";b.className="next";b.style.marginBottom="16px";
  aide.className="card centre";aide.hidden=true;
  aide.textContent=ios?"Dans Safari : touche le bouton Partager (le carré avec une flèche), puis « Sur l'écran d'accueil »."
    :"Ouvre le menu ⋮ du navigateur, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».";
  app.querySelector("h1").after(b,aide);
  addEventListener("beforeinstallprompt",e=>{e.preventDefault();demande=e;aide.hidden=true});
  addEventListener("appinstalled",()=>{b.remove();aide.remove()});
  b.onclick=async()=>{
    if(!demande){aide.hidden=!aide.hidden;return}
    const d=demande;demande=null;d.prompt();await d.userChoice;
  };
})();
