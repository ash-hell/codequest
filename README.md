# CodeQuest

App d'apprentissage pour iPhone, Android et PC (navigateur), Expo / React Native. **Interface et contenu en anglais.**
Style neumorphique, thème clair / sombre et couleur d'accent réglables (onglet Settings).

- **Code** : 11 cours au format Codecademy (fiches courtes « À lire », QCM, puis **exercices où l'on écrit du code**,
  exécuté et vérifié par des tests ; indice puis solution en cas d'échec ; challenges « flag » façon Root-Me en
  cybersécurité). Chaque cours reprend le programme d'un cours célèbre (Codecademy Learn Python 2017, javascript.info,
  react.dev, Discover three.js, The Book of Shaders en HLSL, le livre Rust, PortSwigger Academy, Kaggle Learn Pandas,
  tutoriel Anthropic, Refactoring.Guru, Laws of UX + Apple HIG) et chaque leçon renvoie à son chapitre. Les shaders HLSL sont traduits en
  GLSL et dessinés avec WebGL dans l'app ; les tests lisent la couleur des pixels.
  Objectif quotidien d'une leçon, série de jours, XP, bouton « Leçon du jour ». Chaque cours liste des
  références gratuites (« Pour aller plus loin »).
- **Bibliothèque** : fiches récap des design patterns (et SOLID, code smells), puis toutes les fiches et les
  solutions commentées, à relire sans faire les exercices.
  Toutes les leçons sont ouvertes (la suivante conseillée est entourée).
- **Stats** : série (actuelle et record), XP, leçons faites, exercices de code réussis (et du premier coup),
  activité des 15 dernières semaines, où l'on en est dans chaque cours, kanji connus / mûrs / à réviser.
- **Kanji** : révisions espacées comme Anki (FSRS-6), import de paquets `.apkg` avec la progression.

Reprise du projet, choix techniques et état des tests : [`docs/REPRISE.md`](docs/REPRISE.md).

## Développer et tester sur PC

```bash
npm install
npx expo start --web   # app complète dans le navigateur, onglet Kanji compris
npm test               # progression, contenu des cours, exercices JS/React/Three.js, logique Anki
node scripts/check-solutions.mjs   # exercices Python (python local + pandas) et Rust (play.rust-lang.org)
node scripts/check-hlsl.mjs        # exercices HLSL dans Chrome (npm i --no-save puppeteer-core d'abord)
npx tsc --noEmit       # vérification TypeScript
```

Après un changement de `metro.config.js`, redémarrer `npx expo start` (les en-têtes nécessaires à SQLite
dans le navigateur y sont définis).

## Installer sur téléphone (gratuit, sans Mac)

1. Pousser le projet sur GitHub (dépôt **public** = minutes macOS illimitées).
2. Onglet **Actions > Build > Run workflow**.
3. Télécharger les artefacts :
   - **iPhone** : `CodeQuest-ios` → `CodeQuest.ipa` → l'ouvrir dans **SideStore** (My Apps > +).
   - **Android** : `CodeQuest-android` → `app-release.apk` → l'ouvrir sur le téléphone.

## Cours importés (depuis l'app)

Settings → **Manage courses** → **Import a course** :

1. taper un sujet (AWS, échecs, philo, maths…) et **copier le prompt** ;
2. le coller dans n'importe quelle IA (ChatGPT, Gemini, Claude…) ;
3. revenir et **coller sa réponse** (ou ouvrir un fichier `.json`) : l'app vérifie le cours, montre un aperçu, puis l'ajoute.

Le format (`src/lib/course-import.ts`, voir `aiPrompt`) est celui des cours intégrés : fiches `learn`, QCM `choice`,
`order`, réponse libre `input` et, pour la programmation, `code`. Les erreurs indiquent l'endroit exact du
problème (ex. `units[0].lessons[2].steps[1].answer`). Les cours importés sont stockés sur l'appareil
(AsyncStorage) ; on peut les modifier (titre, ordre des leçons, JSON complet), les copier en JSON pour
demander à une IA de les compléter, les supprimer, et masquer les cours intégrés.

## Ajouter ou modifier un cours intégré

Un cours = un fichier TypeScript dans `src/courses/` (voir `rust.ts`), déclaré dans `src/lib/courses.ts`.
Les exercices de code et le chapitre source de chaque leçon sont dans `src/courses/practice/<cours>.ts`
(ajoutés en fin de leçon).
Le code s'écrit tel quel entre backticks. Étapes possibles (`src/lib/types.ts`) :

- `learn` : fiche à lire (`title`, `text`, `code` optionnel). Dans `text` : paragraphes séparés par une ligne
  vide, `code` en ligne, **gras**, lignes « - » pour une liste ;
- `choice` : QCM (`options`, `answer` = index de la bonne réponse, mélangées à l'affichage) ;
- `order` : lignes à remettre dans l'ordre (`options` dans le **bon** ordre ; il doit être le seul valide) ;
- `code` : exercice de code (`lang` js / jsx / three / python / rust, `starter`, `tests`, `hint`, `solution`, et
  `concept` : la fiche affichée juste avant, qui explique la syntaxe nécessaire). Une consigne peut contenir un
  bloc de code entre trois backticks.
  Les `tests` sont ajoutés après le code de l'élève et appellent `check(condition, "message")` ; en Rust ils
  contiennent `fn main()`. La solution doit passer et le code de départ échouer (vérifié par les tests).

Exécution (`src/lib/runner.ts`, page isolée dans une WebView / iframe) : JS et JSX (mini React intégré) hors
ligne ; Three.js chargé depuis jsDelivr ; Python via Pyodide (≈ 30 Mo téléchargés au premier exercice) ;
Rust compilé sur play.rust-lang.org (le code y est envoyé).

Chaque leçon commence par une fiche. Les `id` de leçon ne doivent jamais changer (progression enregistrée
par id). `npm test` vérifie tout cela.

## Onglet Kanji

Import : dans Anki, **Exporter → Paquet de cartes Anki (.apkg)** avec « Inclure les informations de
planification » et « Inclure les médias ». Formats récent (`collection.anki21b`, zstd) et ancien lus.
Testé sur un vrai paquet Core 2000 (2 007 cartes, 3 973 sons) dans le navigateur : import en 8 s.
Les échéances d'Anki sont conservées ; la suite est planifiée par FSRS. Réimporter écrase la progression
locale des cartes du paquet. Paquet de test : `samples/kanji-demo.apkg`.
