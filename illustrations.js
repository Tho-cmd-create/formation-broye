/* ============================================================
   Illustrations : figures des leçons et questions illustrées.
   Sources : PEP, présentation équipe du 02/11, IN 333, fiche mémo sweep,
   photos du projet. Images dans img/ (cliquer pour agrandir).
   ============================================================ */
window.APP = window.APP || {};

/* Petits dessins vectoriels réutilisables (questions et leçons) */
APP.SVG = {
  flag_rouge: '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="122" width="120" height="18" fill="#9bbf73"/><line x1="40" y1="20" x2="40" y2="128" stroke="#333" stroke-width="5"/><path d="M42 22 L96 38 L42 56 Z" fill="#d62828"/><ellipse cx="40" cy="128" rx="20" ry="5" fill="#d62828" opacity=".6"/></svg>',
  flag_bleu: '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="122" width="120" height="18" fill="#9bbf73"/><line x1="40" y1="20" x2="40" y2="128" stroke="#333" stroke-width="5"/><path d="M42 22 L96 38 L42 56 Z" fill="#1e5aa8"/><ellipse cx="40" cy="128" rx="20" ry="5" fill="#1e5aa8" opacity=".6"/></svg>',
  sucette: '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="122" width="120" height="18" fill="#9bbf73"/><line x1="60" y1="50" x2="60" y2="128" stroke="#555" stroke-width="6"/><circle cx="60" cy="38" r="20" fill="#f2a01e" stroke="#333" stroke-width="3"/><path d="M14 112 q8-14 18-4 q6-12 14 0" stroke="#7a5230" stroke-width="3" fill="none"/></svg>',
  travaux: '<svg viewBox="0 0 120 108" xmlns="http://www.w3.org/2000/svg"><path d="M60 6 L114 100 H6 Z" fill="#fff" stroke="#d62828" stroke-width="10" stroke-linejoin="round"/><g fill="#111" stroke="#111" stroke-linecap="round" stroke-linejoin="round"><circle cx="45" cy="45" r="6" stroke="none"/><path d="M47 54 L58 69" stroke-width="9" fill="none"/><path d="M58 69 L51 86 M58 69 L66 86" stroke-width="6" fill="none"/><path d="M49 58 L62 67 L71 74" stroke-width="5" fill="none"/><path d="M40 52 L78 80" stroke-width="3" fill="none"/><path d="M75 76 L84 74 L86 83 Z" stroke-width="2"/><path d="M64 91 Q83 58 104 91 Z" stroke="none"/></g></svg>',
  v60: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="54" fill="#fff" stroke="#d62828" stroke-width="12"/><text x="60" y="78" font-family="Arial,sans-serif" font-weight="700" font-size="50" text-anchor="middle">60</text></svg>',
  fin60: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="55" fill="#fff" stroke="#222" stroke-width="3"/><text x="60" y="78" font-family="Arial,sans-serif" font-weight="700" font-size="50" text-anchor="middle" fill="#777">60</text><g stroke="#222" stroke-width="2.5"><line x1="24" y1="104" x2="96" y2="16"/><line x1="30" y1="108" x2="102" y2="20"/><line x1="18" y1="100" x2="90" y2="12"/></g></svg>',
  sensinterdit: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="56" fill="#d62828" stroke="#fff" stroke-width="3"/><rect x="18" y="50" width="84" height="20" fill="#fff"/></svg>',
  palette: '<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg"><g><rect x="52" y="78" width="8" height="66" fill="#555"/><circle cx="56" cy="50" r="42" fill="#d62828" stroke="#fff" stroke-width="3"/><rect x="24" y="43" width="64" height="14" fill="#fff"/></g><g><rect x="160" y="78" width="8" height="66" fill="#555"/><circle cx="164" cy="50" r="42" fill="#fff" stroke="#bbb" stroke-width="2"/><circle cx="164" cy="50" r="32" fill="#1f9d55"/></g><text x="110" y="56" font-family="Arial,sans-serif" font-size="22" text-anchor="middle" fill="#888">⇄</text></svg>',
  deviation: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="56" fill="#1e5aa8" stroke="#fff" stroke-width="3"/><path d="M82 34 L44 72" stroke="#fff" stroke-width="12" stroke-linecap="square"/><path d="M30 86 L34 52 L64 82 Z" fill="#fff"/></svg>',
  triopan: '<svg viewBox="0 0 140 150" xmlns="http://www.w3.org/2000/svg"><path d="M70 104 L40 146 M70 104 L100 146 M70 104 L70 146" stroke="#555" stroke-width="5"/><g transform="translate(10,0)"><path d="M60 6 L114 100 H6 Z" fill="#fff" stroke="#d62828" stroke-width="10" stroke-linejoin="round"/><g fill="#111" stroke="#111" stroke-linecap="round" stroke-linejoin="round"><circle cx="45" cy="45" r="6" stroke="none"/><path d="M47 54 L58 69" stroke-width="9" fill="none"/><path d="M58 69 L51 86 M58 69 L66 86" stroke-width="6" fill="none"/><path d="M49 58 L62 67 L71 74" stroke-width="5" fill="none"/><path d="M40 52 L78 80" stroke-width="3" fill="none"/><path d="M75 76 L84 74 L86 83 Z" stroke-width="2"/><path d="M64 91 Q83 58 104 91 Z" stroke="none"/></g></g></svg>'
};

/* Figures ajoutées aux leçons
   l : id de leçon ; at : "start" | "end" | texte après lequel insérer ; figs : [{ src | svg, cap }] ; row : figures côte à côte */
APP.ILLUS = [
  { l: "projet-1", at: "</ul>", figs: [{ src: "img/situation.jpg", cap: "Emprise des points sources et récepteurs, du lac de Neuchâtel au lac de Morat." }] },
  { l: "projet-2", at: "end", figs: [{ src: "img/lvl_terrain.jpg", cap: "Acquisition LVL de juin 2026 (étude de la couche superficielle) : déjà du travail en bord de route, en haute visibilité." }] },
  { l: "projet-3", at: "start", figs: [{ src: "img/dispositif_points.jpg", cap: "Tout le dispositif : capteurs terrestres, points vibro, hydrophones et tirs airgun." }] },
  { l: "sis-1", at: "end", figs: [{ src: "img/essais_2d.jpg", cap: "Ce que l'on cherche à obtenir : une section sismique (essais 2D de juillet 2026, 2 vibrateurs, 5-85 Hz, 36 s). Chaque trait sombre est une couche du sous-sol." }] },
  { l: "sis-2", at: "end", figs: [{ src: "img/preplot_detail.jpg", cap: "Extrait du preplot sur fond aérien : les lignes se croisent et chaque point a sa place." }] },
  { l: "plan-1", at: "end", figs: [{ src: "img/pob.jpg", cap: "Évolution prévisionnelle des effectifs : bleu = jour, rouge = nuit. Pic d'environ 105 personnes pendant la production." }] },
  { l: "plan-3", at: "<h4>Comment circule l'information</h4>", figs: [{ src: "img/organigramme.jpg", cap: "Organigramme du projet (planning prévisionnel du 15/11)." }] },
  { l: "plan-3", at: "end", figs: [{ src: "img/workflow.jpg", cap: "Workflow : du permittage et du preplot jusqu'aux rapports au client." }] },
  { l: "sec-2", at: "end", row: true, figs: [{ src: "img/gilet.jpg", cap: "Gilet haute visibilité GTGI (fourni)." }, { src: "img/gilet_dos.jpg", cap: "Veste haute visibilité GTGI, vue de dos (fournie)." }] },
  { l: "sec-5", at: "<h4>Forêt et hiver</h4>", row: true, figs: [{ src: "img/climat_temp.jpg", cap: "Températures moyennes de novembre à mars (Payerne, normales 1991-2020)." }, { src: "img/climat_precip.jpg", cap: "Précipitations, jours de gel et jours d'hiver." }] },
  { l: "sec-6", at: "start", figs: [{ src: "img/markiv.jpg", cap: "Vibrateur IVI Mark IV utilisé sur le projet : un engin articulé, avec de nombreux angles morts." }] },
  { l: "topo-1", at: "</ul>", row: true, figs: [{ src: "img/topo_foret.jpg", cap: "Points à implanter en forêt : récepteurs (vert) et sources (rose)." }, { src: "img/topo_ordre.jpg", cap: "Ordre de passage proposé, semaine par semaine (S1 à S5)." }] },
  { l: "topo-1", at: "end", row: true, figs: [{ src: "img/r12i.jpg", cap: "GNSS Trimble R12i" }, { src: "img/rs4.jpg", cap: "GNSS Emlid Reach RS4" }, { src: "img/s5.jpg", cap: "Station totale Trimble S5" }] },
  { l: "topo-3", at: "start", row: true, figs: [{ svg: "flag_bleu", cap: "Receiver = bleu" }, { svg: "flag_rouge", cap: "Source = rouge" }, { svg: "sucette", cap: "Animaux = sucette" }] },
  { l: "topo-4", at: "end", figs: [{ src: "docs/regles_topo_p1.png", cap: "La fiche « Les règles du terrain », page 1 (à garder sur soi)." }] },
  { l: "topo-5", at: "start", figs: [{ src: "img/markiv.jpg", cap: "Le Mark IV : 2,44 m de large, 3,34 m au mât, 8 m de long." }] },
  { l: "topo-6", at: "start", figs: [{ src: "docs/regles_topo_p2.png", cap: "La fiche « Les règles du terrain », page 2 : accès vibro et sécurité." }] },
  { l: "nod-1", at: "<h4>Trois façons de le fixer</h4>", row: true, figs: [{ src: "img/stryde.jpg", cap: "Un node Stryde posé dans l'herbe : petit, orange, avec son autocollant d'information." }, { src: "img/stryde_specs.jpg", cap: "Fiche technique du node (taille réelle à droite)." }] },
  { l: "ppv-3", at: "</ol>", row: true, figs: [{ src: "img/ppv_batiment.jpg", cap: "Contre le bâtiment : l'endroit idéal pour faire la mesure." }, { src: "img/ppv_route.jpg", cap: "Mesure contre le bâtiment impossible : on se met à distance équivalente, sur la route ou sur le trottoir." }] },
  { l: "vib-1", at: "<h4>Une flotte = 7 personnes</h4>", row: true, figs: [{ src: "img/markiv.jpg", cap: "Mark IV en position de vibration : la plaque est descendue au sol." }, { src: "img/markiv_fiche.jpg", cap: "Fiche du constructeur (IVI)." }] },
  { l: "vib-2", at: "<h4>Séparation entre flottes</h4>", figs: [{ src: "img/sweeps.jpg", cap: "Les deux sweeps : production BB 8001 (5→85 Hz en 36 s, vert) et basse fréquence LF 8003 (15 s, orange)." }] },
  { l: "ppv-1", at: "<h4>La norme VSS 40 312</h4>", figs: [{ src: "img/vms.jpg", cap: "L'appareil de mesure GSI VMS (3 axes)." }] },
  { l: "ppv-1", at: "<h4>Ce que montrent les courbes distance / vitesse</h4>", figs: [{ src: "img/vss_tableau.jpg", cap: "Valeurs indicatives de la norme VSS 40 312 : en jaune, celles retenues pour la vibrosismique." }] },
  { l: "ppv-1", at: "end", figs: [{ src: "img/ppv_courbe.jpg", cap: "Courbe PPV : vitesse en fonction de la distance au vibrateur (rouge = 80 %, vert = 50 %)." }] },
  { l: "tc-1", at: "end", figs: [{ src: "img/securite_route.jpg", cap: "Schéma de sécurisation d'une route principale à 2 voies (PEP) : vibrateur au centre, vibpush (A), traffic control de part et d'autre, panneaux à 50 m / 150 m." }] },
  { l: "bf-1", at: "end", row: true, figs: [{ src: "img/zone_bf.jpg", cap: "La zone basse fréquence (en rose) dans l'emprise du projet." }, { src: "img/sweeps.jpg", cap: "Le sweep BF passe 12 s sur 15 sous 8 Hz." }] },
  { l: "lac-1", at: "end", figs: [{ src: "img/lac_plan.jpg", cap: "Exemple de plan de pose des hydrophones le long d'une rive (document de reconnaissance S3, novembre 2026)." }] },
  { l: "lac-1", at: "end", row: true, figs: [{ src: "img/base_morat_embarcadere.jpg", cap: "Base lacustre de Morat, option embarcadère (Vully-les-Lacs)." }, { src: "img/base_morat_port.jpg", cap: "Base lacustre de Morat, option port." }] }
];

/* Questions illustrées ajoutées aux quiz (img : chemin, ou "svg:nom") */
APP.QUIZ_IMG = {
  projet: [
    { img: "img/situation.jpg", q: "Cette carte montre l'emprise du projet. Entre quels lacs s'étend-elle ?", a: ["Lac de Neuchâtel et lac de Morat", "Léman et lac de Neuchâtel", "Lac de Bienne et lac de Morat", "Lac de la Gruyère et Léman"], c: 0, why: "Environ 500 km² entre les deux lacs, autour de Payerne et Avenches." }
  ],
  sismique: [
    { img: "img/essais_2d.jpg", q: "Que représente cette image ?", a: ["Une section sismique : l'image du sous-sol obtenue après traitement", "Le planning des flottes", "Un relevé GPS", "Le bruit enregistré par un node"], c: 0, why: "C'est le résultat des essais 2D : chaque trait est une couche géologique." }
  ],
  planning: [
    { img: "img/pob.jpg", q: "D'après ce graphique des effectifs, quand le projet compte-t-il le plus de monde ?", a: ["Pendant la production, de mi-janvier à début mars", "En novembre", "En décembre", "Après le 17 mars"], c: 0, why: "≈ 105 personnes : environ 70 de jour (bleu) et 35 de nuit (rouge)." }
  ],
  securite: [
    { img: "img/gilet_dos.jpg", q: "Ce vêtement haute visibilité…", a: ["est fourni par le projet", "doit être acheté par chacun", "n'est porté que la nuit", "est facultatif en forêt"], c: 0, why: "Haute visibilité, gants, protections auditives et frontales sont fournis ; pas les chaussures." },
    { img: "svg:travaux", q: "Que signale ce panneau ?", a: ["Des travaux sur la route (chantier)", "Un passage pour piétons", "Une zone de jeux pour enfants", "Une chute de pierres"], c: 0, why: "Panneau « Travaux » : un ouvrier qui pelle un tas de terre. Hors localité, on le pose à 150-250 m avec le 60 km/h ; en localité, au plus à 50 m." },
    { img: "svg:fin60", q: "Que signifie ce panneau ?", a: ["Fin de la limitation à 60 km/h", "Vitesse minimale 60 km/h", "Interdit aux véhicules de plus de 60 t", "Limitation à 60 km/h"], c: 0, why: "À ne jamais poser dans une zone déjà limitée plus bas, par exemple dans un village." },
    { img: "svg:palette", q: "Un traffic control vous montre la face rouge de sa palette :", a: ["Je m'arrête", "Je passe doucement", "Je klaxonne et je passe", "Je fais demi-tour"], c: 0, why: "Rouge = arrêt, vert = on passe. La circulation est réglée avec 2 palettes." },
    { img: "img/markiv.jpg", q: "Ce camion vibre près de vous. Que faites-vous ?", a: ["Je reste à distance, sauf autorisation", "Je m'approche pour regarder la plaque", "Je passe devant pour gagner du temps", "Je touche la plaque pour sentir la vibration"], c: 0, why: "Personne ne s'approche d'un vibrateur sans y être autorisé." }
  ],
  topo: [
    { img: "svg:flag_rouge", q: "Ce flag rouge planté au bord d'un chemin indique…", a: ["une source (point vibro)", "un récepteur", "une zone NO GO", "une parcelle avec animaux"], c: 0, why: "Receiver = bleu, source = rouge." },
    { img: "svg:sucette", q: "Pourquoi ce repère « sucette » plutôt qu'un flag ?", a: ["La parcelle accueille des animaux", "Le point est une source BF", "Le point est hors tolérance", "C'est un point de référence"], c: 0, why: "Plastique dur, jamais de flags classiques avec des animaux." },
    { img: "img/rs4.jpg", q: "Quel est cet instrument ?", a: ["Un GNSS Emlid Reach RS4", "Un appareil PPV", "Un node Stryde", "Une radio UHF"], c: 0, why: "GNSS RTK utilisé par les topographes (avec les Trimble)." },
    { img: "svg:gabarit", q: "Une branche entre dans le gabarit (cercle rouge) sur le chemin d'accès à une source. Que faites-vous ?", a: ["J'implante et j'envoie un message ÉLAGAGE", "Je skippe le point", "Je coupe la branche moi-même", "Je n'implante pas et ne dis rien"], c: 0, why: "Passable après élagage : implanter + message élagage avec photo." }
  ],
  nodes: [
    { img: "img/pose_ko_envers.jpg", q: "Ce node est-il bien posé ?", a: ["Non : il est à l'envers", "Oui, il est dans la cible", "Oui, l'orange se voit mieux", "Non, il faudrait une embase"], c: 0, why: "Dans la cible ne suffit pas : un node à l'envers ne mesure rien d'utile. On le reprend." },
    { img: "img/pose_ko_tilt.jpg", q: "Ce node est-il bien posé ?", a: ["Non : il est penché (tilt)", "Oui, il est dans la cible", "Oui, il est assez enfoncé", "Non, il est trop enfoncé"], c: 0, why: "Le node doit être bien vertical et parfaitement couplé au sol." },
    { img: "img/pose_ok_cible.jpg", q: "Ce node est-il bien posé ?", a: ["Oui : vertical, enfoncé, dans la cible", "Non : il est trop visible", "Non : il faut un flag sur chaque point", "Non : il faut le poser à plat"], c: 0, why: "Vertical, bien couplé, discret et dans le cercle de spray." },
    { img: "img/stryde.jpg", q: "Qu'est-ce que cet objet ?", a: ["Un node Stryde (capteur sismique)", "Une balise GPS de chantier", "Un appareil PPV", "Un piquet de topographe"], c: 0, why: "150 g, 1 composante, ≈ 28 jours de batterie." },
    { img: "img/stryde.jpg", q: "Ce node doit-il rester posé sur le sol comme ça s'il peut être enfoncé ?", a: ["Non, on l'enfonce à nu pour un bon couplage", "Oui, posé à plat suffit", "Oui, c'est mieux pour le GPS", "Non, il faut le coucher dans l'herbe"], c: 0, why: "Enfoncé à nu = meilleure solution. Pas d'embase sur ce projet." }
  ],
  vibro: [
    { img: "img/markiv.jpg", q: "En mode normal, combien de ces vibrateurs forment une flotte ?", a: ["2", "1", "3", "6"], c: 0, why: "3 flottes de 2 ; en BF, 2 flottes de 3." },
    { img: "img/sweeps.jpg", q: "Sur ce graphique, quel sweep dure 36 s ?", a: ["Le sweep de production BB 8001 (vert)", "Le sweep BF LF 8003 (orange)", "Les deux", "Aucun"], c: 0, why: "BB 8001 : 5→85 Hz en 36 s ; LF 8003 : 15 s." }
  ],
  ppv: [
    { img: "img/vms.jpg", q: "Quel est cet appareil ?", a: ["L'enregistreur PPV GSI VMS", "Le boîtier de navigation du vibrateur", "Un chargeur de nodes", "Une radio"], c: 0, why: "Il mesure la vitesse particulaire sur 3 axes." },
    { img: "img/ppv_courbe.jpg", q: "D'après cette courbe (2 Mark IV), au-delà de quelle distance 6 mm/s n'est plus dépassé ?", a: ["12 m", "2 m", "30 m", "50 m"], c: 0, why: "3 mm/s n'est dépassé qu'à moins de 20 m ; vers 1 mm/s au-delà de 30 m." }
  ],
  traffic: [
    { img: "svg:v60", q: "Quand ajoute-t-on ce panneau autour du chantier ?", a: ["Hors localité", "Seulement en ville", "Uniquement de jour", "Jamais"], c: 0, why: "Hors localité, réduction de vitesse à 60 km/h." },
    { img: "img/securite_route.jpg", q: "Sur ce schéma, à quelle distance minimale sont les panneaux hors localité ?", a: ["150 m", "50 m", "20 m", "500 m"], c: 0, why: "Au plus 50 m en localité, 150 à 250 m hors localité (schémas DGMR du PHSSE)." }
  ],
  bf: [
    { img: "img/zone_bf.jpg", q: "La zone rose sur cette carte correspond à…", a: ["la zone tirée une seconde fois en basse fréquence", "une zone NO GO", "la zone airgun", "la zone déjà terminée"], c: 0, why: "Grille de 120 m, 2 flottes de 3 vibros, sweep 15 s." }
  ],
  lacustre: [
    { img: "img/lac_plan.jpg", q: "Que sont ces lignes de points le long de la rive ?", a: ["Des hydrophones posés au fond du lac", "Des bouées de navigation", "Des points vibro", "Des zones de baignade"], c: 0, why: "1 296 hydrophones au total, déplacés de Morat vers Neuchâtel." }
  ]
};

/* Application au chargement */
(function () {
  function figHTML(f) {
    var inner = f.svg ? '<div class="figsvg">' + (APP.SVG[f.svg] || "") + "</div>" : '<img src="' + f.src + '" alt="" loading="lazy">';
    return '<figure class="fig' + (f.svg ? " svgfig" : "") + '">' + inner + (f.cap ? "<figcaption>" + f.cap + "</figcaption>" : "") + "</figure>";
  }
  APP.ILLUS.forEach(function (it) {
    for (var mid in APP.MODULES) {
      APP.MODULES[mid].lessons.forEach(function (ls) {
        if (ls.id !== it.l) return;
        var block = '<div class="figs' + (it.row ? " row" : "") + '">' + it.figs.map(figHTML).join("") + "</div>";
        if (it.at === "start") ls.html = block + ls.html;
        else if (it.at === "end") ls.html = ls.html + block;
        else {
          var i = ls.html.indexOf(it.at);
          if (i < 0) ls.html += block;
          else if (it.at.charAt(0) === "<" && it.at.charAt(1) !== "/") ls.html = ls.html.slice(0, i) + block + ls.html.slice(i); // avant un titre
          else ls.html = ls.html.slice(0, i + it.at.length) + block + ls.html.slice(i + it.at.length); // après une fin de bloc
        }
      });
    }
  });
  for (var mid2 in APP.MODULES) APP.MODULES[mid2].lessons.forEach(function (ls) { ls.html = ls.html.replace(/\{\{svg:([a-z0-9_]+)\}\}/g, function (m0, n) { return APP.SVG[n] || ""; }); });
  for (var k in APP.QUIZ_IMG) if (APP.MODULES[k]) APP.MODULES[k].quiz = APP.MODULES[k].quiz.concat(APP.QUIZ_IMG[k]);
})();
