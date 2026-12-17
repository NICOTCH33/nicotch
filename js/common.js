/* =========================================================
   Nicotch — éléments communs à toutes les pages
   (en-tête, menu mobile, pied de page, petites fonctions utiles)
   Pour modifier le menu ou le pied de page : c'est ici, une seule fois.
   ========================================================= */
(function () {
  "use strict";

  // pages : liste des pages sur lesquelles ce lien apparaît comme « actif »
  var MENU = [
    { href: "./", label: "Accueil", pages: ["index.html"] },
    { href: "reparation.html", label: "Diagnostic & Réparation", pages: ["reparation.html", "diagnostic.html"] },
    { href: "fiches.html", label: "Fiches de dépannage", pages: ["fiches.html", "shorts.html"] },
    { href: "outils.html", label: "Boîte à outils", pages: ["outils.html", "alimentation.html", "bips.html", "config-pc.html", "telechargements.html"] },
    { href: "linux.html", label: "Linux", pages: ["linux.html"] },
    { href: "jeux.html", label: "Rétro Games", pages: ["jeux.html", "jouer.html"] },
    { href: "contact.html", label: "Contact", pages: ["contact.html"] }
  ];

  function pageCourante() {
    var chemin = location.pathname.split("/").pop() || "index.html";
    if (chemin.indexOf(".") === -1) chemin += ".html"; // Netlify « jolies URL »
    var type = new URLSearchParams(location.search).get("type");
    return { page: chemin, type: type };
  }

  function construireEntete() {
    var cible = document.getElementById("entete");
    if (!cible) return;
    var pc = pageCourante();
    var liens = MENU.map(function (m) {
      var actif = m.pages.indexOf(pc.page) !== -1 || (m.href === "fiches.html" && pc.page.indexOf("fiche-") === 0);
      return '<li><a href="' + m.href + '"' + (actif ? ' aria-current="page"' : "") + ">" + m.label + "</a></li>";
    }).join("");

    cible.className = "entete";
    // Logo « Nicotch » (fond transparent, proportions conservées : 3,35 pour 1)
    cible.innerHTML =
      '<div class="conteneur">' +
        '<a class="marque" href="./" title="Accueil Nicotch">' +
          '<picture><source type="image/webp" srcset="assets/logos/nicotch-400.webp 400w, assets/logos/nicotch-800.webp 800w" sizes="(max-width: 1199px) 170px, 230px">' +
          '<img class="logo-nicotch" src="assets/logos/nicotch-400.png" srcset="assets/logos/nicotch-400.png 400w, assets/logos/nicotch-800.png 800w" sizes="(max-width: 1199px) 170px, 230px" width="230" height="69" alt="Nicotch – accueil"></picture>' +
        "</a>" +
        '<button class="nav-bouton" type="button" aria-expanded="false" aria-controls="nav-principale" aria-label="Ouvrir le menu">☰ Menu</button>' +
        '<nav class="nav" id="nav-principale" aria-label="Menu principal"><ul>' + liens +
          '<li><a class="nav-cta" href="reparation.html#choisir">Lancer un diagnostic</a></li>' +
        "</ul></nav>" +
      "</div>";

    var bouton = cible.querySelector(".nav-bouton");
    var nav = cible.querySelector(".nav");
    function fermer() {
      nav.classList.remove("ouvert");
      bouton.setAttribute("aria-expanded", "false");
      bouton.textContent = "☰ Menu";
      bouton.setAttribute("aria-label", "Ouvrir le menu");
    }
    bouton.addEventListener("click", function () {
      var ouvert = nav.classList.toggle("ouvert");
      bouton.setAttribute("aria-expanded", ouvert ? "true" : "false");
      bouton.textContent = ouvert ? "✕ Fermer" : "☰ Menu";
      bouton.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
      if (ouvert) { var premier = nav.querySelector("a"); if (premier) premier.focus(); }
    });
    // Fermeture après sélection d'un lien et avec la touche Échap
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) fermer(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("ouvert")) { fermer(); bouton.focus(); }
    });
  }

  function construirePied() {
    var cible = document.getElementById("pied");
    if (!cible) return;
    cible.className = "pied";
    cible.innerHTML =
      '<div class="conteneur">' +
        '<div class="grille-pied">' +
          "<div>" +
            '<div class="pied-marque"><img src="assets/logos/nicotch-400.webp" width="180" height="54" alt="Nicotch" loading="lazy"></div>' +
            "<p>Diagnostic gratuit des pannes de PC et de consoles, et petits jeux rétro à découvrir. Les diagnostics indiquent des <strong>causes possibles</strong>, jamais un résultat certain.</p>" +
            '<div class="pied-reseaux"><span>Suis Nicotch :</span>' +
              '<a class="btn-reseau btn-instagram" href="https://www.instagram.com/nicotch.fr" target="_blank" rel="me noopener" aria-label="Nicotch sur Instagram">' +
                '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.1" class="plein"/></svg>Instagram</a>' +
              '<a class="btn-reseau btn-facebook" href="https://www.facebook.com/nicotch.fr" target="_blank" rel="me noopener" aria-label="Nicotch sur Facebook">' +
                '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-7.5h2.6l.4-3H14V8.6c0-.9.3-1.5 1.6-1.5H17V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8.3v3H11V21" class="plein"/></svg>Facebook</a>' +
              '<a class="btn-reseau btn-youtube" href="https://www.youtube.com/@nicotch_fr" target="_blank" rel="me noopener" aria-label="Nicotch sur YouTube">' +
                '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9v6l5-3z" class="plein"/></svg>YouTube</a>' +
            "</div>" +
          "</div>" +
          "<div><h2>Diagnostic & Réparation</h2><ul>" +
            '<li><a href="diagnostic.html?type=pc">Diagnostic PC</a></li>' +
            '<li><a href="diagnostic.html?type=console">Diagnostic console</a></li>' +
            '<li><a href="bips.html">Décodeur de bips BIOS</a></li>' +
            '<li><a href="fiches.html">Fiches de dépannage</a></li>' +
            '<li><a href="shorts.html">Vu en Short</a></li>' +
            '<li><a href="historique.html">Historique local</a></li>' +
          "</ul></div>" +
          "<div><h2>Outils, jeux et infos</h2><ul>" +
            '<li><a href="outils.html">Boîte à outils</a></li>' +
            '<li><a href="alimentation.html">Calculateur d\'alimentation</a></li>' +
            '<li><a href="config-pc.html">Config PC</a></li>' +
            '<li><a href="telechargements.html">Téléchargements</a></li>' +
            '<li><a href="linux.html">Linux</a></li>' +
            '<li><a href="bons-plans.html">Bons plans</a></li>' +
            '<li><a href="jeux.html">Nicotch Rétro Games</a></li>' +
            '<li><a href="a-propos.html">À propos et sécurité</a></li>' +
            '<li><a href="a-propos.html#confidentialite">Confidentialité</a></li>' +
            '<li><a href="a-propos.html#avertissement">Avertissement</a></li>' +
            '<li><a href="contact.html">Contact</a></li>' +
            '<li><a href="mentions-legales.html">Mentions légales</a></li>' +
          "</ul></div>" +
        "</div>" +
        '<div class="pied-partenaire"><span>Partenaire</span>' +
          '<a href="https://alarian-solutions.fr/" target="_blank" rel="noopener" title="Alarian Solutions"><img src="assets/logos/alarian-blanc-400.webp" width="150" height="78" alt="Alarian Solutions – Responsable Administratif Opérationnel" loading="lazy"></a>' +
        "</div>" +
        '<div class="pied-bas"><span>© <span id="annee"></span> Nicotch. Aucun compte, aucun cookie.</span>' +
        "<span>En cas de doute ou de risque électrique, faites appel à un professionnel.</span></div>" +
      "</div>";
    var annee = document.getElementById("annee");
    if (annee) annee.textContent = new Date().getFullYear();

    // Compteur de visites rétro (chiffres fournis par GoatCounter).
    // Il reste caché tant que GoatCounter ne répond pas (option non activée, bloqueur de pub…).
    var zone = cible.querySelector(".pied-bas");
    if (zone && window.fetch) {
      var compteur = document.createElement("p");
      compteur.className = "compteur-retro cache";
      compteur.setAttribute("aria-live", "polite");
      zone.insertAdjacentElement("beforebegin", compteur);
      fetch("https://nicotch.goatcounter.com/counter/TOTAL.json")
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (d) {
          var n = String(d.count || "").replace(/\D/g, "");
          if (!n) return;
          var chiffres = ("000000" + n).slice(-Math.max(6, n.length));
          // Effet « compteur kilométrique » : chaque chiffre est un rouleau 0-9 (deux tours)
          var rouleau = "";
          for (var k = 0; k < 20; k++) rouleau += "<span>" + (k % 10) + "</span>";
          compteur.innerHTML = '<span class="compteur-titre">🕹️ VISITEURS</span> ' +
            chiffres.split("").map(function (c) {
              return '<span class="compteur-chiffre" data-chiffre="' + c + '"><span class="compteur-rouleau" aria-hidden="true">' + rouleau + "</span></span>";
            }).join("");
          compteur.setAttribute("aria-label", Number(n).toLocaleString("fr-FR") + " visites");
          compteur.classList.remove("cache");
          lancerCompteur(compteur);
        })
        .catch(function () { /* compteur indisponible : on n'affiche rien */ });
    }
  }

  /* ---------- Fonctions partagées ---------- */
  var ND = window.ND = window.ND || {};

  // Échappe le texte pour l'insérer sans risque dans le HTML
  ND.esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  // Stockage du navigateur (localStorage) protégé contre les erreurs
  // (navigation privée, stockage bloqué…) : le site fonctionne même sans.
  ND.stock = {
    lire: function (cle, defaut) {
      try { var v = localStorage.getItem(cle); return v ? JSON.parse(v) : defaut; }
      catch (e) { return defaut; }
    },
    ecrire: function (cle, valeur) {
      try { localStorage.setItem(cle, JSON.stringify(valeur)); return true; }
      catch (e) { return false; }
    },
    supprimer: function (cle) {
      try { localStorage.removeItem(cle); return true; } catch (e) { return false; }
    }
  };

  /* ---------- Événement promo (Black Friday…) ----------
     S'affiche tout seul entre les dates debut et fin (incluses),
     sur l'accueil (ruban sur la carte Bons plans) et sur la page Bons plans.
     Pour le prochain événement : changer nom, emoji, debut et fin. */
  ND.EVENEMENT = { nom: "Black Friday Week", emoji: "🔥", debut: "2026-11-19", fin: "2026-11-30",
                   texte: "du 19 au 30 novembre" };
  ND.aujourdhui = function () {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  // Petit texte qui change selon le jour (jour J, derniers jours, Cyber Monday)
  ND.etapeEvenement = function () {
    var j = ND.aujourdhui();
    if (j === "2026-11-27") return { court: "🔥 Black Friday : c'est aujourd'hui !", long: "<strong>🔥 C'est le jour J : Black Friday aujourd'hui !</strong>" };
    if (j === "2026-11-30") return { court: "⚡ Cyber Monday : dernier jour", long: "<strong>⚡ Cyber Monday : dernier jour des promos !</strong>" };
    var fin = new Date(ND.EVENEMENT.fin + "T00:00:00"), auj = new Date(j + "T00:00:00");
    var n = Math.round((fin - auj) / 86400000) + 1;
    if (j > "2026-11-27" && n > 1) return { court: "⏳ Black Friday : plus que " + n + " jours", long: "<strong>⏳ Plus que " + n + " jours de promos</strong> (jusqu'au Cyber Monday, lundi 30)." };
    return null;
  };
  ND.evenementActif = function () {
    var e = ND.EVENEMENT, j = ND.aujourdhui();
    return !!(e && j >= e.debut && j <= e.fin);
  };

  ND.NIVEAUX = { 1: "Facile", 2: "Intermédiaire", 3: "Avancé" };

  /* ---------- Shorts YouTube (vignette légère, sans lecteur ni cookie : le clic ouvre YouTube) ----------
     Pour ajouter un Short : une ligne ici + sa vignette assets/shorts/<cle>.webp (360 × 640).
       yt    : identifiant YouTube (la fin de l'adresse youtube.com/shorts/XXXX). Vide = lien vers la chaîne.
       date  : jour de publication "AAAA-MM-JJ" : le Short n'apparaît sur le site qu'à partir de ce jour.
       fiche : la page du site qui donne le guide complet. */
  ND.SHORTS = {
    "144hz":          { yt: "4HO9YCP5t_M", date: "2026-11-01", titre: "Ton écran 144 Hz tourne peut-être à 60 Hz", fiche: "fiche-perf-ecran-144hz.html" },
    "chauffe":        { yt: "89yxLlYIa5w", date: "2026-11-01", titre: "Ton PC chauffe ? 3 signes qui ne trompent pas", fiche: "fiche-temp-depoussierage.html" },
    "bips":           { yt: "Ih_jka8Zj9I", date: "2026-11-01", titre: "Ton PC bipe au démarrage ? Voici ce que ça veut dire", fiche: "bips.html" },
    "alim":           { yt: "wUb1OGKmsvk", date: "2026-11-01", titre: "Quelle alim pour ta carte graphique ?", fiche: "alimentation.html" },
    "logiciels":      { yt: "DTJPeLcG-rw", date: "2026-11-01", titre: "5 logiciels gratuits pour ton PC", fiche: "telechargements.html" },
    "ssd-pilotes":    { yt: "", date: "2026-11-26", titre: "Ton pilote graphique use ton SSD ?", fiche: "fiche-stock-pilote-ecritures.html" },
    "pc-rame":        { yt: "", date: "2026-12-03", titre: "Ton PC rame ? Trouve le coupable en 10 s", fiche: "fiche-win-lenteur.html" },
    "stockage":       { yt: "", date: "2026-12-06", titre: "Disque plein ? Libère des Go en 30 secondes", fiche: "fiche-win-disque-plein.html" },
    "windows-update": { yt: "", date: "2026-12-08", titre: "Ton PC est-il vraiment à jour ?", fiche: "fiche-win-mises-a-jour.html" },
    "crystaldiskinfo":{ yt: "", date: "2026-12-10", titre: "Ton disque va-t-il lâcher ? Vérifie gratuitement", fiche: "fiche-stock-sante-disque.html" },
    "effets-visuels": { yt: "", date: "2026-12-13", titre: "Windows plus réactif en 1 réglage", fiche: "fiche-perf-effets-visuels.html" },
    "pc-allume":      { yt: "", date: "2026-12-20", titre: "Ton PC ne s'allume plus ? 3 vérifs avant de paniquer", fiche: "fiche-pc-pas-de-courant.html" },
    "aucun-signal":   { yt: "", date: "2026-12-22", titre: "Écran noir « Aucun signal » ? 3 causes fréquentes", fiche: "fiche-ecran-pas-de-signal.html" },
    "manette-derive": { yt: "", date: "2026-12-24", titre: "Ta manette dérive ? 3 choses à tester", fiche: "fiche-co-manette-derive.html" },
    "console-eteint": { yt: "", date: "2026-12-27", titre: "Ta PS5 ou Xbox s'éteint toute seule ?", fiche: "fiche-co-surchauffe.html" },
    "ram-expo":       { yt: "", date: "2026-12-29", titre: "Ta RAM tourne moins vite que prévu ?", fiche: "fiche-perf-ram-expo.html" },
    "pc-redemarre":   { yt: "", date: "2026-12-31", titre: "Ton PC redémarre tout seul ? Trouve le coupable", fiche: "fiche-pc-redemarre.html" },
    "mode-alim":      { yt: "", date: "2027-01-03", titre: "Windows bride ton PC ? Le réglage caché #2", fiche: "fiche-perf-mode-alimentation.html" },
    "winget":         { yt: "", date: "2027-01-05", titre: "Mets à jour TOUS tes logiciels en 1 commande", fiche: "fiche-win-winget.html" },
    "applis-cachees": { yt: "", date: "2027-01-07", titre: "Des applis tournent en cachette sur ton PC ?", fiche: "fiche-perf-applis-demarrage.html" }
  };
  ND.CHAINE_SHORTS = "https://www.youtube.com/@nicotch_fr/shorts";
  // Shorts déjà publiés, du plus récent au plus ancien
  ND.shortsPublies = function () {
    var j = ND.aujourdhui();
    return Object.keys(ND.SHORTS).filter(function (k) { return ND.SHORTS[k].date <= j; })
      .sort(function (a, b) { return ND.SHORTS[b].date.localeCompare(ND.SHORTS[a].date); });
  };
  ND.htmlShort = function (slug, style) {
    var v = ND.SHORTS[slug]; if (!v || v.date > ND.aujourdhui()) return "";
    var url = v.yt ? "https://www.youtube.com/shorts/" + v.yt : ND.CHAINE_SHORTS;
    var img = '<span class="short-vignette"><img src="assets/shorts/' + slug + '.webp" width="360" height="640" alt="" loading="lazy" decoding="async"><span class="short-play" aria-hidden="true">▶</span></span>';
    if (style === "encart") {
      return '<a class="short-encart" href="' + url + '" target="_blank" rel="noopener">' + img +
        '<span class="short-texte"><span class="surtitre">▶️ La vidéo en 30 secondes</span><strong>' + ND.esc(v.titre) + '</strong><span class="short-lien">Voir sur YouTube ↗</span></span></a>';
    }
    var carte = '<a class="short-carte" href="' + url + '" target="_blank" rel="noopener" aria-label="' + ND.esc(v.titre) + ' (YouTube)">' + img +
      '<span class="short-titre">' + ND.esc(v.titre) + "</span></a>";
    if (style === "guide" && v.fiche) {
      return '<div class="short-bloc">' + carte + '<a class="short-guide" href="' + v.fiche + '">📖 Le guide complet</a></div>';
    }
    return carte;
  };
  function melanger(t) {
    for (var i = t.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)), x = t[i]; t[i] = t[k]; t[k] = x; }
    return t;
  }
  function remplirShorts() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-short]"), function (el) {
      el.innerHTML = ND.htmlShort(el.getAttribute("data-short"), "encart");
    });
    // Accueil : 5 Shorts tirés au hasard à chaque visite
    Array.prototype.forEach.call(document.querySelectorAll("[data-shorts]"), function (el) {
      el.innerHTML = melanger(ND.shortsPublies()).slice(0, 5).map(function (s) { return ND.htmlShort(s, "guide"); }).join("");
    });
    // Page « Vu en Short » : tous les Shorts publiés, du plus récent au plus ancien
    Array.prototype.forEach.call(document.querySelectorAll("[data-shorts-tous]"), function (el) {
      el.innerHTML = ND.shortsPublies().map(function (s) { return ND.htmlShort(s, "guide"); }).join("");
    });
  }
  ND.CLE_HISTO = "nicotch-diag-historique";

  ND.dateCourte = function (iso) {
    try { return new Date(iso).toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" }); }
    catch (e) { return iso; }
  };

  ND.dateFr = function (iso) {
    try {
      return new Date(iso).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" });
    } catch (e) { return iso; }
  };

  /* ---------- Animations ---------- */
  var MOINS_ANIM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Fait tourner les rouleaux du compteur quand le pied de page devient visible
  function lancerCompteur(compteur) {
    var chiffres = compteur.querySelectorAll(".compteur-chiffre");
    function tourner() {
      Array.prototype.forEach.call(chiffres, function (el, i) {
        var d = Number(el.getAttribute("data-chiffre")) || 0;
        var r = el.querySelector(".compteur-rouleau");
        if (!MOINS_ANIM) r.style.transitionDelay = (i * 0.15) + "s";
        r.style.transform = "translateY(" + (-(10 + d) * 36) + "px)";
      });
    }
    if (MOINS_ANIM || !("IntersectionObserver" in window)) { compteur.classList.add("sans-anim"); tourner(); return; }
    var obs = new IntersectionObserver(function (entrees) {
      if (entrees[0].isIntersecting) { obs.disconnect(); requestAnimationFrame(function () { requestAnimationFrame(tourner); }); }
    }, { threshold: 0.6 });
    obs.observe(compteur);
  }

  // Les cartes de l'accueil apparaissent en montant, l'une après l'autre
  function animerApparition() {
    var cartes = document.querySelectorAll(".grille-espaces > .carte");
    if (!cartes.length || MOINS_ANIM || !("IntersectionObserver" in window)) return;
    var obs = new IntersectionObserver(function (entrees) {
      var n = 0;
      entrees.forEach(function (e) {
        if (!e.isIntersecting) return;
        var c = e.target; obs.unobserve(c);
        c.classList.add("revele-anim");
        c.style.transitionDelay = (n++ * 0.09) + "s";
        requestAnimationFrame(function () { c.classList.remove("revele-avant"); });
        setTimeout(function () { c.classList.remove("revele-anim"); c.style.transitionDelay = ""; }, 1400);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    Array.prototype.forEach.call(cartes, function (c) { c.classList.add("revele-avant"); obs.observe(c); });
  }

  // Bouton « remonter en haut » : apparaît après un peu de défilement
  function boutonHaut() {
    if (/jouer\.html$/.test(location.pathname)) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "btn-haut"; b.setAttribute("aria-label", "Remonter en haut de la page");
    b.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    b.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: MOINS_ANIM ? "auto" : "smooth" });
      var cible = document.getElementById("contenu"); if (cible) { cible.setAttribute("tabindex", "-1"); cible.focus({ preventScroll: true }); }
    });
    document.body.appendChild(b);
    var vu = false;
    function maj() { var v = window.scrollY > 700; if (v !== vu) { vu = v; b.classList.toggle("visible", v); } }
    window.addEventListener("scroll", maj, { passive: true }); maj();
  }

  document.addEventListener("DOMContentLoaded", function () {
    construireEntete();
    construirePied();
    animerApparition();
    remplirShorts();
    boutonHaut();
    // Ruban « Black Friday » sur la carte Bons plans de l'accueil
    var carteBP = document.querySelector('.grille-espaces a[href="bons-plans.html"]');
    if (carteBP && ND.evenementActif()) {
      var carte = carteBP.closest(".espace");
      var ruban = document.createElement("span");
      ruban.className = "ruban-promo";
      var etape = ND.etapeEvenement();
      ruban.textContent = etape ? etape.court : ND.EVENEMENT.emoji + " " + ND.EVENEMENT.nom;
      carte.classList.add("espace-promo");
      carte.insertBefore(ruban, carte.firstChild);
    }
  });
})();
