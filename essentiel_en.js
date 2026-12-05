/* ============================================================
   "Key info" tab: the essentials not to forget during the project.
   Sources: Layout induction of 07/12 (v2), timetracking tutorial, Payerne
   base traffic rules (04/12), base access map.
   ============================================================ */
window.APP = window.APP || {};
(function () {
  function fig(src, cap) { return '<figure class="fig"><img src="' + src + '" alt="" loading="lazy"><figcaption>' + cap + "</figcaption></figure>"; }
  APP.ESSENTIEL = {
    title: "Key info",
    sub: "The really important things not to forget throughout the project.",
    cards: [
      { id: "ess-time", icon: "clock", color: "#3b82c4", title: "Timetracking: my hours, every day", html: `
        <div class="ess-key"><a class="btn" href="https://timetracking.geo2x.com/" target="_blank" rel="noopener">Open timetracking.geo2x.com</a></div>
        <ul>
          <li><b>Who?</b> All CDM staff. GTGI employees keep using <b>Clockify</b>, project <b>124030-SGE-Broye</b>.</li>
          <li><b>When?</b> <b>Every day, in the evening at the latest.</b> Not at the end of the week.</li>
          <li><b>How many?</b> At least <b>2 entries per day</b>: morning and afternoon. The lunch break is not entered.</li>
          <li><b>Login</b>: username <b>firstname.lastname</b> without accents; the initial password is given at the induction, change it at first login.</li>
        </ul>
        <table class="tbl small">
          <tr><th>Field</th><th>What to enter</th></tr>
          <tr><td>Create an entry</td><td>"Play" button at the top right of the dashboard</td></tr>
          <tr><td>From / End</td><td>actual times (type 730 for 07:30, 1200 for 12:00)</td></tr>
          <tr><td>Client</td><td><b>2-GTGI</b></td></tr>
          <tr><td>Project</td><td><b>124030-SGE-Broye</b></td></tr>
          <tr><td>Activity (layout / pickup)</td><td><b>131-Chantier-Pose + Ramassage</b></td></tr>
        </table>
        <p class="small">Typical day: 07:30-12:00 then 13:00-17:30. To correct: menu <b>Time tracking → My timesheets</b>. Access problem: <b>admin-broye@gtgi.ch</b>.</p>` },

      { id: "ess-risk", icon: "shield", color: "#d64545", title: "Risk report: report to improve", html: `
        <div class="ess-split">
          <div>
            <p><b>Everyone reports, every day</b>: what is dangerous, what nearly went wrong, and what could be improved. Every report goes into the action register and is followed up until resolved.</p>
            <div class="ess-key"><a class="btn" href="https://hsereport.geo2x.com" target="_blank" rel="noopener">Open hsereport.geo2x.com</a></div>
            <p class="small">Bookmark it on your phone. A paper continuous improvement card works too.</p>
          </div>
          <figure class="ess-qr"><img src="img/qr_riskreport.png" alt=""><figcaption>Scan to open</figcaption></figure>
        </div>
        <table class="tbl small">
          <tr><th>Type</th><th>Example</th></tr>
          <tr><td><b>Improvement</b></td><td>a better way to store the racks in the vehicle</td></tr>
          <tr><td><b>Anomaly</b></td><td>missing warning sign, damaged rack, leaking jerrycan</td></tr>
          <tr><td><b>Near miss</b></td><td>a car brushes past a crew member at the roadside</td></tr>
          <tr><td><b>Accident</b></td><td>first secure and alert, tell the team leader at once, <b>then</b> file the report</td></tr>
        </table>
        <ol>
          <li>Open the app (or take a paper card).</li>
          <li>Describe: type, phase, sector, what happened (where, when, what), action taken on the spot.</li>
          <li>If corrective action is needed: suggest it, with its importance and deadline.</li>
          <li>Send: the HSSE manager logs it, follows up the action, and feedback is given at the toolbox.</li>
        </ol>
        <div class="callout">Reporting is not snitching: we fix a situation, not a person. A near miss reported today is an accident avoided tomorrow.</div>` },

      { id: "ess-base", icon: "pin", color: "#2f8f83", title: "Payerne base: map and rules", html: `
        <p><b>GTGI, swisspor Payerne SA site, building K (Halle K)</b><br>Rue de la Boverie 51, 1530 Payerne (VD)</p>
        <div class="ess-key"><a class="btn" href="https://www.google.com/maps?q=46.81439,6.93151" target="_blank" rel="noopener">Directions (Google Maps)</a></div>
        <div class="figs row">${fig("img/base_circulation.jpg", "Traffic on site: green = to enter and go to the car park or depot, blue = to leave. Pink area: forklifts. Red strip: railway tracks, forbidden.")}${fig("img/base_acces.jpg", "Access map of the base, Rue de la Boverie 51 in Payerne.")}</div>
        <h4>Entering and driving on site</h4>
        <ul>
          <li><b>Always enter by the entry gate and leave by the exit gate.</b> They are open during the day and closed at night.</li>
          <li>Gate closed: the badge is in the GTGI key box, to the right of the gate under the shelter. Open, drive through, close it and put the badge back. <b>The codes are given at the induction</b>: never write them down anywhere.</li>
          <li><b>20 km/h maximum.</b> Follow the green route to the car park or depot, the blue route to leave.</li>
          <li>Pink area: lots of <b>forklifts</b>. Pay attention, <b>forklifts have priority</b>.</li>
        </ul>
        <h4>Parking</h4>
        <ul>
          <li>All vehicles, <b>work and private</b>, in our allocated car park: 4 spaces, park <b>one behind the other</b>.</li>
          <li>Leave <b>the keys of every vehicle, private ones included</b>, in the dedicated key boxes.</li>
          <li><b>No parking in front of the office</b>: walk there from the car park.</li>
        </ul>
        ${'<div class="figs row">' + fig("img/base_parking.jpg", "The GTGI car park under the shelter: park one behind the other.") + fig("img/base_depot.jpg", "The depot (red door): stop only to load and unload. Never between the wall and the tracks (red cross).") + "</div>"}
        <h4>Depot and railway tracks</h4>
        <ul>
          <li>In front of the depot: <b>stop only to load and unload</b>, 3 spaces on each side of the red door. <b>Do not park on the yellow square.</b></li>
          <li><b>Strictly forbidden to drive or park between the depot wall and the railway tracks.</b></li>
          <li>Between the car park and the depot, never cross the <b>yellow line</b> marking the track area: <b>trains run from January</b>.</li>
        </ul>
        <h4>Smoking</h4>
        <p><b>Only in front of the office entrance.</b> Strictly forbidden everywhere else on the site.</p>` },

      { id: "ess-jour", icon: "calendar", color: "#e8862a", title: "My typical day (day crews)", html: `
        <table class="tbl small">
          <tr><td><b>7:30</b></td><td>At the Payerne base: safety toolbox, loading (nodes, GPS, consumables), equipment log filled in by the team leader.</td></tr>
          <tr><td><b>Day</b></td><td>Follow the team's programme (KMZ received the evening before), respect permitting. Lunch break: 1 h.</td></tr>
          <tr><td><b>Before heading back</b></td><td><b>Send the GPS files and deployment reports from the field</b>, as early as possible, and announce it in the group (team no., number of files, GPS name).</td></tr>
          <tr><td><b>17:00</b></td><td>Back at base: unloading, valuable equipment out of the vehicles, <b>charging</b> (scanners, radios, controllers, GPS batteries), next day's consumables.</td></tr>
          <tr><td><b>Evening</b></td><td><b>Timetracking</b>, vehicle logbook, fuel and parking receipts to the office, waste sorted. Breakdown or warning light: report it.</td></tr>
        </table>
        <p class="small">3 radios per team: fragile and expensive. Flyers with the hotline number for residents and onlookers. Landowner or permitting question: the <b>Permit on-line</b>.</p>` },

      { id: "ess-urg", icon: "phone", color: "#b91c1c", title: "Emergencies", html: `
        <div data-widget="urgences"></div>
        <p><b>Accident: STOP</b> → secure → alert (144) → give first aid → tell the team leader. Do not move a casualty with a back or neck injury.</p>
        <p class="small">24/7 hospitals: HIB Payerne (av. de la Colline 3) and HFR Fribourg (Villars-sur-Glâne). MEDEVAC sheet and hospital map in every vehicle. Details in the Safety module.</p>` }
    ]
  };
})();
