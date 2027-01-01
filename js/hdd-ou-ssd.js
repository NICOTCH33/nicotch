/* =========================================================
   Nicotch — HDD ou SSD ?
   Conseil selon le disque actuel, le PC, l'usage et la place voulue.
   ========================================================= */
(function () {
  "use strict";
  // Chargement d'une partie, en secondes (PCWorld, 21/02/2025) : [jeu, HDD, SSD]
  var MESURES = [["Marvel Rivals", 67, 8], ["Cyberpunk 2077", 63, 6], ["Warhammer: Vermintide 2", 22, 14]];
  function $(id) { return document.getElementById(id); }

  function calculer() {
    var actuel = $("actuel").value, m2 = $("m2").value, usage = $("usage").value, fichiers = $("fichiers").value, portable = $("pc").value === "portable";
    var titre, texte, classe = "ok", points = [], boutique = true;
    var taille = fichiers === "moyen" ? "2 To" : usage === "bureau" ? "500 Go" : "1 To";
    if (fichiers === "moyen" && usage === "bureau") taille = "1 To";
    var type = m2 === "oui" ? "SSD NVMe" : m2 === "non" ? "SSD SATA 2,5 pouces" : "SSD";
    var gros = fichiers === "gros";

    if (actuel === "sata" || actuel === "nvme") {
      boutique = false; classe = "moyen";
      titre = "Gardez votre SSD";
      if (actuel === "nvme") texte = "Vous avez déjà le type de disque le plus rapide. En changer ne rendra pas votre PC plus vif.";
      else texte = "Passer du SATA au NVMe se sent peu : dans les tests de jeux de TechSpot, l'écart entre SSD est souvent de quelques secondes.";
      if (actuel === "sata" && usage === "creation" && m2 === "oui") {
        boutique = true; titre = "Un SSD NVMe peut valoir le coup"; type = "SSD NVMe"; classe = "ok";
        texte = "Pour copier et monter de grosses vidéos, un NVMe est nettement plus rapide qu'un SATA. Pour le reste, vous verrez peu de différence.";
      }
      points.push('Le PC est lent quand même ? Le problème est ailleurs : <a href="fiche-win-lenteur.html">voir la fiche « PC Windows lent »</a>.');
      points.push("Gardez 10 à 15 % d'espace libre sur le SSD.");
      points.push('Vérifiez sa santé avec CrystalDiskInfo : <a href="fiche-stock-sante-disque.html">la fiche</a>.');
      if (gros) points.push("Pour vos gros fichiers, ajoutez un disque dur " + (portable ? "externe" : "interne ou externe") + " : c'est le moins cher au Go.");
      else if (fichiers === "moyen") points.push("Si vous manquez de place, prenez un SSD plus grand (" + taille + ") pour la place, pas pour la vitesse.");
    } else {
      titre = "Prenez un " + type + " de " + taille;
      texte = actuel === "hdd"
        ? "C'est l'amélioration qui se sent le plus sur un vieux PC : Windows démarre bien plus vite et les logiciels s'ouvrent sans attendre."
        : "Vérifiez d'abord ce que vous avez (c'est expliqué plus bas). Si c'est un disque dur, ce changement se sentira tout de suite. Si c'est déjà un SSD, gardez-le.";
      if (actuel === "?") classe = "moyen";
      if (m2 === "oui") points.push("Votre emplacement accepte le NVMe : prenez-le, il est plus rapide que le SATA.");
      else if (m2 === "non") points.push(portable ? "Il remplace le disque dur 2,5 pouces. Vérifiez que le vôtre se démonte et qu'il fait la bonne épaisseur." : "Il se branche avec un câble SATA et un câble de l'alimentation, comme votre disque actuel.");
      else points.push("NVMe si votre PC a un emplacement M.2 compatible, sinon SATA 2,5 pouces. Les deux changent la vie par rapport à un disque dur.");
      if (gros) points.push(portable ? "Mettez Windows et vos logiciels sur le SSD, et vos gros fichiers sur un disque dur externe." : "Mettez Windows et vos logiciels sur le SSD, et gardez un disque dur pour vos gros fichiers : c'est le moins cher au Go.");
      if (usage === "jeux") points.push("Les jeux chargent plus vite, mais vous n'aurez pas plus d'images par seconde.");
      if (usage === "creation") points.push("Travaillez sur le SSD, puis archivez vos projets terminés sur un disque dur.");
      points.push("Avec moins de 8 Go de RAM, le PC peut rester lent même avec un SSD : regardez la mémoire dans le Gestionnaire des tâches.");
    }
    $("ssd-resultat").innerHTML = '<div class="verdict verdict-' + classe + '"><strong>' + titre + "</strong>" + texte + "</div><ul><li>" + points.join("</li><li>") + "</li></ul>" +
      (boutique ? '<p style="margin-top:16px"><a class="btn btn-rouge" href="bons-plans.html">Voir les SSD que je conseille</a></p><p class="meta-rapport">La page Bons plans contient des liens affiliés.</p>' : "");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var max = Math.max.apply(null, MESURES.map(function (m) { return m[1]; }));
    function barre(nom, s, c) { return '<div class="duel-barre ' + c + '"><span>' + nom + '</span><div><i style="width:' + (s / max * 75) + '%"></i>' + s + " s</div></div>"; }
    $("ssd-mesures").innerHTML = MESURES.map(function (m) { return '<div class="duel"><p>' + window.ND.esc(m[0]) + "</p>" + barre("HDD", m[1], "hdd") + barre("SSD", m[2], "ssd") + "</div>"; }).join("");
    var f = $("ssd-form"); f.addEventListener("input", calculer); f.addEventListener("change", calculer);
    calculer();
  });
})();
