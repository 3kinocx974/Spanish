# Español Rápido

App mobile (PWA) pour apprendre l'espagnol rapidement : leçons A1 → B2, flashcards avec répétition espacée (SRS), quiz, prononciation (synthèse vocale), gamification (XP, niveaux, série de jours).

## Fonctionnalités
- **Leçons progressives** A1 / A2 / B1 / B2 avec unités thématiques
- **Flashcards SRS** — retourne la carte, marque « à réviser »
- **Quiz** par unité avec score
- **Prononciation** via Web Speech API (🔊 sur chaque mot / phrase)
- **Gamification** : XP, niveaux, série 🔥
- **PWA offline** : installable sur l'écran d'accueil, fonctionne hors ligne

## Lancer en dev
npm install
npm run dev        # http://localhost:5173

## Build production
npm run build      # génère dist/
npm run preview    # sert dist/ en local

## Installer sur Android
1. Sers le dossier `dist/` (ou ouvre le serveur dev) dans **Chrome sur Android**.
2. Menu ⋮ → **Ajouter à l'écran d'accueil**.
3. L'app apparaît comme une app native (icône + plein écran, offline OK).

> Pas d'Android SDK / Java sur ce système : un vrai `.apk` n'a pas pu être compilé. La PWA est l'alternative sans Play Store. Pour un vrai APK, empaquette ce build avec Capacitor / Cordova (`npx cap add android`) après avoir installé Android Studio.

## Architecture
- `src/data/lessons.js` — contenu pédagogique (à enrichir)
- `src/context/Store.jsx` — état global persistant (localStorage)
- `src/components/UnitCard.jsx` — unités, flashcards, quiz
- `src/App.jsx` — navigation et écran d'accueil

## Personnaliser
Ajoute des unités / mots / quiz dans `src/data/lessons.js`. La prononciation utilise `speechSynthesis` avec `es-ES`.
