/* ============================================================
   Modules du poste PERMIT (permittage)
   Sources : présentations d'introduction et de formation au permittage, statuts et accès de l'APP.
   Aucune donnée de propriétaire ni de parcelle réelle.
   ============================================================ */
window.APP = window.APP || {};
(function () {
  function fig(src, cap) { return '<figure class="fig"><img src="' + src + '" alt="" loading="lazy"><figcaption>' + cap + "</figcaption></figure>"; }
  function sch(k, cap) { return '<figure class="fig">' + APP.PSVG[k] + "<figcaption>" + cap + "</figcaption></figure>"; }
  function row(x) { return '<div class="figs row">' + x.join("") + "</div>"; }
  function sw(c) { return '<span class="sw-permit" style="background:' + c + '"></span>'; }

  /* ---------- 1. La visite ---------- */
  APP.MODULES.permit_visite = {
    title: "Permit : la visite et le dialogue", icon: "chat", color: "#b4487a",
    intro: "Préparer sa visite, expliquer le projet simplement, obtenir l'accord de la bonne personne, sans rien promettre.",
    lessons: [
      { id: "pv-1", title: "Votre rôle : les yeux et les oreilles du projet", min: 4, html: `
        <p>Le permitteur est souvent <b>la première image du projet</b>. Sans son travail, aucune équipe ne peut entrer sur une parcelle privée.</p>
        <h4>Trois moments du projet</h4>
        <table class="tbl">
          <tr><th>Phase</th><th>Ce que fait le permit</th></tr>
          <tr><td><b>1. Planification</b></td><td>Premier contact, autorisations, réseau de personnes de contact, repérage des zones sensibles. Le plan des points est adapté aux retours du terrain.</td></tr>
          <tr><td><b>2. Topographie et pose</b></td><td>Faire le lien entre propriétaires et équipes, annoncer les passages, accompagner les rendez-vous.</td></tr>
          <tr><td><b>3. Acquisition</b></td><td>Le jour : préparer les accès. La nuit : accompagner le convoi et parler aux habitants. Jour et nuit : la hotline.</td></tr>
        </table>
        <h4>Pourquoi l'autorisation est indispensable</h4>
        <ul>
          <li>Entrer sans droit sur une propriété privée peut être <b>puni pénalement</b> (jusqu'à 3 ans de prison ou une peine pécuniaire).</li>
          <li>Une population bien informée, ce sont moins de plaintes, moins de capteurs arrachés et moins de nuits interrompues.</li>
        </ul>
        <div class="callout">De la première visite à la dernière vibration, <b>la rigueur du permit protège toutes les équipes</b>.</div>` },

      { id: "pv-2", title: "À qui demander l'autorisation ?", min: 4, html: `
        <p>La personne qui <b>utilise</b> la parcelle n'est pas toujours celle qui la possède.</p>
        <table class="tbl">
          <tr><th>Situation</th><th>Interlocuteur</th></tr>
          <tr><td><b>Champ loué ou exploité</b></td><td>L'<b>exploitant</b> d'abord : il connaît les cultures, les drainages, les animaux. L'accord du propriétaire peut aussi être nécessaire.</td></tr>
          <tr><td><b>Maison ou jardin privatif loué</b></td><td>Le <b>locataire</b> : il a l'usage des lieux. C'est à lui de vérifier si son bail demande l'accord du propriétaire.</td></tr>
          <tr><td><b>Jardin commun d'immeuble</b></td><td>La <b>gérance</b> ou le <b>propriétaire</b>. L'accord d'un seul habitant ne suffit pas.</td></tr>
          <tr><td><b>Plusieurs propriétaires</b></td><td>Chercher qui les <b>représente</b>. Noter qui a donné l'accord, et au nom de qui.</td></tr>
          <tr><td><b>Commune, canton, route</b></td><td>L'autorité compétente. Ces accords passent par la coordination du permittage.</td></tr>
        </table>
        ${row([sch("jardin", "À gauche, un jardin commun : on s'adresse à la gérance. À droite, un jardin privatif : on s'adresse à l'occupant.")])}
        <div class="callout">En cas de doute, commencer par la personne sur place, puis demander : <b>« Est-ce que quelqu'un d'autre doit donner son accord ? »</b></div>` },

      { id: "pv-3", title: "Préparer et mener la visite", min: 6, html: `
        <h4>Dans le sac</h4>
        <ul class="checklist">
          <li>Gilet, véhicule GTGI, lettre de mandat SGE</li>
          <li>Tablette avec l'APP, chargée</li>
          <li>Téléphone, carnet et stylo</li>
          <li>Flyers et cartes de visite</li>
          <li>Autorisations à signer</li>
          <li><b>Un node</b> à montrer : petit, il rassure plus qu'un long discours</li>
        </ul>
        <h4>Avant de sonner</h4>
        <p>Ouvrir la parcelle dans l'APP : combien de points, capteurs ou sources, qui a déjà été contacté, quels commentaires. Regarder aussi les parcelles voisines : elles appartiennent peut-être à la même personne.</p>
        <h4>La visite</h4>
        <ol class="steps">
          <li>Se présenter : prénom, société, projet.</li>
          <li>Expliquer le projet en deux minutes et laisser la personne poser ses questions.</li>
          <li>Montrer <b>les emplacements prévus</b> sur la carte, et le node.</li>
          <li>Dire ce qui se passera : pose, durée de présence, ramassage, passage des camions la nuit si la parcelle est concernée.</li>
          <li>Demander l'accord, et <b>à quelles conditions</b>.</li>
          <li>Poser les questions utiles : conduites ou drainages, cultures, animaux, portail, clé, meilleur accès, place pour garer les camions.</li>
          <li>Relever les contacts, laisser un flyer, saisir dans l'APP <b>avant de partir</b>.</li>
        </ol>
        <h4>Toujours relever</h4>
        <p><span class="tag">Nom et prénom</span> <span class="tag">Téléphone</span> <span class="tag">E-mail</span> <span class="tag">Adresse postale si nécessaire</span></p>
        <h4>Personne à la maison ?</h4>
        <p>Flyer et carte de visite dans la boîte aux lettres, statut « Notice left » dans l'APP. Sans nouvelles <b>après une semaine</b>, on repasse.</p>
        <h4>Oral ou écrit ?</h4>
        <p>L'accord <b>oral</b> est privilégié. On demande un <b>écrit</b> dès qu'on sent une complication possible : conditions nombreuses, hésitation, désaccord entre propriétaires.</p>` },

      { id: "pv-4", title: "Expliquer le projet avec des mots simples", min: 5, html: `
        <p>Oubliez « sismique réflexion 3D ». Utilisez des images que tout le monde connaît.</p>
        <table class="tbl">
          <tr><th>Sujet</th><th>Comment le dire</th></tr>
          <tr><td><b>La méthode</b></td><td>« C'est une <b>échographie du sous-sol</b>. On envoie des vibrations, et on écoute l'écho. »</td></tr>
          <tr><td><b>2D ou 3D</b></td><td>« La 2D, c'est <b>une page</b>. La 3D, c'est <b>tout le livre</b>. »</td></tr>
          <tr><td><b>Le capteur</b></td><td>« Il se plante comme une <b>carotte</b> et reste là comme un <b>nain de jardin</b> : il ne fait rien, il écoute le sol. »</td></tr>
          <tr><td><b>La vibration</b></td><td>« C'est un peu comme quand on <b>tape du pied</b>. »</td></tr>
          <tr><td><b>Après</b></td><td>« On ne fore pas. On revient prendre le capteur, et il ne reste rien. »</td></tr>
          <tr><td><b>L'accord</b></td><td>« Il vaut <b>juste pour ça</b>, et pour rien d'autre. »</td></tr>
        </table>
        ${row([fig("img/stryde.jpg", "Le capteur, à montrer en vrai pendant la visite."), fig("img/permit_convoi.jpg", "La nuit, le convoi avance de point en point.")])}
        <div class="callout">Rappeler que le projet a suivi la voie officielle : <b>canton, puis commune, puis propriétaire</b>.</div>
        <h4>La durée</h4>
        <p>Un capteur reste en général <b>4 à 5 semaines</b>, mais ceux posés en décembre restent jusqu'au ramassage, donc plus longtemps. Donnez la période prévue pour le secteur, jamais une date au hasard.</p>` },

      { id: "pv-5", title: "Répondre aux questions difficiles", min: 5, html: `
        <div class="callout big">Rassurer <b>sans mentir</b>. Ne <b>rien promettre</b>.</div>
        <table class="tbl">
          <tr><th>On vous dit…</th><th>Vous pouvez répondre</th></tr>
          <tr><td>« Ma maison va se fissurer ! »</td><td>« Les vibrations sont mesurées près des bâtiments, et les équipes réduisent la force si on approche des limites. Si vous constatez quelque chose, appelez la hotline : nous regarderons les mesures. »</td></tr>
          <tr><td>« Vous allez forer chez moi ? »</td><td>« Non. Cette autorisation concerne le capteur ou le passage des camions, rien d'autre. »</td></tr>
          <tr><td>« Vous m'espionnez avec ça ? »</td><td>« Le capteur mesure seulement les vibrations du sol. Il n'a pas de caméra. »</td></tr>
          <tr><td>« Combien vous me payez ? »</td><td>« Je note votre demande et je la transmets. Je ne peux rien vous promettre aujourd'hui. »</td></tr>
          <tr><td>« Et mes cultures ? »</td><td>« Dites-moi où il ne faut pas passer, je l'inscris pour les équipes. S'il y a un dégât, on vient le constater avec vous. »</td></tr>
          <tr><td>« Non, je ne veux pas. »</td><td>« Je comprends, je le note. Est-ce qu'un capteur en bordure, ou juste le passage, vous conviendrait ? » Si c'est encore non, on remercie et on part.</td></tr>
        </table>
        <p><b>La phrase qui sauve</b> : « Je vais en référer à mes responsables et je reviens vers vous. » Et on revient <b>vraiment</b>.</p>
        <p>La personne s'énerve ou menace ? On ne discute pas, on s'éloigne et on prévient son responsable.</p>` }
    ],
    quiz: [
      { q: "Un point tombe dans le jardin commun d'un immeuble. À qui s'adresser ?", a: ["À la gérance ou au propriétaire", "Au premier habitant croisé", "Au concierge de l'immeuble voisin", "À personne, c'est public"], c: 0, why: "Un jardin commun n'est rattaché à aucun locataire : il faut la gérance ou le propriétaire." },
      { q: "Le champ est exploité par un agriculteur locataire. Vous voyez qui en premier ?", a: ["L'exploitant, puis le propriétaire si nécessaire", "Uniquement le propriétaire", "La commune", "Le voisin"], c: 0, why: "L'exploitant a l'usage du terrain et connaît les cultures, les drainages et les animaux." },
      { q: "Un propriétaire demande : « Combien vous me payez ? »", a: ["Je note, je transmets, je ne promets rien", "Je propose un montant", "Je dis qu'il n'aura jamais rien", "Je change de sujet"], c: 0, why: "Aucun engagement : on en réfère à ses responsables et on revient vers la personne." },
      { q: "Quelle image utiliser pour expliquer la méthode ?", a: ["Une échographie du sous-sol", "Un forage", "Un tremblement de terre", "Une explosion contrôlée"], c: 0, why: "On envoie des vibrations et on écoute l'écho." },
      { q: "Quand demander un accord écrit plutôt qu'oral ?", a: ["Quand on sent une complication possible", "Toujours", "Jamais", "Seulement en ville"], c: 0, why: "L'oral est privilégié, l'écrit sert quand un désaccord est possible plus tard." },
      { q: "« Vous garantissez qu'il n'y aura aucune fissure ? »", a: ["J'explique les mesures de vibration et la hotline, sans garantir", "Je garantis, pour obtenir l'accord", "Je réponds que ce n'est pas mon problème", "Je dis que les fissures sont normales"], c: 0, why: "Rassurer sans mentir : on explique le contrôle, on ne promet pas." },
      { q: "Quand saisir la visite dans l'APP ?", a: ["Tout de suite, avant de partir", "À la fin du mois", "Quand le responsable le demande", "Seulement si c'est un accord"], c: 0, why: "Un refus ou une condition non saisis envoient une équipe au mauvais endroit." }
    ]
  };

  /* ---------- 2. L'APP et les cas ---------- */
  APP.MODULES.permit_app = {
    title: "Permit : l'APP et les cas pratiques", icon: "db", color: "#b4487a",
    intro: "Un langage commun pour que chaque équipe sache où elle peut aller, et comment.",
    lessons: [
      { id: "pa-1", title: "Statut et accès : le langage commun", min: 6, html: `
        <p>Chaque parcelle de l'APP a un <b>statut</b> (où en est-on ?) et un <b>accès</b> (qu'a-t-on le droit d'y faire ?). Les libellés sont en anglais.</p>
        <h4>Les statuts</h4>
        <table class="tbl small">
          <tr><th>Étape</th><th>Statut</th><th>Sens</th></tr>
          <tr><td rowspan="3"><b>À démarrer</b></td><td>${sw("#FF0D86")}To be started</td><td>pas encore contacté</td></tr>
          <tr><td>${sw("#FF860D")}Unknown contact</td><td>interlocuteur inconnu, à chercher</td></tr>
          <tr><td>${sw("#FF860D")}Notice left</td><td>absent : flyer et carte laissés</td></tr>
          <tr><td rowspan="4"><b>En cours</b></td><td>${sw("#0DFFFF")}Work in progress</td><td>contact établi, discussion en cours</td></tr>
          <tr><td>${sw("#0DD7FF")}Restart contacts</td><td>à relancer</td></tr>
          <tr><td>${sw("#0D86FF")}Wait for answer</td><td>on attend une réponse</td></tr>
          <tr><td>${sw("#C20DFF")}Move points</td><td>des points sont à déplacer</td></tr>
          <tr><td rowspan="3"><b>Final</b></td><td>${sw("#49FF0D")}Authorized</td><td>accord</td></tr>
          <tr><td>${sw("#0DFF49")}Authorized under conditions</td><td>accord <b>avec conditions</b>, à lire avant d'entrer</td></tr>
          <tr><td>${sw("#FF0D0D")}Refusal</td><td>refus</td></tr>
          <tr><td rowspan="2"><b>Réclamation</b></td><td>${sw("#FF0DC2")}Negotiation</td><td>discussion en cours</td></tr>
          <tr><td>${sw("#FF0D86")}Damage Claim</td><td>demande pour dégât</td></tr>
          <tr><td><b>Hors projet</b></td><td>${sw("#FFFFFF")}Not impacted</td><td>parcelle non impactée</td></tr>
        </table>
        <h4>Les accès</h4>
        <table class="tbl small">
          <tr><th>Accès</th><th>Autorise à</th></tr>
          <tr><td>${sw("#0DFF0D")}<b>Sources &amp; receivers</b></td><td>vibrer et poser</td></tr>
          <tr><td>${sw("#FFFF0D")}<b>Receivers only</b></td><td>poser des capteurs seulement</td></tr>
          <tr><td>${sw("#FF860D")}<b>Sources only</b></td><td>vibrer seulement</td></tr>
          <tr><td>${sw("#C20DFF")}<b>Transit only</b></td><td>passer, sans poser ni vibrer</td></tr>
          <tr><td>${sw("#FF0D0D")}<b>Access forbidden</b></td><td>rien : NO GO</td></tr>
        </table>
        <div class="callout red"><b>Tant que le statut n'est pas « Authorized » ou « Authorized under conditions », l'accès reste interdit.</b> « Il avait l'air d'accord » n'est pas un statut.</div>` },

      { id: "pa-2", title: "Bien remplir une fiche", min: 5, html: `
        <h4>Les champs à ne pas oublier</h4>
        <table class="tbl small">
          <tr><th>Champ</th><th>À remplir quand…</th></tr>
          <tr><td><b>Needs key</b></td><td>il faut une clé, un badge ou un code pour entrer</td></tr>
          <tr><td><b>Needs scouting</b></td><td>l'accès doit être vérifié sur place</td></tr>
          <tr><td><b>Warn ahead</b></td><td>la personne veut être prévenue avant notre passage</td></tr>
          <tr><td><b>Vib parking</b></td><td>les vibrateurs peuvent s'y garer</td></tr>
          <tr><td><b>Priority</b></td><td>la parcelle est à traiter en priorité</td></tr>
          <tr><td><b>Permit type</b></td><td>toujours : c'est la forme de l'accord (oral, e-mail, PDF…)</td></tr>
        </table>
        <h4>Un bon commentaire</h4>
        <p>L'équipe qui le lit est sur place, parfois de nuit, et n'a jamais rencontré la personne. Elle doit savoir <b>quoi faire</b> en trois secondes.</p>
        <table class="tbl small">
          <tr><th>À éviter</th><th>À écrire</th></tr>
          <tr><td>« Voir avec lui »</td><td>« Prévenir l'exploitant par message avant la pose et avant le retrait »</td></tr>
          <tr><td>« OK mais attention »</td><td>« Capteurs en bord de route uniquement, pas dans le champ »</td></tr>
          <tr><td>« Vaches »</td><td>« Enclos avec des vaches : marquer avec une sucette, pas de flag, refermer le portail »</td></tr>
          <tr><td>« Barrière »</td><td>« Borne métallique : clé pour dévisser l'écrou, la remettre après le passage »</td></tr>
        </table>
        <ul>
          <li>Une consigne = une phrase. Le plus important en premier.</li>
          <li>Que des <b>faits utiles</b> : jamais de jugement sur la personne.</li>
          <li>Les coordonnées vont dans la fiche de contact, pas dans les messages de groupe.</li>
        </ul>
        <div class="callout big"><b>L'APP doit être à jour chaque vendredi.</b> Le reste de la semaine, on saisit au fur et à mesure.</div>` },

      { id: "pa-3", title: "Cas pratiques : les parcelles", min: 7, html: `
        <p class="small muted">Schémas : vert = autorisé, rouge = refus, blanc = non impacté, violet = passage seulement. Point jaune = capteur, point rouge = source.</p>
        <h4>« Refus, mais… »</h4>
        ${row([sch("refus", "Refus des deux côtés, mais les points sont sur la route publique.")])}
        <p>Le refus vaut pour <b>la parcelle</b>, pas pour la route publique qui la longe. On enregistre le refus, on garde les points du domaine public, et on avertit les équipes : ni capteur, ni pied, ni demi-tour sur la parcelle rouge.</p>
        <h4>Impactée ou pas ?</h4>
        ${row([sch("limite", "Des points tout près de la limite."), sch("passage", "Aucun point à gauche, mais le chemin d'accès la traverse.")])}
        <ul>
          <li><b>Point en limite</b> : un léger déplacement peut faire changer de parcelle. On vérifie sur place et on informe aussi le voisin.</li>
          <li><b>Pas de point, mais un passage</b> : la parcelle est concernée. Il faut au moins l'accès « Transit only ».</li>
        </ul>
        <h4>La grande parcelle</h4>
        ${row([sch("grande", "Une seule parcelle, plusieurs cultures, parfois plusieurs exploitants.")])}
        <p>Un seul accord peut débloquer beaucoup de points, et un seul refus en faire perdre autant : on la traite <b>en priorité</b>. Demander qui exploite chaque partie, et ce qui change d'une zone à l'autre.</p>
        <h4>Simplifier</h4>
        ${row([sch("regie", "Trois parcelles voisines, une seule gérance : un seul rendez-vous.")])}
        <p>Regrouper par propriétaire ou par gérance <b>avant</b> de sonner à chaque porte. On gagne du temps, et la personne n'est contactée qu'une fois.</p>
        <h4>Le propriétaire multiple</h4>
        <p>Certaines parcelles ont des dizaines de propriétaires. On cherche l'<b>exploitant</b> et la personne qui <b>représente</b> les autres, et on écrit dans la fiche qui a donné l'accord.</p>` },

      { id: "pa-4", title: "Cas pratiques : voir sur le terrain", min: 5, html: `
        <p>La carte ne montre pas tout. Un <b>coup d'œil</b> de jour évite un convoi bloqué la nuit.</p>
        ${row([fig("img/permit_gabarit.jpg", "Barre ouverte ce jour-là. Une fois fermée, elle limite la hauteur à 2 m : qui l'ouvre pour le convoi ?"), fig("img/permit_arbre.jpg", "Chemin autorisé, mais coupé par un arbre."), fig("img/permit_borne.jpg", "Borne démontable : quel outil faut-il ?"), fig("img/permit_cadenas.jpg", "Barrière cadenassée : qui a la clé ?")])}
        <h4>À regarder à chaque visite</h4>
        <ul class="checklist">
          <li>Largeur, hauteur et virages : un Mark IV passe-t-il, et peut-il faire demi-tour ?</li>
          <li>Barrières, bornes, chaînes, cadenas : clé, outil, personne à appeler</li>
          <li>État du chemin : boue, arbre, travaux</li>
          <li>Ponts, limites de poids, conduites, drainages</li>
          <li>Animaux, clôtures électriques</li>
          <li>Places possibles pour garer les camions</li>
        </ul>
        <p>Une <b>photo</b> et une phrase claire suffisent. On revérifie les points délicats <b>peu avant le passage</b> : un accès libre en septembre peut être fermé en janvier.</p>
        <h4>Les demandes « en passant »</h4>
        <p>Un voisin vous arrête et donne une consigne : on la note <b>tout de suite</b> dans l'APP, avec son nom et sa parcelle. Une promesse faite au bord du chemin et jamais transmise devient une plainte.</p>` }
    ],
    quiz: [
      { q: "Statut « Wait for answer ». L'équipe peut-elle poser ?", a: ["Non, l'accès reste interdit", "Oui, si personne n'est là", "Oui, seulement les capteurs", "Oui, le soir"], c: 0, why: "Seuls « Authorized » et « Authorized under conditions » ouvrent un accès." },
      { q: "L'exploitant accepte le passage des camions, mais ni pose ni vibration. Quel accès ?", a: ["Transit only", "Sources only", "Sources & receivers", "Receivers only"], c: 0, why: "Passer, sans poser ni vibrer." },
      { q: "Quand l'APP doit-elle être à jour ?", a: ["Chaque vendredi", "Chaque fin de mois", "Au début de la production", "Quand on a le temps"], c: 0, why: "Et on saisit au fur et à mesure pendant la semaine." },
      { q: "Refus sur un champ, mais les points sont sur la route communale qui le longe :", a: ["Refus sur le champ, les points sur la route restent possibles", "On supprime tous les points du village", "On pose dans le champ quand même", "On ne saisit rien"], c: 0, why: "Le refus concerne la parcelle. Les équipes ne doivent pas y mettre le pied." },
      { q: "Quel commentaire aide vraiment l'équipe de terrain ?", a: ["« Prévenir l'exploitant par message avant la pose »", "« Voir avec lui »", "« Attention »", "« Monsieur pas commode »"], c: 0, why: "Une action claire, sans jugement sur la personne." },
      { q: "Aucun point sur une parcelle, mais le convoi doit la traverser :", a: ["Elle est concernée : il faut un accord de passage", "Elle n'est pas impactée, on passe", "On passe seulement de nuit", "On demande au voisin"], c: 0, why: "Il faut au moins l'accès « Transit only »." },
      { img: "img/permit_gabarit.jpg", q: "L'accès est autorisé et la barre est ouverte le jour de votre visite. Que notez-vous ?", a: ["Hauteur limitée à 2 m si la barre est fermée : trouver qui l'ouvre la nuit du passage", "Rien, l'accord suffit", "Barre ouverte, tout va bien", "Les vibrateurs passent dessous"], c: 0, why: "Ouverte aujourd'hui, elle peut être fermée la nuit du convoi. Un vibrateur ne passe pas sous 2 m." },
      { img: "img/permit_borne.jpg", q: "Cette borne ferme le chemin. Quelle information est utile ?", a: ["L'outil pour dévisser l'écrou, et qui l'autorise", "La couleur de la borne", "La hauteur de la borne", "Aucune, on la contourne"], c: 0, why: "L'équipe de nuit doit arriver avec le bon outil et l'accord." }
    ]
  };

  /* ---------- 3. Pose, nuit, hotline ---------- */
  APP.MODULES.permit_terrain = {
    title: "Permit : pose, convoi de nuit et hotline", icon: "phone", color: "#b4487a",
    intro: "Tenir les promesses faites aux propriétaires, ouvrir la route au convoi et répondre au public.",
    lessons: [
      { id: "pt-1", title: "Pendant la pose : le lien avec les équipes", min: 4, html: `
        <h4>Trois missions</h4>
        <ul>
          <li><b>Transmettre</b> : les consignes des propriétaires arrivent aux équipes, et les remarques des équipes reviennent aux propriétaires.</li>
          <li><b>Anticiper</b> : suivre le programme, prévenir à l'avance ceux qui l'ont demandé (« Warn ahead »).</li>
          <li><b>Accompagner</b> : être présent quand un rendez-vous a été fixé.</li>
        </ul>
        <h4>Chaque jour</h4>
        <ol class="steps">
          <li>Regarder où vont les équipes <b>le lendemain</b>.</li>
          <li>Relire les fiches des parcelles concernées : conditions, clés, animaux.</li>
          <li>Prévenir les personnes par le moyen convenu.</li>
          <li>Donner aux chefs d'équipe les consignes du jour, <b>sans attendre qu'ils les cherchent</b>.</li>
          <li>Le soir : mettre à jour l'APP avec ce qui a changé.</li>
        </ol>
        <h4>Une équipe vous appelle</h4>
        <ul>
          <li><b>Le propriétaire s'oppose</b> : l'équipe s'arrête et sort de la parcelle. Vous prenez le relais et vous changez le statut si c'est un refus.</li>
          <li><b>Point déplacé</b> : vérifier qu'il n'est pas passé chez le voisin.</li>
          <li><b>Demande de retrait</b> d'un capteur ou d'un flag : noter, prévenir le chef d'équipe, confirmer à la personne quand c'est fait.</li>
        </ul>` },

      { id: "pt-2", title: "De jour : préparer les accès de la nuit", min: 4, html: `
        <p>À 2 h du matin, personne ne viendra ouvrir une barrière. Tout se prépare <b>le jour</b>.</p>
        <ul class="checklist">
          <li>Revoir sur place les barrières et obstacles signalés</li>
          <li>Obtenir les clés et convenir de qui ouvre, et quand</li>
          <li>Fixer les rendez-vous des cas particuliers</li>
          <li>Prévenir les personnes qui l'ont demandé</li>
          <li>Transmettre tout cela à l'équipe de nuit</li>
        </ul>
        ${row([fig("img/permit_cadenas.jpg", "Cadenas sur une barrière : la clé est testée de jour, pas devant le convoi.")])}
        <h4>Passer le relais à la nuit</h4>
        <p>Pour chaque accès : <b>où</b>, <b>comment ouvrir</b>, <b>qui appeler</b>, <b>comment laisser les lieux</b>. Une clé est toujours étiquetée, et rendue.</p>
        <div class="callout">Un portail trouvé fermé se referme. Un chemin utilisé se laisse propre.</div>` },

      { id: "pt-3", title: "De nuit : accompagner le convoi", min: 5, html: `
        <p>Le permit online est la <b>voix du convoi</b>. Pendant que les chauffeurs et le traffic control travaillent, c'est lui qui parle aux habitants.</p>
        ${row([fig("img/permit_convoi.jpg", "Convoi de nuit au pied d'un immeuble : les habitants nous voient et nous entendent.")])}
        <h4>Votre travail</h4>
        <ul>
          <li><b>Devancer</b> : barrières ouvertes avant l'arrivée des camions.</li>
          <li><b>Aller vers les gens</b>, sans attendre qu'ils approchent des machines. Se présenter, expliquer, donner un flyer.</li>
          <li><b>Tenir les curieux hors de la zone</b> de travail.</li>
          <li>Parler doucement et garder l'œil sur la circulation.</li>
        </ul>
        <h4>Quelqu'un est réveillé et en colère</h4>
        <ol class="steps">
          <li>L'écouter jusqu'au bout.</li>
          <li>S'excuser pour la gêne et expliquer ce qui se passe.</li>
          <li>Dire ce qu'on sait : « le convoi avance de point en point ». Pas d'heure garantie.</li>
          <li>Donner le flyer avec la hotline, noter l'adresse et l'heure.</li>
          <li>La tension monte ? Prendre de la distance, prévenir le <b>chef de nuit</b>, et la police (117) en cas de menace.</li>
        </ol>
        <div class="callout red"><b>Votre sécurité d'abord</b> : haute visibilité classe 3, jamais entre deux camions, jamais dans un angle mort, jamais sur la voie sans le traffic control.</div>` },

      { id: "pt-4", title: "Hotline, plaintes et dégâts", min: 5, html: `
        <div class="callout big">Hotline publique : <b data-widget="hotline"></b></div>
        <h4>Au téléphone</h4>
        <ol class="steps">
          <li>Se présenter et laisser parler.</li>
          <li>Noter <b>qui, où, quand, quoi</b>, et le numéro de rappel.</li>
          <li>Reformuler pour montrer qu'on a compris.</li>
          <li>Dire la suite : qui rappelle, et quand.</li>
          <li>Transmettre, puis <b>rappeler comme promis</b>, même sans réponse définitive.</li>
        </ol>
        <h4>Selon le cas</h4>
        <table class="tbl">
          <tr><th>Appel</th><th>Suite</th></tr>
          <tr><td><b>Question</b> sur le projet</td><td>Répondre simplement, proposer le flyer.</td></tr>
          <tr><td><b>Bruit</b> la nuit</td><td>Noter le lieu et l'heure, prévenir le chef de nuit.</td></tr>
          <tr><td><b>Cultures, ornières</b></td><td>Visite avec l'exploitant, photos, statut « Damage Claim ». Le montant suit les barèmes, jamais une estimation au téléphone.</td></tr>
          <tr><td><b>Bâtiment</b></td><td>Adresse, date et heure, photos. Demander à l'acquisition la <b>position</b> et la <b>valeur PPV</b> avant toute réponse.</td></tr>
          <tr><td><b>Capteur trouvé</b></td><td>Demander de ne pas le déplacer, noter l'endroit, prévenir l'équipe de ligne.</td></tr>
          <tr><td><b>Danger immédiat</b></td><td>Numéros d'urgence d'abord, puis chef de nuit ou responsable.</td></tr>
        </table>
        <div class="callout"><b>Ne jamais reconnaître une responsabilité ni annoncer un montant.</b> On constate, on documente, on transmet.</div>
        <p>Un journaliste appelle ? On ne commente pas : on note ses coordonnées et on transmet au responsable.</p>` }
    ],
    quiz: [
      { q: "Le propriétaire s'oppose alors que l'équipe pose ses capteurs :", a: ["L'équipe s'arrête et sort, le permit prend le relais", "L'équipe finit vite", "L'équipe montre l'APP et continue", "L'équipe appelle la police"], c: 0, why: "On ne force jamais. Le permit discute et corrige le statut si c'est un refus." },
      { q: "Quand teste-t-on la clé d'une barrière ?", a: ["De jour, avant le passage du convoi", "À l'arrivée des camions", "Jamais, le propriétaire est fiable", "Après le passage"], c: 0, why: "La nuit, personne ne viendra ouvrir." },
      { q: "Un habitant réveillé sort en colère. Premier réflexe ?", a: ["L'écouter jusqu'au bout", "Lui dire de se recoucher", "Lui promettre un dédommagement", "L'ignorer"], c: 0, why: "Écouter, expliquer, donner le flyer, noter. Sans promettre." },
      { q: "Un agriculteur appelle pour des ornières et demande un montant :", a: ["Je fixe une visite avec photos, sans donner de montant", "J'annonce 500 francs", "Je dis que c'est la météo", "Je raccroche"], c: 0, why: "Le montant suit les barèmes après constat sur place." },
      { q: "Appel pour une fissure. Que demander à l'acquisition ?", a: ["La position, la date-heure et la valeur PPV", "Le nom du chauffeur", "Le plan de la maison", "Rien"], c: 0, why: "Les mesures permettent de répondre sur des faits." },
      { q: "De nuit, des curieux s'approchent des camions :", a: ["Je vais vers eux et je les garde hors de la zone", "Je les laisse monter pour voir", "J'attends qu'ils partent", "Je demande au chauffeur de klaxonner"], c: 0, why: "C'est le rôle du permit online : accueillir, expliquer et protéger." },
      { q: "Pour qui remplit-on « Warn ahead » ?", a: ["Pour ceux qui veulent être prévenus avant notre passage", "Pour tous les refus", "Pour les routes cantonales", "Pour les parcelles sans points"], c: 0, why: "Et on les prévient vraiment : c'est une promesse faite au propriétaire." }
    ]
  };

  /* ---------- Groupe et affectation ---------- */
  APP.GROUPES.splice(1, 0, { id: "permit", label: "Permittage", color: "#b4487a" });
  APP.POSTES.forEach(function (p) {
    if (p.id !== "permit" && p.id !== "resp-permit") return;
    p.g = "permit";
    if (p.id === "permit") { p.label = "Permit (permitteur)"; p.shift = "Jour et nuit"; }
    var first = ["hse_route", "hse_vibro", "permit", "permit_visite", "permit_app", "permit_terrain"];
    p.modules = first.concat(p.modules.filter(function (m) { return first.indexOf(m) < 0; }));
  });
})();
