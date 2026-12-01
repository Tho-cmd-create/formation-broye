/* ============================================================
   Modules du TRONC COMMUN (tous les postes)
   Structure : { id, title, icon, color, intro, lessons:[{id,title,min,html}], quiz:[{q,a:[],c,why}] }
   c = index de la bonne réponse (0 = première)
   ============================================================ */
window.APP = window.APP || {};
APP.MODULES = APP.MODULES || {};

APP.MODULES.projet = {
  title: "Le projet BROYE 3D", icon: "globe", color: "#2f8f83",
  intro: "Pourquoi on est là, pour qui, où, et avec quels partenaires.",
  lessons: [
    { id: "projet-1", title: "Objectif et zone d'étude", min: 5, html: `
      <p>BROYE 3D est une <b>campagne de sismique réflexion 3D</b> menée pendant l'hiver 2026-2027 dans la région de <b>Payerne-Avenches</b>, pour le compte de <b>Swiss Geo Energy SA (SGE)</b>. Le but est d'obtenir une image en trois dimensions du sous-sol profond.</p>
      <h4>La zone</h4>
      <ul>
        <li>Entre <b>Avenches, Payerne, Estavayer-le-Lac, Morat et Moudon</b>, à cheval sur les cantons de <b>Vaud, Fribourg</b> (et une frange de Berne) : <b>68 communes</b>.</li>
        <li>Deux plans d'eau : le <b>lac de Morat</b> et la rive sud du <b>lac de Neuchâtel</b>.</li>
        <li>Emprise d'environ <b>500 km²</b>, altitude de 429 m (rives) à 826 m.</li>
        <li>Zone surtout agricole avec de nombreuses forêts : <b>≈ 26 % des récepteurs</b> et <b>≈ 20 % des points vibrés</b> sont en forêt.</li>
        <li>Traversée par l'<b>autoroute A1</b>, la route principale Lausanne-Berne et plusieurs <b>lignes CFF</b>.</li>
      </ul>
      <div class="callout">Le projet est visible : des milliers de riverains vont voir nos capteurs, nos flags et nos camions la nuit. <b>Chaque membre de l'équipe représente le projet.</b></div>` },
    { id: "projet-2", title: "Qui fait quoi : client et sous-traitants", min: 4, html: `
      <table class="tbl">
        <tr><th>Acteur</th><th>Rôle</th></tr>
        <tr><td><b>SGE</b></td><td>Client. Son représentant terrain (<b>Bird Dog</b>) valide la production de chaque jour.</td></tr>
        <tr><td><b>GTGI</b></td><td>Gestion du projet, bureaux d'Yverdon-les-Bains, coordination de tous les départements.</td></tr>
        <tr><td><b>Geo2X</b></td><td>Personnel clé, permittage, véhicules, GPS, 12 000 nodes.</td></tr>
        <tr><td><b>GTGI SASU</b></td><td>Camions vibrateurs, chauffeurs et mécaniciens.</td></tr>
        <tr><td><b>RealtimeSeismic (RTS)</b></td><td>Data QC et processing (dont fast-track).</td></tr>
        <tr><td><b>Stryde</b></td><td>Location de 14 000 capteurs et des fours de harvest / charge.</td></tr>
        <tr><td><b>S3</b></td><td>Location de 21 000 capteurs, acquisition lacustre (airgun, hydrophones).</td></tr>
        <tr><td><b>ProSec</b></td><td>Traffic control.</td></tr>
      </table>` },
    { id: "projet-3", title: "Les chiffres à retenir", min: 4, html: `
      <h4>Terrestre</h4>
      <ul>
        <li><b>Tirs vibro</b> : ≈ 32 000 VP, interligne <b>350 m</b>, intertir <b>40 m</b>, 3 flottes de 2 Mark IV.</li>
        <li><b>Capteurs</b> : ≈ 72 000 stations, interligne <b>190 m</b>, intertrace <b>20 m</b>.</li>
      </ul>
      <h4>Lacustre</h4>
      <ul>
        <li><b>Airgun</b> : 10 161 tirs (Morat 6 138, Neuchâtel 4 023), interligne 180 m, intertir 10 m.</li>
        <li><b>Hydrophones</b> : 1 296 (Morat 710, Neuchâtel 586), interligne 280 m, intertrace 60 m.</li>
      </ul>
      <h4>Production</h4>
      <ul>
        <li>Jusqu'à <b>320 VP par flotte et par nuit</b>, soit 960 VP/nuit en mode normal.</li>
        <li>Environ <b>70 à 75 % des VP en ISS</b> (flottes à plus de 3 km).</li>
        <li>Au pic, plus de <b>44 000 capteurs au sol</b> et ≈ <b>105 personnes</b> (70 de jour, 35 de nuit).</li>
      </ul>` }
  ],
  quiz: [
    { q: "Pour quel client la campagne est-elle réalisée ?", a: ["Swiss Geo Energy SA (SGE)", "Les CFF", "L'OFROU", "Le canton de Vaud"], c: 0, why: "Le client est Swiss Geo Energy SA (SGE)." },
    { q: "Qui valide la production de chaque jour côté client ?", a: ["Le Bird Dog", "Le vibpusher", "L'observer", "Le permitteur"], c: 0, why: "Le Bird Dog est le représentant terrain du client." },
    { q: "Quelle part des récepteurs terrestres est située en forêt ?", a: ["Environ 26 %", "Environ 5 %", "Environ 50 %", "Environ 75 %"], c: 0, why: "≈ 26 % des récepteurs et ≈ 20 % des VP sont en forêt." },
    { q: "Quels sont les deux lacs du projet ?", a: ["Morat et Neuchâtel", "Léman et Neuchâtel", "Morat et Bienne", "Gruyère et Morat"], c: 0, why: "Lac de Morat et rive sud du lac de Neuchâtel." },
    { q: "Quel sous-traitant fournit les camions vibrateurs ?", a: ["GTGI SASU", "S3", "Stryde", "RealtimeSeismic"], c: 0, why: "GTGI SASU : vibrateurs, chauffeurs et mécaniciens." },
    { q: "Quel est l'intertir (distance entre deux VP sur une ligne) ?", a: ["40 m", "20 m", "190 m", "350 m"], c: 0, why: "40 m entre VP ; 350 m entre lignes source." },
    { q: "Quelle est l'intertrace des capteurs terrestres ?", a: ["20 m", "40 m", "60 m", "190 m"], c: 0, why: "20 m entre capteurs, 190 m entre lignes récepteurs." },
    { q: "Combien de VP au maximum par flotte et par nuit ?", a: ["320", "100", "960", "1 000"], c: 0, why: "320 par flotte, donc 960 pour les 3 flottes." }
  ]
};

APP.MODULES.sismique = {
  title: "Comprendre la sismique 3D", icon: "wave", color: "#3b82c4",
  intro: "Les bases pour comprendre à quoi sert votre travail, même si vous n'êtes pas géophysicien.",
  lessons: [
    { id: "sis-1", title: "Le principe", min: 4, html: `
      <p>Une <b>source</b> (vibrateur sur terre, canon à air sur les lacs) envoie des ondes dans le sol. Elles se <b>réfléchissent</b> sur les couches géologiques et reviennent en surface où des milliers de <b>récepteurs</b> les enregistrent.</p>
      <div class="schema">
        <svg viewBox="0 0 600 190" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="60" width="600" height="130" fill="#e8eef0"/>
          <path d="M0 130 C150 110 300 150 600 120" stroke="#8aa3ad" stroke-width="3" fill="none"/>
          <path d="M0 170 C200 160 400 180 600 165" stroke="#8aa3ad" stroke-width="3" fill="none"/>
          <rect x="270" y="38" width="44" height="22" rx="3" fill="#e8862a"/><text x="292" y="30" font-size="12" text-anchor="middle" fill="#333">Vibrateur</text>
          <g stroke="#e8862a" stroke-width="2" stroke-dasharray="5 4" fill="none">
            <path d="M292 60 L170 126 L80 60"/><path d="M292 60 L420 132 L520 60"/><path d="M292 60 L240 166 L190 60"/>
          </g>
          <g fill="#3b82c4">${[40,80,120,160,190,230,370,410,450,490,520,560].map(function(x){return '<rect x="'+(x-4)+'" y="52" width="8" height="10" rx="2"/>';}).join("")}</g>
          <text x="80" y="45" font-size="12" text-anchor="middle" fill="#3b82c4">Capteurs</text>
          <text x="590" y="125" font-size="11" text-anchor="end" fill="#567">réflecteur</text>
        </svg>
      </div>
      <p>En 3D, les lignes de capteurs et les lignes de tirs se croisent pour couvrir toute une surface. Ici, les lignes <b>récepteurs</b> sont orientées <b>NO-SE</b> et les lignes <b>sources</b> <b>SO-NE</b>.</p>
      <p>Les capteurs (<b>nodes Stryde</b>) n'ont pas de câble : ils enregistrent <b>en continu 24 h/24</b>. Les données de chaque tir sont ensuite découpées grâce à l'heure GPS exacte du tir (<b>timebreak</b>). D'où l'importance de positions et d'horaires justes.</p>` },
    { id: "sis-2", title: "Roll-along et spread actif", min: 4, html: `
      <p>Le dispositif <b>avance avec la production</b> (roll-along) : on pose devant les flottes, on tire, puis on ramasse derrière pour reposer plus loin.</p>
      <div class="callout"><b>Règle des 5 km :</b> un VP n'est tiré que si <b>tous les capteurs à moins de 5 km</b> sont posés. Un capteur n'est ramassé que lorsque <b>tous les tirs à moins de 5 km</b> sont faits.</div>
      <p>Conséquences pour vous :</p>
      <ul>
        <li>Un retard de pose bloque les tirs de la nuit suivante.</li>
        <li>Un capteur ramassé trop tôt crée un trou dans les données.</li>
        <li>Un capteur mal assigné ou mal positionné rend sa trace inutilisable.</li>
      </ul>
      <p>La production avance par <b>zones hebdomadaires</b>, du <b>lac de Morat (nord-est) vers le sud-ouest</b>. Chaque flotte a sa propre zone.</p>` },
    { id: "sis-3", title: "Numérotation et codes des points", min: 5, html: `
      <h4>Lignes et stations</h4>
      <ul>
        <li><b>Récepteurs</b> : lignes 5010 à 5991, stations 1086 à 2066.</li>
        <li><b>Sources</b> : lignes 1102 à 2046, stations 5005 à 5996.</li>
        <li><b>Basse fréquence</b> : numéro de la ligne normale <b>+ 2000</b> (3222 à 3602), une station sur trois (120 m).</li>
      </ul>
      <h4>UID</h4>
      <p>Chaque station a un identifiant unique à <b>8 chiffres</b> : la ligne suivie de la station. Exemple : ligne 5010, station 1361 → <b>50101361</b>.</p>
      <h4>Codes</h4>
      <ul>
        <li><b>G1</b> : géophone valide.</li>
        <li><b>V1 à V8</b> : codes de tir vibro (force, nombre de vibrateurs, stacks) ; <b>V9</b> : basse fréquence ; <b>A1</b> : airgun.</li>
        <li><b>K…</b> : point annulé (skip). Pour les géophones : K1 preplot, K2 permitting, K3 survey, K4 layout, <b>K5 impact / vol</b>, K6 QC.</li>
      </ul>
      <h4>Couleurs du marquage</h4>
      <p><span class="tag blue">Bleu</span> = récepteurs &nbsp; <span class="tag pink">Rouge</span> = sources (spray et flags). Parcelle avec animaux : <b>sucette</b> en plastique dur.</p>` }
  ],
  quiz: [
    { q: "Les nodes Stryde enregistrent :", a: ["En continu, 24 h/24", "Uniquement quand un câble les relie", "Seulement à l'heure des tirs, sur commande radio", "Une fois par jour"], c: 0, why: "Ils enregistrent en continu ; les tirs sont extraits avec les timebreaks." },
    { q: "Un VP peut être tiré quand…", a: ["tous les capteurs à moins de 5 km sont posés", "au moins la moitié des capteurs sont posés", "la ligne de capteurs la plus proche est posée", "le vibpusher le décide"], c: 0, why: "Règle du spread actif de 5 km." },
    { q: "Quel est l'UID de la station 1361 de la ligne 5010 ?", a: ["50101361", "13615010", "6371", "5010-1361-G1"], c: 0, why: "Ligne puis station : 5010 1361." },
    { q: "Quelle couleur de flag pour une source ?", a: ["Rouge", "Bleu", "Jaune", "Blanc"], c: 0, why: "Bleu = récepteurs, rouge = sources." },
    { q: "Que signifie le code K5 sur un géophone ?", a: ["Skip impact / vol", "Skip permitting", "Géophone valide", "Point basse fréquence"], c: 0, why: "K5 = impact / vol, après une deuxième disparition par exemple." },
    { q: "Dans quel sens progresse la production ?", a: ["Du lac de Morat vers le sud-ouest", "Du sud-ouest vers Morat", "D'ouest en est le long du lac de Neuchâtel", "Au hasard selon la météo"], c: 0, why: "Morat est traité en premier pour libérer les hydrophones." },
    { q: "Les lignes de numéro 3222 à 3602 sont…", a: ["les lignes basse fréquence", "des lignes récepteurs", "les lignes des lacs", "des lignes annulées"], c: 0, why: "Ligne normale + 2000, une station sur trois." }
  ]
};

APP.MODULES.planning = {
  title: "Planning & organisation", icon: "calendar", color: "#7a6fbf",
  intro: "Les grandes dates, les horaires, la journée type et qui travaille avec qui.",
  lessons: [
    { id: "plan-1", title: "Les grandes phases", min: 5, html: `
      <p class="muted">Planning prévisionnel au <b>30/11/2026</b>, susceptible d'évoluer (météo, avancement réel).</p>
      <h4>Qui travaille quand</h4><div data-widget="gantt"></div><h4>Les grandes étapes</h4><div data-widget="frise"></div>
      <p>Les équipes travaillent <b>6 jours sur 7</b> : du lundi au samedi pour les équipes de jour, du dimanche soir au samedi matin pour les équipes de nuit (<b>pas de production la nuit du samedi au dimanche</b>).</p>` },
    { id: "plan-2", title: "Horaires et journée type", min: 5, html: `
      <h4>Équipes de jour</h4>
      <p><b>7h30 – 17h30</b>, une heure de pause incluse. Départ et retour à la <b>base de Payerne</b>.</p>
      <h4>Équipes de nuit</h4>
      <table class="tbl">
        <tr><td><b>20h15</b></td><td>Toolbox meeting des équipes de tir</td></tr>
        <tr><td>20h30</td><td>Départ de la base</td></tr>
        <tr><td><b>21h00</b></td><td>Début des tirs (23h la nuit du dimanche au lundi)</td></tr>
        <tr><td>6h00</td><td>Fin des tirs</td></tr>
        <tr><td>6h15</td><td>Camions stationnés, départ des équipes</td></tr>
      </table>
      <h4>Le cycle d'une journée d'acquisition</h4>
      <table class="tbl">
        <tr><td>6h</td><td>Envoi de la production de la nuit au client</td></tr>
        <tr><td>12h</td><td>QC source envoyé à SGE</td></tr>
        <tr><td>13h</td><td>DPR + vibpaths provisoires envoyés à SGE</td></tr>
        <tr><td><b>14h</b></td><td>Réunion opérationnelle : bilan de la nuit, prévision de la nuit à venir</td></tr>
        <tr><td>17h</td><td>Fin des modifications du client</td></tr>
        <tr><td>19h</td><td>Modifications intégrées aux vibpaths</td></tr>
        <tr><td>19h30</td><td>Heure limite d'envoi des vibpaths aux équipes</td></tr>
      </table>` },
    { id: "plan-3", title: "Les équipes et le workflow", min: 5, html: `
      <h4>Effectifs prévus</h4>
      <ul>
        <li><b>Topographie</b> : 6 personnes en novembre, puis 1 topographe par équipe de pose.</li>
        <li><b>Line crew</b> : 5 équipes de 4 en décembre, 7 en janvier, <b>10 équipes</b> pendant la production.</li>
        <li><b>Crew pickup / relayout</b> : 9 ; <b>line checkers</b> : 8 ; <b>search & rescue</b> : 2 ; <b>noise monitoring</b> : 2.</li>
        <li><b>Vibro</b> : 3 flottes (21 personnes) + équipe de réserve (5), chef de nuit, observer, mécaniciens, vibtechs.</li>
        <li><b>Office</b> : party chief, party managers, SIG, permittage, QC, HSE, logistique, data.</li>
      </ul>
      <h4>Comment circule l'information</h4>
      <div class="flow">
        <span>Permittage</span><i>→</i><span>Preplot / SIG</span><i>→</i><span>Topographie</span><i>→</i><span>QC</span>
      </div>
      <div class="flow">
        <span>Nodes (pose, scans)</span><i>→</i><span>QC</span><i>←</i><span>Vibro (retours, timebreaks, PPV)</span>
      </div>
      <p>Le QC vérifie la cohérence entre départements et produit les éléments pour extraire les tirs (SPS, timebreaks). Le <b>chef de projet</b> coordonne pour que chacun ait ce qu'il faut à temps.</p>
      <div class="callout">Les données ne passent d'un département à l'autre <b>que par les responsables de département</b>, et chaque livraison est annoncée (oral, mail).</div>` },
    { id: "plan-4", title: "Bases et logistique", min: 3, html: `
      <ul>
        <li><b>Bureaux et salle de réunion</b> : GTGI à <b>Yverdon-les-Bains</b>. 8 NESTs y rechargent et déchargent jusqu'à 3 600 capteurs par jour.</li>
        <li><b>Base logistique</b> : <b>Payerne</b> (départ / retour des équipes, stockage et téléchargement des capteurs).</li>
        <li><b>Bases lacustres</b> : Estavayer-le-Lac (Neuchâtel) et Vully-les-Lacs (Morat).</li>
        <li><b>Vibrateurs</b> : stationnés sur des parkings prédéfinis selon le programme de tir.</li>
        <li><b>Logement</b> : prévu dans la zone pour le personnel de nuit ; hôtels pour certains externes et sous-traitants.</li>
      </ul>
      <div data-widget="carte"></div>` }
  ],
  quiz: [
    { q: "À quelle date démarre la production ?", a: ["18 janvier 2027", "4 janvier 2027", "2 novembre 2026", "1er février 2027"], c: 0, why: "Production à partir du 18/01/2027." },
    { q: "Quelle nuit n'y a-t-il pas de production ?", a: ["Du samedi au dimanche", "Du dimanche au lundi", "Du vendredi au samedi", "Aucune, on tire 7 nuits sur 7"], c: 0, why: "Nuit du samedi off ; la nuit du dimanche commence à 23h." },
    { q: "À quelle heure a lieu le toolbox des équipes de tir ?", a: ["20h15", "21h00", "19h30", "18h00"], c: 0, why: "20h15 toolbox, 20h30 départ, 21h tirs." },
    { q: "Horaires des équipes de jour ?", a: ["7h30 – 17h30 avec 1 h de pause", "6h – 14h", "8h – 20h", "9h – 17h sans pause"], c: 0, why: "7h30-17h30, départ et retour à la base de Payerne." },
    { q: "Où est la base logistique des équipes de terrain ?", a: ["Payerne", "Yverdon-les-Bains", "Morat", "Moudon"], c: 0, why: "Payerne ; les bureaux sont à Yverdon." },
    { q: "Quand a lieu la réunion opérationnelle quotidienne ?", a: ["14h", "6h", "20h15", "12h"], c: 0, why: "14h : bilan de la nuit et prévision de la suivante." },
    { q: "Qui transmet les données d'un département à un autre ?", a: ["Uniquement les responsables de département", "N'importe quel membre de l'équipe", "Le client", "Le logisticien"], c: 0, why: "Règle de gestion documentaire du projet." },
    { q: "Combien d'équipes line crew pendant la production ?", a: ["10", "5", "7", "3"], c: 0, why: "5 en décembre, 7 en janvier, 10 en production." }
  ]
};

APP.MODULES.securite = {
  title: "Sécurité (HSSE) : les fondamentaux", icon: "shield", color: "#d64545",
  intro: "Les règles qui s'appliquent à tout le monde, de jour comme de nuit.",
  lessons: [
    { id: "sec-1", title: "Induction, EPI et urgences", min: 4, html: `
      <p>Chaque personne suit une <b>induction</b> à sa mobilisation : objectifs, zone, règles de sécurité et qualité, <b>MEDEVAC</b>, planning, canaux de communication, organisation quotidienne, et les risques, procédures et EPI de son poste.</p>
      <h4>EPI</h4>
      <ul>
        <li><b>Fournis</b> : vêtements haute visibilité, gants, protections auditives, lampes frontales (nuit).</li>
        <li><b>Non fournis</b> : chaussures de sécurité ou de marche — à apporter.</li>
        <li><b>Trottinette électrique</b> : casque et gilet réfléchissant obligatoires, quel que soit le trajet.</li>
      </ul>
      <h4>Numéros d'urgence (Suisse)</h4>
      <div data-widget="urgences"></div>
      <div class="callout">En cas d'incident, d'accident ou de presque-accident : <b>sécuriser, alerter, puis prévenir son chef et le HSE</b> (hse-broye@gtgi.ch). Toute anomalie est remontée, même sans conséquence.</div>` },
    { id: "sec-2", title: "Travailler en bord de route", min: 4, html: `
      <p>C'est le risque principal du projet : capteurs, topographie et vibrateurs travaillent souvent au bord des routes.</p>
      <ul>
        <li>La zone d'intervention est <b>délimitée</b> : au minimum un panneau <b>en amont</b> et un <b>en aval</b>, du côté du sens de circulation.</li>
        <li><b>Hors localité</b> : ajouter des panneaux de limitation à <b>60 km/h</b>.</li>
        <li>On se déplace <b>à pied sur la banquette herbeuse</b>.</li>
        <li><b>Pantalon et gilet réfléchissants</b> le long des routes ; classe 3 la nuit.</li>
      </ul>
      <div data-widget="signalisation"></div>` },
    { id: "sec-3", title: "Forêt, hiver et nuit", min: 4, html: `
      <h4>Forêt</h4>
      <ul>
        <li><b>Période de chasse</b> : haute visibilité, se renseigner sur les battues, se faire voir.</li>
        <li><b>Chantiers de bûcheronnage</b> : ne jamais y entrer.</li>
        <li><b>Pentes</b> : de 30° à 35°, personnel expérimenté avec corde en main courante et casque ; <b>au-delà de 35°, on ne traverse pas</b> (détour ou skip).</li>
        <li><b>Tiques</b> : contrôle le soir.</li>
      </ul>
      <h4>Hiver</h4>
      <ul>
        <li>19 à 21 jours de gel par mois de décembre à février, <b>−5 à −10 °C</b> possibles la nuit.</li>
        <li>Routes verglacées, champs détrempés (ornières), <b>brouillard</b> fréquent sur le Plateau.</li>
        <li>Jours courts : ≈ 8h30 de jour au solstice (coucher vers 16h45). <b>Sortir de forêt avant la nuit.</b></li>
      </ul>
      <h4>Vibrateurs</h4>
      <p>Un vibrateur Mark IV pèse plusieurs dizaines de tonnes et manœuvre souvent en marche arrière. <b>Personne ne s'approche d'un vibrateur sans y être autorisé</b>, et tout le monde veille à ce que les tiers restent hors de la zone dangereuse.</p>` },
    { id: "sec-4", title: "Sites sensibles et environnement", min: 3, html: `
      <ul>
        <li><b>Captages d'eau</b> : aucun VP dans les zones de protection S1.</li>
        <li><b>OFROU</b> : aucun VP à moins de 10 m des infrastructures autoroutières.</li>
        <li><b>CFF</b> : plans fournis, consignes spécifiques près des voies.</li>
        <li><b>Aérodrome de Payerne</b> et <b>réserve de la Grande Cariçaie</b> : accès sur <b>autorisation nominative</b> uniquement.</li>
        <li>Sites archéologiques, bâtiments classés, marais, sites à batraciens, corridors à faune : contraintes déjà intégrées au preplot.</li>
      </ul>
      <div class="callout">Toujours respecter le permittage : <b>zones NO GO, refus, consignes d'accès</b>. En cas de doute, on ne rentre pas et on appelle.</div>` }
  ],
  quiz: [
    { q: "Quel EPI n'est PAS fourni par le projet ?", a: ["Les chaussures de sécurité ou de marche", "Le gilet haute visibilité", "Les gants", "La lampe frontale de nuit"], c: 0, why: "Les chaussures sont à apporter." },
    { q: "En bord de route, la zone de travail doit être signalée…", a: ["par un panneau en amont et un en aval, côté sens de circulation", "seulement par le gilet haute visibilité", "par un seul panneau devant le véhicule", "uniquement de nuit"], c: 0, why: "Amont + aval, et 60 km/h hors localité." },
    { q: "Hors localité, on ajoute des panneaux de limitation à :", a: ["60 km/h", "30 km/h", "80 km/h", "50 km/h"], c: 0, why: "Limitation à 60 km/h." },
    { q: "Une pente de 38° sur le tracé d'une ligne :", a: ["On ne la traverse pas : détour ou skip", "On la traverse avec une corde", "On la traverse si le sol est sec", "On la traverse seul et vite"], c: 0, why: "Au-delà de 35°, interdit." },
    { q: "Vous voyez un chantier de bûcheronnage sur votre itinéraire :", a: ["Je n'y entre jamais et je contourne", "Je passe vite", "Je passe si je porte un casque", "Je demande aux bûcherons d'arrêter"], c: 0, why: "Ne jamais entrer dans un chantier forestier." },
    { q: "Numéro de l'ambulance en Suisse ?", a: ["144", "117", "118", "15"], c: 0, why: "144 ambulance, 117 police, 118 pompiers, 1414 Rega." },
    { q: "Déplacement en trottinette électrique :", a: ["Casque et gilet réfléchissant obligatoires", "Casque seulement sur route", "Rien d'obligatoire pour moins de 5 minutes", "Interdit sur le projet"], c: 0, why: "Obligatoires quel que soit le trajet." },
    { q: "L'accès à l'aérodrome de Payerne :", a: ["Sur autorisation nominative uniquement", "Libre pour les véhicules GTGI", "Interdit pendant tout le projet", "Libre la nuit"], c: 0, why: "Autorisations d'accès nominatives." }
  ]
};

APP.MODULES.communication = {
  title: "Communication & règles de vie", icon: "chat", color: "#e8862a",
  intro: "À qui écrire, comment parler aux riverains, comment saisir ses heures et nommer ses fichiers.",
  lessons: [
    { id: "com-1", title: "Canaux d'échange", min: 3, html: `
      <p>Des <b>adresses mail par rôle</b> sont en place : toute communication (hors contractuelle) passe par elles.</p>
      <div data-widget="contacts"></div>
      <ul>
        <li>Sur le terrain : <b>radios UHF</b> et <b>téléphones</b> pour communiquer dans l'équipe, entre équipes et avec le responsable.</li>
        <li>Suivi des tâches : <b>Teams &gt; Planner</b>.</li>
      </ul>` },
    { id: "com-2", title: "Riverains et public", min: 4, html: `
      <p>Vous allez être abordé : propriétaires, agriculteurs, curieux, personnes réveillées la nuit…</p>
      <ul>
        <li>Rester <b>poli et calme</b>, expliquer simplement : « étude du sous-sol, capteurs temporaires, tout sera retiré ».</li>
        <li><b>Ne pas débattre, ne rien promettre</b> (dédommagement, déplacement de point) : orienter vers la <b>hotline</b> ou le permitteur de la zone.</li>
        <li>Respecter les consignes des propriétaires transmises par le permittage (portails, cultures, animaux).</li>
        <li>Une demande de retrait de capteur ou de flag ? Noter, prévenir son chef et le permitteur.</li>
      </ul>
      <div class="callout big">Hotline publique du projet : <b data-widget="hotline"></b></div>` },
    { id: "com-3", title: "Heures, fichiers et données", min: 3, html: `
      <h4>Clockify</h4>
      <p>Toutes les heures sont saisies sur le projet <b>124030-SGE-Broye</b> (le projet 26001 est réservé à l'activité permittage).</p>
      <h4>Nommage des fichiers</h4>
      <p><code>124030_SECTEUR_contenu_AAAAMMJJ.ext</code><br>Ex. : <code>124030_TOPO_implantation-set2_20261111.csv</code></p>
      <h4>Données et confidentialité</h4>
      <ul>
        <li>Toutes les données brutes sont conservées ; seules les données validées passent dans les fichiers finaux.</li>
        <li>Les données du projet (preplot, permittage, coordonnées des propriétaires) ne sortent pas du projet : pas de partage hors des canaux prévus.</li>
      </ul>` }
  ],
  quiz: [
    { q: "Un riverain mécontent vous demande un dédommagement :", a: ["Je reste calme et je l'oriente vers la hotline / le permitteur", "Je lui promets un dédommagement", "Je lui donne mon numéro personnel", "Je l'ignore"], c: 0, why: "Ne rien promettre, orienter vers le permittage." },
    { q: "Sur quel projet Clockify saisir ses heures ?", a: ["124030-SGE-Broye", "26001-SGE-BroyePermittage pour tout le monde", "Un projet par jour", "Aucun"], c: 0, why: "26001 est réservé au permittage." },
    { q: "Quel nom de fichier respecte la règle ?", a: ["124030_TOPO_implantation-set2_20261111.csv", "topo final v2.csv", "20261111-topo.csv", "BROYE_topo.csv"], c: 0, why: "Projet_SECTEUR_contenu_date." },
    { q: "Adresse pour une question de sécurité ?", a: ["hse-broye@gtgi.ch", "admin-broye@gtgi.ch", "gis-broye@gtgi.ch", "permit-broye@gtgi.ch"], c: 0, why: "Une adresse par rôle." },
    { q: "Un propriétaire demande qu'on retire un flag de sa parcelle :", a: ["Je note, je préviens mon chef et le permitteur", "Je refuse", "Je le retire et je n'en parle à personne", "Je lui dis d'appeler le client"], c: 0, why: "Toute demande passe par le permittage." },
    { q: "Où suit-on les tâches du projet ?", a: ["Teams > Planner", "WhatsApp uniquement", "Sur papier", "Clockify"], c: 0, why: "Planner, suivi par le management." }
  ]
};
