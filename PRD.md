# 🗃️ Hermes Vault — PRD

> **Product Requirements Document**
> Version 1.0 — May 2026
> Author : Nobel Djessou

---

## 1. Vision

**Hermes Vault** est un annuaire communautaire d'outils, skills, plugins et intégrations pour **Hermes Agent** (Nous Research). Il rassemble les meilleures ressources de l'écosystème avec une **curation française** et des badges de vérification personnelle.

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
| ✅ **Verified by Nobel** | Testé personnellement, documenté, recommandé |
| 📌 **Community pick** | Recommandé par la communauté, non testé |
| 🔄 **In review** | En cours de test |
| 📋 **On radar** | Repéré, à tester plus tard |

### 3.3 Données par outil

Champ | Description
---|---
`name` | Nom de l'outil
`url` | Lien GitHub / site officiel
`category` | Catégorie principale
`tags` | Mots-clés (français, anglais)
`status` | verified \| community \| review \| radar
`verified_by` | `nobel` si vérifié
`description_fr` | Description en français (2-3 phrases)
`description_en` | Description en anglais (optionnelle)
`stars` | Nombre d'étoiles GitHub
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

---

## 5. Features (MVP)

### v1.0 — Lancement

- [ ] Page d'accueil avec liste des outils
- [ ] Filtres par catégorie, statut, tags
- [ ] Recherche textuelle
- [ ] Badge ✅ Verified by Nobel
- [ ] Données en JSON (faciles à éditer)
- [ ] Design dark mode (comme Hermes Atlas)
- [ ] Responsive (mobile-first)

### v2.0 — Communauté

- [ ] Pages individuelles par outil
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

## 7. Maintenance

- Mis à jour par Nobel manuellement (via push GitHub)
- Ajout d'un outil = modifier `tools.json` et push
- Vérification = tester l'outil, ajouter notes, passer en `verified`

---

## 8. Roadmap

```
Sprint 1 (cette semaine)
├── Créer index.html avec structure
├── Ajouter tools.json avec 5-10 premiers outils
├── Déployer sur GitHub Pages
└── Partager sur les channels Hermes FR

Sprint 2
├── Améliorer design et UX
├── Ajouter 10-20 nouveaux outils
├── Badge "New" + dates
└── Commencer à vérifier des outils

Sprint 3
├── Pages individuelles par outil
├── Formulaire de suggestion
└── Communauté : premiers contributeurs
```

---

## 9. Métriques de succès

- ✅ Site déployé et accessible
- ✅ 10+ outils listés
- ✅ 3+ badges "Verified by Nobel"
- ✅ 1 contribution extérieure dans le mois
- ✅ Feedback positif des channels Hermes FR
