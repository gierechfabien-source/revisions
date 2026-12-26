// POUR AJOUTER UN JEU OU UNE LEÇON : une ligne ici, et le fichier à côté.
// Modèle : {nom:"Les fractions", fichier:"jeu-fractions.html"},
const LISTE = [
  { matiere:"Orthographe", couleur:"#d5f2c8",
    lecons:[],
    jeux:[ {nom:"Mes dictées (1 à 14)", fichier:"dictee.html"},
           {nom:"Les mots invariables", fichier:"invariables.html"} ] },
  { matiere:"Maths", couleur:"#e8dcff",
    lecons:[ {nom:"La numération", fichier:"lecon-numeration.html"} ],
    jeux:[ {nom:"Écris le nombre", fichier:"jeu-nombres-lettres.html"},
           {nom:"Le tableau des nombres", fichier:"jeu-tableau.html"} ] },
  { matiere:"Anglais", couleur:"#ffd9cc",
    lecons:[],
    jeux:[ {nom:"Les nombres de 0 à 99", fichier:"anglais.html"} ] },
  { matiere:"Histoire", couleur:"#ffe9a8",
    lecons:[ {nom:"Le Moyen Âge", fichier:"lecon-histoire.html"} ],
    jeux:[ {nom:"La frise du temps", fichier:"jeu-frise.html"},
           {nom:"Le château fort", fichier:"jeu-chateau.html"},
           {nom:"Par cœur, dates et seigneurie", fichier:"jeu-histoire.html"} ] },
  { matiere:"Grammaire", couleur:"#cfe8ff",
    lecons:[ {nom:"La phrase, le verbe, le sujet", fichier:"lecon-grammaire.html"} ],
    jeux:[ {nom:"Jeux de grammaire", fichier:"jeu-grammaire.html"} ] }
];
