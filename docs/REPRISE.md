# Reprendre le projet CodeQuest

État au **22 décembre 2026 (soir)**. À lire avant de reprendre le travail.

## Objectif

App mobile d'apprentissage façon Duolingo, pour **iPhone et Android**, **100 % gratuite** (pas de compte Apple
développeur payant, pas de Mac, pas de service payant).

- Onglet **Code** : vraie app d'apprentissage, **format Codecademy** (fiches courtes « À lire », QCM, puis
  **exercices où l'on code** : éditeur, ▶ Exécuter, tests cochés, indice après 1 échec, solution après 2 ;
  challenges « trouve le flag » façon Root-Me en cybersécurité), pour apprendre **un petit peu chaque jour** :
  objectif d'une leçon par jour, série, XP, bouton « Leçon du jour ». **Pas de cœurs/vies** (supprimés à la
  demande : usage personnel). Chaque cours **reprend le programme d'un cours célèbre** (javascript.info, react.dev,
  Discover three.js, livre Rust, PortSwigger Academy, Kaggle Learn Pandas, tutoriel Anthropic) ; chaque leçon
  renvoie à son chapitre. Les textes sont des résumés originaux (pas de copie des sources).
- Onglet **Bibliothèque** : toutes les fiches + solutions commentées, lisibles à tout moment ; toutes les leçons
  sont ouvertes (plus de verrou).
- **Cours importés** : Settings → Manage courses. Prompt à copier pour une IA (n'importe quel sujet : AWS, échecs,
  philo…), import par collage ou fichier `.json`, validation avec messages précis (`src/lib/course-import.ts`),
  stockage sur l'appareil (`src/lib/course-store.ts`), édition / suppression / masquage des cours intégrés.
  Nouveau type d'exercice `input` (réponse tapée, comparée sans casse ni accents). Dans le navigateur, le code
  des exercices tourne dans une iframe `sandbox` (pas d'accès au stockage de l'app).
- **App entièrement en anglais** (interface et contenu des cours), à la demande de l'utilisateur.
- **Interface** : épurée, style **neumorphisme** (ombres douces `raised` / `inset` dans `src/lib/theme.ts`),
  règles Apple HIG (police système, cibles ≥ 44 pt, contrastes, icônes Ionicons). Onglet **Settings** :
  thème Système / Clair / Sombre et **couleur d'accent** (9 couleurs système Apple) utilisée par tous les
  boutons ; la couleur propre à chaque cours ne sert plus qu'à son icône.
- **Chaque exercice de code** (2 par leçon, 138 au total) est précédé d'une fiche `concept` qui explique la
  syntaxe utilisée. L'éditeur a une **autocomplétion** façon IDE (`src/lib/completion.ts` : snippets de
  boucles/fonctions par langage, méthodes après un `.`, noms déjà présents dans le code) et une barre de
  symboles difficiles à taper.
  11 cours : Python débutant (programme de Codecademy « Learn Python » 2017, en Python 3, avec ses projets
  Tip Calculator, PygLatin, Taking a Vacation, Supermarket, Battleship…), JavaScript, React, Three.js,
  **HLSL** (The Book of Shaders), Rust, Cybersécurité, Python data (pandas → Polars/Spark), IA pour coder,
  **Clean code & design patterns** (Refactoring.Guru), **UI/UX** (les 12 lois principales de Laws of UX, Apple HIG, contraste WCAG). Chaque cours a des références gratuites.
- **HLSL** (`runner.ts`, `hlslToGlsl`) : le shader de l'élève (`float4 main(float2 uv : TEXCOORD) : SV_Target`)
  est traduit en GLSL ES 1.0 (types, sémantiques, lerp/frac/saturate/fmod, `mul` inversé, entiers → floats),
  dessiné en 100×100 avec WebGL ; les tests JS lisent `rgb(u, v)` et comparent avec `expectNear`.
  Sous-ensemble : pas de textures, tableaux, casts, ni `float3 c = 0` (écrire le constructeur complet).
  Vérification : `node scripts/check-hlsl.mjs` (Chrome + `npm i --no-save puppeteer-core`).
- **Stats** (onglet) : `progress-logic.ts` garde `days` (leçons par jour), `bestStreak`, `solved`/`firstTry`
  (exercices de code) ; kanji via `kanjiStats()` (`kanji/store.ts`) : notes connues (carte en révision),
  mûres (stabilité FSRS ≥ 21 j), cartes en apprentissage et à revoir.
- **Fiches récap** (Bibliothèque) : `src/courses/cheatsheets.ts` (SOLID, code smells, 14 patterns), écran
  `src/app/sheet/[id].tsx`.
- Onglet **Kanji** : révisions espacées comme **Anki Android**, import de paquets `.apkg` avec la progression.
  Doit marcher **aussi sur PC** (navigateur).
- Plus tard : d'autres cours (C++, Docker, TypeScript, Swift), une app de géolocalisation.

## Choix techniques et pourquoi

| Choix | Raison |
|---|---|
| **Expo SDK 58 / React Native**, TypeScript, Expo Router | iPhone + Android avec un seul code ; pratique de JS/React. |
| **Pas de PWA** | Sur iPhone : pas de son automatique (problème vu avec Anki), pas de géolocalisation en arrière-plan, pas de NFC. |
| **Pas de Swift/xtool** (abandonné) | Marchait (compilation OK), mais iPhone seulement, et l'installation USB via WSL restait bloquée. |
| **Pas d'Expo Go** | Choix de l'utilisateur ; en plus, Expo Go ne gère pas toujours le SDK 58. |
| **Compilation iOS sur GitHub Actions** (Mac gratuit dans le cloud) + **SideStore** | Seule voie gratuite sans Mac : `.ipa` non signé, SideStore le signe avec l'Apple ID gratuit. |
| **FSRS-6** (`ts-fsrs` v6) | Même algorithme qu'Anki avec FSRS. Les échéances importées d'Anki (SM-2 ou FSRS) sont conservées. |
| Sons des cartes joués en **natif** (`expo-audio`, `expo-speech`) | Lecture automatique fiable, contrairement au son dans une WebView. |

Contraintes de l'Apple ID gratuit : signature valable 7 jours (SideStore la renouvelle) et **3 apps maximum
SideStore compris**. Prévoir de regrouper les apps (ex. kanji dans CodeQuest).

## Ce qui est fait et vérifié

- Code complet : `src/app/` (écrans), `src/components/ui.tsx`, `src/lib/` (progression, liste des cours),
  `src/courses/*.ts` (contenu, en TypeScript), `src/kanji/` (Anki).
- Exercices de code : `src/courses/practice/*.ts` (fusionnés dans les leçons par `src/lib/courses.ts`, chaque
  exercice précédé de sa fiche `concept`),
  exécution par `src/lib/runner.ts` dans `src/components/HtmlView` ; écran `src/components/CodeExercise.tsx`.
  JS/JSX hors ligne (JSX transformé par sucrase, mini React maison : createElement + rendu HTML, pas de vrais
  hooks) ; Three.js 0.170 et Pyodide 0.27.2 depuis jsDelivr ; Rust via l'API de play.rust-lang.org.
  Délai max par langage (`TIMEOUT_MS`) : une boucle infinie est arrêtée en retirant la page.
- Ce qui diffère téléphone / navigateur : `src/kanji/media(.web).ts` (fichiers / Cache Storage) et
  `src/components/HtmlView(.web).tsx` (WebView / iframe). `metro.config.js` ajoute les en-têtes COOP/COEP
  nécessaires à SQLite dans le navigateur.
- `npm test` : 23 tests OK (progression, contenu des 11 cours, traduction HLSL, **les 81 exercices JS/JSX/Three.js : solution qui
  passe, départ qui échoue**, autocomplétion, rendu Anki, import, ordre de révision, protobuf, correctif WAL).
  `node scripts/check-solutions.mjs` : les 48 exercices Python (pandas local) et Rust (playground) OK ; `check-hlsl.mjs` : les 14 HLSL OK.
  `npx expo lint` et `npx tsc --noEmit` sans erreur.
- **Testé dans Chrome** : un exercice par langage (JS, React, Three.js, cyber, Rust, Python) : départ en échec →
  indice → solution → réussite ; captures en thème clair et sombre ; suggestions d'autocomplétion affichées. Bibliothèque et écran de cours OK. Les 51 liens de chapitres répondent. `npx tsc --noEmit` OK ; bundles web, Android et iOS OK.
- **Testé dans Chrome (automatisé)** : leçon complète (fiche, QCM, erreur qui revient, ordre, fin, objectif
  du jour) ; **import du vrai paquet Core 2000 en 8 s** (2 007 cartes, 3 973 sons) puis révision.
- Les 27 liens de références répondent (HTTP 200).
- Workflow `.github/workflows/build.yml` : `.ipa` non signé (macOS) + APK (Linux).

Pièges déjà résolus (ne pas les réintroduire) :
- les collections Anki sont en mode WAL et utilisent une collation `unicase` : `prepareCollection()` les
  rend ouvrables en mémoire (sinon erreur SQLite 14 ou « no query solution ») ;
- dans le navigateur, les médias ne passent pas par SQLite (sérialisation JSON trop lente) ;
- `npx expo start` en mode `CI=1` ne recharge pas les fichiers modifiés.

## Ce qui n'a JAMAIS été testé

- **L'app n'a jamais tourné sur un téléphone ni dans un émulateur** (seulement dans le navigateur).
- Les exercices de code sur téléphone (WebView : chargement de Three.js / Pyodide, saisie de code au clavier ;
  les guillemets typographiques sont remis droits). Aperçu 3D de Three.js (pas de WebGL en navigateur headless).
- L'import de 91 Mo sur téléphone (durée, mémoire), la WebView des cartes, la lecture des sons.
- L'installation d'un `.ipa` dans SideStore.

## Prochaines étapes

1. ✅ Dépôt public https://github.com/ash-hell/codequest (commits avec l'adresse noreply GitHub, pas le Gmail).
2. ✅ Workflow Build vert (iOS + Android). Fichiers publiés dans la release v0.1.0 :
   https://github.com/ash-hell/codequest/releases/tag/v0.1.0 (pour une nouvelle version : Run workflow, puis
   `gh release create vX.Y.Z` avec les artefacts).
3. Installer : iPhone via SideStore (My Apps > +), Android en ouvrant l'APK.
4. Tester l'import du paquet Core 2000 (`Téléchargements\Core 2000-20261222030150.apkg`).
5. Optionnel : émulateur Android (Android Studio + `npx expo run:android`) pour tester sur PC.

## Limites connues (onglet Kanji)

- Cartes à trous (cloze) et réponse tapée (`{{type:}}`) : affichées telles quelles.
- Pas d'annulation de la dernière réponse, pas d'export de la progression vers Anki.
- Polices propres au paquet (`_NotoSansJP...otf`) non chargées : police japonaise du système.
- Limite de nouvelles cartes : 20/jour (réglage du paquet non lu pour le format récent).
- Réimporter un paquet écrase la progression locale de ses cartes.

## Tester sur PC

- `npx expo start --web` : app complète dans le navigateur, onglet Kanji compris.
- `npm test`, `npx tsc --noEmit`.

## Idées d'amélioration du format d'apprentissage

- Ajouter des leçons (le programme des cours célèbres va plus loin que les 44 leçons actuelles).

- Révision espacée des exercices de code déjà vus (réutiliser FSRS de l'onglet Kanji).
- Exercices « compléter le code » (trous à remplir) et fiches récapitulatives par unité (« cheatsheet » Codecademy).
- Rappel quotidien par notification.

## Environnement installé sur le PC (ancienne piste Swift)

Plus nécessaire pour Expo, peut être supprimé :

- WSL **Ubuntu 26.04**, utilisateur `ash-hell` (et `root`) : Swift 6.4.4 (swiftly), xtool, usbmuxd,
  SDK iOS 27.3 (`xtool sdk`), connexion Apple faite (`xtool auth`).
- `/etc/wsl.conf` : `systemd=true`, utilisateur par défaut `ash-hell`, `[automount] options = "metadata"`.
- **usbipd-win** (iPhone partagé : bus 4-7).
- Xcode : `D:\Work\Dev\Xcode\Xcode_27.3.xip`.
- Ancien projet Swift dans `D:\Work\Dev\Learning App\` (`Package.swift`, `Sources/`, `xtool/`, `CodeQuest.ipa`) :
  le contenu des cours a été recopié dans `codequest/src/courses/`.

Côté iPhone : SideStore + LocalDevVPN (procédure : docs.sidestore.io, outil iloader sur PC).
