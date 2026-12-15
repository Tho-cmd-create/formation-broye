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
            <p><b>Tout le monde signale, tous les jours</b> : ce qui est dangereux, ce qui a failli mal tourner, et aussi ce qui peut être amélioré. <b>Tout de suite, avec une photo.</b> Chaque report entre dans le registre d'actions de GTGI et il est suivi jusqu'à sa résolution.</p>
            <div class="ess-key"><a class="btn" href="https://hsereport.geo2x.com" target="_blank" rel="noopener">Ouvrir hsereport.geo2x.com</a></div>
            <p class="small">À mettre en favori sur son téléphone (boutons FR / EN en haut du formulaire). Une carte d'amélioration continue papier fait aussi l'affaire.</p>
          </div>
          <figure class="ess-qr"><img src="img/qr_riskreport.png" alt=""><figcaption>Scanner pour ouvrir</figcaption></figure>
        </div>
        <p>7 types d'observation dans l'appli :</p>
        <table class="tbl small">
          <tr><th>Type</th><th>C'est quoi ?</th><th>Exemple</th></tr>
          <tr><td><b>Amélioration</b></td><td>une idée, une bonne pratique à partager</td><td>un meilleur rangement des racks dans le véhicule</td></tr>
          <tr><td><b>Anomalie</b></td><td>une situation ou un matériel non conforme</td><td>triopan manquant, rack abîmé, jerrican qui fuit</td></tr>
          <tr><td><b>Accident évité de justesse</b> · <b>Incident évité de justesse</b></td><td>ça aurait pu blesser, casser ou polluer</td><td>une voiture frôle un équipier en bord de route</td></tr>
          <tr><td><b>Accident</b></td><td>une personne blessée, accident de la route</td><td></td></tr>
          <tr><td><b>Incident</b></td><td>dégât, panne, vol, sans blessé</td><td></td></tr>
          <tr><td><b>Incident environnemental</b></td><td>fuite, pollution</td><td></td></tr>
        </table>
        <p><b>Accident ou incident : d'abord sécuriser et alerter, prévenir le chef, puis faire le report.</b></p>
        <h4>Comment faire ? 4 étapes</h4>
        <ol>
          <li>Ouvrir hsereport.geo2x.com (ou prendre une carte papier).</li>
          <li><b>Projet</b> : son nom, projet <b>124030-SGE-Broye</b>, site, chef de mission, date ; puis la source de l'observation, le type, la phase et le ou les départements concernés.</li>
          <li><b>Décrire</b> l'événement le plus précisément possible (<b>jusqu'à 5 photos</b>) et les actions correctives prises sur le moment.</li>
          <li><b>Option</b> : suggérer des actions correctives à faire ensuite, avec leur importance et leur délai (de « basse, dans l'année » à « très haute, dans la journée »), puis <b>envoyer</b>. Le responsable HSSE l'inscrit au registre, suit l'action, et le retour se fait en toolbox.</li>
        </ol>
        <div class="figs row compact"><figure class="fig"><img src="img/rr_form_1.jpg" alt="" loading="lazy"><figcaption>Le formulaire (version FR) : projet, source et type d'observation.</figcaption></figure><figure class="fig"><img src="img/rr_form_2.jpg" alt="" loading="lazy"><figcaption>Phase et département(s) concerné(s).</figcaption></figure><figure class="fig"><img src="img/rr_form_3.jpg" alt="" loading="lazy"><figcaption>Description de l'événement, photos et action prise.</figcaption></figure><figure class="fig"><img src="img/rr_form_4.jpg" alt="" loading="lazy"><figcaption>Suivi : importance × délai et correction proposée.</figcaption></figure></div>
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
        <p><b>7h30 – 17h30</b>, 1 h de pause incluse. Départ et retour : base de Payerne.</p>
        <table class="tbl small">
          <tr><td><b>7h30</b></td><td>À la base de Payerne : toolbox sécurité, chargement (nodes, GPS, consommables), log matériel rempli par le chef d'équipe. <b>Tour du véhicule</b> avant de partir.</td></tr>
          <tr><td><b>Journée</b></td><td>Suivre le programme de l'équipe (reçu la veille), respecter le permittage. Pause de midi : 1 h.</td></tr>
          <tr><td><b>Avant 17h</b></td><td><b>Envoyer les fichiers GPS et les rapports de déploiement Stryde</b> depuis le terrain et l'annoncer sur le groupe de la pose. Points non posés ou déplacés : les signaler au chef.</td></tr>
          <tr><td><b>17h00</b></td><td>Retour à la base, tour du véhicule, déchargement, <b>mise en charge</b>.</td></tr>
          <tr><td><b>17h30</b></td><td>Fin de journée, une fois les consignes du soir faites.</td></tr>
        </table>
        <h4>Les consignes du soir (Layout)</h4>
        <ul class="checklist">
          <li>Navigator : <b>Settings &gt; Data &gt; Export</b> (« Clear Data » coché).</li>
          <li>Tablette Stryde connectée à un hotspot, ouvrir <b>AutoSync</b> → bouton « Sync ».</li>
          <li>EMLID : <b>exporter les données</b> en sauvegarde.</li>
          <li>GPS, contrôleur, INIT et tablette <b>branchés</b> ; scanneurs, radios et batteries GPS en charge. Vérifier que tout charge.</li>
          <li>Racks Stryde vides <b>complétés (9 rangées)</b> et rangés. Matériel de valeur retiré des véhicules.</li>
          <li>Véhicule <b>propre et vide</b>, déchets triés ; carnet de bord rempli ; tickets de carburant et de parking au bureau.</li>
          <li>Véhicule garé sur le parking de la base, <b>clés dans la boîte à clés</b>.</li>
          <li><b>Timetracking</b> rempli.</li>
        </ul>
        <h4>Les véhicules</h4>
        <ul>
          <li><b>Tour du véhicule</b> pour contrôle avant de partir et en rentrant.</li>
          <li><b>Manœuvre accompagnée</b> : quelqu'un guide la marche arrière.</li>
          <li><b>Interdit de fumer dans les véhicules.</b></li>
          <li>Carnet de bord rempli <b>chaque jour et à chaque changement de chauffeur</b>. Panne, témoin allumé, bruit suspect : prévenir.</li>
        </ul>
        <p class="small">3 radios par équipe : fragiles et chères. Le soir, le bureau traite les données, contrôle la production et envoie le programme du lendemain à chaque équipe. Flyers avec le numéro de la hotline pour les habitants et les curieux.</p>` },

      { id: "ess-urg", icon: "phone", color: "#b91c1c", title: "Urgences", html: `
        <div data-widget="urgences"></div>
        <p><b>Accident : STOP</b> → sécuriser → alerter (144) → secourir → informer le chef. Ne pas déplacer un blessé au dos ou à la nuque.</p>
        <p class="small">Hôpitaux 24 h/24 : HIB Payerne (av. de la Colline 3) et HFR Fribourg (Villars-sur-Glâne). Fiche MEDEVAC et carte des hôpitaux dans chaque véhicule. Le détail est dans le module Sécurité.</p>` }
    ]
  };
})();
