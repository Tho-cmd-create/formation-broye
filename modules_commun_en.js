/* ============================================================
   COMMON CORE modules (all jobs) — English version
   Same structure and identifiers as modules_commun.js
   ============================================================ */
window.APP = window.APP || {};
APP.MODULES = APP.MODULES || {};

APP.MODULES.projet = {
  title: "The BROYE 3D project", icon: "globe", color: "#2f8f83",
  intro: "Why we are here, for whom, where, and with which partners.",
  lessons: [
    { id: "projet-1", title: "Purpose and survey area", min: 5, html: `
      <p>BROYE 3D is a <b>3D reflection seismic survey</b> carried out in winter 2026-2027 in the <b>Payerne-Avenches</b> area, on behalf of <b>Swiss Geo Energy SA (SGE)</b>. The aim is to obtain a three-dimensional image of the deep subsurface.</p>
      <h4>The area</h4>
      <ul>
        <li>Between <b>Avenches, Payerne, Estavayer-le-Lac, Morat and Moudon</b>, across the cantons of <b>Vaud and Fribourg</b> (and a strip of Bern): <b>68 municipalities</b>.</li>
        <li>Two bodies of water: <b>Lake Morat</b> and the south shore of <b>Lake Neuchâtel</b>.</li>
        <li>An outline of about <b>500 km²</b>, altitude from 429 m (shores) to 826 m.</li>
        <li>Mostly farmland with many forests: <b>≈ 26 % of the receivers</b> and <b>≈ 20 % of the vibration points</b> are in forest.</li>
        <li>Crossed by the <b>A1 motorway</b>, the Lausanne-Bern main road and several <b>SBB (CFF) railway lines</b>.</li>
      </ul>
      <div class="callout">The project is visible: thousands of residents will see our sensors, our flags and our trucks at night. <b>Every crew member represents the project.</b></div>` },
    { id: "projet-2", title: "Who does what: client and subcontractors", min: 4, html: `
      <table class="tbl">
        <tr><th>Company</th><th>Role</th></tr>
        <tr><td><b>SGE</b></td><td>Client. Its field representative (<b>Bird Dog</b>) approves each day's production.</td></tr>
        <tr><td><b>GTGI</b></td><td>Project management, offices in Yverdon-les-Bains, coordination of all departments.</td></tr>
        <tr><td><b>Geo2X</b></td><td>Key staff, permitting, vehicles, GPS, 12,000 nodes.</td></tr>
        <tr><td><b>GTGI SASU</b></td><td>Vibrator trucks, drivers and mechanics.</td></tr>
        <tr><td><b>RealtimeSeismic (RTS)</b></td><td>Data QC and processing (including fast-track).</td></tr>
        <tr><td><b>Stryde</b></td><td>Rental of 14,000 sensors and the harvest / charging ovens.</td></tr>
        <tr><td><b>S3</b></td><td>Rental of 21,000 sensors, lake acquisition (airgun, hydrophones).</td></tr>
        <tr><td><b>ProSec</b></td><td>Traffic control.</td></tr>
      </table>` },
    { id: "projet-3", title: "Key figures", min: 4, html: `
      <h4>Onshore</h4>
      <ul>
        <li><b>Vibro shots</b>: ≈ 32,000 VPs, line spacing <b>350 m</b>, shot spacing <b>40 m</b>, 3 fleets of 2 Mark IVs.</li>
        <li><b>Sensors</b>: ≈ 72,000 stations, line spacing <b>190 m</b>, receiver spacing <b>20 m</b>.</li>
      </ul>
      <h4>Lakes</h4>
      <ul>
        <li><b>Airgun</b>: 10,161 shots (Morat 6,138, Neuchâtel 4,023), line spacing 180 m, shot spacing 10 m.</li>
        <li><b>Hydrophones</b>: 1,296 (Morat 710, Neuchâtel 586), line spacing 280 m, receiver spacing 60 m.</li>
      </ul>
      <h4>Production</h4>
      <ul>
        <li>Up to <b>320 VPs per fleet per night</b>, i.e. 960 VPs per night in normal mode.</li>
        <li>About <b>70 to 75 % of VPs in ISS</b> (fleets more than 3 km apart).</li>
        <li>At peak, more than <b>44,000 sensors on the ground</b> and ≈ <b>105 people</b> (70 by day, 35 by night).</li>
      </ul>` }
  ],
  quiz: [
    { q: "For which client is the survey carried out?", a: ["Swiss Geo Energy SA (SGE)", "SBB (CFF)", "The Federal Roads Office (FEDRO)", "The canton of Vaud"], c: 0, why: "The client is Swiss Geo Energy SA (SGE)." },
    { q: "Who approves each day's production for the client?", a: ["The Bird Dog", "The vibpusher", "The observer", "The permitter"], c: 0, why: "The Bird Dog is the client's field representative." },
    { q: "What share of the onshore receivers is in forest?", a: ["About 26 %", "About 5 %", "About 50 %", "About 75 %"], c: 0, why: "≈ 26 % of receivers and ≈ 20 % of VPs are in forest." },
    { q: "Which two lakes are part of the project?", a: ["Morat and Neuchâtel", "Geneva and Neuchâtel", "Morat and Biel", "Gruyère and Morat"], c: 0, why: "Lake Morat and the south shore of Lake Neuchâtel." },
    { q: "Which subcontractor supplies the vibrator trucks?", a: ["GTGI SASU", "S3", "Stryde", "RealtimeSeismic"], c: 0, why: "GTGI SASU: vibrators, drivers and mechanics." },
    { q: "What is the shot spacing (distance between two VPs on a line)?", a: ["40 m", "20 m", "190 m", "350 m"], c: 0, why: "40 m between VPs; 350 m between source lines." },
    { q: "What is the receiver spacing onshore?", a: ["20 m", "40 m", "60 m", "190 m"], c: 0, why: "20 m between sensors, 190 m between receiver lines." },
    { q: "What is the maximum number of VPs per fleet per night?", a: ["320", "100", "960", "1,000"], c: 0, why: "320 per fleet, so 960 for the 3 fleets." }
  ]
};

APP.MODULES.sismique = {
  title: "Understanding 3D seismic", icon: "wave", color: "#3b82c4",
  intro: "The basics to understand what your work is for, even if you are not a geophysicist.",
  lessons: [
    { id: "sis-1", title: "The principle", min: 4, html: `
      <p>A <b>source</b> (vibrator on land, air gun on the lakes) sends waves into the ground. They are <b>reflected</b> by the geological layers and come back to the surface, where thousands of <b>receivers</b> record them.</p>
      <div class="schema">
        <svg viewBox="0 0 600 190" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="60" width="600" height="130" fill="#e8eef0"/>
          <path d="M0 130 C150 110 300 150 600 120" stroke="#8aa3ad" stroke-width="3" fill="none"/>
          <path d="M0 170 C200 160 400 180 600 165" stroke="#8aa3ad" stroke-width="3" fill="none"/>
          <rect x="270" y="38" width="44" height="22" rx="3" fill="#e8862a"/><text x="292" y="30" font-size="12" text-anchor="middle" fill="#333">Vibrator</text>
          <g stroke="#e8862a" stroke-width="2" stroke-dasharray="5 4" fill="none">
            <path d="M292 60 L170 126 L80 60"/><path d="M292 60 L420 132 L520 60"/><path d="M292 60 L240 166 L190 60"/>
          </g>
          <g fill="#3b82c4">${[40,80,120,160,190,230,370,410,450,490,520,560].map(function(x){return '<rect x="'+(x-4)+'" y="52" width="8" height="10" rx="2"/>';}).join("")}</g>
          <text x="80" y="45" font-size="12" text-anchor="middle" fill="#3b82c4">Sensors</text>
          <text x="590" y="125" font-size="11" text-anchor="end" fill="#567">reflector</text>
        </svg>
      </div>
      <p>In 3D, receiver lines and shot lines cross to cover a whole area. Here, <b>receiver</b> lines run <b>NW-SE</b> and <b>source</b> lines <b>SW-NE</b>.</p>
      <p>The sensors (<b>Stryde nodes</b>) have no cable: they record <b>continuously, 24/7</b>. The data of each shot are then cut out using the exact GPS time of the shot (<b>timebreak</b>). That is why correct positions and times matter.</p>` },
    { id: "sis-2", title: "Roll-along and active spread", min: 4, html: `
      <p>The spread <b>moves forward with production</b> (roll-along): we lay out ahead of the fleets, shoot, then pick up behind to lay out again further on.</p>
      <div class="callout"><b>The 5 km rule:</b> a VP is shot only if <b>every sensor within 5 km</b> is laid out. A sensor is picked up only when <b>every shot within 5 km</b> is done.</div>
      <p>What this means for you:</p>
      <ul>
        <li>A delay in layout blocks the next night's shooting.</li>
        <li>A sensor picked up too early leaves a hole in the data.</li>
        <li>A sensor that is wrongly assigned or positioned makes its trace unusable.</li>
      </ul>
      <p>Production moves forward in <b>weekly zones</b>, from <b>Lake Morat (north-east) towards the south-west</b>. Each fleet has its own zone.</p>` },
    { id: "sis-3", title: "Point numbering and codes", min: 5, html: `
      <h4>Lines and stations</h4>
      <ul>
        <li><b>Receivers</b>: lines 5010 to 5991, stations 1086 to 2066.</li>
        <li><b>Sources</b>: lines 1102 to 2046, stations 5005 to 5996.</li>
        <li><b>Low frequency</b>: normal line number <b>+ 2000</b> (3222 to 3602), one station in three (120 m).</li>
      </ul>
      <h4>UID</h4>
      <p>Each station has a unique <b>8-digit</b> identifier: the line followed by the station. Example: line 5010, station 1361 → <b>50101361</b>.</p>
      <h4>Codes</h4>
      <ul>
        <li><b>G1</b>: valid geophone.</li>
        <li><b>V1 to V8</b>: vibro shooting codes (force, number of vibrators, stacks); <b>V9</b>: low frequency; <b>A1</b>: airgun.</li>
        <li><b>K…</b>: cancelled point (skip). For geophones: K1 preplot, K2 permitting, K3 survey, K4 layout, <b>K5 impact / theft</b>, K6 QC.</li>
      </ul>
      <h4>Marking colours</h4>
      <p><span class="tag blue">Blue</span> = receivers &nbsp; <span class="tag pink">Red</span> = sources (spray and flags). Parcel with animals: hard plastic <b>lollipop marker</b> ("sucette").</p>` }
  ],
  quiz: [
    { q: "Stryde nodes record:", a: ["Continuously, 24/7", "Only when connected by a cable", "Only at shot time, on radio command", "Once a day"], c: 0, why: "They record continuously; shots are extracted with the timebreaks." },
    { q: "A VP can be shot when…", a: ["every sensor within 5 km is laid out", "at least half of the sensors are laid out", "the nearest receiver line is laid out", "the vibpusher decides so"], c: 0, why: "The 5 km active spread rule." },
    { q: "What is the UID of station 1361 on line 5010?", a: ["50101361", "13615010", "6371", "5010-1361-G1"], c: 0, why: "Line then station: 5010 1361." },
    { q: "Which flag colour is used for a source?", a: ["Red", "Blue", "Yellow", "White"], c: 0, why: "Blue = receivers, red = sources." },
    { q: "What does code K5 mean on a geophone?", a: ["Skip impact / theft", "Skip permitting", "Valid geophone", "Low-frequency point"], c: 0, why: "K5 = impact / theft, for example after a second disappearance." },
    { q: "In which direction does production move?", a: ["From Lake Morat towards the south-west", "From the south-west towards Morat", "West to east along Lake Neuchâtel", "At random, depending on the weather"], c: 0, why: "Morat is done first to free the hydrophones." },
    { q: "Lines numbered 3222 to 3602 are…", a: ["the low-frequency lines", "receiver lines", "the lake lines", "cancelled lines"], c: 0, why: "Normal line + 2000, one station in three." }
  ]
};

APP.MODULES.planning = {
  title: "Schedule & organisation", icon: "calendar", color: "#7a6fbf",
  intro: "The key dates, working hours, a typical day and who works with whom.",
  lessons: [
    { id: "plan-1", title: "The main phases", min: 5, html: `
      <p class="muted">Forecast schedule of <b>30/11/2026</b>, subject to change (weather, actual progress).</p>
      <h4>Who works when</h4><div data-widget="gantt"></div><h4>The key stages</h4><div data-widget="frise"></div>
      <p>Crews work <b>6 days out of 7</b>: Monday to Saturday for day crews, Sunday evening to Saturday morning for night crews (<b>no production on Saturday night</b>).</p>` },
    { id: "plan-2", title: "Working hours and a typical day", min: 5, html: `
      <h4>Day crews</h4>
      <p><b>07:30 – 17:30</b>, including a one-hour break. Departure and return at the <b>Payerne base</b>.</p>
      <h4>Night crews</h4>
      <table class="tbl">
        <tr><td><b>20:15</b></td><td>Toolbox meeting for the shooting crews</td></tr>
        <tr><td>20:30</td><td>Departure from the base</td></tr>
        <tr><td><b>21:00</b></td><td>Shooting starts (23:00 on Sunday night)</td></tr>
        <tr><td>06:00</td><td>Shooting ends</td></tr>
        <tr><td>06:15</td><td>Trucks parked, crews leave</td></tr>
      </table>
      <h4>The acquisition day cycle</h4>
      <table class="tbl">
        <tr><td>06:00</td><td>Night production sent to the client</td></tr>
        <tr><td>12:00</td><td>Source QC sent to SGE</td></tr>
        <tr><td>13:00</td><td>DPR + provisional vibpaths sent to SGE</td></tr>
        <tr><td><b>14:00</b></td><td>Operations meeting: review of the night, forecast for the coming night</td></tr>
        <tr><td>17:00</td><td>Deadline for client changes</td></tr>
        <tr><td>19:00</td><td>Changes included in the vibpaths</td></tr>
        <tr><td>19:30</td><td>Deadline for sending the vibpaths to the crews</td></tr>
      </table>` },
    { id: "plan-3", title: "Crews and workflow", min: 5, html: `
      <h4>Planned headcount</h4>
      <ul>
        <li><b>Survey</b>: 6 people in November, then 1 surveyor per layout crew.</li>
        <li><b>Line crew</b>: 5 crews of 4 in December, 7 in January, <b>10 crews</b> during production.</li>
        <li><b>Crew pickup / relayout</b>: 9; <b>line checkers</b>: 8; <b>search & rescue</b>: 2; <b>noise monitoring</b>: 2.</li>
        <li><b>Vibro</b>: 3 fleets (21 people) + reserve crew (5), night supervisor, observer, mechanics, vibtechs.</li>
        <li><b>Office</b>: party chief, party managers, GIS, permitting, QC, HSE, logistics, data.</li>
      </ul>
      <h4>How information flows</h4>
      <div class="flow">
        <span>Permitting</span><i>→</i><span>Preplot / GIS</span><i>→</i><span>Survey</span><i>→</i><span>QC</span>
      </div>
      <div class="flow">
        <span>Nodes (layout, scans)</span><i>→</i><span>QC</span><i>←</i><span>Vibro (returns, timebreaks, PPV)</span>
      </div>
      <p>QC checks consistency between departments and produces what is needed to extract the shots (SPS, timebreaks). The <b>project manager</b> coordinates so that everyone gets what they need on time.</p>
      <div class="callout">Data pass from one department to another <b>only through the department heads</b>, and every delivery is announced (verbally, by email).</div>` },
    { id: "plan-4", title: "Bases and logistics", min: 3, html: `
      <ul>
        <li><b>Offices and meeting room</b>: GTGI in <b>Yverdon-les-Bains</b>. 8 NESTs there charge and download up to 3,600 sensors per day.</li>
        <li><b>Logistics base</b>: <b>Payerne</b> (crew departure / return, sensor storage and download).</li>
        <li><b>Lake bases</b>: Estavayer-le-Lac (Neuchâtel) and Vully-les-Lacs (Morat).</li>
        <li><b>Vibrators</b>: parked at predefined parking areas according to the shooting programme.</li>
        <li><b>Accommodation</b>: provided in the area for night staff; hotels for some external staff and subcontractors.</li>
      </ul>
      <div data-widget="carte"></div>` }
  ],
  quiz: [
    { q: "On what date does production start?", a: ["18 January 2027", "4 January 2027", "2 November 2026", "1 February 2027"], c: 0, why: "Production from 18/01/2027." },
    { q: "Which night has no production?", a: ["Saturday to Sunday", "Sunday to Monday", "Friday to Saturday", "None, we shoot 7 nights out of 7"], c: 0, why: "Saturday night off; Sunday night starts at 23:00." },
    { q: "What time is the toolbox meeting for the shooting crews?", a: ["20:15", "21:00", "19:30", "18:00"], c: 0, why: "20:15 toolbox, 20:30 departure, 21:00 shooting." },
    { q: "Working hours of the day crews?", a: ["07:30 – 17:30 with a 1 h break", "06:00 – 14:00", "08:00 – 20:00", "09:00 – 17:00 with no break"], c: 0, why: "07:30-17:30, departure and return at the Payerne base." },
    { q: "Where is the field crews' logistics base?", a: ["Payerne", "Yverdon-les-Bains", "Morat", "Moudon"], c: 0, why: "Payerne; the offices are in Yverdon." },
    { q: "When is the daily operations meeting?", a: ["14:00", "06:00", "20:15", "12:00"], c: 0, why: "14:00: review of the night and forecast for the next one." },
    { q: "Who passes data from one department to another?", a: ["Only the department heads", "Any crew member", "The client", "The logistics officer"], c: 0, why: "Project document management rule." },
    { q: "How many line crews during production?", a: ["10", "5", "7", "3"], c: 0, why: "5 in December, 7 in January, 10 in production." }
  ]
};

APP.MODULES.securite = {
  title: "Safety (HSSE): the fundamentals", icon: "shield", color: "#d64545",
  intro: "The rules that apply to everyone, by day and by night.",
  lessons: [
    { id: "sec-1", title: "Induction, PPE and emergencies", min: 4, html: `
      <p>Everyone attends an <b>induction</b> when mobilised: objectives, area, safety and quality rules, <b>MEDEVAC</b>, schedule, communication channels, daily organisation, and the risks, procedures and PPE of their job.</p>
      <h4>PPE</h4>
      <ul>
        <li><b>Provided</b>: high-visibility clothing, gloves, hearing protection, head torches (night).</li>
        <li><b>Not provided</b>: safety or walking boots — bring your own.</li>
        <li><b>E-scooter</b>: helmet and reflective vest mandatory, whatever the trip.</li>
      </ul>
      <h4>Emergency numbers (Switzerland)</h4>
      <div data-widget="urgences"></div>
      <div class="callout">In case of an incident, accident or near miss: <b>secure, raise the alarm, then inform your supervisor and HSE</b> (hse-broye@gtgi.ch). Every anomaly is reported, even without consequences.</div>` },
    { id: "sec-2", title: "Working at the roadside", min: 4, html: `
      <p>This is the main risk on the project: sensor, survey and vibrator crews often work at the roadside.</p>
      <ul>
        <li>The work zone is <b>marked out</b>: at least one sign <b>upstream</b> and one <b>downstream</b>, on the side of the traffic flow.</li>
        <li><b>Outside built-up areas</b>: add <b>60 km/h</b> speed limit signs.</li>
        <li>Move <b>on foot on the grass verge</b>.</li>
        <li><b>Reflective trousers and vest</b> along roads; class 3 at night.</li>
      </ul>
      <div data-widget="signalisation"></div>` },
    { id: "sec-3", title: "Forest, winter and night", min: 4, html: `
      <h4>Forest</h4>
      <ul>
        <li><b>Hunting season</b>: high visibility, find out about drive hunts, make yourself seen.</li>
        <li><b>Logging sites</b>: never enter them.</li>
        <li><b>Slopes</b>: above 30°, only if you feel comfortable; <b>above 35°, do not cross</b> (detour or skip).</li>
        <li><b>Ticks</b>: check yourself in the evening.</li>
      </ul>
      <h4>Winter</h4>
      <ul>
        <li>19 to 21 frost days per month from December to February, <b>−5 to −10 °C</b> possible at night.</li>
        <li>Icy roads, waterlogged fields (ruts), frequent <b>fog</b> on the Swiss Plateau.</li>
        <li>Short days: ≈ 8.5 hours of daylight at the solstice (sunset around 16:45). <b>Leave the forest before dark.</b></li>
      </ul>
      <h4>Vibrators</h4>
      <p>A Mark IV vibrator weighs several tens of tonnes and often manoeuvres in reverse. <b>Nobody approaches a vibrator without permission</b>, and everyone makes sure third parties stay out of the danger zone.</p>` },
    { id: "sec-4", title: "Sensitive sites and environment", min: 3, html: `
      <ul>
        <li><b>Water catchments</b>: no VP in S1 protection zones.</li>
        <li><b>FEDRO (motorways)</b>: no VP within 10 m of motorway infrastructure.</li>
        <li><b>SBB (CFF)</b>: plans provided, specific instructions near the tracks.</li>
        <li><b>Payerne airfield</b> and the <b>Grande Cariçaie nature reserve</b>: access with a <b>named permit</b> only.</li>
        <li>Archaeological sites, listed buildings, marshes, amphibian sites, wildlife corridors: constraints already built into the preplot.</li>
      </ul>
      <div class="callout">Always respect permitting: <b>NO GO areas, refusals, access instructions</b>. If in doubt, do not go in — call.</div>` }
  ],
  quiz: [
    { q: "Which PPE is NOT provided by the project?", a: ["Safety or walking boots", "The high-visibility vest", "Gloves", "The head torch for night work"], c: 0, why: "Bring your own boots." },
    { q: "At the roadside, the work zone must be marked…", a: ["with one sign upstream and one downstream, on the traffic side", "only by the high-visibility vest", "with a single sign in front of the vehicle", "only at night"], c: 0, why: "Upstream + downstream, and 60 km/h outside built-up areas." },
    { q: "Outside built-up areas, you add speed limit signs at:", a: ["60 km/h", "30 km/h", "80 km/h", "50 km/h"], c: 0, why: "Limit of 60 km/h." },
    { q: "A 38° slope on the line route:", a: ["Do not cross it: detour or skip", "Cross it uphill", "Cross it if the ground is dry", "Cross it alone and quickly"], c: 0, why: "Above 35°, forbidden." },
    { q: "You see a logging site on your route:", a: ["I never enter it and go around", "I go through quickly", "I go through if I wear a helmet", "I ask the loggers to stop"], c: 0, why: "Never enter a forestry work site." },
    { q: "Ambulance number in Switzerland?", a: ["144", "117", "118", "15"], c: 0, why: "144 ambulance, 117 police, 118 fire brigade, 1414 Rega." },
    { q: "Travelling by e-scooter:", a: ["Helmet and reflective vest mandatory", "Helmet only on the road", "Nothing mandatory for under 5 minutes", "Forbidden on the project"], c: 0, why: "Mandatory whatever the trip." },
    { q: "Access to Payerne airfield:", a: ["With a named permit only", "Free for GTGI vehicles", "Forbidden for the whole project", "Free at night"], c: 0, why: "Named access permits." }
  ]
};

APP.MODULES.communication = {
  title: "Communication & ground rules", icon: "chat", color: "#e8862a",
  intro: "Who to write to, how to talk to residents, how to log your hours and name your files.",
  lessons: [
    { id: "com-1", title: "Communication channels", min: 3, html: `
      <p><b>Role-based email addresses</b> are in place: all communication (other than contractual) goes through them.</p>
      <div data-widget="contacts"></div>
      <ul>
        <li>In the field: <b>UHF radios</b> and <b>phones</b> to communicate within the crew, between crews and with your supervisor.</li>
        <li>Task tracking: <b>Teams &gt; Planner</b>.</li>
      </ul>` },
    { id: "com-2", title: "Residents and the public", min: 4, html: `
      <p>People will approach you: landowners, farmers, curious passers-by, people woken up at night…</p>
      <ul>
        <li>Stay <b>polite and calm</b>, explain simply: "a study of the subsurface, temporary sensors, everything will be removed".</li>
        <li><b>Do not argue, do not promise anything</b> (compensation, moving a point): refer them to the <b>hotline</b> or the area's permitter.</li>
        <li>Follow the landowners' instructions passed on by permitting (gates, crops, animals).</li>
        <li>A request to remove a sensor or a flag? Note it, inform your supervisor and the permitter.</li>
      </ul>
      <div class="callout big">Project public hotline: <b data-widget="hotline"></b></div>` },
    { id: "com-3", title: "Hours, files and data", min: 3, html: `
      <h4>Clockify</h4>
      <p>All hours are logged on the project <b>124030-SGE-Broye</b> (project 26001 is reserved for permitting work).</p>
      <h4>File naming</h4>
      <p><code>124030_SECTOR_content_YYYYMMDD.ext</code><br>E.g.: <code>124030_TOPO_implantation-set2_20261111.csv</code></p>
      <h4>Data and confidentiality</h4>
      <ul>
        <li>All raw data are kept; only validated data go into the final files.</li>
        <li>Project data (preplot, permits, landowner details) stay within the project: no sharing outside the agreed channels.</li>
      </ul>` }
  ],
  quiz: [
    { q: "An unhappy resident asks you for compensation:", a: ["I stay calm and refer them to the hotline / the permitter", "I promise compensation", "I give my personal number", "I ignore them"], c: 0, why: "Promise nothing, refer to permitting." },
    { q: "Which Clockify project do you log your hours on?", a: ["124030-SGE-Broye", "26001-SGE-BroyePermittage for everyone", "One project per day", "None"], c: 0, why: "26001 is reserved for permitting." },
    { q: "Which file name follows the rule?", a: ["124030_TOPO_implantation-set2_20261111.csv", "topo final v2.csv", "20261111-topo.csv", "BROYE_topo.csv"], c: 0, why: "Project_SECTOR_content_date." },
    { q: "Address for a safety question?", a: ["hse-broye@gtgi.ch", "admin-broye@gtgi.ch", "gis-broye@gtgi.ch", "permit-broye@gtgi.ch"], c: 0, why: "One address per role." },
    { q: "A landowner asks you to remove a flag from their parcel:", a: ["I note it and inform my supervisor and the permitter", "I refuse", "I remove it and tell nobody", "I tell them to call the client"], c: 0, why: "Every request goes through permitting." },
    { q: "Where are project tasks tracked?", a: ["Teams > Planner", "WhatsApp only", "On paper", "Clockify"], c: 0, why: "Planner, followed by management." }
  ]
};
