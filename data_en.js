/* ============================================================
   BROYE 3D — Crew training (English version)
   Project data, jobs, glossary, contacts. Same identifiers as data.js.
   ============================================================ */
window.APP = window.APP || {};

APP.PROJET = {
  nom: "BROYE 3D",
  ref: "124030-SGE-Broye",
  titre: "Payerne-Avenches 3D seismic survey",
  client: "Swiss Geo Energy SA (SGE)",
  majPlanning: "30/11/2026",
  debutProduction: "2027-01-18",
  chiffres: [
    { v: "≈ 500 km²", l: "source + receiver outline, lakes included" },
    { v: "68", l: "municipalities (VD, FR, BE)" },
    { v: "≈ 32,000", l: "onshore vibration points (VP)" },
    { v: "≈ 72,000", l: "onshore receiver stations" },
    { v: "10,161", l: "airgun shots on the lakes" },
    { v: "47,000", l: "wireless sensors (nodes) mobilised" },
    { v: "8", l: "Mark IV vibrators (6 + 2 spare)" },
    { v: "≈ 105", l: "people at peak (70 day, 35 night)" }
  ],
  frise: [
    { d: "2026-11-02", f: "2026-12-04", t: "Survey: staking the points in forest", c: "topo" },
    { d: "2026-12-07", f: "2026-12-19", t: "Geo2X node layout (5 crews)", c: "nodes" },
    { d: "2026-12-21", f: "2027-01-02", t: "Christmas break", c: "pause" },
    { d: "2027-01-04", f: "2027-01-16", t: "Layout resumes (7 crews), lake equipment arrives", c: "nodes" },
    { d: "2027-01-11", f: "2027-01-16", t: "Equipment audits, rented sensors, Morat hydrophones", c: "audit" },
    { d: "2027-01-18", t: "Production starts (vibro at night, airgun by day)", c: "prod", star: true },
    { d: "2027-01-18", f: "2027-01-25", t: "Airgun on Lake Morat", c: "lac" },
    { d: "2027-01-26", t: "Low-frequency night — North zone", c: "bf" },
    { d: "2027-01-31", t: "Low-frequency night — South zone", c: "bf" },
    { d: "2027-02-08", f: "2027-02-13", t: "Airgun on Lake Neuchâtel", c: "lac" },
    { d: "2027-03-03", t: "Planned end of vibro shooting", c: "prod", star: true },
    { d: "2027-03-05", t: "Planned end of sensor pickup", c: "nodes" },
    { d: "2027-03-17", t: "End of demobilisation", c: "pause" },
    { d: "2027-03-31", t: "Field data delivery", c: "audit" }
  ],
  lieux: [
    { n: "Logistics base — Payerne", ll: [46.81439, 6.93151], d: "Building K, swisspor site, Rue de la Boverie 51. Departure and return of day crews, sensor storage and download." },
    { n: "GTGI offices — Yverdon-les-Bains", ll: [46.7785, 6.6410], d: "Head office, meeting room, night observer, 8 NESTs (up to 3,600 sensors per day)." },
    { n: "Lake base — Estavayer-le-Lac", ll: [46.8490, 6.8460], d: "Operations on Lake Neuchâtel (S3)." },
    { n: "Lake base — Vully-les-Lacs", ll: [46.9440, 7.0750], d: "Operations on Lake Morat (S3)." },
    { n: "Payerne airfield", ll: [46.8432, 6.9150], d: "Sensitive site: detailed coordination, named access permits." }
  ]
};

APP.TRONC = ["projet", "sismique", "planning", "securite", "communication"];

APP.GROUPES = [
  { id: "topo", label: "Survey", color: "#3b82c4" },
  { id: "spread", label: "Sensors (spread)", color: "#2f8f83" },
  { id: "vibro", label: "Vibroseis (night)", color: "#e8862a" },
  { id: "office", label: "Office & support", color: "#7a6fbf" }
];

APP.POSTES = [
  { id: "topo", g: "topo", label: "Surveyor", shift: "Day", periode: "02.11 → 04.12 (staking), then 1 surveyor per layout crew", effectif: "6 in November",
    mission: "Stake out and survey the points (receivers and sources), in forest from November, then during layout within a line crew. Each surveyor works alone in November.",
    modules: ["topo", "nodes"] },
  { id: "topo-assist", g: "topo", label: "Survey assistant / driver", shift: "Day", periode: "from 02.11", effectif: "2",
    mission: "Drive and support the surveyors: transport, marking, consumables (flags, sprays, stakes), help with data download.",
    modules: ["topo"] },
  { id: "linecrew", g: "spread", label: "Line crew — layout & pickup", shift: "Day", periode: "07.12 → 05.03", effectif: "5 crews in Dec., 7 in Jan., 10 in production",
    mission: "Lay out, switch on and assign the nodes, then pick them up. One crew = team leader / surveyor, driver, hole digger / planter, carrier / initialiser; max 240 nodes per day.",
    modules: ["nodes"] },
  { id: "relayout", g: "spread", label: "Crew pickup / relayout", shift: "Day", periode: "18.01 → 03.03", effectif: "9 (3 crews of 3)",
    mission: "Exchange (harvest) sensors during acquisition before their battery runs out, following the rotation plan issued 24 h ahead.",
    modules: ["nodes", "relayout"] },
  { id: "linecheck", g: "spread", label: "Line checker", shift: "Day", periode: "16.01 → 07.03", effectif: "8 (2 drivers + 6)",
    mission: "Check that laid-out sensors are present, well coupled and charged, first in exposed areas; replace and document every impact.",
    modules: ["nodes", "linecheck"] },
  { id: "sr", g: "spread", label: "Search & rescue", shift: "Day", periode: "18.01 → 05.03", effectif: "2",
    mission: "Find sensors that are lost or cannot be located during roll-along and pickup (DGPS, metal detector).",
    modules: ["nodes", "linecheck"] },
  { id: "noise", g: "spread", label: "Noise monitoring", shift: "Night", periode: "18.01 → 03.03", effectif: "2 (1 driver + 1 monitor)",
    mission: "Deploy, move and maintain the noise-monitoring nodes (4G/5G transmission) and follow ambient noise during shooting.",
    modules: ["noise", "vibro"] },

  { id: "vib-driver", g: "vibro", label: "Vibrator driver", shift: "Night", periode: "18.01 → 03.03", effectif: "2 per fleet",
    mission: "Drive the Mark IV along the vibpath, vibrate with the right code at the position given by the vibpusher, follow radio instructions to the letter (PPV, traffic control).",
    modules: ["vibro", "vibpush", "ppv", "bf", "meca"] },
  { id: "vibpush", g: "vibro", label: "Vibpusher", shift: "Night", periode: "18.01 → 03.03", effectif: "1 per fleet",
    mission: "Fleet leader on foot: positions the trucks, checks obstacles and manholes, coordinates drivers, PPV and traffic control, ensures safety around the vibrators.",
    modules: ["vibro", "vibpush", "ppv", "traffic", "bf"] },
  { id: "ppv", g: "vibro", label: "PPV operator", shift: "Night", periode: "18.01 → 03.03", effectif: "1 per fleet",
    mission: "Measure vibrations (PPV) near buildings and have the limits applied in real time by radio.",
    modules: ["vibro", "ppv"] },
  { id: "rabbit", g: "vibro", label: "Rabbit", shift: "Night", periode: "18.01 → 03.03", effectif: "1 per fleet",
    mission: "Fleet scout: goes ahead of the vibrators on the vibpath, checks access and marked points, reports obstacles to the vibpusher.",
    modules: ["vibro", "vibpush", "traffic"] },
  { id: "tc", g: "vibro", label: "Traffic control", shift: "Night", periode: "18.01 → 03.03", effectif: "2 per fleet",
    mission: "Secure the mobile work site on the road: paddles, light wands, warning triangles, radio coordination on the dedicated channel.",
    modules: ["traffic", "vibro"] },
  { id: "chef-nuit", g: "vibro", label: "Night supervisor", shift: "Night", periode: "18.01 → 03.03", effectif: "1",
    mission: "In charge of night operations: fleets, vibpaths, maintenance, the night's data and enforcing HSSE rules.",
    modules: ["vibro", "vibpush", "ppv", "traffic", "bf", "meca", "data"] },
  { id: "observer", g: "vibro", label: "Observer", shift: "Night", periode: "18.01 → 03.03", effectif: "1",
    mission: "From the Yverdon offices: follow the trucks and vibrator returns in real time (position, force), keep the observer log.",
    modules: ["vibro", "ppv", "bf", "data"] },
  { id: "meca", g: "vibro", label: "Mechanic", shift: "Day or night", periode: "04.01 → 05.03 (day), 18.01 → 03.03 (night)", effectif: "2 day + 2 night",
    mission: "Maintain the vibrators and vehicles at the parking areas, carry out refuelling according to procedures.",
    modules: ["meca", "vibro"] },
  { id: "vibtech", g: "vibro", label: "Vibtech (electronics)", shift: "Night", periode: "11.01 → 03.03", effectif: "2",
    mission: "Force 3 electronics, start-up audit of the vibrators, quality of the vibration and of the vibrator returns.",
    modules: ["vibro", "meca", "bf", "data"] },

  { id: "data", g: "office", label: "Data manager / harvesting", shift: "Day", periode: "18.01 → 05.03", effectif: "2",
    mission: "Download, charge and prepare the sensors, manage spread data and the ready-to-deploy stock.",
    modules: ["data", "nodes", "relayout"] },
  { id: "qc", g: "office", label: "Data QC", shift: "Day", periode: "18.01 → 03.03", effectif: "1",
    mission: "Check data consistency between departments, produce the daily QC reports and the SPS files.",
    modules: ["data", "vibro", "ppv", "topo", "lacustre"] },
  { id: "sig", g: "office", label: "GIS lead", shift: "Day", periode: "04.01 → 17.03", effectif: "1.5",
    mission: "QGIS project, preplot, vibpaths and maps; daily integration of permits and changes.",
    modules: ["data", "topo", "permit", "vibro"] },
  { id: "hse", g: "office", label: "HSE", shift: "Day or night", periode: "03.11 → 17.03", effectif: "1 for preparation, then 1 day + 1 night",
    mission: "Inductions, toolbox talks, follow-up of PPE/collective protection, procedures and incidents for all departments.",
    modules: ["hse", "traffic", "meca", "nodes", "vibro"] },
  { id: "logistique", g: "office", label: "Logistics officer", shift: "Day", periode: "04.01 → 17.03", effectif: "1",
    mission: "Payerne base, vehicles, consumables, PPE, night accommodation, demobilisation.",
    modules: ["logistique", "nodes"] },
  { id: "permit", g: "office", label: "Permitter", shift: "Day (and night for permit online)", periode: "whole project", effectif: "6 field permitters",
    mission: "Obtain and follow up parcel permits, support the crews (permit online), run the hotline, complaints and damage.",
    modules: ["permit", "nodes", "vibro"] },
  { id: "mgmt", g: "office", label: "Party chief / Party manager", shift: "Day", periode: "30.11 → 17.03", effectif: "1 + 2",
    mission: "Lead all departments, the schedule, the client relationship and reporting.",
    modules: ["topo", "nodes", "relayout", "linecheck", "vibro", "vibpush", "ppv", "traffic", "bf", "meca", "data", "permit", "lacustre", "hse", "logistique", "noise"] }
];

APP.CONTACTS = {
  roles: [
    { r: "Project Manager", m: "management-broye@gtgi.ch", resp: "V. Métraux", sup: "J. Reymond" },
    { r: "PC Permit", m: "permit-broye@gtgi.ch", resp: "—", sup: "—" },
    { r: "PC Acquisition", m: "acquisition-broye@gtgi.ch", resp: "T. Flament", sup: "—" },
    { r: "HSE", m: "hse-broye@gtgi.ch", resp: "M. Beck", sup: "to be confirmed" },
    { r: "GIS", m: "gis-broye@gtgi.ch", resp: "S. Ghinet", sup: "—" },
    { r: "QC", m: "qc-broye@gtgi.ch", resp: "R. Meghezi", sup: "V. Métraux / M. Menichelli" },
    { r: "Admin", m: "admin-broye@gtgi.ch", resp: "F. Sendall", sup: "K. Stämpfli" }
  ],
  hotline: "079 536 43 21",
  urgences: [
    { n: "144", l: "Ambulance" }, { n: "117", l: "Police" }, { n: "118", l: "Fire brigade" },
    { n: "1414", l: "Rega (air rescue)" }, { n: "145", l: "Tox Info Suisse (poisoning)" }, { n: "112", l: "European emergency number" }
  ]
};

APP.GLOSSAIRE = [
  ["VP", "Vibration Point: shooting point of the vibrators. About 32,000 onshore VPs on the project."],
  ["SP", "Shot Point: airgun shooting point on the lakes (10,161 in total)."],
  ["Node / sensor", "Autonomous wireless receiver (Stryde) recording 24/7. 47,000 mobilised."],
  ["RCV / SRC station", "Receiver (RCV) or source (SRC) position defined by a line and a station."],
  ["UID", "8-digit unique identifier: line number followed by station number (line 5010, station 1361 → 50101361)."],
  ["Preplot", "Theoretical point positions, adapted to the terrain and the permits, approved by the client."],
  ["Permitting", "Obtaining access permits for the parcels (sensors, sources, passage, NO GO)."],
  ["NO GO", "Forbidden parcel or area: you do not enter it and you place nothing there."],
  ["Roll-along", "The spread moves forward with production: lay out ahead, shoot, pick up behind."],
  ["Active spread (5 km)", "A VP is shot only if every sensor within 5 km is laid out; a sensor is picked up only when every shot within 5 km is done."],
  ["Fleet", "Group of vibrators shooting together: 2 Mark IVs in normal mode (3 fleets), 3 in LF mode (2 fleets)."],
  ["Sweep", "Signal emitted by the vibrator: 36 s from 5 to 85 Hz in production, 15 s in low frequency."],
  ["Stack", "Number of sweeps on the same VP: 1 or 2 depending on the code (2 in Quaternary areas)."],
  ["Drive", "Vibration force in %: 80 % or 50 % depending on the code."],
  ["Codes V1 to V8", "Combinations of drive (80/50 %), number of vibrators (2/1) and stacks (1/2). V1 = 2 vibros, 80 %, 1 stack."],
  ["V9", "Code for low-frequency points: 3 vibrators, 15 s sweep, 80 %, 1 stack."],
  ["K1 to K6", "Codes for cancelled points (skip): preplot, permitting, survey, layout, impact/theft, QC…"],
  ["ISS", "Independent Simultaneous Shooting: fleets shoot at the same time, more than 3 km apart."],
  ["Slip sweep", "Fleets 1.5 to 3 km apart: shooting with a 12 s offset."],
  ["Flip-flop", "Fleets less than 1.5 km apart: they shoot in turn."],
  ["LF mode", "Low frequency: an extra pass on a 120 m grid, 2 fleets of 3 vibros, one night per zone."],
  ["Vibpath", "The fleet's route for the night (VP sequence, detours, turnarounds)."],
  ["Vibpusher", "Fleet leader on foot: positions the trucks and ensures safety around them."],
  ["Rabbit", "Scout who goes ahead of the fleet to check access and points."],
  ["PPV", "Peak Particle Velocity: vibration speed measured near buildings, limit 6 mm/s."],
  ["Traffic control", "Staff who regulate traffic around the mobile work site (paddles, light wands)."],
  ["Triopan", "Folding warning sign placed upstream and downstream of the work site."],
  ["Harvest", "Exchanging or downloading sensors: a sensor is replaced before its battery runs out."],
  ["Relayout", "Crew that exchanges sensors during acquisition (crew pickup)."],
  ["Line check", "Checking laid-out sensors: presence, coupling, battery, impacts."],
  ["NEST", "Stryde charging / download station (8 in Yverdon, up to 3,600 sensors per day)."],
  ["SPS", "Standard position file format (.r receivers, .s sources, .x relations)."],
  ["Timebreak", "Exact GPS time stamp of each shot, essential to extract the data from the nodes."],
  ["PSS", "Vibrator returns report (Force 3): force, distortion, position of each VP."],
  ["Observer log", "Shooting log kept at night: incidents, offsets, skipped VPs."],
  ["DPR", "Daily Production Report sent to the client."],
  ["Bird Dog", "Client representative who approves each day's production."],
  ["Toolbox", "Short safety meeting at the start of a shift (20:15 for the shooting crews)."],
  ["RTK fixed", "Centimetre-accurate GNSS mode, mandatory for all survey measurements."],
  ["PDOP", "Satellite geometry indicator: must stay below 10."],
  ["Hydrophone", "Receiver laid on the lake bed (1,296 in total: Morat 710, Neuchâtel 586)."],
  ["Airgun", "Air gun used as the source on the lakes, by day."],
  ["Green Team", "Crew that collects flags and stakes at the end of the project."]
];

APP.PLANNING = {
  debut: "2026-10-26", fin: "2027-03-28",
  pauses: [{ d: "2026-12-21", f: "2027-01-02", t: "Christmas break" }],
  jalons: [
    { d: "2026-11-02", t: "Survey starts" }, { d: "2026-12-07", t: "Layout starts" }, { d: "2027-01-18", t: "Production starts" },
    { d: "2027-01-26", t: "LF North" }, { d: "2027-01-31", t: "LF South" }, { d: "2027-03-03", t: "End of shooting" },
    { d: "2027-03-05", t: "End of pickup" }, { d: "2027-03-17", t: "End of demob." }
  ],
  groupes: [
    { t: "Survey", c: "#3b82c4", rows: [
      { l: "Survey (staking in forest)", d: "2026-11-02", f: "2026-12-04", n: "6", s: "J", postes: ["topo", "topo-assist", "topo-chef"] }
    ] },
    { t: "Sensors (spread)", c: "#2f8f83", rows: [
      { l: "Line crew — December (5 crews × 4)", d: "2026-12-07", f: "2026-12-19", n: "20", s: "J", postes: ["linecrew", "topo"], note: "Geo2X node layout, ≈ 1,200 per day" },
      { l: "Line crew — January to March (core)", d: "2027-01-04", f: "2027-03-05", n: "21", s: "J", postes: ["linecrew", "topo"], note: "7 crews in January (layout ≈ 1,680 per day), 10 crews from 18/01" },
      { l: "Line crew — night staff (04-16/01)", d: "2027-01-04", f: "2027-01-16", n: "7", s: "J", postes: ["vib-driver", "vibpush", "ppv", "rabbit", "tc", "chef-nuit"], note: "Fleet staff work in the line crew before production, then at night from 18/01" },
      { l: "Line crew — replacing the night staff", d: "2027-01-18", f: "2027-03-05", n: "7", s: "J", postes: ["linecrew"] },
      { l: "Line crew — production reinforcement (3 × 4)", d: "2027-01-18", f: "2027-03-05", n: "12", s: "J", postes: ["linecrew"], note: "3 extra crews during production (10 crews)" },
      { l: "Crew pickup / relayout", d: "2027-01-18", f: "2027-03-03", n: "9", s: "J", postes: ["relayout"], note: "3 crews of 3, ≈ 400 exchanges per day" },
      { l: "Line checkers", d: "2027-01-16", f: "2027-03-07", n: "8", s: "J", postes: ["linecheck"], note: "2 drivers + 6 line checkers" },
      { l: "Search & rescue", d: "2027-01-18", f: "2027-03-05", n: "2", s: "J", postes: ["sr"] },
      { l: "Noise monitoring", d: "2027-01-18", f: "2027-03-03", n: "2", s: "N", postes: ["noise"], note: "1 driver + 1 monitor" }
    ] },
    { t: "Vibroseis", c: "#e8862a", rows: [
      { l: "Vibroseis Mark IV (3 fleets)", d: "2027-01-18", f: "2027-03-03", n: "21", s: "N", postes: ["vib-driver", "vibpush", "ppv", "rabbit", "tc"], note: "LF mode: same crews (2 fleets × 3 vibros)" },
      { l: "Mark IV reserve crew", d: "2027-01-18", f: "2027-03-03", n: "5", s: "N", postes: ["vib-reserve"], note: "Rotations and rest days for the 3 fleets" },
      { l: "Night supervisor", d: "2027-01-18", f: "2027-03-03", n: "1", s: "N", postes: ["chef-nuit"] },
      { l: "Observer", d: "2027-01-18", f: "2027-03-03", n: "1", s: "N", postes: ["observer"] },
      { l: "Vibtech (electronics)", d: "2027-01-11", f: "2027-03-03", n: "2", s: "N", postes: ["vibtech"] },
      { l: "Mechanics — day", d: "2027-01-04", f: "2027-03-05", n: "2", s: "J", postes: ["meca"] },
      { l: "Mechanics — night", d: "2027-01-18", f: "2027-03-03", n: "2", s: "N", postes: ["meca"] }
    ] },
    { t: "Lakes (subcontracted S3)", c: "#0e7490", rows: [
      { l: "Lake crew mobilisation 1", d: "2026-12-16", f: "2026-12-18", n: "S3", s: "J", postes: ["lacustre"] },
      { l: "Morat — hydrophone layout", d: "2027-01-04", f: "2027-01-16", n: "S3", s: "J", postes: ["lacustre"] },
      { l: "Airgun — Lake Morat (6,138 shots)", d: "2027-01-18", f: "2027-01-25", n: "S3", s: "J", postes: ["lacustre"] },
      { l: "Morat — hydrophone pickup", d: "2027-01-22", f: "2027-01-29", n: "S3", s: "J", postes: ["lacustre"] },
      { l: "Neuchâtel — transfer and layout", d: "2027-01-23", f: "2027-01-29", n: "S3", s: "J", postes: ["lacustre"] },
      { l: "Airgun — Lake Neuchâtel (4,023 shots)", d: "2027-02-08", f: "2027-02-13", n: "S3", s: "J", postes: ["lacustre"] },
      { l: "Neuchâtel — hydrophone pickup", d: "2027-02-12", f: "2027-02-17", n: "S3", s: "J", postes: ["lacustre"] }
    ] },
    { t: "Management & support", c: "#7a6fbf", rows: [
      { l: "Party chief", d: "2026-11-30", f: "2027-03-17", n: "1", s: "J", postes: ["mgmt"] },
      { l: "Party manager", d: "2026-11-30", f: "2027-03-17", n: "2", s: "J", postes: ["mgmt"] },
      { l: "GIS lead", d: "2027-01-04", f: "2027-03-17", n: "1.5", s: "J", postes: ["sig"] },
      { l: "Logistics officer (project base)", d: "2027-01-04", f: "2027-03-17", n: "1", s: "J", postes: ["logistique"] },
      { l: "HSE — preparation phase", d: "2026-11-03", f: "2027-01-17", n: "1", s: "J", postes: ["hse"] },
      { l: "HSE — day (acquisition)", d: "2027-01-18", f: "2027-03-17", n: "1", s: "J", postes: ["hse"] },
      { l: "HSE — night (acquisition)", d: "2027-01-18", f: "2027-03-03", n: "1", s: "N", postes: ["hse"] },
      { l: "Data manager / harvesting", d: "2027-01-18", f: "2027-03-05", n: "2", s: "J", postes: ["data"] },
      { l: "Data QC", d: "2027-01-18", f: "2027-03-03", n: "1", s: "J", postes: ["qc"] },
      { l: "Demobilisation", d: "2027-03-05", f: "2027-03-17", n: "4", s: "J", postes: ["demob", "logistique"], note: "Base and equipment, from last shot + 2 days to 17/03" }
    ] }
  ]
};

APP.GROUPES.splice(3, 0, { id: "lac", label: "Lakes (subcontracted)", color: "#0e7490" });
APP.POSTES.splice(2, 0,
  { id: "topo-chef", g: "topo", label: "Survey department head / QC", shift: "Day", periode: "02.11 → end of layout", effectif: "1 + 1",
    mission: "Prepare equipment and audits, plan each surveyor's areas, receive and check the data every evening, decide on re-surveys, produce the validated files for QC.",
    modules: ["topo", "permit", "data"] });
APP.POSTES.splice(APP.POSTES.findIndex(function (p) { return p.id === "chef-nuit"; }), 0,
  { id: "vib-reserve", g: "vibro", label: "Vibro reserve crew", shift: "Night", periode: "18.01 → 03.03", effectif: "5",
    mission: "Take turns replacing drivers, vibpushers, PPV operators, rabbits and traffic control during the 3 fleets' rest days: you must know every job in the fleet.",
    modules: ["vibro", "vibpush", "ppv", "traffic", "bf"] });
APP.POSTES.push(
  { id: "lacustre", g: "lac", label: "Lake crew (S3)", shift: "Day", periode: "04.01 → 17.02", effectif: "subcontracted",
    mission: "Lay out, transfer and pick up the hydrophones, carry out airgun shooting on Lakes Morat and Neuchâtel, in liaison with QC and management.",
    modules: ["lacustre", "data"] },
  { id: "resp-permit", g: "office", label: "Permitting lead", shift: "Day", periode: "whole project", effectif: "1",
    mission: "Coordinate the permitters, plan their areas, keep the app and permits up to date, report progress daily and weekly.",
    modules: ["permit", "nodes", "vibro", "data"] },
  { id: "demob", g: "office", label: "Demobilisation", shift: "Day", periode: "05.03 → 17.03", effectif: "4",
    mission: "Dismantle the base, bring back, check and store the equipment after the last shot; Green Team (collecting flags and stakes).",
    modules: ["logistique", "nodes"] });
APP.POSTES.forEach(function (p) {
  if (p.id === "mgmt" && p.modules.indexOf("lacustre") < 0) p.modules.push("lacustre");
});

APP.PROJET.pausesFrise = [{ d: "2026-12-21", f: "2027-01-02", t: "Christmas break" }];
APP.PROJET.phases = [
  { t: "Survey staking", d: "2026-11-02", f: "2026-12-04", c: "#3b82c4",
    desc: "Surveyors stake out and survey every forest point in advance, so that layout goes quickly afterwards.",
    ev: [
      { d: "2026-11-02", t: "Forest staking starts (6 surveyors)" },
      { d: "2026-12-04", t: "Staking ends: 25,274 points in forest" }
    ] },
  { t: "Sensor layout", d: "2026-12-07", f: "2027-01-16", c: "#2f8f83",
    desc: "The line crew lays out nodes ahead of the future shooting zones; hydrophones are laid on Lake Morat and all equipment is checked.",
    ev: [
      { d: "2026-12-07", f: "2026-12-19", t: "Layout of 10,091 nodes, 5 crews (Morat-Avenches-Vully sector)" },
      { d: "2026-12-16", f: "2026-12-18", t: "Lake crew mobilisation 1 (S3)" },
      { d: "2026-12-21", f: "2027-01-02", t: "Christmas break" },
      { d: "2027-01-04", t: "Layout resumes with 7 crews, lake equipment arrives" },
      { d: "2027-01-04", f: "2027-01-16", t: "Hydrophone layout on Lake Morat (S3)" },
      { d: "2027-01-11", f: "2027-01-16", t: "Audits: vibrators, airgun, rented sensors" },
      { d: "2027-01-17", t: "Nodes start recording (18:00)" }
    ] },
  { t: "Production (shooting)", d: "2027-01-18", f: "2027-03-03", c: "#e8862a",
    desc: "The 3 fleets vibrate every night (6 nights out of 7) from Lake Morat towards the south-west; by day, the line crew lays out ahead and picks up behind, and the airgun shoots on the lakes.",
    ev: [
      { d: "2027-01-18", t: "First night of vibro shooting", star: true },
      { d: "2027-01-18", f: "2027-01-25", t: "Daytime airgun on Lake Morat" },
      { d: "2027-01-26", t: "Low-frequency night — North zone" },
      { d: "2027-01-31", t: "Low-frequency night — South zone" },
      { d: "2027-02-08", f: "2027-02-13", t: "Daytime airgun on Lake Neuchâtel" },
      { d: "2027-03-03", t: "Last night of shooting (forecast)", star: true }
    ] },
  { t: "Pickup and demobilisation", d: "2027-03-03", f: "2027-03-17", c: "#7a6fbf",
    desc: "The last sensors are picked up and downloaded, then the base and equipment are dismantled; the Green Team removes flags and stakes.",
    ev: [
      { d: "2027-03-05", t: "End of sensor pickup" },
      { d: "2027-03-17", t: "End of demobilisation" }
    ] },
  { t: "Data delivery", d: "2027-03-31", c: "#14232b",
    desc: "The validated field data are delivered to the client, before the final report.",
    ev: [{ d: "2027-03-31", t: "Field data delivery" }] }
];

/* Libellés français : le suivi (Google Sheet) garde les mêmes noms de postes et de modules quelle que soit la langue */
APP.FR_LABELS = {"postes": {"topo": "Topographe", "topo-assist": "Assistant topo / chauffeur", "linecrew": "Line crew — pose & ramassage", "relayout": "Crew pickup / relayout", "linecheck": "Line checker", "sr": "Search & rescue", "noise": "Noise monitoring", "vib-driver": "Chauffeur vibrateur", "vibpush": "Vibpusher", "ppv": "Opérateur PPV", "rabbit": "Rabbit", "tc": "Traffic control", "chef-nuit": "Chef de nuit", "observer": "Observer", "meca": "Mécanicien", "vibtech": "Vibtech (électronique)", "data": "Data manager / harvesting", "qc": "Data QC", "sig": "Responsable SIG", "hse": "HSE", "logistique": "Logisticien", "permit": "Permitteur", "mgmt": "Party chief / Party manager", "topo-chef": "Chef de département / QC topo", "vib-reserve": "Équipe de réserve vibro", "lacustre": "Équipe lacustre (S3)", "resp-permit": "Responsable permittage", "demob": "Démobilisation"}, "modules": {"projet": "Le projet BROYE 3D", "sismique": "Comprendre la sismique 3D", "planning": "Planning & organisation", "securite": "Sécurité (HSSE) : les fondamentaux", "communication": "Communication & règles de vie", "topo": "Topographie", "nodes": "Pose & ramassage des nodes", "relayout": "Crew pickup / relayout (harvest)", "linecheck": "Line check & search and rescue", "noise": "Noise monitoring", "vibro": "Acquisition vibrosismique", "vibpush": "Vibpusher & sécurité de la flotte", "ppv": "Mesures PPV", "traffic": "Traffic control & signalisation", "bf": "Mode basse fréquence (BF)", "meca": "Vibrateurs : maintenance, parking, ravitaillement", "data": "Données, QC et délivrables", "permit": "Permittage", "lacustre": "Acquisition lacustre", "hse": "HSE : animer la sécurité du projet", "logistique": "Logistique & véhicules"}};
