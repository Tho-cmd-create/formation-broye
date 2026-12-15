/* ============================================================
   JOB modules (by job) — English version
   Same structure and identifiers as modules_metier.js
   ============================================================ */
window.APP = window.APP || {};
APP.MODULES = APP.MODULES || {};

/* ---------------- SURVEY ---------------- */
APP.MODULES.topo = {
  title: "Survey", icon: "target", color: "#3b82c4",
  intro: "The field rules from the survey sheet: stake accurately, mark clearly, never put a point where the vibro cannot go.",
  doc: [{ t: "Survey field rules (EN)", f: "docs/124030_BROYE_Survey_rules_EN.pdf" }, { t: "« Les règles du terrain » sheet (FR)", f: "docs/124030_BROYE_Regles_topo.pdf" }],
  lessons: [
    { id: "topo-1", title: "The mission and the organisation", min: 4, html: `
      <p>From <b>02.11 to 04.12.2026</b>, staking of <b>every point located in forest</b>: 25,274 points (18,709 receivers, 6,565 sources). Under canopy, GNSS is slow and inaccurate: points staked in advance let the line crew <b>lay out quickly</b> from December to February.</p>
      <ul>
        <li><b>Open ground</b>: no staking; the position is recorded during layout by the line crew's surveyor.</li>
        <li>Order of work = the date the point will be needed (priority: forest receivers laid out from 07.12, Morat-Avenches sector). Average pace ≈ <b>150 points per surveyor per day</b>.</li>
        <li>6 surveyors working <b>each on their own</b>, 2 driver-assistants, a department head and a <b>survey QC</b>.</li>
        <li><b>RTK corrections over the GSM network</b> on most of the area; radio base-rover elsewhere (rover at most 5 km from the base).</li>
      </ul>
      <div class="callout red"><b>RED ZONES = permit refused.</b> No point in a red zone. To cross a red parcel, on foot or by car: <b>ask permits first</b>. NO GO areas are shown on the app map.</div>` },
    { id: "topo-2", title: "Your equipment and your files", min: 4, html: `
      <h4>1 · Your equipment, your responsibility</h4>
      <ul>
        <li><b>Charge every evening</b>: GNSS, controller, phone, radio.</li>
        <li><b>Send the data every evening, without exception.</b></li>
        <li><b>Check the GNSS on a known point every morning</b> (on day 1: a point shared by all instruments).</li>
        <li>Breakdown or damage: <b>tell your supervisor straight away</b>.</li>
      </ul>
      <h4>2 · File names</h4>
      <div class="fname"><span class="a">GNSS</span>_<span class="b">XY</span>_<span class="c">YYYYMMDD</span></div>
      <ul>
        <li><b>GNSS</b> = model + identifier of your instrument (Trimble: a letter, Emlid: a number).</li>
        <li><b>XY</b> = your initials · <b>YYYYMMDD</b> = today's date.</li>
        <li>Examples: <code>R12D_TF_20261105</code> · <code>Emlid1_TF_20261105</code></li>
      </ul>
      <p>At the office, raw files are stored in <code>20-TOPO &gt; Raw &gt; YYYYMMDD &gt; instrument</code>. All raw data are kept.</p>` },
    { id: "topo-3", title: "Recognising and marking a point", min: 4, html: `
      <h4>3 · Recognising a point by its number (UID)</h4>
      <div class="ptypes">
        <div class="pt rcv"><b>5·······</b><span>Receiver</span><small>To be staked</small></div>
        <div class="pt src"><b>1······· 2·······</b><span>Source</span><small>To be staked</small></div>
        <div class="pt bf"><b><s>3·······</s></b><span>LF source: no survey</span><small>On top of a 1······· or 2······· source already staked</small></div>
      </div>
      <h4>4 · Marking</h4>
      <div class="ptypes">
        <div class="pt rcv"><b>⚑ BLUE</b><span>Receiver</span><small>small blue flag · blue paint</small></div>
        <div class="pt src"><b>⚑ RED</b><span>Source</span><small>small red flag · red paint</small></div>
        <div class="pt ani"><b>● LOLLIPOP</b><span>Parcel with animals</span><small>hard plastic, never standard flags</small></div>
      </div>
      <ul>
        <li>Every point gets a marker <b>visible from a distance</b>; in forest, clearly visible tape from one point to the next.</li>
        <li>On roads and in towns: temporary paint, geophone marking kept to the strict minimum (discretion).</li>
        <li>Survey nail for reference and orientation points.</li>
        <li>Markers must last until layout (December to February). At the end, a Green Team collects flags and stakes.</li>
      </ul>` },
    { id: "topo-4", title: "A valid measurement, tolerances", min: 4, html: `
      <h4>5 · A valid measurement</h4>
      <div class="kpis">
        <div><b>RTK fixed</b><span>always</span></div>
        <div><b>≥ 5</b><span>satellites</span></div>
        <div><b>PDOP &lt; 10</b><span>geometry</span></div>
        <div><b>≤ 0.20 m</b><span>X, Y and Z accuracy</span></div>
      </div>
      <ul>
        <li><b>Staking tolerance</b>: <b>± 0.50 m in the open</b> · <b>± 2.00 m in forest</b>. Out of tolerance: <b>re-survey</b>.</li>
        <li><b>Moving a point</b> (access, slope): up to <b>5 m inline</b> and <b>10 m crossline</b>. Beyond that: <b>ask on the group</b>.</li>
        <li>Source point on a manhole, a bridge or an object under the baseplate: usually a <b>2 m</b> move is enough.</li>
      </ul>
      <h4>Total station (dense forest)</h4>
      <ul>
        <li>First set-up on at least 2 orientation points (3 if possible); sightings limited to 500 m.</li>
        <li>Re-measure any known point within range; when leaving the canopy, measure jointly with the GNSS to close the loop.</li>
      </ul>
      <h4>The evening QC</h4>
      <p>Accuracy, PDOP, satellites, offset from the preplot and the DTM, missing or duplicate points. A point out of tolerance is checked and then <b>re-surveyed</b>.</p>` },
    { id: "topo-5", title: "A source only where the vibro can go", min: 5, html: `
      <h4>6 · Mark IV clearance gauge</h4>
      <div data-widget="gabarit"></div>
      <ul>
        <li><b>Clear gauge</b>: <b>3 m wide and 3.7 m high</b>, along the whole route to the point. A branch inside the gauge = <b>pruning</b>.</li>
        <li><b>Mark IV</b>: 2.44 m wide, 3.34 m high at the mast, 8 m long (8.7 m with winch).</li>
        <li>Getting in or out of banks and ditches: maximum slope <b>30° at the front</b> and <b>38° at the rear</b>, otherwise the truck touches.</li>
      </ul>
      <div class="msgs">
        <div class="msg skip"><b>Inaccessible → do not stake, SKIP message</b><code>SKIP · uid 13625584<br>Reason: track 2.8 m wide<br>Info: photo + position of the nearest passage</code></div>
        <div class="msg ela"><b>Passable after pruning → stake + PRUNING message</b><code>PRUNING (ÉLAGAGE) · uid 13625584<br>Where: access track, over 30 m<br>Info: branches 3 m high + photo</code></div>
      </div>` },
    { id: "topo-6", title: "Surveyor safety", min: 3, html: `
      <h4>7 · Safety</h4>
      <div class="callout"><b>Busy road</b>: no source point in the middle of the road. Stake <b>only on the side</b>.</div>
      <ul>
        <li><b>High-visibility vest and reflective trousers mandatory everywhere, at all times.</b></li>
        <li>Roadside: "<b>Roadworks 2 km</b>" warning triangle and "<b>60 km/h</b>" sign.</li>
        <li><b>Alone in the field</b>: area and programme known to your supervisor, phone charged, UHF radio.</li>
        <li><b>Hunting</b>: make yourself seen, find out about drive hunts.</li>
        <li><b>Logging site</b>: never enter it.</li>
        <li><b>Slope or ravine</b>: move the point rather than take a risk.</li>
        <li><b>Leave the forest before dark</b>; check for ticks in the evening.</li>
        <li>E-scooter: helmet and vest mandatory.</li>
      </ul>
      <p class="muted">Contacts: hse-broye@gtgi.ch · acquisition-broye@gtgi.ch</p>` }
  ],
  quiz: [
    { q: "A point falls in a red zone:", a: ["Do not stake it (permit refused)", "Stake it discreetly", "Shift it 2 m inside the zone", "Stake it if nobody is around"], c: 0, why: "RED ZONES = permit refused: no point." },
    { q: "To cross a red parcel by car:", a: ["I ask permits first", "I go through if it is the shortest way", "I cross on foot only", "I tell them afterwards"], c: 0, why: "On foot or by car: ask first." },
    { q: "Which file name is correct?", a: ["R12D_TF_20261105", "20261105_topo.csv", "TF_R12D_5nov", "topo final.csv"], c: 0, why: "GNSS_XY_YYYYMMDD." },
    { q: "A point whose UID starts with 3:", a: ["LF source: no survey", "Receiver to stake", "Source to stake", "Cancelled point"], c: 0, why: "On top of a 1… or 2… source already staked." },
    { q: "Marking colour for a source?", a: ["Red", "Blue", "Yellow", "White"], c: 0, why: "Receiver = blue, source = red." },
    { q: "Point in a parcel with animals:", a: ["Hard plastic lollipop marker, never a standard flag", "Red flag", "Paint only", "Tape"], c: 0, why: "Animals eat or pull out flags." },
    { q: "Staking tolerance in forest?", a: ["± 2.00 m", "± 0.50 m", "± 5 m", "± 20 cm"], c: 0, why: "± 0.50 m in the open, ± 2.00 m in forest." },
    { q: "Maximum move without asking?", a: ["5 m inline and 10 m crossline", "2 m in every direction", "50 m", "No move allowed"], c: 0, why: "Beyond that: ask on the group." },
    { q: "A measurement is valid if:", a: ["RTK fixed, ≥ 5 satellites, PDOP < 10, accuracy ≤ 0.20 m", "RTK float and PDOP < 20", "Accuracy ≤ 1 m", "The controller shows a green dot"], c: 0, why: "The four criteria on the sheet." },
    { q: "Clear gauge needed for the vibro?", a: ["3 m wide and 3.7 m high", "2 m wide and 2.5 m high", "5 m wide", "2.44 m wide at the point only"], c: 0, why: "Along the whole route to the point." },
    { q: "A track 2.8 m wide leads to a source:", a: ["I do not stake it and send a SKIP message", "I stake it anyway", "I send a PRUNING message", "I move the point 50 m"], c: 0, why: "Inaccessible: skip with reason + photo + nearest passage." },
    { q: "Branches 3 m high on the access track:", a: ["I stake it and send a PRUNING message", "I skip it", "I cut the branches myself", "I do nothing"], c: 0, why: "Passable after pruning." },
    { q: "On a busy road, a source point:", a: ["Is staked only on the side", "Is staked in the middle of the road", "Is always removed", "Is staked on the opposite pavement"], c: 0, why: "Never in the middle of the road." },
    { q: "What must you do every evening?", a: ["Charge the equipment and send the data", "Nothing", "Return the GNSS to the client", "Clear the controller"], c: 0, why: "Send the data every evening, without exception." }
  ]
};

/* ---------------- NODES / LINE CREW ---------------- */
APP.MODULES.nodes = {
  title: "Node layout & pickup", icon: "node", color: "#2f8f83",
  intro: "The nodes, how to lay them out, assign them and pick them up without losing data.",
  lessons: [
    { id: "nod-1", title: "The nodes", min: 5, html: `
      <ul>
        <li><b>1-component (vertical)</b> sensor, 41 × 129 mm, <b>150 g</b>.</li>
        <li>Records <b>24/7</b>, 2 ms sampling, 16 dB gain; battery ≈ <b>28 days</b>.</li>
        <li>Scheduled recording start: <b>17/01/2027 at 18:00</b>.</li>
      </ul>
      <h4>V6 or V7: don't mix them up</h4>
      <table class="tbl small">
        <tr><th></th><th>V6 node</th><th>V7 node</th></tr>
        <tr><td>Marking</td><td>underside painted <b>yellow</b></td><td>underside painted <b>blue</b></td></tr>
        <tr><td>GPS</td><td>older, less accurate</td><td>better GPS</td></tr>
        <tr><td>Where to plant it</td><td><b>in open fields</b> or <b>on a spike</b></td><td>where it has to be <b>half-buried</b> (semi-buried)</td></tr>
      </table>
      <ul>
        <li><b>Never mix V6 and V7 in the same rack</b>: 1 V6 log and 1 V7 log.</li>
        <li><b>Never slide racks</b> over each other.</li>
      </ul>
      <h4>Three ways to plant it</h4>
      <ol>
        <li><b>Pushed in bare</b>: the best option, use it wherever possible.</li>
        <li><b>Buried or half-buried with the crowbar</b>: make the hole, set the node perfectly vertical, fill in and tamp down.</li>
        <li><b>On a spike</b> (steel rod): hard ground, and in town where drilling is allowed.</li>
      </ol>
      <p><b>No base plates on this project.</b> The goal is always the <b>best coupling with the ground</b>, within the permits.</p>
      <h4>The fleet</h4>
      <p>47,000 sensors: Geo2X ≈ 12,000, S3 21,000, Stryde 14,000. Layout order: <b>Geo2X, then S3, then Stryde</b>. A rented Stryde is swapped before <b>28 days</b> in the ground. A reserve of <b>750 sensors</b> stays at the base.</p>` },
    { id: "nod-2", title: "Layout", min: 6, html: `
      <h4>The team</h4>
      <p>4 roles: <b>team leader / surveyor</b>, <b>driver</b>, <b>hole digger / planter</b>, <b>carrier / initialiser</b>. At most <b>240 nodes per team per day</b>. In open ground, staking, layout and measuring the final position happen <b>at the same time</b>. In forest, nodes go on pre-staked points.</p>
      <h4>Team equipment</h4>
      <p>1 EMLID RS4 GPS, 3 radios, crowbar and spikes, flags and blue spray, warning signs (2 × 60 km/h and 2 × roadworks), drill, cable ties, flyers, first-aid kit, logbook and MEDEVAC sheet.</p>
      <h4>At every node</h4>
      <ul>
        <li><b>Scan every node</b>: 1 node = 1 station (the scanner blocks one node on two stations or two nodes on one station).</li>
        <li>Node <b>perfectly vertical</b> and <b>perfectly coupled</b>: pushed in bare whenever possible, spike on hard ground.</li>
        <li><b>Discreet</b>: it must not catch the eye.</li>
        <li>Away from noise sources (<b>pylons, fences</b>…) and from places where <b>mowers and farm machines</b> pass.</li>
        <li>Along roads: <b>as far as possible from the road edge</b> while staying on public land, because of the <b>snowplough</b>.</li>
        <li>One flag every 5 points. No spray on paving stones or granite kerbs.</li>
      </ul>
      <div class="figs row compact">
        <figure class="fig"><img src="img/lc_barre_1.jpg" alt="" loading="lazy"><figcaption>Node buried with the crowbar.</figcaption></figure>
        <figure class="fig"><img src="img/lc_barre_3.jpg" alt="" loading="lazy"><figcaption>Node buried with the crowbar.</figcaption></figure>
        <figure class="fig"><img src="img/lc_barre_4.jpg" alt="" loading="lazy"><figcaption>Node buried with the crowbar.</figcaption></figure>
        <figure class="fig"><img src="img/lc_barre_7.jpg" alt="" loading="lazy"><figcaption>Node buried with the crowbar.</figcaption></figure>
      </div>
      <h4>Well planted or badly planted?</h4>
      <p>The blue spray circle is the <b>target</b>. A well planted node is <b>vertical</b>, <b>the right way up</b>, pushed well in and <b>inside the target</b>. Tilted, upside down or outside the target: plant it again.</p>
      <div class="figs row compact"><figure class="fig"><img src="img/pose_ok_cible.jpg" alt="" loading="lazy"><figcaption>Well planted, inside the target.</figcaption></figure><figure class="fig"><img src="img/pose_ok_horscible.jpg" alt="" loading="lazy"><figcaption>Well planted, but outside the target.</figcaption></figure><figure class="fig"><img src="img/pose_ko_tilt.jpg" alt="" loading="lazy"><figcaption>Badly planted: inside the target but tilted.</figcaption></figure><figure class="fig"><img src="img/pose_ko_envers.jpg" alt="" loading="lazy"><figcaption>Badly planted: inside the target but upside down.</figcaption></figure><figure class="fig"><img src="img/pose_ko_hors_tilt.jpg" alt="" loading="lazy"><figcaption>Badly planted: outside the target and lying flat.</figcaption></figure><figure class="fig"><img src="img/pose_ko_hors.jpg" alt="" loading="lazy"><figcaption>Badly planted: outside the target.</figcaption></figure></div>
      <h4>Moving a point</h4>
      <p>A point can be moved up to <b>5 m inline</b> and <b>10 m crossline</b>. Beyond that, <b>announce it to the team leader in the group</b> before planting.</p>
      <h4>In town</h4>
      <ul>
        <li>The node is <b>hidden</b> and <b>attached with a cable tie</b>.</li>
        <li>The surveyor <b>moves the point</b> to allow planting without a spike, a hidden spot and/or an attachment point.</li>
      </ul>
      <div class="figs row compact">
        <figure class="fig"><img src="img/lc_spike_2.jpg" alt="" loading="lazy"><figcaption>In town: node planted on a spike.</figcaption></figure>
        <figure class="fig"><img src="img/lc_spike_5.jpg" alt="" loading="lazy"><figcaption>In town: node planted on a spike.</figcaption></figure>
      </div>
      <h4>Deployment order</h4>
      <ol>
        <li>Geophones <b>in forest</b>;</li>
        <li>along roads / tracks and in released fields;</li>
        <li>in fields with upcoming farm work;</li>
        <li>in <b>built-up areas as late as possible</b>.</li>
      </ol>
      <p>Farm work (harrowing, spreading, hedges) requires coordination: the <b>online permitter</b> books appointments, handles gates and landowner requests.</p>
      <p class="muted">Planned rate: ≈ 1,200 sensors/day in December (5 teams), ≈ 1,680/day in January (7 teams).</p>` },
    { id: "nod-3", title: "Pickup, terrain and safety", min: 4, html: `
      <ul>
        <li>Pickup is done by <b>the layout team</b>. Only pick up released sensors (all shots within 5 km done): follow the schedule.</li>
        <li>Every sensor picked up is <b>downloaded before being redeployed</b>. Any missing sensor is detected and searched for (DGPS, metal detector).</li>
        <li>Slopes: above 30° only if you feel comfortable. <b>Above 35°: forbidden</b>.</li>
        <li>Layout along roads: signage (signs ahead / behind, 60 km/h outside built-up areas), reflective trousers and vest.</li>
        <li>Back at base at <b>17:00</b>; GPS files (named <b>GPS_XY_YYYYMMDD</b>) and deployment reports sent from the field.</li>
      </ul>
      <h4>PPE</h4>
      <p>High-top hiking boots, long trousers and sleeves, reflective vest, <b>work gloves</b>. At the depot (loading, handling): <b>safety shoes</b>.</p>` }
  ],
  quiz: [
    { q: "Best way to plant a node?", a: ["Pushed in bare", "On a glued base plate", "Laid flat on the ground", "Hung on a fence"], c: 0, why: "Bare = best coupling. No base plates on this project." },
    { q: "A node with its underside painted yellow is:", a: ["A V6, for open fields or spikes", "A V7, to be half-buried", "A faulty node", "A reserve node"], c: 0, why: "V6 = yellow, less accurate GPS; V7 = blue, better GPS, semi-buried." },
    { q: "Can V6 and V7 nodes go in the same rack?", a: ["No, never", "Yes, if the rack is full", "Yes, in town", "Only at pickup"], c: 0, why: "1 V6 log and 1 V7 log, never mixed." },
    { q: "How far can you move a point without telling anyone?", a: ["5 m inline and 10 m crossline", "20 m in any direction", "1 m only", "As far as needed"], c: 0, why: "Beyond that, announce it to the team leader in the group." },
    { q: "Along a road, where do you plant the node?", a: ["As far as possible from the edge, on public land", "Right at the edge of the tarmac", "In the neighbour's field", "On the white line"], c: 0, why: "Because of the snowplough, while staying on public land." },
    { q: "In town, the node is:", a: ["Hidden and attached with a cable tie", "Clearly visible with a flag", "Placed on the pavement", "Glued on a base plate"], c: 0, why: "The surveyor moves the point to find a hidden spot and an attachment point." },
    { q: "Maximum number of nodes per team per day?", a: ["240", "100", "500", "1,200"], c: 0, why: "240 per team." },
    { q: "Why keep the node away from a fence or pylon?", a: ["They are noise sources", "For the battery", "For the GPS", "It isn't necessary"], c: 0, why: "Secondary noise on the data." },
    { q: "Which areas are laid out last?", a: ["Built-up areas", "Forests", "Open fields", "Roadsides"], c: 0, why: "As late as possible to limit theft." },
    { q: "A 38° slope:", a: ["Forbidden, do not cross", "Allowed uphill", "Only in pairs", "No limit"], c: 0, why: "Above 30° only if comfortable, above 35° forbidden." },
    { q: "At the depot, which shoes?", a: ["Safety shoes", "Hiking boots", "Trainers", "Rubber boots"], c: 0, why: "Handling = safety shoes." }
  ]
};

/* ---------------- RELAYOUT ---------------- */
APP.MODULES.relayout = {
  title: "Crew pickup / relayout (harvest)", icon: "swap", color: "#2f8f83",
  intro: "Exchange sensors at the right time so that none runs out of battery.",
  lessons: [
    { id: "rel-1", title: "Why and how we exchange", min: 4, html: `
      <ul>
        <li>A Stryde lasts ≈ 28 days. During production, sensors are <b>exchanged (harvest)</b>: removed and replaced by charged sensors, <b>on the same station</b>.</li>
        <li>Goals: data quality control and <b>no sensor used beyond its battery</b>.</li>
        <li><b>3 crews of 3</b> (driver + 2), one after the other. The forecast schedule of 30/11 plans ≈ <b>400 exchanges per day</b>.</li>
        <li>The <b>rotation plan</b> is issued <b>24 h in advance</b>.</li>
      </ul>
      <h4>Priorities</h4>
      <ol>
        <li>Stryde sensors reaching <b>28 days</b>;</li>
        <li>then the sensors switched on the longest.</li>
      </ol>
      <h4>Procedure</h4>
      <p>Same rules as layout: <b>sensor-to-station assignment with the scanner</b>, good coupling, roadside signage. Removed sensors go back to the base for download and charging (NESTs in Yverdon: up to 3,600 per day).</p>` }
  ],
  quiz: [
    { q: "Which sensor do you exchange first?", a: ["A Stryde reaching 28 days", "The newest one", "The one closest to the vehicle", "A Geo2X laid out yesterday"], c: 0, why: "Battery limit comes first." },
    { q: "When do you receive the rotation plan?", a: ["24 h in advance", "The same morning", "Once a week", "You choose yourself"], c: 0, why: "Issued 24 h before." },
    { q: "During an exchange, the new sensor must be…", a: ["assigned to the station with the scanner", "laid 10 m from the old one", "left switched off", "laid without scanning"], c: 0, why: "Sensor-to-station assignment is mandatory." },
    { q: "Make-up of a relayout crew?", a: ["1 driver + 2", "4 people", "1 person alone", "2 drivers"], c: 0, why: "3 crews of 3." }
  ]
};

/* ---------------- LINE CHECK / S&R ---------------- */
APP.MODULES.linecheck = {
  title: "Line check & search and rescue", icon: "search", color: "#2f8f83",
  intro: "Protect the spread: check, replace, document and find.",
  lessons: [
    { id: "lc-1", title: "Line check", min: 4, html: `
      <ul>
        <li>Checks follow the <b>exposure index</b> set on the preplot and updated during deployment. Areas with index <b>3 and 4</b> (track sides, schools…) are visited <b>every day</b>, more if needed.</li>
        <li><b>1 sensor in 10</b> is checked to make sure the battery will last.</li>
        <li>A badly coupled or moved sensor is put back after checking its position and its <b>line/station assignment</b>.</li>
      </ul>
      <div class="callout"><b>Missing sensor:</b> it is replaced <b>once</b>. At the second disappearance / destruction, the station becomes a <b>skip impact (K5)</b>.</div>
      <ul>
        <li>Every impact is logged in the dedicated <b>WhatsApp group</b> and <b>Google Sheet</b>.</li>
        <li>Sensor to be moved <b>more than 2 m</b>: new position taken by GPS by a surveyor.</li>
        <li>A daily list of impacts directs the rounds towards the most affected areas.</li>
      </ul>
      <p class="muted">8 people: 2 drivers + 6 line checkers, from 16.01 to 07.03.</p>` },
    { id: "lc-2", title: "Search & rescue", min: 3, html: `
      <ul>
        <li>During roll-along and pickup, the Stryde system and cross-checks flag <b>missing sensors</b>.</li>
        <li>The S&R crew (2 people) goes looking for them with a <b>DGPS</b> (station position) and a <b>metal detector</b>.</li>
        <li>A sensor found moved or damaged is documented as an impact.</li>
        <li>Always respect permit access rules, even for a search.</li>
      </ul>` }
  ],
  quiz: [
    { q: "Which areas are checked every day?", a: ["Exposure index 3 and 4", "All forests", "Index 1 areas", "Those close to the base"], c: 0, why: "The most exposed to theft." },
    { q: "A sensor disappears for the second time:", a: ["The station becomes skip K5", "Replace it again", "Move the station 50 m", "Call the police"], c: 0, why: "Replaced once, then K5." },
    { q: "A sensor must be moved by 3 m:", a: ["A surveyor takes the new position by GPS", "I move it without telling anyone", "I leave it where it is", "I write 3 m in the notebook"], c: 0, why: "Beyond 2 m, GPS re-survey." },
    { q: "What share of sensors is checked for battery?", a: ["1 in 10", "All of them", "1 in 100", "None"], c: 0, why: "1 sensor in 10." },
    { q: "Where do you log each impact?", a: ["The dedicated WhatsApp group and Google Sheet", "Nowhere", "Only in your head", "By post"], c: 0, why: "To update the round schedule." }
  ]
};

/* ---------------- NOISE ---------------- */
APP.MODULES.noise = {
  title: "Noise monitoring", icon: "pulse", color: "#2f8f83",
  intro: "Monitor ambient noise to know whether shooting can go ahead.",
  lessons: [
    { id: "noi-1", title: "The monitoring system", min: 3, html: `
      <ul>
        <li>Latest-generation Stryde nodes are deployed at <b>one node every 5 km²</b>.</li>
        <li>Each node transmits its noise level <b>every minute</b> over <b>4G/5G</b>; a dedicated page shows the noise live.</li>
        <li>A dedicated person <b>moves and maintains</b> the system, with a driver, at night.</li>
        <li>The noise level for a <b>weather stand-by</b> will be set at the first stand-by event requested by the client.</li>
      </ul>
      <p>Wind, rain and traffic increase the noise: report any abnormal situation to the night supervisor.</p>` }
  ],
  quiz: [
    { q: "Density of the monitoring nodes?", a: ["1 every 5 km²", "1 per line", "1 every 100 m", "1 per municipality"], c: 0, why: "1 node per 5 km²." },
    { q: "How often is the noise level transmitted?", a: ["Every minute", "Once a night", "Every hour", "Never, the data are read the next day"], c: 0, why: "Every minute over 4G/5G." },
    { q: "How is the weather stand-by threshold set?", a: ["At the first stand-by requested by the client", "It is fixed at 6 mm/s", "By the driver", "There is none"], c: 0, why: "Set at the first event." }
  ]
};

/* ---------------- VIBRO ---------------- */
APP.MODULES.vibro = {
  title: "Vibroseis acquisition", icon: "truck", color: "#e8862a",
  intro: "Fleets, sweeps, codes and how a night of shooting unfolds.",
  lessons: [
    { id: "vib-1", title: "Fleets and equipment", min: 4, html: `
      <ul>
        <li><b>8 IVI Mark IV vibrators</b> (48,000 lbf): 6 in production, 2 spare. <b>Seismic Source Force 3</b> electronics.</li>
        <li><b>3 fleets of 2 vibrators</b> in normal mode; 2 fleets of 3 in low-frequency mode.</li>
      </ul>
      <h4>One fleet = 7 people</h4>
      <div class="crew">
        <span>2 drivers</span><span>1 vibpusher</span><span>1 PPV operator</span><span>1 rabbit</span><span>2 traffic control</span>
      </div>
      <p>Around them: night supervisor, observer (Yverdon offices), mechanics, vibtechs, night HSE, reserve crew (5) for rest days.</p>
      <h4>Personal equipment</h4>
      <p>Radio, <b>class 3</b> high-visibility clothing, head torch, hand torch, light wand (traffic control).</p>
      <h4>PPE</h4>
      <p>High safety boots, long trousers and sleeves, reflective trousers and vest, <b>hearing protection</b>, head torch. On the vibrators: <b>gloves and safety glasses</b>.</p>` },
    { id: "vib-2", title: "Sweeps and shooting codes", min: 6, html: `
      <h4>Production sweep</h4>
      <p><b>36 s, 5 → 85 Hz linear</b>, 500 ms taper, 2 ms sampling, 7 s listening time.</p>
      <table class="tbl small">
        <tr><th>Code</th><th>Vibros</th><th>Drive</th><th>Stacks</th><th>Assigned by</th><th>No shoot</th></tr>
        <tr><td><b>V1</b></td><td>2</td><td>80 %</td><td>1</td><td>default</td><td>&lt; 35 m</td></tr>
        <tr><td><b>V2</b></td><td>2</td><td>50 %</td><td>1</td><td>distance to buildings</td><td>&lt; 25 m</td></tr>
        <tr><td><b>V3</b></td><td>1</td><td>80 %</td><td>1</td><td>distance to buildings</td><td>&lt; 15 m</td></tr>
        <tr><td><b>V4</b></td><td>1</td><td>50 %</td><td>1</td><td>distance to buildings</td><td>&lt; 5 m</td></tr>
        <tr><td><b>V5</b></td><td>2</td><td>80 %</td><td>2</td><td>Quaternary areas</td><td>&lt; 35 m</td></tr>
        <tr><td><b>V6</b></td><td>2</td><td>50 %</td><td>2</td><td>Quaternary + buildings</td><td>&lt; 25 m</td></tr>
        <tr><td><b>V7</b></td><td>1</td><td>80 %</td><td>2</td><td>Quaternary + buildings</td><td>&lt; 15 m</td></tr>
        <tr><td><b>V8</b></td><td>1</td><td>50 %</td><td>2</td><td>Quaternary + buildings</td><td>&lt; 5 m</td></tr>
        <tr><td><b>V9</b></td><td>3</td><td>80 %</td><td>1</td><td>low frequency (15 s)</td><td>&lt; 35 m</td></tr>
      </table>
      <p class="muted">"No shoot": preliminary distance to a building below which you do not shoot with that code. Pipelines: major gas 10 m, asbestos cement / cast iron 2 m, others 1 m.</p>
      <h4>Separation between fleets</h4>
      <table class="tbl">
        <tr><td><b>ISS</b></td><td>more than 3 km</td><td>independent simultaneous shooting</td></tr>
        <tr><td><b>Slip sweep</b></td><td>1.5 to 3 km</td><td>12 s offset</td></tr>
        <tr><td><b>Flip-flop</b></td><td>less than 1.5 km</td><td>shooting in turn</td></tr>
      </table>` },
    { id: "vib-3", title: "Navigation, positioning and radio", min: 5, html: `
      <h4>Navigation</h4>
      <ul>
        <li>Each fleet has <b>its own zone</b> and follows a <b>vibpath</b> back and forth along the lines. Sequence, detours, turnarounds and dead ends are in the navigation system, with the <b>force</b> of each shot.</li>
        <li>The driver may vibrate if within <b>2 m</b> of the planned position, but it is the <b>vibpusher who positions</b> the truck.</li>
        <li>The <b>ground marking is the reference</b>, especially without RTK fixed on the truck.</li>
        <li>Moved VP: noted in the observer log ("offset"). Without RTK fixed, the driver writes it in the log book, the vibpusher <b>marks the baseplate position on the ground</b>, and survey picks it up at the latest the next day.</li>
        <li>The final position of a VP = the <b>centre of gravity</b> of the fleet's baseplates.</li>
      </ul>
      <h4>Radio</h4>
      <ul>
        <li><b>Channel 1</b>: drivers, vibpusher, PPV, support — synchronise movements, especially <b>reversing</b>.</li>
        <li><b>Channel 2</b>: reserved for the <b>2 traffic controllers</b>. Nobody interferes. One TC and the vibpusher carry a 2nd radio to link the two.</li>
        <li>Between fleets and with the observer (Yverdon): phone.</li>
      </ul>
      <h4>Parking</h4>
      <p>At 06:15 the trucks are parked at their permitted spots, in the centre of their zone. Refuelling and maintenance are done there according to procedures.</p>` }
  ],
  quiz: [
    { q: "How many people in a fleet of 2 vibrators?", a: ["7", "4", "2", "12"], c: 0, why: "2 drivers, vibpusher, PPV, rabbit, 2 TC." },
    { q: "Code V1 means:", a: ["2 vibros, 80 %, 1 stack", "1 vibro, 50 %, 2 stacks", "3 vibros, LF", "Airgun"], c: 0, why: "V1 is the default code." },
    { q: "Length and band of the production sweep?", a: ["36 s, 5-85 Hz", "15 s, 3-20 Hz", "12 s, 8-85 Hz", "60 s, 1-125 Hz"], c: 0, why: "36 s linear 5-85 Hz; the LF sweep is 15 s." },
    { q: "Two fleets 2 km apart shoot in:", a: ["Slip sweep (12 s offset)", "ISS", "Flip-flop", "They cannot shoot"], c: 0, why: "1.5-3 km = slip sweep." },
    { q: "Who positions the truck on the point?", a: ["The vibpusher", "The observer", "Traffic control", "The driver alone with the GPS"], c: 0, why: "They check manholes and obstacles." },
    { q: "Radio channel 2 is reserved for:", a: ["Traffic control", "The night supervisor", "The observer", "Everyone"], c: 0, why: "Nobody must interfere." },
    { q: "Without RTK fixed on the truck, what is the reference?", a: ["The ground marking", "The truck's GPS position", "The driver's memory", "The preplot"], c: 0, why: "Survey marking on the ground." },
    { q: "\"No shoot\" distance of a V4 to a building?", a: ["< 5 m", "< 35 m", "< 25 m", "< 15 m"], c: 0, why: "V1 35 m, V2 25 m, V3 15 m, V4 5 m." }
  ]
};

/* ---------------- VIBPUSH ---------------- */
APP.MODULES.vibpush = {
  title: "Vibpusher & fleet safety", icon: "flag", color: "#e8862a",
  intro: "The key role in the field at night: position, check, coordinate, protect.",
  lessons: [
    { id: "vp-1", title: "Positioning the trucks", min: 4, html: `
      <ul>
        <li>Every night, the vibpath lead gives the vibpusher, drivers and PPV the <b>shooting sequence</b> and the <b>planned forces</b>.</li>
        <li>The vibpusher is <b>always present on foot</b> to place the trucks on the points staked by survey.</li>
        <li>They check that there are no <b>cast-iron manholes</b> or obstacles (<b>bridges</b>…) under the baseplates.</li>
        <li>If a point has to be moved without RTK fixed: they <b>mark the baseplate position on the ground</b> for survey.</li>
        <li>They tell traffic control (2nd radio) about <b>special moves</b>: skip, end of section, reversing.</li>
      </ul>` },
    { id: "vp-2", title: "Safety around the vibrators", min: 4, html: `
      <ul>
        <li>The vibpusher is not part of the traffic set-up but is <b>responsible for safety around the vibrator</b>: no pedestrian approaches the machines.</li>
        <li>On <b>narrow tracks</b>, they always stand where they are at <b>no risk</b> from the truck.</li>
        <li>Every reversing move is announced and coordinated on channel 1.</li>
        <li>Internal reference procedures: IN 317 (operations), IN 320 (distances), <b>IN 321 (working around a vibrator)</b>, IN 318 (refuelling), IN 319 (start-up and shutdown), IN 322 (maintenance), IN 323 (tyres).</li>
      </ul>
      <div class="callout">The online permitter can accompany the fleet: access to closed areas (keys), dealing with residents and onlookers.</div>` }
  ],
  quiz: [
    { q: "The vibpusher finds a manhole cover under the position:", a: ["They move the truck and mark the new position", "They let it vibrate", "They skip the point without saying anything", "They call the client"], c: 0, why: "Avoid the object and document it." },
    { q: "On a narrow track, the vibpusher must…", a: ["stand where they are at no risk", "walk in front of the reversing truck", "stay in the cab", "stand between the two trucks"], c: 0, why: "Their own safety first." },
    { q: "Who tells traffic control about a reversing move?", a: ["The vibpusher, on the 2nd radio", "Nobody", "The observer by phone", "The PPV operator"], c: 0, why: "Skip, end of section, reversing." },
    { q: "Which procedure covers working around a vibrator?", a: ["IN 321", "IN 333", "IN 318", "IN 100"], c: 0, why: "IN 321: Working around a vibrator." },
    { q: "An onlooker walks towards a vibrator that is vibrating:", a: ["Stop them and move them out of the danger zone", "Let them watch", "Carry on without saying anything", "Ask them to film"], c: 0, why: "Everyone's responsibility, the vibpusher's first." }
  ]
};

/* ---------------- PPV (from instruction IN 333, Broye version of 24/11/2026) ---------------- */
APP.MODULES.ppv = {
  title: "PPV measurements", icon: "gauge", color: "#e8862a",
  intro: "Protecting buildings: instruction IN 333, its limits and its radio rules.",
  doc: [{ t: "IN 333 — Instruction for PPV measurements (Broye)", f: "docs/IN333_PPV_Broye.pdf" }],
  lessons: [
    { id: "ppv-1", title: "Why we measure: the standard and the limits", min: 4, html: `
      <p>Monitoring means measuring <b>in real time</b> the vibrations reaching a building while the vibrators are working. The device, a <b>GSI VMS</b>, measures particle velocity on 3 axes: this is the <b>PPV</b> (Peak Particle Velocity), in mm/s. 5 devices are mobilised.</p>
      <h4>The VSS 40 312 standard</h4>
      <p>The limits come from the Swiss standard <b>VSS 40 312</b> (formerly SN 640 312). For vibroseis, buildings of class 3 (normally sensitive) and 4 (particularly sensitive) are used, with the "frequent" frequency class (sweeps from 8 s to 1 min).</p>
      <div class="seuils">
        <div class="s warn"><b>6 mm/s</b><span><b>Normally sensitive</b> building: the velocity must stay below this.</span></div>
        <div class="s bad"><b>3 mm/s</b><span><b>Particularly sensitive</b> building: historic monuments, old buildings, vibration-sensitive industries…</span></div>
      </div>
      <h4>What the distance / velocity curves show</h4>
      <p>In a test with two synchronised Mark IVs (80 % and 50 %):</p>
      <ul>
        <li>3 mm/s is exceeded only <b>within 20 m</b>;</li>
        <li>6 mm/s is not exceeded <b>beyond 12 m</b>;</li>
        <li>beyond 30 m, it drops to about <b>1 mm/s</b>, the trigger level, comparable to background noise (cars, trains, wind…).</li>
      </ul>` },
    { id: "ppv-2", title: "When to measure: distances and codes", min: 4, html: `
      <p>Every day the PPV operator receives the <b>list of VPs to measure</b>:</p>
      <ul>
        <li><b>Every V1 to V8 VP within 50 m</b> of a building, a bridge or another structure;</li>
        <li><b>V9</b> (low frequency) only if a building is <b>between 35 and 50 m</b> from a vibrator (the LF zone normally contains no point close to a house).</li>
      </ul>
      <h4>Minimum distance for each code</h4>
      <table class="tbl small">
        <tr><th>Outside Quaternary (1 stack)</th><th>Minimum distance</th><th>Quaternary (2 stacks)</th><th>Minimum distance</th></tr>
        <tr><td>V1 · 2 Mark IV · 80 %</td><td>&gt; 35 m</td><td>V5 · 2 Mark IV · 80 %</td><td>&gt; 35 m</td></tr>
        <tr><td>V2 · 2 Mark IV · 50 %</td><td>&gt; 25 m</td><td>V6 · 2 Mark IV · 50 %</td><td>&gt; 25 m</td></tr>
        <tr><td>V3 · 1 Mark IV · 80 %</td><td>&gt; 15 m</td><td>V7 · 1 Mark IV · 80 %</td><td>&gt; 15 m</td></tr>
        <tr><td>V4 · 1 Mark IV · 50 %</td><td>&gt; 5 m</td><td>V8 · 1 Mark IV · 50 %</td><td>&gt; 5 m</td></tr>
        <tr><td colspan="2">V9 · 3 Mark IV · 80 % · 15 s, 3-20 Hz</td><td colspan="2">&gt; 35 m</td></tr>
      </table>
      <p><b>Below the minimum distance for its code, a VP is not vibrated with that code.</b></p>
      <p class="muted">Recording length: 36 s per sweep for V1 to V8 (each sweep of a 2-stack VP is recorded); 15 s for V9 — to be confirmed with the client.</p>` },
    { id: "ppv-3", title: "The procedure step by step", min: 4, html: `
      <ol class="steps">
        <li>Place the device <b>on the building's floor slab</b> if possible; otherwise on hard, solid ground (asphalt, concrete), at a distance from the vibrator <b>equal to that of the nearest building</b>.</li>
        <li><b>Tell the driver</b> that the PPV is in place and ready.</li>
        <li><b>Automatic trigger at 1 mm/s</b>, with no action needed; below 1 mm/s, the device records nothing.</li>
        <li>Recording over the sweep length approved by the client; for 2-stack VPs (V5-V8), <b>both sweeps are monitored</b>.</li>
        <li>Normal value: next point. Excessive value: ask the drivers to <b>change the sweep for the next position</b>.</li>
      </ol>
      <div class="callout red big"><b>When a PPV measurement is mandatory, no vibration before the device is in place and ready.</b> Only the PPV operator can allow the driver to start.</div>
      <p>The device records its GPS position; the operator can add <b>photos</b> or mark the position on a map if the GPS is doubtful.</p>
      <p>The devices are collected <b>early in the morning</b>, the data downloaded during the day and put on the server: they are used in case of a <b>dispute or complaint</b> (map or PDF report for the night concerned).</p>` },
    { id: "ppv-4", title: "Limits and radio instructions", min: 5, html: `
      <p>The operator monitors all three axes continuously, <b>the vertical axis (Vz) being the most critical</b>. Maximum limit: <b>6 mm/s</b>.</p>
      <div class="seuils">
        <div class="s ok"><b>1 – 5 mm/s</b><span>No communication, vibration continues normally.</span></div>
        <div class="s warn"><b>5 – 6 mm/s</b><span>Warn the driver that the value is close to the limit. The next sweep is done <b>at lower force</b> if the trucks are getting closer to buildings.</span></div>
        <div class="s bad"><b>&gt; 6 mm/s</b><span>Tell the driver the limit was exceeded. The sweep <b>is not interrupted</b>, and <b>no new sweep</b> is started at that position, even at lower force. Reduced force for the following points.</span></div>
      </div>
      <h4>2-stack VPs (V5 to V8)</h4>
      <p>If the 1st sweep exceeds the limit, it is not interrupted but <b>the 2nd sweep is skipped</b>: no 2nd sweep at reduced force, no repeat of both sweeps at reduced force.</p>
      <h4>Adjusting the force of the following points</h4>
      <div class="flow"><span>V1</span><i>→</i><span>V2</span><i>→</i><span>V3</span><i>→</i><span>V4</span><small>&nbsp; outside Quaternary</small></div>
      <div class="flow"><span>V5</span><i>→</i><span>V6</span><i>→</i><span>V7</span><i>→</i><span>V8</span><small>&nbsp; Quaternary area</small></div>
      <p>Limit already exceeded at <b>V4, V8 or V9</b> (minimum force): the following points are <b>skipped</b> if the buildings require it.</p>
      <ul>
        <li>The operator can <b>lower the limit to 3 mm/s</b> if they judge the building or structure particularly sensitive.</li>
        <li>Drivers follow their radio instructions <b>strictly</b>.</li>
        <li><b>Report</b>: every PPV above the limits + reason (<b>UID + number in the vibpath</b>).</li>
      </ul>` }
  ],
  quiz: [
    { q: "Can a sweep start if the PPV is not ready when a measurement is mandatory?", a: ["No, never", "Yes if the driver is in a hurry", "Yes for a V4", "Yes if the building is empty"], c: 0, why: "Only the PPV operator allows the start." },
    { q: "Limit for a normally sensitive building?", a: ["6 mm/s", "3 mm/s", "1 mm/s", "12 mm/s"], c: 0, why: "VSS 40 312: 6 mm/s (3 mm/s if particularly sensitive)." },
    { q: "Which standard sets the limits?", a: ["VSS 40 312", "VSS 40 886", "SN 640 871", "ISO 14001"], c: 0, why: "VSS 40 312 (formerly SN 640 312)." },
    { q: "A reading of 4 mm/s on a normal building:", a: ["No communication, carry on", "I warn the driver", "Stop the sweep", "Skip the next point"], c: 0, why: "1 to 5 mm/s: no communication." },
    { q: "A reading of 5.5 mm/s:", a: ["I warn the driver; lower force at the next point if getting closer to buildings", "Stop immediately", "Nothing", "Repeat the VP at 50 %"], c: 0, why: "5-6 mm/s band." },
    { q: "A V6 exceeds 6 mm/s on the 1st sweep:", a: ["The 1st sweep runs to the end, the 2nd is skipped", "Repeat both sweeps at reduced force", "Do the 2nd sweep at low drive", "Stop the 1st sweep"], c: 0, why: "Rule for 2-stack VPs." },
    { q: "Limit exceeded on a V2: which code at the next point if the buildings require it?", a: ["V3", "V1", "V5", "V9"], c: 0, why: "V1 → V2 → V3 → V4." },
    { q: "Limit exceeded on a V4:", a: ["The following points are skipped if the buildings require it", "Switch to V5", "Switch to V1", "Carry on in V4 without saying anything"], c: 0, why: "V4, V8, V9 = minimum force." },
    { q: "When is a V9 measured?", a: ["If a building is between 35 and 50 m", "Always", "Never", "If a building is within 100 m"], c: 0, why: "And every V1-V8 within 50 m of a building or structure." },
    { q: "Minimum distance to a building to vibrate in V3?", a: ["More than 15 m", "More than 35 m", "More than 5 m", "More than 50 m"], c: 0, why: "V1 35 m, V2 25 m, V3 15 m, V4 5 m." },
    { q: "Where should the device preferably be placed?", a: ["On the building's floor slab", "In the garden grass", "On the vibrator", "In the car"], c: 0, why: "Otherwise hard ground, at an equal distance." },
    { q: "What does the exceedance report contain?", a: ["The UID and the number in the vibpath + the reason", "The landowner's name", "Nothing, only the value matters", "Working hours"], c: 0, why: "Every PPV above the limits is reported." },
    { q: "Which axis is the most critical?", a: ["Vertical (Vz)", "North-South", "East-West", "None"], c: 0, why: "All three are monitored, Vz first." }
  ]
};

/* ---------------- TRAFFIC ---------------- */
APP.MODULES.traffic = {
  title: "Traffic control & signage", icon: "cone", color: "#e8862a",
  intro: "Securing the mobile work site on the road, at night and often in fog.",
  lessons: [
    { id: "tc-1", title: "The set-up on a two-way road", min: 5, html: `
      <p>Convoy safety follows the Swiss standard <b>VSS 40.886</b> (mobile work sites).</p>
      <div data-widget="dispositif"></div>
      <ul>
        <li>In the centre: the <b>vibrator(s)</b>, made visible by beacons, LED lighting and a "Roadworks" sign.</li>
        <li>The <b>two traffic controllers</b> stand on either side, with <b>retroreflective green/red paddles</b> and <b>light wands</b>. They coordinate <b>by radio</b> to open one direction or the other.</li>
        <li><b>By default, if there is no traffic, both directions stay closed.</b></li>
        <li><b>"Roadworks"</b> signs (plus <b>60 km/h</b> and end-of-limit outside built-up areas) on each side: <b>no more than 50 m in built-up areas, 150 to 250 m outside</b> (DGMR diagrams in the HSSE plan, see the HSE traffic control module).</li>
        <li>Signs of class <b>R2 or R3</b> (standard SN 640 871).</li>
      </ul>` },
    { id: "tc-2", title: "Junctions, tracks and radio", min: 3, html: `
      <ul>
        <li><b>Junction or roundabout</b>: extra operators block the side road or every entry to the roundabout until the work site has left the area.</li>
        <li>A <b>vehicle shared</b> between fleets brings this reinforcement and moves the warning triangles as the work site progresses.</li>
        <li><b>Farm / forest tracks</b> too narrow to pass: no traffic control; "Roadworks" triangles are placed <b>across the junctions</b> before and after to close the section.</li>
        <li>The <b>TC radio channel</b> is reserved for them; the vibpusher warns them of special moves (skip, end of section, reversing).</li>
        <li>Clothing: <b>class 3</b> high visibility, head torch, light wand.</li>
      </ul>` }
  ],
  quiz: [
    { q: "No car in sight: both directions are…", a: ["Closed", "Open", "Opened alternately every minute", "As the driver chooses"], c: 0, why: "By default both directions stay closed." },
    { q: "Distance of the signs outside built-up areas?", a: ["150 to 250 m", "No more than 50 m", "20 m", "500 m"], c: 0, why: "No more than 50 m in built-up areas, 150 to 250 m outside." },
    { q: "Which standard covers the mobile work site?", a: ["VSS 40.886", "ISO 9001", "SN 640 871 only", "None"], c: 0, why: "SN 640 871 covers the sign class." },
    { q: "The convoy reaches a roundabout:", a: ["Extra operators block every entry", "Go through without stopping", "One TC is enough", "Wait for daylight"], c: 0, why: "Until the work site has left the area." },
    { q: "On a narrow forest track:", a: ["Warning triangles across the junctions before and after", "Two TC with paddles", "Nothing is needed", "One TC in the middle of the track"], c: 0, why: "The section is closed to traffic." },
    { q: "How do the two TC coordinate?", a: ["By radio, on their dedicated channel", "By hand signals", "By text message", "They do not coordinate"], c: 0, why: "Channel reserved for TC." }
  ]
};

/* ---------------- LF ---------------- */
APP.MODULES.bf = {
  title: "Low-frequency (LF) mode", icon: "wave", color: "#c2410c",
  intro: "Two special nights, with different fleets and a different sweep.",
  lessons: [
    { id: "bf-1", title: "Principle and how it runs", min: 4, html: `
      <ul>
        <li>Part of the area is vibrated a second time in <b>low frequency</b>, on a <b>120 m</b> grid (one station in three on the LF lines, numbered normal line + 2000).</li>
        <li><b>2 fleets of 3 vibrators</b> (the spare vibrator is used), code <b>V9</b>: <b>15 s</b> sweep (3 → 8 Hz in 12 s, then 8 → 20 Hz in 3 s), 80 % drive, 1 stack.</li>
        <li>About <b>1,400 points</b>, up to <b>360 VPs per night</b>. Points close to houses (V2 to V4) are not shot in LF.</li>
        <li>One night per zone (schedule of 30/11): <b>North zone on 26/01</b>, <b>South zone on 31/01</b>.</li>
        <li>LF <b>does not use the lake hydrophones</b>.</li>
      </ul>
      <p class="muted">Electronics codes: BB 8001 (production) / LF 8003 (low frequency).</p>` }
  ],
  quiz: [
    { q: "How many vibrators per fleet in LF?", a: ["3", "2", "1", "6"], c: 0, why: "2 fleets of 3." },
    { q: "Length of the LF sweep?", a: ["15 s", "36 s", "7 s", "79 s"], c: 0, why: "12 s from 3 to 8 Hz then 3 s from 8 to 20 Hz." },
    { q: "Spacing of the LF grid?", a: ["120 m", "40 m", "350 m", "20 m"], c: 0, why: "One station in three." },
    { q: "Which code for an LF point?", a: ["V9", "V1", "A1", "K3"], c: 0, why: "V9." },
    { q: "Are V2-V4 points close to houses shot in LF?", a: ["No", "Yes", "Yes but at 50 %", "Only at weekends"], c: 0, why: "Excluded from LF mode." }
  ]
};

/* ---------------- MECHANICS ---------------- */
APP.MODULES.meca = {
  title: "Vibrators: maintenance, parking, refuelling", icon: "wrench", color: "#64748b",
  intro: "Trucks ready every evening, with no incident during refuelling.",
  lessons: [
    { id: "mec-1", title: "Audit, parking and refuelling", min: 4, html: `
      <h4>Start-up audit</h4>
      <p>In the week before vibrating starts: radio/cable similarity audit. It checks <b>every safety item on the trucks</b>, the <b>quality of the vibration</b> and approves the production sweep. Report + raw data.</p>
      <h4>Parking</h4>
      <p><b>Permitted</b> parking spots, as central as possible in the shooting zone.</p>
      <h4>Refuelling</h4>
      <ul>
        <li>Refuelling at the parking spot with an <b>approved mobile tank</b>; night refuelling possible with the same tank near the fleets.</li>
        <li>Sensitive operations: dedicated procedures (transport, refuelling, incident handling), carried out <b>only by trained and authorised staff</b>.</li>
      </ul>
      <h4>Reference procedures</h4>
      <p>IN 317 Vibrator General Operations · IN 318 Vibrator Refueling · IN 319 Vibrator Starting and Shutdown · IN 320 Vibrator Safety Distances · IN 323 Vibrator Changing Tires · IN 335 CEMO diesel tanks (FR). Details in the module "HSE: mechanics, refuelling and fuel".</p>
      <p><b>PPE</b>: gloves and safety glasses for any work on the vibrators.</p>` }
  ],
  quiz: [
    { q: "Who may refuel a vibrator?", a: ["Only trained and authorised staff", "Anyone in the fleet", "Traffic control", "The driver without a procedure"], c: 0, why: "Procedures IN 318 / 319." },
    { q: "What is used for refuelling?", a: ["An approved mobile tank", "Jerrycans", "The nearest petrol station", "A farmer's truck"], c: 0, why: "At the parking spot." },
    { q: "When is the vibrator audit done?", a: ["The week before vibrating starts", "After the project ends", "Once a month", "Never"], c: 0, why: "Safety, vibration quality, sweep." },
    { q: "Mandatory PPE for working on a vibrator?", a: ["Gloves and safety glasses", "None", "Motorbike helmet", "FFP2 mask"], c: 0, why: "On top of the acquisition PPE." }
  ]
};

/* ---------------- DATA / QC ---------------- */
APP.MODULES.data = {
  title: "Data, QC and deliverables", icon: "db", color: "#7a6fbf",
  intro: "Where the data go, who validates them, what is sent to the client every day.",
  lessons: [
    { id: "dat-1", title: "Data organisation", min: 4, html: `
      <ul>
        <li>Documents on the GTGI internal server (RAID 6, cloned every 24 h); acquisition data on <b>2 NAS units</b> in different premises.</li>
        <li>Access limited to authorised people; transfers between departments <b>through the department heads only</b>.</li>
      </ul>
      <table class="tbl small">
        <tr><td><code>20-TOPO</code></td><td>Audits, References, Raw (by day, then by instrument)</td></tr>
        <tr><td><code>21-DATAS/213-RAW_DATA/Nodes</code></td><td>Scanner files (sensor-to-station assignment), one folder per day</td></tr>
        <tr><td><code>…/Sources/05-Timebreaks</code></td><td>GPS time stamps of all shots</td></tr>
        <tr><td><code>…/Sources/06-Sources</code></td><td>Vibrator returns (reports, Force 3 PSS)</td></tr>
        <tr><td><code>…/Sources/07-Pilots</code></td><td>Synthetic pilots for correlation</td></tr>
        <tr><td><code>…/Sources/09-PPV</code></td><td>PPV data, by day then by instrument</td></tr>
        <tr><td><code>21-DATAS/218-QC</code></td><td>Scripts, ProductionQC, DataQC (daily pptx)</td></tr>
      </table>` },
    { id: "dat-2", title: "Daily QC and validation", min: 5, html: `
      <h4>Deployment QC</h4>
      <p>Map of deployed stations: coordinates <b>survey vs scanners</b>. Any unassigned station is checked in the field. Checks: start-up parameters, sampling, GPS clock, position / line-station, battery.</p>
      <h4>Delivered every day before noon</h4>
      <ul>
        <li>Raw PSS and PSS of validated shots.</li>
        <li><b>Source QC report</b>: vibrator parameters, abnormal points, positions vs staking, lists to re-acquire / re-survey.</li>
        <li><b>Spread QC report</b>: laid out, picked up, harvested; impacts, batteries; ready stock; forecast +24/+48 h; trace statistics.</li>
        <li><b>Progress report</b>: weather, stand-by, production per fleet, incidents.</li>
      </ul>
      <p>Internal validation is done by the <b>observer</b> (real-time returns) then <b>QC</b>; final validation by the <b>Bird Dog</b>.</p>
      <h4>Shot cancellation codes</h4>
      <p>K1 preplot · K2 permitting · K3 survey · K4 QC · K5 acquisition.</p>
      <h4>Final deliverables</h4>
      <p>Continuous data, raw CRG SEGY, nav-merged stacked CRG SEGY, final SPS, raw and validated vibrator returns, acquisition report, audit results.</p>` }
  ],
  quiz: [
    { q: "Where are the timebreaks stored?", a: ["21-DATAS/213-RAW_DATA/Sources/05-Timebreaks", "20-TOPO/Raw", "218-QC/00-Scripts", "On the desktop"], c: 0, why: "05-Timebreaks." },
    { q: "QC reports are delivered every day…", a: ["before noon", "at 20:15", "the next evening", "once a week"], c: 0, why: "Before noon, source QC sent at 12:00." },
    { q: "Who gives final approval of the production?", a: ["The Bird Dog (client)", "The observer", "The driver", "The logistics officer"], c: 0, why: "After review by the client representative." },
    { q: "A station shows as unassigned:", a: ["It is checked in the field and the assignment redone", "Ignore it", "Set it to K1", "Wait until the end of the project"], c: 0, why: "Deployment QC rule." },
    { q: "Code for a shot cancelled for permitting reasons?", a: ["K2", "K5", "V2", "G1"], c: 0, why: "K1 preplot, K2 permitting, K3 survey…" }
  ]
};

/* ---------------- PERMITTING ---------------- */
APP.MODULES.permit = {
  title: "Permitting", icon: "key", color: "#7a6fbf",
  intro: "The permits that make everything else possible, and the relationship with residents.",
  lessons: [
    { id: "per-1", title: "Obtaining and recording a permit", min: 5, html: `
      <p>The project covers 68 municipalities; permitting of private parcels is coordinated by Geo2X with 6 field permitters.</p>
      <h4>Procedure</h4>
      <ol class="steps">
        <li><b>On-site visit</b>: explain the project, show the locations and <b>a node</b>, leave a <b>flyer</b>.</li>
        <li>Nobody home? Flyer + business card in the letterbox.</li>
        <li>No answer <b>after a week</b>: second visit.</li>
        <li><b>Verbal permission preferred</b> (written if complications are likely), contact details always recorded.</li>
      </ol>
      <h4>Types of access</h4>
      <p><span class="tag">Source and sensor</span> <span class="tag">Sensors only</span> <span class="tag">Sources only</span> <span class="tag">Passage only</span> <span class="tag red">NO GO</span></p>
      <h4>Recorded for each parcel</h4>
      <p>EGRID, municipality, parcel number, type; permitter, status, access, date and type of agreement; crops, sensitivity, need to be notified; farmer and landowner; keys / codes and instructions for the production crew.</p>
      <p><b>Equipment</b>: GTGI orange vest, GTGI vehicle, SGE mandate letter, a sensor, business cards, flyers, tablet with the app, dedicated phone, paper permits.</p>` },
    { id: "per-2", title: "Permit online, complaints and damage", min: 5, html: `
      <h4>During layout</h4>
      <ul>
        <li>Contact again those who want to be notified; appointments for <b>gates and barriers</b>.</li>
        <li>Make sure the <b>landowners' instructions</b> are followed in the field; help the crews (removing sensors or flags on request…).</li>
      </ul>
      <h4>During shooting (night)</h4>
      <ul>
        <li>Guarantee vibrator access in closed areas (keys).</li>
        <li><b>Deal with residents and onlookers</b>, calm people disturbed by night-time nuisance.</li>
        <li>Like everyone: keep third parties out of the danger zone.</li>
      </ul>
      <h4>Complaints</h4>
      <ul>
        <li><b>Crops</b>: visit with the farmer, assessment (ruts…), photos, amount according to the scales, follow-up of repairs.</li>
        <li><b>Buildings</b>: get the position, date-time and <b>PPV value</b> from acquisition, preliminary report, visit and documentation.</li>
      </ul>
      <div class="callout">Public hotline: <b data-widget="hotline"></b> (on the flyers and leaflets). Each permitter also has their own number, given to the people directly concerned.</div>` }
  ],
  quiz: [
    { q: "Nobody home on the first visit:", a: ["Flyer + business card, second visit after a week", "Consider it granted", "Come back the next day at 06:00", "Lay out anyway"], c: 0, why: "Permitting procedure." },
    { q: "Which type of permission is preferred?", a: ["Verbal (written if complications are possible)", "Always written and signed", "By text message", "None, the cantonal permit is enough"], c: 0, why: "Verbal, recorded in the app." },
    { q: "A \"passage only\" parcel allows you to:", a: ["Cross it, without laying out or vibrating", "Lay out sensors", "Vibrate", "Nothing at all"], c: 0, why: "Five possible types of access." },
    { q: "For a complaint about a crack in a building, you get:", a: ["Position, date-time and PPV value", "The driver's name only", "Nothing, you refuse", "The Clockify hours"], c: 0, why: "Before the preliminary report." },
    { q: "What do you show the landowner during the visit?", a: ["The planned locations and a node", "The full SGE contract", "The seismic data", "Nothing"], c: 0, why: "Explanation + node + flyer." }
  ]
};

/* ---------------- LAKES ---------------- */
APP.MODULES.lacustre = {
  title: "Lake acquisition", icon: "boat", color: "#0e7490",
  intro: "What happens on the lakes, subcontracted to S3.",
  lessons: [
    { id: "lac-1", title: "Airgun and hydrophones", min: 3, html: `
      <ul>
        <li><b>Lake Morat</b>: 6,138 shots, 710 hydrophones — airgun from <b>18 to 25/01</b>.</li>
        <li><b>Lake Neuchâtel</b>: 4,023 shots, 586 hydrophones — airgun from <b>08 to 13/02</b>.</li>
        <li>Shooting <b>by day</b>, about <b>1,000 shots per day</b>; line spacing 180 m, shot spacing 10 m. Hydrophones: line spacing 280 m, receiver spacing 60 m.</li>
        <li>Hydrophones are laid first in Morat (before 18/01), then <b>transferred</b> to Neuchâtel as they are released.</li>
        <li>Bases: <b>Vully-les-Lacs</b> (Morat) and <b>Estavayer-le-Lac</b> (Neuchâtel).</li>
        <li>Morat is done first to free the hydrophones; LF does not use them.</li>
      </ul>` }
  ],
  quiz: [
    { q: "Airgun shooting takes place…", a: ["by day", "at night", "on Sundays", "at the same time as LF"], c: 0, why: "About 1,000 shots per day." },
    { q: "Which lake is shot first?", a: ["Morat", "Neuchâtel", "Both at the same time", "Biel"], c: 0, why: "To free the hydrophones." },
    { q: "How many hydrophones in total?", a: ["1,296", "47,000", "710", "10,161"], c: 0, why: "Morat 710 + Neuchâtel 586." }
  ]
};

/* ---------------- HSE (job) ---------------- */
APP.MODULES.hse = {
  title: "HSE: leading project safety", icon: "shield", color: "#d64545",
  intro: "Points of attention by department for HSE staff and supervisors.",
  lessons: [
    { id: "hse-1", title: "Inductions and follow-up", min: 4, html: `
      <ul>
        <li>Every newcomer attends the <b>induction</b>: objectives, area, general rules, <b>MEDEVAC</b>, schedule, communication channels, daily organisation, then the risks / procedures / contacts / PPE of their job.</li>
        <li>Daily toolbox (20:15 for shooting), follow-up of the PPE provided (high visibility, gloves, hearing protection, head torches) and reminder about personal footwear.</li>
        <li>Full risk analysis in the <b>HSSE plan (PHSE)</b>; risk tables by department in the PEP.</li>
      </ul>
      <h4>Points of attention by department</h4>
      <table class="tbl small">
        <tr><th>Department</th><th>Watch for</th></tr>
        <tr><td>Survey</td><td>Lone working in forest, hunting, logging, slopes, roadside signage, leaving before dark.</td></tr>
        <tr><td>Nodes</td><td>Slopes &gt; 30° only if comfortable, &gt; 35° forbidden, roadside, handling at the depot (safety boots).</td></tr>
        <tr><td>Vibro</td><td>Distances to the vibrators, reversing, VSS 40.886 mobile work site, night / cold / fog, refuelling (trained staff).</td></tr>
        <tr><td>Everyone</td><td>Driving (ice, tiredness after a night shift), e-scooter (helmet + vest), third parties near the machines.</td></tr>
      </table>` }
  ],
  quiz: [
    { q: "Which document contains the full risk analysis?", a: ["The HSSE plan (PHSE)", "The DPR", "The SPS file", "The sweep memo sheet"], c: 0, why: "The PEP summarises, the PHSE gives the details." },
    { q: "What must the induction cover?", a: ["In particular MEDEVAC and the risks of the job", "Only the working hours", "Only Clockify", "Nothing, it is optional"], c: 0, why: "Mandatory induction at mobilisation." },
    { q: "Refuelling the vibrators:", a: ["Trained and authorised staff only", "Anyone available", "Forbidden at night", "Done by the client"], c: 0, why: "Dedicated procedures." }
  ]
};

/* ---------------- LOGISTICS ---------------- */
APP.MODULES.logistique = {
  title: "Logistics & vehicles", icon: "box", color: "#64748b",
  intro: "Bases, vehicles, consumables and accommodation.",
  lessons: [
    { id: "log-1", title: "Bases and vehicles", min: 4, html: `
      <ul>
        <li>Offices: <b>Yverdon-les-Bains</b> (8 NESTs). Logistics base: <b>Payerne</b>. Lake bases: Estavayer-le-Lac, Vully-les-Lacs.</li>
        <li>Accommodation in the area for <b>night staff</b> (avoid long drives at the end of the night); hotels for some external staff.</li>
      </ul>
      <table class="tbl small">
        <tr><th>Vehicles</th><th>Use</th><th>No.</th></tr>
        <tr><td>Mark IV vibrator</td><td>6 in production + 2 spare</td><td>8</td></tr>
        <tr><td>Line crew</td><td>Layout / pickup (1 per crew)</td><td>10</td></tr>
        <tr><td>Relayout / line check / S&R</td><td>Harvest, checks, search</td><td>5</td></tr>
        <tr><td>Night fleets</td><td>Vibpusher, PPV, TC, night supervisor, mechanics</td><td>6</td></tr>
        <tr><td>SUV / service</td><td>Management, HSE, logistics</td><td>3</td></tr>
        <tr><td>Survey</td><td>Surveyors and assistants</td><td>as needed</td></tr>
      </table>
      <h4>Consumables to track</h4>
      <p>Blue / red flags and sprays, lollipop markers (parcels with animals), stakes, tape; spikes; signage (warning triangles, paddles, light wands); PPE provided; fuel (approved tank).</p>
      <p>Demobilisation of the base and equipment until <b>17/03</b>.</p>` }
  ],
  quiz: [
    { q: "Why house the night staff in the area?", a: ["To avoid long drives at the end of the night", "It is cheaper", "For permitting", "It is not planned"], c: 0, why: "Road safety after the night shift." },
    { q: "How many line crew vehicles?", a: ["10, one per crew", "3", "20", "1"], c: 0, why: "One per crew in production." },
    { q: "Until when does demobilisation last?", a: ["17 March", "3 March", "31 December", "30 April"], c: 0, why: "End of demobilisation on 17/03." }
  ]
};
