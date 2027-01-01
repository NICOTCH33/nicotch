/* Page « Jeu gratuit du moment » : affiche le jeu offert en ce moment, le prochain rendez-vous et les jeux passés */
(function () {
  "use strict";
  var D = window.ND_JEUX_GRATUITS; if (!D) return;
  var LIEN = "https://store.epicgames.com/fr/free-games";
  var maintenant = new Date();
  function txt(s) { var e = document.createElement("span"); e.textContent = s; return e.innerHTML; }
  function date(iso) {
    return new Date(iso).toLocaleString("fr-FR", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });
  }
  var actuels = D.jeux.filter(function (j) { return new Date(j.debut) <= maintenant && maintenant <= new Date(j.fin); });
  var passes = D.jeux.filter(function (j) { return new Date(j.fin) < maintenant; });
  var zone = document.getElementById("jeu-actuel");
  if (actuels.length) {
    zone.innerHTML = actuels.map(function (j) {
      return '<div class="carte carte-rouge" style="margin-bottom:16px"><p class="surtitre">🎁 GRATUIT EN CE MOMENT</p>' +
        '<h2 style="margin:0 0 8px">' + txt(j.titre) + '</h2><p>' + txt(j.resume || "") + '</p>' +
        '<p><strong>⏰ Gratuit jusqu\'au ' + date(j.fin) + '</strong> (heure de Paris). Une fois récupéré, il reste dans ta bibliothèque pour toujours.</p>' +
        '<a class="btn btn-rouge" href="' + LIEN + '" target="_blank" rel="noopener">Récupérer le jeu sur Epic Games</a></div>';
    }).join("");
  } else {
    zone.innerHTML = '<div class="carte carte-bleue"><p class="surtitre">⏳ ENTRE DEUX JEUX</p><h2 style="margin:0 0 8px">Le prochain jeu arrive bientôt</h2>' +
      '<p>Epic renouvelle ses jeux gratuits le jeudi à 17 h (heure de Paris). Le jeu en cours est toujours affiché sur leur page.</p>' +
      '<a class="btn btn-bleu" href="' + LIEN + '" target="_blank" rel="noopener">Voir la page Epic Games</a></div>';
  }
  var p = document.getElementById("jeu-prochain");
  if (D.prochain && new Date(D.prochain) > maintenant) p.innerHTML = "🔔 Prochain jeu gratuit le <strong>" + date(D.prochain) + "</strong>.";
  else p.hidden = true;
  var l = document.getElementById("jeux-passes");
  if (passes.length) l.innerHTML = '<h2>Déjà offerts (trop tard 😢)</h2><ul>' + passes.map(function (j) {
    return "<li><strong>" + txt(j.titre) + "</strong> : jusqu'au " + date(j.fin) + "</li>"; }).join("") + "</ul>";
  document.getElementById("jeu-maj").textContent = "Mis à jour le " + D.maj + ".";
})();
