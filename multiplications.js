// Multiplication posée : les lignes à trouver, et la grille en colonnes (leçon et jeu).
function lignesPosees(a,b){
  if(b<10)return [a*b];
  const u=a*(b%10),d=a*Math.floor(b/10)*10;
  return [u,d,u+d];
}
// cellule(ligne, rang) rend le contenu d'une case résultat ; rang 0 = les unités.
function grillePosee(parent,a,b,cellule,retenue){
  const largeur=String(a).length+String(b).length,g=el("div",null,"pose",parent);
  g.style.gridTemplateColumns="repeat("+(largeur+1)+",44px)";
  const nombre=(n,signe)=>{const s=String(n).padStart(largeur," ");el("span",signe,"",g);[...s].forEach(c=>el("span",c.trim(),"",g))};
  if(retenue){el("span","","",g);for(let r=largeur-1;r>=0;r--)retenue(g,r)}
  nombre(a,"");nombre(b,"×");el("span",null,"barre",g);
  const n=lignesPosees(a,b).length;
  for(let l=0;l<n;l++){
    if(l===2)el("span",null,"barre",g);
    el("span",l===1?"+":"","",g);
    for(let r=largeur-1;r>=0;r--)cellule(g,l,r);
  }
  return g;
}
