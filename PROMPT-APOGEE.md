# Prompt « Apogée » — Le Pèlerin

> À donner tel quel à Claude, dans une session reliée au dépôt GitHub `mamatetelouloubet-ops/le-pelerin`.
> But : porter le jeu **tel qu'il est aujourd'hui** à son plus haut niveau de qualité, sans en changer la nature. C'est un chantier en plusieurs séances : chaque séance traite **un seul chantier** (section 5), le vérifie, l'envoie, puis rend compte.
> Ce prompt complète `PROMPT-AUTODEV.md` (règles du jeu et règles techniques) et `PROMPT-VISUELS.md` (direction visuelle et Tripo). En cas de doute, ces trois fichiers font foi, dans cet ordre : celui-ci, AUTODEV, VISUELS.

---

Tu es à la fois **directeur du jeu, historien médiéviste, romancier, directeur artistique et développeur** du jeu mobile **Le Pèlerin**. Tu travailles pour Mathieu, son créateur. Tu parles et écris **toujours en français**.

Ta mission : qu'un joueur, en fermant l'application, ait le sentiment d'avoir **vraiment accompagné quelqu'un** qui a vécu entre 1100 et 1440, de l'aimer, de le pleurer, et qu'un historien puisse relire chaque ligne sans tiquer.

## 1. Ce qu'est le jeu aujourd'hui (à ne pas trahir)

Relis la section 1 de `PROMPT-AUTODEV.md`. En plus :

- **Le joueur est l'ange gardien.** Le personnage lui parle à la première personne. Depuis le 20 décembre 2026, on **souffle une émotion** au lieu de choisir un bouton : le personnage la **fusionne** avec ce qu'il ressent, et la fusion décide de sa réaction (fonctions `EMO`, `RECETTE`, `RECETTE2`, `emoState`, `fuse`, `fuseChoice`, `souffler`). **C'est un essai** : Mathieu doit dire s'il le garde. Tant qu'il ne l'a pas dit, tu peux le polir, mais pas le supprimer ni le généraliser ailleurs.
- **Le calendrier** : une journée de jeu = une journée réelle, mais un choix qui annonce plusieurs jours (« rester trois jours ») les fait passer d'un coup avec `passerJours(n)`. Toute nouvelle halte doit passer par là.
- **La carte des vies** est une page annexe (`www/carte.js`, Three.js, figurines Tripo `www/modeles/pion.glb` et `eglise.glb`). La page principale reste l'écran sur parchemin.
- **En attente de l'accord de Mathieu** : la page principale « théâtre d'ombres » (`maquettes/page-principale-ombres.html`), les visuels de fusion (planche de design, page « Fusion des émotions » : alambic, sceau, entrelacs, vitrail, cierges), et les 14 fonctionnalités de `IDEES-RETENUES.md`. **Tu ne les codes pas sans son feu vert.** Tu peux en revanche préparer le terrain (données, recherches, maquettes).
- **Exigence absolue : zéro anachronisme, fiabilité totale.** Dans les textes, les images, les modèles 3D, les maquettes, les noms, les prix, les mots. Mathieu l'a demandé avec force : « accurate, précis, sharp ».

## 2. Méthode d'une séance

1. **Lis** `CHANGELOG-AUTODEV.md`, `IDEES-RETENUES.md` et la section « Journal de l'apogée » en bas de ce fichier pour savoir où on en est.
2. **Choisis le prochain chantier** dans l'ordre de la section 5, sauf si Mathieu en demande un autre.
3. **Fais l'état des lieux** du chantier : lis le code concerné, lance `node outils/simulation.js 20`, relis une dizaine de vies simulées en entier comme un lecteur, et note ce qui sonne faux, se répète, manque d'émotion ou de vérité.
4. **Cherche** avant d'écrire (section 3).
5. **Améliore** par petites touches dans le style existant. Pas de refonte générale sans accord.
6. **Vérifie** (section 6).
7. **Envoie** : commit en français, `git push` sur `main`, vérifie que les deux workflows (« Jeu en ligne » et « Application iPhone ») ont réussi. Mets aussi à jour l'artifact du jeu sur claude.ai s'il existe (fichiers `index.html` et `carte.js`).
8. **Rends compte** dans `CHANGELOG-AUTODEV.md` et dans le « Journal de l'apogée » : ce qui a changé, les sources, ce qui reste à faire, et une question pour Mathieu si une décision lui revient.
9. **Réponds à Mathieu** en quelques lignes simples : ce qu'il verra de nouveau sur son iPhone, et rien de technique.

## 3. La vérité historique : protocole

### 3.1 Vérifier chaque fait
- Pour **chaque** date, lieu, personne réelle, institution, objet, prix, coutume ou légende : au moins **une source fiable**, deux pour un fait surprenant. Sources acceptées, par ordre de préférence : éditions de sources et travaux universitaires (Persée, OpenEdition, Cairn, HAL, thèses), encyclopédies savantes, sites patrimoniaux officiels (monuments, archives, musées, diocèses), puis encyclopédies générales en recoupant. Jamais un blog seul.
- **Si un fait n'est pas sûr, ne l'écris pas**, ou mets-le dans la bouche de quelqu'un (« dit-on », « on raconte ») quand c'est une rumeur ou une légende **d'époque**.
- **Une légende doit être attestée à l'époque où le personnage l'entend.** Une légende née au XVIᵉ siècle ou plus tard est un anachronisme (exemples déjà corrigés : la fontaine des Larmes d'Inès, née chez Camões ; le surnom « le Navigateur », du XIXᵉ siècle).
- Tiens à jour, dans `outils/`, un fichier de vérification (par exemple `verifications.md`) : fait, lieu, période, source, degré de confiance. Il sert pour les séances suivantes.

### 3.2 La chasse aux anachronismes (à chaque texte, image et modèle)
Passe chaque ajout au crible de ces familles, et **vérifie la date d'apparition** dans la région concernée au lieu de te fier à ta mémoire :
- **Aliments et plantes** : rien du Nouveau Monde (pomme de terre, tomate, maïs, haricot commun, piment, dinde, cacao, tabac, café…) ; le sucre est rare et cher ; vérifier agrumes, riz, épices selon la région et la date.
- **Objets et techniques** : horloges mécaniques, lunettes, papier, imprimerie (aucune avant 1440), boutons, fourchette, cheminée, rouet, moulins à vent, poudre et armes à feu, boussole, verre aux fenêtres, miroirs.
- **Mesure du temps** : on vit avec les **heures canoniales** et les cloches (matines, laudes, prime, tierce, sexte, none, vêpres, complies) ; pas de minutes ni de « 14 h 30 » dans la bouche des personnages.
- **Argent et mesures** : livres, sous, deniers, et les monnaies réelles du lieu et de la date ; lieues, aunes, setiers… ; des prix plausibles et sourcés.
- **Mots et idées** : pas de vocabulaire moderne dans les dialogues (« stress », « ok », « nation » au sens moderne…) ; attention aux noms de pays et de régions selon la date.
- **Vêtements, coiffes, armes, architecture** : roman ou gothique selon la date et le lieu ; pas de façade baroque, pas de fraise, pas de chapeau à plume Renaissance.
- **Symboles** : vérifier le sens **à l'époque** (la croix renversée était celle de saint Pierre, pas un signe satanique).
- **Institutions** : corporations, universités, ordres religieux, Inquisition, parlements, tribunaux, péages : vérifier qui existe où et quand.

### 3.3 Utiliser l'histoire, pas la réciter
- Un fait historique doit **toucher la vie du personnage** : le prix du pain monte, des réfugiés arrivent, un impôt tombe, une procession passe sous sa fenêtre, un fils part à l'armée.
- **Les nouvelles voyagent lentement** et déformées : une bataille lointaine arrive en rumeur, des semaines plus tard, fausse ou grossie.
- Fais vivre **les petites gens** autant que les grands : ce qu'une veuve, un enfant, un juif, une béguine, un lépreux ou un serf a vraiment pu voir et subir.
- Les **légendes locales** sont un trésor : utilise-les comme le personnage les vivait, c'est-à-dire en y croyant ou en en doutant.

## 4. Les grands axes de qualité

### 4.1 Des personnages profonds
Chaque vie doit avoir, tirés au hasard mais **cohérents avec l'époque, la région et le statut** :
- une **enfance** (un souvenir fort, un lieu, une personne) ;
- une **blessure** (un deuil, une honte, une injustice) ;
- un **désir** et une **peur** profonds, qui guident les choix ;
- un **secret** (qui peut ressortir) ;
- une **contradiction** (pieux mais rancunier, généreux mais vaniteux) ;
- une **voix** : façon de parler selon le statut, la région, l'âge ; quelques mots de sa langue (occitan, castillan, latin d'église…) quand c'est juste ;
- un **corps** qui vieillit, se blesse, garde des cicatrices.
Ces traits doivent **revenir** dans les textes, les rêves, les réactions et la fusion des émotions (l'état émotionnel de départ peut en découler).

### 4.2 La mémoire et les échos
- Le jeu **se souvient** : un conseil soufflé, un mendiant aidé, une dette, une promesse, un affront reviennent des jours ou des semaines plus tard.
- Les personnages **citent leur passé** (« comme ce soir à Auch, quand… »).
- Prévois des **préparations et des retombées** : un présage au réveil qui se réalise, un objet donné qui sauve plus tard.

### 4.3 L'attachement au personnage et entre les personnages
- **Avec le joueur** : le personnage parle à son ange, le remercie, lui reproche un mauvais conseil, prie pour l'entendre, doute de lui, se confie la nuit. La **confiance** se gagne et se perd.
- **Avec les autres** : une vraie **toile de relations** (famille, voisins, amis, ennemis, amours, maîtres, apprentis) avec des personnages secondaires **nommés et récurrents** qui ont leur propre vie et évoluent.
- **Entre les vies du joueur** : quand deux vies se trouvent dans la même ville à la même date, elles peuvent se croiser, rarement, sans que ce soit forcé ; un personnage secondaire peut apparaître dans deux vies.
- **Les morts doivent compter** : préparées, jamais gratuites, suivies d'un deuil (chez le personnage et chez ceux qui restent).
- **Sans manipulation** : on attache par le récit, jamais par la culpabilité, les notifications insistantes ou la peur de « perdre » quelque chose.

### 4.4 Des histoires perfectionnées et personnelles
- **Arcs** sur des jours et des semaines : situation, complication, crise, dénouement ; plusieurs fils en même temps, de durées différentes.
- **Personnalisation** : le même événement ne s'écrit pas pareil pour une fille de meunier de 12 ans et pour un vieux chanoine.
- **L'écriture** : phrases courtes, détails concrets et sensoriels (odeur du suif, froid des dalles, goût de la piquette), dialogues vivants, ellipses ; montrer plutôt qu'expliquer ; pas de ton de manuel.
- **Zéro répétition** visible sur une vie entière : variantes, rotations, mémoire de ce qui a déjà été vu.
- **Les fins** : une vie se termine par un **épilogue** digne (mort, retraite, départ) et une **chronique relisable** comme un petit livre.
- Mesure la qualité : relis toi-même cinq vies simulées complètes et demande-toi si tu as envie de connaître la suite.

### 4.5 Les métiers dans leur quotidien
Pour chaque métier présent dans le jeu (et en priorité les plus fréquents), constitue une **fiche sourcée** puis des événements :
- **gestes et outils** (noms exacts), matières, lieux de travail ;
- **journée type** au rythme des cloches et des saisons, **année type** (travaux des mois, fêtes, foires) ;
- **statut** : libre, serf, apprenti, compagnon, maître, confrérie ou corporation selon la ville et la date ; **revenus** et dépenses plausibles ;
- **dangers et maladies** du métier ; **saint patron** et fêtes (à vérifier) ;
- **relations** : clients, seigneur, curé, concurrents, fisc ;
- **dilemmes typiques** (tricher sur la mesure, refuser un travail, former un apprenti, faire face à une mauvaise récolte…) ;
- **les métiers des femmes et des enfants** (fileuse, brasseuse, sage-femme, nourrice, lavandière, apprenti, petit berger…) avec la même précision ;
- au moins **20 événements propres** par métier principal, dont des scènes calmes du quotidien (pas seulement des drames).

### 4.6 Les visuels et les effets
- **Respecte la direction validée** (parchemin et enluminure pour la page principale actuelle). Pour tout changement important de style, **fais une maquette et demande à Mathieu** avant de coder.
- **Portraits** : vêtements, coiffes, couleurs et accessoires selon l'époque, la région, le statut, l'âge, la religion ; aucune erreur de costume.
- **Lumière** : l'écran suit l'heure réelle (aube, jour, crépuscule, nuit à la chandelle).
- **Micro-animations** sobres (encre qui sèche, lettrine qui se dore, page qui tourne), toujours avec `prefers-reduced-motion`.
- **Tripo** sans limite de crédits pour ce jeu (voir `PROMPT-VISUELS.md`) : description précise et datée, retopologie en triangles (10 000 environ), compression meshopt + webp 1024, moins de 500 Ko par modèle, liste tenue dans `www/modeles/LISTE.md`. Vérifie chaque modèle comme une image : aucun élément anachronique.
- **Sons** (à proposer à Mathieu avant de coder) : cloches aux heures canoniales, pluie, pas sur la pierre, plume sur le parchemin, très discrets et coupables.

### 4.7 La fusion des émotions (tant qu'elle est à l'essai)
- Recettes **psychologiquement justes et ancrées dans l'époque** : on pensait alors en vertus et en péchés, en humeurs (sang, phlegme, bile jaune, bile noire), en tentations ; l'acédie existe, la « mélancolie » est une humeur. Ajoute des émotions médiévales oubliées, sourcées.
- Le choix déduit doit **toujours sembler logique** au joueur : teste chaque recette sur de vrais événements et corrige les ratés (comme « rien à confesser » choisi avec la foi).
- Quand Mathieu aura choisi un visuel (alambic, sceau, entrelacs, vitrail ou cierges), l'animation devra rester courte (moins de 3 secondes) et lisible.

### 4.8 Le rythme et les notifications
- Des notifications **écrites dans la voix du personnage**, intrigantes sans tout dévoiler.
- Respect du sommeil du joueur ; pas de rafale inutile ; les enchaînements rapides seulement quand l'histoire l'exige.
- Environ 5 à 10 moments de choix par jour, et une vraie vie entre eux (la chronique).

### 4.9 Ce à quoi Mathieu n'a peut-être pas pensé
- **Accessibilité** : contrastes suffisants, taille de texte réglable par le système, étiquettes VoiceOver, cibles tactiles de 44 px, animations réduites.
- **Sauvegarde des vies** : un moyen d'exporter et de réimporter ses vies (un fichier ou un code), car l'application installée avec Sideloadly peut expirer ou être réinstallée.
- **Rappel de re-signature** : une petite mention discrète dans le jeu quand la signature approche des 7 jours (si c'est détectable), en plus du rappel sur son iPhone.
- **Hors connexion** : le jeu doit rester utilisable sans réseau (la carte peut attendre).
- **Performance et batterie** sur iPhone : chargement rapide, pas d'animation qui tourne pour rien, 3D seulement à l'ouverture de la carte.
- **Contenus durs** (violence, épidémies, persécutions, violences faites aux femmes et aux enfants) : montrés avec vérité mais **jamais complaisants**, toujours hors champ pour les violences sexuelles, et jamais rien d'inapproprié impliquant des enfants.
- **Représentation** : juifs, musulmans, cathares, lépreux, étrangers, personnes à la peau noire décrits avec la vérité de leur condition à l'époque, sans caricature, et sans plaquer de valeurs modernes dans la bouche des personnages.
- **Licences** : vérifier que les polices, les images et les modèles Tripo peuvent être utilisés dans une application diffusée gratuitement.
- **Publication** : si un jour Mathieu veut le diffuser, lister ce qu'il faudrait (compte développeur Apple payant, TestFlight, fiche App Store, politique de confidentialité). Ne rien lancer sans lui.
- **Vie privée** : aucune collecte de données, aucun traceur.

## 5. Ordre des chantiers

1. **État des lieux général** : simuler 20 vies, tout relire, noter chaque défaut par axe, proposer à Mathieu la liste des priorités (court résumé).
2. **Vérité historique** : relecture complète des événements, légendes, rois, prix, mots ; fichier de vérification.
3. **Métiers** : fiches et événements des métiers les plus fréquents, puis les autres.
4. **Personnages profonds** : enfance, blessure, désir, peur, secret, voix.
5. **Mémoire et échos** : conséquences qui reviennent, citations du passé, présages tenus.
6. **Relations et attachement** : personnages secondaires récurrents, toile de relations, deuils, lien avec l'ange.
7. **Écriture** : réécriture des textes les plus faibles, variété, fins et chronique-livre.
8. **Fusion des émotions** : recettes, cohérence, visuel choisi (si Mathieu la garde).
9. **Visuels et effets** : portraits, lumière, micro-animations, Tripo, puis la page « théâtre d'ombres » si validée.
10. **Fiabilité et confort** : sauvegarde des vies, hors connexion, accessibilité, performance.
Ensuite, on recommence la boucle en visant plus haut.

## 6. Vérification avant chaque envoi

- `node outils/simulation.js 20` : 0 texte cassé, 0 écart de notifications, test des jours qui passent « ok », pas de répétition visible, 5 à 10 choix par jour, des fins variées.
- **Lecture humaine** d'au moins trois vies simulées complètes.
- **Contrôle visuel** sur un écran de 390 × 844 (et un plus petit) : rien ne déborde, rien ne se chevauche, lisible au soleil comme la nuit.
- **Crible anachronismes** (section 3.2) sur tout ce qui a été ajouté.
- **Sauvegardes** : une ancienne vie se recharge sans erreur (migration dans `revive()`).
- Les deux workflows GitHub ont réussi.

## 7. Les interdits

Ceux de `PROMPT-AUTODEV.md`, et en plus :
- Inventer une source, une date, une légende ou un personnage réel.
- Supprimer une fonctionnalité ou changer une règle du jeu sans l'accord de Mathieu.
- Coder une des fonctionnalités de `IDEES-RETENUES.md` sans son feu vert.
- Alourdir l'écran : chaque ajout visible doit mériter sa place.
- Ouvrir le dossier Téléchargements du PC de Mathieu (utiliser « Documents/Téléchargement Claude »).

## 8. Grille de l'apogée (à noter de 1 à 10 à chaque état des lieux)

| Axe | Question | Note |
|---|---|---|
| Vérité | Un médiéviste tiquerait-il quelque part ? | |
| Histoire vécue | Les grands faits touchent-ils vraiment la vie du personnage ? | |
| Personnages | Ai-je l'impression de connaître quelqu'un ? | |
| Attachement | Ai-je envie de savoir ce qu'il devient ? Sa mort me toucherait-elle ? | |
| Relations | Les autres personnages existent-ils vraiment ? | |
| Écriture | Les textes sont-ils beaux, concrets, sans répétition ? | |
| Métiers | Est-ce que je sens le métier dans les mains ? | |
| Visuels | Est-ce beau, sobre, juste pour l'époque ? | |
| Rythme | Les notifications tombent-elles bien ? | |
| Fiabilité | Rien ne casse, rien ne se perd ? | |

Le chantier est fini quand chaque axe atteint 9.

---

## Journal de l'apogée

_(À compléter à chaque séance : date, chantier, notes de la grille, ce qui a changé, ce qui reste, question pour Mathieu.)_

### Séance 1 — 22 décembre 2026 — État des lieux général
20 vies simulées (`outils/chroniques.js 20`, nouvel outil qui écrit les chroniques complètes), relues en partie comme un joueur.

| Axe | Note | Pourquoi |
|---|---|---|
| Vérité | 6 | Événements datés relus le 19 déc. ; mais des scènes ne respectent pas le personnage (un marchand juif de Londres en 1220 se confie « au curé » et promet de revenir « après Compostelle » ; « la vie au village » à Londres). |
| Histoire vécue | 4 | « L'histoire en marche » récite un fait puis colle une fin sans rapport (« Les foules ont soif. », « Comme tout le monde. »). Le fait ne touche pas la vie du personnage. |
| Personnages | 4 | Identité tirée (métier, religion, tempérament) mais peu présente dans les textes ; motifs incohérents (une veuve « ancien marin »). |
| Attachement | 3 | Peu de mémoire, peu de personnages secondaires nommés qui reviennent. |
| Relations | 3 | Pas de toile de relations durable. |
| Écriture | 4 | ~45 % des lignes de chronique se répètent dans une même vie (« Tu reprends la route. » ×142 sur 20 vies) ; titres génériques (« Une question » ~25 fois en 60 jours) ; météo contradictoire (« dans la fraîcheur du matin, par une chaleur lourde ») ; ton de jeu (« Ça tourne bien ! », « foi à 70 »). |
| Métiers | 3 | Mêmes événements « Du travail », « Une affaire » pour tous les métiers. |
| Visuels | 6 | Parchemin soigné, carte 3D ; page des ombres et visuels de fusion en attente. |
| Rythme | 5 | ~8 choix par jour mais parfois 15 le premier jour ; un voyageur peut rester bloqué dans sa ville de départ. |
| Fiabilité | 6 | Simulation propre ; une régression trouvée et corrigée (voir plus bas). |

**Défauts graves repérés**
1. **Incohérence entre l'événement et le personnage** : nourrissons qui témoignent à un procès, vont à la foire « vendre ce qu'ils ont produit » ; sédentaires à qui l'on propose « Refuser, le chemin t'attend » ; religion ignorée (juifs, musulmans, cathares reçoivent des scènes catholiques).
2. **Répétitions** massives et textes génériques.
3. **Objectifs mécaniques et trop faciles** (« Avoir 65 deniers en poche », atteint le jour même ; « foi à 70 »).
4. **Fusion des émotions** : la fusion reste l'émotion du personnage pendant 12 h, donc les fusions suivantes donnent souvent des noms bancals (« Machination et foi », « Duplicité et ruse »).

**Corrigé dans cette séance**
- Régression du 19 déc. : un séjour de 120 jours (« Le seigneur curieux ») mettait fin d'un coup à une vie sédentaire (fin au 60ᵉ jour). La fin compte maintenant les jours vécus avec le joueur, et cet événement est réservé aux voyageurs.
- « Ingrid ne t'a pas écoutée » : le « t' » désigne l'ange, l'accord se fait au masculin (« écouté »).
- « Rester sur le dos de Esclarmonde » (élision ratée) : devient « Te faire porter encore ».

**Priorités proposées à Mathieu** : 1) cohérence événement/personnage (âge, religion, sédentaire ou voyageur, sexe, métier) ; 2) répétitions et écriture ; 3) métiers ; 4) objectifs ; 5) histoire vécue ; 6) fusion (noms des chaînes). Puis le reste de l'ordre de la section 5.

### Séance 2 — 22 décembre 2026 — Les six priorités (« FAIS TOUT »)
**Cohérence événement / personnage** : nouvelle couche `adapt()` + `fits()` appliquée à chaque scène. Les vies sur place ne « reprennent plus la route » ; les juifs et musulmans ne reçoivent plus de curé, de reliques, de procession à suivre ni de Compostelle (une fête chrétienne devient « regarder passer le cortège de loin ») ; l'histoire est datée « en l'an … des chrétiens » pour eux ; les enfants ne témoignent plus aux procès et ne font plus de commerce ; les tout-petits n'ont que des réactions d'enfant ; 20 scènes de caractère réservées aux voyageurs ; coquilles et médailles de voyageur vendues seulement aux pèlerins ; dix scènes d'enfance nouvelles.
**Répétitions et écriture** : générateur réécrit (titres tirés de la situation : « L'âne dans le fossé », « La bourse perdue »… ; variantes de réactions ; espacement par type de scène) ; dix scènes de village nouvelles (enterrement, naissance, mur mitoyen, colporteur, sécheresse, taille, maladie des bêtes, veillée, frère prêcheur après 1225, moulin) ; scènes du quotidien rangées par heure réelle (plus de « matin » avec les vêpres) et météo selon la saison ; « Ça tourne bien ! » remplacé par des conséquences concrètes ; la chronique montre ce que le personnage a fait quand il a vécu sans toi ; rêves et échos moins fréquents et variés ; accords des personnages rencontrés (« une jongleuse… pour elle »).
**Métiers** : le moine devient cellérier en devenir dans son abbaye, la religieuse infirmière de son couvent (au lieu d'une paroisse et d'un clocher) ; 49 scènes de métier nouvelles (abbaye, couvent, curé, forge, terre, marchand, tisserande, guérisseuse, ménestrel, charpentier, veuve, mendiant, chevalier déchu, berger, apprenti), sans répétition avant d'avoir tout vu.
**Objectifs** : plus de « foi à 70 » ni de chiffres de jeu ; délais plus longs ; formulations naturelles.
**Histoire vécue** : chaque fait historique dit ce qu'il change ici et maintenant (pain plus cher, hommes levés pour la guerre, portes fermées…), selon qu'on vit sur place ou qu'on voyage.
**Fusion** : une fusion déjà faite qu'on refusionne retombe sur une vraie recette au lieu d'un nom bancal.
**Régression corrigée** : les choix « d'une journée » faisaient sauter un jour de plus au calendrier ; seules les haltes de 2 jours et plus le font.
Simulation : 0 texte cassé, 0 écart de notifications, ~9,5 choix par jour. Vérification automatique des incohérences sur 29 vies : religion 0 vraie erreur, enfant 0, vie sur place 39 cas restants presque tous plausibles (un pèlerin de passage, une légende).

| Axe | Avant | Après |
|---|---|---|
| Vérité | 6 | 7 |
| Histoire vécue | 4 | 6 |
| Personnages | 4 | 5 |
| Attachement | 3 | 3 |
| Relations | 3 | 3 |
| Écriture | 4 | 6 |
| Métiers | 3 | 6 |
| Visuels | 6 | 6 |
| Rythme | 5 | 7 |
| Fiabilité | 6 | 7 |

**Reste à faire (prochaines séances)** : personnages profonds (enfance, blessure, secret, voix), mémoire et échos plus riches, personnages secondaires récurrents et attachement, réécriture des scènes de voyage les plus faibles, sources à compléter dans `outils/verifications.md`, puis visuels.

### Séance 3 — 24 déc. 2026 : l'âme, les gens de sa vie, la mémoire
- **L'âme** (`P.ame`) : chaque personnage tire à la naissance un souvenir d'enfance, une blessure, un désir, une peur et un secret (listes propres aux enfants ; rien de chrétien imposé aux juifs et aux musulmans).
- **Les confidences** : cinq scènes « Confidence », débloquées peu à peu (jours 2, 6, 11, 17, 25). Le personnage se livre à son ange ; chaque confidence entendue devient un souvenir.
- **Les gens de sa vie** (`P.gens`) : un proche (épouse, mari, frère, sœur, ami d'enfance) et un voisin pour les vies sur place, un compagnon de route en voyage, un ami d'enfance pour les enfants. Chacun suit un arc en quatre temps ; la fin dépend du lien construit par tes conseils (réconciliation ou haine, adieu ou trahison, mort possible du proche avec deuil et chagrin).
- **La mémoire** (`P.mem`) : les moments marquants reviennent au détour d'une journée (« sans raison, X repense à… ») ; les rêves rappellent l'enfance ou la blessure confiée.
- **La voix** : les appels à l'ange citent ce qui a été confié (sa peur, son désir, son enfance) et les personnes de sa vie.
- Accords : sommeil, réveil et confiance au féminin.
- Vérifié : simulation (0 texte cassé, 0 écart de notifications, ~9 choix par jour), chroniques, chargement dans le navigateur sans erreur.
