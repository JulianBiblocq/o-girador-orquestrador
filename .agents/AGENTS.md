# Directives d'Agent — Orquestrador (Hub Central & Maître SSOT)

Ces directives définissent l'autorité centrale et les règles d'ingénierie pour le projet maître **Orquestrador**.

## 0. RÈGLE STRICTE DE NOMMAGE DES APPLICATIONS O GIRADOR
Utiliser exclusivement l'orthographe brésilienne pure (zéro apostrophe, zéro accent français parasite, zéro majuscule interne avant `-or`, zéro francisation `ch`, cédille obligatoire sur **Dançador**) :
- **O Girador** | **Orquestrador** | **Organizador** | **Sequenciador** | **Cantador** | **Dançador** | **Mostrador** | **Afinador** *(actif en production — `SHOW_AFINADOR = true`, port `5178`, `https://afinador.o-girador.com`)*

---
### 🏛️ Gouvernance Centralisée des Règles Firebase & Sécurité (Source Unique de Vérité — SSOT)
- **Autorité unique et exclusive :** Ce projet (**Orquestrador**) est l'**unique source de vérité (SSOT)** pour l'ensemble de l'écosystème **O Girador** (**Organizador**, **Mostrador**, **Sequenciador**, **Cantador**, **Dançador**, **Afinador**, **Orquestrador**).
- **Fichiers maîtres sous gouvernance :**
  * `firestore.rules`
  * `storage.rules`
- **Responsabilité du déploiement des règles & Cloud Functions :**
  * Les règles de sécurité sont exclusivement pilotées, testées, modifiées et déployées depuis ce répertoire :
    ```bash
    firebase deploy --only firestore:rules
    firebase deploy --only storage
    ```
  * Les Cloud Functions de ce dépôt sont isolées sous `"codebase": "orquestrador"` :
    ```bash
    firebase deploy --only functions:orquestrador
    ```
- **Règles pour les agents & développeurs :**
  * Ne jamais déléguer ni autoriser la création ou le déploiement de règles `firestore.rules` ou `storage.rules` dans les applications satellites (`o-girador-organizador`, `o-girador-sequenciador`, `o-girador-vocal-lab`, `o-girador-dancador`, `o-girador-afinador`).
  * Toute évolution des modèles de données ou droits d'accès requise par une application satellite doit être intégrée, testée et déployée depuis ce dépôt maître.
  * Préserver impérativement l'étanchéité multi-tenant et des rôles (`visiteur`, `eleve`/`membre`, `mestre`, `admin`, `super-admin`) ainsi que le verrouillage anti-escalade sur `users/{userId}`.

---
### 📐 Loi des Lignes Utiles (`220` / `280`), Pacte d'Excellence & Lexique Métier
- **Loi des lignes utiles dans `src/`** (commentaires et lignes vides exclus, vigilance `160` L utiles, exemption `src/locales/**` et `src/i18n/**`) : **`<= 220` lignes utiles** standard, **`<= 280` lignes utiles** pour `src/audio/**`, `src/music/**` et `src/dsp/**`, et **Mode Cliquet** (`newUsefulLines <= oldUsefulLines`) sur les monolithes legacy.
- **Pacte d'Excellence (`04-excellence-and-deep-design.md`)** : analyse approfondie & options avant tout code sur choix structurants, zéro compression syntaxique, et zéro `firebase deploy` / `git push` sans ordre explicite.
- **Lexique** : Interdiction du mot `Bateria` en contexte Maracatu (toujours `Batuque` / `Baque`) et interdiction du mot `IA` dans l'interface utilisateur.

---
## RÈGLE STRICTE DES PORTS LOCAUX (ÉCOSYSTÈME O GIRADOR)
- Cet agent doit respecter la cartographie des ports :
  * **Orquestrador** : `5170`
  * **Sequenciador** : `5174`
  * **Organizador** / **Mostrador** : `5175`
  * **Dançador** : `5176`
  * **Cantador** : `5177`
  * **Afinador** *(actif en production)* : `5178`
- Interdiction de modifier le port local sans instruction explicite.
- `strictPort: true` est obligatoire : si le port est occupé, tuer les processus résiduels au lieu de changer de port.
- Les tests E2E et les liens de navigation locale doivent pointer rigoureusement vers ces ports dédiés.

---
## 🔗 Intégrité des Liaisons de Bout en Bout (Zéro Rustine) & Audit de Clôture Multi-Lots
- **1. Zéro câblage de façade ni rustine silencieuse** : Interdiction de livrer un contrôle UI inerte (`cursor-not-allowed` non piloté par un `featureFlag` documenté), une constante codée en dur masquant un contrat dynamique (`440` au lieu de `referencePitchHz`, `groupId` figé), un `catch` silencieux masquant une erreur de contrat, ou un champ écrit dans Firestore/Storage mais ignoré par l'UI ou le moteur audio récepteur.
- **2. Preuve des 4 maillons à chaque lot (Émetteur → Stockage → Récepteur → Rendu UI/DSP)** : Toute liaison inter-modules ou inter-applications doit être vérifiée dans le code réel sur ses 4 maillons (schéma/casse à l'écriture, conformité aux règles SSOT d'`o-girador-orquestrador`, décodage/indexation exacte à la lecture, et rendu effectif dans le composant visuel ou le DSP audio) et couverte par un test automatisé de contrat.
- **3. Audit de clôture en lecture seule après tout chantier multi-lots** : À l'issue d'un chantier découpé en plusieurs lots (3 lots ou plus), un audit indépendant en lecture seule doit obligatoirement ré-inspecter tous les ponts modifiés et les fonctionnalités adjacentes non touchées directement (pour traquer régressions collatérales, champs orphelins ou asymétries résiduelles) avant le scellement final.

---
## 🎯 Routage Antigravity recommandé (Modèles Gemini 4)
Grille de choix du modèle et du niveau d'effort (intégrant **Gemini 4 Helium** niveaux `1` à `4`) :
- **Gemini 4 Hydrogen (`Medium` / `High`) & Gemini 4 Helium (`1` ou `2`) — Économique & rapide :** inspections rapides en lecture seule, vérifications ponctuelles, documentation, traductions `FR | PT-BR` et retouches UI/CSS très balisées.
- **Gemini 4 Helium (`3` ou `4`) — Intermédiaire gradué :** audits multi-fichiers approfondis en lecture seule (`Helium 4`), plans d'implémentation chiffrés (`countUsefulLines`) et modifications modulaires bien circonscrites.
- **Orchestrator (Neon) — Standard quotidien multi-fichiers :** implémentations validées touchant plusieurs composants/helpers avec exécution des tests et du build.
- **Gemini 4 Neon (`High` / `Extra`) — Ingénierie approfondie :** refactorisations délicates, découpage de monolithes en Mode Cliquet et logique métier dense.
- **Gemini 4 Carbon (`Medium` / `High`) — Dernier recours :** équations DSP/acoustiques, bugs temps-réel `AudioWorklet` tenaces ou arbitrages critiques sur `firestore.rules` / `storage.rules`.
- **Multi-agent `/swarm` :** désactivé par défaut pour préserver le quota.
