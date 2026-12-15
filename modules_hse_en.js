/* ============================================================
   HSE: common safety core + HSE modules per job family (English).
   Sources: HSSE plan v2 of 01/12/2026, IN 230, 235, 240, 241, 265, 270, 280,
   317, 318, 319, 320, 323, 333, 335, DGMR diagrams / VSS 40 886.
   ============================================================ */
window.APP = window.APP || {};
APP.MODULES = APP.MODULES || {};

(function () {
  function fig(src, cap) { return '<figure class="fig"><img src="' + src + '" alt="" loading="lazy"><figcaption>' + cap + "</figcaption></figure>"; }
  function sv(name, cap) { return '<figure class="fig svgfig"><div class="figsvg">{{svg:' + name + "}}</div><figcaption>" + cap + "</figcaption></figure>"; }
  function row() { return '<div class="figs row">' + [].slice.call(arguments).join("") + "</div>"; }
  function one(x) { return '<div class="figs">' + x + "</div>"; }

  /* ---------- PPE (HSSE plan table, chapter 5) ---------- */
  APP.EPI = {
    cols: ["Survey", "Line crew", "Vibrator driver", "Mechanic", "PPV", "Traffic control", "Visitors", "Base: lifting", "Base: handling"],
    rows: [
      ["High-visibility clothing class 3", [1, 1, 1, 1, 1, 1, 1, 1, 1]],
      ["Safety boots", [0, 0, 1, 1, 1, 1, 1, 1, 1]],
      ["Hard hat", [0, 0, 0, 0, 0, 0, 0, 1, 0]],
      ["Safety glasses / visor", [0, 0, 2, 1, 0, 0, 0, 1, 1]],
      ["Hearing protection", [0, 0, 1, 1, 1, 1, 0, 0, 0]],
      ["Gloves", [0, 1, 1, 1, 0, 0, 0, 1, 1]],
      ["Head torch / torch", [0, 0, 1, 1, 1, 1, 0, 0, 0]],
      ["Light baton", [0, 0, 0, 0, 0, 1, 0, 0, 0]]
    ],
    note2: "for maintenance",
    map: {
      "topo": 0, "topo-assist": 0, "topo-chef": 0,
      "linecrew": 1, "relayout": 1, "linecheck": 1, "sr": 1, "noise": 1, "permit": 1, "resp-permit": 1, "demob": 8,
      "vib-driver": 2, "vib-reserve": 2, "vibpush": 2, "rabbit": 2, "chef-nuit": 2,
      "meca": 3, "vibtech": 3, "ppv": 4, "tc": 5,
      "observer": 6, "qc": 6, "sig": 6, "hse": 6, "mgmt": 6,
      "data": 8, "logistique": 8, "lacustre": 7
    }
  };

  /* ================= COMMON CORE ================= */
  APP.MODULES.securite = {
    title: "Safety (HSSE): the fundamentals", icon: "shield", color: "#d64545",
    intro: "The HSSE plan rules that apply to everyone, day and night. The project's number one risk: working on and next to open roads.",
    lessons: [
      { id: "sec-1", title: "The golden rules", min: 5, html: `
        <p>The project's HSSE objectives are simple: <b>nobody injured</b> (employee or third party), <b>no environmental incident</b>, <b>no road accident</b>, <b>no traffic offence</b>. They apply to everyone, subcontractors included (Geo2X, GTGI SASU, RealtimeSeismic, S3).</p>
        <h4>What everyone commits to</h4>
        <ul>
          <li>Attend the <b>induction</b> before starting, then the <b>daily toolbox meeting</b> (mandatory): the day's programme, current risks, feedback from the previous day.</li>
          <li><b>Stop-work right</b>: if a task seems dangerous to you (ground, equipment, environment), <b>you may stop it at any time and refuse to do it</b>. We then look at it with HSE and the team leader to find a safe way to do it.</li>
          <li><b>Report</b> every dangerous situation, every near miss, and good ideas too: this is the basis of continuous improvement.</li>
          <li><b>Take your time</b>: in winter (frost, snow, fog), slowing down is the rule.</li>
        </ul>
        <h4>Alcohol, drugs, medication (IN 230)</h4>
        <ul>
          <li><b>Zero tolerance</b>: no trace of alcohol or drugs at work, whatever the amount.</li>
          <li><b>Random tests</b> may take place, and a test is done <b>after any incident</b>. <b>Refusing a test = positive test</b>.</li>
          <li>Taking <b>medication</b> that may affect your alertness? <b>Tell your supervisor</b>: someone else will drive if needed.</li>
        </ul>
        <h4>Fitness to work (IN 235)</h4>
        <p>If your ability to work changes (injury, illness, serious fatigue), <b>tell your manager</b>. You can be fit, unfit, or fit with specific, time-limited restrictions.</p>` },

      { id: "sec-2", title: "Your PPE", min: 4, html: `
        <p>PPE depends on the job. The table below is the one in the HSSE plan; <b>the columns for your job are highlighted</b>.</p>
        <div data-widget="epi"></div>
        <ul>
          <li><b>High visibility class 3 for everyone</b>, day and night. At night: <b>trousers and top</b> in class 3.</li>
          <li><b>Provided</b>: high-visibility clothing, gloves, hearing protection, head torches. <b>Safety or walking boots: bring your own.</b></li>
          <li><b>E-scooter</b>: helmet and reflective vest mandatory, whatever the journey.</li>
          <li>Damaged, lost or unsuitable PPE gets replaced: ask logistics or HSE.</li>
        </ul>` },

      { id: "sec-3", title: "Working at the roadside", min: 6, html: `
        <p>This is <b>the project's major risk</b>: survey, laying out and picking up sensors, and above all shooting happen on and along roads <b>that cannot be closed</b>. Three answers: <b>signage</b> (VSS 40 886 standard and DGMR diagrams), <b>high visibility class 3</b>, and <b>more staff</b> in high-traffic sectors.</p>
        <h4>The signs you must know</h4>
        ${row(sv("travaux", "\"Roadworks\": announces the work site"), sv("v60", "60 km/h limit (outside built-up areas)"), sv("fin60", "End of the 60 km/h limit"))}
        ${row(sv("palette", "Two-sided traffic paddle: red = stop, green = go"), sv("deviation", "Keep left of obstacle (on the back of the trucks)"))}
        <h4>Where to place them</h4>
        <ul>
          <li><b>Inside built-up areas</b> (50 km/h or less): \"Roadworks\" sign <b>no more than 50 m</b> from the work site, on each side.</li>
          <li><b>Outside built-up areas</b>: \"Roadworks\" + <b>60 km/h</b> + end-of-limit, <b>150 to 250 m</b> before the work site, on each side.</li>
          <li>The 60 km/h sign goes up <b>from the town entry sign</b>; never place an end-of-60 sign <b>inside</b> an area that already has a lower limit (in a village, for example).</li>
          <li>Leave a free lane of <b>3.50 m recommended, 3 m minimum</b>.</li>
        </ul>
        ${row(fig("img/hse_sig_localite.jpg", "DGMR diagram: short-term works INSIDE a built-up area (signs no more than 50 m away)."), fig("img/hse_sig_hors.jpg", "DGMR diagram: short-term works OUTSIDE a built-up area (60 km/h, signs at 150-250 m)."))}
        <h4>On foot along the road</h4>
        <ul>
          <li>Walk <b>on the verge</b>, never on the carriageway, and park safely.</li>
          <li><b>Fog</b> is frequent: it reduces visibility day and night. Be extra careful.</li>
          <li>Daily reminder at the toolbox: <b>the risk stays high even with signage</b>.</li>
        </ul>` },

      { id: "sec-4", title: "Driving", min: 5, html: `
        <p>Road transport is one of the major risks of any field work. <b>The driver is responsible</b> for the vehicle, the passengers, the load and the other road users.</p>
        <h4>Project speed limits</h4>
        <table class="tbl small">
          <tr><th>Type of road</th><th>Maximum</th></tr>
          <tr><td>Unpaved forest / farm tracks</td><td><b>30 km/h</b></td></tr>
          <tr><td>Small roads without a white centre line, even outside built-up areas</td><td><b>50 km/h</b></td></tr>
          <tr><td>Roads with a white centre line</td><td>the posted limit, <b>80 km/h at most</b></td></tr>
          <tr><td>Motorway (Switzerland)</td><td>120 km/h, often reduced to 100 or 80; frequent unannounced speed cameras</td></tr>
        </table>
        <h4>Before you set off</h4>
        <ul>
          <li>Check <b>headlights, indicators, wipers, tyres</b> (pressure and condition); once a week, oil and screen wash (top up at once if low).</li>
          <li>In every vehicle: <b>first-aid kit</b>, <b>warning triangle and vest</b>, the <b>MEDEVAC</b> sheet and the environmental incident plan; <b>tow strap and winch</b> in 4x4s; <b>spill kit</b> in vibrator support vehicles.</li>
          <li><b>Pair your phone</b> with the vehicle (hands-free kit).</li>
        </ul>
        <h4>While driving</h4>
        <ul>
          <li><b>No phone in hand</b>, for calls or navigation. The co-driver navigates; alone, you set the map <b>while stopped</b>, then put the phone in its holder.</li>
          <li><b>Seat belts</b> for all passengers, front and back. Respect the <b>legal weight</b> (ask HSE if in doubt).</li>
          <li>Snow, ice: slow down and <b>increase distances</b>, braking takes much longer.</li>
          <li><b>Manoeuvres in tight spaces: always with someone guiding from outside.</b></li>
          <li>Engine off during long stops; vehicle parked properly.</li>
          <li><b>Fatigue</b>: the drive home after a night shift is a risky moment. Do not drive if you are not fit to.</li>
        </ul>` },

      { id: "sec-5", title: "Ground: slips, trips and falls", min: 5, html: `
        <p>We walk a lot, often along lines where equipment is already laid out. Slipping on the ground or tripping over equipment is a major risk, <b>made worse by frost and fog</b>. Dangerous areas are announced in the morning to day crews and in the evening to the shooting crew.</p>
        <h4>Slopes: the 30° / 35° rule</h4>
        <table class="tbl small">
          <tr><th>Slope (checked beforehand on swisstopo)</th><th>Rule</th></tr>
          <tr><td>under 30°</td><td>work with care</td></tr>
          <tr><td>30° to 35°</td><td>only <b>if you feel comfortable</b>; otherwise tell the team leader</td></tr>
          <tr><td>over 35°</td><td><b>FORBIDDEN</b>; try to move the point with the agreement of preplot and permitting</td></tr>
        </table>
        <h4>Buddy system</h4>
        <p>On steep slopes, in forest and in remote areas (poor phone coverage, few people around): <b>work in pairs</b>, or at least within <b>radio</b> range of each other at all times.</p>
        <h4>Forest and winter</h4>
        <ul>
          <li><b>Hunting</b>: find out about drives, stay highly visible. <b>Logging site</b>: never go in.</li>
          <li><b>Ticks</b>: check in the evening.</li>
          <li>Short days (≈ 8h30 of daylight at the solstice, 9 h in mid-January): <b>get out of the forest before dark</b>. Down to −5 to −10 °C at night, icy roads, waterlogged fields.</li>
        </ul>
        <h4>Carrying</h4>
        <p><b>Never lift more than 20 kg on your own</b>, or a load without a safe grip: do it with others. Straight back, load close to the body.</p>` },

      { id: "sec-6", title: "Vibrators, onlookers and tensions", min: 4, html: `
        <p>Vibrator trucks are very large and <b>articulated behind the cab</b>: many blind spots, and they can almost turn on the spot. Only essential staff move around near them.</p>
        <ul>
          <li><b>Third parties and visitors: at least 5 m from the trucks</b>, out of their path, ideally on the other side of the road. If they must pass close to the trucks, a crew member goes with them.</li>
          <li>There will be many onlookers: a crew member (permit online) welcomes them, keeps them at a distance and handles complaints. Information <b>flyers</b> are in every vehicle.</li>
        </ul>
        <h4>Angry residents, opponents</h4>
        <p>Damage, thrown objects, lasers, people lying in front of the trucks: this has already happened on other projects. What to do:</p>
        <ol>
          <li><b>Stay calm.</b></li>
          <li>De-escalate: call the <b>permit online</b> to talk (then the security officer if there is one), explaining that the police will be called if it continues.</li>
          <li><b>Take shelter</b> and protect your colleagues if needed.</li>
          <li><b>Call the police (117).</b></li>
        </ol>
        <div class="callout"><b>Never</b> touch or try to move a person (even one lying in front of a truck), never put yourself in danger, never use force, except to stop someone putting themselves in serious danger or hurting a colleague. Afterwards, even with nobody hurt: <b>report it to the police by phone</b>, then file a complaint if needed.</div>` },

      { id: "sec-7", title: "Accident: the MEDEVAC", min: 5, html: `
        <h4>Emergency numbers (Switzerland)</h4>
        <div data-widget="urgences"></div>
        <p class="muted">European emergency number: 112.</p>
        <h4>Accident with injuries: STOP OPERATIONS, then</h4>
        <ol>
          <li><b>Assess the danger</b>: secure the area to prevent another accident; move the victim away from danger if it is safe to do so. <b>Do not move</b> anyone who may have a neck or back injury, unless their life is in immediate danger.</li>
          <li><b>Call for help</b> (or have someone call), saying: <b>who</b> is calling, <b>what</b> happened, <b>where</b>, <b>when</b>, <b>how many</b> people.</li>
          <li><b>First aid</b> until help arrives: check responsiveness, stop bleeding. Unconscious and not breathing normally: <b>CPR</b>. Unconscious but breathing: <b>recovery position</b>.</li>
          <li><b>Inform the most senior person present</b> (project manager, night chief, team leader, HSE): they decide whether to resume.</li>
          <li><b>Stay with the injured person</b> until the emergency services leave, and manage the accident area.</li>
          <li><b>Inform management</b> once the situation is under control.</li>
          <li><b>Report</b>: incident report with the event category (LTI, MTC…).</li>
        </ol>
        <h4>Hospitals with 24/7 emergency departments</h4>
        <ul>
          <li><b>Hôpital intercantonal de la Broye (HIB)</b>, avenue de la Colline 3, 1530 Payerne.</li>
          <li><b>Hôpital cantonal de Fribourg (HFR)</b>, chemin des Pensionnats 2-6, 1752 Villars-sur-Glâne.</li>
        </ul>
        ${one(fig("img/hse_hopitaux.jpg", "The two hospitals with emergency departments relative to the project area. The MEDEVAC sheet and this map are in every vehicle."))}` },

      { id: "sec-8", title: "Environment: pollution, waste, sensitive sites", min: 5, html: `
        <p>The main environmental risk is a <b>diesel leak</b> (while refuelling the vibrators) or a <b>hydraulic oil</b> leak (vibrator breakdown). Every vehicle has a <b>hydrocarbon spill kit</b>.</p>
        <h4>Leak: STOP OPERATIONS, then</h4>
        <ol>
          <li><b>Assess</b>: severity, risk of another incident, which product, <b>any stream or drain nearby?</b></li>
          <li><b>Secure</b>: switch off all engines nearby, mark off the area, shut off the source if possible.</li>
          <li><b>Inform</b> the most senior person present.</li>
          <li><b>Stream or drain affected: call the fire brigade (118) straight away, even for a small leak.</b></li>
          <li><b>Contain</b> with the kit, collect the product in a suitable container. Leak that cannot be contained: <b>118</b>.</li>
          <li><b>Clean up</b>, then resume operations.</li>
          <li><b>Inform management.</b></li>
          <li><b>Report</b>: incident report, environmental incident log FO 237, and damage notification FO 236 if it happened on a public road. Contaminated waste (absorbents, soil) is stored in suitable containers for disposal.</li>
        </ol>
        <h4>Waste (IN 280)</h4>
        <p>In this order: <b>reduce, reuse, recycle</b>, and as little as possible to the bin. Oils, dirty rags and batteries come back to base, never left in nature.</p>
        <h4>Sensitive sites</h4>
        <ul>
          <li><b>Water catchments</b>: no VP in S1 protection zones; never refuel in a protection zone.</li>
          <li><b>FEDRO (OFROU)</b>: no VP within 10 m of motorway structures. <b>SBB (CFF)</b>: specific instructions near the tracks.</li>
          <li><b>Payerne airfield</b> and the <b>Grande Cariçaie</b>: access with a <b>named authorisation</b> only.</li>
          <li>Always respect permitting: <b>NO GO zones, refusals, access instructions</b>. If in doubt, do not go in, and call.</li>
        </ul>
        <h4>Amphibians and biodiversity</h4>
        <p>Amphibian breeding sites and S1 groundwater protection zones, provided by the biologists of <b>Ecoscan</b>, are <b>already removed from the shooting plan</b>: no point is vibrated inside a site or within <b>50 m</b> of it (80 points removed). Towards the end of production, on the first mild and damp nights, amphibians move to their breeding sites: you may meet them on roads and tracks.</p>
        <div class="figs"><figure class="fig"><img src="img/bio_zoom50m.jpg" alt="" loading="lazy"><figcaption>Real example from the plan: amphibian site (green), 50 m zone (dashed). Orange crosses = removed points, grey dots = kept points.</figcaption></figure></div>
        <div class="callout"><b>Two instructions for all crews</b><br>1. Animal <b>on the road</b>: wearing gloves, help it across the road. <b>Off the road</b> (track, ditch): do not touch it.<br>2. Take a <b>photo</b> and send it <b>with the location</b> to the night chief (by day, to your team leader), who passes it on to the biologists.</div>
        <p>You are not asked to recognise the species: the biologists identify it from the photo. The most common ones in the area: common frog, common toad, alpine newt, green frogs, natterjack toad, palmate newt, yellow-bellied toad.</p>
        <div class="figs row compact"><figure class="fig"><img src="img/bio_crapauds.jpg" alt="" loading="lazy"><figcaption>Pair of toads on the road.</figcaption></figure><figure class="fig"><img src="img/bio_grenouille.jpg" alt="" loading="lazy"><figcaption>Frog on a gravel track.</figcaption></figure><figure class="fig"><img src="img/bio_fosse.jpg" alt="" loading="lazy"><figcaption>Toad in a flooded ditch: do not touch it.</figcaption></figure><figure class="fig"><img src="img/bio_triton.jpg" alt="" loading="lazy"><figcaption>Newt on the tarmac.</figcaption></figure><figure class="fig"><img src="img/bio_orvet.jpg" alt="" loading="lazy"><figcaption>Slow worm at the forest edge.</figcaption></figure></div>
        <p class="small muted">Photos taken at night by the crews of another GTGI project.</p>` },

      { id: "sec-9", title: "Report: observations and incidents", min: 3, html: `
        <p>Everyone is encouraged to report what they observe, <b>negative or positive</b>: improvement, anomaly, near miss, accident.</p>
        <ul>
          <li><b>Continuous improvement cards</b>, freely available.</li>
          <li><b>Geo2X HSSE app</b>, to be downloaded by every participant: the observation goes straight to the HSSE manager.</li>
          <li>Every observation goes into the <b>action register</b> and is followed up until resolved. The most relevant ones appear in the daily report to the client.</li>
          <li><b>Major incident</b>: the client is informed <b>immediately</b> and receives a report <b>within 24 hours</b>.</li>
        </ul>
        ${one(fig("img/hse_carte_obs.jpg", "Continuous improvement card (in French): type of observation, phase, sector concerned, then description of the event."))}` }
    ],
    quiz: [
      { q: "At night, a toad is in the middle of the road:", a: ["Wearing gloves, I help it across, then photo and location to the night chief", "I leave it, it is not my job", "I take it back to the base", "I grab it bare-handed and put it in the ditch"], c: 0, why: "On the road: help it across wearing gloves. Then photo + location to the night chief." },
      { q: "A newt in a ditch beside the track:", a: ["I do not touch it: photo and location to the chief", "I move it into the field", "I catch it to identify the species", "I do nothing and tell no one"], c: 0, why: "Off the road, do not touch. The biologists identify it from the photo." },
      { q: "A source point falls 30 m from an amphibian breeding site:", a: ["It no longer exists: points within 50 m are removed from the plan", "It is vibrated at reduced force", "It is vibrated only by day", "It is vibrated if no animal is seen"], c: 0, why: "No point inside a site or within 50 m: 80 points removed before production." },
      { q: "What is the project's major risk according to the HSSE plan?", a: ["Working on and next to roads open to traffic", "Vibrations in buildings", "The cold", "Losing equipment"], c: 0, why: "Traffic cannot be stopped: signage, class 3 high visibility and extra staff." },
      { q: "A task seems dangerous to you. What do you do?", a: ["I stop it: I have the right to at any time, then we look at it with the managers", "I finish it quickly", "I do it if my colleague agrees", "I wait until the end of the week to mention it"], c: 0, why: "Stop-work right, stated in the HSSE plan." },
      { q: "You refuse an alcohol or drug test:", a: ["It counts as a positive test", "Nothing happens", "It is done again the next day", "It is allowed if you have not driven"], c: 0, why: "IN 230: refusal = positive." },
      { q: "You are taking medication that can make you drowsy:", a: ["I tell my supervisor", "I keep it to myself, it is private", "I drive anyway", "I stop the treatment"], c: 0, why: "IN 230 / HSSE plan: someone else drives if needed." },
      { q: "Which high-visibility class for all staff?", a: ["Class 3, day and night", "Class 1 during the day", "Class 2 only at the roadside", "None in forest"], c: 0, why: "Class 3, the highest, for everyone." },
      { q: "Which PPE is NOT provided by the project?", a: ["Safety or walking boots", "The high-visibility vest", "Gloves", "The head torch"], c: 0, why: "Bring your own boots." },
      { q: "Works outside a built-up area: how far ahead do the \"Roadworks\" and 60 km/h signs go?", a: ["150 to 250 m before the work site, on each side", "10 m", "No more than 50 m", "1 km"], c: 0, why: "DGMR diagram outside built-up areas: 150-250 m." },
      { q: "Works inside a built-up area (50 km/h): where does the \"Roadworks\" sign go?", a: ["No more than 50 m from the work site, on each side", "At 250 m", "Only at the front", "None inside built-up areas"], c: 0, why: "DGMR diagram inside built-up areas: max 50 m." },
      { q: "Where must you never place an end-of-60 km/h sign?", a: ["In an area that already has a lower limit, for example inside a village", "Outside built-up areas", "After the work site", "On a cantonal road"], c: 0, why: "If the work site ends in a 50 km/h area, no end-of-limit sign." },
      { q: "Maximum speed on an unpaved farm track?", a: ["30 km/h", "50 km/h", "60 km/h", "80 km/h"], c: 0, why: "30 km/h unpaved, 50 km/h without a centre line, 80 km/h at most with a centre line." },
      { q: "Small paved road without a white centre line, outside built-up areas:", a: ["50 km/h at most", "80 km/h", "The posted limit, even 80", "30 km/h"], c: 0, why: "Project rule." },
      { q: "You are driving alone and need to change route on your phone:", a: ["I stop, set the map, then put the phone in its holder", "I do it while driving slowly", "I hold the phone on the steering wheel", "I do it at a red light"], c: 0, why: "No phone in hand while driving." },
      { q: "Manoeuvring in a tight space:", a: ["Always with someone guiding from outside", "Alone, slowly", "With the radio on", "Forbidden"], c: 0, why: "Mandatory under the HSSE plan." },
      { q: "A 32° slope to cross to lay a sensor:", a: ["Only if I feel comfortable, otherwise I tell the team leader", "Forbidden in all cases", "Free if the ground is dry", "Downhill, without equipment"], c: 0, why: "Above 30°: only if comfortable; above 35°: forbidden." },
      { q: "A 38° slope:", a: ["Forbidden: try to move the point with preplot and permitting", "Allowed uphill", "Go in pairs", "Go at night, it is cooler"], c: 0, why: "Over 35°, no work." },
      { q: "In forest, in an area with no phone coverage:", a: ["Buddy system: in pairs, or within radio range at all times", "Everyone goes their own way to be faster", "Go alone and report in the evening", "Only go at night"], c: 0, why: "Buddy system rule." },
      { q: "A 25 kg crate to load:", a: ["I carry it with someone else (or a machine)", "I carry it alone, bending my back", "I drag it on the ground", "I throw it into the vehicle"], c: 0, why: "Never lift more than 20 kg on your own." },
      { q: "Minimum distance between onlookers and the vibrator trucks?", a: ["5 m, out of their path", "1 m", "50 cm", "None if the truck is stopped"], c: 0, why: "Ideally on the other side of the road." },
      { q: "Someone lies down in front of a vibrator truck:", a: ["I stay calm, call the permit online then the police; I do not touch them", "I move them myself", "The truck moves forward slowly", "I use force to get them out"], c: 0, why: "Never touch or move a third party." },
      { q: "Ambulance number in Switzerland?", a: ["144", "117", "118", "1414"], c: 0, why: "144 ambulance, 117 police, 118 fire brigade, 1414 Rega, 145 poisoning, 112 European emergency." },
      { q: "Accident: what is the very first thing to do?", a: ["Stop operations and assess the danger", "Call the project manager", "Write the report", "Move the injured person into the vehicle"], c: 0, why: "MEDEVAC: stop, assess, alert, give first aid…" },
      { q: "Unconscious casualty who is breathing normally:", a: ["Recovery position", "CPR", "Sit them up", "Give them a drink"], c: 0, why: "CPR if not breathing normally." },
      { q: "Casualty with a possible back injury, no immediate danger:", a: ["Do not move them", "Put them in the car", "Help them walk", "Turn them onto their front"], c: 0, why: "Unless their life is in immediate danger." },
      { q: "Which hospital with a 24/7 emergency department is inside the project area?", a: ["The Hôpital intercantonal de la Broye, in Payerne", "CHUV in Lausanne", "Yverdon hospital", "There is none"], c: 0, why: "HIB Payerne; otherwise HFR in Villars-sur-Glâne." },
      { q: "A small diesel leak reaches a drain grate:", a: ["I call the fire brigade (118) straight away, even though the leak is small", "I clean up and say nothing", "I rinse it with water", "I wait until the next day"], c: 0, why: "Stream or drain affected = 118 straight away." },
      { q: "What does every vehicle carry for a hydrocarbon leak?", a: ["A hydrocarbon spill kit", "A water fire extinguisher", "Nothing", "Building sand"], c: 0, why: "To contain, absorb and collect the pollutant." },
      { q: "A colleague was nearly run over, but nobody is hurt:", a: ["I report it (card or app): it is a near miss", "Nothing to report since nobody is hurt", "I only mention it if it happens again", "I tell the client directly"], c: 0, why: "Near misses are reported." },
      { q: "Major incident: within what time does the client receive a report?", a: ["24 hours (and is informed immediately)", "One week", "At the end of the project", "Never"], c: 0, why: "Report within 24 h." }
    ]
  };

  /* ================= HSE: DAY FIELD WORK ================= */
  APP.MODULES.hse_route = {
    title: "HSE day field work: roads, forest, carrying", icon: "shield", color: "#d64545",
    intro: "For survey, line crews, line check, relayout and permitting: your risks and how to deal with them, every day.",
    lessons: [
      { id: "hr-1", title: "Your mobile work site at the roadside", min: 5, html: `
        <p>Staking, laying out or picking up sensors along a road is a <b>mobile work site</b>. Mobile work site signage applies to you too, not just to the vibrators.</p>
        <ul>
          <li><b>Park</b> off the carriageway when possible, hazard lights or beacon on; never stop on a bend or at the top of a hill.</li>
          <li>Put the <b>\"Roadworks\"</b> signs upstream and downstream: <b>no more than 50 m inside built-up areas</b>, <b>150 to 250 m outside, with the 60 km/h sign</b>.</li>
          <li>Walk <b>on the verge</b>, facing traffic when possible, never with your back to the traffic for long.</li>
          <li><b>Class 3</b> at all times; in fog or at dusk, head torch on.</li>
          <li>On busy roads the team is <b>reinforced</b>: one person watches the traffic while the others work.</li>
          <li>Dangerous areas are announced <b>in the morning</b>: listen at the toolbox.</li>
        </ul>
        ${row(sv("triopan", "\"Roadworks\" sign on its stand, upstream and downstream"), sv("v60", "Outside built-up areas: 60 km/h as well"))}` },
      { id: "hr-2", title: "Forest, slopes and remote areas", min: 5, html: `
        <ul>
          <li><b>Before setting off</b> to a sloping sector: check the slope on swisstopo (slope classes above 30°).</li>
          <li><b>30-35°</b>: only if you feel comfortable, otherwise tell the team leader. <b>Over 35°</b>: do not go. Report the point so it can be moved with the agreement of preplot and permitting.</li>
          <li><b>Buddy system</b> in forest, on slopes and in remote areas: in pairs or within radio range. Everyone knows where the other is.</li>
          <li><b>Hunting</b>: find out about the day's drives, stay visible and audible. <b>Logging</b>: do not go in; go around or come back later.</li>
          <li><b>Winter</b>: roots, wet leaves, frost. Adapt your pace, do not run. <b>Get out of the forest before dark</b> (sunset around 16:45 in December).</li>
          <li><b>Ticks</b>: check in the evening. <b>Animals</b> in fields: close the fences behind you.</li>
        </ul>
        <div class="callout">Not comfortable? Ground too slippery, equipment doubtful? <b>Stop and tell your team leader.</b> Nobody will blame you.</div>` },
      { id: "hr-3", title: "Carry without tripping", min: 4, html: `
        <ul>
          <li>The major risks when laying out and picking up: <b>carrying over long distances</b> and <b>tripping</b> on the ground or on equipment already laid.</li>
          <li><b>Over 20 kg or an unsafe grip: with others.</b> Share the load; several trips rather than one bag that is too heavy.</li>
          <li><b>Gloves</b> for line crews (PPE table).</li>
          <li>Watch where you put your feet, especially along an equipped line; avoid carrying loads that block your view.</li>
          <li>At the depot: forklifts only for people with the licence; keep clear during manoeuvres.</li>
        </ul>` }
    ],
    quiz: [
      { q: "You are laying sensors along a road outside a built-up area. Where do the signs go?", a: ["\"Roadworks\" + 60 km/h, 150 to 250 m upstream and downstream", "One sign at 10 m", "None, it is not a vibrator work site", "No more than 50 m"], c: 0, why: "Mobile work site signage also applies to the layout." },
      { q: "Same job, but in a village:", a: ["\"Roadworks\" no more than 50 m away, on each side", "\"Roadworks\" at 250 m + 60 km/h", "No signs inside built-up areas", "Just the vest"], c: 0, why: "Inside built-up areas: max 50 m." },
      { q: "Where do you walk along the road?", a: ["On the verge, never with your back to the traffic for long", "On the carriageway, it is flatter", "In the middle, to be seen", "On the white line"], c: 0, why: "Never on the carriageway." },
      { q: "Before tackling a steep sector, I check the slope…", a: ["on swisstopo (classes above 30°)", "by eye once there", "by asking a local", "I do not check"], c: 0, why: "Slope check mandatory before work." },
      { q: "A point falls on a slope over 35°:", a: ["I do not go and I report it so it can be moved", "I go uphill", "I go alone, carefully", "I lay it at the bottom without saying anything"], c: 0, why: "Moved with the agreement of preplot and permitting." },
      { q: "3 points left in the forest, sunset in 20 minutes:", a: ["I leave the forest and do them tomorrow", "I do them by head torch", "I do them running", "I lay them anywhere"], c: 0, why: "Get out of the forest before dark." },
      { q: "You hear shots and dogs near your line:", a: ["Probably a hunt: I move away, stay visible and tell my team leader", "I carry on, they will see me", "I hide", "I walk through the woods to find the hunters"], c: 0, why: "Hunting season: find out, be seen." },
      { q: "Your bag of sensors weighs 28 kg:", a: ["I split it or we carry it together", "I carry it alone, it is quicker", "I drag it", "I leave half by the roadside"], c: 0, why: "Over 20 kg: with others." }
    ]
  };

  /* ================= HSE: VIBRATORS (NIGHT) ================= */
  APP.MODULES.hse_vibro = {
    title: "HSE around the vibrators, at night", icon: "truck", color: "#d64545",
    intro: "For the whole fleet: drivers, vibpusher, rabbit, PPV, reserve crew, night chief. Blind spots, reversing, level crossings, fire, radio.",
    lessons: [
      { id: "hv-1", title: "An articulated machine full of blind spots", min: 6, html: `
        <ul>
          <li>The truck is <b>articulated behind the cab</b>: when the wheel turns, the front and back both swing. <b>Never stand in the articulation area</b>: you can be crushed there. Nobody in front of or behind the truck while it turns.</li>
          <li><b>Walk around the truck before reversing.</b> In production, the driver warns the one behind (radio or horn).</li>
          <li><b>Reversing to re-shoot a point: the vibpusher checks the way is clear and that no vehicle is in the blind spots. The drivers wait for the vibpusher's go-ahead.</b></li>
          <li><b>Never any part of the body under the baseplate.</b> A vibrator can slide while vibrating on mud, ice or snow: keep your distance.</li>
          <li>On narrow tracks, the vibpusher stands where they <b>can be seen without risk of being hit</b>; <b>eye contact</b> with the driver comes first.</li>
          <li>Only <b>authorised, trained</b> staff drive a vibrator. A vibrator is never left pressurised and unattended.</li>
        </ul>
        <h4>Obstacles and level crossings</h4>
        <ul>
          <li>Small bridge, tight bend, level crossing: <b>one truck at a time</b>. The second waits until the first has fully crossed and there is enough room beyond the obstacle.</li>
          <li><b>A vibrator NEVER goes onto a level crossing unless it can clear it in one go, without stopping.</b> The vibpusher (or a designated person) guides the manoeuvre.</li>
        </ul>
        ${one(fig("img/hse_convoi.jpg", "Convoy layout: vibpusher (A), vibrators (B), buffer vehicle (C), traffic control with paddles (D), signs at 50 m inside and 150 m outside built-up areas."))}` },
      { id: "hv-2", title: "The truck: safety equipment and fire", min: 5, html: `
        <h4>At every shift start, on top of the start-up checklist</h4>
        <ul>
          <li>Headlights and indicators; <b>flashing amber</b> work lights;</li>
          <li>mobile work site, no-entry and left-arrow <b>signs</b>;</li>
          <li><b>clearance</b> lights, lighting of the vibrating part and the baseplate;</li>
          <li>safety <b>cameras</b>, <b>reversing beeper</b>, wheel-nut loosening indicators.</li>
        </ul>
        <p>Walk around the truck before start-up (IN 319): damage, flat tyres, leaks. <b>Any defect is reported to the vibtech before going any further.</b></p>
        <h4>Fire (IN 317)</h4>
        <ul>
          <li>Fire on a vibrator: <b>emergency shutdown at once</b> (a running engine feeds the fire), <b>alert</b> the others so they move their machines away, then put it out.</li>
          <li>Every vibrator has at least a <b>1.5 kg extinguisher in the cab</b> and a <b>5 kg</b> dry powder one outside. Vibration compacts the powder: <b>turn it upside down and tap it</b> regularly.</li>
          <li>Cables and batteries checked every day: short circuits are a common cause of fire.</li>
        </ul>` },
      { id: "hv-3", title: "Night, radio and vibpaths", min: 5, html: `
        <p>Night work is a <b>high-risk</b> activity. Extra vigilance to protect yourself and your colleagues.</p>
        <ul>
          <li>Night PPE: <b>class 3 trousers and top</b>, <b>torch and head torch</b>, light batons for traffic. Hearing protection near the trucks.</li>
          <li>Vehicles well lit (beacon, hazard lights), reflective <b>R2</b> signs, but <b>without dazzling</b> other road users.</li>
        </ul>
        <h4>UHF radio</h4>
        <ul>
          <li><b>Fleet frequency</b>: vibpusher, drivers, PPV, support, rabbit. It is used to synchronise movements, especially reversing.</li>
          <li><b>Traffic control frequency</b>: theirs alone, <b>nobody else uses it</b>. If the radios cannot pick up both, the vibpusher, the lead driver and the team leader carry a 2nd radio to warn the TCs about special moves (skip, end of section, reversing).</li>
          <li><b>PPV operator</b>: drivers follow their radio instructions <b>to the letter</b> (5-6 mm/s: lower force on the next sweep; over 6 mm/s: position cancelled if force is already at minimum). They may lower the threshold to 3 mm/s near a sensitive building.</li>
        </ul>
        <h4>Vibpaths</h4>
        <p>Every night, the route map gives the points to shoot and the <b>safety information</b>: height and weight limits, turning points, difficult passages, gates and how to open them. Every evening HSE adds a <b>reminder list</b> (level crossings, busy roads, signage plans).</p>
        <h4>Amphibians on the roads</h4>
        <p>Towards the end of production, on mild and damp nights, toads, frogs and newts cross the roads. Animal <b>on the road</b>: wearing gloves, help it across. <b>Off the road</b>: do not touch it. In all cases: <b>photo + location to the night chief</b>, who passes it on to the biologists (see the Safety module).</p>
        ${one(fig("img/hse_vibpath.jpg", "Example vibpath (another project): every section and every instruction is georeferenced."))}` }
    ],
    quiz: [
      { q: "Where must you never stand near a manoeuvring vibrator?", a: ["In the articulation area, or in front / behind while it turns", "5 m to the side", "In the support vehicle", "Behind the TC's paddle"], c: 0, why: "Front and back both swing when it turns." },
      { q: "A point must be re-shot: the convoy has to reverse. Who gives the go-ahead?", a: ["The vibpusher, after checking the way and blind spots are clear", "The lead driver alone", "The PPV operator", "Nobody, you reverse slowly"], c: 0, why: "Drivers must wait for the vibpusher's go-ahead." },
      { q: "The convoy reaches a level crossing with little room beyond it:", a: ["The vibrator does not go on until it can clear it in one go", "Both trucks cross bumper to bumper", "Stop on the tracks to check", "Cross quickly"], c: 0, why: "Never go on without being able to cross without stopping." },
      { q: "A narrow little bridge on the vibpath:", a: ["One truck at a time, the second waits until the first is clear", "Both at once to save time", "The heaviest first, without waiting", "Go round through the field"], c: 0, why: "Enough room between them for manoeuvres." },
      { q: "Can you reach under the baseplate to remove a stone?", a: ["Never", "Yes if the engine is idling", "Yes if the driver is told", "Yes with gloves"], c: 0, why: "No part of the body under the baseplate (IN 317)." },
      { q: "Smoke is coming from a vibrator. The driver's first reflex?", a: ["Emergency shutdown at once, then alert the others", "Drive to the car park", "Open the bonnet", "Finish the sweep"], c: 0, why: "A running engine feeds the fire." },
      { q: "Why turn over and tap the vibrators' extinguishers regularly?", a: ["Vibration compacts the powder", "To check the date", "To warm them up", "No reason"], c: 0, why: "At least 1.5 kg in the cab + 5 kg outside." },
      { q: "Who is the 2nd radio frequency reserved for?", a: ["The two traffic controllers: nobody else uses it", "The night chief", "The PPV operator", "Everyone in an emergency"], c: 0, why: "So they can operate the paddles safely." },
      { q: "The PPV operator reports 6.4 mm/s and force is already at minimum:", a: ["The following vibrations at this position are cancelled", "Carry on as normal", "Increase the force", "Stop for the whole night"], c: 0, why: "And the next one too if the truck gets closer to the building." },
      { q: "Where do you find the route's height and weight limits?", a: ["On the night's vibpath and the HSE reminder list", "On Google Maps", "From local residents", "Nowhere"], c: 0, why: "Along with turning points, gates, difficult passages." }
    ]
  };

  /* ================= HSE: TRAFFIC CONTROL ================= */
  APP.MODULES.hse_tc = {
    title: "HSE traffic control: the DGMR diagrams", icon: "cone", color: "#d64545",
    intro: "The set-ups approved by the DGMR (canton of Vaud) based on the VSS 40 886 standard, and your own safety in the middle of traffic.",
    lessons: [
      { id: "ht-1", title: "The two basic diagrams", min: 6, html: `
        <ul>
          <li>Alternating traffic is controlled <b>at all times with 2 two-sided paddles</b> (red \"no entry\" / green).</li>
          <li>According to the DGMR: work site under 20 m = one paddle, over 20 m = two paddles. With two paddles, the convoy can be longer than 20 m without restriction.</li>
          <li><b>Inside built-up areas</b>: \"Roadworks\" signs <b>no more than 50 m</b> away; someone at the paddle if visibility is poor (under 50 m).</li>
          <li><b>Outside built-up areas</b>: \"Roadworks\" + <b>60 km/h</b> + end-of-limit at <b>150-250 m</b>; someone at the paddle if visibility is under 70 m.</li>
          <li>Free lane: <b>3.50 m recommended, 3 m minimum</b>.</li>
          <li>Because the work site moves, <b>no cones</b> in two-way traffic, unless the convoy stays put for a long time (breakdown…).</li>
          <li>Lane reduction outside built-up areas, depending on traffic: simplified signage with warning signs and <b>2 traffic controllers behind</b> the convoy, slowing and diverting traffic with <b>light batons</b>.</li>
        </ul>
        ${row(sv("palette", "Both sides of the paddle"), sv("travaux", "\"Roadworks\""), sv("v60", "60 km/h"), sv("fin60", "End of 60 km/h"))}
        ${row(fig("img/hse_sig_localite.jpg", "DGMR, INSIDE built-up areas: signs no more than 50 m away, red paddle on the work-site side, green opposite."), fig("img/hse_sig_hors.jpg", "DGMR, OUTSIDE built-up areas: 60 km/h and end-of-limit at 150-250 m."))}` },
      { id: "ht-2", title: "Convoy, bends, junctions and roundabouts", min: 5, html: `
        <ul>
          <li>The convoy (2 vibrators, sometimes a buffer vehicle) is <b>entirely between the two paddles</b>. The vehicles carry <b>flashing amber lights</b>, a <b>\"Roadworks\"</b> sign and a <b>\"keep left of obstacle\"</b> sign at the back.</li>
          <li>The distance between the paddles is not fixed: <b>on a bend, move further away</b> from the convoy to warn road users in time.</li>
          <li><b>Junctions</b>: follow the traffic lights; use double turning lanes where possible and divert traffic so it is not stuck behind the convoy.</li>
          <li><b>Shooting in a junction or roundabout</b>: work site warning signs <b>at every entry</b>; extra traffic controllers with light batons if needed (the paddles may then be dropped).</li>
          <li>The shot map is sent to the DGMR in advance; it may ask for special set-ups on some roads.</li>
        </ul>
        ${row(sv("deviation", "On the back of the trucks"), sv("travaux", "Warning at every roundabout entry"))}
        ${one(fig("img/hse_rondpoint.jpg", "Example signage strategy for passing a roundabout: a \"Roadworks\" sign at every entry, paddles on the branches crossed."))}` },
      { id: "ht-3", title: "Your safety in the middle of traffic", min: 4, html: `
        <ul>
          <li>Gear: high visibility <b>class 3</b> (trousers and top), <b>head torch</b>, <b>light baton</b>; the paddle is boosted with a <b>flashing lamp</b>. <b>R2</b> signs at night.</li>
          <li>Stand <b>out of the vehicles' path</b>, with an escape route; never stand in front of a stopped car.</li>
          <li>Your <b>radio frequency</b> is yours alone. The vibpusher, lead driver or team leader announce skips, end of section and reversing.</li>
          <li><b>No traffic in sight: both directions stay closed.</b> Only open one direction after radio agreement with the other TC.</li>
          <li><b>Aggressive driver</b> forcing through: step aside, do not physically block them, note the number plate, tell the team leader; police if needed.</li>
        </ul>` }
    ],
    quiz: [
      { img: "svg:palette", q: "How many two-sided paddles to control traffic around the convoy?", a: ["2, at all times", "1 is enough", "None at night", "3 outside built-up areas"], c: 0, why: "Two paddles allow a convoy over 20 m without restriction." },
      { img: "img/hse_sig_hors.jpg", q: "On this diagram outside built-up areas, how far away are the 60 km/h and \"Roadworks\" signs?", a: ["150 to 250 m", "No more than 50 m", "10 m", "500 m"], c: 0, why: "Along with the end-of-limit sign." },
      { img: "img/hse_sig_localite.jpg", q: "On this diagram inside built-up areas, what is the maximum distance of the \"Roadworks\" signs?", a: ["50 m", "150 m", "250 m", "1 km"], c: 0, why: "Max 50 m inside built-up areas." },
      { q: "Width of free lane to leave beside the work site?", a: ["3.50 m recommended, 3 m minimum", "2 m", "5 m minimum", "It does not matter"], c: 0, why: "DGMR diagrams." },
      { q: "Are cones set out during shooting in two-way traffic?", a: ["No, unless the convoy stays put for a long time (breakdown…)", "Yes, always", "Yes, every 5 m", "Only during the day"], c: 0, why: "The work site moves." },
      { q: "The convoy enters a bend:", a: ["The paddle moves further away to warn road users in time", "The paddle moves closer to the truck", "No paddle needed any more", "Both directions are opened"], c: 0, why: "The distance between paddles is not constant." },
      { img: "svg:deviation", q: "Where is this sign found on the convoy?", a: ["On the back of the vibrator trucks (and the buffer vehicle)", "On the TC's paddle", "At the next junction", "On the vibpusher's helmet"], c: 0, why: "With the \"Roadworks\" sign and amber lights." },
      { q: "Shooting in a roundabout:", a: ["Warning signs at every entry, extra TCs if needed", "One TC is enough", "No signs, it is quick", "Close the roundabout all night"], c: 0, why: "Example in the HSSE plan (figure 8)." },
      { q: "No car in sight:", a: ["Both directions stay closed", "Both directions are open", "Open one direction at random", "The TC gets back in the vehicle"], c: 0, why: "Open only after radio agreement with the other TC." },
      { img: "svg:fin60", q: "The work site ends at the entrance to a village limited to 50 km/h. Do you put up this sign?", a: ["No: no end-of-limit sign in an area that already has a lower limit", "Yes, just after the village sign", "Yes, in the village centre", "Yes, twice"], c: 0, why: "Rule stated in the HSSE plan." }
    ]
  };

  /* ================= HSE: MECHANICS / FUEL ================= */
  APP.MODULES.hse_meca = {
    title: "HSE: mechanics, refuelling and fuel", icon: "wrench", color: "#d64545",
    intro: "Hydraulic pressure, refuelling the vibrators, carrying diesel, changing a wheel: procedures IN 317, 318, 319, 323 and 335.",
    lessons: [
      { id: "hm-1", title: "Hydraulics, air and nitrogen", min: 5, html: `
        <ul>
          <li>Hydraulic fluid circulates at <b>3,000 PSI or more</b> and gets <b>extremely hot</b>: a leak or rupture can cause a disabling or even fatal injury.</li>
          <li><b>Pressure down before any maintenance.</b> Only the vibtech works on a pressurised vibrator.</li>
          <li>Air circuit (brakes) at about <b>110 PSI</b>: open the tank valve and release the pressure before working on it.</li>
          <li>Accumulators: <b>dry nitrogen only</b>, never oxygen or another gas. Reserved for the vibtech or an experienced mechanic.</li>
          <li>Never leave a vibrator <b>pressurised and unattended</b>. Never put any part of the body under the baseplate.</li>
        </ul>
        <h4>Pressure down (IN 319)</h4>
        <ol>
          <li>Park on level ground.</li>
          <li>Lock the baseplate or lower it to the ground.</li>
          <li>Press the emergency stop, wait for the mass to drop to the bottom of its stroke.</li>
          <li>Slowly bring back the vibe and throttle levers.</li>
          <li>Wait for the high pressure to read zero, then open the cab bypass valve.</li>
          <li>Switch off the instruments and isolate the batteries.</li>
        </ol>
        <p><b>PPE</b>: safety boots, glasses, gloves, hearing protection, head torch (PPE table, Mechanic column).</p>` },
      { id: "hm-2", title: "Refuelling the vibrators (IN 318)", min: 6, html: `
        <p>Refuelling is done at the <b>permitted parking places</b>, with an <b>approved mobile tank</b>, by <b>trained and authorised staff</b> only. Everyone else stays clear.</p>
        <h4>Before</h4>
        <ul>
          <li>Trucks parked on the <b>flattest possible</b> ground, <b>engines and electrics off</b>, with enough room for a pick-up to park next to the tank and without blocking traffic.</li>
          <li><b>Never in a sensitive area</b> (water catchment protection zone, nature reserve…).</li>
          <li>Refuelling vehicle engine off, <b>phones off</b>, <b>smoking strictly forbidden</b>.</li>
          <li>Within reach: <b>extinguisher</b>, <b>spill kit</b>, <b>drip tray</b> under the tank, <b>step ladder</b> to see into the tank.</li>
          <li>PPE: long-sleeved high visibility, safety boots, <b>glasses</b>, gloves, head torch at night.</li>
        </ul>
        <h4>During</h4>
        <ul>
          <li>Check the hose reaches the tank, check the level, connect the pump to its battery.</li>
          <li>Watch the level <b>constantly</b>: <b>do not rely on the automatic nozzle alone</b>.</li>
          <li><b>Leave at least 10 cm below the cap.</b></li>
          <li>Put away the hose and nozzle, close the tank properly, put away the ladder and tray.</li>
        </ul>
        <div class="callout">A leak? Apply the environmental incident procedure: stop, switch off engines, mark off the area, contain with the kit, <b>118 if a drain or stream is affected</b>.</div>` },
      { id: "hm-3", title: "Carrying diesel in a CEMO tank (IN 335)", min: 4, html: `
        <p>We carry diesel <b>as an activity ancillary to our main work</b>, which keeps us within the ADR exemptions. These are also the arguments to give at a roadside check.</p>
        <ul>
          <li><b>450 litres maximum per tank.</b></li>
          <li><b>1,000-point rule per vehicle</b> (ADR 1.1.3.6): diesel = 1 point per litre, a full tank = 450 points. You may carry <b>2 tanks of 450 L if they are on 2 different decks</b> (van + trailer).</li>
          <li>The driver is an employee with another task to do at the refuelling site.</li>
          <li>Tank <b>secured with suitable straps on the lifting loops</b>.</li>
          <li>Within the exemption: no orange plates, no ADR certificate for the driver, but <b>a 2 kg extinguisher is still mandatory</b>.</li>
          <li>Tank approval: 5 years, with an inspection at 2.5 years. After that it can still be used (ADR 1.1.3.1 c) with the approval number covered by a sticker.</li>
        </ul>` },
      { id: "hm-4", title: "Changing a wheel, ending the shift (IN 323, 319)", min: 4, html: `
        <h4>Changing a wheel</h4>
        <ol>
          <li>Vibrator on <b>level ground</b> (drive there slowly, tyre partly inflated if needed).</li>
          <li><b>Pressured down</b>, parking brake on, <b>baseplate on the ground</b>.</li>
          <li><b>Chocks</b> in front of and behind two wheels that are not deflated.</li>
          <li><b>20 t</b> jack with its plate; loosen the nuts <b>without removing them</b>.</li>
          <li>Operate the jack <b>at arm's length</b>, never in a cramped position under the vehicle.</li>
          <li>Remove the nuts only once the truck rests on <b>2 jacks</b>; handle wheels with lifting equipment.</li>
          <li>Refit, nip up the nuts, lower, tighten fully, remove the chocks, tidy up.</li>
        </ol>
        <h4>End of production</h4>
        <ul>
          <li>Checks start once the vibrators are parked and <b>all drivers have left the area</b>.</li>
          <li>Greasing and top-ups by the mechanic, technical checks by the vibtech.</li>
          <li><b>Waste oil and rags go back to base.</b> The support vehicle's spill kit is <b>renewed and well stocked</b>.</li>
        </ul>` }
    ],
    quiz: [
      { q: "Pressure in a vibrator's hydraulic circuit?", a: ["3,000 PSI or more, very hot fluid", "110 PSI", "30 PSI", "2 bar"], c: 0, why: "110 PSI is the brake air circuit." },
      { q: "Who may work on a pressurised vibrator?", a: ["Only the vibtech", "Any mechanic", "The driver", "Nobody, ever"], c: 0, why: "IN 317." },
      { q: "Which gas is used to charge the accumulators?", a: ["Dry nitrogen only", "Oxygen", "Compressed air", "Any inert gas"], c: 0, why: "Never oxygen." },
      { q: "During refuelling, the nozzle has an automatic cut-off:", a: ["I still watch the level constantly", "I go and do something else", "I fill to the cap", "I remove the drip tray"], c: 0, why: "Do not rely on the nozzle alone; 10 cm margin." },
      { q: "What margin to leave below the tank cap?", a: ["At least 10 cm", "None", "1 cm", "50 cm"], c: 0, why: "IN 318." },
      { q: "The planned refuelling spot is in a water protection zone:", a: ["We do not refuel there", "We refuel quickly", "We use two trays", "We do it at night"], c: 0, why: "Never in a sensitive area." },
      { q: "During refuelling, your phone…", a: ["is switched off", "is used as a torch", "stays on a call", "is placed on the tank"], c: 0, why: "And smoking is strictly forbidden." },
      { q: "Maximum amount of diesel per CEMO tank?", a: ["450 L", "1,000 L", "200 L", "Unlimited"], c: 0, why: "IN 335." },
      { q: "How many full 450 L tanks within the 1,000-point ADR exemption?", a: ["2, on 2 different decks (e.g. van + trailer)", "3 on the same deck", "Only 1, always", "As many as you like"], c: 0, why: "450 + 450 = 900 points." },
      { q: "Which safety equipment remains mandatory under the ADR exemption?", a: ["A 2 kg extinguisher", "Orange plates", "An ADR certificate", "None"], c: 0, why: "IN 335." },
      { q: "Changing a wheel: when are the nuts removed?", a: ["When the truck rests on 2 jacks", "Before lifting", "As soon as it is chocked", "It does not matter"], c: 0, why: "They are only loosened before lifting." },
      { q: "Where do the chocks go when changing a wheel?", a: ["In front of and behind two wheels that are not deflated", "Under the flat wheel", "Only at the front", "No chocks"], c: 0, why: "IN 323." }
    ]
  };

  /* ================= HSE: LAKES ================= */
  APP.MODULES.hse_lac = {
    title: "HSE on the lakes: water, lifting, high pressure", icon: "boat", color: "#d64545",
    intro: "The HSSE plan rules for work on the lakes. S3's detailed HSE plan and risk assessment also apply.",
    lessons: [
      { id: "hl-1", title: "On the water", min: 5, html: `
        <h4>Cantonal directives (mandatory)</h4>
        <ul>
          <li>Measurements <b>in daylight only</b>; navigation speed <b>10 km/h</b> at most.</li>
          <li>Acquisition lines in water deeper than <b>8 m</b> and at least <b>150 m from the shore</b>.</li>
          <li><b>Soft start</b> mandatory at the start of every line (fish have time to move away); pulses of <b>194 dB</b> at most.</li>
          <li>Lake police, fishing warden and professional fisherman informed in advance.</li>
        </ul>
        <h4>Wind</h4>
        <ul>
          <li>The lakes are calm but the wind (especially the <b>bise</b>) can raise waves quickly.</li>
          <li>Warning lights: <b>about 40 flashes per minute = strong wind warning</b> (gusts 25-33 knots); <b>about 90 per minute = storm warning: return to port immediately</b>.</li>
        </ul>
        <h4>Hazards and controls</h4>
        <ul>
          <li>Falling in (especially when boarding, landing and transferring), floating objects, poorly secured equipment, <b>hypothermia</b>, drowning.</li>
          <li><b>Life jacket mandatory</b>; rescue equipment available, its location known, staff trained to use it.</li>
          <li><b>No lone working: buddy system</b>, always in pairs.</li>
        </ul>` },
      { id: "hl-2", title: "Lifting, high pressure and deck", min: 5, html: `
        <h4>Lifting</h4>
        <ul>
          <li>Crane and forklift reserved for <b>trained staff</b> holding the licences.</li>
          <li><b>Never pass under the guns</b> when they are lifted; never climb on a load.</li>
          <li>Never leave a gun hanging: <b>set it down before working on it</b>.</li>
          <li><b>Hard hat, safety boots, gloves</b> during lifting. Always seek <b>eye contact with the crane operator</b> before approaching.</li>
        </ul>
        <h4>Very high-pressure air</h4>
        <ul>
          <li>Guns, umbilicals, bottles and compressor at <b>2,000-3,000 PSI</b> (over 200 bar): a rupture or a valve opened at the wrong moment throws fragments or makes a hose whip.</li>
          <li>The whole system is <b>serviced and within its validity dates</b>; only the gun operator's specialists handle it.</li>
        </ul>
        <h4>Deck and simultaneous operations</h4>
        <ul>
          <li>Wet or oily deck: <b>non-slip footwear</b>, clean up any leak at once, tidy deck.</li>
          <li>Several operations at once (base, deployment, shooting): the <b>MOPO</b> matrix says what is allowed depending on conditions.</li>
        </ul>` }
    ],
    quiz: [
      { q: "A warning light flashes about 90 times a minute:", a: ["Storm warning: return to port immediately", "Strong wind warning, carry on", "All clear", "Start of shooting"], c: 0, why: "40/min = strong wind; 90/min = storm." },
      { q: "Maximum navigation speed during operations?", a: ["10 km/h", "30 km/h", "5 knots", "No limit"], c: 0, why: "Cantonal directive." },
      { q: "Minimum distance of acquisition lines from the shore?", a: ["150 m", "20 m", "50 m", "1 km"], c: 0, why: "In water deeper than 8 m." },
      { q: "Why a soft start at the start of every line?", a: ["To give fish time to move away", "To save air", "To test the radio", "It is not mandatory"], c: 0, why: "Mandatory for the cantons." },
      { q: "Airgun shooting is allowed…", a: ["in daylight only", "at night only", "day and night", "at weekends"], c: 0, why: "Cantonal directive." },
      { q: "A gun is hanging from the crane and needs adjusting:", a: ["Set it down first, then work on it", "Work under it quickly", "Climb on it", "Adjust it during deployment"], c: 0, why: "Never pass under a lifted load." },
      { q: "Who handles the high-pressure air system?", a: ["The gun operator's specialists (or people under their orders)", "Anyone on board", "The boat pilot alone", "The permitter"], c: 0, why: "2,000-3,000 PSI." },
      { q: "On the barge, the life jacket is…", a: ["mandatory", "recommended", "only in strong wind", "pointless in winter"], c: 0, why: "Along with the buddy system and rescue equipment." }
    ]
  };

  /* ================= HSE: BASE / OFFICE / LOGISTICS ================= */
  APP.MODULES.hse_base = {
    title: "HSE: base, depot and logistics", icon: "box", color: "#d64545",
    intro: "For data management, logistics, QC, GIS, the observer and demobilisation: handling, machines, batteries, waste, journeys.",
    lessons: [
      { id: "hb-1", title: "Handling and forklifts", min: 4, html: `
        <ul>
          <li>Rotating sensors and equipment means a lot of handling, by hand and with small lifting machines.</li>
          <li><b>Over 20 kg, or unsafe grips: with others.</b> Lifting procedures are reminded to the teams concerned.</li>
          <li>Pallets and heavy loads: <b>forklift</b>, for licence holders only. During manoeuvres, a <b>banksman</b> guides the driver and keeps people at a distance.</li>
          <li>Base PPE (handling): high visibility, <b>safety boots</b>, <b>glasses</b>, <b>gloves</b>. Lifting: <b>hard hat</b> as well.</li>
        </ul>` },
      { id: "hb-2", title: "Batteries, products, waste and journeys", min: 4, html: `
        <ul>
          <li><b>Batteries</b>: stored in a dry, ventilated room, away from the workshop, with the right signage. A swollen, hot or damaged battery is set aside and reported.</li>
          <li><b>Chemicals</b>: stored on spill containment, in a ventilated room, with their safety data sheet (SDS); suitable PPE.</li>
          <li><b>Used oils and fuels</b>: in dedicated tanks, never down the drain.</li>
          <li><b>Waste</b> (IN 280): reduce, reuse (boxes, crates, pallets), recycle; as little as possible to the bin.</li>
          <li><b>Vehicles</b> (logistics): every vehicle has an up-to-date first-aid kit, a warning triangle and vest, the MEDEVAC sheet, and the spill kit for vibrator support.</li>
          <li><b>Night or office work</b> (observer, QC): regular breaks; the drive home after the night is a risky moment.</li>
        </ul>` }
    ],
    quiz: [
      { q: "Who may drive the depot forklift?", a: ["Only holders of the right licence", "Anyone at the base", "The most senior person", "Nobody, it is forbidden"], c: 0, why: "With a banksman." },
      { q: "While a forklift manoeuvres:", a: ["A banksman guides the driver and keeps people at a distance", "Everyone helps by pushing", "Walk in front to save time", "Nothing special"], c: 0, why: "HSSE plan, handling." },
      { q: "PPE for a lifting operation at the base?", a: ["High visibility, safety boots, hard hat, glasses, gloves", "Vest only", "Nothing indoors", "Hard hat only"], c: 0, why: "HSSE plan PPE table." },
      { q: "A node battery is swollen and hot:", a: ["I set it aside somewhere safe and report it", "I charge it anyway", "I throw it in the bin", "I put it back in stock"], c: 0, why: "Dry, ventilated, signed storage." },
      { q: "Order of priority for waste?", a: ["Reduce, reuse, recycle, then as little as possible to the bin", "Everything in the bin", "Burn on site", "Only recycle paper"], c: 0, why: "IN 280." },
      { q: "Used engine oil:", a: ["In a dedicated tank, taken back to base", "Down the drain with plenty of water", "In nature, away from houses", "In the bin"], c: 0, why: "Never in nature or down the drain." }
    ]
  };

  /* ================= HSE (HSE staff and management) ================= */
  APP.MODULES.hse = {
    title: "HSE: running safety on the project", icon: "shield", color: "#d64545",
    intro: "For HSE staff, the night chief and management: organisation, routines, incidents, risk assessment and daily checks.",
    lessons: [
      { id: "hse-1", title: "HSSE organisation and routines", min: 5, html: `
        <ul>
          <li>The pillars of the system: <b>organisation and responsibilities</b>, <b>communication</b>, <b>reporting</b>, <b>incident reports</b>.</li>
          <li>The HSSE plan, its updates and the risk assessment are presented to all staff; HSE and sector leaders <b>check they are understood</b>.</li>
          <li>Project <b>hazard map</b>, available to all; major hazards are reminded at the right time during toolboxes.</li>
          <li><b>Induction</b> for every newcomer (project risks, controls, MEDEVAC), mandatory <b>daily toolbox</b>, <b>daily meeting</b> of supervisors, HSE, project manager and operations management (the client is welcome).</li>
          <li>Subcontractors (Geo2X, GTGI SASU, RealtimeSeismic, S3) apply GTGI's HSSE procedures; if their rules are stricter, those apply.</li>
          <li>Reference policies: IN 225 (anti-corruption), 230 (substance abuse), 235 (fitness to work), 265 (incidents), 270 (health and safety), 280 (waste), 285 (environment), 290 (quality), 295 (data).</li>
        </ul>` },
      { id: "hse-2", title: "Incidents: reporting and investigating", min: 5, html: `
        <h4>Major incident</h4>
        <p>Client informed <b>immediately</b>, report <b>within 24 h</b> with: location; date and time; short description and actions taken; injuries; damage to the environment or property; condition of the injured at the time of the report; <b>severity level</b>.</p>
        <h4>Managing an incident (IN 265)</h4>
        <ol>
          <li>Protect the people affected first and give care without delay.</li>
          <li>Remove any further danger, secure the scene; suspect equipment is taken out of use, labelled and kept; photos if useful.</li>
          <li>Incident report filled in by the person involved or a witness.</li>
          <li><b>Investigation</b>: what happened, who is affected, <b>why (root causes)</b>, what to do so it does not happen again.</li>
          <li>Written report (timeline, issues, causes, recommendations), actions tracked in the register.</li>
        </ol>
        <p>Categorise every event (FAC, MTC, LTI…). Environmental incident: FO 237, plus FO 236 on public roads. Any incident involving an employee on duty triggers an <b>alcohol / drug test</b> (IN 230).</p>` },
      { id: "hse-3", title: "Assessing and controlling risks", min: 4, html: `
        <h4>The project matrix</h4>
        <p><b>Likelihood</b> (1 = never happened, 6 = expected several times during the project) × <b>severity</b> (1 = minor, 6 = disastrous), on three axes: people, environment, media. The result gives a level: <b>level 1 = top priority, to be brought down to level 2 or 3</b>; level 2 = tolerable if shown to be minimised; level 3 = acceptable. The detailed assessment is in the Excel table attached to the HSSE plan.</p>
        <h4>Hierarchy of controls (IN 270)</h4>
        <ol>
          <li><b>Eliminate</b> the risk (most effective);</li>
          <li><b>minimise</b> it: substitution, modification, isolation;</li>
          <li><b>engineering</b> controls;</li>
          <li><b>administrative</b> controls: training, supervision, procedures, rotation;</li>
          <li><b>PPE</b>: least effective, as a complement.</li>
        </ol>
        <p>An assessment is reviewed after an incident, if a control does not work, or if the work, equipment or environment changes.</p>` },
      { id: "hse-4", title: "Daily checks", min: 4, html: `
        <ul>
          <li><b>Vehicles</b>: up-to-date first-aid kit, triangle and vest, MEDEVAC sheet and environmental plan, tow strap and winch (4x4), spill kit (vibrator support).</li>
          <li><b>Vibrators</b>: amber lights, signs, clearance and baseplate lighting, cameras, reversing beeper, nut indicators, extinguishers.</li>
          <li><b>Vibpaths</b>: review and the <b>evening reminder list</b> (level crossings, busy roads, signage plans, big junctions).</li>
          <li><b>Ground</b>: slippery and dangerous areas announced in the morning to day crews and in the evening to the shooting crew; slopes, hunting, forestry work.</li>
          <li><b>Weather</b>: fog, frost, snow; wind and warning lights for the lake work.</li>
          <li><b>PPE</b>: actually worn, condition, stock.</li>
          <li>The day's <b>observations</b> (cards, app) added to the daily report.</li>
        </ul>` }
    ],
    quiz: [
      { q: "Deadline for the report of a major incident to the client?", a: ["24 h (informed immediately)", "48 h", "One week", "End of the project"], c: 0, why: "HSSE plan 3.4." },
      { q: "What must this report contain, among other things?", a: ["Location, date and time, description, injuries, damage, condition of the injured, severity", "Only the person's name", "Tomorrow's schedule", "Clockify hours"], c: 0, why: "HSSE plan list." },
      { q: "In the risk matrix, level 1 is…", a: ["top priority, to be brought down to level 2 or 3", "acceptable", "tolerable with no action", "for the media only"], c: 0, why: "Level 3 = acceptable." },
      { q: "Least effective control in the hierarchy of controls?", a: ["PPE", "Elimination", "Substitution", "Engineering controls"], c: 0, why: "IN 270: PPE complements the other controls." },
      { q: "An incident investigation looks above all for…", a: ["root causes and actions to prevent a repeat", "someone to blame", "a quick close-out", "a press statement"], c: 0, why: "Root-cause approach (IN 265)." },
      { q: "A subcontractor has a stricter rule than GTGI:", a: ["The stricter rule applies", "GTGI's rule applies", "Everyone does as they like", "Ask the client"], c: 0, why: "HSSE plan 2.2." },
      { q: "Which forms for a leak on a public road?", a: ["FO 237 (environmental incidents) and FO 236 (damage notification)", "FO 101", "None", "Only the DPR"], c: 0, why: "On top of the incident report." },
      { q: "When is a risk assessment reviewed?", a: ["After an incident, if a control is ineffective or if the work changes", "Never", "Once a year", "Only if the client asks"], c: 0, why: "IN 270, step 4." }
    ]
  };

  /* ---------- Assign HSE modules to jobs ---------- */
  var MAP = {
    hse_route: ["topo", "topo-assist", "topo-chef", "linecrew", "relayout", "linecheck", "sr", "permit", "resp-permit", "demob", "mgmt"],
    hse_vibro: ["vib-driver", "vib-reserve", "vibpush", "rabbit", "ppv", "tc", "chef-nuit", "noise", "meca", "vibtech", "hse", "mgmt"],
    hse_tc: ["tc", "vibpush", "rabbit", "chef-nuit", "hse"],
    hse_meca: ["meca", "vibtech", "logistique"],
    hse_lac: ["lacustre", "hse", "mgmt"],
    hse_base: ["data", "qc", "sig", "observer", "logistique", "demob"],
    hse: ["hse", "chef-nuit", "mgmt", "topo-chef"]
  };
  var ORDER = ["hse", "hse_route", "hse_vibro", "hse_tc", "hse_meca", "hse_lac", "hse_base"];
  (APP.POSTES || []).forEach(function (p) {
    var add = ORDER.filter(function (m) { return MAP[m].indexOf(p.id) >= 0; });
    p.modules = add.concat(p.modules.filter(function (m) { return add.indexOf(m) < 0; }));
  });
  /* French titles sent to the tracking sheet */
  if (APP.FR_LABELS) {
    var F = APP.FR_LABELS.modules;
    F.securite = "Sécurité (HSSE) : les fondamentaux";
    F.hse = "HSE : animer la sécurité du projet";
    F.hse_route = "HSE terrain de jour : route, forêt, portage";
    F.hse_vibro = "HSE autour des vibrateurs, la nuit";
    F.hse_tc = "HSE traffic control : les schémas DGMR";
    F.hse_meca = "HSE mécanique, pleins et carburant";
    F.hse_lac = "HSE lacustre : eau, levage, haute pression";
    F.hse_base = "HSE base, dépôt et logistique";
  }
})();
