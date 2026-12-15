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
