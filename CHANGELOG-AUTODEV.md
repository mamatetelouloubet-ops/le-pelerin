# Journal d'auto-développement

(Chaque séance ajoute ici : date, axe, changements, sources, idée suivante.)

## 16 décembre 2026 — Vie quotidienne : le calendrier liturgique

**Changements**
- Le temps du jeu suit désormais le vrai calendrier chrétien de l'époque. Pâques est calculée pour l'année historique du personnage avec le comput julien (celui du Moyen Âge), et toutes les fêtes mobiles en découlent : jours gras, Carême (des Cendres aux Rameaux), Semaine sainte, Pâques, Rogations, Pentecôte, Fête-Dieu (à partir de 1317).
- Fêtes fixes : Épiphanie (fête des Rois), Chandeleur, Saint-Jean, Assomption, Saint-Michel (jour de terme), Toussaint et jour des Morts, Saint-Martin, Avent, Noël.
- 16 scènes de fête, au plus une par fête et par an, qui ne se déclenchent que le jour même (ou pendant la saison). Elles tiennent compte de la religion : un personnage juif vit la Semaine sainte enfermé chez lui.
- L'ancien événement « Le Carême », qui pouvait tomber n'importe quand, est désactivé (son numéro est gardé pour ne pas casser les sauvegardes).
- L'en-tête affiche la fête ou la saison liturgique en cours, par exemple « 16 décembre 1330 (Avent) ».
- La simulation compte maintenant les fêtes rencontrées.

**Sources**
- Comput julien de Pâques : algorithme de Meeus (Astronomical Algorithms, chap. 8).
- Concile de Latran IV (1215) : confession et communion annuelles à Pâques (canon 21) ; juifs interdits de se montrer en public pendant les derniers jours de la Semaine sainte (canon 68) — Internet Medieval Sourcebook (Fordham), Hérodote.net.
- Gâteau à fève de l'Épiphanie : attesté à la fin du Moyen Âge (charte de l'évêque d'Amiens, 1311, citée par Legrand d'Aussy).
- Fête-Dieu instituée en 1264 et généralisée en 1317 ; adoubements à la Pentecôte ; *La Bataille de Caresme et de Charnage* (fabliau du XIIIe siècle) ; Rogations ; jour des Morts, venu de Cluny.

**Vérification** : `node outils/simulation.js 10` donne 0 texte cassé, 0 écart de notifications, 8,2 choix par jour, et des fêtes rencontrées dans chaque vie.

**Idée pour la prochaine séance** : les jours maigres de la semaine (vendredi, et souvent mercredi et samedi), les fêtes juives (Shabbat, Pessah, Yom Kippour) et musulmanes (Ramadan, calendrier lunaire de l'hégire) pour les personnages concernés.

## 19 décembre 2026 — Correction d'anachronismes et des itinéraires

- Maquettes : la « croix à l'envers » (sens satanique apparu au XXᵉ siècle ; au Moyen Âge c'est la croix de saint Pierre) est remplacée par une figure de cire percée d'épines, objet d'envoûtement réellement redouté (procès de l'évêque de Cahors Hugues Géraud, 1317). La lanterne à cristal bleu (objet de fantaisie) est retirée de la scène réaliste.
- Itinéraires du jeu remis sur les routes décrites par le guide du pèlerin du Codex Calixtinus (XIIᵉ s.) :
  - Toulouse : L'Isle-Jourdain, Auch, Morlaàs, Oloron, Jaca, Puente la Reina (via Tolosana par le Somport), au lieu de Muret, Lectoure et Roncevaux.
  - Rome : de Toulouse par Jaca, et non par Roncevaux.
  - Vézelay : branche de Nevers par Saint-Léonard, au lieu de Nevers puis Bourges.
  - Lisbonne : par Tomar, sans le détour Braga puis Barcelos.
  - Même nombre d'étapes : les vies en cours ne sont pas cassées.
- Événements ajoutés pour les nouvelles étapes (saint Bertrand né à L'Isle-Jourdain, monnaie de Morlaàs, Jaca ancienne capitale aragonaise, jonction des chemins à Puente la Reina, saint Léonard patron des prisonniers, Templiers et ordre du Christ à Tomar — date prudente : 1366).
- Vérification : simulation sans texte cassé ni écart de notifications.

## 19 décembre — relecture complète des événements (427) et des repères (23)
- Dates resserrées : Catherine de Sienne (1368), Castruccio (1316), Louis IX prisonnier (1250), Philippe de Souabe (mort en 1208), Thomas d'Aquin à Cologne (1248-1252), guide des pèlerins (vers 1140), dicton de la Saint-Swithun (attesté en 1315), coq de Barcelos (croix du XIVᵉ s.), coq et poule de Santo Domingo (vers 1350), légende de Senius (XIVᵉ s.), université de Coimbra (1308-1338).
- Faits rectifiés : Sainte-Chapelle consacrée par le légat, linteaux du Portique de la Gloire (1188), Cantigas en galicien, Limoges 1370 (« on dit »), Tournai 1340, fuite de Mathilde à califourchon, Graoully promené aux Rogations, Trebeta (clercs, l'inscription est de 1684), rocher de Roland à Roncevaux (la brèche est à Gavarnie).
- Anachronismes retirés : « le Navigateur » (surnom du XIXᵉ s.), fontaine des Larmes (Camões), miracle des roses d'Isabelle, apparition d'Ourique, cape noire des étudiants, « tripiers » de Porto, « Rome du Portugal », Gargouille de Rouen, loup du diable à Aix (remplacé par les bains de Charlemagne, d'après Éginhard), Inès transportée à Alcobaça en 1361.

## 19 décembre — la carte des vies (page annexe)
- Bouton « Carte » à côté de « Mes vies », et « Voir la carte des vies » sur l'écran des vies. La page principale ne change pas.
- Carte de l'Europe de l'Ouest en 3D légère (côtes réelles Natural Earth), trajets faits en trait plein et à venir en pointillé, villes de départ et d'étape.
- Une figurine Tripo par vie (cyan : la vie en cours, orange qui pulse : elle t'appelle, or : les autres, couchée et grise : vie terminée) ; église romane Tripo à Compostelle.
- Glisser pour se déplacer, pincer pour zoomer, toucher une figurine ou un nom en bas : fiche avec l'âge, le lieu, la date, le dernier événement et « Ouvrir sa vie ».
- Module séparé www/carte.js, chargé seulement à l'ouverture de la carte.

## 19 décembre — les jours annoncés passent vraiment
- Bug : un choix comme « Rester trois jours » (couvent), « S'enfermer et prier » (épidémie, 5 jours) ou « Te reposer trois jours » ne faisait avancer le calendrier que de 15 % de la durée : on pouvait prier trois jours au jour 6 et se retrouver au jour 7.
- Correction : nouvelle fonction passerJours(n). Le calendrier (jour, date, âge, fêtes) avance de n jours d'un coup ; la marche n'avance pas pendant la halte. Les heures de sommeil et les délais de réponse restent en temps réel.
- Les longues haltes (prison 90 jours, armée 30 jours, hospitalité 120 jours) passent aussi d'un coup au lieu de bloquer le voyage pendant des semaines réelles.
- Durées ajoutées aux choix qui en annonçaient une sans la compter : cheval contre une semaine (7), corvée (3), se cacher quelques jours (3), soldats qui repartent trois jours plus tard (3), fuir dans les bois (3), se louer quelques jours (3), shabbat (1), se cacher dans les bois pendant la guerre (2).
- Test automatique ajouté dans outils/simulation.js (testTroisJours).

## 20 décembre — essai de la fusion des émotions
- À chaque événement à plusieurs choix, on ne choisit plus d'abord un bouton : on souffle une émotion (Peur, Colère, Foi, Ruse, Pitié, Courage, plus une émotion rare qui change : Honte, Orgueil, Désir, Espérance, Chagrin, Acédie).
- Le personnage la mêle à ce qu'il ressent (selon l'événement, sa santé, sa foi, sa bourse, son tempérament, ou la fusion précédente pendant 12 h). 49 recettes nommées (Peur + Foi = Prière, Colère + Courage = Confrontation…) et 10 fusions rares en chaîne (Charité + Courage = Sacrifice, Amertume + Colère = Vengeance…).
- La fusion décide du choix, d'après le sens de chaque choix et ses effets. Il peut toujours désobéir.
- Les boutons classiques restent sous « Ou lui dire exactement quoi faire ». La chronique note « tu lui as soufflé… ».

## 22 décembre — Apogée, séance 1 : état des lieux
- Nouvel outil `outils/chroniques.js` : écrit les chroniques complètes de vies simulées pour les relire.
- Bilan noté dans PROMPT-APOGEE.md (journal de l'apogée).
- Corrigé : fin brutale d'une vie sédentaire après un long séjour (régression du 19 déc.), accord « ne t'a pas écouté », élision « sur le dos de Esclarmonde ».

## 22 décembre — Apogée, séance 2 : cohérence, écriture, métiers, objectifs, histoire, fusion
Voir le détail dans PROMPT-APOGEE.md (journal, séance 2). 49 scènes de métier, 10 scènes de village, 10 scènes d'enfance, générateur réécrit, couche de cohérence âge/foi/voyage, objectifs sans chiffres, histoire qui touche la vie, rythme ~9,5 choix par jour.

## 24 déc. 2026 — Apogée, séance 3
- Âme des personnages, confidences, gens de sa vie avec arcs en quatre temps, deuils, souvenirs récurrents, voix de l'ange personnalisée. Accords féminins du sommeil et de la confiance.
