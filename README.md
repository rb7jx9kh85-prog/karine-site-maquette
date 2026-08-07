# Karine Kayser — Cake Designer

Site vitrine de Karine Kayser, cake designer à Monthey (Valais, Suisse).
Construit avec [Next.js](https://nextjs.org) (App Router), React et
[Tailwind CSS](https://tailwindcss.com) v4.

## Démarrer

```bash
npm install
npm run dev
```

Le site est disponible sur [http://localhost:3000](http://localhost:3000).

| Commande        | Rôle                                     |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Serveur de développement                 |
| `npm run build` | Build de production                      |
| `npm start`     | Sert le build de production              |
| `npm run lint`  | ESLint (configuration `eslint-config-next`) |

## Pages

| Route          | Contenu                                                  |
| -------------- | -------------------------------------------------------- |
| `/`            | Accueil — aperçu de chaque rubrique                       |
| `/creations`   | Portfolio complet, filtrable, avec visionneuse            |
| `/univers`     | Les univers thématiques, dérivés des créations            |
| `/prestations` | Gâteaux, biscuits et créations événementielles            |
| `/histoire`    | L'artisane, son parcours et sa philosophie                |
| `/commander`   | Les quatre étapes d'une commande + questions fréquentes   |
| `/contact`     | Téléphone, email, adresse de l'atelier                    |

`sitemap.xml`, `robots.txt` et la page 404 sont générés par les conventions
Next.js correspondantes (`src/app/sitemap.ts`, `src/app/robots.ts`,
`src/app/not-found.tsx`).

## Organisation du code

```
src/
├── app/                  Routes (une page par rubrique), layout, template, SEO
├── components/
│   ├── layout/           Navbar, Footer, barre de progression
│   ├── home/             Sections propres à la page d'accueil
│   ├── gallery/          Galerie filtrable et visionneuse
│   ├── sections/         Sections réutilisées sur plusieurs pages
│   └── ui/               Briques génériques (Reveal, boutons, titres…)
└── lib/
    ├── site.ts           Coordonnées, navigation, données structurées
    ├── content.ts        Textes partagés (prestations, étapes, FAQ)
    └── creations.ts      Catalogue des créations + univers dérivés
```

### Ajouter une création

Une seule chose à faire : déposer l'image dans
`public/images/creations/` puis ajouter une entrée dans le tableau `creations`
de `src/lib/creations.ts`. Le portfolio, les compteurs, la page « Univers » et
le bandeau défilant se mettent à jour automatiquement.

### Modifier les coordonnées

Tout est centralisé dans `src/lib/site.ts` : téléphone, email, adresse,
navigation et données structurées Schema.org.

## Animations

Les animations reposent uniquement sur CSS et l'`IntersectionObserver`, sans
librairie externe :

- `src/app/globals.css` définit les keyframes et les variantes de `.reveal` ;
- `components/ui/Reveal.tsx` déclenche l'apparition au défilement ;
- `src/app/template.tsx` rejoue une transition à chaque changement de page ;
- `components/ui/Parallax.tsx` et `layout/ScrollProgress.tsx` écrivent
  directement dans le DOM au sein d'une `requestAnimationFrame`, sans
  re-rendu React.

L'ensemble est neutralisé lorsque le visiteur active
`prefers-reduced-motion: reduce`.
