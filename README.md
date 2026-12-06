# 🗃️ Hermes Vault

**Curated community directory of Hermes Agent tools, skills, plugins, and integrations.**

🔗 **Live :** https://profirst30.github.io/hermes-vault

---

Hermes Vault est un annuaire communautaire d'outils pour **Hermes Agent** (Nous Research). Il rassemble les meilleures ressources de l'écosystème avec :

- 🇫🇷 Une curation **orientée France et Europe**
- ✅ Des badges **"Verified by Nobel"** — outils testés personnellement
- 🔍 Des filtres par catégorie, statut et tags
- 📝 Des descriptions **en français**
- 🎨 Design premium dark mode (Inspiré d'Hermes Atlas)

> Inspiré par [Hermes Atlas](https://hermesatlas.com), mais pas un copier-coller. Hermes Vault est une sélection **curatée**, pas une liste exhaustive.

## 📂 Structure

```
index.html              ← Page d'accueil (HTML/CSS vanille)
data/tools.json         ← Base de données des outils (édite ce fichier pour ajouter)
assets/
  style.css             ← Styles (dark mode, responsive)
  script.js             ← Filtres, recherche, compteurs dynamiques
.github/workflows/
  validate.yml           ← CI : validation automatique du tools.json
```

## 🚀 Déploiement

Push sur la branche `main` → déploiement automatique sur **GitHub Pages**.

```bash
git add . && git commit -m "Update vault" && git push
```

## 🤝 Contribuer

Tu veux ajouter un outil au vault ?

1. Ouvre une **issue** avec le lien GitHub de l'outil
2. Ou fork le repo, édite `data/tools.json`, et ouvre une PR

### Format d'un outil dans `tools.json`

```json
{
  "name": "Nom de l'outil",
  "slug": "nom-de-loutil",
  "url": "https://github.com/...",
  "category": "skills",
  "tags": ["tag1", "tag2"],
  "status": "verified",
  "verified_by": "nobel",
  "description_fr": "Description en français.",
  "description_en": "English description.",
  "stars": 1234,
  "added": "2026-05-23",
  "notes": "Notes personnelles (optionnel)"
}
```

**Catégories valides :** `skills`, `plugins-mcp`, `gui-workspaces`, `memory-context`, `gateway-platforms`, `dev-tools`, `templates-stacks`, `french-ecosystem`

**Statuts valides :** `verified`, `community`, `review`, `radar`

## 🛠 Stack

- **HTML/CSS/JS** vanille — zéro dépendance, zéro build
- **GitHub Pages** — hébergement gratuit
- **JSON** — base de données statique
- **GitHub Actions** — CI de validation

## 📜 Licence

MIT
