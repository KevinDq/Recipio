# 🍽️ Recipio

Recipio est une application web fictive de **planification de repas** développée dans le cadre d’un projet personnel / portfolio.

Elle permet de :
- consulter un catalogue de recettes,
- planifier les repas de la semaine via drag & drop,
- générer automatiquement une liste de courses,
- gérer des favoris,
- utiliser un mode sombre,
- le tout avec une interface responsive.

---

## ✨ Fonctionnalités

### 📖 Recettes
- catalogue de recettes avec images
- page détail avec ingrédients et étapes
- ajustement dynamique des portions
- filtres avancés :
  - recherche par nom
  - tags
  - temps de préparation
  - calories

### ⭐ Favoris
- ajout / suppression de recettes favorites
- persistance via `localStorage`

### 🗓️ Planning hebdomadaire
- planification des repas par **drag & drop**
- vue semaine (lundi → dimanche)
- suppression rapide d’un repas
- données sauvegardées localement

### 🛒 Liste de courses
- génération automatique depuis le planning
- ingrédients fusionnés (quantités cumulées)
- cases à cocher “acheté / non acheté”
- état conservé après rechargement

### 🌙 Mode sombre
- bascule clair / sombre
- préférence sauvegardée
- thème appliqué globalement

### 📱 Responsive
- utilisable sur mobile, tablette et desktop
- planning avec scroll horizontal sur mobile

---

## 🛠️ Stack technique

- **React** (Vite)
- **React Router**
- JavaScript (ES6+)
- CSS moderne (Flexbox / Grid)
- `localStorage` pour la persistance
- HTML Drag & Drop API

Aucune librairie UI externe.

---

## 🚀 Installation & lancement

```bash
git clone https://github.com/KevinDq/recipio.git
cd recipio
npm install
npm run dev
```

Puis ouvrir :
👉 http://localhost:5173

## 🧠 Choix techniques

Pas de backend : focus sur la logique front-end

Données mockées pour rester autonome

Séparation claire :

composants UI

logique métier (utils)

données (data)

UX pensée selon les contraintes du web (drag & drop sur une seule vue)

## 📌 Axes d’amélioration possibles

authentification utilisateur

synchronisation cloud

export de la liste de courses

nutrition détaillée (macros)

multi-semaines pour le planning

## ⚠️ Note

Ce projet est fictif et réalisé dans un objectif d’apprentissage et de démonstration de compétences front-end.

## 👨‍💻 Auteur

Kévin
Développeur web