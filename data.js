/* ============================================================
   BROYE 3D — Formation des équipes
   Données projet, postes, glossaire, contacts.
   Sources : PEP 124030 (Draft 2, 24/11/2026), présentation équipe
   du 02/11/2026, fiche mémo sweep, planning prévisionnel du 30/11/2026.
   Pour mettre à jour un chiffre : le modifier ici (et bumper ?v= dans index.html).
   ============================================================ */
window.APP = window.APP || {};

APP.PROJET = {
  nom: "BROYE 3D",
  ref: "124030-SGE-Broye",
  titre: "Acquisition sismique 3D Payerne-Avenches",
  client: "Swiss Geo Energy SA (SGE)",
  majPlanning: "30/11/2026",
  debutProduction: "2027-01-18",
  chiffres: [
    { v: "≈ 500 km²", l: "emprise sources + récepteurs, lacs compris" },
    { v: "68", l: "communes (VD, FR, BE)" },
    { v: "≈ 32 000", l: "points vibrés (VP) terrestres" },
    { v: "≈ 72 000", l: "stations récepteurs terrestres" },
    { v: "10 161", l: "tirs airgun sur les lacs" },
    { v: "47 000", l: "capteurs sans fil (nodes) mobilisés" },
    { v: "8", l: "vibrateurs Mark IV (6 + 2 réserve)" },
    { v: "≈ 105", l: "personnes au pic (70 jour, 35 nuit)" }
  ],
  // Frise : date ISO de début, fin facultative
  frise: [
    { d: "2026-11-02", f: "2026-12-04", t: "Topographie : implantation des points en forêt", c: "topo" },
    { d: "2026-12-07", f: "2026-12-19", t: "Pose des nodes Geo2X (5 équipes)", c: "nodes" },
    { d: "2026-12-21", f: "2027-01-02", t: "Pause de Noël", c: "pause" },
    { d: "2027-01-04", f: "2027-01-16", t: "Reprise de la pose (7 équipes), arrivée du matériel lacustre", c: "nodes" },
    { d: "2027-01-11", f: "2027-01-16", t: "Audits matériel, capteurs loués, hydrophones Morat", c: "audit" },
    { d: "2027-01-18", t: "Début de la production (vibro de nuit, airgun de jour)", c: "prod", star: true },
    { d: "2027-01-18", f: "2027-01-25", t: "Airgun sur le lac de Morat", c: "lac" },
    { d: "2027-01-26", t: "Nuit basse fréquence — zone Nord", c: "bf" },
    { d: "2027-01-31", t: "Nuit basse fréquence — zone Sud", c: "bf" },
    { d: "2027-02-08", f: "2027-02-13", t: "Airgun sur le lac de Neuchâtel", c: "lac" },
    { d: "2027-03-03", t: "Fin prévisionnelle des tirs vibro", c: "prod", star: true },
    { d: "2027-03-05", t: "Fin prévisionnelle du ramassage des capteurs", c: "nodes" },
    { d: "2027-03-17", t: "Fin de la démobilisation", c: "pause" },
    { d: "2027-03-31", t: "Livraison des données terrain", c: "audit" }
  ],
  lieux: [
    { n: "Base logistique — Payerne", ll: [46.81439, 6.93151], d: "Halle K, site swisspor, Rue de la Boverie 51. Départ et retour des équipes de jour, stockage et téléchargement des capteurs." },
    { n: "Bureaux GTGI — Yverdon-les-Bains", ll: [46.7785, 6.6410], d: "Siège, salle de réunion, observer de nuit, 8 NESTs (jusqu'à 3 600 capteurs/jour)." },
    { n: "Base lacustre — Estavayer-le-Lac", ll: [46.8490, 6.8460], d: "Opérations sur le lac de Neuchâtel (S3)." },
    { n: "Base lacustre — Vully-les-Lacs", ll: [46.9440, 7.0750], d: "Opérations sur le lac de Morat (S3)." },
    { n: "Aérodrome de Payerne", ll: [46.8432, 6.9150], d: "Site sensible : coordination détaillée, autorisations d'accès nominatives." }
  ]
};

/* ---------------- POSTES ----------------
   modules : identifiants de APP.MODULES (le tronc commun est ajouté automatiquement) */
APP.TRONC = ["projet", "sismique", "planning", "securite", "communication"];

APP.GROUPES = [
  { id: "topo", label: "Topographie", color: "#3b82c4" },
  { id: "spread", label: "Capteurs (spread)", color: "#2f8f83" },
  { id: "vibro", label: "Vibrosismique (nuit)", color: "#e8862a" },
  { id: "office", label: "Office & support", color: "#7a6fbf" }
];

APP.POSTES = [
  { id: "topo", g: "topo", label: "Topographe", shift: "Jour", periode: "02.11 → 04.12 (implantation), puis 1 topographe par équipe de pose", effectif: "6 en novembre",
    mission: "Implanter et mesurer les points (récepteurs et sources), en forêt dès novembre puis lors de la pose au sein d'une équipe line crew. Chaque topographe travaille seul en novembre.",
    modules: ["topo", "nodes"] },
  { id: "topo-assist", g: "topo", label: "Assistant topo / chauffeur", shift: "Jour", periode: "dès 02.11", effectif: "2",
    mission: "Conduire et appuyer les topographes : transport, marquage, consommables (flags, sprays, jalons), aide au déchargement des données.",
    modules: ["topo"] },
  { id: "linecrew", g: "spread", label: "Line crew — pose & ramassage", shift: "Jour", periode: "07.12 → 05.03", effectif: "5 équipes en déc., 7 en janv., 10 en production",
    mission: "Poser, allumer et assigner les nodes, puis les ramasser. Une équipe = chef d'équipe / topographe, chauffeur, troueur / planteur, porteur / initialiseur ; 240 poses max par jour.",
    modules: ["nodes"] },
  { id: "relayout", g: "spread", label: "Crew pickup / relayout", shift: "Jour", periode: "18.01 → 03.03", effectif: "9 (3 équipes de 3)",
    mission: "Échanger (harvest) les capteurs en cours d'acquisition avant la fin de leur batterie, selon le planning de rotation fourni 24 h à l'avance.",
    modules: ["nodes", "relayout"] },
  { id: "linecheck", g: "spread", label: "Line checker", shift: "Jour", periode: "16.01 → 07.03", effectif: "8 (2 chauffeurs + 6)",
    mission: "Contrôler la présence, le couplage et la batterie des capteurs posés, en priorité dans les zones exposées ; remplacer et documenter chaque impact.",
    modules: ["nodes", "linecheck"] },
  { id: "sr", g: "spread", label: "Search & rescue", shift: "Jour", periode: "18.01 → 05.03", effectif: "2",
    mission: "Retrouver les capteurs perdus ou introuvables pendant le roll-along et au ramassage (DGPS, détecteur de métal).",
    modules: ["nodes", "linecheck"] },
  { id: "noise", g: "spread", label: "Noise monitoring", shift: "Nuit", periode: "18.01 → 03.03", effectif: "2 (1 chauffeur + 1 monitor)",
    mission: "Déployer, déplacer et entretenir les nodes de monitoring de bruit (transmission 4G/5G) et suivre le bruit ambiant pendant les tirs.",
    modules: ["noise", "vibro"] },

  { id: "vib-driver", g: "vibro", label: "Chauffeur vibrateur", shift: "Nuit", periode: "18.01 → 03.03", effectif: "2 par flotte",
    mission: "Conduire le Mark IV sur le vibpath, vibrer au bon code sur la position indiquée par le vibpusher, suivre à la lettre les consignes radio (PPV, traffic control).",
    modules: ["vibro", "vibpush", "ppv", "bf", "meca"] },
  { id: "vibpush", g: "vibro", label: "Vibpusher", shift: "Nuit", periode: "18.01 → 03.03", effectif: "1 par flotte",
    mission: "Chef de flotte à pied : positionne les camions, contrôle obstacles et regards, coordonne chauffeurs, PPV et traffic control, garantit la sécurité autour des vibrateurs.",
    modules: ["vibro", "vibpush", "ppv", "traffic", "bf"] },
  { id: "ppv", g: "vibro", label: "Opérateur PPV", shift: "Nuit", periode: "18.01 → 03.03", effectif: "1 par flotte",
    mission: "Mesurer les vibrations (PPV) près des bâtiments et faire appliquer les seuils en temps réel par radio.",
    modules: ["vibro", "ppv"] },
  { id: "rabbit", g: "vibro", label: "Rabbit", shift: "Nuit", periode: "18.01 → 03.03", effectif: "1 par flotte",
    mission: "Éclaireur de la flotte : précède les vibrateurs sur le vibpath, vérifie les accès et les points marqués, signale les obstacles au vibpusher.",
    modules: ["vibro", "vibpush", "traffic"] },
  { id: "tc", g: "vibro", label: "Traffic control", shift: "Nuit", periode: "18.01 → 03.03", effectif: "2 par flotte",
    mission: "Sécuriser le chantier mobile sur route : palettes, bâtons lumineux, triopans, coordination radio sur la fréquence dédiée.",
    modules: ["traffic", "vibro"] },
  { id: "chef-nuit", g: "vibro", label: "Chef de nuit", shift: "Nuit", periode: "18.01 → 03.03", effectif: "1",
    mission: "Responsable des opérations de nuit : flottes, vibpaths, maintenance, données de la nuit et application des règles HSSE.",
    modules: ["vibro", "vibpush", "ppv", "traffic", "bf", "meca", "data"] },
  { id: "observer", g: "vibro", label: "Observer", shift: "Nuit", periode: "18.01 → 03.03", effectif: "1",
    mission: "Depuis les bureaux d'Yverdon : suivre en temps réel les camions et les retours vibrateurs (position, force), tenir l'observer log.",
    modules: ["vibro", "ppv", "bf", "data"] },
  { id: "meca", g: "vibro", label: "Mécanicien", shift: "Jour ou nuit", periode: "04.01 → 05.03 (jour), 18.01 → 03.03 (nuit)", effectif: "2 jour + 2 nuit",
    mission: "Maintenir les vibrateurs et véhicules sur les places de stationnement, assurer les pleins selon les procédures.",
    modules: ["meca", "vibro"] },
  { id: "vibtech", g: "vibro", label: "Vibtech (électronique)", shift: "Nuit", periode: "11.01 → 03.03", effectif: "2",
    mission: "Électroniques Force 3, audit de démarrage des vibrateurs, qualité de la vibration et des retours vibrateurs.",
    modules: ["vibro", "meca", "bf", "data"] },

  { id: "data", g: "office", label: "Data manager / harvesting", shift: "Jour", periode: "18.01 → 05.03", effectif: "2",
    mission: "Télécharger, recharger et préparer les capteurs, gérer les données du spread et le stock prêt à déployer.",
    modules: ["data", "nodes", "relayout"] },
  { id: "qc", g: "office", label: "Data QC", shift: "Jour", periode: "18.01 → 03.03", effectif: "1",
    mission: "Valider la cohérence des données entre départements, produire les rapports QC quotidiens et les fichiers SPS.",
    modules: ["data", "vibro", "ppv", "topo", "lacustre"] },
  { id: "sig", g: "office", label: "Responsable SIG", shift: "Jour", periode: "04.01 → 17.03", effectif: "1,5",
    mission: "Projet QGIS, preplot, vibpaths et cartes ; intégration quotidienne du permittage et des modifications.",
    modules: ["data", "topo", "permit", "vibro"] },
  { id: "hse", g: "office", label: "HSE", shift: "Jour ou nuit", periode: "03.11 → 17.03", effectif: "1 prépa, puis 1 jour + 1 nuit",
    mission: "Inductions, toolbox, suivi des EPI/EPC, des procédures et des incidents pour tous les départements.",
    modules: ["hse", "traffic", "meca", "nodes", "vibro"] },
  { id: "logistique", g: "office", label: "Logisticien", shift: "Jour", periode: "04.01 → 17.03", effectif: "1",
    mission: "Base de Payerne, véhicules, consommables, EPI, logements de nuit, démobilisation.",
    modules: ["logistique", "nodes"] },
  { id: "permit", g: "office", label: "Permitteur", shift: "Jour (et nuit en permit online)", periode: "tout le projet", effectif: "6 permitteurs terrain",
    mission: "Obtenir et suivre les autorisations des parcelles, accompagner les équipes (permit online), gérer la hotline, les réclamations et les dégâts.",
    modules: ["permit", "nodes", "vibro"] },
  { id: "mgmt", g: "office", label: "Party chief / Party manager", shift: "Jour", periode: "30.11 → 17.03", effectif: "1 + 2",
    mission: "Piloter l'ensemble des départements, le planning, la relation client et les rapports.",
    modules: ["topo", "nodes", "relayout", "linecheck", "vibro", "vibpush", "ppv", "traffic", "bf", "meca", "data", "permit", "lacustre", "hse", "logistique", "noise"] }
];

/* ---------------- CONTACTS ---------------- */
APP.CONTACTS = {
  roles: [
    { r: "Project Manager", m: "management-broye@gtgi.ch", resp: "V. Métraux", sup: "J. Reymond" },
    { r: "PC Permit", m: "permit-broye@gtgi.ch", resp: "—", sup: "—" },
    { r: "PC Acquisition", m: "acquisition-broye@gtgi.ch", resp: "T. Flament", sup: "—" },
    { r: "HSE", m: "hse-broye@gtgi.ch", resp: "M. Beck", sup: "à définir" },
    { r: "GIS", m: "gis-broye@gtgi.ch", resp: "S. Ghinet", sup: "—" },
    { r: "QC", m: "qc-broye@gtgi.ch", resp: "R. Meghezi", sup: "V. Métraux / M. Menichelli" },
    { r: "Admin", m: "admin-broye@gtgi.ch", resp: "F. Sendall", sup: "K. Stämpfli" }
  ],
  hotline: "079 536 43 21",
  urgences: [
    { n: "144", l: "Ambulance" }, { n: "117", l: "Police" }, { n: "118", l: "Pompiers" },
    { n: "1414", l: "Rega (hélicoptère)" }, { n: "145", l: "Tox Info Suisse" }, { n: "112", l: "Numéro d'urgence européen" }
  ]
};

/* ---------------- GLOSSAIRE / FLASHCARDS ---------------- */
APP.GLOSSAIRE = [
  ["VP", "Vibration Point : point de tir des vibrateurs. Environ 32 000 VP terrestres sur le projet."],
  ["SP", "Shot Point : point de tir airgun sur les lacs (10 161 au total)."],
  ["Node / capteur", "Récepteur sans fil autonome (Stryde) qui enregistre 24 h/24. 47 000 mobilisés."],
  ["Station RCV / SRC", "Position récepteur (RCV) ou source (SRC) définie par une ligne et une station."],
  ["UID", "Identifiant unique à 8 chiffres : numéro de ligne suivi du numéro de station (ligne 5010, station 1361 → 50101361)."],
  ["Preplot", "Positions théoriques des points, adaptées au terrain et au permittage, validées par le client."],
  ["Permittage", "Obtention des autorisations d'accès aux parcelles (capteurs, sources, passage, NO GO)."],
  ["NO GO", "Parcelle ou zone interdite : on n'y entre pas, on n'y pose rien."],
  ["Roll-along", "Le dispositif avance avec la production : on pose devant, on tire, on ramasse derrière."],
  ["Spread actif (5 km)", "Un VP n'est tiré que si tous les capteurs à moins de 5 km sont posés ; un capteur n'est ramassé que quand tous les tirs à moins de 5 km sont faits."],
  ["Flotte", "Groupe de vibrateurs qui tirent ensemble : 2 Mark IV en mode normal (3 flottes), 3 en mode BF (2 flottes)."],
  ["Sweep", "Signal émis par le vibrateur : 36 s de 5 à 85 Hz en production, 15 s en basse fréquence."],
  ["Stack", "Nombre de sweeps sur un même VP : 1 ou 2 selon le code (2 en zones quaternaires)."],
  ["Drive", "Force de vibration en % : 80 % ou 50 % selon le code."],
  ["Codes V1 à V8", "Combinaisons drive (80/50 %), nombre de vibrateurs (2/1) et stacks (1/2). V1 = 2 vibros, 80 %, 1 stack."],
  ["V9", "Code des points basse fréquence : 3 vibrateurs, sweep 15 s, 80 %, 1 stack."],
  ["K1 à K6", "Codes des points annulés (skip) : preplot, permitting, survey, layout, impact/vol, QC…"],
  ["ISS", "Independent Simultaneous Shooting : les flottes tirent en même temps, séparées de plus de 3 km."],
  ["Slip sweep", "Flottes entre 1,5 et 3 km : tir avec 12 s de décalage."],
  ["Flip-flop", "Flottes à moins de 1,5 km : elles tirent en alternance."],
  ["Mode BF", "Basse fréquence : passage supplémentaire sur une grille de 120 m, 2 flottes de 3 vibros, une nuit par zone."],
  ["Vibpath", "Cheminement de la flotte pour la nuit (séquence des VP, détours, retournements)."],
  ["Vibpusher", "Responsable de flotte à pied : positionne les camions et assure la sécurité autour."],
  ["Rabbit", "Éclaireur qui précède la flotte pour vérifier les accès et les points."],
  ["PPV", "Peak Particle Velocity : vitesse de vibration mesurée près des bâtiments, seuil 6 mm/s."],
  ["Traffic control", "Agents qui régulent la circulation autour du chantier mobile (palettes, bâtons lumineux)."],
  ["Triopan", "Panneau de signalisation pliable posé en amont et en aval du chantier."],
  ["Harvest", "Échange ou déchargement des capteurs : on remplace un capteur avant la fin de sa batterie."],
  ["Relayout", "Équipe qui échange les capteurs en cours d'acquisition (crew pickup)."],
  ["Line check", "Contrôle des capteurs posés : présence, couplage, batterie, impacts."],
  ["NEST", "Station de recharge / téléchargement des Stryde (8 à Yverdon, jusqu'à 3 600 capteurs par jour)."],
  ["SPS", "Format standard des fichiers de positions (.r récepteurs, .s sources, .x relations)."],
  ["Timebreak", "Horodatage GPS exact de chaque tir, indispensable pour extraire les données des nodes."],
  ["PSS", "Rapport des retours vibrateurs (Force 3) : force, distorsion, position de chaque VP."],
  ["Observer log", "Journal des tirs tenu la nuit : incidents, offsets, VP sautés."],
  ["DPR", "Daily Production Report : rapport de production quotidien envoyé au client."],
  ["Bird Dog", "Représentant du client qui valide la production de chaque jour."],
  ["Toolbox", "Réunion sécurité courte en début de poste (20h15 pour les équipes de tir)."],
  ["RTK fixe", "Mode GNSS précis au centimètre, obligatoire pour toutes les mesures topo."],
  ["PDOP", "Indicateur de géométrie satellites : doit rester inférieur à 10."],
  ["Hydrophone", "Récepteur posé au fond des lacs (1 296 au total : Morat 710, Neuchâtel 586)."],
  ["Airgun", "Canon à air utilisé comme source sur les lacs, de jour."],
  ["Green Team", "Équipe qui ramasse flags et jalons à la fin du projet."]
];

/* ---------------- PLANNING PAR POSTE ----------------
   Source : planning estimatif « Postes et effectifs », version du 30/11/2026.
   id = identifiant de ligne ; postes = identifiants APP.POSTES concernés (pour surligner « mon poste ») */
APP.PLANNING = {
  debut: "2026-10-26", fin: "2027-03-28",
  pauses: [{ d: "2026-12-21", f: "2027-01-02", t: "Pause de Noël" }],
  jalons: [
    { d: "2026-11-02", t: "Début topo" }, { d: "2026-12-07", t: "Début pose" }, { d: "2027-01-18", t: "Début production" },
    { d: "2027-01-26", t: "BF Nord" }, { d: "2027-01-31", t: "BF Sud" }, { d: "2027-03-03", t: "Fin des tirs" },
    { d: "2027-03-05", t: "Fin ramassage" }, { d: "2027-03-17", t: "Fin démob." }
  ],
  groupes: [
    { t: "Topographie", c: "#3b82c4", rows: [
      { l: "Topographie (implantation en forêt)", d: "2026-11-02", f: "2026-12-04", n: "6", s: "J", postes: ["topo", "topo-assist", "topo-chef"] }
    ] },
    { t: "Capteurs (spread)", c: "#2f8f83", rows: [
      { l: "Line crew — décembre (5 équipes × 4)", d: "2026-12-07", f: "2026-12-19", n: "20", s: "J", postes: ["linecrew", "topo"], note: "Pose des nodes Geo2X, ≈ 1 200 / jour" },
      { l: "Line crew — janvier à mars (base)", d: "2027-01-04", f: "2027-03-05", n: "21", s: "J", postes: ["linecrew", "topo"], note: "7 équipes en janvier (pose ≈ 1 680 / jour), 10 équipes dès le 18/01" },
      { l: "Line crew — personnel de nuit (04-16/01)", d: "2027-01-04", f: "2027-01-16", n: "7", s: "J", postes: ["vib-driver", "vibpush", "ppv", "rabbit", "tc", "chef-nuit"], note: "Personnel des flottes en line crew avant la production, puis de nuit dès le 18/01" },
      { l: "Line crew — remplacement des équipes de nuit", d: "2027-01-18", f: "2027-03-05", n: "7", s: "J", postes: ["linecrew"] },
      { l: "Line crew — renfort production (3 × 4)", d: "2027-01-18", f: "2027-03-05", n: "12", s: "J", postes: ["linecrew"], note: "3 équipes en plus pendant la production (10 équipes)" },
      { l: "Crew pickup / relayout", d: "2027-01-18", f: "2027-03-03", n: "9", s: "J", postes: ["relayout"], note: "3 équipes de 3, ≈ 400 échanges / jour" },
      { l: "Line checkers", d: "2027-01-16", f: "2027-03-07", n: "8", s: "J", postes: ["linecheck"], note: "2 chauffeurs + 6 line checkers" },
      { l: "Search & rescue", d: "2027-01-18", f: "2027-03-05", n: "2", s: "J", postes: ["sr"] },
      { l: "Noise monitoring", d: "2027-01-18", f: "2027-03-03", n: "2", s: "N", postes: ["noise"], note: "1 chauffeur + 1 monitor" }
    ] },
    { t: "Vibrosismique", c: "#e8862a", rows: [
      { l: "Vibroseis Mark IV (3 flottes)", d: "2027-01-18", f: "2027-03-03", n: "21", s: "N", postes: ["vib-driver", "vibpush", "ppv", "rabbit", "tc"], note: "Mode BF : mêmes équipes (2 flottes × 3 vibros)" },
      { l: "Équipe de réserve Mark IV", d: "2027-01-18", f: "2027-03-03", n: "5", s: "N", postes: ["vib-reserve"], note: "Roulements et jours de repos des 3 flottes" },
      { l: "Chef de nuit", d: "2027-01-18", f: "2027-03-03", n: "1", s: "N", postes: ["chef-nuit"] },
      { l: "Observer", d: "2027-01-18", f: "2027-03-03", n: "1", s: "N", postes: ["observer"] },
      { l: "Vibtech (électronique)", d: "2027-01-11", f: "2027-03-03", n: "2", s: "N", postes: ["vibtech"] },
      { l: "Mécaniciens — jour", d: "2027-01-04", f: "2027-03-05", n: "2", s: "J", postes: ["meca"] },
      { l: "Mécaniciens — nuit", d: "2027-01-18", f: "2027-03-03", n: "2", s: "N", postes: ["meca"] }
    ] },
    { t: "Lacs (sous-traité S3)", c: "#0e7490", rows: [
      { l: "Mobilisation 1 du lacustre", d: "2026-12-16", f: "2026-12-18", n: "S3", s: "J", postes: ["lacustre"] },
      { l: "Morat — pose des hydrophones", d: "2027-01-04", f: "2027-01-16", n: "S3", s: "J", postes: ["lacustre"] },
      { l: "Airgun — lac de Morat (6 138 tirs)", d: "2027-01-18", f: "2027-01-25", n: "S3", s: "J", postes: ["lacustre"] },
      { l: "Morat — ramassage des hydrophones", d: "2027-01-22", f: "2027-01-29", n: "S3", s: "J", postes: ["lacustre"] },
      { l: "Neuchâtel — transfert et pose", d: "2027-01-23", f: "2027-01-29", n: "S3", s: "J", postes: ["lacustre"] },
      { l: "Airgun — lac de Neuchâtel (4 023 tirs)", d: "2027-02-08", f: "2027-02-13", n: "S3", s: "J", postes: ["lacustre"] },
      { l: "Neuchâtel — ramassage des hydrophones", d: "2027-02-12", f: "2027-02-17", n: "S3", s: "J", postes: ["lacustre"] }
    ] },
    { t: "Management & support", c: "#7a6fbf", rows: [
      { l: "Party chief", d: "2026-11-30", f: "2027-03-17", n: "1", s: "J", postes: ["mgmt"] },
      { l: "Party manager", d: "2026-11-30", f: "2027-03-17", n: "2", s: "J", postes: ["mgmt"] },
      { l: "Responsable SIG", d: "2027-01-04", f: "2027-03-17", n: "1,5", s: "J", postes: ["sig"] },
      { l: "Logisticien (base projet)", d: "2027-01-04", f: "2027-03-17", n: "1", s: "J", postes: ["logistique"] },
      { l: "HSE — phase préparatoire", d: "2026-11-03", f: "2027-01-17", n: "1", s: "J", postes: ["hse"] },
      { l: "HSE — jour (acquisition)", d: "2027-01-18", f: "2027-03-17", n: "1", s: "J", postes: ["hse"] },
      { l: "HSE — nuit (acquisition)", d: "2027-01-18", f: "2027-03-03", n: "1", s: "N", postes: ["hse"] },
      { l: "Data manager / harvesting", d: "2027-01-18", f: "2027-03-05", n: "2", s: "J", postes: ["data"] },
      { l: "Data QC", d: "2027-01-18", f: "2027-03-03", n: "1", s: "J", postes: ["qc"] },
      { l: "Démobilisation", d: "2027-03-05", f: "2027-03-17", n: "4", s: "J", postes: ["demob", "logistique"], note: "Base et matériel, du dernier tir + 2 jours au 17/03" }
    ] }
  ]
};

/* Postes ajoutés (absents de la première version) */
APP.GROUPES.splice(3, 0, { id: "lac", label: "Lacs (sous-traité)", color: "#0e7490" });
APP.POSTES.splice(2, 0,
  { id: "topo-chef", g: "topo", label: "Chef de département / QC topo", shift: "Jour", periode: "02.11 → fin de la pose", effectif: "1 + 1",
    mission: "Préparer le matériel et les audits, planifier les zones de chaque topographe, recevoir et contrôler les données chaque soir, décider des remesures, produire les fichiers validés pour le QC.",
    modules: ["topo", "permit", "data"] });
APP.POSTES.splice(APP.POSTES.findIndex(function (p) { return p.id === "chef-nuit"; }), 0,
  { id: "vib-reserve", g: "vibro", label: "Équipe de réserve vibro", shift: "Nuit", periode: "18.01 → 03.03", effectif: "5",
    mission: "Remplacer à tour de rôle chauffeurs, vibpushers, PPV, rabbits et traffic control pendant les repos des 3 flottes : il faut connaître tous les postes de la flotte.",
    modules: ["vibro", "vibpush", "ppv", "traffic", "bf"] });
APP.POSTES.push(
  { id: "lacustre", g: "lac", label: "Équipe lacustre (S3)", shift: "Jour", periode: "04.01 → 17.02", effectif: "sous-traité",
    mission: "Poser, transférer et ramasser les hydrophones, réaliser les tirs airgun sur les lacs de Morat et de Neuchâtel, en lien avec le QC et le management.",
    modules: ["lacustre", "data"] },
  { id: "resp-permit", g: "office", label: "Responsable permittage", shift: "Jour", periode: "tout le projet", effectif: "1",
    mission: "Coordonner les permitteurs, planifier leurs zones, tenir l'application et les autorisations à jour, rapporter l'avancement chaque jour et chaque semaine.",
    modules: ["permit", "nodes", "vibro", "data"] },
  { id: "demob", g: "office", label: "Démobilisation", shift: "Jour", periode: "05.03 → 17.03", effectif: "4",
    mission: "Démonter la base, ramener, contrôler et ranger le matériel après le dernier tir ; Green Team (ramassage des flags et jalons).",
    modules: ["logistique", "nodes"] });
APP.POSTES.forEach(function (p) {
  if (p.id === "mgmt" && p.modules.indexOf("lacustre") < 0) p.modules.push("lacustre");
});

/* ---------------- GRANDES ÉTAPES (planning prévisionnel au 30/11/2026) ---------------- */
APP.PROJET.pausesFrise = [{ d: "2026-12-21", f: "2027-01-02", t: "Pause de Noël" }];
APP.PROJET.phases = [
  { t: "Implantation topographique", d: "2026-11-02", f: "2026-12-04", c: "#3b82c4",
    desc: "Les topographes implantent et mesurent à l'avance tous les points situés en forêt, pour que la pose aille vite ensuite.",
    ev: [
      { d: "2026-11-02", t: "Début de l'implantation en forêt (6 topographes)" },
      { d: "2026-12-04", t: "Fin de l'implantation : 25 274 points en forêt" }
    ] },
  { t: "Pose des capteurs", d: "2026-12-07", f: "2027-01-16", c: "#2f8f83",
    desc: "Le line crew pose les nodes devant les futures zones de tir ; les hydrophones sont posés sur le lac de Morat et tout le matériel est contrôlé.",
    ev: [
      { d: "2026-12-07", f: "2026-12-19", t: "Pose de 10 091 nodes, 5 équipes (secteur Morat-Avenches-Vully)" },
      { d: "2026-12-16", f: "2026-12-18", t: "Mobilisation 1 du lacustre (S3)" },
      { d: "2026-12-21", f: "2027-01-02", t: "Pause de Noël" },
      { d: "2027-01-04", t: "Reprise de la pose avec 7 équipes, arrivée du matériel lacustre" },
      { d: "2027-01-04", f: "2027-01-16", t: "Pose des hydrophones sur le lac de Morat (S3)" },
      { d: "2027-01-11", f: "2027-01-16", t: "Audits : vibrateurs, canon, capteurs loués" },
      { d: "2027-01-17", t: "Les nodes commencent à enregistrer (18h)" }
    ] },
  { t: "Production (tirs)", d: "2027-01-18", f: "2027-03-03", c: "#e8862a",
    desc: "Les 3 flottes vibrent chaque nuit (6 nuits sur 7) du lac de Morat vers le sud-ouest ; de jour, le line crew pose devant et ramasse derrière, l'airgun tire sur les lacs.",
    ev: [
      { d: "2027-01-18", t: "Première nuit de tirs vibro", star: true },
      { d: "2027-01-18", f: "2027-01-25", t: "Airgun de jour sur le lac de Morat" },
      { d: "2027-01-26", t: "Nuit basse fréquence — zone Nord" },
      { d: "2027-01-31", t: "Nuit basse fréquence — zone Sud" },
      { d: "2027-02-08", f: "2027-02-13", t: "Airgun de jour sur le lac de Neuchâtel" },
      { d: "2027-03-03", t: "Dernière nuit de tirs (prévisionnel)", star: true }
    ] },
  { t: "Ramassage et démobilisation", d: "2027-03-03", f: "2027-03-17", c: "#7a6fbf",
    desc: "Derniers capteurs ramassés et téléchargés, puis la base et le matériel sont démontés ; la Green Team retire flags et jalons.",
    ev: [
      { d: "2027-03-05", t: "Fin du ramassage des capteurs" },
      { d: "2027-03-17", t: "Fin de la démobilisation" }
    ] },
  { t: "Livraison des données", d: "2027-03-31", c: "#14232b",
    desc: "Les données terrain validées sont livrées au client, avant le rapport final.",
    ev: [{ d: "2027-03-31", t: "Livraison des données terrain" }] }
];
