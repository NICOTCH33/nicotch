/* =========================================================
   Nicotch — bibliothèque des fiches de dépannage
   Chaque fiche : id, titre, cats (une ou plusieurs catégories), icone,
   symptome, causes, verifs (vérifications préalables), etapes,
   niveau (1 Facile, 2 Intermédiaire, 3 Avancé), precautions,
   diag (lien vers un diagnostic interactif, facultatif).
   Facultatifs, pour Google : seo (titre de la page), desc (texte sous le titre),
   reponse (réponse rapide en haut de page : [situation, réponse]), proches (fiches à montrer en premier).
   ========================================================= */
window.ND_CATEGORIES = [
  { id: "alim", nom: "Démarrage et alimentation", icone: "⚡" },
  { id: "ecran", nom: "Écran et affichage", icone: "🖥️" },
  { id: "windows", nom: "Windows et logiciels", icone: "🪟" },
  { id: "stockage", nom: "Stockage et sauvegarde", icone: "💾" },
  { id: "reseau", nom: "Réseau et Internet", icone: "🌐" },
  { id: "temp", nom: "Température et ventilation", icone: "🌡️" },
  { id: "ps", nom: "PlayStation", icone: "🎮" },
  { id: "xbox", nom: "Xbox", icone: "🟢" },
  { id: "nintendo", nom: "Nintendo", icone: "🔴" },
  { id: "perf", nom: "Réglages et performances", icone: "🚀" }
];

window.ND_FICHES = [
  /* ---------- Démarrage et alimentation ---------- */
  {
    id: "pc-pas-de-courant", video: "pc-allume", titre: "PC fixe qui ne s'allume plus", cats: ["alim"], icone: "⚡", niveau: 2,
    symptome: "Rien ne se passe à l'appui sur le bouton : aucun voyant, aucun ventilateur.",
    causes: ["Prise, multiprise ou câble secteur", "Interrupteur de l'alimentation sur « O »", "Bloc d'alimentation défaillant", "Câble du bouton de façade débranché", "Carte mère défaillante (plus rare)"],
    verifs: ["Tester la prise avec un autre appareil", "Brancher sans multiprise", "Vérifier l'interrupteur « I/O » à l'arrière de la tour"],
    etapes: ["Débrancher le PC, appuyer 15 à 30 secondes sur le bouton de démarrage, attendre une minute, rebrancher.", "Débrancher tous les périphériques USB et réessayer.", "PC débranché : vérifier les connecteurs 24 broches (carte mère) et 4/8 broches (processeur).", "Vérifier le branchement du câble « POWER SW » selon le manuel de la carte mère.", "Tester l'alimentation avec un testeur ATX ou une alimentation de prêt."],
    precautions: ["Ne jamais ouvrir le bloc d'alimentation : ses condensateurs restent dangereux même débranché.", "Odeur de brûlé ou fumée : débrancher et ne plus réessayer."],
    diag: { type: "pc", id: "pc-demarre-pas" }
  },
  {
    id: "pc-alim-securite", titre: "Alimentation de PC : tester et remplacer en sécurité", cats: ["alim"], icone: "🔋", niveau: 3,
    symptome: "Arrêts brutaux, PC qui ne démarre plus ou démarre une seconde puis s'arrête.",
    causes: ["Alimentation vieillissante", "Puissance insuffisante pour la carte graphique", "Protection déclenchée par un court-circuit"],
    verifs: ["Lire la puissance (W) sur l'étiquette de l'alimentation", "Comparer avec la recommandation du fabricant de la carte graphique", "Noter l'âge du PC"],
    etapes: ["Tester avec un testeur d'alimentation ATX (voyants de tension).", "Ou essayer une alimentation de prêt compatible (même connectique, puissance suffisante).", "En cas de remplacement : photographier les branchements avant de démonter.", "Choisir un modèle de marque reconnue avec certification d'efficacité.", "Rebrancher tous les câbles (carte mère, processeur, carte graphique, disques) et vérifier avant de refermer."],
    precautions: ["Toujours travailler PC débranché.", "Ne jamais ouvrir le boîtier de l'alimentation.", "Ne pas mélanger les câbles modulaires de deux alimentations différentes : les brochages peuvent différer et détruire du matériel."]
  },
  {
    id: "portable-batterie", titre: "PC portable : chargeur, batterie et réinitialisation", cats: ["alim"], icone: "💻", niveau: 1,
    symptome: "Le portable ne s'allume plus, ne charge plus ou s'éteint dès qu'on débranche le chargeur.",
    causes: ["Chargeur ou câble défectueux", "Batterie usée ou totalement vide", "Blocage électronique", "Connecteur de charge abîmé"],
    verifs: ["Voyant du chargeur allumé ?", "Voyant de charge du portable ?", "Le portable est-il déformé (batterie gonflée) ?"],
    etapes: ["Laisser charger 30 minutes avec le chargeur d'origine branché au mur.", "Réinitialisation matérielle : chargeur débranché (et batterie retirée si amovible), maintenir le bouton 30 secondes.", "Rebrancher le chargeur et rallumer.", "Si possible, tester un chargeur compatible (même tension, puissance suffisante).", "Vérifier l'état de la batterie : sous Windows, la commande « powercfg /batteryreport » crée un rapport d'usure."],
    precautions: ["Une batterie gonflée présente un risque d'incendie : ne plus l'utiliser ni la charger, la faire remplacer.", "Utiliser des chargeurs de qualité adaptés au modèle."],
    diag: { type: "pc", id: "pc-demarre-pas" }
  },
  {
    id: "pc-bips-ram", video: "bips", titre: "Bips au démarrage et mémoire vive (RAM)", cats: ["alim"], icone: "🔔", niveau: 2,
    symptome: "Le PC émet des bips, affiche un voyant DRAM ou redémarre avant le logo.",
    causes: ["Barrette de RAM mal insérée", "Barrette défectueuse", "Réglage mémoire instable (XMP/EXPO)", "Emplacement incorrect"],
    verifs: ["Noter le nombre de bips ou le voyant allumé", "Consulter le manuel de la carte mère pour leur signification"],
    etapes: ["PC débranché, toucher le boîtier métallique pour se décharger.", "Retirer les barrettes et les réinsérer fermement jusqu'au clic.", "Tester avec une seule barrette dans l'emplacement recommandé par le manuel.", "Tester chaque barrette séparément.", "Si le PC démarre : lancer le « Diagnostic de mémoire Windows ».", "Réinitialiser le BIOS si un réglage mémoire a été modifié."],
    precautions: ["Ne jamais manipuler la RAM PC branché.", "Tenir les barrettes par les bords, sans toucher les contacts dorés."],
    diag: { type: "pc", id: "pc-demarre-pas" }
  },

  /* ---------- Écran et affichage ---------- */
  {
    id: "ecran-pas-de-signal", video: "aucun-signal", titre: "« Aucun signal » à l'écran", cats: ["ecran"], icone: "📡", niveau: 1,
    symptome: "L'écran est allumé mais affiche « Aucun signal » ou se met en veille.",
    causes: ["Câble branché sur la carte mère au lieu de la carte graphique", "Mauvaise source sur l'écran", "Câble ou port défectueux", "RAM ou carte graphique mal insérée"],
    verifs: ["Le PC est-il vraiment allumé (ventilateurs, voyants) ?", "L'écran fonctionne-t-il avec un autre appareil ?"],
    etapes: ["Brancher l'écran sur la carte graphique dédiée si elle existe (prises horizontales en bas).", "Sélectionner la bonne entrée sur l'écran (HDMI 1, DisplayPort…).", "Essayer un autre câble et un autre port.", "PC débranché : vérifier l'alimentation PCIe de la carte graphique et réinsérer la RAM.", "Tester sur un autre écran ou une TV."],
    precautions: ["Ne pas ouvrir l'écran : son alimentation interne est dangereuse."],
    diag: { type: "pc", id: "pc-ecran-noir" }
  },
  {
    id: "ecran-noir-windows", titre: "Écran noir après le démarrage de Windows", cats: ["ecran", "windows"], icone: "🪟", niveau: 2,
    symptome: "Le logo s'affiche, puis l'écran reste noir (avec ou sans curseur).",
    causes: ["Pilote graphique", "Affichage envoyé vers un autre écran", "Explorateur Windows bloqué"],
    verifs: ["Le curseur de la souris est-il visible ?", "Un second écran ou une TV est-il branché ?"],
    etapes: ["Appuyer sur Windows + Ctrl + Maj + B (réinitialise le pilote graphique).", "Appuyer sur Windows + P pour changer de mode d'affichage.", "Ctrl + Alt + Suppr > Gestionnaire des tâches > Exécuter une nouvelle tâche > explorer.exe.", "Démarrer en mode sans échec et réinstaller le pilote graphique depuis le site du fabricant."],
    precautions: ["Ne pas forcer l'arrêt pendant une mise à jour en cours."],
    diag: { type: "pc", id: "pc-ecran-noir" }
  },

  /* ---------- Windows et logiciels ---------- */
  {
    id: "win-lenteur", video: "pc-rame", titre: "Accélérer un PC Windows lent", cats: ["windows"], icone: "🐢", niveau: 1,
    symptome: "Démarrage long, programmes lents à s'ouvrir, blocages.",
    causes: ["Trop d'applications au démarrage", "Disque presque plein", "RAM insuffisante", "Disque dur mécanique (HDD)", "Logiciel indésirable"],
    verifs: ["Ouvrir le Gestionnaire des tâches (Ctrl + Maj + Échap) et observer Processeur, Mémoire, Disque", "Vérifier l'espace libre dans Paramètres > Système > Stockage"],
    etapes: ["Désactiver les applications de démarrage inutiles (Gestionnaire des tâches > Applications de démarrage).", "Désinstaller les logiciels inutiles.", "Libérer de l'espace disque (garder au moins 10 à 15 % libre).", "Installer les mises à jour Windows puis redémarrer.", "Lancer une analyse antivirus complète.", "Si Windows est sur un disque dur mécanique, envisager un passage au SSD."],
    precautions: ["Ne pas installer de logiciels « d'optimisation » ou « nettoyeurs de registre » trouvés au hasard : certains sont indésirables.", "Sauvegarder vos fichiers avant tout changement de disque."],
    diag: { type: "pc", id: "pc-lent" }
  },
  {
    id: "win-malware", titre: "Supprimer un logiciel publicitaire ou malveillant", cats: ["windows"], icone: "🛡️", niveau: 1,
    symptome: "Publicités envahissantes, page d'accueil modifiée, logiciels inconnus, PC lent.",
    causes: ["Logiciel gratuit installé avec des « bonus » indésirables", "Extension de navigateur malveillante", "Pièce jointe ou téléchargement douteux"],
    verifs: ["Lister les logiciels installés récemment", "Vérifier les extensions du navigateur"],
    etapes: ["Désinstaller les logiciels inconnus (Paramètres > Applications, tri par date).", "Supprimer les extensions inconnues et réinitialiser le navigateur.", "Sécurité Windows : lancer une analyse complète.", "Puis lancer l'« Analyse Microsoft Defender hors ligne ».", "Changer ensuite vos mots de passe importants depuis un appareil sain et activer la double authentification."],
    precautions: ["Ne jamais rappeler un numéro affiché dans une fenêtre d'alerte « virus » : c'est une arnaque au faux support technique.", "Ne jamais donner vos mots de passe ni l'accès à distance à un inconnu."],
    diag: { type: "pc", id: "pc-lent" }
  },
  {
    id: "win-ecran-bleu", titre: "Écran bleu (BSOD) : comprendre et corriger", cats: ["windows"], icone: "💙", niveau: 2,
    symptome: "« Votre PC a rencontré un problème et doit redémarrer », avec un code d'arrêt.",
    causes: ["Pilote défectueux", "Mémoire vive instable", "Fichiers système endommagés", "Disque défaillant", "Surchauffe"],
    verifs: ["Noter ou photographier le code d'arrêt", "Se rappeler du dernier changement (matériel, pilote, mise à jour)"],
    etapes: ["Rechercher le code d'arrêt sur le site d'assistance de Microsoft.", "Annuler le dernier changement (pilote, logiciel, pièce).", "Mettre à jour Windows et les pilotes depuis les sites des fabricants.", "Invite de commandes en administrateur : sfc /scannow puis DISM /Online /Cleanup-Image /RestoreHealth.", "Tester la mémoire (Diagnostic de mémoire Windows) et l'état du disque (CrystalDiskInfo)."],
    precautions: ["Sauvegarder vos fichiers dès que possible : un écran bleu répété peut annoncer une panne de disque."],
    diag: { type: "pc", id: "pc-ecran-bleu" }
  },
  {
    id: "win-mode-sans-echec", titre: "Accéder au mode sans échec et à la récupération Windows", cats: ["windows"], icone: "🧰", niveau: 2,
    symptome: "Windows ne démarre plus correctement, écran noir ou boucle de redémarrage.",
    causes: ["Pilote ou mise à jour problématique", "Fichiers de démarrage endommagés"],
    verifs: ["Débrancher clés USB et disques externes"],
    etapes: ["Si Windows démarre : Paramètres > Système > Récupération > Démarrage avancé > Redémarrer maintenant.", "Si Windows ne démarre pas : interrompre le démarrage trois fois de suite (bouton maintenu dès le logo) pour ouvrir la réparation automatique.", "Choisir Dépannage > Options avancées.", "Outils disponibles : Outil de redémarrage système, Désinstaller des mises à jour, Restauration du système, Paramètres de démarrage (mode sans échec).", "En dernier recours seulement : Réinitialiser ce PC en conservant vos fichiers."],
    precautions: ["« Réinitialiser ce PC » supprime les applications ; l'option « Supprimer tout » efface aussi vos fichiers.", "Sauvegarder vos données avant toute réinitialisation."],
    diag: { type: "pc", id: "pc-boucle" }
  },
  {
    id: "win-son", titre: "Plus de son sous Windows", cats: ["windows"], icone: "🔇", niveau: 1,
    symptome: "Aucun son dans les haut-parleurs, le casque, l'écran ou en Bluetooth.",
    causes: ["Mauvaise sortie audio sélectionnée", "Volume coupé", "Pilote audio", "Accessoire défectueux"],
    verifs: ["Tester le casque ou les haut-parleurs sur un autre appareil", "Vérifier le volume des haut-parleurs eux-mêmes"],
    etapes: ["Icône son > choisir le bon périphérique de sortie.", "Vérifier le mélangeur de volume (clic droit sur l'icône son).", "Sur un PC fixe : utiliser la prise verte à l'arrière.", "Paramètres > Système > Son > Résoudre les problèmes de son courants.", "Réinstaller le pilote audio (Gestionnaire de périphériques ou site du fabricant)."],
    precautions: ["Baissez le volume avant de remettre un casque sur les oreilles après les tests."],
    diag: { type: "pc", id: "pc-son" }
  },
  {
    id: "usb-peripherique", titre: "Périphérique USB non reconnu", cats: ["windows"], icone: "🔌", niveau: 1,
    symptome: "Souris, clavier, clé ou manette USB ne répond pas ou « Périphérique USB non reconnu ».",
    causes: ["Câble ou périphérique défectueux", "Pilote", "Hub non alimenté", "Veille sélective USB"],
    verifs: ["Tester sur un autre port, à l'arrière du PC", "Tester sur un autre ordinateur"],
    etapes: ["Faire un arrêt complet (Maj + Arrêter) puis rallumer.", "Gestionnaire de périphériques : désinstaller le périphérique, le débrancher, redémarrer, le rebrancher.", "Installer le pilote ou le logiciel du fabricant.", "Désactiver la suspension sélective USB dans les options d'alimentation.", "Installer les pilotes chipset de la carte mère si plusieurs ports ne marchent plus."],
    precautions: ["Si un périphérique fait planter tous les ports dès qu'on le branche, ne plus l'utiliser : il peut être en court-circuit."],
    diag: { type: "pc", id: "pc-usb" }
  },

  /* ---------- Stockage et sauvegarde ---------- */
  {
    id: "stock-sauvegarde", titre: "Sauvegarder ses données avant une réparation", cats: ["stockage"], icone: "🗂️", niveau: 1,
    symptome: "Avant une manipulation risquée (réinitialisation, changement de disque, réparation).",
    causes: ["Toute intervention sur le système ou le disque peut entraîner une perte de données"],
    verifs: ["Repérer où sont vos fichiers importants (Documents, Images, Bureau, sauvegardes de jeux)", "Prévoir un support avec assez d'espace"],
    etapes: ["Copier vos dossiers importants sur un disque externe ou une clé USB.", "Ou utiliser un service de stockage en ligne.", "Vérifier que les copies s'ouvrent correctement.", "Noter vos licences de logiciels et identifiants de comptes (dans un gestionnaire de mots de passe, pas sur un papier qui traîne).", "Idéalement, garder deux copies sur deux supports différents."],
    precautions: ["Si le disque fait des clics ou n'est plus reconnu, ne multipliez pas les tentatives : contactez un spécialiste de la récupération de données."]
  },
  {
    id: "stock-pilote-ecritures", video: "ssd-pilotes", titre: "Pilote graphique qui écrit sans arrêt sur le SSD (bug NVIDIA et AMD, novembre 2026)", cats: ["stockage", "windows"], icone: "💾", niveau: 2,
    symptome: "Le SSD écrit en continu alors que le PC ne fait rien : plusieurs Go par heure, ce qui use le SSD plus vite que prévu.",
    causes: ["NVIDIA (pilotes 621.14 et 621.24) : NVDisplay.Container.exe réécrit en boucle le journal nvlog.nvlgstg dans C:\\ProgramData\\NVIDIA Corporation", "AMD (Adrenalin 26.10.1 et 26.10.2) : atieclxx.exe recopie un fichier environ une fois par seconde, soit environ 55 Go par jour"],
    verifs: ["Fermer jeux et vidéos, taper « resmon » dans la recherche Windows (Moniteur de ressources)", "Onglet Disque, trier par « Écriture (o/s) » : repérer NVDisplay.Container.exe ou atieclxx.exe qui écrit plusieurs Mo par seconde au repos", "Noter la version du pilote : Panneau de configuration NVIDIA (Informations système) ou AMD Software (Système)"],
    etapes: ["AMD : installer Adrenalin 26.11.1 ou plus récent (site d'AMD). Pour les Radeon RX 5000 et RX 6000, la 26.11.2 étend la correction.", "NVIDIA : installer le pilote correctif (hotfix) 621.35, à télécharger à la main sur le site d'assistance NVIDIA. Il ne s'installe pas tout seul par l'application NVIDIA.", "NVIDIA, si les écritures reviennent après plusieurs heures au repos : revenir au pilote 621.01 (site de NVIDIA, cocher « Effectuer une installation propre »), en attendant un pilote corrigé.", "Revérifier dans le Moniteur de ressources après quelques heures d'utilisation.", "Pour connaître l'usure réelle du SSD : CrystalDiskInfo ou l'outil du fabricant, ligne « Total des écritures »."],
    precautions: ["Ces écritures n'abîment pas vos fichiers : elles consomment seulement l'endurance du SSD. Inutile de paniquer, mais corrigez-le.", "Téléchargez les pilotes uniquement sur les sites officiels de NVIDIA et d'AMD.", "Les numéros de version évoluent vite : un pilote plus récent peut corriger définitivement le problème."],
    diag: { type: "pc", id: "pc-disque" }
  },
  {
    id: "stock-sante-disque", video: "crystaldiskinfo", titre: "Vérifier la santé d'un SSD ou d'un disque dur", cats: ["stockage"], icone: "🩺", niveau: 2,
    symptome: "Lenteurs, écrans bleus, fichiers corrompus, bruits du disque.",
    causes: ["Usure normale", "Secteurs défectueux", "Surchauffe du SSD"],
    verifs: ["Écouter le disque (clics, grattements)", "Repérer les messages d'erreur de lecture"],
    etapes: ["Installer un utilitaire gratuit comme CrystalDiskInfo.", "Lire l'état SMART : « Bon », « Prudence » ou « Mauvais ».", "En cas de « Prudence » ou « Mauvais » : sauvegarder immédiatement.", "Prévoir le remplacement du disque.", "Consulter aussi l'outil du fabricant du disque s'il en propose un."],
    precautions: ["Un disque qui émet des clics doit être éteint : chaque démarrage peut aggraver les dommages."],
    diag: { type: "pc", id: "pc-disque" }
  },
  {
    id: "stock-disque-invisible", titre: "Disque non détecté : BIOS et Gestion des disques", cats: ["stockage"], icone: "💾", niveau: 2,
    symptome: "Le disque n'apparaît plus dans l'Explorateur ou le BIOS.",
    causes: ["Lettre de lecteur manquante", "Câble SATA débranché", "SSD M.2 mal inséré ou emplacement incompatible", "Disque défaillant"],
    verifs: ["Le disque est-il visible dans le BIOS ?", "Apparaît-il dans la Gestion des disques (clic droit sur Démarrer) ?"],
    etapes: ["Dans la Gestion des disques, attribuer une lettre si la partition est saine (aucune donnée effacée).", "PC débranché : vérifier câbles SATA données et alimentation, ou la fixation du SSD M.2.", "Lire le manuel de la carte mère : certains emplacements M.2 désactivent des ports SATA.", "Tester le disque sur un autre PC avec un boîtier USB."],
    precautions: ["Ne jamais initialiser ni formater un disque qui contient des données que vous voulez garder."],
    diag: { type: "pc", id: "pc-disque" }
  },

  /* ---------- Réseau et Internet ---------- */
  {
    id: "reseau-box", titre: "Plus d'Internet : box et ligne", cats: ["reseau"], icone: "📶", niveau: 1,
    symptome: "Aucun appareil n'a Internet, ou un seul appareil en câble.",
    causes: ["Box bloquée", "Incident opérateur", "Câble ou port défectueux"],
    verifs: ["Les autres appareils ont-ils Internet ?", "État des voyants de la box"],
    etapes: ["Redémarrer la box : débrancher l'alimentation environ une minute, rebrancher, patienter.", "Vérifier les câbles (fibre, téléphone, Ethernet) sans les plier.", "Changer de câble Ethernet et de port.", "Consulter l'assistance de l'opérateur depuis un téléphone en données mobiles."],
    precautions: ["Ne jamais tordre un câble fibre optique.", "Ne pas réinitialiser la box aux paramètres d'usine sans savoir reconfigurer votre connexion."],
    diag: { type: "pc", id: "pc-internet" }
  },
  {
    id: "reseau-wifi", titre: "Problèmes de Wi-Fi", cats: ["reseau"], icone: "📡", niveau: 1,
    symptome: "Le PC ne voit pas le réseau, ne s'y connecte pas ou perd la connexion.",
    causes: ["Mode Avion", "Signal faible", "Profil Wi-Fi corrompu", "Pilote Wi-Fi"],
    verifs: ["Le téléphone capte-t-il bien le Wi-Fi au même endroit ?", "La clé Wi-Fi de la box est-elle à portée de main ?"],
    etapes: ["Désactiver le mode Avion et activer le Wi-Fi.", "Oublier le réseau puis s'y reconnecter.", "Se rapprocher de la box, essayer l'autre bande (2,4 / 5 GHz).", "Invite de commandes : ipconfig /release, ipconfig /renew, ipconfig /flushdns.", "Paramètres > Réseau et Internet > Paramètres réseau avancés > Réinitialisation du réseau."],
    precautions: ["La réinitialisation du réseau efface les réseaux Wi-Fi enregistrés."],
    diag: { type: "pc", id: "pc-internet" }
  },

  /* ---------- Température et ventilation ---------- */
  {
    id: "temp-depoussierage", video: "chauffe", titre: "Dépoussiérer un PC en sécurité", cats: ["temp"], icone: "🌀", niveau: 2,
    symptome: "Ventilateurs bruyants, PC qui chauffe ou s'éteint en charge.",
    causes: ["Poussière dans les radiateurs, filtres et ventilateurs"],
    verifs: ["PC éteint, débranché, et si possible à l'extérieur ou près d'une fenêtre"],
    etapes: ["Débrancher le PC et appuyer sur le bouton pour vider l'électricité résiduelle.", "Ouvrir le panneau latéral, retirer et rincer les filtres anti-poussière s'ils sont amovibles (bien sécher).", "Souffler par petites impulsions avec une bombe d'air sec, bombe tenue droite.", "Bloquer chaque ventilateur avec un doigt pendant le soufflage.", "Nettoyer les grilles extérieures, puis refermer."],
    precautions: ["Pas d'aspirateur directement sur les composants (électricité statique).", "Ne pas souffler dans le bloc d'alimentation en l'ouvrant : seulement par ses grilles extérieures.", "Sur un portable, préférer les grilles extérieures ou un professionnel."],
    diag: { type: "pc", id: "pc-chauffe" }
  },
  {
    id: "temp-surveiller", titre: "Surveiller les températures du PC", cats: ["temp"], icone: "🌡️", niveau: 2,
    symptome: "Arrêts en jeu, lenteurs sous charge, ventilateurs au maximum.",
    causes: ["Refroidissement insuffisant", "Pâte thermique sèche", "Ventilateur arrêté"],
    verifs: ["Tous les ventilateurs tournent-ils ?", "Le PC est-il dans un endroit aéré ?"],
    etapes: ["Installer HWMonitor ou HWiNFO (gratuits).", "Relever les températures au repos puis après 10 minutes de jeu.", "Comparer avec la température maximale indiquée par le fabricant du processeur ou de la carte graphique.", "Si c'est trop chaud : dépoussiérer, améliorer le flux d'air, vérifier les ventilateurs.", "Remplacement de la pâte thermique : réservé aux personnes à l'aise avec le démontage."],
    precautions: ["Ne pas désactiver les protections thermiques du BIOS."],
    diag: { type: "pc", id: "pc-chauffe" }
  },

  /* ---------- PlayStation ---------- */
  {
    id: "co-ps-allumage", titre: "PS4 / PS5 qui ne s'allume plus", cats: ["ps", "alim"], icone: "🎮", niveau: 1,
    symptome: "Aucune réaction au bouton d'alimentation, ou voyant sans démarrage.",
    causes: ["Prise ou câble d'alimentation", "Console en mode repos bloquée", "Panne interne"],
    verifs: ["Tester une autre prise murale sans multiprise", "Câble enfoncé à fond à l'arrière"],
    etapes: ["Débrancher la console quelques minutes, puis rebrancher.", "Essayer un câble d'alimentation compatible en bon état.", "Maintenir le bouton d'alimentation jusqu'au deuxième bip pour accéder au mode sans échec.", "Si rien ne fonctionne : contacter l'assistance PlayStation."],
    precautions: ["Ne pas ouvrir la console : risque électrique et perte de garantie."],
    diag: { type: "console", id: "c-allume-pas", plateforme: "playstation" }
  },
  {
    id: "co-ps-mode-sans-echec", titre: "Mode sans échec PS4, PS5 et PS3 : y entrer et en sortir", cats: ["ps"], icone: "🧰", niveau: 2,
    seo: "Mode sans échec PS4, PS5, PS3 : comment y entrer et en sortir",
    desc: "Mode sans échec PS4 et PS5 : maintenir le bouton d'alimentation jusqu'au 2e bip. Comment en sortir, et quelles options effacent tes données.",
    reponse: [
      ["Y entrer (PS4 et PS5)", "Console éteinte, maintenir le bouton d'alimentation et le relâcher au deuxième bip, environ 7 secondes après le premier. Brancher la manette en USB et appuyer sur la touche PS."],
      ["En sortir", "Choisir l'option 1, « Redémarrer »."],
      ["Bloqué en mode sans échec", "Éteindre la console, la débrancher 20 minutes, puis la rallumer."],
      ["Manette non reconnue", "Elle doit être branchée en USB, avec un câble qui transmet les données."]
    ],
    symptome: "PS4 ou PS5 bloquée, sans image, qui plante, ou qui revient toujours en mode sans échec.",
    causes: ["Logiciel système ou base de données endommagés", "Mise à jour interrompue", "Résolution que la TV n'accepte pas", "Câble HDMI ou USB défectueux"],
    verifs: ["Avoir un câble USB qui transmet les données pour la manette", "Vérifier que le câble HDMI est bien enfoncé des deux côtés"],
    etapes: ["Éteindre la console : maintenir le bouton d'alimentation 3 secondes. Le voyant clignote, puis s'éteint.", "Maintenir de nouveau le bouton et le relâcher au deuxième bip, environ 7 secondes après le premier.", "Brancher la manette en USB et appuyer sur la touche PS.", "Commencer par l'option 1, « Redémarrer ». Pas d'image : option 2, « Changer la résolution » (PS4) ou « Changer la sortie vidéo » (PS5).", "La console revient toujours en mode sans échec : la débrancher 20 minutes et la rallumer. Si ça continue : « Reconstruire la base de données » (PS4), ou « Vider le cache du logiciel système » (PS5).", "PS3 : console éteinte, maintenir le bouton jusqu'à ce qu'elle s'allume puis s'éteigne. Recommencer, et relâcher aux deux bips rapprochés. Brancher la manette en USB et appuyer sur PS.", "PS Vita : console éteinte, maintenir ensemble Power, PS et R environ 5 secondes, et relâcher quand le logo PS apparaît."],
    precautions: ["Les options « Réinitialiser la PS4 » et « Réinitialiser la PS5 » effacent toutes les données : sauvegarder avant.", "« Restaurer les paramètres par défaut » garde les jeux et les sauvegardes : ne pas confondre.", "PS Vita : formater la carte mémoire ou réinitialiser la console efface aussi les données.", "Ne jamais couper le courant pendant une opération."],
    proches: ["co-ps-allumage", "co-manette"],
    diag: { type: "console", id: "c-bloque", plateforme: "playstation" }
  },

  /* ---------- Xbox ---------- */
  {
    id: "co-xbox-allumage", titre: "Xbox qui ne s'allume plus ou bloquée au démarrage", cats: ["xbox", "alim"], icone: "🟢", niveau: 1,
    seo: "Xbox qui ne s'allume plus ou bloquée au démarrage : que faire",
    desc: "Ta Xbox One ou Series ne s'allume plus, bipe sans démarrer ou reste bloquée sur le logo ? Les étapes à essayer dans l'ordre, sans l'ouvrir.",
    reponse: [
      ["Elle ne s'allume pas du tout", "La débrancher, attendre au moins 10 secondes, puis la rebrancher directement sur une prise murale, sans multiprise."],
      ["Elle bipe mais ne démarre pas", "Le bip montre qu'elle reçoit du courant. Commencer par le redémarrage complet (étape 1)."],
      ["Elle reste bloquée sur le logo", "Redémarrage complet, puis menu de dépannage au démarrage (étape 3)."]
    ],
    symptome: "La Xbox ne réagit pas, bipe sans démarrer, ou reste bloquée sur l'écran de démarrage.",
    causes: ["Prise, multiprise ou câble d'alimentation", "Bloc d'alimentation externe (Xbox One d'origine)", "Console bloquée ou mise à jour interrompue", "Panne interne"],
    verifs: ["Brancher sur une prise murale, testée avec un autre appareil", "Xbox One d'origine : regarder le voyant du bloc d'alimentation. Débrancher tout 10 secondes, puis rebrancher seulement le bloc au mur : voyant éteint ou orange clignotant = bloc à remplacer", "Voyant de la console allumé mais écran noir : le problème vient plutôt de l'image, voir la fiche « Console : pas d'image sur la TV » plus bas"],
    etapes: ["Redémarrage complet : maintenir le bouton Xbox de la console environ 10 secondes, débrancher le câble, attendre au moins 10 secondes, rebrancher et rallumer.", "Débrancher tous les accessoires USB, vérifier que le câble d'alimentation est celui d'origine et qu'il est bien enfoncé des deux côtés.", "Bloquée au démarrage : ouvrir le menu de dépannage. Débrancher la console 30 secondes et la rebrancher. Maintenir les boutons Coupler + Éjecter (Coupler seul sur Series S et One S All-Digital), appuyer sur le bouton Xbox, et garder les boutons enfoncés 10 à 15 secondes, jusqu'au deuxième son.", "Dans ce menu : « Réinitialiser la Xbox », puis « Conserver les jeux et les applications ».", "Toujours rien : contacter l'assistance Xbox."],
    precautions: ["Ne pas ouvrir la console ni le bloc d'alimentation : risque électrique.", "La remise aux paramètres d'usine efface les comptes, les sauvegardes non synchronisées et les réglages : seulement en dernier recours."],
    proches: ["co-pas-image", "co-surchauffe"],
    diag: { type: "console", id: "c-allume-pas", plateforme: "xbox" }
  },

  /* ---------- Nintendo ---------- */
  {
    id: "co-switch-allumage", titre: "Nintendo Switch qui ne s'allume plus", cats: ["nintendo", "alim"], icone: "🔴", niveau: 1,
    symptome: "Écran noir, aucune réaction au bouton POWER.",
    causes: ["Batterie complètement vide", "Console figée", "Chargeur non officiel ou défectueux"],
    verifs: ["Utiliser l'adaptateur secteur officiel branché au mur"],
    etapes: ["Laisser charger au moins 30 minutes, idéalement une heure.", "Maintenir POWER environ 12 secondes pour forcer l'arrêt, puis appuyer une fois.", "Essayer le mode maintenance (Volume + et − maintenus, puis POWER).", "Contacter l'assistance Nintendo si rien ne fonctionne."],
    precautions: ["Ne pas utiliser de chargeur bas de gamme non compatible.", "Ne pas ouvrir la console (batterie lithium)."],
    diag: { type: "console", id: "c-allume-pas", plateforme: "nintendo" }
  },

  /* ---------- Fiches communes aux consoles ---------- */
  {
    id: "co-pas-image", titre: "Console : pas d'image sur la TV", cats: ["ps", "xbox", "nintendo", "ecran"], icone: "📺", niveau: 1,
    symptome: "La console est allumée mais la TV n'affiche rien.",
    causes: ["Mauvaise source TV", "Câble HDMI", "Appareil intermédiaire (barre de son)", "Format vidéo incompatible", "Port HDMI endommagé"],
    verifs: ["Source de la TV", "Branchement direct sans barre de son", "Autre câble et autre entrée HDMI"],
    etapes: ["PlayStation : mode sans échec > Changer la sortie vidéo / la résolution.", "Xbox : console éteinte, maintenir Xbox + Éjecter (Series S : Couplage) jusqu'au deuxième bip pour démarrer en basse résolution.", "Switch : débrancher le dock 30 secondes, rebrancher dans l'ordre secteur > HDMI > console. La Switch Lite ne sort pas sur TV.", "Inspecter le port HDMI de la console avec une lampe."],
    precautions: ["Port HDMI abîmé : réparation par un professionnel (micro-soudure)."],
    diag: { type: "console", id: "c-pas-image" }
  },
  {
    id: "co-surchauffe", video: "console-eteint", titre: "Console qui chauffe ou fait du bruit", cats: ["ps", "xbox", "nintendo", "temp"], icone: "🔥", niveau: 1,
    symptome: "Message de température, ventilateur bruyant, arrêts.",
    causes: ["Meuble fermé ou aérations bouchées", "Poussière", "Pièce chaude"],
    verifs: ["Espace libre autour de la console", "Pas de source de chaleur à proximité"],
    etapes: ["Installer la console dans un endroit dégagé.", "Console éteinte et débranchée : dépoussiérer les grilles extérieures (bombe d'air sec ou aspirateur avec brosse).", "PS5 : suivre la procédure officielle Sony pour retirer les caches et aspirer les récupérateurs de poussière.", "Switch : retirer la coque de protection en jeu, laisser le dock aéré.", "Mettre à jour le logiciel système."],
    precautions: ["Ne pas ouvrir la console au-delà de ce que le fabricant autorise.", "PS5 : ne jamais toucher au dissipateur ni au métal liquide."],
    diag: { type: "console", id: "c-surchauffe" }
  },
  {
    id: "co-lecteur", titre: "Disque ou cartouche non lu", cats: ["ps", "xbox", "nintendo"], icone: "💿", niveau: 1,
    symptome: "Jeu non reconnu, message d'erreur, disque bloqué.",
    causes: ["Disque sale ou rayé", "Jeu incompatible", "Logiciel système", "Lecteur défectueux", "Modèle sans lecteur"],
    verifs: ["Tester un autre jeu", "Vérifier la compatibilité du jeu avec la console"],
    etapes: ["Nettoyer le disque avec une microfibre, du centre vers l'extérieur.", "Mettre à jour et redémarrer complètement la console.", "PlayStation : reconstruire la base de données en mode sans échec.", "Xbox : effacer le stockage persistant Blu-ray dans les paramètres.", "Switch : réinsérer la cartouche, tester une autre cartouche, mettre à jour.", "Disque coincé : suivre uniquement la procédure officielle d'éjection."],
    precautions: ["Ne jamais introduire d'objet dans la fente du lecteur.", "Ne pas insérer un disque fissuré."],
    diag: { type: "console", id: "c-lecteur" }
  },
  {
    id: "co-internet", titre: "Console : problèmes de connexion", cats: ["ps", "xbox", "nintendo", "reseau"], icone: "🌐", niveau: 1,
    symptome: "Connexion impossible, lente, ou jeu en ligne qui ne fonctionne pas.",
    causes: ["Box", "Wi-Fi trop faible", "Panne du service en ligne", "Abonnement expiré", "NAT restrictif"],
    verifs: ["Les autres appareils ont-ils Internet ?", "La page d'état du service en ligne signale-t-elle une panne ?"],
    etapes: ["Lancer le test de connexion intégré de la console.", "Redémarrer la box et la console.", "Supprimer puis reconfigurer le Wi-Fi.", "Rapprocher la console de la box ou passer en câble Ethernet.", "Vérifier l'abonnement nécessaire au jeu en ligne."],
    precautions: ["Ne jamais communiquer vos identifiants à une personne qui prétend réparer votre compte."],
    diag: { type: "console", id: "c-internet" }
  },
  {
    id: "co-blocages", titre: "Console qui plante ou redémarre", cats: ["ps", "xbox", "nintendo"], icone: "🧊", niveau: 2,
    symptome: "Écran figé, retours au menu, redémarrages inattendus.",
    causes: ["Jeu ou logiciel système pas à jour", "Stockage plein", "Données endommagées", "Surchauffe", "Carte microSD défectueuse (Switch)"],
    verifs: ["Le problème touche-t-il un seul jeu ou tous ?", "Espace de stockage disponible"],
    etapes: ["Mettre à jour le jeu et la console.", "Libérer de l'espace de stockage.", "Redémarrage complet.", "PlayStation : reconstruire la base de données. Xbox : réinitialiser en conservant jeux et applications. Switch : retirer la microSD, puis mode maintenance si nécessaire.", "Contacter l'assistance avant toute initialisation complète."],
    precautions: ["Vérifier que vos sauvegardes sont synchronisées avant toute réinitialisation."],
    diag: { type: "console", id: "c-bloque" }
  },
  {
    id: "co-manette", titre: "Manette qui clignote ou ne se connecte pas", cats: ["ps", "xbox", "nintendo"], icone: "🕹️", niveau: 1,
    seo: "Manette qui clignote ou ne se connecte pas : PS3, PS4, Xbox",
    desc: "La manette clignote mais ne se connecte pas ? Ce que veut dire le clignotement et comment la reconnecter : PS3, PS4, PS5, Xbox et Switch.",
    reponse: [
      ["PS3", "Avec le câble, un clignotement lent veut dire qu'elle charge : c'est normal. Un clignotement rapide veut dire batterie vide. Pour la connecter : PS3 allumée, brancher la manette en USB, puis appuyer sur la touche PS."],
      ["PS4 et PS5", "Console allumée, brancher la manette avec un câble USB qui transmet les données, puis appuyer sur la touche PS. Toujours rien ? La réinitialiser (étape 2)."],
      ["Xbox", "Le bouton Xbox qui clignote cherche une console. Appuyer sur le bouton Coupler de la console puis, dans les 20 secondes, maintenir celui de la manette jusqu'à ce que le bouton Xbox clignote. Il reste allumé une fois connecté."],
      ["Switch", "Fixer les Joy-Con à la console. Manette Pro : la brancher en USB au dock, puis appuyer sur A."]
    ],
    symptome: "La manette clignote, reste éteinte, n'est pas reconnue ou se déconnecte toute seule.",
    causes: ["Batterie ou piles vides", "Manette déjà associée à une autre console, à un téléphone ou à un PC", "Câble qui charge seulement, sans transmettre les données", "Manette bloquée, à réinitialiser"],
    verifs: ["Charger la manette, ou mettre des piles neuves (Xbox)", "Essayer un autre câble USB : beaucoup de câbles ne font que charger", "Tester une autre manette sur la même console"],
    etapes: ["PS3, PS4, PS5 : console allumée, brancher la manette en USB et appuyer sur la touche PS. Une fois associée, le câble peut être retiré si la batterie est assez chargée.", "Toujours rien sur PS4 ou PS5 : éteindre la console, débrancher la manette, puis appuyer au moins 5 secondes avec un trombone dans le petit trou au dos (PS5 : à côté du logo Sony). Rebrancher en USB et appuyer sur PS. La manette PS3 a aussi un petit trou de réinitialisation au dos.", "Xbox, si le couplage ne marche pas : maintenir le bouton Xbox de la console environ 10 secondes, la débrancher 30 secondes, la rallumer et recommencer. Essayer aussi la manette en USB, avec un câble qui transmet les données.", "Switch : appuyer une fois sur le bouton SYNC de la manette, puis sur un autre bouton pour la rallumer. Ensuite, menu Manettes > Changer style/ordre pour l'associer de nouveau.", "Mettre à jour la console et la manette, puis réessayer.", "Stick qui bouge tout seul : ce n'est pas un problème de connexion, voir la fiche « Manette qui dérive » plus bas."],
    precautions: ["Trou de réinitialisation : appuyer doucement, sans forcer.", "Manette encore sous garantie : ne pas l'ouvrir, contacter le fabricant."],
    proches: ["co-manette-derive"],
    diag: { type: "console", id: "c-manette" }
  },
  /* ---------- Fiches des Shorts (décembre 2026) ---------- */
  {
    id: "perf-ecran-144hz", video: "144hz", titre: "Écran 144 Hz bloqué à 60 Hz", cats: ["ecran", "perf"], icone: "🖥️", niveau: 1,
    symptome: "Ton écran est vendu en 144 Hz (ou plus), mais les mouvements ne sont pas plus fluides qu'avant.",
    causes: ["Windows règle souvent l'écran sur 60 Hz par défaut", "Câble HDMI trop ancien ou câble DisplayPort de mauvaise qualité", "Câble branché sur la carte mère au lieu de la carte graphique", "Images par seconde limitées dans le jeu (synchronisation verticale)"],
    verifs: ["Lire la fréquence maximale sur la fiche technique de l'écran (144, 165, 240 Hz…)", "Vérifier que le câble est branché sur la carte graphique", "Regarder le type de câble : DisplayPort conseillé"],
    etapes: ["Clic droit sur le bureau → Paramètres d'affichage → Affichage avancé.", "Dans « Choisir une fréquence d'actualisation », sélectionner la valeur la plus haute (144 Hz ou plus).", "Si la valeur n'apparaît pas : brancher l'écran en DisplayPort, ou avec un câble HDMI 2.0 ou plus récent.", "Dans chaque jeu, vérifier la fréquence et la limite d'images par seconde, et couper la synchronisation verticale si elle bloque à 60.", "Tester la fluidité avec un site de test d'écran (par exemple « UFO test »)."],
    precautions: ["Si l'écran devient noir après un changement, attendre 15 secondes : Windows revient tout seul au réglage précédent.", "Ne pas forcer une fréquence que l'écran ne prend pas en charge."]
  },
  {
    id: "perf-effets-visuels", video: "effets-visuels", titre: "Windows plus réactif : réduire les effets visuels", cats: ["perf", "windows"], icone: "⚡", niveau: 1,
    symptome: "Les fenêtres et les menus s'ouvrent avec un temps de retard, surtout sur un vieux PC.",
    causes: ["Animations, ombres et transparence de Windows gourmandes", "Carte graphique intégrée peu puissante ou peu de mémoire vive"],
    verifs: ["Le ralentissement touche-t-il surtout l'ouverture des fenêtres et des menus ?"],
    etapes: ["Win + R → taper sysdm.cpl → Entrée.", "Onglet « Paramètres système avancés » → Performances → Paramètres.", "Cocher « Ajuster afin d'obtenir les meilleures performances ».", "Recocher « Lisser les polices d'écran » pour garder un texte net.", "Valider avec OK : le changement est immédiat."],
    precautions: ["Pour revenir en arrière : même chemin, puis « Laisser Windows choisir la meilleure configuration »."]
  },
  {
    id: "perf-mode-alimentation", video: "mode-alim", titre: "Mode d'alimentation : Windows bride ton PC", cats: ["perf", "windows"], icone: "🐢", niveau: 1,
    symptome: "Le PC semble moins rapide que prévu en jeu, surtout un PC portable.",
    causes: ["Mode d'alimentation réglé sur « Équilibré » ou sur l'économie d'énergie", "PC portable sur batterie : Windows réduit la puissance du processeur"],
    verifs: ["Win + I → Système → Alimentation : regarder le « Mode d'alimentation »"],
    etapes: ["Win + I → Système → Alimentation (ou Alimentation et batterie).", "Mode d'alimentation : choisir « Performances optimales ».", "PC portable : jouer branché sur secteur.", "Certains portables ont aussi l'appli du fabricant (Armoury Crate, Lenovo Vantage…) avec son propre mode performance : le régler aussi."],
    precautions: ["Un peu plus de consommation et de bruit en échange.", "Sur batterie, revenir en mode Équilibré pour garder de l'autonomie."]
  },
  {
    id: "perf-applis-demarrage", video: "applis-cachees", titre: "Applis qui tournent en cachette au démarrage", cats: ["perf", "windows"], icone: "👻", niveau: 1,
    symptome: "Le PC met longtemps à démarrer et plein d'icônes apparaissent près de l'horloge.",
    causes: ["Logiciels réglés pour se lancer avec Windows (Steam, Discord, Spotify…)", "Applis autorisées à tourner en arrière-plan"],
    verifs: ["Ctrl + Maj + Échap → Applications de démarrage : regarder la colonne « Impact sur le démarrage »"],
    etapes: ["Ctrl + Maj + Échap → Applications de démarrage.", "Clic droit sur ce qui ne sert pas dès le démarrage → Désactiver.", "Paramètres → Applications → Applications installées → « … » de l'appli → Options avancées → « Laisser cette application s'exécuter en arrière-plan » : Jamais.", "Redémarrer et comparer le temps de démarrage.", "Pour aller plus loin : Autoruns (page Téléchargements)."],
    precautions: ["Ne jamais désactiver l'antivirus, les pilotes (audio, NVIDIA, AMD, Intel) ni le pavé tactile d'un portable.", "Désactiver n'est pas désinstaller : on peut tout réactiver."]
  },
  {
    id: "perf-ram-expo", video: "ram-expo", titre: "RAM bridée : activer EXPO ou XMP dans le BIOS", cats: ["perf"], icone: "💾", niveau: 2,
    symptome: "Ta RAM est vendue en 6000 MHz (ou 3200 MHz), mais Windows indique une vitesse plus basse.",
    causes: ["Le profil EXPO (AMD) ou XMP (Intel) n'est pas activé dans le BIOS : la RAM tourne à la vitesse standard"],
    verifs: ["Ctrl + Maj + Échap → Performances → Mémoire : lire la « Vitesse »", "Comparer avec la vitesse écrite sur la boîte ou sur la barrette"],
    etapes: ["Redémarrer et entrer dans le BIOS (touche Suppr ou F2 dès l'allumage).", "Chercher EXPO (cartes mères AMD) ou XMP (Intel), souvent sur la page d'accueil ou dans les réglages mémoire.", "Choisir le profil 1.", "Enregistrer et quitter (souvent F10).", "Vérifier la nouvelle vitesse dans le Gestionnaire des tâches."],
    precautions: ["Le premier démarrage peut être long (la carte mère teste la mémoire) : ne pas couper le PC.", "Si le PC plante ou redémarre en boucle : désactiver le profil, ou mettre à jour le BIOS.", "Ne pas modifier les tensions à la main sans savoir ce que l'on fait."]
  },
  {
    id: "pc-redemarre", video: "pc-redemarre", titre: "PC qui redémarre tout seul", cats: ["alim", "windows"], icone: "🔁", niveau: 2,
    symptome: "Le PC redémarre sans prévenir, parfois en plein jeu, sans message d'erreur.",
    causes: ["Surchauffe du processeur ou de la carte graphique", "Alimentation fatiguée ou trop faible", "RAM instable (profil EXPO/XMP)", "Pilote ou mise à jour défectueux"],
    verifs: ["Le redémarrage arrive-t-il surtout en jeu, quand le PC force ?", "Le PC a-t-il été dépoussiéré récemment ?"],
    etapes: ["Surveiller les températures avec HWMonitor : au-delà de 90 °C, c'est la surchauffe.", "Afficher l'écran bleu au lieu du redémarrage : Win + R → sysdm.cpl → Paramètres système avancés → Démarrage et récupération → Paramètres → décocher « Redémarrer automatiquement ».", "Observateur d'événements → Journaux Windows → Système : « Kernel-Power 41 » signale une coupure brutale.", "Désactiver le profil EXPO/XMP dans le BIOS pour tester la RAM.", "Mettre à jour le pilote graphique et Windows.", "Si tout est normal : tester l'alimentation (testeur ATX ou alimentation de prêt)."],
    precautions: ["Ne jamais ouvrir le bloc d'alimentation.", "Noter le code affiché sur l'écran bleu : il aide à trouver la cause."],
    diag: { type: "pc", id: "pc-demarre-pas" }
  },
  {
    id: "win-disque-plein", video: "stockage", titre: "Disque plein : libérer de la place sans risque", cats: ["stockage", "windows"], icone: "🧹", niveau: 1,
    symptome: "Windows affiche « Espace disque insuffisant », le disque C: est en rouge et le PC ralentit.",
    causes: ["Fichiers temporaires et restes de mises à jour", "Dossier Téléchargements rempli", "Corbeille jamais vidée", "Jeux et logiciels volumineux oubliés"],
    verifs: ["Explorateur → Ce PC : regarder l'espace libre de C:", "Garder au moins 10 à 15 % d'espace libre sur le disque système"],
    etapes: ["Win + I → Système → Stockage.", "Ouvrir « Recommandations de nettoyage » : Fichiers temporaires et Corbeille se suppriment sans risque.", "Dossier Téléchargements : vérifier son contenu avant de cocher, ce sont tes propres fichiers.", "Désinstaller les jeux et logiciels inutilisés (Paramètres → Applications).", "Activer l'« Assistant Stockage » pour un ménage automatique.", "Pour voir ce qui prend de la place : WizTree (gratuit, page Téléchargements)."],
    precautions: ["Ne jamais supprimer à la main des fichiers dans C:\\Windows ou Program Files.", "Sauvegarder les fichiers importants avant un grand ménage."]
  },
  {
    id: "win-mises-a-jour", video: "windows-update", titre: "Windows Update : vérifier que ton PC est à jour", cats: ["windows"], icone: "🛡️", niveau: 1,
    symptome: "Windows signale des mises à jour en attente, ou tu ne sais pas si ton PC est bien protégé.",
    causes: ["Mises à jour en pause ou reportées", "Redémarrage jamais fait après une mise à jour", "Pas assez d'espace disque pour les télécharger"],
    verifs: ["Win + I → Windows Update : lire le message en haut", "Garder au moins 20 Go libres sur C:"],
    etapes: ["Win + I → Windows Update → « Rechercher des mises à jour ».", "Installer, puis redémarrer le PC (un simple arrêt ne suffit pas toujours).", "Options avancées → Mises à jour facultatives : on y trouve souvent des pilotes.", "Si une mise à jour bloque : Système → Résolution des problèmes → Autres utilitaires de résolution des problèmes → Windows Update.", "Mettre aussi à jour le pilote graphique (NVIDIA App ou AMD Adrenalin)."],
    precautions: ["Ne jamais éteindre le PC pendant l'installation d'une mise à jour.", "Ne télécharger les mises à jour que depuis Windows Update ou le site officiel du fabricant."]
  },
  {
    id: "win-winget", video: "winget", titre: "Mettre à jour tous ses logiciels avec winget", cats: ["windows"], icone: "💻", niveau: 1,
    symptome: "Tes logiciels ne sont pas à jour, et les mettre à jour un par un prend du temps.",
    causes: ["Beaucoup de logiciels n'ont pas de mise à jour automatique"],
    verifs: ["winget est déjà intégré à Windows 10 et 11 récents (« Programme d'installation d'application »)"],
    etapes: ["Clic droit sur Démarrer → Terminal (administrateur).", "Taper winget upgrade : la liste des mises à jour disponibles s'affiche.", "Taper winget upgrade --all : tout se met à jour d'un coup.", "Pour un seul logiciel : winget upgrade suivi de l'Id affiché dans la liste.", "Redémarrer le PC à la fin."],
    precautions: ["Fermer les logiciels avant de lancer la mise à jour.", "Certains logiciels ne sont pas reconnus : les mettre à jour à la main.", "Si la commande winget est introuvable : mettre à jour « Programme d'installation d'application » dans le Microsoft Store."]
  },
  {
    id: "co-manette-derive", video: "manette-derive", titre: "Manette qui dérive (stick drift)", cats: ["ps", "xbox", "nintendo"], icone: "🎮", niveau: 2,
    symptome: "Le personnage ou la caméra bouge tout seul alors qu'on ne touche pas au stick.",
    causes: ["Usure du module du stick", "Poussière ou saleté sous le capuchon du stick", "Calibrage décalé", "Manette pas à jour"],
    verifs: ["Le problème existe-t-il dans tous les jeux ?", "Tester la manette sur un autre appareil (PC ou autre console)"],
    etapes: ["Mettre à jour la manette (paramètres Accessoires ou Manettes de la console).", "Recalibrer le stick : Switch, Paramètres → Manettes et capteurs → Calibrer les sticks ; PC, Win + R → joy.cpl.", "Manette éteinte : souffler de l'air sec autour du stick en le faisant tourner.", "Dans le jeu, augmenter la « zone morte » du stick si l'option existe.", "Manette achetée neuve il y a moins de 2 ans : faire jouer la garantie légale.", "En dernier recours : remplacer le module du stick."],
    precautions: ["Ouvrir la manette annule la garantie.", "Ne pas pulvériser de liquide dans le stick.", "Le remplacement d'un stick nécessite souvent de la soudure."],
    diag: { type: "console", id: "c-manette" }
  }
];
