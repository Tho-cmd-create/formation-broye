/* ============================================================
   Onglet « À retenir » : l'essentiel à ne pas oublier pendant le projet.
   Sources : induction Layout du 07/12 (v2), tuto timetracking, règles de
   circulation de la base de Payerne (04/12), plan d'accès de la base.
   ============================================================ */
window.APP = window.APP || {};
(function () {
  function fig(src, cap) { return '<figure class="fig"><img src="' + src + '" alt="" loading="lazy"><figcaption>' + cap + "</figcaption></figure>"; }
  APP.ESSENTIEL = {
    title: "À retenir",
    sub: "Les choses vraiment importantes à ne pas oublier pendant tout le projet.",
    cards: [
      { id: "ess-time", icon: "clock", color: "#3b82c4", title: "Timetracking : mes heures, chaque jour", html: `
        <div class="ess-key"><a class="btn" href="https://timetracking.geo2x.com/" target="_blank" rel="noopener">Ouvrir timetracking.geo2x.com</a></div>
        <ul>
          <li><b>Qui ?</b> Tout le personnel CDM. Les internes GTGI continuent sur <b>Clockify</b>, projet <b>124030-SGE-Broye</b>.</li>
          <li><b>Quand ?</b> <b>Tous les jours, le soir au plus tard.</b> Pas à la fin de la semaine.</li>
          <li><b>Combien ?</b> Au moins <b>2 fiches par jour</b> : le matin et l'après-midi. La pause de midi ne se saisit pas.</li>
          <li><b>Connexion</b> : identifiant <b>prénom.nom</b> sans accent ; le mot de passe initial est donné à l'induction, on le change à la première connexion.</li>
        </ul>
        <table class="tbl small">
          <tr><th>Champ</th><th>À mettre</th></tr>
          <tr><td>Créer une fiche</td><td>bouton « Play » en haut à droite du tableau de bord</td></tr>
          <tr><td>De / Fin</td><td>heures réelles (taper 730 pour 07:30, 1200 pour 12:00)</td></tr>
          <tr><td>Client</td><td><b>2-GTGI</b></td></tr>
          <tr><td>Projet</td><td><b>124030-SGE-Broye</b></td></tr>
          <tr><td>Activité (pose / ramassage)</td><td><b>131-Chantier-Pose + Ramassage</b></td></tr>
        </table>
        <p class="small">Exemple d'une journée type : 07:30-12:00 puis 13:00-17:30. Pour corriger : menu <b>Suivi du temps → Mes fiches de temps</b>. Un problème d'accès : <b>admin-broye@gtgi.ch</b>.</p>` },

      { id: "ess-risk", icon: "shield", color: "#d64545", title: "Risk report : signaler pour progresser", html: `
        <div class="ess-split">
          <div>
            <p><b>Tout le monde signale, tous les jours</b> : ce qui est dangereux, ce qui a failli mal tourner, et aussi ce qui peut être amélioré. Chaque report entre dans le registre d'actions et il est suivi jusqu'à sa résolution.</p>
            <div class="ess-key"><a class="btn" href="https://hsereport.geo2x.com" target="_blank" rel="noopener">Ouvrir hsereport.geo2x.com</a></div>
            <p class="small">À mettre en favori sur son téléphone. Une carte d'amélioration continue papier fait aussi l'affaire.</p>
          </div>
          <figure class="ess-qr"><img src="img/qr_riskreport.png" alt=""><figcaption>Scanner pour ouvrir</figcaption></figure>
        </div>
        <table class="tbl small">
          <tr><th>Type</th><th>Exemple</th></tr>
          <tr><td><b>Amélioration</b></td><td>un meilleur rangement des racks dans le véhicule</td></tr>
          <tr><td><b>Anomalie</b></td><td>triopan manquant, rack abîmé, jerrican qui fuit</td></tr>
          <tr><td><b>Presqu'accident</b></td><td>une voiture frôle un équipier en bord de route</td></tr>
          <tr><td><b>Accident</b></td><td>d'abord sécuriser et alerter, prévenir le chef tout de suite, <b>puis</b> faire le report</td></tr>
        </table>
        <ol>
          <li>Ouvrir l'appli (ou prendre une carte papier).</li>
          <li>Décrire : type, phase, secteur, ce qui s'est passé (où, quand, quoi), action prise sur le moment.</li>
          <li>Si une action corrective est nécessaire : la proposer, avec son importance et son délai.</li>
          <li>Envoyer : le responsable HSSE l'inscrit au registre, suit l'action, et le retour se fait en toolbox.</li>
        </ol>
        <div class="callout">Signaler n'est pas dénoncer : on corrige une situation, pas une personne. Un presqu'accident signalé aujourd'hui, c'est un accident évité demain.</div>` },

      { id: "ess-base", icon: "pin", color: "#2f8f83", title: "Base de Payerne : plan et règles", html: `
        <p><b>GTGI, site swisspor Payerne SA, Halle K</b><br>Rue de la Boverie 51, 1530 Payerne (VD)</p>
        <div class="ess-key"><a class="btn" href="https://www.google.com/maps?q=46.81439,6.93151" target="_blank" rel="noopener">Itinéraire (Google Maps)</a></div>
        <div class="figs row">${fig("img/base_circulation.jpg", "Circulation sur le site : vert = pour entrer et aller au parking ou au dépôt, bleu = pour sortir. Zone rose : chariots élévateurs. Bande rouge : voies ferrées, interdit.")}${fig("img/base_acces.jpg", "Plan d'accès de la base, Rue de la Boverie 51 à Payerne.")}</div>
        <h4>Entrer et circuler</h4>
        <ul>
          <li><b>Toujours entrer par le portail d'entrée et sortir par le portail de sortie.</b> Ils sont ouverts le jour, fermés la nuit.</li>
          <li>Portail fermé : badge dans la boîte à clés GTGI, à droite du portail sous le couvert. On ouvre, on passe, on referme et on remet le badge. <b>Les codes sont donnés à l'induction</b> : ne les écrivez nulle part.</li>
          <li><b>20 km/h maximum.</b> Suivre le cheminement vert pour aller au parking ou au dépôt, le bleu pour sortir.</li>
          <li>Zone rose : beaucoup de <b>chariots élévateurs</b>. Soyez attentifs, <b>priorité aux chariots</b>.</li>
        </ul>
        <h4>Se garer</h4>
        <ul>
          <li>Tous les véhicules, <b>professionnels comme privés</b>, sur notre parking attribué : 4 espaces, on se gare <b>les uns derrière les autres</b>.</li>
          <li>On laisse <b>les clés de tous les véhicules, y compris privés</b>, dans les boîtes à clés dédiées.</li>
          <li><b>Interdit de se garer devant le bureau</b> : on y va à pied depuis le parking.</li>
        </ul>
        ${'<div class="figs row">' + fig("img/base_parking.jpg", "Le parking GTGI sous le couvert : on se gare les uns derrière les autres.") + fig("img/base_depot.jpg", "Le dépôt (porte rouge) : arrêt seulement pour charger et décharger. Jamais entre le mur et les voies (croix rouge).") + "</div>"}
        <h4>Dépôt et voies ferrées</h4>
        <ul>
          <li>Devant le dépôt : <b>arrêt uniquement pour charger et décharger</b>, 3 places de chaque côté de la porte rouge. <b>Ne pas stationner sur le carré jaune.</b></li>
          <li><b>Interdiction formelle de circuler ou de se garer entre le mur du dépôt et les voies ferrées.</b></li>
          <li>Entre le parking et le dépôt, on ne dépasse jamais la <b>ligne jaune</b> qui marque l'espace des voies : <b>des trains passent à partir de janvier</b>.</li>
        </ul>
        <h4>Fumer</h4>
        <p><b>Uniquement devant l'entrée du bureau.</b> Formellement interdit sur le reste du site.</p>` },

      { id: "ess-jour", icon: "calendar", color: "#e8862a", title: "Ma journée type (équipes de jour)", html: `
        <table class="tbl small">
          <tr><td><b>7h30</b></td><td>À la base de Payerne : toolbox sécurité, chargement (nodes, GPS, consommables), log matériel rempli par le chef d'équipe.</td></tr>
          <tr><td><b>Journée</b></td><td>Suivre le programme de l'équipe (KMZ reçu la veille), respecter le permittage. Pause de midi : 1 h.</td></tr>
          <tr><td><b>Avant de rentrer</b></td><td><b>Envoyer les fichiers GPS et les rapports de déploiement depuis le terrain</b>, le plus tôt possible, et l'annoncer sur le groupe (n° d'équipe, nombre de fichiers, nom du GPS).</td></tr>
          <tr><td><b>17h00</b></td><td>Retour à la base : déchargement, matériel de valeur retiré des véhicules, <b>mise en charge</b> (scanneurs, radios, contrôleurs, batteries GPS), consommables du lendemain.</td></tr>
          <tr><td><b>Le soir</b></td><td><b>Timetracking</b>, carnet de bord du véhicule, tickets de carburant et de parking au bureau, déchets triés. Panne ou témoin allumé : prévenir.</td></tr>
        </table>
        <p class="small">3 radios par équipe : fragiles et chères. Flyers avec le numéro de la hotline pour les habitants et les curieux. Propriétaire ou question de permittage : le <b>Permit on-line</b>.</p>` },

      { id: "ess-urg", icon: "phone", color: "#b91c1c", title: "Urgences", html: `
        <div data-widget="urgences"></div>
        <p><b>Accident : STOP</b> → sécuriser → alerter (144) → secourir → informer le chef. Ne pas déplacer un blessé au dos ou à la nuque.</p>
        <p class="small">Hôpitaux 24 h/24 : HIB Payerne (av. de la Colline 3) et HFR Fribourg (Villars-sur-Glâne). Fiche MEDEVAC et carte des hôpitaux dans chaque véhicule. Le détail est dans le module Sécurité.</p>` }
    ]
  };
})();
