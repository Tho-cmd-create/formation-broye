/* ============================================================
   HSE : tronc commun sécurité + modules HSE par famille de postes.
   Sources : PHSSE v2 du 01/12/2026, IN 230, 235, 240, 241, 265, 270, 280,
   317, 318, 319, 320, 323, 333, 335, schémas DGMR / VSS 40 886.
   ============================================================ */
window.APP = window.APP || {};
APP.MODULES = APP.MODULES || {};

(function () {
  function fig(src, cap) { return '<figure class="fig"><img src="' + src + '" alt="" loading="lazy"><figcaption>' + cap + "</figcaption></figure>"; }
  function sv(name, cap) { return '<figure class="fig svgfig"><div class="figsvg">{{svg:' + name + "}}</div><figcaption>" + cap + "</figcaption></figure>"; }
  function row() { return '<div class="figs row">' + [].slice.call(arguments).join("") + "</div>"; }
  function one(x) { return '<div class="figs">' + x + "</div>"; }

  /* ---------- EPI (tableau du PHSSE, chapitre 5) ---------- */
  APP.EPI = {
    cols: ["Topographie", "Équipe de ligne", "Chauffeur vibrateur", "Mécanicien", "PPV", "Traffic control", "Invités", "Base vie : levage", "Base vie : manutention"],
    rows: [
      ["Vêtements haute visibilité classe 3", [1, 1, 1, 1, 1, 1, 1, 1, 1]],
      ["Chaussures de sécurité", [0, 0, 1, 1, 1, 1, 1, 1, 1]],
      ["Casque", [0, 0, 0, 0, 0, 0, 0, 1, 0]],
      ["Lunettes de sécurité / visière", [0, 0, 2, 1, 0, 0, 0, 1, 1]],
      ["Protection auditive", [0, 0, 1, 1, 1, 1, 0, 0, 0]],
      ["Gants", [0, 1, 1, 1, 0, 0, 0, 1, 1]],
      ["Lampe frontale / torche", [0, 0, 1, 1, 1, 1, 0, 0, 0]],
      ["Bâton lumineux", [0, 0, 0, 0, 0, 1, 0, 0, 0]]
    ],
    note2: "en maintenance",
    /* colonne du tableau utilisée pour chaque poste (la plus proche quand le poste n'y figure pas) */
    map: {
      "topo": 0, "topo-assist": 0, "topo-chef": 0,
      "linecrew": 1, "relayout": 1, "linecheck": 1, "sr": 1, "noise": 1, "permit": 1, "resp-permit": 1, "demob": 8,
      "vib-driver": 2, "vib-reserve": 2, "vibpush": 2, "rabbit": 2, "chef-nuit": 2,
      "meca": 3, "vibtech": 3, "ppv": 4, "tc": 5,
      "observer": 6, "qc": 6, "sig": 6, "hse": 6, "mgmt": 6,
      "data": 8, "logistique": 8, "lacustre": 7
    }
  };

  /* ================= TRONC COMMUN ================= */
  APP.MODULES.securite = {
    title: "Sécurité (HSSE) : les fondamentaux", icon: "shield", color: "#d64545",
    intro: "Les règles du plan HSSE qui s'appliquent à tout le monde, de jour comme de nuit. Le risque n°1 du projet : travailler sur et à côté des routes ouvertes.",
    lessons: [
      { id: "sec-1", title: "Les règles d'or", min: 5, html: `
        <p>Les objectifs HSSE du projet sont simples : <b>aucun blessé</b> (employé ou tiers), <b>aucun incident environnemental</b>, <b>aucun accident routier</b>, <b>aucune infraction</b> au code de la route. Ils s'appliquent à tous, sous-traitants compris (Geo2X, GTGI SASU, RealtimeSeismic, S3).</p>
        <h4>Ce que chacun s'engage à faire</h4>
        <ul>
          <li>Suivre l'<b>induction</b> avant de commencer, puis le <b>toolbox meeting quotidien</b> (obligatoire) : programme du jour, risques du moment, retours de la veille.</li>
          <li><b>Droit d'arrêt</b> : si une tâche vous paraît dangereuse (terrain, matériel, environnement), <b>vous pouvez l'interrompre à tout moment et y renoncer</b>. On analyse ensuite avec le HSE et le chef d'équipe pour trouver une façon sûre de la faire.</li>
          <li><b>Signaler</b> toute situation dangereuse, tout presque-accident, mais aussi les bonnes idées : c'est la base de l'amélioration continue.</li>
          <li><b>Prendre son temps</b> : en hiver (gel, neige, brouillard), ralentir est la règle.</li>
        </ul>
        <h4>Alcool, drogues, médicaments (IN 230)</h4>
        <ul>
          <li><b>Tolérance zéro</b> : aucune trace d'alcool ou de drogue au travail, quelle que soit la quantité.</li>
          <li>Des <b>contrôles aléatoires</b> peuvent avoir lieu, et un contrôle est fait <b>après tout incident</b>. <b>Refuser un contrôle = contrôle positif</b>.</li>
          <li>Vous prenez un <b>médicament</b> qui peut altérer votre vigilance ? <b>Signalez-le à votre superviseur</b> : on vous trouve un remplaçant pour la conduite si besoin.</li>
        </ul>
        <h4>Aptitude au travail (IN 235)</h4>
        <p>Si votre capacité de travail change (blessure, maladie, fatigue importante), <b>prévenez votre responsable</b>. On peut être apte, inapte, ou apte avec des restrictions précises et limitées dans le temps.</p>` },

      { id: "sec-2", title: "Vos EPI", min: 4, html: `
        <p>Les EPI dépendent du poste. Le tableau ci-dessous est celui du plan HSSE ; <b>les colonnes de votre poste sont surlignées</b>.</p>
        <div data-widget="epi"></div>
        <ul>
          <li><b>Haute visibilité classe 3 pour tout le monde</b>, de jour comme de nuit. La nuit : <b>pantalon et haut</b> classe 3.</li>
          <li><b>Fournis</b> : vêtements haute visibilité, gants, protections auditives, lampes frontales. <b>Chaussures de sécurité ou de marche : à apporter.</b></li>
          <li><b>Trottinette électrique</b> : casque et gilet réfléchissant obligatoires, quel que soit le trajet.</li>
          <li>Un EPI abîmé, perdu ou inadapté se remplace : demandez à la logistique ou au HSE.</li>
        </ul>` },

      { id: "sec-3", title: "Travailler en bord de route", min: 6, html: `
        <p>C'est <b>le risque majeur du projet</b> : topographie, pose et ramassage des capteurs, et surtout les tirs se font sur et le long de routes <b>que l'on ne peut pas fermer</b>. Trois parades : la <b>signalisation</b> (norme VSS 40 886 et schémas de la DGMR), la <b>haute visibilité classe 3</b>, et <b>plus de personnel</b> dans les secteurs à fort trafic.</p>
        <h4>Les panneaux à connaître</h4>
        ${row(sv("travaux", "« Travaux » : annonce le chantier"), sv("v60", "Limitation à 60 km/h (hors localité)"), sv("fin60", "Fin de la limitation à 60 km/h"))}
        ${row(sv("palette", "Palette à faces alternantes : rouge = on s'arrête, vert = on passe"), sv("deviation", "Obstacle à contourner par la gauche (à l'arrière des camions)"))}
        <h4>Où les poser</h4>
        <ul>
          <li><b>En localité</b> (50 km/h ou moins) : panneau « Travaux » <b>au plus à 50 m</b> du chantier, de chaque côté.</li>
          <li><b>Hors localité</b> : « Travaux » + <b>60 km/h</b> + fin de limitation, <b>150 à 250 m</b> avant le chantier, de chaque côté.</li>
          <li>Le 60 km/h se pose <b>dès le panneau d'entrée de localité</b> ; ne jamais poser une fin de 60 km/h <b>dans</b> une zone déjà limitée plus bas (dans un village, par exemple).</li>
          <li>Laisser une voie libre de <b>3,50 m recommandés, 3 m minimum</b>.</li>
        </ul>
        ${row(fig("img/hse_sig_localite.jpg", "Schéma DGMR : travaux de courte durée EN localité (panneaux au plus à 50 m)."), fig("img/hse_sig_hors.jpg", "Schéma DGMR : travaux de courte durée HORS localité (60 km/h, panneaux à 150-250 m)."))}
        <h4>À pied le long de la route</h4>
        <ul>
          <li>On se déplace <b>sur la banquette</b>, jamais sur la chaussée, et on se gare en sécurité.</li>
          <li>Le <b>brouillard</b> est fréquent : il réduit la visibilité de jour comme de nuit. Redoublez de vigilance.</li>
          <li>Rappel quotidien au toolbox : <b>le risque reste élevé même avec la signalisation</b>.</li>
        </ul>` },

      { id: "sec-4", title: "Conduite", min: 5, html: `
        <p>Le transport routier est l'un des risques majeurs de tout travail sur le terrain. <b>Le conducteur est responsable</b> de son véhicule, de ses passagers, de son chargement et des autres usagers.</p>
        <h4>Vitesses maximales du projet</h4>
        <table class="tbl small">
          <tr><th>Type de route</th><th>Maximum</th></tr>
          <tr><td>Chemins forestiers / agricoles non goudronnés</td><td><b>30 km/h</b></td></tr>
          <tr><td>Petites routes sans ligne blanche centrale, même hors localité</td><td><b>50 km/h</b></td></tr>
          <tr><td>Routes avec ligne blanche centrale</td><td>la limitation indiquée, <b>80 km/h au plus</b></td></tr>
          <tr><td>Autoroute (Suisse)</td><td>120 km/h, souvent réduit à 100 ou 80 ; radars fréquents et non annoncés</td></tr>
        </table>
        <h4>Avant de partir</h4>
        <ul>
          <li>Vérifier <b>phares, clignotants, essuie-glaces, pneus</b> (gonflage et état) ; une fois par semaine, huile et lave-glace (à compléter tout de suite s'il manque).</li>
          <li>Dans chaque véhicule : <b>trousse de secours</b>, <b>triangle et gilet</b>, fiche <b>MEDEVAC</b> et plan d'incident environnemental ; <b>sangle et tire-fort</b> dans les 4x4 ; <b>kit anti-pollution</b> dans les véhicules d'assistance vibro.</li>
          <li><b>Appairer son téléphone</b> au véhicule (kit mains libres).</li>
        </ul>
        <h4>En roulant</h4>
        <ul>
          <li><b>Téléphone en main interdit</b>, pour appeler comme pour naviguer. La navigation, c'est le copilote ; seul, on règle la carte <b>à l'arrêt</b> puis on fixe le téléphone sur son support.</li>
          <li><b>Ceinture</b> pour tous les passagers, devant comme derrière. Respect du <b>poids légal</b> (en cas de doute, demander au HSE).</li>
          <li>Neige, verglas : ralentir et <b>augmenter les distances</b>, le freinage est bien plus long.</li>
          <li><b>Manœuvres dans un espace restreint : toujours avec une aide extérieure.</b></li>
          <li>Moteur coupé lors des arrêts prolongés ; véhicule bien garé.</li>
          <li><b>Fatigue</b> : le retour après une nuit de travail est un moment à risque. On ne conduit pas si l'on n'est pas en état.</li>
        </ul>` },

      { id: "sec-5", title: "Terrain : glisser, trébucher, chuter", min: 5, html: `
        <p>On marche beaucoup, souvent le long de lignes déjà équipées. Glisser sur le terrain ou trébucher sur du matériel est un risque majeur, <b>accru par le gel et le brouillard</b>. Les zones dangereuses sont annoncées le matin aux équipes de jour et le soir à l'équipe de tir.</p>
        <h4>Pentes : la règle des 30° / 35°</h4>
        <table class="tbl small">
          <tr><th>Pente (vérifiée avant sur swisstopo)</th><th>Règle</th></tr>
          <tr><td>moins de 30°</td><td>intervention avec prudence</td></tr>
          <tr><td>30° à 35°</td><td>seulement <b>si l'on est à l'aise</b> ; sinon, on le dit au chef</td></tr>
          <tr><td>plus de 35°</td><td><b>INTERDIT</b> ; on essaie de déplacer le point avec l'accord du preplot et du permittage</td></tr>
        </table>
        <h4>Buddy system</h4>
        <p>En forte pente, en forêt et dans les zones isolées (peu de réseau, peu de passage) : <b>on travaille en binôme</b>, ou au minimum à une distance qui permet de se parler <b>à la radio</b> à tout moment.</p>
        <h4>Forêt et hiver</h4>
        <ul>
          <li><b>Chasse</b> : se renseigner sur les battues, rester très visible. <b>Chantier de bûcheronnage</b> : ne jamais y entrer.</li>
          <li><b>Tiques</b> : contrôle le soir.</li>
          <li>Jours courts (≈ 8h30 de jour au solstice, 9 h mi-janvier) : <b>sortir de forêt avant la nuit</b>. Jusqu'à −5 à −10 °C la nuit, routes verglacées, champs détrempés.</li>
        </ul>
        <h4>Porter</h4>
        <p><b>Interdit de lever seul plus de 20 kg</b>, ou une charge dont les prises ne sont pas sûres : on se met à plusieurs. Dos droit, charge près du corps.</p>` },

      { id: "sec-6", title: "Vibrateurs, curieux et tensions", min: 4, html: `
        <p>Les camions vibrateurs sont très grands et <b>articulés derrière la cabine</b> : nombreux angles morts, et ils peuvent presque tourner sur place. Seul le personnel essentiel circule près d'eux.</p>
        <ul>
          <li><b>Tiers et visiteurs : au moins 5 m des camions</b>, hors de leur axe de déplacement, idéalement de l'autre côté de la route. S'ils doivent passer près des camions, un membre de l'équipe les accompagne.</li>
          <li>Les curieux seront nombreux : une personne de l'équipe (permit online) les accueille, les tient à distance et gère les plaintes. Des <b>flyers</b> d'information sont dans chaque véhicule.</li>
        </ul>
        <h4>Riverains en colère, opposants</h4>
        <p>Dégradations, projectiles, lasers, personnes couchées devant les camions : c'est déjà arrivé sur d'autres projets. La conduite à tenir :</p>
        <ol>
          <li><b>Garder son calme.</b></li>
          <li>Désamorcer : faire appel au <b>permit online</b> pour discuter (puis au chargé de sécurité s'il y en a un), en expliquant que la police sera appelée si cela continue.</li>
          <li><b>Se mettre à l'abri</b> et protéger ses collègues si nécessaire.</li>
          <li><b>Appeler la police (117).</b></li>
        </ol>
        <div class="callout"><b>Ne jamais</b> toucher ni essayer de déplacer une personne (même couchée devant un camion), ne jamais se mettre en danger, ne jamais utiliser la force, sauf pour empêcher quelqu'un de se mettre gravement en danger ou de blesser un collègue. Après coup, même sans blessé : <b>dénonciation téléphonique à la police</b>, puis plainte si nécessaire.</div>` },

      { id: "sec-7", title: "Accident : le MEDEVAC", min: 5, html: `
        <h4>Numéros d'urgence (Suisse)</h4>
        <div data-widget="urgences"></div>
        <p class="muted">Urgence européenne : 112.</p>
        <h4>En cas d'accident avec blessé : ARRÊTER LES OPÉRATIONS, puis</h4>
        <ol>
          <li><b>Analyser le danger</b> : sécuriser les lieux pour éviter un nouvel accident ; éloigner la victime du danger si c'est sans risque. <b>Ne pas déplacer</b> une personne qui pourrait avoir une blessure au cou ou au dos, sauf danger de mort immédiat.</li>
          <li><b>Appeler à l'aide</b> (ou faire appeler) en disant : <b>qui</b> appelle, <b>quoi</b>, <b>où</b>, <b>quand</b>, <b>combien</b> de personnes.</li>
          <li><b>Premiers soins</b> jusqu'à l'arrivée des secours : vérifier la réactivité, arrêter les saignements. Inconscient et ne respire pas normalement : <b>massage cardiaque</b>. Inconscient qui respire : <b>position latérale de sécurité</b>.</li>
          <li><b>Informer le plus haut responsable présent</b> (chef de projet, chef de nuit, chef d'équipe, HSE) : il décide de la reprise.</li>
          <li><b>Rester avec le blessé</b> jusqu'au départ des secours et gérer la zone de l'accident.</li>
          <li><b>Informer la hiérarchie</b> une fois la situation sous contrôle.</li>
          <li><b>Rapporter</b> : rapport d'incident avec la catégorie de l'événement (LTI, MTC…).</li>
        </ol>
        <h4>Hôpitaux avec urgences 24 h/24</h4>
        <ul>
          <li><b>Hôpital intercantonal de la Broye (HIB)</b>, avenue de la Colline 3, 1530 Payerne.</li>
          <li><b>Hôpital cantonal de Fribourg (HFR)</b>, chemin des Pensionnats 2-6, 1752 Villars-sur-Glâne.</li>
        </ul>
        ${one(fig("img/hse_hopitaux.jpg", "Les deux hôpitaux avec urgences par rapport à la zone du projet. La fiche MEDEVAC et cette carte sont dans chaque véhicule."))}` },

      { id: "sec-8", title: "Environnement : pollution, déchets, sites sensibles", min: 5, html: `
        <p>Le principal risque environnemental est une <b>fuite de diesel</b> (pendant les pleins des vibrateurs) ou d'<b>huile hydraulique</b> (panne d'un vibrateur). Tous les véhicules ont un <b>kit anti-pollution hydrocarbures</b>.</p>
        <h4>En cas de fuite : ARRÊTER LES OPÉRATIONS, puis</h4>
        <ol>
          <li><b>Évaluer</b> : gravité, risque d'un autre incident, quel produit, <b>ruisseau ou égout à proximité ?</b></li>
          <li><b>Sécuriser</b> : couper tous les moteurs autour, baliser la zone, fermer la source si possible.</li>
          <li><b>Informer</b> le plus haut responsable présent.</li>
          <li><b>Cours d'eau ou égout touché : appeler les pompiers (118) d'office, même pour une petite fuite.</b></li>
          <li><b>Contenir</b> avec le kit, récupérer le produit dans un récipient adapté. Fuite impossible à contenir : <b>118</b>.</li>
          <li><b>Nettoyer</b>, puis reprendre les opérations.</li>
          <li><b>Informer la hiérarchie.</b></li>
          <li><b>Rapporter</b> : rapport d'incident, liste des incidents environnementaux FO 237, et avis de sinistre FO 236 si c'est sur la voie publique. Les déchets souillés (absorbants, terre) sont stockés dans des contenants adaptés pour être éliminés.</li>
        </ol>
        <h4>Déchets (IN 280)</h4>
        <p>Dans l'ordre : <b>réduire, réutiliser, recycler</b>, et le minimum à la poubelle. Huiles, chiffons souillés et batteries reviennent à la base, jamais dans la nature.</p>
        <h4>Sites sensibles</h4>
        <ul>
          <li><b>Captages d'eau</b> : aucun VP en zone de protection S1 ; jamais de plein de carburant dans une zone de protection.</li>
          <li><b>OFROU</b> : aucun VP à moins de 10 m des ouvrages autoroutiers. <b>CFF</b> : consignes spécifiques près des voies.</li>
          <li><b>Aérodrome de Payerne</b> et <b>Grande Cariçaie</b> : accès sur <b>autorisation nominative</b> uniquement.</li>
          <li>Toujours respecter le permittage : <b>zones NO GO, refus, consignes d'accès</b>. En cas de doute, on ne rentre pas et on appelle.</li>
        </ul>
        <h4>Batraciens et biodiversité</h4>
        <p>Les sites de reproduction des batraciens et les zones S1 de protection des eaux, transmis par les biologistes d'<b>Ecoscan</b>, sont <b>déjà sortis du plan de tir</b> : aucun point n'est vibré dans un site ni à moins de <b>50 m</b> (80 points supprimés). En fin de production, les premières nuits douces et humides, les batraciens rejoignent leurs sites de reproduction : on peut en croiser sur les routes et les chemins.</p>
        <div class="figs"><figure class="fig"><img src="img/bio_zoom50m.jpg" alt="" loading="lazy"><figcaption>Exemple réel du plan : site de batraciens (vert), zone de 50 m (pointillés). Croix orange = points supprimés, points gris = points conservés.</figcaption></figure></div>
        <div class="callout"><b>Deux consignes pour toutes les équipes</b><br>1. Animal <b>sur la route</b> : avec des gants, on lui fait traverser la route. <b>Hors de la route</b> (chemin, fossé) : on ne le touche pas.<br>2. On fait une <b>photo</b> et on l'envoie <b>avec la localisation</b> au chef de nuit (de jour, à son chef d'équipe), qui transmet aux biologistes.</div>
        <p>On ne vous demande pas de reconnaître l'espèce : ce sont les biologistes qui l'identifient sur la photo. Les plus fréquentes dans la zone : grenouille rousse, crapaud commun, triton alpestre, grenouilles vertes, crapaud calamite, triton palmé, sonneur à ventre jaune.</p>
        <div class="figs row compact"><figure class="fig"><img src="img/bio_crapauds.jpg" alt="" loading="lazy"><figcaption>Crapauds en couple, sur la route.</figcaption></figure><figure class="fig"><img src="img/bio_grenouille.jpg" alt="" loading="lazy"><figcaption>Grenouille sur un chemin gravillonné.</figcaption></figure><figure class="fig"><img src="img/bio_fosse.jpg" alt="" loading="lazy"><figcaption>Crapaud dans un fossé en eau : on ne le touche pas.</figcaption></figure><figure class="fig"><img src="img/bio_triton.jpg" alt="" loading="lazy"><figcaption>Triton sur l'enrobé.</figcaption></figure><figure class="fig"><img src="img/bio_orvet.jpg" alt="" loading="lazy"><figcaption>Orvet en lisière.</figcaption></figure></div>
        <p class="small muted">Photos prises de nuit par les équipes d'un autre chantier GTGI.</p>` },

      { id: "sec-9", title: "Signaler : observations et incidents", min: 3, html: `
        <p>Tout le monde est encouragé à remonter ce qu'il observe, <b>en négatif comme en positif</b> : amélioration, anomalie, presqu'accident, accident.</p>
        <ul>
          <li><b>Cartes d'amélioration continue</b>, en libre accès.</li>
          <li><b>Application HSSE de Geo2X</b>, à télécharger par chaque participant : l'observation arrive directement au responsable HSSE.</li>
          <li>Chaque observation entre dans le <b>registre des points d'action</b> et est suivie jusqu'à sa résolution. Les plus pertinentes figurent dans le rapport quotidien au client.</li>
          <li><b>Incident majeur</b> : le client est informé <b>immédiatement</b> et reçoit un rapport <b>sous 24 heures</b>.</li>
        </ul>
        ${one(fig("img/hse_carte_obs.jpg", "Carte d'amélioration continue : type d'observation, phase, secteur concerné, puis description de l'événement."))}` }
    ],
    quiz: [
      { q: "De nuit, un crapaud est au milieu de la route :", a: ["Avec des gants, je lui fais traverser la route, puis photo et position au chef de nuit", "Je le laisse, ce n'est pas mon travail", "Je le ramène à la base", "Je l'attrape à mains nues et je le pose dans le fossé"], c: 0, why: "Sur la route : on le fait traverser avec des gants. Puis photo + localisation au chef de nuit." },
      { q: "Un triton dans un fossé, au bord du chemin :", a: ["Je ne le touche pas : photo et localisation au chef", "Je le déplace dans le champ", "Je l'attrape pour reconnaître l'espèce", "Je ne fais rien et je n'en parle pas"], c: 0, why: "Hors de la route, on ne touche pas. L'identification est faite par les biologistes sur la photo." },
      { q: "Un point source tombe à 30 m d'un site de reproduction des batraciens :", a: ["Il n'existe plus : les points à moins de 50 m sont supprimés du plan", "On le vibre à force réduite", "On le vibre seulement de jour", "On le vibre si personne ne voit d'animal"], c: 0, why: "Aucun point dans un site ni à moins de 50 m : 80 points supprimés avant la production." },
      { q: "Quel est le risque majeur du projet selon le plan HSSE ?", a: ["Travailler sur et à côté des routes ouvertes à la circulation", "Les vibrations dans les bâtiments", "Le froid", "La perte de matériel"], c: 0, why: "La circulation ne peut pas être coupée : signalisation, haute visibilité classe 3 et personnel renforcé." },
      { q: "Une tâche vous paraît dangereuse. Que faites-vous ?", a: ["Je l'interromps : j'en ai le droit à tout moment, puis on analyse avec les responsables", "Je la termine vite", "Je la fais si mon collègue est d'accord", "J'attends la fin de la semaine pour en parler"], c: 0, why: "Droit d'arrêt rappelé dans le PHSSE." },
      { q: "Vous refusez un contrôle d'alcoolémie ou de drogue :", a: ["C'est considéré comme un contrôle positif", "Rien ne se passe", "On le refait le lendemain", "C'est autorisé si on n'a pas conduit"], c: 0, why: "IN 230 : refus = positif." },
      { q: "Vous prenez un médicament qui peut rendre somnolent :", a: ["Je le signale à mon superviseur", "Je n'en parle pas, c'est privé", "Je conduis quand même", "J'arrête le traitement"], c: 0, why: "IN 230 / PHSSE : on vous remplace pour la conduite si besoin." },
      { q: "Quelle classe de haute visibilité pour tout le personnel ?", a: ["Classe 3, de jour comme de nuit", "Classe 1 le jour", "Classe 2 seulement en bord de route", "Aucune en forêt"], c: 0, why: "Classe 3, la plus haute, pour tous." },
      { q: "Quel EPI n'est PAS fourni par le projet ?", a: ["Les chaussures de sécurité ou de marche", "Le gilet haute visibilité", "Les gants", "La lampe frontale"], c: 0, why: "Les chaussures sont à apporter." },
      { q: "Travaux hors localité : à quelle distance poser les panneaux « Travaux » et 60 km/h ?", a: ["150 à 250 m avant le chantier, de chaque côté", "10 m", "Au plus 50 m", "1 km"], c: 0, why: "Schéma DGMR hors localité : 150-250 m." },
      { q: "Travaux en localité (50 km/h) : où poser le panneau « Travaux » ?", a: ["Au plus à 50 m du chantier, de chaque côté", "À 250 m", "Uniquement à l'avant", "On n'en met pas en localité"], c: 0, why: "Schéma DGMR en localité : max 50 m." },
      { q: "Où ne faut-il jamais poser un panneau de fin de limitation à 60 km/h ?", a: ["Dans une zone déjà limitée plus bas, par exemple dans un village", "Hors localité", "Après le chantier", "Sur une route cantonale"], c: 0, why: "Si le chantier finit dans une zone à 50 km/h, pas de fin de limitation." },
      { q: "Vitesse maximale sur un chemin agricole non goudronné ?", a: ["30 km/h", "50 km/h", "60 km/h", "80 km/h"], c: 0, why: "30 km/h non goudronné, 50 km/h sans ligne centrale, 80 km/h au plus avec ligne centrale." },
      { q: "Petite route goudronnée sans ligne blanche centrale, hors localité :", a: ["50 km/h au maximum", "80 km/h", "La limitation affichée, même 80", "30 km/h"], c: 0, why: "Règle propre au projet." },
      { q: "Vous êtes seul au volant et devez changer d'itinéraire sur votre téléphone :", a: ["Je m'arrête, je règle la carte, puis je fixe le téléphone sur son support", "Je le fais en roulant doucement", "Je tiens le téléphone sur le volant", "Je le fais au feu rouge"], c: 0, why: "Téléphone en main interdit en conduisant." },
      { q: "Manœuvre dans un espace restreint :", a: ["Toujours avec une aide extérieure", "Seul, en allant doucement", "Avec la radio allumée", "Interdite"], c: 0, why: "Obligatoire selon le PHSSE." },
      { q: "Pente de 32° à franchir pour poser un capteur :", a: ["Seulement si je suis à l'aise, sinon je le dis au chef", "Interdit dans tous les cas", "Libre si le sol est sec", "En descente, sans matériel"], c: 0, why: "Au-delà de 30° : seulement si l'on est à l'aise ; au-delà de 35° : interdit." },
      { q: "Pente de 38° :", a: ["Interdit : on essaie de déplacer le point avec le preplot et le permittage", "Autorisé en montée", "On passe en binôme", "On passe la nuit, il fait moins chaud"], c: 0, why: "Au-delà de 35°, interdit." },
      { q: "En forêt, zone sans réseau téléphonique :", a: ["Buddy system : en binôme, ou à portée de radio en permanence", "Chacun part de son côté pour aller plus vite", "On y va seul mais on prévient le soir", "On y va uniquement de nuit"], c: 0, why: "Règle du buddy system." },
      { q: "Une caisse de 25 kg à charger :", a: ["Je la porte à deux (ou avec un engin)", "Je la porte seul en pliant le dos", "Je la traîne au sol", "Je la lance dans le véhicule"], c: 0, why: "Interdit de lever seul plus de 20 kg." },
      { q: "Distance minimale entre des curieux et les camions vibrateurs ?", a: ["5 m, hors de l'axe de déplacement", "1 m", "50 cm", "Aucune si le camion est à l'arrêt"], c: 0, why: "Idéalement de l'autre côté de la route." },
      { q: "Une personne se couche devant un camion vibrateur :", a: ["Je reste calme, j'appelle le permit online puis la police ; je ne la touche pas", "Je la déplace moi-même", "Le camion avance doucement", "J'utilise la force pour la sortir"], c: 0, why: "Ne jamais toucher ni déplacer un tiers." },
      { q: "Numéro de l'ambulance en Suisse ?", a: ["144", "117", "118", "1414"], c: 0, why: "144 ambulance, 117 police, 118 pompiers, 1414 Rega, 145 empoisonnement, 112 urgence européenne." },
      { q: "Accident : quelle est la toute première chose à faire ?", a: ["Arrêter les opérations et analyser le danger", "Appeler le chef de projet", "Faire le rapport", "Déplacer le blessé dans le véhicule"], c: 0, why: "MEDEVAC : arrêter, analyser, alerter, secourir…" },
      { q: "Blessé inconscient qui respire normalement :", a: ["Position latérale de sécurité", "Massage cardiaque", "Le faire asseoir", "Lui donner à boire"], c: 0, why: "Massage cardiaque s'il ne respire pas normalement." },
      { q: "Victime avec une possible blessure au dos, sans danger immédiat :", a: ["On ne la déplace pas", "On la met dans la voiture", "On l'aide à marcher", "On la retourne sur le ventre"], c: 0, why: "Sauf danger de mort immédiat." },
      { q: "Quel hôpital avec urgences 24 h/24 se trouve dans la zone du projet ?", a: ["L'hôpital intercantonal de la Broye, à Payerne", "Le CHUV à Lausanne", "L'hôpital d'Yverdon", "Il n'y en a pas"], c: 0, why: "HIB Payerne ; sinon HFR à Villars-sur-Glâne." },
      { q: "Une petite fuite de gasoil atteint une grille d'égout :", a: ["J'appelle les pompiers (118) d'office, même si la fuite est petite", "Je nettoie et je n'en parle pas", "Je rince à l'eau", "J'attends le lendemain"], c: 0, why: "Cours d'eau ou égout touché = 118 d'office." },
      { q: "Que contient chaque véhicule pour une fuite d'hydrocarbures ?", a: ["Un kit anti-pollution hydrocarbures", "Un extincteur à eau", "Rien", "Du sable de chantier"], c: 0, why: "Pour contenir, absorber et collecter le polluant." },
      { q: "Un collègue a failli être renversé, mais personne n'est blessé :", a: ["Je le signale (carte d'amélioration ou application) : c'est un presqu'accident", "Rien à signaler puisqu'il n'y a pas de blessé", "J'en parle seulement s'il recommence", "Je le dis au client directement"], c: 0, why: "Les presqu'accidents se signalent." },
      { q: "Incident majeur : sous quel délai le client reçoit-il un rapport ?", a: ["24 heures (et il est informé immédiatement)", "Une semaine", "À la fin du projet", "Jamais"], c: 0, why: "Rapport sous 24 h." }
    ]
  };

  /* ================= HSE TERRAIN DE JOUR ================= */
  APP.MODULES.hse_route = {
    title: "HSE terrain de jour : route, forêt, portage", icon: "shield", color: "#d64545",
    intro: "Pour la topographie, les équipes de ligne, le line check, le relayout et le permittage : vos risques et vos parades, au quotidien.",
    lessons: [
      { id: "hr-1", title: "Votre chantier mobile au bord de la route", min: 5, html: `
        <p>Implanter, poser ou ramasser des capteurs le long d'une route, c'est un <b>chantier mobile</b>. La signalisation de chantier mobile s'applique aussi à vous, pas seulement aux vibrateurs.</p>
        <ul>
          <li><b>Se garer</b> hors de la chaussée quand c'est possible, feux de détresse ou gyrophare allumé ; ne jamais s'arrêter dans un virage ou au sommet d'une côte.</li>
          <li>Poser les panneaux <b>« Travaux »</b> en amont et en aval : <b>au plus à 50 m en localité</b>, <b>150 à 250 m hors localité avec le 60 km/h</b>.</li>
          <li>Marcher <b>sur la banquette</b>, face au trafic quand c'est possible, sans jamais tourner le dos longtemps à la circulation.</li>
          <li><b>Classe 3</b> en permanence ; dans le brouillard ou au crépuscule, lampe frontale allumée.</li>
          <li>Sur les routes à fort trafic, l'équipe est <b>renforcée</b> : une personne surveille la circulation pendant que les autres travaillent.</li>
          <li>Les zones de déplacement dangereuses sont annoncées <b>le matin</b> : écoutez le toolbox.</li>
        </ul>
        ${row(sv("triopan", "Triopan « Travaux » posé en amont et en aval"), sv("v60", "Hors localité : 60 km/h en plus"))}` },
      { id: "hr-2", title: "Forêt, pentes et zones isolées", min: 5, html: `
        <ul>
          <li><b>Avant de partir</b> sur un secteur en pente : vérifier la pente sur swisstopo (classes de pente au-delà de 30°).</li>
          <li><b>30-35°</b> : seulement si l'on est à l'aise, sinon on le dit au chef. <b>Plus de 35°</b> : on n'y va pas. On signale le point pour qu'il soit déplacé avec l'accord du preplot et du permittage.</li>
          <li><b>Buddy system</b> en forêt, en pente et dans les zones isolées : en binôme ou à portée de radio. Chacun sait où est l'autre.</li>
          <li><b>Chasse</b> : se renseigner sur les battues du jour, rester visible et audible. <b>Bûcheronnage</b> : on n'entre pas, on contourne ou on revient plus tard.</li>
          <li><b>Hiver</b> : racines, feuilles mouillées, gel. On adapte son allure, on ne court pas. <b>Sortir de forêt avant la nuit</b> (coucher du soleil vers 16h45 en décembre).</li>
          <li><b>Tiques</b> : contrôle le soir. <b>Animaux</b> au pré : on referme les clôtures.</li>
        </ul>
        <div class="callout">Pas à l'aise ? Terrain trop glissant, matériel douteux ? <b>Vous arrêtez et vous prévenez votre chef.</b> Personne ne vous le reprochera.</div>` },
      { id: "hr-3", title: "Porter et ne pas trébucher", min: 4, html: `
        <ul>
          <li>Les risques majeurs de la pose et du ramassage : le <b>portage sur de longues distances</b> et <b>trébucher</b> sur le terrain ou sur le matériel déjà posé.</li>
          <li><b>Plus de 20 kg ou prise peu sûre : à plusieurs.</b> Répartir le matériel, plusieurs trajets plutôt qu'un sac trop lourd.</li>
          <li><b>Gants</b> pour les équipes de ligne (tableau EPI).</li>
          <li>Regarder où l'on met les pieds, surtout le long d'une ligne équipée ; éviter de porter des charges qui bouchent la vue.</li>
          <li>Au dépôt : chariots élévateurs réservés aux personnes qui ont le permis ; on se tient à distance pendant les manœuvres.</li>
        </ul>` }
    ],
    quiz: [
      { q: "Vous posez des capteurs le long d'une route hors localité. Où posez-vous les panneaux ?", a: ["« Travaux » + 60 km/h, 150 à 250 m en amont et en aval", "Un seul panneau à 10 m", "Aucun, ce n'est pas un chantier vibrateur", "Au plus à 50 m"], c: 0, why: "La signalisation de chantier mobile s'applique aussi à la pose." },
      { q: "Même chantier, mais dans un village :", a: ["« Travaux » au plus à 50 m, de chaque côté", "« Travaux » à 250 m + 60 km/h", "Pas de panneau en localité", "Seulement le gilet"], c: 0, why: "En localité : max 50 m." },
      { q: "Où marcher le long de la route ?", a: ["Sur la banquette, sans tourner le dos longtemps au trafic", "Sur la chaussée, c'est plus plat", "Au milieu, pour être vu", "Sur la ligne blanche"], c: 0, why: "Jamais sur la chaussée." },
      { q: "Avant d'attaquer un secteur pentu, je vérifie la pente…", a: ["sur swisstopo (classes au-delà de 30°)", "à l'œil une fois sur place", "en demandant à un riverain", "je ne vérifie pas"], c: 0, why: "Analyse de pente obligatoire avant intervention." },
      { q: "Un point tombe dans une pente à plus de 35° :", a: ["Je n'y vais pas et je le signale pour qu'il soit déplacé", "J'y vais en montée", "J'y vais seul en faisant attention", "Je le pose en bas sans rien dire"], c: 0, why: "Déplacement avec l'accord du preplot et du permittage." },
      { q: "Il reste 3 points en forêt, le soleil se couche dans 20 minutes :", a: ["Je sors de la forêt et je les reprends demain", "Je les fais à la frontale", "Je les fais en courant", "Je les pose n'importe où"], c: 0, why: "Sortir de forêt avant la nuit." },
      { q: "Vous entendez des coups de feu et des chiens près de votre ligne :", a: ["Battue probable : je m'éloigne, je reste visible et je préviens mon chef", "Je continue, ils me verront", "Je me cache", "Je vais voir les chasseurs à travers bois"], c: 0, why: "Période de chasse : se renseigner, être vu." },
      { q: "Votre sac de capteurs pèse 28 kg :", a: ["Je le répartis ou on le porte à plusieurs", "Je le porte seul, c'est plus rapide", "Je le traîne", "J'en laisse la moitié au bord de la route"], c: 0, why: "Plus de 20 kg : à plusieurs." }
    ]
  };

  /* ================= HSE VIBRO (NUIT) ================= */
  APP.MODULES.hse_vibro = {
    title: "HSE autour des vibrateurs, la nuit", icon: "truck", color: "#d64545",
    intro: "Pour toute la flotte : chauffeurs, vibpusher, rabbit, PPV, réserve, chef de nuit. Angles morts, marches arrière, passages à niveau, incendie, radio.",
    lessons: [
      { id: "hv-1", title: "Un engin articulé plein d'angles morts", min: 6, html: `
        <ul>
          <li>Le camion est <b>articulé derrière la cabine</b> : quand le volant tourne, l'avant et l'arrière se déplacent. <b>Ne jamais se tenir dans la zone d'articulation</b> : on peut y être écrasé. Personne devant ou derrière le camion quand il tourne.</li>
          <li><b>Faire le tour du camion avant de reculer.</b> En production, le chauffeur prévient celui qui est derrière (radio ou klaxon).</li>
          <li><b>Marche arrière pour retirer un point : le vibpusher vérifie que la voie est libre et qu'aucun véhicule n'est dans les angles morts. Les chauffeurs attendent son feu vert.</b></li>
          <li><b>Jamais aucune partie du corps sous la plaque.</b> Un vibrateur peut glisser en vibrant sur la boue, la glace ou la neige : on garde ses distances.</li>
          <li>Sur les chemins étroits, le vibpusher se place pour <b>être vu sans risquer d'être touché</b> ; on privilégie le <b>contact visuel</b> avec le chauffeur.</li>
          <li>Seul le personnel <b>autorisé et formé</b> conduit un vibrateur. On ne laisse jamais un vibrateur sous pression sans surveillance.</li>
        </ul>
        <h4>Obstacles et passages à niveau</h4>
        <ul>
          <li>Petit pont, virage serré, passage à niveau : <b>un camion après l'autre</b>. Le second attend que le premier ait fini de passer et qu'il y ait assez de place derrière l'obstacle.</li>
          <li><b>Un vibrateur ne s'engage JAMAIS sur un passage à niveau s'il ne peut pas le franchir d'une traite, sans s'arrêter.</b> Le vibpusher (ou une personne désignée) guide la manœuvre.</li>
        </ul>
        ${one(fig("img/hse_convoi.jpg", "Composition du convoi : vibpusher (A), vibrateurs (B), véhicule tampon (C), traffic control avec palettes (D), panneaux à 50 m en localité et 150 m hors localité."))}` },
      { id: "hv-2", title: "Le camion : équipements de sécurité et incendie", min: 5, html: `
        <h4>À chaque prise de service, en plus de la check-list de démarrage</h4>
        <ul>
          <li>Phares et clignotants ; <b>feux orange clignotants</b> de chantier ;</li>
          <li><b>panneaux</b> chantier mobile, sens interdit et flèche à gauche ;</li>
          <li>lampes d'éclairage du <b>gabarit</b>, éclairage de la partie vibrante et de la plaque ;</li>
          <li><b>caméras</b> de sécurité, <b>bip de recul</b>, indicateurs de desserrage des écrous de roue.</li>
        </ul>
        <p>Tour du camion avant le démarrage (IN 319) : dégâts, pneus à plat, fuites. <b>Tout défaut est signalé au vibtech avant d'aller plus loin.</b></p>
        <h4>Incendie (IN 317)</h4>
        <ul>
          <li>Feu sur un vibrateur : <b>arrêt d'urgence immédiat</b> (un moteur qui tourne alimente le feu), <b>alerter</b> les autres pour qu'ils éloignent leurs machines, puis éteindre.</li>
          <li>Chaque vibrateur a au moins un extincteur de <b>1,5 kg en cabine</b> et un de <b>5 kg</b> à poudre à l'extérieur. Les vibrations tassent la poudre : on <b>retourne et tapote</b> l'extincteur régulièrement.</li>
          <li>Câbles et batteries vérifiés chaque jour : les courts-circuits sont une cause fréquente d'incendie.</li>
        </ul>` },
      { id: "hv-3", title: "La nuit, la radio et les vibpaths", min: 5, html: `
        <p>Le travail de nuit est une activité <b>à haut risque</b>. Vigilance accrue pour se protéger et protéger ses collègues.</p>
        <ul>
          <li>EPI de nuit : <b>pantalon et haut classe 3</b>, <b>lampe de poche et frontale</b>, bâtons lumineux pour la circulation. Protections auditives près des camions.</li>
          <li>Véhicules bien éclairés (gyrophare, warning), panneaux réfléchissants <b>R2</b>, mais <b>sans éblouir</b> les autres usagers.</li>
        </ul>
        <h4>La radio UHF</h4>
        <ul>
          <li><b>Fréquence de la flotte</b> : vibpusher, chauffeurs, PPV, assistance, rabbit. Elle sert à synchroniser les déplacements, en particulier les marches arrière.</li>
          <li><b>Fréquence des traffic control</b> : à eux seuls, <b>personne n'y interfère</b>. Si les radios ne captent pas les deux, le vibpusher, le chauffeur leader et le chef d'équipe ont une 2e radio pour prévenir les TC des déplacements spéciaux (skip, fin de tronçon, marche arrière).</li>
          <li><b>Opérateur PPV</b> : les chauffeurs suivent <b>à la lettre</b> ses indications radio (5-6 mm/s : force réduite au sweep suivant ; plus de 6 mm/s : position annulée si la force est déjà au minimum). Il peut abaisser le seuil à 3 mm/s près d'un bâtiment sensible.</li>
        </ul>
        <h4>Les vibpaths</h4>
        <p>Chaque nuit, la carte de cheminement donne les points à tirer et les <b>informations de sécurité</b> : limites de hauteur et de tonnage, points de retournement, passages difficiles, barrières et comment les ouvrir. Le HSE y ajoute chaque soir une <b>liste de rappel</b> (passages à niveau, routes à fort trafic, plans de signalisation).</p>
        <h4>Batraciens sur les routes</h4>
        <p>En fin de production, les nuits douces et humides, crapauds, grenouilles et tritons traversent les routes. Animal <b>sur la route</b> : avec des gants, on lui fait traverser. <b>Hors de la route</b> : on ne le touche pas. Dans tous les cas : <b>photo + localisation au chef de nuit</b>, qui transmet aux biologistes (voir le module Sécurité).</p>
        ${one(fig("img/hse_vibpath.jpg", "Exemple de vibpath (autre projet) : chaque tronçon et chaque consigne sont géoréférencés."))}` }
    ],
    quiz: [
      { q: "Où ne faut-il jamais se tenir près d'un vibrateur qui manœuvre ?", a: ["Dans la zone d'articulation, ou devant / derrière quand il tourne", "À 5 m sur le côté", "Dans le véhicule d'assistance", "Derrière la palette du TC"], c: 0, why: "L'avant et l'arrière se déplacent quand il tourne." },
      { q: "Un point doit être retiré : le convoi doit reculer. Qui donne le feu vert ?", a: ["Le vibpusher, après avoir vérifié que la voie et les angles morts sont libres", "Le chauffeur leader, seul", "L'opérateur PPV", "Personne, on recule doucement"], c: 0, why: "Les chauffeurs attendent impérativement le feu vert du vibpusher." },
      { q: "Le convoi arrive à un passage à niveau, la place derrière est limitée :", a: ["Le vibrateur ne s'engage pas tant qu'il ne peut pas franchir d'une traite", "Les deux camions passent collés", "On s'arrête sur les voies le temps de vérifier", "On passe vite"], c: 0, why: "Jamais s'engager sans pouvoir franchir sans s'arrêter." },
      { q: "Petit pont étroit sur le vibpath :", a: ["Un camion après l'autre, le second attend que le premier soit dégagé", "Les deux en même temps pour gagner du temps", "Le plus lourd d'abord, sans attendre", "On contourne par le champ"], c: 0, why: "Assez de place entre eux pour les manœuvres." },
      { q: "Peut-on passer la main sous la plaque pour enlever une pierre ?", a: ["Jamais", "Oui si le moteur tourne au ralenti", "Oui si le chauffeur est prévenu", "Oui avec des gants"], c: 0, why: "Aucune partie du corps sous la plaque (IN 317)." },
      { q: "De la fumée sort d'un vibrateur. Premier réflexe du chauffeur ?", a: ["Arrêt d'urgence immédiat, puis alerter les autres", "Rouler jusqu'au parking", "Ouvrir le capot", "Continuer le sweep"], c: 0, why: "Un moteur qui tourne alimente le feu." },
      { q: "Pourquoi retourner et tapoter régulièrement les extincteurs des vibrateurs ?", a: ["Les vibrations tassent la poudre", "Pour vérifier la date", "Pour les réchauffer", "Ce n'est pas utile"], c: 0, why: "1,5 kg en cabine + 5 kg à l'extérieur au minimum." },
      { q: "À qui est réservée la 2e fréquence radio ?", a: ["Aux deux traffic control : personne n'y interfère", "Au chef de nuit", "À l'opérateur PPV", "À tout le monde en cas d'urgence"], c: 0, why: "Pour opérer les palettes en sécurité." },
      { q: "L'opérateur PPV annonce 6,4 mm/s et la force est déjà au minimum :", a: ["Les vibrations suivantes sur cette position sont annulées", "On continue normalement", "On augmente la force", "On arrête toute la nuit"], c: 0, why: "Et la suivante aussi si le camion se rapproche du bâtiment." },
      { q: "Où trouver les limites de hauteur et de tonnage du parcours ?", a: ["Sur le vibpath de la nuit et la liste de rappel du HSE", "Sur Google Maps", "Auprès des riverains", "Nulle part"], c: 0, why: "Avec points de retournement, barrières, passages difficiles." }
    ]
  };

  /* ================= HSE TRAFFIC CONTROL ================= */
  APP.MODULES.hse_tc = {
    title: "HSE traffic control : les schémas DGMR", icon: "cone", color: "#d64545",
    intro: "Les dispositifs validés par la DGMR (canton de Vaud) sur la base de la norme VSS 40 886, et votre propre sécurité au milieu du trafic.",
    lessons: [
      { id: "ht-1", title: "Les deux schémas de base", min: 6, html: `
        <ul>
          <li>La circulation alternée se règle <b>en tout temps avec 2 palettes à faces alternantes</b> (rouge « sens interdit » / vert).</li>
          <li>Selon la DGMR : chantier de moins de 20 m = une palette, plus de 20 m = deux palettes. Avec deux palettes, le convoi peut dépasser 20 m sans restriction.</li>
          <li><b>En localité</b> : panneaux « Travaux » <b>au plus à 50 m</b> ; une personne à la palette si la visibilité est mauvaise (moins de 50 m).</li>
          <li><b>Hors localité</b> : « Travaux » + <b>60 km/h</b> + fin de limitation à <b>150-250 m</b> ; une personne à la palette si la visibilité est inférieure à 70 m.</li>
          <li>Voie libre : <b>3,50 m recommandés, 3 m minimum</b>.</li>
          <li>Le chantier étant mobile, <b>pas de cônes</b> en circulation bidirectionnelle, sauf si le convoi reste longtemps sur place (panne…).</li>
          <li>Réduction de voie hors localité, selon le trafic : signalisation simplifiée avec panneaux d'annonce et <b>2 traffic control à l'arrière</b> du convoi qui ralentissent et dévient la circulation avec des <b>bâtons lumineux</b>.</li>
        </ul>
        ${row(sv("palette", "Les deux faces de la palette"), sv("travaux", "« Travaux »"), sv("v60", "60 km/h"), sv("fin60", "Fin du 60 km/h"))}
        ${row(fig("img/hse_sig_localite.jpg", "DGMR, EN localité : panneaux au plus à 50 m, palette rouge côté chantier, verte en face."), fig("img/hse_sig_hors.jpg", "DGMR, HORS localité : 60 km/h et fin de limitation à 150-250 m."))}` },
      { id: "ht-2", title: "Convoi, courbes, carrefours et ronds-points", min: 5, html: `
        <ul>
          <li>Le convoi (2 vibrateurs, parfois un véhicule tampon) est <b>tout entier entre les deux palettes</b>. Les véhicules portent <b>feux orange clignotants</b>, panneau <b>« Travaux »</b> et <b>« obstacle à contourner par la gauche »</b> à l'arrière.</li>
          <li>La distance entre les palettes n'est pas fixe : <b>dans une courbe, on s'éloigne davantage</b> du convoi pour prévenir les usagers à temps.</li>
          <li><b>Carrefours</b> : on suit les feux ; on utilise si possible les doubles présélections et on dévie le trafic pour qu'il ne reste pas bloqué derrière le convoi.</li>
          <li><b>Tirs dans un carrefour ou un rond-point</b> : panneaux d'annonce de chantier <b>à chaque entrée</b> ; traffic control supplémentaires avec bâtons lumineux si besoin (les palettes peuvent alors être abandonnées).</li>
          <li>La carte des tirs est transmise à l'avance à la DGMR, qui peut demander des dispositifs particuliers sur certaines routes.</li>
        </ul>
        ${row(sv("deviation", "À l'arrière des camions"), sv("travaux", "Annonce à chaque entrée du rond-point"))}
        ${one(fig("img/hse_rondpoint.jpg", "Exemple de stratégie de signalisation au passage d'un rond-point : un panneau « Travaux » à chaque entrée, palettes sur les branches traversées."))}` },
      { id: "ht-3", title: "Votre sécurité au milieu du trafic", min: 4, html: `
        <ul>
          <li>Tenue : haute visibilité <b>classe 3</b> (pantalon et haut), <b>lampe frontale</b>, <b>bâton lumineux</b> ; la palette est renforcée par une <b>lampe clignotante</b>. Panneaux <b>R2</b> la nuit.</li>
          <li>Placez-vous <b>hors de la trajectoire</b> des véhicules, avec une échappatoire ; ne vous tenez jamais devant une voiture arrêtée.</li>
          <li>Votre <b>fréquence radio</b> vous est réservée. Le vibpusher, le chauffeur leader ou le chef d'équipe vous annoncent skip, fin de tronçon et marches arrière.</li>
          <li><b>Pas de trafic en vue : les deux sens restent fermés.</b> On n'ouvre un sens qu'après accord radio avec l'autre TC.</li>
          <li><b>Conducteur agressif</b> ou qui force le passage : on s'écarte, on ne s'interpose pas physiquement, on note la plaque, on prévient le chef d'équipe ; police si nécessaire.</li>
        </ul>` }
    ],
    quiz: [
      { img: "svg:palette", q: "Combien de palettes à faces alternantes pour régler la circulation autour du convoi ?", a: ["2, en tout temps", "1 suffit", "Aucune la nuit", "3 hors localité"], c: 0, why: "Deux palettes permettent de dépasser 20 m de convoi sans restriction." },
      { img: "img/hse_sig_hors.jpg", q: "Sur ce schéma hors localité, à quelle distance sont les panneaux 60 km/h et « Travaux » ?", a: ["150 à 250 m", "Au plus 50 m", "10 m", "500 m"], c: 0, why: "Avec la fin de limitation." },
      { img: "img/hse_sig_localite.jpg", q: "Sur ce schéma en localité, à quelle distance maximale sont les panneaux « Travaux » ?", a: ["50 m", "150 m", "250 m", "1 km"], c: 0, why: "Max 50 m en localité." },
      { q: "Largeur de voie libre à laisser à côté du chantier ?", a: ["3,50 m recommandés, 3 m minimum", "2 m", "5 m minimum", "Peu importe"], c: 0, why: "Schémas DGMR." },
      { q: "Pose-t-on des cônes pendant les tirs en circulation bidirectionnelle ?", a: ["Non, sauf si le convoi reste longtemps en place (panne…)", "Oui, toujours", "Oui, tous les 5 m", "Seulement de jour"], c: 0, why: "Le chantier est mobile." },
      { q: "Le convoi entre dans une courbe :", a: ["La palette s'éloigne davantage pour prévenir les usagers à temps", "La palette se rapproche du camion", "On n'a plus besoin de palette", "On ouvre les deux sens"], c: 0, why: "La distance entre palettes n'est pas constante." },
      { img: "svg:deviation", q: "Où trouve-t-on ce panneau sur le convoi ?", a: ["À l'arrière des camions vibrateurs (et du véhicule tampon)", "Sur la palette du TC", "Au carrefour suivant", "Sur le casque du vibpusher"], c: 0, why: "Avec le panneau « Travaux » et les feux orange." },
      { q: "Tir dans un rond-point :", a: ["Panneaux d'annonce à chaque entrée, TC supplémentaires si besoin", "Un seul TC suffit", "On ne signale rien, c'est rapide", "On ferme le rond-point toute la nuit"], c: 0, why: "Exemple du PHSSE (figure 8)." },
      { q: "Pas de voiture en vue :", a: ["Les deux sens restent fermés", "Les deux sens sont ouverts", "On ouvre un sens au hasard", "Le TC rentre dans son véhicule"], c: 0, why: "On n'ouvre qu'après accord radio avec l'autre TC." },
      { img: "svg:fin60", q: "Le chantier se termine à l'entrée d'un village limité à 50 km/h. Pose-t-on ce panneau ?", a: ["Non : pas de fin de limitation dans une zone déjà limitée plus bas", "Oui, juste après le panneau du village", "Oui, au centre du village", "Oui, deux fois"], c: 0, why: "Règle rappelée dans le PHSSE." }
    ]
  };

  /* ================= HSE MÉCANIQUE / CARBURANT ================= */
  APP.MODULES.hse_meca = {
    title: "HSE mécanique, pleins et carburant", icon: "wrench", color: "#d64545",
    intro: "Pression hydraulique, pleins des vibrateurs, transport du gasoil, changement de roue : les procédures IN 317, 318, 319, 323 et 335.",
    lessons: [
      { id: "hm-1", title: "Hydraulique, air et azote", min: 5, html: `
        <ul>
          <li>Le fluide hydraulique circule à <b>3 000 PSI ou plus</b> et devient <b>extrêmement chaud</b> : une fuite ou une rupture peut causer une blessure invalidante, voire mortelle.</li>
          <li><b>Faire tomber la pression avant toute maintenance.</b> Seul le vibtech travaille sur un vibrateur sous pression.</li>
          <li>Circuit d'air (freins) à environ <b>110 PSI</b> : ouvrir la vanne du réservoir et relâcher la pression avant d'intervenir.</li>
          <li>Accumulateurs : <b>uniquement de l'azote sec</b>, jamais d'oxygène ni un autre gaz. Réservé au vibtech ou au mécanicien expérimenté.</li>
          <li>Ne jamais laisser un vibrateur <b>sous pression sans surveillance</b>. Ne jamais mettre une partie du corps sous la plaque.</li>
        </ul>
        <h4>Mise hors pression (IN 319)</h4>
        <ol>
          <li>Garer sur sol plat.</li>
          <li>Verrouiller la plaque de base ou la poser au sol.</li>
          <li>Arrêt d'urgence, attendre que la masse descende en bas de course.</li>
          <li>Ramener lentement les leviers vibration et accélérateur.</li>
          <li>Attendre que la haute pression soit à zéro, puis ouvrir la vanne de bypass en cabine.</li>
          <li>Couper les instruments et isoler les batteries.</li>
        </ol>
        <p><b>EPI</b> : chaussures de sécurité, lunettes, gants, protection auditive, frontale (tableau EPI, colonne Mécanicien).</p>` },
      { id: "hm-2", title: "Le plein des vibrateurs (IN 318)", min: 6, html: `
        <p>Le plein se fait sur les <b>places de stationnement permittées</b>, avec une <b>citerne mobile homologuée</b>, par du <b>personnel formé et autorisé</b> uniquement. Toute autre personne reste à l'écart.</p>
        <h4>Avant</h4>
        <ul>
          <li>Camions garés sur le sol <b>le plus plat possible</b>, <b>moteurs et circuits électriques coupés</b>, avec assez de place pour qu'un pick-up se gare à côté de la citerne et sans gêner la circulation.</li>
          <li><b>Jamais dans une zone sensible</b> (zone de protection des captages, réserve naturelle…).</li>
          <li>Moteur du véhicule ravitailleur coupé, <b>téléphones éteints</b>, <b>interdiction absolue de fumer</b>.</li>
          <li>À portée de main : <b>extincteur</b>, <b>kit anti-pollution</b>, <b>bac de rétention</b> sous le réservoir, <b>escabeau</b> pour voir dans le réservoir.</li>
          <li>EPI : manches longues haute visibilité, chaussures de sécurité, <b>lunettes</b>, gants, frontale la nuit.</li>
        </ul>
        <h4>Pendant</h4>
        <ul>
          <li>Vérifier que le tuyau atteint le réservoir, contrôler le niveau, brancher la pompe sur sa batterie.</li>
          <li>Surveiller le niveau <b>en permanence</b> : <b>ne pas se fier au seul pistolet automatique</b>.</li>
          <li><b>Laisser au moins 10 cm sous le bouchon.</b></li>
          <li>Ranger tuyau et pistolet, bien refermer, ranger escabeau et bac.</li>
        </ul>
        <div class="callout">Une fuite ? On applique la procédure d'incident environnemental : arrêter, couper les moteurs, baliser, contenir avec le kit, <b>118 si un égout ou un cours d'eau est touché</b>.</div>` },
      { id: "hm-3", title: "Transporter le gasoil en cuve CEMO (IN 335)", min: 4, html: `
        <p>On transporte le gasoil <b>accessoirement à notre activité</b>, ce qui permet de rester dans les exemptions de l'ADR. Ce sont aussi les arguments à donner en cas de contrôle.</p>
        <ul>
          <li><b>450 litres au maximum par cuve.</b></li>
          <li>Règle des <b>1 000 points par véhicule</b> (ADR 1.1.3.6) : gasoil = 1 point par litre, une cuve pleine = 450 points. On peut transporter <b>2 cuves de 450 L si elles sont sur 2 ponts différents</b> (camionnette + remorque).</li>
          <li>Le chauffeur est un employé qui a une autre tâche à faire sur le lieu du ravitaillement.</li>
          <li>Cuve <b>arrimée avec des sangles adaptées aux boucles de levage</b>.</li>
          <li>Dans l'exemption : pas de plaques orange, pas de certificat ADR pour le conducteur, mais <b>un extincteur de 2 kg reste obligatoire</b>.</li>
          <li>Homologation de la cuve : 5 ans, avec un contrôle à 2,5 ans. Au-delà, elle reste utilisable (ADR 1.1.3.1 c) avec le numéro d'homologation masqué par un autocollant.</li>
        </ul>` },
      { id: "hm-4", title: "Changer une roue, finir le service (IN 323, 319)", min: 4, html: `
        <h4>Changement de roue</h4>
        <ol>
          <li>Vibrateur sur <b>sol plat</b> (y rouler lentement, pneu partiellement gonflé si besoin).</li>
          <li><b>Hors pression</b>, frein de parc serré, <b>plaque au sol</b>.</li>
          <li><b>Cales</b> devant et derrière deux roues non dégonflées.</li>
          <li>Cric de <b>20 t</b> avec sa plaque ; desserrer les écrous <b>sans les enlever</b>.</li>
          <li>Manœuvrer le cric <b>à bout de bras</b>, jamais en position confinée sous le véhicule.</li>
          <li>Écrous retirés seulement quand le camion repose sur <b>2 crics</b> ; roues manipulées avec un moyen de levage.</li>
          <li>Remonter, pré-serrer, redescendre, serrer à fond, retirer les cales, ranger.</li>
        </ol>
        <h4>Fin de production</h4>
        <ul>
          <li>Les contrôles commencent quand les vibrateurs sont garés et que <b>tous les chauffeurs ont quitté la zone</b>.</li>
          <li>Graissage et appoints par le mécanicien, contrôles techniques par le vibtech.</li>
          <li><b>Huiles usagées et chiffons reviennent à la base.</b> Le kit anti-pollution du véhicule d'assistance est <b>renouvelé et en quantité suffisante</b>.</li>
        </ul>` }
    ],
    quiz: [
      { q: "Pression du circuit hydraulique d'un vibrateur ?", a: ["3 000 PSI ou plus, fluide très chaud", "110 PSI", "30 PSI", "2 bars"], c: 0, why: "110 PSI, c'est le circuit d'air des freins." },
      { q: "Qui peut travailler sur un vibrateur sous pression ?", a: ["Seulement le vibtech", "Tout mécanicien", "Le chauffeur", "Personne, jamais"], c: 0, why: "IN 317." },
      { q: "Avec quel gaz recharge-t-on les accumulateurs ?", a: ["De l'azote sec uniquement", "De l'oxygène", "De l'air comprimé", "N'importe quel gaz inerte"], c: 0, why: "Jamais d'oxygène." },
      { q: "Pendant un plein, le pistolet a un arrêt automatique :", a: ["Je surveille quand même le niveau en permanence", "Je vais faire autre chose", "Je remplis jusqu'au bouchon", "Je retire le bac de rétention"], c: 0, why: "Ne pas se fier au seul pistolet ; 10 cm de marge." },
      { q: "Quelle marge laisser sous le bouchon du réservoir ?", a: ["Au moins 10 cm", "Aucune", "1 cm", "50 cm"], c: 0, why: "IN 318." },
      { q: "Le parking prévu pour le plein est dans une zone de protection des eaux :", a: ["On ne fait pas le plein là", "On fait le plein vite", "On met deux bacs", "On le fait de nuit"], c: 0, why: "Jamais en zone sensible." },
      { q: "Pendant le plein, le téléphone…", a: ["est éteint", "sert de lampe", "reste en appel", "est posé sur le réservoir"], c: 0, why: "Et interdiction absolue de fumer." },
      { q: "Quantité maximale de gasoil par cuve CEMO ?", a: ["450 L", "1 000 L", "200 L", "Illimitée"], c: 0, why: "IN 335." },
      { q: "Combien de cuves pleines de 450 L dans l'exemption ADR des 1 000 points ?", a: ["2, sur 2 ponts différents (ex. camionnette + remorque)", "3 sur le même pont", "1 seule, toujours", "Autant qu'on veut"], c: 0, why: "450 + 450 = 900 points." },
      { q: "Équipement de sécurité qui reste obligatoire dans l'exemption ADR ?", a: ["Un extincteur de 2 kg", "Des plaques orange", "Un certificat ADR", "Aucun"], c: 0, why: "IN 335." },
      { q: "Changement de roue : quand retire-t-on les écrous ?", a: ["Quand le camion repose sur 2 crics", "Avant de lever", "Dès qu'il est calé", "Peu importe"], c: 0, why: "On les desserre seulement avant de lever." },
      { q: "Où placer les cales pour changer une roue ?", a: ["Devant et derrière deux roues non dégonflées", "Sous la roue crevée", "Seulement à l'avant", "On n'en met pas"], c: 0, why: "IN 323." }
    ]
  };

  /* ================= HSE LACUSTRE ================= */
  APP.MODULES.hse_lac = {
    title: "HSE lacustre : eau, levage, haute pression", icon: "boat", color: "#d64545",
    intro: "Les règles du PHSSE pour le travail sur les lacs. Le plan HSE détaillé de S3 et son analyse de risques s'appliquent en plus.",
    lessons: [
      { id: "hl-1", title: "Sur l'eau", min: 5, html: `
        <h4>Directives des cantons (obligatoires)</h4>
        <ul>
          <li>Mesures <b>de jour uniquement</b> ; vitesse de navigation <b>10 km/h</b> au maximum.</li>
          <li>Lignes d'acquisition avec un fond de plus de <b>8 m</b> et à <b>150 m au moins de la rive</b>.</li>
          <li><b>Softstart</b> obligatoire au début de chaque ligne (les poissons ont le temps de s'éloigner) ; impulsions de <b>194 dB</b> au plus.</li>
          <li>Police du lac, garde-pêche et pêcheur professionnel informés à l'avance.</li>
        </ul>
        <h4>Le vent</h4>
        <ul>
          <li>Les lacs sont calmes mais le vent (surtout la <b>bise</b>) peut lever des vagues rapidement.</li>
          <li>Feux d'avis : <b>environ 40 éclats par minute = avis de gros vent</b> (rafales 25-33 nœuds) ; <b>environ 90 par minute = avis de tempête : retour immédiat au port</b>.</li>
        </ul>
        <h4>Les dangers et les parades</h4>
        <ul>
          <li>Chute à l'eau (surtout à l'embarquement, au débarquement et au transbordement), objets flottants, matériel mal arrimé, <b>hypothermie</b>, noyade.</li>
          <li><b>Gilet de sauvetage obligatoire</b> ; matériel de sauvetage disponible, son emplacement connu, personnel formé à l'utiliser.</li>
          <li><b>Pas de travail isolé : buddy system</b>, toujours à deux.</li>
        </ul>` },
      { id: "hl-2", title: "Levage, haute pression et pont", min: 5, html: `
        <h4>Levage</h4>
        <ul>
          <li>Grue et chariot élévateur réservés au <b>personnel formé</b> et titulaire des permis.</li>
          <li><b>Interdit de passer sous les canons</b> quand ils sont levés ; on ne monte jamais sur une charge.</li>
          <li>On ne laisse pas un canon suspendu : <b>le poser avant d'intervenir</b>.</li>
          <li><b>Casque, chaussures de sécurité, gants</b> pendant le levage. Toujours chercher le <b>contact visuel avec le grutier</b> avant de s'approcher.</li>
        </ul>
        <h4>Air à très haute pression</h4>
        <ul>
          <li>Canons, ombilics, bouteilles et compresseur à <b>2 000-3 000 PSI</b> (plus de 200 bars) : une rupture ou une vanne ouverte au mauvais moment projette des éclats ou fait fouetter un tuyau.</li>
          <li>Tout le système est <b>révisé et dans ses dates de validité</b> ; seuls les spécialistes de l'opérateur des canons le manipulent.</li>
        </ul>
        <h4>Pont et opérations simultanées</h4>
        <ul>
          <li>Pont humide ou huileux : <b>chaussures antidérapantes</b>, nettoyer toute fuite tout de suite, pont rangé.</li>
          <li>Plusieurs opérations en même temps (base, mise à l'eau, tirs) : la matrice <b>MOPO</b> dit ce qui est autorisé selon les conditions.</li>
        </ul>` }
    ],
    quiz: [
      { q: "Un feu d'avis clignote environ 90 fois par minute :", a: ["Avis de tempête : retour immédiat au port", "Avis de gros vent, on continue", "Tout va bien", "Début des tirs"], c: 0, why: "40/min = gros vent ; 90/min = tempête." },
      { q: "Vitesse de navigation maximale pendant les opérations ?", a: ["10 km/h", "30 km/h", "5 nœuds", "Libre"], c: 0, why: "Directive cantonale." },
      { q: "Distance minimale des lignes d'acquisition à la rive ?", a: ["150 m", "20 m", "50 m", "1 km"], c: 0, why: "Avec un fond de plus de 8 m." },
      { q: "Pourquoi un softstart au début de chaque ligne ?", a: ["Pour laisser aux poissons le temps de s'éloigner", "Pour économiser l'air", "Pour tester la radio", "Ce n'est pas obligatoire"], c: 0, why: "Obligatoire selon les cantons." },
      { q: "Les tirs airgun sont autorisés…", a: ["de jour uniquement", "de nuit uniquement", "jour et nuit", "le week-end"], c: 0, why: "Directive cantonale." },
      { q: "Un canon est suspendu à la grue et doit être réglé :", a: ["On le pose d'abord, puis on intervient", "On intervient dessous rapidement", "On monte dessus", "On le règle pendant la mise à l'eau"], c: 0, why: "Interdit de passer sous une charge levée." },
      { q: "Qui manipule le système d'air haute pression ?", a: ["Les spécialistes de l'opérateur des canons (ou sous leurs ordres)", "Tout le monde à bord", "Le pilote du bateau seul", "Le permitteur"], c: 0, why: "2 000-3 000 PSI." },
      { q: "Sur la barge, le gilet de sauvetage est…", a: ["obligatoire", "conseillé", "seulement par vent fort", "inutile en hiver"], c: 0, why: "Avec buddy system et matériel de sauvetage." }
    ]
  };

  /* ================= HSE BASE / BUREAU / LOGISTIQUE ================= */
  APP.MODULES.hse_base = {
    title: "HSE base, dépôt et logistique", icon: "box", color: "#d64545",
    intro: "Pour le data management, la logistique, le QC, le SIG, l'observer et la démobilisation : manutention, engins, batteries, déchets, trajets.",
    lessons: [
      { id: "hb-1", title: "Manutention et chariots élévateurs", min: 4, html: `
        <ul>
          <li>La rotation des capteurs et du matériel demande beaucoup de manutention, à la main et avec de petits engins de levage.</li>
          <li><b>Plus de 20 kg, ou prises peu sûres : à plusieurs.</b> Les procédures de levage de charges sont rappelées aux équipes concernées.</li>
          <li>Palettes et charges lourdes : <b>chariot élévateur</b>, réservé aux titulaires du permis. Pendant les manœuvres, un <b>responsable de manœuvre</b> guide le chauffeur et tient le personnel à distance.</li>
          <li>EPI base vie (manutention) : haute visibilité, <b>chaussures de sécurité</b>, <b>lunettes</b>, <b>gants</b>. Levage : <b>casque</b> en plus.</li>
        </ul>` },
      { id: "hb-2", title: "Batteries, produits, déchets et trajets", min: 4, html: `
        <ul>
          <li><b>Batteries</b> : stockées dans un local sec et ventilé, hors de l'atelier, avec la signalétique adaptée. Une batterie gonflée, chaude ou abîmée est mise à l'écart et signalée.</li>
          <li><b>Produits chimiques</b> : stockés sur rétention, dans un local ventilé, avec leur fiche de données de sécurité (FDS) ; EPI adaptés.</li>
          <li><b>Huiles et carburants usagés</b> : dans des cuves dédiées, jamais à l'égout.</li>
          <li><b>Déchets</b> (IN 280) : réduire, réutiliser (cartons, caisses, palettes), recycler ; le minimum à la poubelle.</li>
          <li><b>Véhicules</b> (logistique) : chaque véhicule a sa trousse de secours à jour, son triangle et son gilet, la fiche MEDEVAC, et le kit anti-pollution pour l'assistance vibro.</li>
          <li><b>Travail de nuit ou au bureau</b> (observer, QC) : pauses régulières ; le trajet du retour après la nuit est un moment à risque.</li>
        </ul>` }
    ],
    quiz: [
      { q: "Qui peut conduire le chariot élévateur du dépôt ?", a: ["Seulement les titulaires du permis adéquat", "Toute personne de la base", "Le plus ancien", "Personne, il est interdit"], c: 0, why: "Avec un responsable de manœuvre." },
      { q: "Pendant la manœuvre d'un chariot élévateur :", a: ["Un responsable guide le chauffeur et tient le personnel à distance", "Tout le monde aide en poussant", "On passe devant pour aller plus vite", "Rien de particulier"], c: 0, why: "PHSSE, manutention." },
      { q: "EPI pour une opération de levage à la base vie ?", a: ["Haute visibilité, chaussures de sécurité, casque, lunettes, gants", "Gilet seulement", "Rien à l'intérieur", "Casque seulement"], c: 0, why: "Tableau EPI du PHSSE." },
      { q: "Une batterie de node est gonflée et chaude :", a: ["Je la mets à l'écart en lieu sûr et je la signale", "Je la recharge quand même", "Je la jette à la poubelle", "Je la remets dans le stock"], c: 0, why: "Stockage sec, ventilé, signalé." },
      { q: "Ordre de priorité pour les déchets ?", a: ["Réduire, réutiliser, recycler, puis le minimum à la poubelle", "Tout à la poubelle", "Brûler sur place", "Recycler seulement le papier"], c: 0, why: "IN 280." },
      { q: "Huile usagée de vidange :", a: ["Dans une cuve dédiée, rapportée à la base", "À l'égout avec beaucoup d'eau", "Dans la nature, loin des maisons", "Dans la poubelle"], c: 0, why: "Jamais dans la nature ni à l'égout." }
    ]
  };

  /* ================= HSE (personnel HSE et encadrement) ================= */
  APP.MODULES.hse = {
    title: "HSE : animer la sécurité du projet", icon: "shield", color: "#d64545",
    intro: "Pour le personnel HSE, le chef de nuit et l'encadrement : organisation, rituels, incidents, évaluation des risques et contrôles quotidiens.",
    lessons: [
      { id: "hse-1", title: "Organisation et rituels HSSE", min: 5, html: `
        <ul>
          <li>Les piliers du système : <b>organisation et responsabilités</b>, <b>communication</b>, <b>signalement</b>, <b>rapport d'incident</b>.</li>
          <li>Le plan HSSE, ses mises à jour et l'analyse des risques sont présentés à tout le personnel ; le HSE et les chefs de secteur <b>vérifient qu'ils sont compris</b>.</li>
          <li><b>Carte des dangers</b> du projet, accessible à tous ; les dangers majeurs sont rappelés au bon moment pendant les toolbox.</li>
          <li><b>Induction</b> de chaque arrivant (risques du projet, parades, MEDEVAC), <b>toolbox quotidien</b> obligatoire, <b>réunion quotidienne</b> superviseurs, HSE, chef de projet et direction des opérations (le client y est le bienvenu).</li>
          <li>Les sous-traitants (Geo2X, GTGI SASU, RealtimeSeismic, S3) appliquent les procédures HSSE de GTGI ; si leurs règles sont plus strictes, on les applique.</li>
          <li>Politiques de référence : IN 225 (anticorruption), 230 (alcool et drogues), 235 (aptitude), 265 (incidents), 270 (santé et sécurité), 280 (déchets), 285 (environnement), 290 (qualité), 295 (données).</li>
        </ul>` },
      { id: "hse-2", title: "Incidents : rapporter et enquêter", min: 5, html: `
        <h4>Incident majeur</h4>
        <p>Client informé <b>immédiatement</b>, rapport <b>sous 24 h</b> avec : lieu ; date et heure ; brève description et mesures prises ; blessures ; dommages à l'environnement ou aux biens ; état des blessés au moment du rapport ; <b>niveau de gravité</b>.</p>
        <h4>Gestion d'un incident (IN 265)</h4>
        <ol>
          <li>Protéger d'abord les personnes touchées et soigner sans délai.</li>
          <li>Écarter tout danger futur, sécuriser la scène ; le matériel suspect est retiré, étiqueté et conservé ; photos si utile.</li>
          <li>Rapport d'incident rempli par la personne impliquée ou un témoin.</li>
          <li><b>Enquête</b> : que s'est-il passé, qui est touché, <b>pourquoi (causes profondes)</b>, que faire pour que cela ne se reproduise pas.</li>
          <li>Rapport écrit (chronologie, problèmes, causes, recommandations), actions suivies dans le registre.</li>
        </ol>
        <p>Catégoriser chaque événement (FAC, MTC, LTI…). Incident environnemental : FO 237, et FO 236 sur la voie publique. Tout incident impliquant un employé en service déclenche un <b>contrôle alcool / drogues</b> (IN 230).</p>` },
      { id: "hse-3", title: "Évaluer et maîtriser les risques", min: 4, html: `
        <h4>La matrice du projet</h4>
        <p><b>Probabilité</b> (1 = jamais arrivé, 6 = attendu plusieurs fois pendant le projet) × <b>gravité</b> (1 = mineure, 6 = désastreuse), sur trois axes : humain, environnement, médias. Le résultat donne un niveau : <b>niveau 1 = priorité absolue, à ramener au niveau 2 ou 3</b> ; niveau 2 = tolérable s'il est démontré minimisé ; niveau 3 = acceptable. L'analyse détaillée est dans le tableau Excel joint au PHSSE.</p>
        <h4>Hiérarchie des mesures (IN 270)</h4>
        <ol>
          <li><b>Éliminer</b> le risque (le plus efficace) ;</li>
          <li>le <b>réduire</b> : substitution, modification, isolement ;</li>
          <li>mesures <b>techniques</b> ;</li>
          <li>mesures <b>organisationnelles</b> : formation, supervision, procédures, rotation ;</li>
          <li><b>EPI</b> : le moins efficace, en complément.</li>
        </ol>
        <p>Une évaluation est revue après un incident, si une mesure ne fonctionne pas, ou si le travail, le matériel ou l'environnement changent.</p>` },
      { id: "hse-4", title: "Les contrôles de chaque jour", min: 4, html: `
        <ul>
          <li><b>Véhicules</b> : trousse de secours à jour, triangle et gilet, fiche MEDEVAC et plan environnemental, sangle et tire-fort (4x4), kit anti-pollution (assistance vibro).</li>
          <li><b>Vibrateurs</b> : feux orange, panneaux, éclairage du gabarit et de la plaque, caméras, bip de recul, indicateurs d'écrous, extincteurs.</li>
          <li><b>Vibpaths</b> : relecture et <b>liste de rappel du soir</b> (passages à niveau, routes à fort trafic, plans de signalisation, gros carrefours).</li>
          <li><b>Terrain</b> : zones glissantes et dangereuses annoncées le matin aux équipes de jour et le soir à l'équipe de tir ; pentes, chasse, chantiers forestiers.</li>
          <li><b>Météo</b> : brouillard, gel, neige ; vent et feux d'avis pour le lacustre.</li>
          <li><b>EPI</b> : port effectif, état, stock.</li>
          <li><b>Observations</b> du jour (cartes, application) intégrées au rapport quotidien.</li>
        </ul>` }
    ],
    quiz: [
      { q: "Quel délai pour le rapport d'un incident majeur au client ?", a: ["24 h (information immédiate)", "48 h", "Une semaine", "Fin du projet"], c: 0, why: "PHSSE 3.4." },
      { q: "Que doit contenir ce rapport, entre autres ?", a: ["Lieu, date et heure, description, blessures, dommages, état des blessés, gravité", "Seulement le nom de la personne", "Le planning du lendemain", "Les heures Clockify"], c: 0, why: "Liste du PHSSE." },
      { q: "Dans la matrice de risque, un niveau 1 est…", a: ["une priorité absolue, à ramener au niveau 2 ou 3", "acceptable", "tolérable sans action", "réservé aux médias"], c: 0, why: "Niveau 3 = acceptable." },
      { q: "Mesure la moins efficace dans la hiérarchie des mesures ?", a: ["Les EPI", "L'élimination", "La substitution", "Les mesures techniques"], c: 0, why: "IN 270 : les EPI complètent les autres mesures." },
      { q: "Une enquête d'incident cherche avant tout…", a: ["les causes profondes et les actions pour éviter la récidive", "un coupable", "à clore vite le dossier", "à informer la presse"], c: 0, why: "Approche par analyse des causes (IN 265)." },
      { q: "Un sous-traitant a une règle plus stricte que GTGI :", a: ["On applique la règle la plus stricte", "On applique celle de GTGI", "Chacun fait comme il veut", "On demande au client"], c: 0, why: "PHSSE 2.2." },
      { q: "Quels formulaires pour une fuite sur la voie publique ?", a: ["FO 237 (incidents environnementaux) et FO 236 (avis de sinistre)", "FO 101", "Aucun", "Le DPR seulement"], c: 0, why: "En plus du rapport d'incident." },
      { q: "Quand revoir une évaluation des risques ?", a: ["Après un incident, si une mesure est inefficace ou si le travail change", "Jamais", "Une fois par an", "Seulement si le client le demande"], c: 0, why: "IN 270, étape 4." }
    ]
  };

  /* ---------- Affectation des modules HSE aux postes ---------- */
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
})();
