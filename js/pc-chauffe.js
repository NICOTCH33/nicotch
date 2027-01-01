/* =========================================================
   Nicotch — Mon PC chauffe-t-il trop ?
   Chaque modèle : [nom, limite en °C, valeur prudente ?]
   Limites lues le 31/12/2026 sur les fiches Intel, AMD et Nvidia.
   « prudente » = pas de chiffre officiel unique, on prend une valeur basse.
   ========================================================= */
(function () {
  "use strict";
  var CPU = [
    ["Je ne sais pas", 95, true],
    ["AMD Ryzen 9000", 95],
    ["AMD Ryzen 7000 (sans X3D)", 95],
    ["AMD Ryzen 7000 X3D (7800X3D…)", 89],
    ["AMD Ryzen 5 5600X", 95],
    ["AMD Ryzen 7 5800X3D", 90],
    ["AMD Ryzen 5000 (autre modèle)", 90, true],
    ["AMD Ryzen plus ancien", 90, true],
    ["Intel Core Ultra 200S (245K, 265K…)", 105],
    ["Intel Core 14e génération (14600K…)", 100],
    ["Intel Core 9e génération (9700K…)", 100],
    ["Intel Core, autre génération", 100, true]
  ];
  var GPU = [
    ["Je ne sais pas", 88, true],
    ["RTX 5090", 90], ["RTX 5080 / 5070 Ti", 88], ["RTX 5070", 85], ["RTX 5060 Ti / 5050", 87], ["RTX 5060", 89],
    ["RTX 40 (toutes)", 90],
    ["RTX 30 (sauf 3090 Ti)", 93], ["RTX 3090 Ti", 92],
    ["RTX 20 (88 ou 89 °C)", 88],
    ["GTX 16 (90 à 95 °C)", 90],
    ["GTX 10 et plus ancienne", 88, true],
    ["AMD Radeon RX 6000 / 7000 / 9000", 95, true],
    ["AMD Radeon plus ancienne", 90, true]
  ];
  var AMD_POINT_CHAUD = 12; // position de « Radeon RX 6000 / 7000 / 9000 » dans la liste
  var LIMITE_POINT_CHAUD = 110;

  function $(id) { return document.getElementById(id); }
  function options(liste) {
    return liste.map(function (m, i) { return '<option value="' + i + '">' + window.ND.esc(m[0]) + "</option>"; }).join("");
  }
  // null = case vide ; NaN = valeur impossible
  function lire(id, max) {
    var t = $(id).value.trim();
    if ($(id).validity.badInput) return NaN;
    if (t === "") return null;
    var v = Number(t);
    return v >= 10 && v <= max ? v : NaN;
  }
  // Seuils : jusqu'à « ok » tout va bien, à partir de « chaud » c'est trop
  function seuils(type, limite) {
    if (type === "cpu-repos") return { ok: 50, chaud: 65 };
    if (type === "gpu-repos") return { ok: 55, chaud: 70 };
    if (type === "cpu-jeu") return { ok: Math.min(85, limite - 10), chaud: limite - 4 };
    if (type === "gpu-hot") return { ok: 95, chaud: 106 };
    return { ok: Math.min(85, limite - 8), chaud: limite - 3 };
  }
  function pos(t) { return Math.max(0, Math.min(100, (t - 20) / 95 * 100)); }

  function calculer() {
    var cpu = CPU[$("cpu").value], gpu = GPU[$("gpu").value];
    var amd = Number($("gpu").value) === AMD_POINT_CHAUD;
    $("zone-hotspot").hidden = !amd;
    var champs = [
      { id: "cpu-repos", nom: "Processeur au repos" }, { id: "cpu-jeu", nom: "Processeur en jeu", m: cpu },
      { id: "gpu-repos", nom: "Carte graphique au repos" }, { id: "gpu-jeu", nom: "Carte graphique en jeu", m: gpu }
    ];
    if (amd) champs.push({ id: "gpu-hot", nom: "Point chaud en jeu", m: ["", LIMITE_POINT_CHAUD], max: 125 });

    var faux = [], etat = {}, val = {}, html = "", pire = 0, n = 0;
    champs.forEach(function (c) {
      var v = lire(c.id, c.max || 120);
      if (v === null) return;
      if (isNaN(v)) { faux.push(c.nom.toLowerCase()); return; }
      n++; val[c.id] = v;
      var s = seuils(c.id, c.m ? c.m[1] : 0);
      var e = v <= s.ok ? 0 : v < s.chaud ? 1 : 2;
      etat[c.id] = e; pire = Math.max(pire, e);
      var a = pos(s.ok), b = pos(s.chaud);
      html += '<div class="mesure"><div class="mesure-ligne"><span>' + c.nom + " : " + v + ' °C</span><span class="' + ["ok", "moyen", "chaud"][e] + '">' +
        ["✅ Normal", "⚠️ Un peu chaud", "🔥 Trop chaud"][e] + '</span></div><div class="thermo" aria-hidden="true"><i style="width:' + a + '%"></i><i style="width:' + (b - a) + '%"></i><i style="width:' + (100 - b) + '%"></i><b style="left:' + pos(v) + '%"></b></div><small>Normal jusqu\'à ' + s.ok + " °C, trop chaud à partir de " + s.chaud + " °C" +
        (c.m ? ". Limite " + (c.m[2] ? "retenue (valeur prudente)" : "du fabricant") + " : " + c.m[1] + " °C" : "") + ".</small></div>";
    });
    var alerte = faux.length ? '<div class="bandeau-alerte"><strong>Chiffre à vérifier :</strong> ' + faux.join(", ") + ". Entrez une température en °C, entre 10 et 120.</div>" : "";
    ["cpu", "gpu"].forEach(function (p) {
      if (val[p + "-repos"] > val[p + "-jeu"]) alerte += '<div class="bandeau-alerte"><strong>Valeurs inversées ?</strong> ' + (p === "cpu" ? "Le processeur" : "La carte graphique") + " est plus chaud" + (p === "gpu" ? "e" : "") + " au repos qu'en jeu.</div>";
    });
    var coupe = $("coupe").checked;
    if (!n) {
      $("temp-resultat").innerHTML = alerte + "<h2>Votre résultat s'affichera ici</h2><p>Entrez au moins une température. Pas encore relevée ? Les 4 étapes sont juste en dessous.</p>" +
        (coupe ? '<p>Un PC qui se coupe en jeu peut chauffer, mais aussi manquer de puissance : <a href="fiche-pc-redemarre.html">voir la fiche « PC qui redémarre tout seul »</a>.</p>' : "");
      return;
    }

    var enJeu = val["cpu-jeu"] !== undefined || val["gpu-jeu"] !== undefined || val["gpu-hot"] !== undefined;
    var titre = ["Tout est normal", "Un peu chaud, à surveiller", "Oui, il chauffe trop"][pire];
    var texte = [
      enJeu ? "Vos températures sont bonnes. Rien à changer." : "C'est bon au repos. Relevez aussi les températures en jeu : c'est là qu'un PC chauffe vraiment.",
      "Pas de danger immédiat, mais il reste peu de marge, surtout en été. Un bon nettoyage suffit souvent.",
      "Votre PC est trop près de sa limite, ou trop chaud pour un PC au repos. Suivez les étapes dans l'ordre."
    ][pire];
    var faire = [];
    if (pire > 0) {
      if (etat["cpu-repos"] || etat["gpu-repos"]) faire.push("Au repos, ouvrez le Gestionnaire des tâches (Ctrl + Maj + Échap) : un logiciel fait peut-être travailler le PC en cachette.");
      faire.push('Dépoussiérez les ventilateurs, les filtres et les radiateurs, PC éteint et débranché : <a href="fiche-temp-depoussierage.html">la fiche pas à pas</a>.');
      if ($("portable").checked) faire.push("Posez le portable sur une surface dure et plate, jamais sur un lit ou un canapé : les entrées d'air sont souvent dessous.");
      else faire.push("Laissez de l'air autour du boîtier et vérifiez que les ventilateurs soufflent dans le bon sens : entrée devant, sortie derrière et en haut.");
      faire.push("Vérifiez que tous les ventilateurs tournent en jeu.");
      if (etat["cpu-repos"] === 2) faire.push("Processeur très chaud au repos : contrôlez la fixation du ventirad ou la pompe du watercooling.");
      if (etat["cpu-repos"] || etat["cpu-jeu"]) faire.push("Toujours trop chaud après nettoyage ? La pâte thermique du processeur est peut-être à refaire.");
      if (etat["gpu-jeu"] || etat["gpu-hot"]) faire.push("Pour la carte graphique, limitez les images par seconde à la fréquence de votre écran : elle travaille moins et chauffe moins.");
    }
    var extra = "";
    if (coupe) extra += '<div class="bandeau-alerte"><strong>Il se coupe en jeu :</strong> ' +
      (pire === 2 ? "la chaleur est une piste sérieuse. Si ça continue une fois le PC refroidi, vérifiez l'alimentation : "
        : enJeu ? "avec ces températures, la chaleur n'est sans doute pas la coupable. Regardez plutôt l'alimentation : "
        : "relevez les températures en jeu pour savoir si c'est la chaleur. Autre piste, l'alimentation : ") +
      '<a href="fiche-pc-redemarre.html">voir la fiche</a>.</div>';
    if ($("portable").checked) extra += '<p class="meta-rapport">Un portable chauffe plus qu\'un PC fixe, car tout est serré. Son fabricant peut aussi régler une limite différente de celle affichée ici.</p>';

    $("temp-resultat").innerHTML = alerte + '<div class="verdict verdict-' + ["ok", "moyen", "chaud"][pire] + '"><strong>' + titre + "</strong>" + texte + "</div>" + html +
      (faire.length ? "<h3>🔧 Quoi faire, dans l'ordre</h3><ol><li>" + faire.join("</li><li>") + "</li></ol>" : "") + extra +
      (pire === 2 ? '<p style="margin-top:16px"><a class="btn btn-rouge" href="diagnostic.html?type=pc&amp;probleme=pc-chauffe">Lancer le diagnostic complet</a></p>' : "");
  }

  function limites(liste) {
    return liste.slice(1).map(function (m) { return "<li><span>" + window.ND.esc(m[0]) + "</span><span>" + m[1] + " °C" + (m[2] ? " *" : "") + "</span></li>"; }).join("");
  }
  document.addEventListener("DOMContentLoaded", function () {
    $("cpu").innerHTML = options(CPU); $("gpu").innerHTML = options(GPU);
    $("limites-cpu").innerHTML = limites(CPU); $("limites-gpu").innerHTML = limites(GPU);
    $("limites-gpu").insertAdjacentHTML("afterend", '<p class="meta-rapport">* Valeur prudente, sans chiffre officiel unique. Sur les Radeon récentes, AMD accepte jusqu\'à 110 °C, mais au « point chaud » seulement.</p>');
    $("limites-cpu").insertAdjacentHTML("afterend", '<p class="meta-rapport">* Valeur prudente : vérifiez la fiche de votre modèle.</p>');
    var f = $("temp-form"); f.addEventListener("input", calculer); f.addEventListener("change", calculer);
    calculer();
  });
})();
