// Écriture des nombres en français. reforme=true : traits d'union partout (1990).
const UN=["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize","dix-sept","dix-huit","dix-neuf"];
const DIZ={2:"vingt",3:"trente",4:"quarante",5:"cinquante",6:"soixante"};
function sous100(n,fin){
  if(n<20)return UN[n];
  const d=Math.floor(n/10),u=n%10;
  if(n<70)return DIZ[d]+(u===0?"":u===1?" et un":"-"+UN[u]);
  if(n<80)return "soixante"+(n===71?" et onze":"-"+UN[n-60]);
  if(n===80)return "quatre-vingt"+(fin?"s":"");
  return "quatre-vingt-"+UN[n-80];
}
function sous1000(n,fin){
  const c=Math.floor(n/100),r=n%100,m=[];
  if(c)m.push(c===1?"cent":UN[c]+" cent"+(r===0&&fin?"s":""));
  if(r)m.push(sous100(r,fin));
  return m.join(" ");
}
function enLettres(n,reforme){
  if(n===0)return "zéro";
  const mi=Math.floor(n/1000),r=n%1000,m=[];
  if(mi)m.push(mi===1?"mille":sous1000(mi,false)+" mille");
  if(r)m.push(sous1000(r,true));
  const s=m.join(" ");return reforme?s.replace(/ /g,"-"):s;
}
function erreurLettres(saisi,n){
  const juste=enLettres(n),plat=s=>s.replace(/[- ]/g,""),sansS=s=>plat(s).replace(/(vingt|cent|mille)s/g,"$1");
  if(plat(saisi)===plat(juste))return "Les mots sont bons, ce sont les traits d'union.";
  if(sansS(saisi)===sansS(juste))return "Attention au « s » : vingt et cent le prennent quand ils sont multipliés ET à la fin. Mille jamais.";
  return "Regarde bien l'orthographe de chaque mot.";
}
