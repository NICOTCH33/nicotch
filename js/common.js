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
    { href: "outils.html", label: "Boîte à outils", pages: ["outils.html", "alimentation.html", "bips.html", "config-pc.html", "telechargements.html", "boite-a-outils-windows.html", "pc-chauffe.html", "hdd-ou-ssd.html"] },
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
            '<li><a href="pc-chauffe.html">Mon PC chauffe-t-il trop ?</a></li>' +
            '<li><a href="hdd-ou-ssd.html">HDD ou SSD ?</a></li>' +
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
       yt    : identifiant YouTube (la fin de l'adresse youtube.com/shorts/XXXX). Vide = le lien cherche le titre sur la chaîne.
       date  : jour de publication "AAAA-MM-JJ" ; heure : "18:00" si absente. Le Short n'apparaît sur le site qu'à partir de là.
       cat   : news, retro, linux, claude ou jeux. Absente = dépannage et astuces.
       fiche : (facultatif) la page qui donne le guide complet ; lien : (facultatif) le texte de ce lien.
       cherche : (facultatif) mots à chercher sur la chaîne si yt est vide et que le titre YouTube est différent. */
  ND.SHORTS = {
    // Dépannage et astuces
    "chauffe": { yt: "89yxLlYIa5w", date: "2026-11-01", titre: "Ton PC chauffe ? 3 signes qui ne trompent pas", fiche: "fiche-temp-depoussierage.html" },
    "bips": { yt: "Ih_jka8Zj9I", date: "2026-11-17", titre: "Ton PC bipe au démarrage ? Voici ce que ça veut dire", fiche: "bips.html" },
    "alim": { yt: "wUb1OGKmsvk", date: "2026-11-19", titre: "Quelle alim pour ta carte graphique ?", fiche: "alimentation.html" },
    "logiciels": { yt: "DTJPeLcG-rw", date: "2026-11-21", titre: "5 logiciels gratuits pour ton PC", fiche: "telechargements.html" },
    "144hz": { yt: "4HO9YCP5t_M", date: "2026-11-24", titre: "Ton écran 144 Hz tourne peut-être à 60 Hz", fiche: "fiche-perf-ecran-144hz.html" },
    "ram-expo": { yt: "veaMjGatrIE", date: "2026-11-26", titre: "Ta RAM tourne moins vite que prévu ?", fiche: "fiche-perf-ram-expo.html" },
    "ssd-pilotes": { yt: "aj5RFzkwwFw", date: "2026-11-26", titre: "Ton pilote graphique use ton SSD ?", fiche: "fiche-stock-pilote-ecritures.html" },
    "demarrage": { yt: "wr4as_GUAv4", date: "2026-11-29", titre: "PC lent au démarrage ? Fais le ménage en 20 s", fiche: "fiche-perf-applis-demarrage.html" },
    "pc-rame": { yt: "Rgf56-afn5A", date: "2026-12-03", titre: "Ton PC rame ? Trouve le coupable en 10 s", fiche: "fiche-win-lenteur.html" },
    "stockage": { yt: "zs2x3Dz5xX4", date: "2026-12-06", titre: "Disque plein ? Libère des Go en 30 secondes", fiche: "fiche-win-disque-plein.html" },
    "windows-update": { yt: "Qws9dnlcUNU", date: "2026-12-08", titre: "Ton PC est-il vraiment à jour ?", fiche: "fiche-win-mises-a-jour.html" },
    "crystaldiskinfo": { yt: "CdoESdVdXFA", date: "2026-12-10", titre: "Ton disque va-t-il lâcher ? Vérifie gratuitement", fiche: "fiche-stock-sante-disque.html" },
    "effets-visuels": { yt: "-SDNMfycU5c", date: "2026-12-13", titre: "Windows plus réactif en 1 réglage", fiche: "fiche-perf-effets-visuels.html" },
    "piege-pc-noel": { yt: "xQtNhu1D4hc", date: "2026-12-16", titre: "Un PC « gaming » à offrir ? Attention à ces 4 pièges", fiche: "config-pc.html", lien: "🖥️ Mes configs PC" },
    "pc-allume": { yt: "a-LUMevYJsw", date: "2026-12-20", titre: "Ton PC ne s'allume plus ? 3 vérifs avant de paniquer", fiche: "fiche-pc-pas-de-courant.html" },
    "aucun-signal": { yt: "jEnxCkyjE0g", date: "2026-12-22", titre: "Écran noir « Aucun signal » ? 3 causes fréquentes", fiche: "fiche-ecran-pas-de-signal.html", cherche: "aucun signal" },
    "manette-derive": { yt: "g2izNtgjR4U", date: "2026-12-24", titre: "Ta manette dérive ? 3 choses à tester", fiche: "fiche-co-manette-derive.html" },
    "console-eteint": { yt: "wEE4GkzGfBk", date: "2026-12-27", titre: "Ta PS5 ou Xbox s'éteint toute seule ?", fiche: "fiche-co-surchauffe.html" },
    "pc-redemarre": { yt: "NBIlyszbW0c", date: "2026-12-31", titre: "Ton PC redémarre tout seul ? Trouve le coupable", fiche: "fiche-pc-redemarre.html" },
    "mode-alim": { yt: "", date: "2027-01-03", titre: "Windows bride ton PC ? Le réglage caché #2", fiche: "fiche-perf-mode-alimentation.html" },
    "winget": { yt: "", date: "2027-01-05", titre: "Mets à jour TOUS tes logiciels en 1 commande", fiche: "fiche-win-winget.html" },
    "applis-cachees": { yt: "", date: "2027-01-07", titre: "Des applis tournent en cachette sur ton PC ?", fiche: "fiche-perf-applis-demarrage.html" },
    "npc-bitlocker": { yt: "", date: "2027-01-10", titre: "Nouveau PC 1/5 : note ta clé de récupération", cherche: "Ton PC neuf peut te bloquer dehors" },
    "npc-materiel": { yt: "", date: "2027-01-12", titre: "Nouveau PC 2/5 : as-tu reçu le bon matériel ?", cherche: "Ton PC neuf, c'est bien celui que tu as payé" },
    "npc-pilotes": { yt: "", date: "2027-01-14", titre: "Nouveau PC 3/5 : les bons pilotes", cherche: "PC neuf : Windows Update ne suffit PAS" },
    "npc-pubs": { yt: "", date: "2027-01-16", titre: "Nouveau PC 4/5 : vire les pubs et logiciels d'essai", cherche: "Ton PC neuf est plein de pubs" },
    "npc-restauration": { yt: "", date: "2027-01-18", titre: "Nouveau PC 5/5 : le point de restauration", cherche: "Le réglage qui sauve ton PC" },
    "boite-connexion": { yt: "", date: "2027-01-08", heure: "15:00", titre: "Connexion qui rame ? Trouve où ça coince", fiche: "fiche-reseau-wifi.html", cherche: "Connexion qui rame" },
    "boite-imprimante": { yt: "", date: "2027-01-15", heure: "15:00", titre: "Imprimante bloquée ? Vide la file d'attente", fiche: "boite-a-outils-windows.html", lien: "🧰 Le logiciel gratuit", cherche: "Imprimante bloquée" },
    "boite-demarrage": { yt: "", date: "2027-01-22", heure: "15:00", titre: "PC lent à démarrer ? Coupe les applis en cachette", fiche: "fiche-perf-applis-demarrage.html", cherche: "PC lent à démarrer" },
    "boite-temporaires": { yt: "", date: "2027-01-29", heure: "15:00", titre: "Disque plein ? J'ai libéré 7,4 Go de fichiers temporaires", fiche: "fiche-win-disque-plein.html", cherche: "Disque plein fichiers temporaires" },
    // News hardware
    "news-rx9060xt": { yt: "hQdym7rTNS8", date: "2026-11-30", cat: "news", titre: "Une carte à 300 $ bat le record du monde… mais il y a un piège" },
    "news-rtx60": { yt: "DCXtvWE2mMA", date: "2026-12-02", cat: "news", titre: "RTX 60 : le message mystère « 2 3 4 6 »" },
    "news-gigabyte-rgb": { yt: "6y5qtVziQiM", date: "2026-12-02", cat: "news", titre: "Son PC ramait à cause… du RGB" },
    "news-intel-series4": { yt: "nfTuh68YUhc", date: "2026-12-04", cat: "news", titre: "Intel lance le compte à rebours : 28 cœurs ?" },
    "news-prix-gpu": { yt: "24v7oJV-lbM", date: "2026-12-04", cat: "news", titre: "La RTX 5090 baisse… à 6 700 $" },
    "news-steam-rtx5070": { yt: "4EvtSa91M0Y", date: "2026-12-08", cat: "news", titre: "La RTX 3060 perd sa couronne sur Steam" },
    "news-amd-cto": { yt: "H6D93XEs9w4", date: "2026-12-08", cat: "news", titre: "AMD : moins de PC = plus de RAM pour les serveurs" },
    "news-ventes-pc-2005": { yt: "7yR_03dNVv8", date: "2026-12-09", cat: "news", titre: "2027 : pire année pour les PC depuis 2005" },
    "news-intel-core2000": { yt: "RzpJn4rIVsc", date: "2026-12-09", cat: "news", titre: "Intel ressort la DDR4 avec les Core 2000" },
    "news-rtx5090-sav": { yt: "W9Rf8gP22M4", date: "2026-12-10", cat: "news", titre: "Sa RTX 5090 part en SAV… et finit à la poubelle" },
    "news-msi-comptes": { yt: "v-tyxSkxZn8", date: "2026-12-10", cat: "news", titre: "Compte MSI ? Change ton mot de passe" },
    "news-faux-9800x3d": { yt: "7I0xEFCAwiM", date: "2026-12-11", cat: "news", titre: "Faux Ryzen 9800X3D : le capot était à l'envers" },
    "news-ram-baisse": { yt: "H-YpeSa5LTQ", date: "2026-12-11", cat: "news", titre: "La RAM baisse enfin… mais pas en magasin" },
    "news-epic-jeux-gratuits": { yt: "3JyNuN-YmWY", date: "2026-12-14", cat: "news", titre: "Des jeux PC gratuits chaque jour (et pour toujours)", fiche: "jeu-gratuit.html", lien: "🎁 Le jeu gratuit du moment" },
    "news-ia-ssd-210to": { yt: "dWBXwH2GJVg", date: "2026-12-15", cat: "news", titre: "Une IA de Google a écrit 210 To sur un SSD", fiche: "fiche-stock-sante-disque.html" },
    "news-fausse-ram": { yt: "hvhrJG6Ljbg", date: "2026-12-16", cat: "news", titre: "Il commande de la fausse RAM et reçoit la vraie à 658 $", fiche: "fiche-perf-ram-expo.html" },
    "news-win11-cpu": { yt: "1ydCYV1b7Wo", date: "2026-12-19", cat: "news", titre: "Ton CPU bloqué à 1,15 GHz sous Windows 11 ?", fiche: "fiche-temp-surveiller.html" },
    "news-pc-849": { yt: "VJOAbhtXrcE", date: "2026-12-21", cat: "news", titre: "PC gamer à 849 $… avec 4 Go de VRAM", fiche: "config-pc.html", lien: "🖥️ Mes configs PC" },
    "news-raspberry-a30x": { yt: "YQxAppvVdNc", date: "2026-12-24", cat: "news", titre: "Un Raspberry Pi Pico à 5 $ double les cœurs d'une Nvidia", fiche: "fiche-pc-redemarre.html", lien: "🔁 PC qui redémarre ?" },
    "news-nvidia-overlay": { yt: "cD7jMV1gDes", date: "2026-12-27", heure: "12:00", cat: "news", titre: "1 capture d'écran = 157 Go écrits par l'appli Nvidia", fiche: "fiche-stock-pilote-ecritures.html" },
    "news-radeon-3d": { yt: "dgG619I08Cs", date: "2026-12-28", heure: "09:00", cat: "news", titre: "7 ans avec le plastique sur sa carte graphique", fiche: "pc-chauffe.html", lien: "🌡️ Ton PC chauffe-t-il trop ?" },
    "news-rtx40-coeurs": { yt: "hf0DY6UIqXs", date: "2026-12-30", heure: "09:00", cat: "news", titre: "RTX 40 : un outil gratuit rallume des cœurs cachés", fiche: "fiche-temp-surveiller.html" },
    "news-sli-rtx5090": { yt: "", date: "2027-01-01", heure: "12:00", cat: "news", titre: "Le SLI revient d'entre les morts sur deux RTX 5090", fiche: "fiche-pc-alim-securite.html", cherche: "SLI RTX 5090" },
    "news-mtt-s180": { yt: "", date: "2027-01-02", heure: "12:00", cat: "news", titre: "96 Go de mémoire… et au niveau d'une RTX 5060 ?!", fiche: "pc-chauffe.html", lien: "🌡️ Ton PC chauffe-t-il trop ?", cherche: "MTT S180" },
    // Rétro sur PC (samedi 10 h)
    "retro-retroarch": { yt: "9fzCacQ9AAM", date: "2026-12-05", cat: "retro", titre: "Toutes tes consoles rétro dans UN seul logiciel : RetroArch" },
    "retro-retrobat": { yt: "tKEc8Y0pD4s", date: "2026-12-13", cat: "retro", titre: "Le rétro gaming facile sous Windows avec RetroBat" },
    "retro-esde": { yt: "BbUN6qauJuw", date: "2026-12-19", cat: "retro", titre: "ES-DE : une interface de console pour tous tes émulateurs" },
    "retro-batocera": { yt: "e8HjlSjkwW0", date: "2026-12-26", heure: "10:00", cat: "retro", titre: "Batocera : transforme un vieux PC en console rétro", cherche: "Batocera" },
    "retro-recalbox": { yt: "", date: "2027-01-02", heure: "10:00", cat: "retro", titre: "Recalbox : le rétro le plus simple", cherche: "Recalbox" },
    "retro-comparatif": { yt: "", date: "2027-01-09", heure: "10:00", cat: "retro", titre: "Recalbox, RetroBat ou Batocera : lequel choisir ?", cherche: "Recalbox RetroBat Batocera" },
    // Linux
    "linux-global": { yt: "duVJETBHiLw", date: "2026-12-14", cat: "linux", titre: "Ton PC ne passe pas à Windows 11 ? Pense à Linux", fiche: "linux.html", lien: "🐧 Le guide Linux" },
    "linux-mint": { yt: "0hwsvzZJjgE", date: "2026-12-15", cat: "linux", titre: "Quitter Windows ? Commence par Linux Mint", fiche: "linux.html#d-mint", lien: "🐧 Le guide Linux" },
    "linux-bazzite": { yt: "p5E5dcL-4QQ", date: "2026-12-16", cat: "linux", titre: "Jouer sous Linux ? Oui, avec Bazzite", fiche: "linux.html#d-bazzite", lien: "🐧 Le guide Linux" },
    "linux-glf-os": { yt: "X1AQrXoGvfg", date: "2026-12-17", cat: "linux", titre: "GLF OS : le Linux gaming made in France", fiche: "linux.html#d-glf", lien: "🐧 Le guide Linux" },
    "linux-fortnite": { yt: "6ZPIkqrIr5k", date: "2026-12-30", heure: "18:30", cat: "linux", titre: "Fortnite tourne enfin sous Linux (mais pas partout)", fiche: "linux.html", lien: "🐧 Le guide Linux" },
    "linux-fps": { yt: "", date: "2027-01-04", heure: "18:30", cat: "linux", titre: "Linux te coûte 25 images/s avec une Nvidia (et avec une AMD ?)", fiche: "linux.html", lien: "🐧 Le guide Linux", cherche: "Linux te coûte 25 images" },
    // Claude pour débutants (mercredi 15 h)
    "claude-01": { yt: "UlYH8QNSCuE", date: "2026-12-16", cat: "claude", titre: "Claude, l'IA expliquée en 30 secondes", fiche: "https://www.youtube.com/watch?v=lMiVXeWTP3o", lien: "🎬 La vidéo complète" },
    "claude-02": { yt: "kFGHxNfbXwk", date: "2026-12-23", heure: "15:00", cat: "claude", titre: "Pourquoi Claude te répond à côté" },
    "claude-03": { yt: "gWhI3AzZVWo", date: "2026-12-30", heure: "15:00", cat: "claude", titre: "Trouve la panne de ton PC avec l'IA" },
    "claude-04": { yt: "", date: "2027-01-06", heure: "15:00", cat: "claude", titre: "Un site web sans coder ? Avec l'IA c'est possible" },
    "claude-05": { yt: "", date: "2027-01-13", heure: "15:00", cat: "claude", titre: "Arrête de tout réexpliquer à l'IA" },
    // Rétro Games du site
    "jeu-last-track": { yt: "x_DrwBoh6lw", date: "2026-11-22", cat: "jeux", titre: "Last Track : survis aux zombies avec ta bande", fiche: "jouer.html?jeu=last-track", lien: "🎮 Jouer gratuitement" },
    "jeu-space-run-86": { yt: "hcTU_3x4atc", date: "2026-11-26", cat: "jeux", titre: "192 400 points sur Space Run 86 : tu fais mieux ?", fiche: "jouer.html?jeu=space-run-86", lien: "🎮 Jouer gratuitement" },
    "jeu-space-run-86-boss": { yt: "ujTZZAopKh0", date: "2026-12-01", cat: "jeux", titre: "Space Run 86 : le boss Jean le Chanteur", fiche: "jouer.html?jeu=space-run-86", lien: "🎮 Jouer gratuitement" }
  };
  ND.SHORTS_CATS = [
    { id: "", nom: "Tous", icone: "🎬" },
    { id: "astuce", nom: "Dépannage et astuces", icone: "🔧" },
    { id: "news", nom: "News", icone: "📰" },
    { id: "retro", nom: "Rétro sur PC", icone: "🕹️" },
    { id: "linux", nom: "Linux", icone: "🐧" },
    { id: "claude", nom: "Claude (IA)", icone: "🤖" },
    { id: "jeux", nom: "Mes jeux", icone: "🎮" }
  ];
  ND.CHAINE = "https://www.youtube.com/@nicotch_fr";
  function momentShort(v) { return v.date + "T" + (v.heure || "18:00"); }
  function shortVisible(v) {
    if (v.yt) return v.date <= ND.aujourdhui();
    // Sans identifiant : on attend l'heure de sortie, sinon la recherche ne trouverait rien
    var d = new Date();
    return momentShort(v) <= ND.aujourdhui() + "T" + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
  // Shorts déjà publiés, du plus récent au plus ancien (cat facultative)
  ND.shortsPublies = function (cat) {
    return Object.keys(ND.SHORTS).filter(function (k) {
      var v = ND.SHORTS[k];
      return shortVisible(v) && (!cat || (v.cat || "astuce") === cat);
    }).sort(function (a, b) { return momentShort(ND.SHORTS[b]).localeCompare(momentShort(ND.SHORTS[a])); });
  };
  ND.htmlShort = function (slug, style) {
    var v = ND.SHORTS[slug]; if (!v || !shortVisible(v)) return "";
    var url = v.yt ? "https://www.youtube.com/shorts/" + v.yt : ND.CHAINE + "/search?query=" + encodeURIComponent(v.cherche || v.titre);
    var img = '<span class="short-vignette"><img src="assets/shorts/' + slug + '.webp" width="360" height="640" alt="" loading="lazy" decoding="async"><span class="short-play" aria-hidden="true">▶</span></span>';
    if (style === "encart") {
      return '<a class="short-encart" href="' + url + '" target="_blank" rel="noopener">' + img +
        '<span class="short-texte"><span class="surtitre">▶️ La vidéo en 30 secondes</span><strong>' + ND.esc(v.titre) + '</strong><span class="short-lien">Voir sur YouTube ↗</span></span></a>';
    }
    var carte = '<a class="short-carte" href="' + url + '" target="_blank" rel="noopener" aria-label="' + ND.esc(v.titre) + ' (YouTube)">' + img +
      '<span class="short-titre">' + ND.esc(v.titre) + "</span></a>";
    if (style === "guide" && v.fiche) {
      return '<div class="short-bloc">' + carte + '<a class="short-guide" href="' + v.fiche + '"' + (/^https:/.test(v.fiche) ? ' target="_blank" rel="noopener"' : "") + ">" + ND.esc(v.lien || "📖 Le guide complet") + "</a></div>";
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
    // Accueil : 5 Shorts d'astuces tirés au hasard à chaque visite
    Array.prototype.forEach.call(document.querySelectorAll("[data-shorts]"), function (el) {
      el.innerHTML = melanger(ND.shortsPublies("astuce")).slice(0, 5).map(function (s) { return ND.htmlShort(s, "guide"); }).join("");
    });
    // Page « Vu en Short » : tous les Shorts publiés, du plus récent au plus ancien, avec un filtre par catégorie
    var grille = document.querySelector("[data-shorts-tous]"), zone = document.querySelector("[data-shorts-filtres]");
    if (!grille) return;
    function afficher(cat) {
      grille.innerHTML = ND.shortsPublies(cat).map(function (s) { return ND.htmlShort(s, "guide"); }).join("");
    }
    afficher("");
    if (!zone) return;
    zone.innerHTML = ND.SHORTS_CATS.filter(function (c) { return ND.shortsPublies(c.id).length; }).map(function (c) {
      return '<button type="button" class="filtre" data-cat="' + c.id + '" aria-pressed="' + (c.id === "") + '">' + c.icone + " " + ND.esc(c.nom) + " (" + ND.shortsPublies(c.id).length + ")</button>";
    }).join("");
    zone.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]"); if (!b) return;
      Array.prototype.forEach.call(zone.querySelectorAll("[data-cat]"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      afficher(b.getAttribute("data-cat"));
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

  // Le personnage de Nicotch en haut des pages : [pose, phrase]. Poses : salut, cherche, ok, souci
  var PERSO = {
    "a-propos.html": ["salut", "Salut, moi c'est Nicotch !"],
    "alimentation.html": ["cherche", "Combien de watts pour ton PC ? On calcule !"],
    "bips.html": ["cherche", "Bip bip ? Chut, j'écoute…"],
    "bons-plans.html": ["ok", "Bien équipé sans se ruiner !"],
    "config-pc.html": ["ok", "On monte ton PC ensemble ?"],
    "contact.html": ["salut", "Une question ? Écris‑moi !"],
    "diagnostic.html": ["cherche", "Raconte‑moi ce qui ne va pas."],
    "fiches.html": ["cherche", "Quelle panne on répare aujourd'hui ?"],
    "hdd-ou-ssd.html": ["cherche", "Vieux PC ? Un SSD, et ça repart !"],
    "historique.html": ["ok", "Tes diagnostics sont rangés ici."],
    "jeu-gratuit.html": ["ok", "Un jeu gratuit, ça ne se refuse pas !"],
    "jeux.html": ["ok", "Prêt pour une partie ?"],
    "jouer.html": ["ok", "À toi de jouer !"],
    "linux.html": ["salut", "Linux, c'est plus facile qu'on le croit !"],
    "mentions-legales.html": ["souci", "Pas le plus drôle, mais il en faut !"],
    "pc-chauffe.html": ["souci", "Ouh là, ça chauffe ? On vérifie !"],
    "outils.html": ["ok", "Sers‑toi, tout est gratuit !"],
    "reparation.html": ["cherche", "PC ou console ? On va trouver !"],
    "shorts.html": ["salut", "Tu viens de mes vidéos ? Bienvenue !"],
    "telechargements.html": ["ok", "Que des sites officiels, promis !"]
  };
  // Fiches de dépannage : la phrase dépend de la catégorie (fiche-co-…, fiche-pc-…)
  var PERSO_FICHES = {
    co: ["cherche", "Pose la manette, on regarde ça !"],
    ecran: ["souci", "Écran capricieux ? Ça se répare !"],
    pc: ["cherche", "On ouvre l'œil, et on cherche !"],
    perf: ["ok", "On va lui redonner la pêche !"],
    portable: ["cherche", "On ouvre l'œil, et on cherche !"],
    reseau: ["cherche", "Le réseau, c'est mon métier !"],
    stock: ["souci", "Pense à sauvegarder tes fichiers !"],
    temp: ["souci", "Ouh là, ça chauffe !"],
    usb: ["cherche", "Le câble d'abord, toujours !"],
    win: ["souci", "Ah, Windows… On va le calmer !"]
  };
  function afficherPerso() {
    var page = pageCourante().page, f = page.match(/^fiche-([a-z]+)/);
    var p = PERSO[page] || (f && (PERSO_FICHES[f[1]] || PERSO_FICHES.pc));
    var zone = document.querySelector(".titre-page > .conteneur, .heros > .conteneur");
    if (!p || !zone) return;
    var d = document.createElement("div");
    d.className = "perso"; d.setAttribute("aria-hidden", "true"); // décor : inutile à la lecture d'écran
    d.innerHTML = '<span class="perso-bulle">' + ND.esc(p[1]) + '</span><img src="assets/perso/' + p[0] + '.webp" height="190" alt="">';
    zone.classList.add("avec-perso");
    zone.appendChild(d);
  }

  // Nombre de téléchargements : clics comptés par GoatCounter (mis à jour toutes les 4 h environ).
  // data-telechargements = noms des événements séparés par des virgules (un par version), additionnés.
  // Reste caché sous 10, ou si GoatCounter ne répond pas.
  function afficherTelechargements() {
    if (!window.fetch) return;
    Array.prototype.forEach.call(document.querySelectorAll("[data-telechargements]"), function (el) {
      Promise.all(el.getAttribute("data-telechargements").split(",").map(function (nom) {
        return fetch("https://nicotch.goatcounter.com/counter/" + encodeURIComponent(nom.trim()) + ".json")
          .then(function (r) {
            if (r.status === 404) return 0; // version jamais téléchargée
            if (!r.ok) throw new Error(r.status);
            return r.json().then(function (d) { return Number(String(d.count || "").replace(/\D/g, "")) || 0; });
          });
      })).then(function (t) {
        var n = t.reduce(function (a, b) { return a + b; }, 0);
        if (n < 10) return;
        el.textContent = "🔥 Déjà " + n.toLocaleString("fr-FR") + " téléchargements";
        el.classList.remove("cache");
      }).catch(function () { /* compteur indisponible : on n'affiche rien */ });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    construireEntete();
    afficherPerso();
    afficherTelechargements();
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
