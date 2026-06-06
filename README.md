# Portfolio — Cédric Coulibaly

Portfolio personnel développé avec React + Vite.

## Installation

```bash
npm install
```

## Développement local

```bash
npm run dev
```

## Build production

```bash
npm run build
```

## Déploiement sur Vercel

### Option 1 — Via GitHub (recommandé)

1. Pousser le projet sur GitHub
2. Aller sur [vercel.com](https://vercel.com) → **Add New Project**
3. Importer le repository GitHub
4. Vercel détecte automatiquement Vite — cliquer **Deploy**

### Option 2 — Via Vercel CLI

```bash
npm install -g vercel
vercel
```

## Structure du projet

```
src/
  components/     # Navbar, Footer
  sections/       # Hero, About, Skills, Projects, Experience, Contact
  styles/         # CSS global
  main.jsx
  App.jsx
```
