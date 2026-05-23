# Portfolio — Gorgui Ndiaye

Projet Next.js TypeScript + Tailwind + Framer Motion + shadcn/ui

Installation rapide:

```bash
npm install
npm run dev
```

- Optimisation photo de profil:
- Déposez l'image originale fournie en `public/profile-input.jpg`.
- Installez l'outil d'optimisation et générez les variantes:

```bash
npm install --save-dev sharp
npm run images:optimize
```

Le script générera `public/profile.jpg`, `public/profile-og.png`, `public/profile-thumb.webp`, et `public/profile-64.png`.

Remarques:
- Le site utilise `public/profile-64.png` comme favicon et icône Apple.
- Ajoutez `public/profile-og.png` ou `public/og-image.png` pour un Open Graph personnalisé.
- Les variables d'environnement peuvent être configurées pour des services externes (Firebase, API, etc.).

Déploiement Vercel:
1. Connectez le dépôt GitHub à Vercel.
2. Sélectionnez le framework `Next.js`.
3. Laissez les paramètres par défaut ou ajoutez des variables d'environnement si nécessaire.
4. Déployez et vérifiez l’URL fournie.

Commandes utiles:

```bash
npm install
npm run dev
npm run build
```
