/* ============================================================
   Illustrations: lesson figures and picture questions (English version).
   Sources : PEP, présentation équipe du 02/11, IN 333, fiche mémo sweep,
   photos du projet. Images dans img/ (cliquer pour agrandir).
   ============================================================ */
window.APP = window.APP || {};

/* Petits dessins vectoriels réutilisables (questions et leçons) */
APP.SVG = {
  travaux: '<svg viewBox="0 0 120 108" xmlns="http://www.w3.org/2000/svg"><path d="M60 6 L114 100 H6 Z" fill="#fff" stroke="#d62828" stroke-width="10" stroke-linejoin="round"/><circle cx="54" cy="44" r="6"/><path d="M50 52 l-10 22 h8 l6-12 8 6 2 18 h7 l-3-22 -10-10z M30 84 h52 l-8-8 h-36z" fill="#111"/></svg>',
  v60: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="54" fill="#fff" stroke="#d62828" stroke-width="12"/><text x="60" y="78" font-family="Arial,sans-serif" font-weight="700" font-size="50" text-anchor="middle">60</text></svg>',
  flag_rouge: '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="122" width="120" height="18" fill="#9bbf73"/><line x1="40" y1="20" x2="40" y2="128" stroke="#333" stroke-width="5"/><path d="M42 22 L96 38 L42 56 Z" fill="#d62828"/><ellipse cx="40" cy="128" rx="20" ry="5" fill="#d62828" opacity=".6"/></svg>',
  flag_bleu: '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="122" width="120" height="18" fill="#9bbf73"/><line x1="40" y1="20" x2="40" y2="128" stroke="#333" stroke-width="5"/><path d="M42 22 L96 38 L42 56 Z" fill="#1e5aa8"/><ellipse cx="40" cy="128" rx="20" ry="5" fill="#1e5aa8" opacity=".6"/></svg>',
  sucette: '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="122" width="120" height="18" fill="#9bbf73"/><line x1="60" y1="50" x2="60" y2="128" stroke="#555" stroke-width="6"/><circle cx="60" cy="38" r="20" fill="#f2a01e" stroke="#333" stroke-width="3"/><path d="M14 112 q8-14 18-4 q6-12 14 0" stroke="#7a5230" stroke-width="3" fill="none"/></svg>',
  triopan: '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><path d="M80 8 L150 112 H10 Z" fill="#fff" stroke="#d62828" stroke-width="10" stroke-linejoin="round"/><text x="80" y="92" font-family="Arial,sans-serif" font-weight="700" font-size="18" text-anchor="middle">2 km</text><circle cx="76" cy="48" r="5"/><path d="M73 54 l-7 16 h6 l4-9 6 4 1 13 h5 l-2-16 -7-7z" fill="#111"/></svg>'
};

/* Figures ajoutées aux leçons
   l : id de leçon ; at : "start" | "end" | texte après lequel insérer ; figs : [{ src | svg, cap }] ; row : figures côte à côte */
APP.ILLUS = [
  { l: "projet-1", at: "</ul>", figs: [{ src: "img/situation.jpg", cap: "Outline of the source and receiver points, from Lake Neuchâtel to Lake Morat." }] },
  { l: "projet-2", at: "end", figs: [{ src: "img/lvl_terrain.jpg", cap: "LVL acquisition in June 2026 (near-surface layer study): already roadside work, in high visibility." }] },
  { l: "projet-3", at: "start", figs: [{ src: "img/dispositif_points.jpg", cap: "The whole spread: onshore sensors, vibro points, hydrophones and airgun shots." }] },
  { l: "sis-1", at: "end", figs: [{ src: "img/essais_2d.jpg", cap: "What we are trying to obtain: a seismic section (2D tests in July 2026, 2 vibrators, 5-85 Hz, 36 s). Each dark line is a layer of the subsurface." }] },
  { l: "sis-2", at: "end", figs: [{ src: "img/preplot_detail.jpg", cap: "Extract of the preplot on an aerial photo: the lines cross and every point has its place." }] },
  { l: "plan-1", at: "end", figs: [{ src: "img/pob.jpg", cap: "Forecast headcount: blue = day, red = night. Peak of about 105 people during production." }] },
  { l: "plan-3", at: "<h4>How information flows</h4>", figs: [{ src: "img/organigramme.jpg", cap: "Project organisation chart (forecast schedule of 15/11, in French)." }] },
  { l: "plan-3", at: "end", figs: [{ src: "img/workflow.jpg", cap: "Workflow: from permitting and preplot to the reports for the client." }] },
  { l: "sec-1", at: "<h4>Emergency numbers (Switzerland)</h4>", row: true, figs: [{ src: "img/gilet.jpg", cap: "GTGI high-visibility vest (provided)." }, { src: "img/gilet_dos.jpg", cap: "GTGI high-visibility jacket, back view (provided)." }] },
  { l: "sec-2", at: "end", row: true, figs: [{ svg: "travaux", cap: "\"Roadworks\"" }, { svg: "v60", cap: "60 km/h limit (outside built-up areas)" }, { svg: "triopan", cap: "\"Roadworks 2 km\" warning triangle" }] },
  { l: "sec-3", at: "<h4>Winter</h4>", row: true, figs: [{ src: "img/climat_temp.jpg", cap: "Average temperatures from November to March (Payerne, 1991-2020 normals)." }, { src: "img/climat_precip.jpg", cap: "Precipitation, frost days and ice days." }] },
  { l: "sec-3", at: "<h4>Vibrators</h4>", figs: [{ src: "img/markiv.jpg", cap: "IVI Mark IV vibrator used on the project: do not approach it without permission." }] },
  { l: "topo-1", at: "</ul>", row: true, figs: [{ src: "img/topo_foret.jpg", cap: "Points to stake in forest: receivers (green) and sources (pink)." }, { src: "img/topo_ordre.jpg", cap: "Proposed order of work, week by week (W1 to W5)." }] },
  { l: "topo-1", at: "end", row: true, figs: [{ src: "img/r12i.jpg", cap: "Trimble R12i GNSS" }, { src: "img/rs4.jpg", cap: "Emlid Reach RS4 GNSS" }, { src: "img/s5.jpg", cap: "Trimble S5 total station" }] },
  { l: "topo-3", at: "start", row: true, figs: [{ svg: "flag_bleu", cap: "Receiver = blue" }, { svg: "flag_rouge", cap: "Source = red" }, { svg: "sucette", cap: "Animals = lollipop" }] },
  { l: "topo-4", at: "end", figs: [{ src: "docs/survey_rules_p1.png", cap: "The \"Survey field rules\" sheet, page 1 (keep it with you)." }] },
  { l: "topo-5", at: "start", figs: [{ src: "img/markiv.jpg", cap: "The Mark IV: 2.44 m wide, 3.34 m at the mast, 8 m long." }] },
  { l: "topo-6", at: "start", figs: [{ src: "docs/survey_rules_p2.png", cap: "The \"Survey field rules\" sheet, page 2: vibro access and safety." }] },
  { l: "nod-1", at: "<h4>Three ways to plant it</h4>", row: true, figs: [{ src: "img/stryde.jpg", cap: "A Stryde node in the grass: small, orange, with its information sticker." }, { src: "img/stryde_specs.jpg", cap: "Node data sheet (actual size on the right)." }] },
  { l: "vib-1", at: "<h4>One fleet = 7 people</h4>", row: true, figs: [{ src: "img/markiv.jpg", cap: "Mark IV in vibrating position: the baseplate is lowered to the ground." }, { src: "img/markiv_fiche.jpg", cap: "Manufacturer's sheet (IVI)." }] },
  { l: "vib-2", at: "<h4>Separation between fleets</h4>", figs: [{ src: "img/sweeps.jpg", cap: "The two sweeps: production BB 8001 (5→85 Hz in 36 s, green) and low frequency LF 8003 (15 s, orange)." }] },
  { l: "ppv-1", at: "<h4>The VSS 40 312 standard</h4>", figs: [{ src: "img/vms.jpg", cap: "The GSI VMS measuring device (3 axes)." }] },
  { l: "ppv-1", at: "<h4>What the distance / velocity curves show</h4>", figs: [{ src: "img/vss_tableau.jpg", cap: "Guide values from the VSS 40 312 standard: in yellow, those used for vibroseis." }] },
  { l: "ppv-1", at: "end", figs: [{ src: "img/ppv_courbe.jpg", cap: "PPV curve: velocity against distance from the vibrator (red = 80 %, green = 50 %)." }] },
  { l: "tc-1", at: "end", figs: [{ src: "img/securite_route.jpg", cap: "Set-up for securing a 2-lane main road (PEP): vibrator in the centre, vibpush (A), traffic control on either side, signs at 50 m / 150 m." }] },
  { l: "bf-1", at: "end", row: true, figs: [{ src: "img/zone_bf.jpg", cap: "The low-frequency zone (pink) within the project outline." }, { src: "img/sweeps.jpg", cap: "The LF sweep spends 12 s out of 15 below 8 Hz." }] },
  { l: "lac-1", at: "end", figs: [{ src: "img/lac_plan.jpg", cap: "Example of a hydrophone layout plan along a shore (S3 reconnaissance document, November 2026)." }] },
  { l: "lac-1", at: "end", row: true, figs: [{ src: "img/base_morat_embarcadere.jpg", cap: "Morat lake base, landing-stage option (Vully-les-Lacs)." }, { src: "img/base_morat_port.jpg", cap: "Morat lake base, harbour option." }] }
];

/* Picture questions added to the quizzes (img: path, or "svg:name") */
APP.QUIZ_IMG = {
  projet: [
    { img: "img/situation.jpg", q: "This map shows the project outline. Between which lakes does it lie?", a: ["Lake Neuchâtel and Lake Morat", "Lake Geneva and Lake Neuchâtel", "Lake Biel and Lake Morat", "Lake Gruyère and Lake Geneva"], c: 0, why: "About 500 km² between the two lakes, around Payerne and Avenches." }
  ],
  sismique: [
    { img: "img/essais_2d.jpg", q: "What does this image show?", a: ["A seismic section: the image of the subsurface obtained after processing", "The fleet schedule", "A GPS survey", "The noise recorded by a node"], c: 0, why: "It is the result of the 2D tests: each line is a geological layer." }
  ],
  planning: [
    { img: "img/pob.jpg", q: "According to this headcount chart, when is the project busiest?", a: ["During production, from mid-January to early March", "In November", "In December", "After 20 March"], c: 0, why: "≈ 105 people: about 70 by day (blue) and 35 by night (red)." }
  ],
  securite: [
    { img: "img/gilet_dos.jpg", q: "This high-visibility clothing…", a: ["is provided by the project", "must be bought by each person", "is only worn at night", "is optional in forest"], c: 0, why: "High visibility, gloves, hearing protection and head torches are provided; boots are not." },
    { img: "svg:travaux", q: "Where is this sign placed when working at the roadside?", a: ["Upstream and downstream of the zone, on the traffic side", "Only on the vehicle", "Only in forest", "In the middle of the road"], c: 0, why: "One sign upstream, one downstream; plus 60 km/h outside built-up areas." },
    { img: "img/markiv.jpg", q: "This truck is vibrating near you. What do you do?", a: ["I keep my distance, unless authorised", "I go closer to look at the baseplate", "I walk in front of it to save time", "I touch the baseplate to feel the vibration"], c: 0, why: "Nobody approaches a vibrator without permission." }
  ],
  topo: [
    { img: "svg:flag_rouge", q: "This red flag at the side of a track marks…", a: ["a source (vibro point)", "a receiver", "a NO GO area", "a parcel with animals"], c: 0, why: "Receiver = blue, source = red." },
    { img: "svg:sucette", q: "Why use this lollipop marker rather than a flag?", a: ["The parcel has animals", "The point is an LF source", "The point is out of tolerance", "It is a reference point"], c: 0, why: "Hard plastic, never standard flags with animals." },
    { img: "img/rs4.jpg", q: "What is this instrument?", a: ["An Emlid Reach RS4 GNSS", "A PPV device", "A Stryde node", "A UHF radio"], c: 0, why: "RTK GNSS used by the surveyors (along with the Trimbles)." },
    { img: "svg:gabarit", q: "A branch enters the clearance gauge (red circle) on the access track to a source. What do you do?", a: ["I stake it and send a PRUNING message", "I skip the point", "I cut the branch myself", "I do not stake it and say nothing"], c: 0, why: "Passable after pruning: stake + pruning message with photo." }
  ],
  nodes: [
    { img: "img/stryde.jpg", q: "What is this object?", a: ["A Stryde node (seismic sensor)", "A site GPS beacon", "A PPV device", "A survey stake"], c: 0, why: "150 g, single component, ≈ 28 days of battery." },
    { img: "img/stryde.jpg", q: "Should this node stay sitting on the ground like this if it can be pushed in?", a: ["No, push it in bare for good coupling", "Yes, laid flat is enough", "Yes, it is better for the GPS", "No, it must go on a base plate"], c: 0, why: "Pushed in bare = best solution; the base plate is to be avoided." }
  ],
  vibro: [
    { img: "img/markiv.jpg", q: "In normal mode, how many of these vibrators make up a fleet?", a: ["2", "1", "3", "6"], c: 0, why: "3 fleets of 2; in LF, 2 fleets of 3." },
    { img: "img/sweeps.jpg", q: "On this chart, which sweep lasts 36 s?", a: ["The production sweep BB 8001 (green)", "The LF sweep LF 8003 (orange)", "Both", "Neither"], c: 0, why: "BB 8001: 5→85 Hz in 36 s; LF 8003: 15 s." }
  ],
  ppv: [
    { img: "img/vms.jpg", q: "What is this device?", a: ["The GSI VMS PPV recorder", "The vibrator navigation box", "A node charger", "A radio"], c: 0, why: "It measures particle velocity on 3 axes." },
    { img: "img/ppv_courbe.jpg", q: "According to this curve (2 Mark IVs), beyond what distance is 6 mm/s no longer exceeded?", a: ["12 m", "2 m", "30 m", "50 m"], c: 0, why: "3 mm/s is exceeded only within 20 m; about 1 mm/s beyond 30 m." }
  ],
  traffic: [
    { img: "svg:v60", q: "When is this sign added around the work site?", a: ["Outside built-up areas", "Only in town", "Only by day", "Never"], c: 0, why: "Outside built-up areas, speed reduced to 60 km/h." },
    { img: "img/securite_route.jpg", q: "On this diagram, what is the minimum distance of the signs outside built-up areas?", a: ["150 m", "50 m", "20 m", "500 m"], c: 0, why: "50 m in built-up areas, 150 m outside." }
  ],
  bf: [
    { img: "img/zone_bf.jpg", q: "The pink area on this map is…", a: ["the area shot a second time in low frequency", "a NO GO area", "the airgun area", "the area already finished"], c: 0, why: "120 m grid, 2 fleets of 3 vibros, 15 s sweep." }
  ],
  lacustre: [
    { img: "img/lac_plan.jpg", q: "What are these lines of points along the shore?", a: ["Hydrophones laid on the lake bed", "Navigation buoys", "Vibro points", "Swimming areas"], c: 0, why: "1,296 hydrophones in total, moved from Morat to Neuchâtel." }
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
  for (var k in APP.QUIZ_IMG) if (APP.MODULES[k]) APP.MODULES[k].quiz = APP.MODULES[k].quiz.concat(APP.QUIZ_IMG[k]);
})();
