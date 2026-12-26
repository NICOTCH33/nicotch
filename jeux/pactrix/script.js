// ZOZO'S PACTRIX : le comportement de la page.
// Quatre petites choses : colorer le titre, choisir son Zozo, animer la poursuite, lancer le teaser.

// ---------- Les données ----------
// Pour ajouter un Zozo : une image dans images/tetes, puis une ligne ici.
const ZOZOS = [
  { image: "audrey",  nom: "Audrey",  cri: "Coupable !" },
  { image: "cedric",  nom: "Cédric",  cri: "Danse !" },
  { image: "greg",    nom: "Greg",    cri: "I love you !" },
  { image: "nicotch", nom: "Nicotch", cri: "Reboot !" },
  { image: "seb1",    nom: "Seb",     cri: "Pleins gaz !" },
  { image: "seb2",    nom: "Seb-B",   cri: "Au millimètre !" },
  { image: "seb3",    nom: "Seb-Che", cri: "Ça va tailler !" },
  { image: "virgil",  nom: "Virgil",  cri: "Non conforme !" },
];
// Les 7 couleurs des blocs du jeu
const COULEURS = ["#ffe600", "#2bff88", "#ff9100", "#00e5ff", "#ff6b88", "#d27bff", "#6ea2ff"];

// Raccourci : $("cri") va chercher l'élément qui a id="cri" dans index.html
const $ = (id) => document.getElementById(id);
const adresse = (zozo) => `images/tetes/${zozo.image}.png`;


// ---------- 1. Le titre en couleurs ----------
let numero = 0;
for (const mot of document.querySelectorAll(".mot")) {
  const lettres = [...mot.textContent];
  mot.textContent = "";
  for (const lettre of lettres) {
    const i = document.createElement("i");
    i.textContent = lettre;
    i.style.color = COULEURS[numero % COULEURS.length]; // % : après la 7e, on revient à la 1re
    mot.append(i);
    numero++;
  }
}


// ---------- 2. Choisir son Zozo ----------
ZOZOS.forEach((zozo, i) => {
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.title = zozo.nom;
  bouton.style.setProperty("--couleur", COULEURS[(i + 3) % COULEURS.length]);
  bouton.innerHTML = `<img src="${adresse(zozo)}" alt="${zozo.nom}" width="192" height="192">`;
  bouton.addEventListener("click", () => choisir(zozo));
  $("choix").append(bouton);
});

function choisir(zozo) {
  $("grande-tete").src = adresse(zozo);
  $("grande-tete").alt = zozo.nom;
  $("cri").textContent = `${zozo.nom} : « ${zozo.cri} »`;

  // On allume le bon bouton et on éteint les autres
  [...$("choix").children].forEach((bouton, i) => {
    bouton.setAttribute("aria-pressed", ZOZOS[i] === zozo);
  });

  // Les fantômes : 4 autres Zozo's tirés au sort, comme dans le jeu
  const autres = ZOZOS.filter((z) => z !== zozo)
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);

  $("troupe").innerHTML =
    `<div class="glouton"><img src="${adresse(zozo)}" alt=""></div>` +
    autres.map((z) => `<div><svg><use href="#fantome"/></svg><img src="${adresse(z)}" alt=""></div>`).join("");
}


// ---------- 3. La poursuite ----------
// Même idée que _process(delta) dans Godot : on calcule la position à chaque image.
const VITESSE = 150; // en pixels par seconde : essaie 400 !
let x = 60;          // position du Zozo
let avant = null;    // heure de l'image précédente

function placer() {
  $("troupe").style.transform = `translateX(${x}px)`;
  // On cache les gommes déjà mangées : tout ce qui est à gauche de sa bouche
  $("gommes").style.clipPath = `inset(0 0 0 ${Math.max(0, x + 60)}px)`;
}

function image(maintenant) {
  const delta = avant === null ? 0 : Math.min((maintenant - avant) / 1000, 0.1);
  avant = maintenant;
  x += VITESSE * delta;
  if (x > innerWidth + 20) x = -$("troupe").offsetWidth; // sorti à droite : il revient à gauche
  placer();
  requestAnimationFrame(image); // "rappelle-moi à la prochaine image"
}

choisir(ZOZOS[3]); // Nicotch au départ
placer();
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(image);

// ---------- 4. Le bouton Lecture du teaser ----------
$("lecture").addEventListener("click", () => $("video").play());
$("video").addEventListener("play", () => { $("lecture").hidden = true; });   // il disparaît pendant la vidéo
$("video").addEventListener("ended", () => { $("lecture").hidden = false; }); // et revient à la fin
