/* ============================================================
   PERMIT job modules (permitting)
   Sources: permitting introduction and training presentations, statuses and accesses of the APP.
   No landowner data and no real parcel.
   ============================================================ */
window.APP = window.APP || {};
(function () {
  function fig(src, cap) { return '<figure class="fig"><img src="' + src + '" alt="" loading="lazy"><figcaption>' + cap + "</figcaption></figure>"; }
  function sch(k, cap) { return '<figure class="fig">' + APP.PSVG[k] + "<figcaption>" + cap + "</figcaption></figure>"; }
  function row(x) { return '<div class="figs row">' + x.join("") + "</div>"; }
  function sw(c) { return '<span class="sw-permit" style="background:' + c + '"></span>'; }

  /* ---------- 1. The visit ---------- */
  APP.MODULES.permit_visite = {
    title: "Permit: the visit and the conversation", icon: "chat", color: "#b4487a",
    intro: "Prepare your visit, explain the project simply, get the agreement of the right person, without promising anything.",
    lessons: [
      { id: "pv-1", title: "Your role: the eyes and ears of the project", min: 4, html: `
        <p>The permitter is often <b>the first face of the project</b>. Without their work, no crew can enter a private parcel.</p>
        <h4>Three stages of the project</h4>
        <table class="tbl">
          <tr><th>Stage</th><th>What the permitter does</th></tr>
          <tr><td><b>1. Planning</b></td><td>First contact, permits, network of contact people, spotting sensitive areas. The point plan is adapted to feedback from the field.</td></tr>
          <tr><td><b>2. Survey and layout</b></td><td>Link landowners and crews, announce visits, attend appointments.</td></tr>
          <tr><td><b>3. Acquisition</b></td><td>By day: prepare access. At night: accompany the convoy and talk to residents. Day and night: the hotline.</td></tr>
        </table>
        <h4>Why permission is essential</h4>
        <ul>
          <li>Entering private property without permission can be a <b>criminal offence</b> (up to 3 years in prison or a monetary penalty).</li>
          <li>A well-informed population means fewer complaints, fewer sensors pulled out and fewer interrupted nights.</li>
        </ul>
        <div class="callout">From the first visit to the last vibration, <b>careful permitting protects every crew</b>.</div>` },

      { id: "pv-2", title: "Who do you ask for permission?", min: 4, html: `
        <p>The person who <b>uses</b> the parcel is not always the one who owns it.</p>
        <table class="tbl">
          <tr><th>Situation</th><th>Who to talk to</th></tr>
          <tr><td><b>Rented or farmed field</b></td><td>The <b>farmer</b> first: they know the crops, the drains, the animals. The landowner's agreement may also be needed.</td></tr>
          <tr><td><b>Rented house or private garden</b></td><td>The <b>tenant</b>: they have the use of the place. It is up to them to check whether their lease requires the owner's agreement.</td></tr>
          <tr><td><b>Shared garden of a building</b></td><td>The <b>property manager</b> or the <b>owner</b>. One resident's agreement is not enough.</td></tr>
          <tr><td><b>Several owners</b></td><td>Find out who <b>represents</b> them. Record who gave the agreement, and on whose behalf.</td></tr>
          <tr><td><b>Municipality, canton, road</b></td><td>The relevant authority. These agreements go through the permitting coordination.</td></tr>
        </table>
        ${row([sch("jardin", "Left, a shared garden: talk to the property manager. Right, a private garden: talk to the occupant.")])}
        <div class="callout">If in doubt, start with the person on site, then ask: <b>"Does anyone else need to agree?"</b></div>` },

      { id: "pv-3", title: "Preparing and carrying out the visit", min: 6, html: `
        <h4>In your bag</h4>
        <ul class="checklist">
          <li>Vest, GTGI vehicle, SGE mandate letter</li>
          <li>Tablet with the APP, charged</li>
          <li>Phone, notebook and pen</li>
          <li>Flyers and business cards</li>
          <li>Permission forms to sign</li>
          <li><b>A node</b> to show: it is small, and more reassuring than a long speech</li>
        </ul>
        <h4>Before you ring the bell</h4>
        <p>Open the parcel in the APP: how many points, sensors or sources, who has already been contacted, what comments. Look at the neighbouring parcels too: they may belong to the same person.</p>
        <h4>The visit</h4>
        <ol class="steps">
          <li>Introduce yourself: first name, company, project.</li>
          <li>Explain the project in two minutes and let the person ask questions.</li>
          <li>Show <b>the planned locations</b> on the map, and the node.</li>
          <li>Say what will happen: layout, how long it stays, pickup, trucks passing at night if the parcel is concerned.</li>
          <li>Ask for permission, and <b>under what conditions</b>.</li>
          <li>Ask the useful questions: pipes or drains, crops, animals, gate, key, best access, space to park the trucks.</li>
          <li>Take the contact details, leave a flyer, enter it in the APP <b>before you leave</b>.</li>
        </ol>
        <h4>Always record</h4>
        <p><span class="tag">First and last name</span> <span class="tag">Phone</span> <span class="tag">E-mail</span> <span class="tag">Postal address if needed</span></p>
        <h4>Nobody home?</h4>
        <p>Flyer and business card in the letterbox, status "Notice left" in the APP. No news <b>after a week</b>: go back.</p>
        <h4>Verbal or written?</h4>
        <p><b>Verbal</b> permission is preferred. Ask for it <b>in writing</b> as soon as you sense a possible complication: many conditions, hesitation, disagreement between owners.</p>` },

      { id: "pv-4", title: "Explaining the project in simple words", min: 5, html: `
        <p>Forget "3D seismic reflection". Use images everyone knows.</p>
        <table class="tbl">
          <tr><th>Topic</th><th>How to say it</th></tr>
          <tr><td><b>The method</b></td><td>"It is an <b>ultrasound scan of the ground</b>. We send vibrations and listen to the echo."</td></tr>
          <tr><td><b>2D or 3D</b></td><td>"2D is <b>one page</b>. 3D is <b>the whole book</b>."</td></tr>
          <tr><td><b>The sensor</b></td><td>"It is planted like a <b>carrot</b> and stays there like a <b>garden gnome</b>: it does nothing, it just listens to the ground."</td></tr>
          <tr><td><b>The vibration</b></td><td>"It is a bit like <b>stamping your foot</b>."</td></tr>
          <tr><td><b>Afterwards</b></td><td>"We do not drill. We come back for the sensor, and nothing is left behind."</td></tr>
          <tr><td><b>The permission</b></td><td>"It is <b>only for this</b>, and nothing else."</td></tr>
        </table>
        ${row([fig("img/stryde.jpg", "The sensor: show a real one during the visit."), fig("img/permit_convoi.jpg", "At night, the convoy moves from point to point.")])}
        <div class="callout">Mention that the project went through the official channels: <b>canton, then municipality, then landowner</b>.</div>
        <h4>How long?</h4>
        <p>A sensor usually stays <b>4 to 5 weeks</b>, but those planted in December stay until pickup, so longer. Give the period planned for the sector, never a date at random.</p>` },

      { id: "pv-5", title: "Answering difficult questions", min: 5, html: `
        <div class="callout big">Reassure <b>without lying</b>. <b>Promise nothing</b>.</div>
        <table class="tbl">
          <tr><th>They say…</th><th>You can answer</th></tr>
          <tr><td>"My house is going to crack!"</td><td>"Vibrations are measured close to buildings, and the crews reduce the force when they get near the limits. If you notice anything, call the hotline: we will look at the measurements."</td></tr>
          <tr><td>"Are you going to drill here?"</td><td>"No. This permission covers the sensor or the trucks passing, nothing else."</td></tr>
          <tr><td>"Are you spying on me with that?"</td><td>"The sensor only measures ground vibrations. It has no camera."</td></tr>
          <tr><td>"How much will you pay me?"</td><td>"I will write down your request and pass it on. I cannot promise you anything today."</td></tr>
          <tr><td>"What about my crops?"</td><td>"Tell me where we should not go and I will write it down for the crews. If there is any damage, we will come and look at it with you."</td></tr>
          <tr><td>"No, I don't want it."</td><td>"I understand, I will note it. Would a sensor at the edge, or just passing through, be acceptable?" If it is still no, thank them and leave.</td></tr>
        </table>
        <p><b>The sentence that saves you</b>: "I will check with my managers and get back to you." And <b>really</b> get back to them.</p>
        <p>The person gets angry or threatens you? Do not argue, walk away and tell your manager.</p>` }
    ],
    quiz: [
      { q: "A point falls in the shared garden of a block of flats. Who do you ask?", a: ["The property manager or the owner", "The first resident you meet", "The caretaker of the building next door", "Nobody, it is public"], c: 0, why: "A shared garden is not attached to any tenant: you need the manager or the owner." },
      { q: "The field is farmed by a tenant farmer. Who do you see first?", a: ["The farmer, then the owner if necessary", "Only the owner", "The municipality", "The neighbour"], c: 0, why: "The farmer has the use of the land and knows the crops, drains and animals." },
      { q: "A landowner asks: \"How much will you pay me?\"", a: ["I note it, pass it on and promise nothing", "I offer an amount", "I say they will never get anything", "I change the subject"], c: 0, why: "No commitment: check with your managers and get back to the person." },
      { q: "Which image do you use to explain the method?", a: ["An ultrasound scan of the ground", "A borehole", "An earthquake", "A controlled explosion"], c: 0, why: "We send vibrations and listen to the echo." },
      { q: "When do you ask for written rather than verbal permission?", a: ["When you sense a possible complication", "Always", "Never", "Only in town"], c: 0, why: "Verbal is preferred; writing helps when a disagreement is possible later." },
      { q: "\"Do you guarantee there will be no cracks?\"", a: ["I explain the vibration measurements and the hotline, without guaranteeing", "I guarantee it, to get the permission", "I say it is not my problem", "I say cracks are normal"], c: 0, why: "Reassure without lying: explain the monitoring, do not promise." },
      { q: "When do you enter the visit in the APP?", a: ["Straight away, before leaving", "At the end of the month", "When the manager asks", "Only if it is an agreement"], c: 0, why: "A refusal or condition that is not entered sends a crew to the wrong place." }
    ]
  };

  /* ---------- 2. The APP and the cases ---------- */
  APP.MODULES.permit_app = {
    title: "Permit: the APP and practical cases", icon: "db", color: "#b4487a",
    intro: "A common language so that every crew knows where it can go, and how.",
    lessons: [
      { id: "pa-1", title: "Status and access: the common language", min: 6, html: `
        <p>Every parcel in the APP has a <b>status</b> (where are we?) and an <b>access</b> (what are we allowed to do there?).</p>
        <h4>The statuses</h4>
        <table class="tbl small">
          <tr><th>Stage</th><th>Status</th><th>Meaning</th></tr>
          <tr><td rowspan="3"><b>To start</b></td><td>${sw("#FF0D86")}To be started</td><td>not contacted yet</td></tr>
          <tr><td>${sw("#FF860D")}Unknown contact</td><td>contact person unknown, to be found</td></tr>
          <tr><td>${sw("#FF860D")}Notice left</td><td>nobody home: flyer and card left</td></tr>
          <tr><td rowspan="4"><b>In progress</b></td><td>${sw("#0DFFFF")}Work in progress</td><td>contact made, discussion under way</td></tr>
          <tr><td>${sw("#0DD7FF")}Restart contacts</td><td>to be contacted again</td></tr>
          <tr><td>${sw("#0D86FF")}Wait for answer</td><td>waiting for a reply</td></tr>
          <tr><td>${sw("#C20DFF")}Move points</td><td>points have to be moved</td></tr>
          <tr><td rowspan="3"><b>Final</b></td><td>${sw("#49FF0D")}Authorized</td><td>agreed</td></tr>
          <tr><td>${sw("#0DFF49")}Authorized under conditions</td><td>agreed <b>with conditions</b>, to be read before entering</td></tr>
          <tr><td>${sw("#FF0D0D")}Refusal</td><td>refused</td></tr>
          <tr><td rowspan="2"><b>Claims</b></td><td>${sw("#FF0DC2")}Negotiation</td><td>discussion under way</td></tr>
          <tr><td>${sw("#FF0D86")}Damage Claim</td><td>claim for damage</td></tr>
          <tr><td><b>Outside</b></td><td>${sw("#FFFFFF")}Not impacted</td><td>parcel not impacted</td></tr>
        </table>
        <h4>The accesses</h4>
        <table class="tbl small">
          <tr><th>Access</th><th>Allows you to</th></tr>
          <tr><td>${sw("#0DFF0D")}<b>Sources &amp; receivers</b></td><td>vibrate and lay out</td></tr>
          <tr><td>${sw("#FFFF0D")}<b>Receivers only</b></td><td>lay out sensors only</td></tr>
          <tr><td>${sw("#FF860D")}<b>Sources only</b></td><td>vibrate only</td></tr>
          <tr><td>${sw("#C20DFF")}<b>Transit only</b></td><td>pass through, without laying out or vibrating</td></tr>
          <tr><td>${sw("#FF0D0D")}<b>Access forbidden</b></td><td>nothing: NO GO</td></tr>
        </table>
        <div class="callout red"><b>Until the status is "Authorized" or "Authorized under conditions", access is forbidden.</b> "They seemed fine with it" is not a status.</div>` },

      { id: "pa-2", title: "Filling in a record properly", min: 5, html: `
        <h4>Fields not to forget</h4>
        <table class="tbl small">
          <tr><th>Field</th><th>Fill it in when…</th></tr>
          <tr><td><b>Needs key</b></td><td>a key, badge or code is needed to get in</td></tr>
          <tr><td><b>Needs scouting</b></td><td>access has to be checked on site</td></tr>
          <tr><td><b>Warn ahead</b></td><td>the person wants to be told before we come</td></tr>
          <tr><td><b>Vib parking</b></td><td>the vibrators can park there</td></tr>
          <tr><td><b>Priority</b></td><td>the parcel must be handled first</td></tr>
          <tr><td><b>Permit type</b></td><td>always: it is the form of the agreement (verbal, e-mail, PDF…)</td></tr>
        </table>
        <h4>A good comment</h4>
        <p>The crew reading it is on site, sometimes at night, and has never met the person. They must know <b>what to do</b> within three seconds.</p>
        <table class="tbl small">
          <tr><th>Avoid</th><th>Write</th></tr>
          <tr><td>"See with him"</td><td>"Message the farmer before layout and before pickup"</td></tr>
          <tr><td>"OK but careful"</td><td>"Sensors along the road only, not in the field"</td></tr>
          <tr><td>"Cows"</td><td>"Enclosure with cows: lollipop marker, no flag, close the gate"</td></tr>
          <tr><td>"Barrier"</td><td>"Metal bollard: spanner to undo the nut, put it back after passing"</td></tr>
        </table>
        <ul>
          <li>One instruction = one sentence. Most important first.</li>
          <li><b>Useful facts</b> only: never a judgement about the person.</li>
          <li>Contact details go in the contact record, not in group messages.</li>
        </ul>
        <div class="callout big"><b>The APP must be up to date every Friday.</b> During the week, enter things as you go.</div>` },

      { id: "pa-3", title: "Practical cases: the parcels", min: 7, html: `
        <p class="small muted">Diagrams: green = authorised, red = refused, white = not impacted, purple = passage only. Yellow dot = sensor, red dot = source.</p>
        <h4>"Refusal, but…"</h4>
        ${row([sch("refus", "Refused on both sides, but the points are on the public road.")])}
        <p>The refusal applies to <b>the parcel</b>, not to the public road beside it. Record the refusal, keep the points on public land, and warn the crews: no sensor, no foot and no U-turn on the red parcel.</p>
        <h4>Impacted or not?</h4>
        ${row([sch("limite", "Points very close to the boundary."), sch("passage", "No point on the left, but the access track crosses it.")])}
        <ul>
          <li><b>Point on the boundary</b>: a small shift can move it to another parcel. Check on site and inform the neighbour too.</li>
          <li><b>No point, but a way through</b>: the parcel is concerned. It needs at least "Transit only" access.</li>
        </ul>
        <h4>The large parcel</h4>
        ${row([sch("grande", "A single parcel, several crops, sometimes several farmers.")])}
        <p>One agreement can release many points, and one refusal can lose just as many: handle it <b>first</b>. Ask who farms each part, and what differs from one area to the next.</p>
        <h4>Simplify</h4>
        ${row([sch("regie", "Three neighbouring parcels, one property manager: a single appointment.")])}
        <p>Group by owner or property manager <b>before</b> ringing every bell. You save time, and the person is contacted only once.</p>
        <h4>Multiple owners</h4>
        <p>Some parcels have dozens of owners. Look for the <b>farmer</b> and the person who <b>represents</b> the others, and write in the record who gave permission.</p>` },

      { id: "pa-4", title: "Practical cases: go and see", min: 5, html: `
        <p>The map does not show everything. A <b>quick look</b> by day avoids a convoy stuck at night.</p>
        ${row([fig("img/permit_gabarit.jpg", "Bar open that day. Once closed, it limits the height to 2 m: who opens it for the convoy?"), fig("img/permit_arbre.jpg", "Track authorised, but blocked by a tree."), fig("img/permit_borne.jpg", "Removable bollard: which tool is needed?"), fig("img/permit_cadenas.jpg", "Padlocked barrier: who has the key?")])}
        <h4>What to look at on every visit</h4>
        <ul class="checklist">
          <li>Width, height and bends: can a Mark IV get through, and turn round?</li>
          <li>Barriers, bollards, chains, padlocks: key, tool, person to call</li>
          <li>State of the track: mud, tree, roadworks</li>
          <li>Bridges, weight limits, pipes, drains</li>
          <li>Animals, electric fences</li>
          <li>Possible places to park the trucks</li>
        </ul>
        <p>A <b>photo</b> and one clear sentence are enough. Check the tricky spots again <b>shortly before the convoy</b>: an access that was open in September may be closed in January.</p>
        <h4>"While you're here" requests</h4>
        <p>A neighbour stops you and gives an instruction: enter it <b>straight away</b> in the APP, with their name and parcel. A promise made at the roadside and never passed on becomes a complaint.</p>` }
    ],
    quiz: [
      { q: "Status \"Wait for answer\". Can the crew lay out?", a: ["No, access is still forbidden", "Yes, if nobody is there", "Yes, sensors only", "Yes, in the evening"], c: 0, why: "Only \"Authorized\" and \"Authorized under conditions\" open access." },
      { q: "The farmer lets the trucks pass, but no layout and no vibration. Which access?", a: ["Transit only", "Sources only", "Sources & receivers", "Receivers only"], c: 0, why: "Pass through, without laying out or vibrating." },
      { q: "When must the APP be up to date?", a: ["Every Friday", "Every month end", "At the start of production", "When you have time"], c: 0, why: "And enter things as you go during the week." },
      { q: "A field is refused, but the points are on the municipal road beside it:", a: ["Refusal on the field, the points on the road remain possible", "Delete every point in the village", "Plant in the field anyway", "Enter nothing"], c: 0, why: "The refusal concerns the parcel. Crews must not set foot on it." },
      { q: "Which comment really helps the field crew?", a: ["\"Message the farmer before layout\"", "\"See with him\"", "\"Careful\"", "\"Difficult man\""], c: 0, why: "A clear action, with no judgement about the person." },
      { q: "No point on a parcel, but the convoy has to cross it:", a: ["It is concerned: permission to pass is needed", "It is not impacted, drive through", "Only pass at night", "Ask the neighbour"], c: 0, why: "It needs at least \"Transit only\" access." },
      { img: "img/permit_gabarit.jpg", q: "Access is authorised and the bar is open on the day of your visit. What do you write down?", a: ["Height limited to 2 m if the bar is closed: find out who opens it on the night", "Nothing, the permission is enough", "Bar open, all good", "The vibrators fit underneath"], c: 0, why: "Open today, it may be closed on the night of the convoy. A vibrator does not fit under 2 m." },
      { img: "img/permit_borne.jpg", q: "This bollard closes the track. What information is useful?", a: ["The tool to undo the nut, and who allows it", "The colour of the bollard", "The height of the bollard", "None, drive round it"], c: 0, why: "The night crew must arrive with the right tool and the permission." }
    ]
  };

  /* ---------- 3. Layout, night, hotline ---------- */
  APP.MODULES.permit_terrain = {
    title: "Permit: layout, night convoy and hotline", icon: "phone", color: "#b4487a",
    intro: "Keep the promises made to landowners, open the way for the convoy and answer the public.",
    lessons: [
      { id: "pt-1", title: "During layout: the link with the crews", min: 4, html: `
        <h4>Three missions</h4>
        <ul>
          <li><b>Pass on</b>: landowners' instructions reach the crews, and the crews' remarks get back to the landowners.</li>
          <li><b>Anticipate</b>: follow the programme, warn in advance those who asked for it ("Warn ahead").</li>
          <li><b>Accompany</b>: be there when an appointment has been made.</li>
        </ul>
        <h4>Every day</h4>
        <ol class="steps">
          <li>Check where the crews are going <b>tomorrow</b>.</li>
          <li>Reread the records of the parcels concerned: conditions, keys, animals.</li>
          <li>Warn people in the agreed way.</li>
          <li>Give the team leaders the instructions of the day, <b>without waiting for them to look</b>.</li>
          <li>In the evening: update the APP with what has changed.</li>
        </ol>
        <h4>A crew calls you</h4>
        <ul>
          <li><b>The landowner objects</b>: the crew stops and leaves the parcel. You take over, and change the status if it is a refusal.</li>
          <li><b>Point moved</b>: check it has not ended up on the neighbour's land.</li>
          <li><b>Request to remove</b> a sensor or a flag: note it, tell the team leader, confirm to the person once it is done.</li>
        </ul>` },

      { id: "pt-2", title: "By day: preparing access for the night", min: 4, html: `
        <p>At 2 a.m., nobody will come and open a barrier. Everything is prepared <b>by day</b>.</p>
        <ul class="checklist">
          <li>Go back to the barriers and obstacles that were reported</li>
          <li>Get the keys and agree on who opens, and when</li>
          <li>Make the appointments for special cases</li>
          <li>Warn the people who asked for it</li>
          <li>Pass all of this on to the night crew</li>
        </ul>
        ${row([fig("img/permit_cadenas.jpg", "Padlock on a barrier: test the key by day, not in front of the convoy.")])}
        <h4>Handing over to the night</h4>
        <p>For each access: <b>where</b>, <b>how to open</b>, <b>who to call</b>, <b>how to leave the place</b>. A key is always labelled, and returned.</p>
        <div class="callout">A gate found closed is closed again. A track we used is left clean.</div>` },

      { id: "pt-3", title: "At night: accompanying the convoy", min: 5, html: `
        <p>The permit online is the <b>voice of the convoy</b>. While the drivers and traffic control work, they are the one who talks to residents.</p>
        ${row([fig("img/permit_convoi.jpg", "Night convoy next to a block of flats: residents can see and hear us.")])}
        <h4>Your job</h4>
        <ul>
          <li><b>Stay ahead</b>: barriers open before the trucks arrive.</li>
          <li><b>Go to people</b>, without waiting for them to approach the machines. Introduce yourself, explain, hand out a flyer.</li>
          <li><b>Keep onlookers out of the work area</b>.</li>
          <li>Speak quietly and keep an eye on the traffic.</li>
        </ul>
        <h4>Someone has been woken up and is angry</h4>
        <ol class="steps">
          <li>Hear them out.</li>
          <li>Apologise for the disturbance and explain what is going on.</li>
          <li>Say what you know: "the convoy moves from point to point". Do not guarantee a time.</li>
          <li>Give the flyer with the hotline, note the address and time.</li>
          <li>Tension rising? Step back, tell the <b>night supervisor</b>, and the police (117) if threatened.</li>
        </ol>
        <div class="callout red"><b>Your safety first</b>: class 3 high visibility, never between two trucks, never in a blind spot, never on the road without traffic control.</div>` },

      { id: "pt-4", title: "Hotline, complaints and damage", min: 5, html: `
        <div class="callout big">Public hotline: <b data-widget="hotline"></b></div>
        <h4>On the phone</h4>
        <ol class="steps">
          <li>Introduce yourself and let the person speak.</li>
          <li>Note <b>who, where, when, what</b>, and the number to call back.</li>
          <li>Repeat it in your own words to show you understood.</li>
          <li>Say what happens next: who calls back, and when.</li>
          <li>Pass it on, then <b>call back as promised</b>, even without a final answer.</li>
        </ol>
        <h4>Depending on the case</h4>
        <table class="tbl">
          <tr><th>Call</th><th>Next step</th></tr>
          <tr><td><b>Question</b> about the project</td><td>Answer simply, offer the flyer.</td></tr>
          <tr><td><b>Noise</b> at night</td><td>Note the place and time, tell the night supervisor.</td></tr>
          <tr><td><b>Crops, ruts</b></td><td>Visit with the farmer, photos, status "Damage Claim". The amount follows the scales, never an estimate on the phone.</td></tr>
          <tr><td><b>Building</b></td><td>Address, date and time, photos. Ask acquisition for the <b>position</b> and the <b>PPV value</b> before any answer.</td></tr>
          <tr><td><b>Sensor found</b></td><td>Ask them not to move it, note the place, tell the line crew.</td></tr>
          <tr><td><b>Immediate danger</b></td><td>Emergency numbers first, then night supervisor or manager.</td></tr>
        </table>
        <div class="callout"><b>Never admit liability or quote an amount.</b> Observe, document, pass it on.</div>
        <p>A journalist calls? No comment: note their details and pass them on to your manager.</p>` }
    ],
    quiz: [
      { q: "The landowner objects while the crew is laying out sensors:", a: ["The crew stops and leaves, the permitter takes over", "The crew finishes quickly", "The crew shows the APP and carries on", "The crew calls the police"], c: 0, why: "Never force it. The permitter talks and corrects the status if it is a refusal." },
      { q: "When do you test the key of a barrier?", a: ["By day, before the convoy passes", "When the trucks arrive", "Never, the owner is reliable", "After the convoy"], c: 0, why: "At night, nobody will come and open." },
      { q: "A resident woken up comes out angry. First reflex?", a: ["Hear them out", "Tell them to go back to bed", "Promise compensation", "Ignore them"], c: 0, why: "Listen, explain, give the flyer, take notes. Without promising." },
      { q: "A farmer calls about ruts and asks for an amount:", a: ["I arrange a visit with photos, without giving an amount", "I quote 500 francs", "I say it is the weather", "I hang up"], c: 0, why: "The amount follows the scales after an on-site assessment." },
      { q: "A call about a crack. What do you ask acquisition for?", a: ["The position, the date-time and the PPV value", "The driver's name", "The plan of the house", "Nothing"], c: 0, why: "The measurements let you answer with facts." },
      { q: "At night, onlookers approach the trucks:", a: ["I go to them and keep them out of the area", "I let them climb up to look", "I wait for them to leave", "I ask the driver to honk"], c: 0, why: "That is the permit online's role: welcome, explain and protect." },
      { q: "Who do you fill in \"Warn ahead\" for?", a: ["Those who want to be told before we come", "All refusals", "Cantonal roads", "Parcels with no points"], c: 0, why: "And really warn them: it is a promise made to the landowner." }
    ]
  };

  /* ---------- Group and assignment ---------- */
  APP.GROUPES.splice(1, 0, { id: "permit", label: "Permitting", color: "#b4487a" });
  APP.POSTES.forEach(function (p) {
    if (p.id !== "permit" && p.id !== "resp-permit") return;
    p.g = "permit";
    if (p.id === "permit") { p.label = "Permit (permitter)"; p.shift = "Day and night"; }
    var first = ["hse_route", "hse_vibro", "permit", "permit_visite", "permit_app", "permit_terrain"];
    p.modules = first.concat(p.modules.filter(function (m) { return first.indexOf(m) < 0; }));
  });
  if (APP.FR_LABELS) {
    var F = APP.FR_LABELS.modules;
    F.permit_visite = "Permit : la visite et le dialogue";
    F.permit_app = "Permit : l'APP et les cas pratiques";
    F.permit_terrain = "Permit : pose, convoi de nuit et hotline";
    APP.FR_LABELS.postes.permit = "Permit (permitteur)";
  }
})();
