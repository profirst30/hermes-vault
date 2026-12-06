# 🗃️ Hermes Vault — PRD

> **Product Requirements Document**
> Version 1.0 — May 2026
> Author : Nobel Djessou

---

## 1. Vision

**Hermes Vault** est un annuaire communautaire d'outils, skills, plugins et intégrations pour **Hermes Agent** (Nous Research). Il rassemble les meilleures ressources de l'écosystème avec une **curation française**.

> *"Le Hermes Atlas français, mais pas que — un vault où chaque outil a été regardé, trié, et parfois testé."*

### Différence avec Hermes Atlas

| Hermes Atlas (global) | Hermes Vault |
|---|---|
| Annuaire exhaustif (100+ outils) | Sélection **curatée** (qualité > quantité) |
| Communauté anglophone | Focus **France et Europe** 🇫🇷 |
| Tout l'écosystème | **Catégories utiles** pour un dev FR |
| Aucun badge de vérification | Badge **"Verified by Nobel"** ✅ |
| Données GitHub brutes | Description **en français** + contexte |

---

## 2. Public cible

- **Développeurs francophones** qui utilisent Hermes Agent
- **Débutants** qui cherchent les bons outils sans se noyer
- **Utilisateurs avancés** qui veulent découvrir des intégrations méconnues
- **La communauté Hermes FR** (Telegram, Discord)

---

## 3. Contenu

### 3.1 Catégories d'outils

| Catégorie | Exemples |
|---|---|
| **Skills** | Skills packagées (agentskills.io), skills personnalisées |
| **Plugins & MCP** | Serveurs MCP, plugins Hermes |
| **GUI / Workspaces** | Interfaces web, desktop, mobile |
| **Memory & Context** | Providers mémoire, context managers |
| **Gateway & Platforms** | Intégrations Telegram, Discord, Slack, WhatsApp |
| **Dev Tools** | CLI, debug, monitoring, déploiement |
| **Templates & Stacks** | Configs prêtes à l'emploi, docker-compose |
| **French Ecosystem** 🇫🇷 | Outils spécifiques France (APEC, Indeed, services FR) |

### 3.2 Types d'entrées

Chaque outil dans le vault peut avoir :

| Badge | Signification |
|---|---|
| ✅ **Verified by me** | Testé personnellement, documenté, recommandé |
| 📌 **Community pick** | Recommandé par la communauté, non testé |
| 🔄 **In review** | En cours de test |
| 📋 **On radar** | Repéré, à tester plus tard |

### 3.3 Données par outil

Champ | Description
---|---
`name` | Nom de l'outil
`slug` | Identifiant unique dérivé du nom (URL-safe, ex: `hermes-atlas`)
`url` | Lien GitHub / site officiel
`category` | Catégorie principale
`tags` | Mots-clés (français, anglais)
`status` | verified \| community \| review \| radar
`verified_by` | `nobel` si vérifié (extensible à d'autres curateurs)
`description_fr` | Description en français (2-3 phrases)
`description_en` | Description en anglais (optionnelle)
`stars` | Nombre d'étoiles GitHub (statique au moment de l'ajout)
`added` | Date d'ajout au vault
`notes` | Notes personnelles (pièges, config, conseils)

---

## 4. Stack technique

**Stack identique à Hermes Atlas — volontairement simple :**

```
GitHub Pages
├── index.html          ← Page d'accueil (HTML/CSS vanille)
├── data/
│   └── tools.json      ← Base de données des outils (JSON)
├── .github/
│   └── workflows/
│       └── validate.yml ← CI : validation du schéma JSON
├── assets/
│   ├── style.css       ← Styles
│   └── script.js       ← Filtres, recherche, tri
├── tools/
│   └── [slug].html     ← Pages individuelles (optionnel, v2)
└── README.md
```

**Pourquoi cette stack ?**
- Zéro dépendance, zéro build, zéro backend
- Déploiement en 1 push sur GitHub Pages
- Modifiable depuis n'importe où (même depuis un téléphone)
- Gratuit
- Scalable jusqu'à 500+ outils sans problème

**CI/CD**
- GitHub Action de validation du `tools.json` sur chaque PR (JSON parse + champs obligatoires)

---

## 5. Features (MVP)

### v1.0 — Lancement

- [ ] Page d'accueil avec liste des outils
- [ ] Compteur dynamique dans la navbar (ex: `14 outils · 5 vérifiés · 2 nouveautés`)
- [ ] Filtres par catégorie, statut, tags
- [ ] Recherche textuelle (approche simple : `tool.name + tool.description_fr + tool.tags` en `.toLowerCase().includes(query)`, suffisant pour <500 entrées)
- [ ] Badge ✅ Verified by Nobel
- [ ] Données en JSON (faciles à éditer)
- [ ] GitHub Action de validation du `tools.json` sur chaque PR
- [ ] Design dark mode (comme Hermes Atlas)
- [ ] Responsive (mobile-first)

### v2.0 — Communauté

- [ ] Pages individuelles par outil (générées depuis le `slug`)
- [ ] Script auto-fetch des `stars` GitHub via l'API (mise à jour périodique)
- [ ] Formulaire de suggestion d'outil (issue GitHub)
- [ ] Stats : outils vérifiés vs communautaires
- [ ] Newsletter / flux RSS
- [ ] Badge "New" pour les ajouts récents

---

## 6. Design

- **Inspiration :** Hermes Atlas (propre, minimal, dark)
- **Palette :** Foncé (#0d1117), accents (#58a6ff, #3fb950)
- **Police :** Système (sans-serif)
- **Langue :** FR (interface + descriptions)

---

## 7. Notes de lancement

- **Catégorie French Ecosystem :** Prévoir au moins **5 à 10 outils** dans cette catégorie avant le lancement pour éviter une coquille vide. Bonne différenciation, mais doit être crédible dès le jour 1.
- **Données d'exemple :** Remplir `tools.json` avec 10-15 outils variés (même si certains sont encore en statut `radar`) pour que le site ait de la substance au premier chargement.
- **Domaines à couvrir en priorité :** Serveurs MCP populaires, skills agentskills.io bien notées, intégrations Discord/Telegram, GUIs web, et outils spécifiques France.
