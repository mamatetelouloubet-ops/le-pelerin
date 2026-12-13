# Le Pèlerin — application mobile

Le jeu complet se trouve dans `www/index.html`. Le reste est l'enveloppe Capacitor qui en fait une vraie application Android et iPhone, avec des **notifications programmées sur le téléphone**.

## Comment marchent les notifications

Le hasard du jeu est « reproductible » : à chaque changement (début de partie, choix du joueur, ouverture de l'application), le jeu calcule à l'avance toute la suite de la vie du personnage et programme les notifications sur le téléphone :

- l'arrivée de chaque choix important ;
- un rappel 30 minutes avant la fin du délai ;
- « Tu n'as pas répondu » quand le personnage a décidé seul ;
- la fin du voyage (mort ou arrivée à Compostelle).

Aucun serveur n'est nécessaire, et ça fonctionne même sans internet. Quand le joueur répond, tout est recalculé et reprogrammé.

## Prérequis

- [Node.js](https://nodejs.org) (version 20 ou plus)
- Pour Android : [Android Studio](https://developer.android.com/studio) (fonctionne sur ton PC Windows)
- Pour iPhone : un **Mac** avec Xcode, et un compte Apple Developer (99 $/an) pour installer l'application durablement sur ton iPhone ou la publier

## Installation

Dans le dossier du projet :

```
npm install
npx cap sync
```

### Android (depuis ton PC Windows)

```
npx cap open android
```

Android Studio s'ouvre. Branche ton téléphone Android (mode développeur activé) ou lance un émulateur, puis clique sur ▶ Run.

### iPhone (nécessite un Mac)

```
npx cap open ios
```

Xcode s'ouvre. Choisis ton équipe de signature (Signing & Capabilities), branche ton iPhone, puis clique sur ▶.

Sans Mac, tu peux compiler la version iPhone en ligne avec un service comme Codemagic (formule gratuite avec machines Mac), mais il faut quand même le compte Apple Developer.

## Modifier le jeu

1. Modifie `www/index.html`.
2. Lance `npx cap sync`.
3. Relance l'application depuis Android Studio ou Xcode.

## Mode test

Dans `www/index.html`, la ligne `const FAST=/demo/.test(location.hash);` contrôle le rythme. Pour tester vite, remplace-la par `const FAST=true;` : les événements arrivent toutes les quelques secondes et l'attente entre deux vies tombe à 30 secondes. Remets-la ensuite comme avant.

## À faire avant une publication

- Icône et écran de démarrage (`npx @capacitor/assets generate` à partir d'une image 1024×1024)
- Inclure les polices dans l'application (aujourd'hui, elles viennent de Google Fonts, avec une police de secours hors ligne)
- Vérifier les dates historiques avec un historien
