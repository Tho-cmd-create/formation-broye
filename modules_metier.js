/* ============================================================
   Modules MÉTIER (selon le poste)
   ============================================================ */
window.APP = window.APP || {};
APP.MODULES = APP.MODULES || {};

/* ---------------- TOPOGRAPHIE (d'après la fiche « Les règles du terrain » du 05/11/2026 et le PEP) ---------------- */
APP.MODULES.topo = {
  title: "Topographie", icon: "target", color: "#3b82c4",
  intro: "Les règles du terrain de la fiche topo : implanter juste, marquer clair, ne jamais mettre un point là où le vibro ne passe pas.",
  doc: [{ t: "Fiche « Les règles du terrain » (FR)", f: "docs/124030_BROYE_Regles_topo.pdf" }, { t: "Survey field rules (EN)", f: "docs/124030_BROYE_Survey_rules_EN.pdf" }],
  lessons: [
    { id: "topo-1", title: "La mission et l'organisation", min: 4, html: `
      <p>Du <b>02.11 au 04.12.2026</b>, implantation de <b>tous les points situés en forêt</b> : 25 274 points (18 709 récepteurs, 6 565 sources). Sous couvert, le GNSS est lent et peu précis : les points implantés à l'avance permettent au line crew de <b>poser vite</b> de décembre à février.</p>
      <ul>
        <li><b>Hors forêt</b> : pas d'implantation, la position est relevée lors de la pose par le topographe de l'équipe line crew.</li>
        <li>Ordre de passage = date à laquelle le point sera nécessaire (priorité : récepteurs en forêt posés dès le 07.12, secteur Morat-Avenches). Rythme moyen ≈ <b>150 points par topographe et par jour</b>.</li>
        <li>6 topographes travaillant <b>chacun seul</b>, 2 assistants-chauffeurs, un chef de département et un <b>QC topographique</b>.</li>
        <li>Corrections <b>RTK par réseau GSM</b> sur la majorité de la zone ; base-rover radio ailleurs (rover à 5 km maximum de la base).</li>
      </ul>
      <div class="callout red"><b>RED ZONES = refus de permittage.</b> Aucun point dans une zone rouge. Pour traverser une parcelle rouge, à pied ou en voiture : <b>demander d'abord aux permits</b>. Les zones NO GO sont visibles sur la carte de l'appli.</div>` },
    { id: "topo-2", title: "Ton matériel et tes fichiers", min: 4, html: `
      <h4>1 · Ton matériel, ta responsabilité</h4>
      <ul>
        <li><b>Mise en charge chaque soir</b> : GNSS, carnet, téléphone, radio.</li>
        <li><b>Envoi des données chaque soir, sans exception.</b></li>
        <li><b>Contrôle du GNSS sur un point connu chaque matin</b> (le 1er jour : un point commun à tous les instruments).</li>
        <li>Panne ou casse : <b>prévenir le chef tout de suite</b>.</li>
      </ul>
      <h4>2 · Nom des fichiers</h4>
      <div class="fname"><span class="a">GNSS</span>_<span class="b">XY</span>_<span class="c">AAAAMMJJ</span></div>
      <ul>
        <li><b>GNSS</b> = modèle + identifiant de ton instrument (Trimble : une lettre, Emlid : un numéro).</li>
        <li><b>XY</b> = tes initiales · <b>AAAAMMJJ</b> = date du jour.</li>
        <li>Exemples : <code>R12D_TF_20261105</code> · <code>Emlid1_TF_20261105</code></li>
      </ul>
      <p>Au bureau, les fichiers bruts sont rangés dans <code>20-TOPO &gt; Raw &gt; AAAAMMJJ &gt; instrument</code>. Toutes les données brutes sont conservées.</p>` },
    { id: "topo-3", title: "Reconnaître et marquer un point", min: 4, html: `
      <h4>3 · Reconnaître un point par son numéro (UID)</h4>
      <div class="ptypes">
        <div class="pt rcv"><b>5·······</b><span>Receiver</span><small>À implanter</small></div>
        <div class="pt src"><b>1······· 2·······</b><span>Source</span><small>À implanter</small></div>
        <div class="pt bf"><b><s>3·······</s></b><span>Source BF : pas de topo</span><small>Superposée sur une source 1······· ou 2······· déjà implantée</small></div>
      </div>
      <h4>4 · Marquage</h4>
      <div class="ptypes">
        <div class="pt rcv"><b>⚑ BLEU</b><span>Receiver</span><small>petit flag bleu · peinture bleue</small></div>
        <div class="pt src"><b>⚑ ROUGE</b><span>Source</span><small>petit flag rouge · peinture rouge</small></div>
        <div class="pt ani"><b>● SUCETTE</b><span>Parcelle avec animaux</span><small>plastique dur, jamais de flags classiques</small></div>
      </div>
      <ul>
        <li>Chaque point reçoit un repère <b>visible de loin</b> ; en forêt, rubalise bien visible d'un point à l'autre.</li>
        <li>Sur route et en ville : peinture temporaire, marquage des géophones limité au strict nécessaire (discrétion).</li>
        <li>Clou topographique pour les points de référence et d'orientation.</li>
        <li>Les repères doivent tenir jusqu'à la pose (décembre à février). À la fin, une Green Team ramasse flags et jalons.</li>
      </ul>` },
    { id: "topo-4", title: "Une mesure valide, les tolérances", min: 4, html: `
      <h4>5 · Une mesure valide</h4>
      <div class="kpis">
        <div><b>RTK fixe</b><span>toujours</span></div>
        <div><b>≥ 5</b><span>satellites</span></div>
        <div><b>PDOP &lt; 10</b><span>géométrie</span></div>
        <div><b>≤ 0,20 m</b><span>précision X, Y et Z</span></div>
      </div>
      <ul>
        <li><b>Tolérance d'implantation</b> : <b>± 0,50 m à découvert</b> · <b>± 2,00 m en forêt</b>. Hors tolérance : <b>on remesure</b>.</li>
        <li><b>Déplacement d'un point</b> (accès, pente) : jusqu'à <b>5 m inline</b> et <b>10 m crossline</b>. Au-delà : <b>demander sur le groupe</b>.</li>
        <li>Point source sur un regard, un pont ou un objet sous la plaque : en général <b>2 m</b> de déplacement suffisent.</li>
      </ul>
      <h4>Station totale (forêt dense)</h4>
      <ul>
        <li>Première mise en station sur 2 points d'orientation minimum (3 si possible) ; visées limitées à 500 m.</li>
        <li>Remesurer tout point connu à portée ; en sortie de couvert, mesure conjointe avec le GNSS pour fermer la boucle.</li>
      </ul>
      <h4>Le QC du soir</h4>
      <p>Précision, PDOP, satellites, écart au preplot et au MNT, points manquants ou en double. Un point hors tolérance est vérifié puis <b>remesuré</b>.</p>` },
    { id: "topo-5", title: "Une source seulement là où le vibro passe", min: 5, html: `
      <h4>6 · Gabarit du Mark IV</h4>
      <div data-widget="gabarit"></div>
      <ul>
        <li><b>Gabarit libre</b> : <b>3 m de large et 3,7 m de haut</b>, sur tout le chemin jusqu'au point. Une branche dans le gabarit = <b>élagage</b>.</li>
        <li><b>Mark IV</b> : 2,44 m de large, 3,34 m de haut au mât, 8 m de long (8,7 m avec treuil).</li>
        <li>Entrée ou sortie de talus et de fossé : pente maxi <b>30° à l'avant</b> et <b>38° à l'arrière</b>, sinon le camion touche.</li>
      </ul>
      <div class="msgs">
        <div class="msg skip"><b>Inaccessible → ne pas implanter, message SKIP</b><code>SKIP · uid 13625584<br>Raison : chemin de 2,8 m de large<br>Info : photo + position du passage le plus proche</code></div>
        <div class="msg ela"><b>Passable après élagage → implanter + message ÉLAGAGE</b><code>ÉLAGAGE · uid 13625584<br>Où : chemin d'accès, sur 30 m<br>Info : branches à 3 m de haut + photo</code></div>
      </div>` },
    { id: "topo-6", title: "Sécurité du topographe", min: 3, html: `
      <h4>7 · Sécurité</h4>
      <div class="callout"><b>Route à forte circulation</b> : pas de point source au milieu de la route. On implante <b>uniquement sur le côté</b>.</div>
      <ul>
        <li><b>Gilet haute visibilité et pantalon réfléchissant obligatoires partout, en permanence.</b></li>
        <li>Bord de route : triopan « <b>Travaux 2 km</b> » et triopan « <b>60 km/h</b> ».</li>
        <li><b>Seul sur le terrain</b> : zone et programme connus du chef, téléphone chargé, radio UHF.</li>
        <li><b>Chasse</b> : se faire voir, se renseigner sur les battues.</li>
        <li><b>Chantier de bûcheronnage</b> : ne jamais y entrer.</li>
        <li><b>Pente ou ravin</b> : déplacer le point plutôt que prendre un risque.</li>
        <li><b>Sortir de la forêt avant la nuit</b> ; contrôle des tiques le soir.</li>
        <li>Trottinette électrique : casque et gilet obligatoires.</li>
      </ul>
      <p class="muted">Contacts : hse-broye@gtgi.ch · acquisition-broye@gtgi.ch</p>` }
  ],
  quiz: [
    { q: "Un point tombe dans une zone rouge :", a: ["On ne l'implante pas (refus de permittage)", "On l'implante discrètement", "On le décale de 2 m dans la zone", "On l'implante si personne n'est là"], c: 0, why: "RED ZONES = refus de permittage : aucun point." },
    { q: "Pour traverser une parcelle rouge en voiture :", a: ["Je demande d'abord aux permits", "Je passe si c'est le plus court", "Je passe à pied seulement", "Je préviens après coup"], c: 0, why: "À pied ou en voiture : demander d'abord." },
    { q: "Quel nom de fichier est correct ?", a: ["R12D_TF_20261105", "20261105_topo.csv", "TF_R12D_5nov", "topo final.csv"], c: 0, why: "GNSS_XY_AAAAMMJJ." },
    { q: "Un point dont l'UID commence par 3 :", a: ["Source BF : pas de topo", "Receiver à implanter", "Source à implanter", "Point annulé"], c: 0, why: "Superposée sur une source 1… ou 2… déjà implantée." },
    { q: "Couleur de marquage d'une source ?", a: ["Rouge", "Bleu", "Jaune", "Blanc"], c: 0, why: "Receiver = bleu, source = rouge." },
    { q: "Point dans une parcelle avec des animaux :", a: ["Sucette en plastique dur, jamais de flag classique", "Flag rouge", "Peinture seulement", "Rubalise"], c: 0, why: "Les animaux mangent ou arrachent les flags." },
    { q: "Tolérance d'implantation en forêt ?", a: ["± 2,00 m", "± 0,50 m", "± 5 m", "± 20 cm"], c: 0, why: "± 0,50 m à découvert, ± 2,00 m en forêt." },
    { q: "Déplacement maximum sans demander ?", a: ["5 m inline et 10 m crossline", "2 m dans tous les sens", "50 m", "Aucun déplacement autorisé"], c: 0, why: "Au-delà : demander sur le groupe." },
    { q: "Une mesure est valide si :", a: ["RTK fixe, ≥ 5 satellites, PDOP < 10, précision ≤ 0,20 m", "RTK float et PDOP < 20", "Précision ≤ 1 m", "Le carnet affiche un point vert"], c: 0, why: "Les quatre critères de la fiche." },
    { q: "Gabarit libre nécessaire pour le vibro ?", a: ["3 m de large et 3,7 m de haut", "2 m de large et 2,5 m de haut", "5 m de large", "2,44 m de large seulement au point"], c: 0, why: "Sur tout le chemin jusqu'au point." },
    { q: "Chemin de 2,8 m de large jusqu'à une source :", a: ["Je n'implante pas et j'envoie un message SKIP", "J'implante quand même", "J'envoie un message ÉLAGAGE", "Je déplace le point de 50 m"], c: 0, why: "Inaccessible : skip avec raison + photo + passage le plus proche." },
    { q: "Des branches à 3 m de haut sur le chemin d'accès :", a: ["J'implante et j'envoie un message ÉLAGAGE", "Je skippe", "Je coupe moi-même les branches", "Je ne fais rien"], c: 0, why: "Passable après élagage." },
    { q: "Sur une route à forte circulation, un point source :", a: ["S'implante uniquement sur le côté", "S'implante au milieu de la route", "Est toujours supprimé", "S'implante sur le trottoir d'en face"], c: 0, why: "Jamais au milieu de la route." },
    { q: "Que faire chaque soir ?", a: ["Charger le matériel et envoyer les données", "Rien", "Rendre le GNSS au client", "Effacer le carnet"], c: 0, why: "Envoi des données chaque soir, sans exception." }
  ]
};

/* ---------------- NODES / LINE CREW ---------------- */
APP.MODULES.nodes = {
  title: "Pose & ramassage des nodes", icon: "node", color: "#2f8f83",
  intro: "Les nodes, comment les poser, les assigner et les ramasser sans perdre de données.",
  lessons: [
    { id: "nod-1", title: "Les nodes", min: 5, html: `
      <ul>
        <li>Capteur <b>1 composante (verticale)</b>, 41 × 129 mm, <b>150 g</b>.</li>
        <li>Enregistrement <b>24 h/24</b>, échantillonnage 2 ms, gain 16 dB ; batterie ≈ <b>28 jours</b>.</li>
        <li>Démarrage programmé de l'enregistrement : <b>17/01/2027 à 18h</b>.</li>
      </ul>
      <h4>V6 ou V7 : ne pas les confondre</h4>
      <table class="tbl small">
        <tr><th></th><th>Node V6</th><th>Node V7</th></tr>
        <tr><td>Repère</td><td>dessous peint en <b>jaune</b></td><td>dessous peint en <b>bleu</b></td></tr>
        <tr><td>GPS</td><td>plus ancien, moins performant</td><td>meilleur GPS</td></tr>
        <tr><td>Où le poser</td><td><b>en champ ouvert</b> ou <b>sur spike</b></td><td>là où il faut l'<b>enterrer à moitié</b> (semi-enterré)</td></tr>
      </table>
      <ul>
        <li><b>Ne jamais mélanger V6 et V7 dans un même rack</b> : 1 log V6 et 1 log V7.</li>
        <li><b>Ne jamais faire glisser les racks</b> les uns sur les autres.</li>
      </ul>
      <h4>Trois façons de le fixer</h4>
      <ol>
        <li><b>Enfoncé à nu</b> : la meilleure solution, à privilégier partout où c'est possible.</li>
        <li><b>Enterré ou semi-enterré à la barre à mine</b> : on fait le trou, on pose le node bien vertical, on referme et on tasse.</li>
        <li><b>Sur spike</b> (tige en acier) : sol dur, et en ville là où le perçage est permis.</li>
      </ol>
      <p><b>Pas d'embase sur ce projet.</b> L'objectif reste toujours le <b>meilleur couplage avec le sol</b>, dans le respect du permittage.</p>
      <h4>Le parc</h4>
      <p>47 000 capteurs : Geo2X ≈ 12 000, S3 21 000, Stryde 14 000. Ordre de pose : <b>Geo2X, puis S3, puis Stryde</b>. Un Stryde loué est échangé avant <b>28 jours</b> au sol. Une réserve de <b>750 capteurs</b> reste en base.</p>` },
    { id: "nod-2", title: "La pose", min: 6, html: `
      <h4>L'équipe</h4>
      <p>4 rôles : <b>chef d'équipe / topographe</b>, <b>chauffeur</b>, <b>troueur / planteur</b>, <b>porteur / initialiseur</b>. Au plus <b>240 poses par équipe et par jour</b>. À découvert, implantation, pose et mesure de la position finale se font <b>en même temps</b>. En forêt, on pose sur les points pré-implantés.</p>
      <h4>Le matériel de l'équipe</h4>
      <p>1 GPS EMLID RS4, 3 radios, barre à mine et spikes, flags et spray bleu, triopans (2 × 60 km/h et 2 × travaux), perceuse, colsons, flyers, trousse de secours, logbook et fiche MEDEVAC.</p>
      <h4>À chaque node</h4>
      <ul>
        <li><b>Scanner chaque node</b> : 1 node = 1 station (le scanner bloque un node sur deux stations ou deux nodes sur une station).</li>
        <li>Node <b>bien vertical</b> et <b>parfaitement couplé</b> au sol : enfoncé à nu dès que possible, spike sur sol dur.</li>
        <li><b>Discret</b> : il ne doit pas attirer l'œil.</li>
        <li>Loin des sources de bruit (<b>pylônes, clôtures</b>…) et des endroits où passent <b>tondeuses et engins agricoles</b>.</li>
        <li>Le long des routes : <b>le plus loin possible du bord de la route</b> tout en restant sur le domaine public, à cause du <b>chasse-neige</b>.</li>
        <li>Un flag tous les 5 points. Pas de spray sur les pavés ni sur les bordures en granite.</li>
      </ul>
      <div class="figs row compact">
        <figure class="fig"><img src="img/lc_barre_1.jpg" alt="" loading="lazy"><figcaption>Node enterré à la barre à mine.</figcaption></figure>
        <figure class="fig"><img src="img/lc_barre_3.jpg" alt="" loading="lazy"><figcaption>Node enterré à la barre à mine.</figcaption></figure>
        <figure class="fig"><img src="img/lc_barre_4.jpg" alt="" loading="lazy"><figcaption>Node enterré à la barre à mine.</figcaption></figure>
        <figure class="fig"><img src="img/lc_barre_7.jpg" alt="" loading="lazy"><figcaption>Node enterré à la barre à mine.</figcaption></figure>
      </div>
      <h4>Bien posé ou mal posé ?</h4>
      <p>Le cercle au spray bleu est la <b>cible</b>. Un node bien posé est <b>vertical</b>, <b>à l'endroit</b>, bien enfoncé et <b>dans la cible</b>. Penché (tilt), à l'envers ou hors de la cible : on le reprend.</p>
      <div class="figs row compact"><figure class="fig"><img src="img/pose_ok_cible.jpg" alt="" loading="lazy"><figcaption>Bien planté, dans la cible.</figcaption></figure><figure class="fig"><img src="img/pose_ok_horscible.jpg" alt="" loading="lazy"><figcaption>Bien planté, mais hors de la cible.</figcaption></figure><figure class="fig"><img src="img/pose_ko_tilt.jpg" alt="" loading="lazy"><figcaption>Mal planté : dans la cible mais penché (tilt).</figcaption></figure><figure class="fig"><img src="img/pose_ko_envers.jpg" alt="" loading="lazy"><figcaption>Mal planté : dans la cible mais à l'envers.</figcaption></figure><figure class="fig"><img src="img/pose_ko_hors_tilt.jpg" alt="" loading="lazy"><figcaption>Mal planté : hors de la cible et couché.</figcaption></figure><figure class="fig"><img src="img/pose_ko_hors.jpg" alt="" loading="lazy"><figcaption>Mal planté : hors de la cible.</figcaption></figure></div>
      <h4>Déplacer un point</h4>
      <p>On peut décaler un point jusqu'à <b>5 m en inline</b> et <b>10 m en crossline</b>. Au-delà, on l'<b>annonce au chef sur le groupe</b> avant de poser.</p>
      <h4>En ville</h4>
      <ul>
        <li>Le node est <b>caché</b> et <b>attaché avec un colson</b>.</li>
        <li>Le topographe <b>déplace le point</b> pour favoriser une pose sans spike, un endroit caché et/ou un point d'attache.</li>
      </ul>
      <div class="figs row compact">
        <figure class="fig"><img src="img/lc_spike_2.jpg" alt="" loading="lazy"><figcaption>En ville : node planté sur spike.</figcaption></figure>
        <figure class="fig"><img src="img/lc_spike_5.jpg" alt="" loading="lazy"><figcaption>En ville : node planté sur spike.</figcaption></figure>
      </div>
      <h4>Ordre de déploiement</h4>
      <ol>
        <li>Les géophones <b>en forêt</b> ;</li>
        <li>le long des routes / chemins et dans les champs libérés ;</li>
        <li>dans les champs avec travaux agricoles à venir ;</li>
        <li>en <b>zones habitées le plus tard possible</b>.</li>
      </ol>
      <p>Les travaux agricoles (hersage, épandage, haies) imposent des coordinations : le <b>permitteur online</b> prend les rendez-vous, gère portails et demandes des propriétaires.</p>
      <p class="muted">Cadence prévue : ≈ 1 200 capteurs/jour en décembre (5 équipes), ≈ 1 680/jour en janvier (7 équipes).</p>` },
    { id: "nod-3", title: "Ramassage, terrain et sécurité", min: 4, html: `
      <ul>
        <li>Le ramassage est fait par <b>l'équipe de pose</b>. Ramasser seulement les capteurs libérés (tous les tirs à moins de 5 km faits) : suivre le planning.</li>
        <li>Chaque capteur ramassé est <b>téléchargé avant d'être redéployé</b>. Tout capteur manquant est détecté et recherché (DGPS, détecteur de métal).</li>
        <li>Pentes : au-delà de 30°, seulement si l'on est à l'aise. <b>Au-delà de 35° : interdit</b>.</li>
        <li>Pose le long des routes : signalisation (panneaux amont / aval, 60 km/h hors localité), pantalon et gilet réfléchissants.</li>
        <li>Retour à la base à <b>17h00</b> ; fichiers GPS (nommage <b>GPS_XY_AAAAMMJJ</b>) et rapports de déploiement envoyés depuis le terrain.</li>
      </ul>
      <h4>EPI</h4>
      <p>Chaussures de marche montantes, pantalon et manches longues, gilet réfléchissant, <b>gants de travail</b>. Au dépôt (chargement, manutention) : <b>chaussures de sécurité</b>.</p>` }
  ],
  quiz: [
    { q: "Meilleure façon de fixer un node ?", a: ["Enfoncé à nu dans le sol", "Sur embase collée", "Posé à plat sur le sol", "Accroché à une clôture"], c: 0, why: "À nu = meilleur couplage. Pas d'embase sur ce projet." },
    { q: "Un node au dessous peint en jaune, c'est :", a: ["Un V6, pour champ ouvert ou spike", "Un V7, à semi-enterrer", "Un node défectueux", "Un node de réserve"], c: 0, why: "V6 = jaune, GPS moins performant ; V7 = bleu, meilleur GPS, semi-enterré." },
    { q: "Peut-on mettre des V6 et des V7 dans le même rack ?", a: ["Non, jamais", "Oui, si le rack est plein", "Oui, en ville", "Seulement au ramassage"], c: 0, why: "1 log V6 et 1 log V7, jamais mélangés." },
    { q: "Jusqu'où peut-on décaler un point sans prévenir ?", a: ["5 m inline et 10 m crossline", "20 m dans toutes les directions", "1 m seulement", "Autant que nécessaire"], c: 0, why: "Au-delà, on l'annonce au chef sur le groupe." },
    { q: "Le long d'une route, où poser le node ?", a: ["Le plus loin possible du bord, sur le domaine public", "Au ras de la chaussée", "Dans le champ du voisin", "Sur la bande blanche"], c: 0, why: "À cause du chasse-neige, tout en restant sur le domaine public." },
    { q: "En ville, le node est :", a: ["Caché et attaché avec un colson", "Bien visible avec un flag", "Posé sur le trottoir", "Collé sur une embase"], c: 0, why: "Le topographe déplace le point pour trouver un endroit caché et un point d'attache." },
    { q: "Combien de poses au maximum par équipe et par jour ?", a: ["240", "100", "500", "1 200"], c: 0, why: "240 poses par équipe." },
    { q: "Pourquoi éloigner le node d'une clôture ou d'un pylône ?", a: ["Ce sont des sources de bruit", "Pour la batterie", "Pour le GPS", "Ce n'est pas nécessaire"], c: 0, why: "Bruit secondaire sur les données." },
    { q: "Quelles zones sont posées en dernier ?", a: ["Les zones habitées", "Les forêts", "Les champs libres", "Les bords de route"], c: 0, why: "Le plus tard possible pour limiter les vols." },
    { q: "Une pente de 38° :", a: ["Interdit, on ne traverse pas", "Autorisé en montée", "Seulement à deux", "Pas de limite"], c: 0, why: "Au-delà de 30° seulement si l'on est à l'aise, au-delà de 35° interdit." },
    { q: "Au dépôt, quel type de chaussures ?", a: ["Chaussures de sécurité", "Chaussures de marche", "Baskets", "Bottes en caoutchouc"], c: 0, why: "Manutention = chaussures de sécurité." }
  ]
};

/* ---------------- RELAYOUT ---------------- */
APP.MODULES.relayout = {
  title: "Crew pickup / relayout (harvest)", icon: "swap", color: "#2f8f83",
  intro: "Échanger les capteurs au bon moment pour qu'aucun ne tombe en panne de batterie.",
  lessons: [
    { id: "rel-1", title: "Pourquoi et comment on échange", min: 4, html: `
      <ul>
        <li>Un Stryde tient ≈ 28 jours. Pendant la production, des capteurs sont <b>échangés (harvest)</b> : retirés et remplacés par des capteurs chargés, <b>sur la même station</b>.</li>
        <li>Objectifs : contrôle qualité des données et <b>aucun capteur utilisé au-delà de sa batterie</b>.</li>
        <li><b>3 équipes de 3</b> (chauffeur + 2), à la suite. Le planning prévisionnel du 30/11 prévoit ≈ <b>400 échanges par jour</b>.</li>
        <li>Le <b>planning des rotations</b> est fourni <b>24 h à l'avance</b>.</li>
      </ul>
      <h4>Priorités</h4>
      <ol>
        <li>Les Stryde qui arrivent à <b>28 jours</b> ;</li>
        <li>puis les capteurs allumés depuis le plus longtemps.</li>
      </ol>
      <h4>Protocole</h4>
      <p>Mêmes règles que la pose : <b>assignation capteur-station au scanner</b>, bon couplage, signalisation en bord de route. Les capteurs retirés repartent en base pour téléchargement et recharge (NESTs d'Yverdon : jusqu'à 3 600 par jour).</p>` }
  ],
  quiz: [
    { q: "Quel capteur échanger en priorité ?", a: ["Un Stryde qui arrive à 28 jours", "Le plus récent", "Le plus proche du véhicule", "Un Geo2X posé hier"], c: 0, why: "Priorité à la limite de batterie." },
    { q: "Quand reçoit-on le planning des rotations ?", a: ["24 h à l'avance", "Le matin même", "Une fois par semaine", "On choisit soi-même"], c: 0, why: "Fourni 24 h avant." },
    { q: "Lors d'un échange, le nouveau capteur doit être…", a: ["assigné à la station au scanner", "posé à 10 m de l'ancien", "laissé éteint", "posé sans scan"], c: 0, why: "Assignation capteur-station obligatoire." },
    { q: "Composition d'une équipe de relayout ?", a: ["1 chauffeur + 2", "4 personnes", "1 personne seule", "2 chauffeurs"], c: 0, why: "3 équipes de 3." }
  ]
};

/* ---------------- LINE CHECK / S&R ---------------- */
APP.MODULES.linecheck = {
  title: "Line check & search and rescue", icon: "search", color: "#2f8f83",
  intro: "Protéger le spread : vérifier, remplacer, documenter et retrouver.",
  lessons: [
    { id: "lc-1", title: "Contrôle de ligne", min: 4, html: `
      <ul>
        <li>Le contrôle suit l'<b>indice d'exposition</b> défini sur le preplot et mis à jour lors du déploiement. Les zones d'indice <b>3 et 4</b> (bords de chemin, écoles…) sont visitées <b>tous les jours</b>, plus si nécessaire.</li>
        <li><b>1 capteur sur 10</b> est vérifié pour contrôler que la batterie suffira.</li>
        <li>Un capteur mal couplé ou déplacé est remis en place après vérification de sa position et de son <b>assignation ligne/station</b>.</li>
      </ul>
      <div class="callout"><b>Capteur disparu :</b> il est remplacé <b>une fois</b>. À la deuxième disparition / destruction, la station passe en <b>skip impact (K5)</b>.</div>
      <ul>
        <li>Chaque impact est recensé dans le <b>groupe WhatsApp</b> et la <b>Google Sheet</b> dédiés.</li>
        <li>Capteur à déplacer de <b>plus de 2 m</b> : nouvelle position prise au GPS par un topographe.</li>
        <li>Un listing quotidien des impacts oriente les tournées vers les zones les plus touchées.</li>
      </ul>
      <p class="muted">8 personnes : 2 chauffeurs + 6 line checkers, du 16.01 au 07.03.</p>` },
    { id: "lc-2", title: "Search & rescue", min: 3, html: `
      <ul>
        <li>Pendant le roll-along et au ramassage, le système Stryde et les contrôles croisés signalent les <b>capteurs manquants</b>.</li>
        <li>L'équipe S&R (2 personnes) part les chercher avec un <b>DGPS</b> (position de la station) et un <b>détecteur de métal</b>.</li>
        <li>Un capteur retrouvé déplacé ou endommagé est documenté comme un impact.</li>
        <li>Toujours respecter les accès du permittage, même pour une recherche.</li>
      </ul>` }
  ],
  quiz: [
    { q: "Quelles zones sont contrôlées tous les jours ?", a: ["Indices d'exposition 3 et 4", "Toutes les forêts", "Les zones indice 1", "Celles proches de la base"], c: 0, why: "Les plus exposées au vol." },
    { q: "Un capteur disparaît pour la deuxième fois :", a: ["La station passe en skip K5", "On le remplace encore", "On déplace la station de 50 m", "On prévient la police"], c: 0, why: "Remplacé une fois, puis K5." },
    { q: "Un capteur doit être déplacé de 3 m :", a: ["Un topographe prend la nouvelle position au GPS", "Je le déplace sans rien dire", "Je le laisse où il est", "Je note 3 m dans le carnet"], c: 0, why: "Au-delà de 2 m, remesure GPS." },
    { q: "Quelle proportion de capteurs est contrôlée pour la batterie ?", a: ["1 sur 10", "Tous", "1 sur 100", "Aucun"], c: 0, why: "1 capteur sur 10." },
    { q: "Où recenser chaque impact ?", a: ["WhatsApp et Google Sheet dédiés", "Nulle part", "Uniquement dans sa tête", "Par courrier"], c: 0, why: "Pour mettre à jour le programme des tournées." }
  ]
};

/* ---------------- NOISE ---------------- */
APP.MODULES.noise = {
  title: "Noise monitoring", icon: "pulse", color: "#2f8f83",
  intro: "Surveiller le bruit ambiant pour savoir si l'on peut tirer.",
  lessons: [
    { id: "noi-1", title: "Le système de monitoring", min: 3, html: `
      <ul>
        <li>Des nodes Stryde de dernière génération sont déployés à raison d'<b>un node tous les 5 km²</b>.</li>
        <li>Chaque node transmet son niveau de bruit <b>toutes les minutes</b> par <b>4G/5G</b> ; une page dédiée montre le bruit en direct.</li>
        <li>Une personne dédiée assure le <b>déplacement et la maintenance</b> du système, avec un chauffeur, de nuit.</li>
        <li>Le niveau de bruit correspondant à un <b>stand-by météo</b> sera défini lors du premier événement stand-by demandé par le client.</li>
      </ul>
      <p>Le vent, la pluie et le trafic augmentent le bruit : signaler toute situation anormale au chef de nuit.</p>` }
  ],
  quiz: [
    { q: "Densité des nodes de monitoring ?", a: ["1 tous les 5 km²", "1 par ligne", "1 tous les 100 m", "1 par commune"], c: 0, why: "1 node / 5 km²." },
    { q: "Fréquence de transmission du niveau de bruit ?", a: ["Toutes les minutes", "Une fois par nuit", "Toutes les heures", "Jamais, on lit les données le lendemain"], c: 0, why: "Chaque minute en 4G/5G." },
    { q: "Comment est défini le seuil de stand-by météo ?", a: ["Lors du premier stand-by demandé par le client", "Il est fixé à 6 mm/s", "Par le chauffeur", "Il n'existe pas"], c: 0, why: "Défini au premier événement." }
  ]
};

/* ---------------- VIBRO ---------------- */
APP.MODULES.vibro = {
  title: "Acquisition vibrosismique", icon: "truck", color: "#e8862a",
  intro: "Les flottes, les sweeps, les codes et le déroulé d'une nuit de tirs.",
  lessons: [
    { id: "vib-1", title: "Flottes et matériel", min: 4, html: `
      <ul>
        <li><b>8 vibrateurs IVI Mark IV</b> (48 000 lbf) : 6 en production, 2 de réserve. Électroniques <b>Seismic Source Force 3</b>.</li>
        <li><b>3 flottes de 2 vibrateurs</b> en mode normal ; 2 flottes de 3 en mode basse fréquence.</li>
      </ul>
      <h4>Une flotte = 7 personnes</h4>
      <div class="crew">
        <span>2 chauffeurs</span><span>1 vibpusher</span><span>1 opérateur PPV</span><span>1 rabbit</span><span>2 traffic control</span>
      </div>
      <p>Autour : chef de nuit, observer (bureaux d'Yverdon), mécaniciens, vibtechs, HSE de nuit, équipe de réserve (5) pour les repos.</p>
      <h4>Matériel personnel</h4>
      <p>Radio, vêtements haute visibilité <b>classe 3</b>, lampe frontale, lampe de poche, bâton lumineux (traffic control).</p>
      <h4>EPI</h4>
      <p>Chaussures montantes de sécurité, pantalon et manches longues, pantalon et gilet réfléchissants, <b>protection auditive</b>, lampe frontale. Sur les vibrateurs : <b>gants et lunettes</b>.</p>` },
    { id: "vib-2", title: "Sweeps et codes de tir", min: 6, html: `
      <h4>Sweep de production</h4>
      <p><b>36 s, 5 → 85 Hz linéaire</b>, taper 500 ms, échantillonnage 2 ms, écoute 7 s.</p>
      <table class="tbl small">
        <tr><th>Code</th><th>Vibros</th><th>Drive</th><th>Stacks</th><th>Attribution</th><th>No shoot</th></tr>
        <tr><td><b>V1</b></td><td>2</td><td>80 %</td><td>1</td><td>automatique</td><td>&lt; 35 m</td></tr>
        <tr><td><b>V2</b></td><td>2</td><td>50 %</td><td>1</td><td>distance au bâti</td><td>&lt; 25 m</td></tr>
        <tr><td><b>V3</b></td><td>1</td><td>80 %</td><td>1</td><td>distance au bâti</td><td>&lt; 15 m</td></tr>
        <tr><td><b>V4</b></td><td>1</td><td>50 %</td><td>1</td><td>distance au bâti</td><td>&lt; 5 m</td></tr>
        <tr><td><b>V5</b></td><td>2</td><td>80 %</td><td>2</td><td>zones quaternaires</td><td>&lt; 35 m</td></tr>
        <tr><td><b>V6</b></td><td>2</td><td>50 %</td><td>2</td><td>quaternaire + bâti</td><td>&lt; 25 m</td></tr>
        <tr><td><b>V7</b></td><td>1</td><td>80 %</td><td>2</td><td>quaternaire + bâti</td><td>&lt; 15 m</td></tr>
        <tr><td><b>V8</b></td><td>1</td><td>50 %</td><td>2</td><td>quaternaire + bâti</td><td>&lt; 5 m</td></tr>
        <tr><td><b>V9</b></td><td>3</td><td>80 %</td><td>1</td><td>basse fréquence (15 s)</td><td>&lt; 35 m</td></tr>
      </table>
      <p class="muted">« No shoot » : distance préliminaire au bâtiment en dessous de laquelle on ne tire pas avec ce code. Conduites : gaz majeure 10 m, éternit / fonte 2 m, autres 1 m.</p>
      <h4>Séparation entre flottes</h4>
      <table class="tbl">
        <tr><td><b>ISS</b></td><td>plus de 3 km</td><td>tirs indépendants simultanés</td></tr>
        <tr><td><b>Slip sweep</b></td><td>1,5 à 3 km</td><td>12 s de décalage</td></tr>
        <tr><td><b>Flip-flop</b></td><td>moins de 1,5 km</td><td>tirs en alternance</td></tr>
      </table>` },
    { id: "vib-3", title: "Navigation, positionnement et radio", min: 5, html: `
      <h4>Navigation</h4>
      <ul>
        <li>Chaque flotte a <b>sa zone</b> et suit un <b>vibpath</b> en aller-retour le long des lignes. Séquence, détours, retournements et culs-de-sac sont dans le système de navigation, avec la <b>force</b> de chaque tir.</li>
        <li>Le chauffeur peut vibrer s'il est à <b>moins de 2 m</b> de la position prévue, mais c'est le <b>vibpusher qui positionne</b> le camion.</li>
        <li>Le <b>marquage au sol fait foi</b>, notamment sans RTK fixe sur le camion.</li>
        <li>VP déplacé : noté dans l'observer log (« offset »). Sans RTK fixe, le chauffeur l'inscrit au log book, le vibpusher <b>marque au sol</b> la position des plaques, la topo la relève au plus tard le lendemain.</li>
        <li>La position finale d'un VP = <b>centre de gravité</b> des plaques de la flotte.</li>
      </ul>
      <h4>Radio</h4>
      <ul>
        <li><b>Fréquence 1</b> : chauffeurs, vibpusher, PPV, support — synchroniser les déplacements, surtout les <b>marches arrière</b>.</li>
        <li><b>Fréquence 2</b> : réservée aux <b>2 traffic control</b>. Personne n'interfère. Un TC et le vibpusher ont une 2e radio pour faire le lien.</li>
        <li>Entre flottes et avec l'observer (Yverdon) : téléphone.</li>
      </ul>
      <h4>Parking</h4>
      <p>À 6h15 les camions sont stationnés sur leurs places permittées, au centre de leur zone. Pleins et maintenance s'y font selon les procédures.</p>` }
  ],
  quiz: [
    { q: "Combien de personnes dans une flotte de 2 vibrateurs ?", a: ["7", "4", "2", "12"], c: 0, why: "2 chauffeurs, vibpusher, PPV, rabbit, 2 TC." },
    { q: "Le code V1 correspond à :", a: ["2 vibros, 80 %, 1 stack", "1 vibro, 50 %, 2 stacks", "3 vibros, BF", "Airgun"], c: 0, why: "V1 est le code par défaut (automatique)." },
    { q: "Durée et bande du sweep de production ?", a: ["36 s, 5-85 Hz", "15 s, 3-20 Hz", "12 s, 8-85 Hz", "60 s, 1-125 Hz"], c: 0, why: "36 s linéaire 5-85 Hz ; la BF fait 15 s." },
    { q: "Deux flottes à 2 km l'une de l'autre tirent en :", a: ["Slip sweep (12 s de décalage)", "ISS", "Flip-flop", "Elles ne peuvent pas tirer"], c: 0, why: "1,5-3 km = slip sweep." },
    { q: "Qui positionne le camion sur le point ?", a: ["Le vibpusher", "L'observer", "Le traffic control", "Le chauffeur seul via le GPS"], c: 0, why: "Il contrôle regards et obstacles." },
    { q: "La fréquence radio n°2 est réservée à :", a: ["Les traffic control", "Le chef de nuit", "L'observer", "Tout le monde"], c: 0, why: "Personne ne doit interférer." },
    { q: "Sans RTK fixe sur le camion, qu'est-ce qui fait foi ?", a: ["Le marquage au sol", "La position GPS du camion", "La mémoire du chauffeur", "Le preplot"], c: 0, why: "Marquage topo au sol." },
    { q: "Distance « no shoot » d'un V4 au bâtiment ?", a: ["< 5 m", "< 35 m", "< 25 m", "< 15 m"], c: 0, why: "V1 35 m, V2 25 m, V3 15 m, V4 5 m." }
  ]
};

/* ---------------- VIBPUSH ---------------- */
APP.MODULES.vibpush = {
  title: "Vibpusher & sécurité de la flotte", icon: "flag", color: "#e8862a",
  intro: "Le rôle clé sur le terrain la nuit : placer, contrôler, coordonner, protéger.",
  lessons: [
    { id: "vp-1", title: "Positionner les camions", min: 4, html: `
      <ul>
        <li>Chaque nuit, le responsable des vibpaths donne au vibpusher, aux chauffeurs et au PPV la <b>séquence des tirs</b> et les <b>forces prévues</b>.</li>
        <li>Le vibpusher est <b>toujours présent à pied</b> pour placer les camions sur les points implantés par la topographie.</li>
        <li>Il contrôle l'absence de <b>regards en fonte</b>, d'obstacles (<b>ponts</b>…) sous les plaques.</li>
        <li>Si un point doit être déplacé sans RTK fixe : il <b>marque au sol</b> la position des plaques pour la topographie.</li>
        <li>Il informe les traffic control (2e radio) des <b>déplacements spéciaux</b> : skip, fin de tronçon, marche arrière.</li>
      </ul>` },
    { id: "vp-2", title: "Sécurité autour des vibrateurs", min: 4, html: `
      <ul>
        <li>Le vibpusher n'est pas dans le dispositif de circulation mais il est <b>responsable de la sécurité autour du vibrateur</b> : aucun piéton ne s'approche des machines.</li>
        <li>Sur les <b>chemins étroits</b>, il se positionne toujours là où il ne court <b>aucun risque</b> par rapport au camion.</li>
        <li>Toute marche arrière est annoncée et coordonnée sur la fréquence 1.</li>
        <li>Les procédures internes de référence : IN 317 (opérations), IN 320 (distances), <b>IN 321 (travailler autour d'un vibrateur)</b>, IN 318 (ravitaillement), IN 319 (démarrage et arrêt), IN 322 (maintenance), IN 323 (pneus).</li>
      </ul>
      <div class="callout">Le permitteur online peut accompagner la flotte : accès aux zones fermées (clés), accueil des riverains et des curieux.</div>` }
  ],
  quiz: [
    { q: "Le vibpusher découvre une plaque d'égout sous la position :", a: ["Il déplace le camion et marque la nouvelle position", "Il laisse vibrer", "Il saute le point sans rien dire", "Il appelle le client"], c: 0, why: "Il évite l'objet et documente." },
    { q: "Sur un chemin étroit, le vibpusher doit…", a: ["se placer où il ne court aucun risque", "marcher devant le camion en marche arrière", "rester dans la cabine", "se placer entre les deux camions"], c: 0, why: "Sa propre sécurité d'abord." },
    { q: "Qui informe les traffic control d'une marche arrière ?", a: ["Le vibpusher, sur la 2e radio", "Personne", "L'observer par téléphone", "Le PPV"], c: 0, why: "Skip, fin de tronçon, marche arrière." },
    { q: "Quelle procédure traite du travail autour d'un vibrateur ?", a: ["IN 321", "IN 333", "IN 318", "IN 100"], c: 0, why: "IN 321 : Working around a vibrator." },
    { q: "Un curieux s'approche du vibrateur en train de vibrer :", a: ["On arrête l'approche et on l'éloigne de la zone dangereuse", "On le laisse regarder", "On continue sans rien dire", "On lui demande de filmer"], c: 0, why: "Responsabilité de tous, en premier du vibpusher." }
  ]
};

/* ---------------- PPV (d'après l'instruction IN 333, version Broye du 24/11/2026) ---------------- */
APP.MODULES.ppv = {
  title: "Mesures PPV", icon: "gauge", color: "#e8862a",
  intro: "Protéger les bâtiments : l'instruction IN 333, ses seuils et ses règles radio.",
  doc: [{ t: "IN 333 — Instruction for PPV measurements (Broye)", f: "docs/IN333_PPV_Broye.pdf" }],
  lessons: [
    { id: "ppv-1", title: "Pourquoi mesurer : la norme et les seuils", min: 4, html: `
      <p>La surveillance consiste à mesurer <b>en temps réel</b> les vibrations reçues par un bâtiment pendant que les vibrateurs travaillent. L'appareil, un <b>GSI VMS</b>, mesure la vitesse particulaire sur 3 axes : c'est la <b>PPV</b> (Peak Particle Velocity), en mm/s. 5 appareils sont mobilisés.</p>
      <h4>La norme VSS 40 312</h4>
      <p>Les seuils viennent de la norme <b>VSS 40 312</b> (ex-SN 640 312). En vibrosismique, on retient les bâtiments de classe 3 (normalement sensibles) et 4 (particulièrement sensibles), avec la classe de fréquence « fréquemment » (sweeps de 8 s à 1 min).</p>
      <div class="seuils">
        <div class="s warn"><b>6 mm/s</b><span>Bâtiment <b>normalement sensible</b> : la vitesse doit rester en dessous.</span></div>
        <div class="s bad"><b>3 mm/s</b><span>Bâtiment <b>particulièrement sensible</b> : monuments historiques, bâtiments anciens, industries sensibles aux vibrations…</span></div>
      </div>
      <h4>Ce que montrent les courbes distance / vitesse</h4>
      <p>Sur un essai avec deux Mark IV synchrones (80 % et 50 %) :</p>
      <ul>
        <li>3 mm/s n'est dépassé qu'à <b>moins de 20 m</b> ;</li>
        <li>6 mm/s n'est pas dépassé <b>au-delà de 12 m</b> ;</li>
        <li>au-delà de 30 m, on retombe vers <b>1 mm/s</b>, le seuil de déclenchement, comparable au bruit de fond (voitures, trains, vent…).</li>
      </ul>` },
    { id: "ppv-2", title: "Quand mesurer : distances et codes", min: 4, html: `
      <p>L'opérateur PPV reçoit chaque jour la <b>liste des VP à mesurer</b> :</p>
      <ul>
        <li><b>Tout VP V1 à V8 à moins de 50 m</b> d'un bâtiment, d'un pont ou d'une autre structure ;</li>
        <li><b>V9</b> (basse fréquence) seulement si un bâtiment se trouve <b>entre 35 et 50 m</b> d'un vibrateur (la zone BF ne contient normalement pas de point proche d'une habitation).</li>
      </ul>
      <h4>Distance minimale de chaque code</h4>
      <table class="tbl small">
        <tr><th>Hors quaternaire (1 stack)</th><th>Distance mini</th><th>Quaternaire (2 stacks)</th><th>Distance mini</th></tr>
        <tr><td>V1 · 2 Mark IV · 80 %</td><td>&gt; 35 m</td><td>V5 · 2 Mark IV · 80 %</td><td>&gt; 35 m</td></tr>
        <tr><td>V2 · 2 Mark IV · 50 %</td><td>&gt; 25 m</td><td>V6 · 2 Mark IV · 50 %</td><td>&gt; 25 m</td></tr>
        <tr><td>V3 · 1 Mark IV · 80 %</td><td>&gt; 15 m</td><td>V7 · 1 Mark IV · 80 %</td><td>&gt; 15 m</td></tr>
        <tr><td>V4 · 1 Mark IV · 50 %</td><td>&gt; 5 m</td><td>V8 · 1 Mark IV · 50 %</td><td>&gt; 5 m</td></tr>
        <tr><td colspan="2">V9 · 3 Mark IV · 80 % · 15 s, 3-20 Hz</td><td colspan="2">&gt; 35 m</td></tr>
      </table>
      <p><b>En dessous de la distance minimale de son code, un VP n'est pas vibré avec ce code.</b></p>
      <p class="muted">Durée d'enregistrement : 36 s par sweep pour V1 à V8 (chaque sweep d'un VP à 2 stacks est enregistré) ; 15 s pour V9 — à confirmer avec le client.</p>` },
    { id: "ppv-3", title: "Le protocole pas à pas", min: 4, html: `
      <ol class="steps">
        <li>Poser l'appareil <b>sur la dalle du bâtiment</b> si possible ; sinon sur un sol dur et cohérent (bitume, béton), à une distance du vibrateur <b>équivalente à celle du bâtiment le plus proche</b>.</li>
        <li><b>Annoncer au chauffeur</b> que la PPV est en place et prête.</li>
        <li>Déclenchement <b>automatique à 1 mm/s</b>, sans intervention ; en dessous de 1 mm/s, l'appareil n'enregistre rien.</li>
        <li>Enregistrement sur la durée du sweep validée par le client ; pour les VP à 2 stacks (V5-V8), <b>les deux sweeps sont surveillés</b>.</li>
        <li>Valeur normale : point suivant. Valeur excessive : demander aux chauffeurs de <b>modifier le sweep de la position suivante</b>.</li>
      </ol>
      <div class="callout red big"><b>Quand une mesure PPV est obligatoire, aucune vibration avant que l'appareil soit en place et prêt.</b> Seul l'opérateur PPV peut autoriser le chauffeur à démarrer.</div>
      <p>La position GPS est enregistrée par l'appareil ; l'opérateur peut ajouter des <b>photos</b> ou marquer la position sur une carte si le GPS est douteux.</p>
      <p>Les appareils sont récupérés <b>au petit matin</b>, les données téléchargées dans la journée et mises sur le serveur : elles servent en cas de <b>litige ou de plainte</b> (carte ou rapport PDF de la nuit concernée).</p>` },
    { id: "ppv-4", title: "Seuils et consignes radio", min: 5, html: `
      <p>L'opérateur surveille en continu les trois axes, <b>l'axe vertical (Vz) étant le plus critique</b>. Seuil maximal : <b>6 mm/s</b>.</p>
      <div class="seuils">
        <div class="s ok"><b>1 – 5 mm/s</b><span>Pas de communication, la vibration continue normalement.</span></div>
        <div class="s warn"><b>5 – 6 mm/s</b><span>Prévenir le chauffeur que la valeur approche la limite. Le sweep suivant se fait <b>à force inférieure</b> si les camions se rapprochent des bâtiments.</span></div>
        <div class="s bad"><b>&gt; 6 mm/s</b><span>Prévenir le chauffeur du dépassement. Le sweep <b>n'est pas interrompu</b>, et <b>aucun nouveau sweep</b> n'est lancé sur cette position, même à force inférieure. Force réduite pour les points suivants.</span></div>
      </div>
      <h4>VP à 2 stacks (V5 à V8)</h4>
      <p>Si le 1er sweep dépasse le seuil, il n'est pas interrompu mais <b>le 2e sweep est sauté</b> : pas de 2e sweep à force réduite, pas de reprise des deux sweeps à force réduite.</p>
      <h4>Adapter la force des points suivants</h4>
      <div class="flow"><span>V1</span><i>→</i><span>V2</span><i>→</i><span>V3</span><i>→</i><span>V4</span><small>&nbsp; hors quaternaire</small></div>
      <div class="flow"><span>V5</span><i>→</i><span>V6</span><i>→</i><span>V7</span><i>→</i><span>V8</span><small>&nbsp; zone quaternaire</small></div>
      <p>Dépassement déjà en <b>V4, V8 ou V9</b> (force minimale) : les points suivants sont <b>sautés</b> si le bâti l'exige.</p>
      <ul>
        <li>L'opérateur peut <b>abaisser le seuil à 3 mm/s</b> s'il juge le bâtiment ou la structure particulièrement sensible.</li>
        <li>Les chauffeurs suivent <b>strictement</b> ses consignes radio.</li>
        <li><b>Rapport</b> : chaque PPV au-dessus des limites + raison (<b>UID + numéro dans le vibpath</b>).</li>
      </ul>` }
  ],
  quiz: [
    { q: "Peut-on lancer un sweep si la PPV n'est pas prête alors qu'une mesure est obligatoire ?", a: ["Non, jamais", "Oui si le chauffeur est pressé", "Oui pour un V4", "Oui si le bâtiment est vide"], c: 0, why: "Seul l'opérateur PPV autorise le démarrage." },
    { q: "Seuil pour un bâtiment normalement sensible ?", a: ["6 mm/s", "3 mm/s", "1 mm/s", "12 mm/s"], c: 0, why: "Norme VSS 40 312 : 6 mm/s (3 mm/s si particulièrement sensible)." },
    { q: "Quelle norme définit les seuils ?", a: ["VSS 40 312", "VSS 40 886", "SN 640 871", "ISO 14001"], c: 0, why: "VSS 40 312 (ex-SN 640 312)." },
    { q: "Lecture de 4 mm/s sur un bâtiment normal :", a: ["Pas de communication, on continue", "Je préviens le chauffeur", "On arrête le sweep", "On saute le point suivant"], c: 0, why: "1 à 5 mm/s : pas de communication." },
    { q: "Lecture de 5,5 mm/s :", a: ["Je préviens le chauffeur ; force inférieure au point suivant si on se rapproche du bâti", "On arrête immédiatement", "Rien", "On refait le VP à 50 %"], c: 0, why: "Zone 5-6 mm/s." },
    { q: "Un V6 dépasse 6 mm/s au 1er sweep :", a: ["Le 1er sweep va au bout, le 2e est sauté", "On refait les deux sweeps à force réduite", "On fait le 2e sweep en low drive", "On arrête le 1er sweep"], c: 0, why: "Règle des VP à 2 stacks." },
    { q: "Dépassement sur un V2 : quel code au point suivant si le bâti l'exige ?", a: ["V3", "V1", "V5", "V9"], c: 0, why: "V1 → V2 → V3 → V4." },
    { q: "Dépassement sur un V4 :", a: ["Les points suivants sont sautés si le bâti l'exige", "On passe en V5", "On passe en V1", "On continue en V4 sans rien dire"], c: 0, why: "V4, V8, V9 = force minimale." },
    { q: "Quand mesure-t-on un V9 ?", a: ["Si un bâtiment est entre 35 et 50 m", "Toujours", "Jamais", "Si un bâtiment est à moins de 100 m"], c: 0, why: "Et tout V1-V8 à moins de 50 m d'un bâtiment ou d'une structure." },
    { q: "Distance minimale au bâtiment pour vibrer en V3 ?", a: ["Plus de 15 m", "Plus de 35 m", "Plus de 5 m", "Plus de 50 m"], c: 0, why: "V1 35 m, V2 25 m, V3 15 m, V4 5 m." },
    { q: "Où poser l'appareil en priorité ?", a: ["Sur la dalle du bâtiment", "Dans l'herbe du jardin", "Sur le vibrateur", "Dans la voiture"], c: 0, why: "Sinon sol dur, à distance équivalente." },
    { q: "Que contient le rapport de dépassement ?", a: ["L'UID et le numéro dans le vibpath + la raison", "Le nom du propriétaire", "Rien, seule la valeur compte", "Les heures de travail"], c: 0, why: "Chaque PPV au-dessus des limites est reporté." },
    { q: "Quel axe est le plus critique ?", a: ["Vertical (Vz)", "Nord-Sud", "Est-Ouest", "Aucun"], c: 0, why: "Les trois sont surveillés, Vz d'abord." }
  ]
};

/* ---------------- TRAFFIC ---------------- */
APP.MODULES.traffic = {
  title: "Traffic control & signalisation", icon: "cone", color: "#e8862a",
  intro: "Sécuriser le chantier mobile sur route, de nuit et souvent dans le brouillard.",
  lessons: [
    { id: "tc-1", title: "Le dispositif sur route à double sens", min: 5, html: `
      <p>La sécurité du convoi suit la norme <b>VSS 40.886</b> (chantiers mobiles).</p>
      <div data-widget="dispositif"></div>
      <ul>
        <li>Au centre : le ou les <b>vibrateurs</b>, visibles grâce aux gyrophares, éclairages LED et panneau « Attention travaux ».</li>
        <li>Les <b>deux traffic control</b> sont de part et d'autre, avec des <b>palettes vert/rouge rétroréfléchissantes</b> et des <b>bâtons lumineux</b>. Ils se coordonnent <b>par radio</b> pour ouvrir un sens ou l'autre.</li>
        <li><b>Par défaut, s'il n'y a pas de trafic, les deux sens restent fermés.</b></li>
        <li>Panneaux <b>« Travaux »</b> (et <b>60 km/h</b> + fin de limitation hors localité) de chaque côté : <b>au plus 50 m en localité, 150 à 250 m hors localité</b> (schémas DGMR du PHSSE, voir le module HSE traffic control).</li>
        <li>Panneaux de classe <b>R2 ou R3</b> (norme SN 640 871).</li>
      </ul>` },
    { id: "tc-2", title: "Carrefours, chemins et radio", min: 3, html: `
      <ul>
        <li><b>Croisement ou rond-point</b> : des opérateurs supplémentaires bloquent la route secondaire ou toutes les entrées du rond-point jusqu'à ce que le chantier ait quitté la zone.</li>
        <li>Un <b>véhicule mutualisé</b> entre flottes amène ce renfort et déplace les triopans au fil du chantier.</li>
        <li><b>Chemins agricoles / forestiers</b> où l'on ne peut pas se croiser : pas de traffic control ; des triopans « Attention travaux » sont mis <b>en travers aux carrefours</b> précédent et suivant pour fermer le tronçon.</li>
        <li>La <b>fréquence radio des TC</b> leur est réservée ; le vibpusher les prévient des déplacements spéciaux (skip, fin de tronçon, marche arrière).</li>
        <li>Tenue : haute visibilité <b>classe 3</b>, lampe frontale, bâton lumineux.</li>
      </ul>` }
  ],
  quiz: [
    { q: "Pas de voiture en vue : les deux sens sont…", a: ["Fermés", "Ouverts", "Ouverts alternativement toutes les minutes", "Au choix du chauffeur"], c: 0, why: "Par défaut les deux sens restent fermés." },
    { q: "Distance des panneaux hors localité ?", a: ["150 à 250 m", "Au plus 50 m", "20 m", "500 m"], c: 0, why: "Au plus 50 m en localité, 150 à 250 m hors localité." },
    { q: "Quelle norme encadre le chantier mobile ?", a: ["VSS 40.886", "ISO 9001", "SN 640 871 uniquement", "Aucune"], c: 0, why: "SN 640 871 concerne la classe des panneaux." },
    { q: "Le convoi arrive à un rond-point :", a: ["Des opérateurs supplémentaires bloquent toutes les entrées", "On passe sans s'arrêter", "Un seul TC suffit", "On attend le jour"], c: 0, why: "Jusqu'à ce que le chantier ait quitté la zone." },
    { q: "Sur un chemin forestier étroit :", a: ["Triopans en travers aux carrefours avant et après", "Deux TC avec palettes", "Rien n'est nécessaire", "Un TC au milieu du chemin"], c: 0, why: "Le tronçon est fermé à la circulation." },
    { q: "Comment les deux TC se coordonnent-ils ?", a: ["Par radio, sur leur fréquence dédiée", "Par gestes", "Par SMS", "Ils ne se coordonnent pas"], c: 0, why: "Fréquence réservée aux TC." }
  ]
};

/* ---------------- BF ---------------- */
APP.MODULES.bf = {
  title: "Mode basse fréquence (BF)", icon: "wave", color: "#c2410c",
  intro: "Deux nuits particulières, avec d'autres flottes et un autre sweep.",
  lessons: [
    { id: "bf-1", title: "Principe et déroulé", min: 4, html: `
      <ul>
        <li>Une partie de la zone est vibrée une seconde fois en <b>basse fréquence</b>, sur une grille de <b>120 m</b> (une station sur trois des lignes BF, numérotées ligne normale + 2000).</li>
        <li><b>2 flottes de 3 vibrateurs</b> (le vibrateur de réserve est utilisé), code <b>V9</b> : sweep <b>15 s</b> (3 → 8 Hz en 12 s, puis 8 → 20 Hz en 3 s), drive 80 %, 1 stack.</li>
        <li>Environ <b>1 400 points</b>, jusqu'à <b>360 VP par nuit</b>. Les points proches des habitations (V2 à V4) ne sont pas tirés en BF.</li>
        <li>Une nuit par zone (planning du 30/11) : <b>zone Nord le 26/01</b>, <b>zone Sud le 31/01</b>.</li>
        <li>La BF <b>n'utilise pas les hydrophones</b> des lacs.</li>
      </ul>
      <p class="muted">Codes électroniques : BB 8001 (production) / LF 8003 (BF).</p>` }
  ],
  quiz: [
    { q: "Combien de vibrateurs par flotte en BF ?", a: ["3", "2", "1", "6"], c: 0, why: "2 flottes de 3." },
    { q: "Durée du sweep BF ?", a: ["15 s", "36 s", "7 s", "79 s"], c: 0, why: "12 s de 3 à 8 Hz puis 3 s de 8 à 20 Hz." },
    { q: "Pas de la grille BF ?", a: ["120 m", "40 m", "350 m", "20 m"], c: 0, why: "Une station sur trois." },
    { q: "Quel code pour un point BF ?", a: ["V9", "V1", "A1", "K3"], c: 0, why: "V9." },
    { q: "Les points V2-V4 proches des habitations sont-ils tirés en BF ?", a: ["Non", "Oui", "Oui mais à 50 %", "Seulement le week-end"], c: 0, why: "Exclus du mode BF." }
  ]
};

/* ---------------- MECA ---------------- */
APP.MODULES.meca = {
  title: "Vibrateurs : maintenance, parking, ravitaillement", icon: "wrench", color: "#64748b",
  intro: "Des camions prêts chaque soir, sans incident pendant les pleins.",
  lessons: [
    { id: "mec-1", title: "Audit, parking et pleins", min: 4, html: `
      <h4>Audit de démarrage</h4>
      <p>Dans la semaine qui précède les vibrations : audit par similarité radio/câblée. Il vérifie <b>tous les éléments de sécurité des camions</b>, la <b>qualité de la vibration</b> et valide le sweep de production. Rapport + données brutes.</p>
      <h4>Parking</h4>
      <p>Places de stationnement <b>permittées</b>, le plus au centre possible de la zone de tir.</p>
      <h4>Ravitaillement</h4>
      <ul>
        <li>Plein sur la place de stationnement avec une <b>citerne mobile homologuée</b> ; ravitaillement de nuit possible avec la même citerne près des flottes.</li>
        <li>Opérations sensibles : procédures dédiées (transport, plein, gestion d'incident), réalisées <b>uniquement par du personnel formé et autorisé</b>.</li>
      </ul>
      <h4>Procédures de référence</h4>
      <p>IN 317 Vibrator General Operations · IN 318 Ravitaillement camion vibrateur · IN 319 Démarrage et arrêt du vibrateur · IN 320 Distances de sécurité · IN 323 Changement de roue · IN 335 Usage des cuves diesel CEMO. Le détail est dans le module « HSE mécanique, pleins et carburant ».</p>
      <p><b>EPI</b> : gants et lunettes de protection pour tout travail sur les vibrateurs.</p>` }
  ],
  quiz: [
    { q: "Qui peut réaliser un plein de vibrateur ?", a: ["Uniquement du personnel formé et autorisé", "N'importe qui de la flotte", "Le traffic control", "Le chauffeur sans procédure"], c: 0, why: "Procédures IN 318 / 319." },
    { q: "Avec quoi fait-on le plein ?", a: ["Une citerne mobile homologuée", "Des jerricans", "À la station-service la plus proche", "Le camion d'un agriculteur"], c: 0, why: "Sur la place de stationnement." },
    { q: "Quand a lieu l'audit des vibrateurs ?", a: ["La semaine avant le début des vibrations", "Après la fin du projet", "Une fois par mois", "Jamais"], c: 0, why: "Sécurité, qualité de vibration, sweep." },
    { q: "EPI obligatoires pour travailler sur un vibrateur ?", a: ["Gants et lunettes", "Aucun", "Casque de moto", "Masque FFP2"], c: 0, why: "En plus des EPI de l'acquisition." }
  ]
};

/* ---------------- DATA / QC ---------------- */
APP.MODULES.data = {
  title: "Données, QC et délivrables", icon: "db", color: "#7a6fbf",
  intro: "Où vont les données, qui les valide, ce qui part chaque jour au client.",
  lessons: [
    { id: "dat-1", title: "Organisation des données", min: 4, html: `
      <ul>
        <li>Documents sur le serveur interne GTGI (RAID 6, cloné toutes les 24 h) ; données d'acquisition sur <b>2 NAS</b> dans des locaux différents.</li>
        <li>Accès limité aux personnes autorisées ; transmissions entre départements <b>par les responsables uniquement</b>.</li>
      </ul>
      <table class="tbl small">
        <tr><td><code>20-TOPO</code></td><td>Audits, Références, Raw (par jour puis par instrument)</td></tr>
        <tr><td><code>21-DATAS/213-RAW_DATA/Nodes</code></td><td>Fichiers des scanners (assignation capteur-station), un dossier par jour</td></tr>
        <tr><td><code>…/Sources/05-Timebreaks</code></td><td>Horodatages GPS de tous les tirs</td></tr>
        <tr><td><code>…/Sources/06-Sources</code></td><td>Retours vibrateurs (rapports, PSS Force 3)</td></tr>
        <tr><td><code>…/Sources/07-Pilots</code></td><td>Pilotes synthétiques pour corrélation</td></tr>
        <tr><td><code>…/Sources/09-PPV</code></td><td>Données PPV, par jour puis par instrument</td></tr>
        <tr><td><code>21-DATAS/218-QC</code></td><td>Scripts, ProductionQC, DataQC (pptx quotidiens)</td></tr>
      </table>` },
    { id: "dat-2", title: "QC quotidien et validation", min: 5, html: `
      <h4>QC du déploiement</h4>
      <p>Cartographie des stations déployées : coordonnées <b>topo vs scanners</b>. Toute station non assignée est vérifiée sur le terrain. Contrôles : paramètres d'allumage, échantillonnage, horloge GPS, position / ligne-station, batterie.</p>
      <h4>Livré chaque jour avant midi</h4>
      <ul>
        <li>PSS brut et PSS des tirs validés.</li>
        <li><b>Rapport QC Sources</b> : paramètres vibrateurs, points anormaux, positions vs implantation, listes à réacquérir / remesurer.</li>
        <li><b>Rapport QC Spread</b> : posés, ramassés, harvestés ; impacts, batteries ; stock prêt ; prévisionnel +24/+48 h ; statistiques des traces.</li>
        <li><b>Rapport d'avancement</b> : météo, stand-by, production par flotte, incidents.</li>
      </ul>
      <p>La validation interne se fait par l'<b>observer</b> (retours en temps réel) puis le <b>QC</b> ; la validation finale par le <b>Bird Dog</b>.</p>
      <h4>Codes d'annulation des tirs</h4>
      <p>K1 preplot · K2 permitting · K3 survey · K4 QC · K5 acquisition.</p>
      <h4>Livrables finaux</h4>
      <p>Donnée continue, CRG SEGY raw, CRG SEGY nav-merged stacked, SPS finaux, retours vibrateurs bruts et validés, rapport d'acquisition, résultats des audits.</p>` }
  ],
  quiz: [
    { q: "Où sont rangés les timebreaks ?", a: ["21-DATAS/213-RAW_DATA/Sources/05-Timebreaks", "20-TOPO/Raw", "218-QC/00-Scripts", "Sur le bureau"], c: 0, why: "05-Timebreaks." },
    { q: "Les rapports QC sont livrés chaque jour…", a: ["avant midi", "à 20h15", "le lendemain soir", "une fois par semaine"], c: 0, why: "Avant midi, QC source envoyé à 12h." },
    { q: "Qui donne la validation finale de la production ?", a: ["Le Bird Dog (client)", "L'observer", "Le chauffeur", "Le logisticien"], c: 0, why: "Après révision par le représentant client." },
    { q: "Une station apparaît non assignée :", a: ["Elle est vérifiée sur le terrain et l'assignation refaite", "On l'ignore", "On la passe en K1", "On attend la fin du projet"], c: 0, why: "Règle du QC de déploiement." },
    { q: "Code d'un tir annulé pour raison de permittage ?", a: ["K2", "K5", "V2", "G1"], c: 0, why: "K1 preplot, K2 permitting, K3 survey…" }
  ]
};

/* ---------------- PERMIT ---------------- */
APP.MODULES.permit = {
  title: "Permittage", icon: "key", color: "#7a6fbf",
  intro: "Les autorisations qui rendent tout le reste possible, et la relation avec les riverains.",
  lessons: [
    { id: "per-1", title: "Obtenir et enregistrer une autorisation", min: 5, html: `
      <p>Le projet couvre 68 communes ; le permittage des parcelles privées est coordonné par Geo2X avec 6 permitteurs terrain.</p>
      <h4>Procédure</h4>
      <ol class="steps">
        <li><b>Visite sur place</b> : expliquer le projet, montrer les emplacements et <b>un node</b>, laisser un <b>flyer</b>.</li>
        <li>Personne ? Flyer + carte de visite dans la boîte aux lettres.</li>
        <li>Sans réponse <b>après une semaine</b> : seconde visite.</li>
        <li>Autorisation <b>orale privilégiée</b> (écrite si risque de complication), contacts toujours relevés.</li>
      </ol>
      <h4>Types d'accès</h4>
      <p><span class="tag">Source et capteur</span> <span class="tag">Capteurs uniquement</span> <span class="tag">Sources uniquement</span> <span class="tag">Passage uniquement</span> <span class="tag red">NO GO</span></p>
      <h4>Enregistré par parcelle</h4>
      <p>EGRID, commune, n° de parcelle, type ; permitteur, statut, accès, date et type d'accord ; cultures, sensibilité, besoin d'être prévenu ; exploitant et propriétaire ; clés / codes et consignes pour l'équipe de production.</p>
      <p><b>Matériel</b> : gilet orange GTGI, véhicule GTGI, lettre de mandat SGE, un capteur, cartes de visite, flyers, tablette avec l'application, téléphone dédié, autorisations papier.</p>` },
    { id: "per-2", title: "Permit online, réclamations et dégâts", min: 5, html: `
      <h4>Pendant la pose</h4>
      <ul>
        <li>Recontacter ceux qui veulent être prévenus ; rendez-vous pour <b>portails et barrières</b>.</li>
        <li>Faire respecter sur le terrain les <b>consignes des propriétaires</b> ; aider les équipes (retraits de capteurs ou flags sur demande…).</li>
      </ul>
      <h4>Pendant les tirs (nuit)</h4>
      <ul>
        <li>Garantir les accès des vibrateurs dans les zones fermées (clés).</li>
        <li><b>Accueillir riverains et curieux</b>, calmer les personnes gênées par les nuisances nocturnes.</li>
        <li>Comme tout le monde : tenir les tiers hors de la zone dangereuse.</li>
      </ul>
      <h4>Réclamations</h4>
      <ul>
        <li><b>Cultures</b> : visite avec l'exploitant, estimation (ornières…), photos, montant selon les barèmes, suivi des remises en état.</li>
        <li><b>Bâti</b> : récupérer position, date-heure et <b>valeur PPV</b> auprès de l'acquisition, rapport de préavis, visite et documentation.</li>
      </ul>
      <div class="callout">Hotline publique : <b data-widget="hotline"></b> (sur les flyers et tous-ménages). Chaque permitteur a aussi son numéro, donné aux personnes directement concernées.</div>` }
  ],
  quiz: [
    { q: "Personne à la maison lors de la première visite :", a: ["Flyer + carte de visite, seconde visite après une semaine", "On considère que c'est accordé", "On revient le lendemain à 6h", "On pose quand même"], c: 0, why: "Procédure de permittage." },
    { q: "Quel type d'autorisation est privilégié ?", a: ["Orale (écrite si complication possible)", "Toujours écrite et signée", "Par SMS", "Aucune, l'autorisation cantonale suffit"], c: 0, why: "Orale, enregistrée dans l'application." },
    { q: "Une parcelle « passage uniquement » permet :", a: ["De traverser, sans poser ni vibrer", "De poser des capteurs", "De vibrer", "Rien du tout"], c: 0, why: "Cinq types d'accès possibles." },
    { q: "Pour une plainte de fissure sur un bâtiment, on récupère :", a: ["Position, date-heure et valeur PPV", "Le nom du chauffeur uniquement", "Rien, on refuse", "Les heures Clockify"], c: 0, why: "Avant le rapport de préavis." },
    { q: "Que montre-t-on au propriétaire lors de la visite ?", a: ["Les emplacements prévus et un node", "Le contrat SGE complet", "Les données sismiques", "Rien"], c: 0, why: "Explication + node + flyer." }
  ]
};

/* ---------------- LACUSTRE ---------------- */
APP.MODULES.lacustre = {
  title: "Acquisition lacustre", icon: "boat", color: "#0e7490",
  intro: "Ce qui se passe sur les lacs, sous-traité à S3.",
  lessons: [
    { id: "lac-1", title: "Airgun et hydrophones", min: 3, html: `
      <ul>
        <li><b>Lac de Morat</b> : 6 138 tirs, 710 hydrophones — airgun du <b>18 au 25/01</b>.</li>
        <li><b>Lac de Neuchâtel</b> : 4 023 tirs, 586 hydrophones — airgun du <b>08 au 13/02</b>.</li>
        <li>Tirs <b>de jour</b>, environ <b>1 000 par jour</b> ; interligne 180 m, intertir 10 m. Hydrophones : interligne 280 m, intertrace 60 m.</li>
        <li>Les hydrophones sont posés d'abord à Morat (avant le 18/01), puis <b>transférés</b> vers Neuchâtel au fil de leur libération.</li>
        <li>Bases : <b>Vully-les-Lacs</b> (Morat) et <b>Estavayer-le-Lac</b> (Neuchâtel).</li>
        <li>Morat est traité en premier pour libérer les hydrophones ; la BF ne les utilise pas.</li>
      </ul>` }
  ],
  quiz: [
    { q: "Les tirs airgun ont lieu…", a: ["de jour", "de nuit", "le dimanche", "en même temps que la BF"], c: 0, why: "Environ 1 000 tirs par jour." },
    { q: "Quel lac est tiré en premier ?", a: ["Morat", "Neuchâtel", "Les deux en même temps", "Bienne"], c: 0, why: "Pour libérer les hydrophones." },
    { q: "Combien d'hydrophones au total ?", a: ["1 296", "47 000", "710", "10 161"], c: 0, why: "Morat 710 + Neuchâtel 586." }
  ]
};

/* ---------------- HSE (poste) ---------------- */
APP.MODULES.hse = {
  title: "HSE : animer la sécurité du projet", icon: "shield", color: "#d64545",
  intro: "Les points d'attention par département pour le personnel HSE et l'encadrement.",
  lessons: [
    { id: "hse-1", title: "Inductions et suivi", min: 4, html: `
      <ul>
        <li>Chaque arrivant suit l'<b>induction</b> : objectifs, zone, règles générales, <b>MEDEVAC</b>, planning, canaux de communication, organisation quotidienne, puis risques / procédures / contacts / EPI du poste.</li>
        <li>Toolbox quotidien (20h15 pour les tirs), suivi des EPI fournis (haute visibilité, gants, protections auditives, frontales) et rappel des chaussures personnelles.</li>
        <li>Analyse de risque complète dans le <b>plan HSSE (PHSE)</b> ; tableaux de risques par département dans le PEP.</li>
      </ul>
      <h4>Points d'attention par département</h4>
      <table class="tbl small">
        <tr><th>Département</th><th>À surveiller</th></tr>
        <tr><td>Topographie</td><td>Travail seul en forêt, chasse, bûcheronnage, pentes, signalisation en bord de route, sortie avant la nuit.</td></tr>
        <tr><td>Nodes</td><td>Pentes &gt; 30° seulement si l'on est à l'aise, &gt; 35° interdit, bord de route, manutention au dépôt (chaussures de sécurité).</td></tr>
        <tr><td>Vibro</td><td>Distances aux vibrateurs, marches arrière, chantier mobile VSS 40.886, nuit / froid / brouillard, ravitaillement (personnel formé).</td></tr>
        <tr><td>Tous</td><td>Conduite (verglas, fatigue après la nuit), trottinette (casque + gilet), tiers près des machines.</td></tr>
      </table>` }
  ],
  quiz: [
    { q: "Quel document contient l'analyse de risque complète ?", a: ["Le plan HSSE (PHSE)", "Le DPR", "Le fichier SPS", "La fiche mémo sweep"], c: 0, why: "Le PEP résume, le PHSE détaille." },
    { q: "Que doit couvrir l'induction ?", a: ["Notamment le MEDEVAC et les risques du poste", "Uniquement les horaires", "Seulement Clockify", "Rien, elle est facultative"], c: 0, why: "Induction obligatoire à la mobilisation." },
    { q: "Ravitaillement des vibrateurs :", a: ["Personnel formé et autorisé uniquement", "Toute personne disponible", "Interdit la nuit", "Fait par le client"], c: 0, why: "Procédures dédiées." }
  ]
};

/* ---------------- LOGISTIQUE ---------------- */
APP.MODULES.logistique = {
  title: "Logistique & véhicules", icon: "box", color: "#64748b",
  intro: "Bases, véhicules, consommables et logements.",
  lessons: [
    { id: "log-1", title: "Bases et véhicules", min: 4, html: `
      <ul>
        <li>Bureaux : <b>Yverdon-les-Bains</b> (8 NESTs). Base logistique : <b>Payerne</b>. Bases lacustres : Estavayer-le-Lac, Vully-les-Lacs.</li>
        <li>Logements dans la zone pour le <b>personnel de nuit</b> (éviter les longs trajets en fin de nuit) ; hôtels pour certains externes.</li>
      </ul>
      <table class="tbl small">
        <tr><th>Véhicules</th><th>Fonction</th><th>Nb</th></tr>
        <tr><td>Vibrateur Mark IV</td><td>6 en production + 2 réserve</td><td>8</td></tr>
        <tr><td>Line crew</td><td>Pose / ramassage (1 par équipe)</td><td>10</td></tr>
        <tr><td>Relayout / line check / S&R</td><td>Harvest, contrôle, recherche</td><td>5</td></tr>
        <tr><td>Flottes de nuit</td><td>Vibpusher, PPV, TC, chef de nuit, mécaniciens</td><td>6</td></tr>
        <tr><td>SUV / service</td><td>Management, HSE, logistique</td><td>3</td></tr>
        <tr><td>Topographie</td><td>Topographes et assistants</td><td>selon besoin</td></tr>
      </table>
      <h4>Consommables à suivre</h4>
      <p>Flags et sprays bleus / rouges, sucettes (parcelles avec animaux), jalons, rubalise ; spikes ; signalisation (triopans, palettes, bâtons lumineux) ; EPI fournis ; carburant (citerne homologuée).</p>
      <p>Démobilisation de la base et du matériel jusqu'au <b>17/03</b>.</p>` }
  ],
  quiz: [
    { q: "Pourquoi loger le personnel de nuit dans la zone ?", a: ["Éviter les longs trajets en fin de nuit", "C'est moins cher", "Pour le permittage", "Ce n'est pas prévu"], c: 0, why: "Sécurité routière après la nuit." },
    { q: "Combien de véhicules line crew ?", a: ["10, un par équipe", "3", "20", "1"], c: 0, why: "Un par équipe en production." },
    { q: "Jusqu'à quand dure la démobilisation ?", a: ["17 mars", "3 mars", "31 décembre", "30 avril"], c: 0, why: "Fin de démobilisation le 17/03." }
  ]
};
