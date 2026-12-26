// Les verbes du CM1 : présent, imparfait, futur, passé composé.
const TEMPS={present:"Présent",imparfait:"Imparfait",futur:"Futur",compose:"Passé composé"};
const PRONOMS=["je","tu","il","elle","nous","vous","ils","elles"];
const PERS=[0,1,2,2,3,4,5,5]; // pronom -> ligne de conjugaison
const FIN={un:["e","es","e","ons","ez","ent"],deux:["is","is","it","issons","issez","issent"],
  imparfait:["ais","ais","ait","ions","iez","aient"],futur:["ai","as","a","ons","ez","ont"]};
const liste=s=>s.split(" ");
function premier(inf,groupe){
  const r=inf.slice(0,-2),doux=i=>/^[ao]/.test(FIN.imparfait[i]); // manger, lancer
  const adoucit=inf.endsWith("ger")?r+"e":inf.endsWith("cer")?r.slice(0,-1)+"ç":r;
  const present=FIN.un.map(f=>(f==="ons"?adoucit:r)+f);
  return {inf,groupe,aux:"avoir",pp:r+"é",present,imparfait:FIN.imparfait.map((f,i)=>(doux(i)?adoucit:r)+f),futur:FIN.futur.map(f=>inf+f)};
}
function deuxieme(inf){
  const r=inf.slice(0,-2);
  return {inf,groupe:2,aux:"avoir",pp:r+"i",present:FIN.deux.map(f=>r+f),imparfait:FIN.imparfait.map(f=>r+"iss"+f),futur:FIN.futur.map(f=>inf+f)};
}
function irregulier(inf,present,radImp,radFut,pp,aux){
  return {inf,groupe:3,aux:aux||"avoir",pp,present:liste(present),imparfait:FIN.imparfait.map(f=>radImp+f),futur:FIN.futur.map(f=>radFut+f)};
}
const VERBES=[
  irregulier("être","suis es est sommes êtes sont","ét","ser","été"),
  irregulier("avoir","ai as a avons avez ont","av","aur","eu"),
  ...["chanter","jouer","regarder","aimer","danser","parler","manger","lancer"].map(v=>premier(v,1)),
  ...["finir","choisir","grandir","remplir"].map(deuxieme),
  irregulier("aller","vais vas va allons allez vont","all","ir","allé","être"),
  irregulier("faire","fais fais fait faisons faites font","fais","fer","fait"),
  irregulier("dire","dis dis dit disons dites disent","dis","dir","dit"),
  irregulier("venir","viens viens vient venons venez viennent","ven","viendr","venu","être"),
  irregulier("pouvoir","peux peux peut pouvons pouvez peuvent","pouv","pourr","pu"),
  irregulier("voir","vois vois voit voyons voyez voient","voy","verr","vu"),
  irregulier("vouloir","veux veux veut voulons voulez veulent","voul","voudr","voulu"),
  irregulier("prendre","prends prends prend prenons prenez prennent","pren","prendr","pris")
];
const verbe=inf=>VERBES.find(v=>v.inf===inf);
// Toutes les réponses justes pour un verbe, un temps et un pronom (la 1re est celle affichée)
function formes(v,temps,i){
  const n=PERS[i];
  if(temps!=="compose")return [v[temps][n]];
  const aux=verbe(v.aux).present[n];
  if(v.aux==="avoir")return [aux+" "+v.pp];
  const f=v.pp,fe=f+"e",s=f+"s",fs=f+"es"; // avec être, le participe s'accorde
  const accords={je:[f,fe],tu:[f,fe],il:[f],elle:[fe],nous:[s,fs],vous:[s,fs,f,fe],ils:[s],elles:[fs]}[PRONOMS[i]];
  return accords.map(p=>aux+" "+p);
}
const pronom=(i,forme)=>i===0&&/^[aàâeéèêiîouh]/.test(forme)?"j’":PRONOMS[i]+" ";
