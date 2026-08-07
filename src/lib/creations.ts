export type Category = "enfants" | "adultes" | "evenements";

export type UniverseName =
  | "Féerique"
  | "Personnages"
  | "Gaming"
  | "Automobile"
  | "Espace"
  | "Animaux"
  | "Élégant"
  | "Humoristique"
  | "Baptêmes";

export interface Creation {
  src: string;
  alt: string;
  title: string;
  category: Category;
  universe: UniverseName;
  /** Aspect ratio hint for masonry sizing */
  w: number;
  h: number;
  featured?: boolean;
}

export const categories: { key: Category | "tous"; label: string }[] = [
  { key: "tous", label: "Tous" },
  { key: "enfants", label: "Enfants" },
  { key: "adultes", label: "Anniversaires adultes" },
  { key: "evenements", label: "Baptêmes & événements" },
];

export const creations: Creation[] = [
  {
    src: "/images/creations/racing-mateo-20ans.jpg",
    alt: "Gâteau anniversaire course automobile noir, blanc et or pour les 20 ans de Matéo",
    title: "Course automobile · 20 ans",
    category: "adultes",
    universe: "Automobile",
    w: 4,
    h: 5,
    featured: true,
  },
  {
    src: "/images/creations/harley-alex-30ans.jpg",
    alt: "Gâteau Harley-Davidson orange et noir pour les 30 ans d'Alex",
    title: "Harley-Davidson · 30 ans",
    category: "adultes",
    universe: "Automobile",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/laure-coeur-noir-blanc.jpg",
    alt: "Gâteau en forme de cœur noir et blanc avec rubans, création pour Laure",
    title: "Élégance en cœur",
    category: "adultes",
    universe: "Élégant",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/selene-ferrari-18ans.jpg",
    alt: "Gâteau Ferrari rouge avec voiture miniature et sucettes personnalisées pour les 18 ans de Sélène",
    title: "Ferrari · 18 ans",
    category: "adultes",
    universe: "Automobile",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/joel-jack-daniels-33ans.jpg",
    alt: "Gâteau tonneau façon Jack Daniel's pour les 33 ans de Joël",
    title: "Esprit Tennessee · 33 ans",
    category: "adultes",
    universe: "Élégant",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/coeur-eighteen-rose.jpg",
    alt: "Gâteau cœur rose avec perles et rubans pour des 18 ans",
    title: "Cœur rose · 18 ans",
    category: "adultes",
    universe: "Élégant",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/alexis-chantier-20ans.jpg",
    alt: "Gâteau chantier de construction humoristique pour les 20 ans d'Alexis",
    title: "Chantier · 20 ans",
    category: "adultes",
    universe: "Humoristique",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/genesis-feerique-7ans.jpg",
    alt: "Gâteau féerique violet avec fées et maison champignon pour les 7 ans de Génesis",
    title: "Univers féerique · 7 ans",
    category: "enfants",
    universe: "Féerique",
    w: 4,
    h: 5,
    featured: true,
  },
  {
    src: "/images/creations/ariel-sirene-aria.jpg",
    alt: "Gâteau la petite sirène Ariel rose et violet pour l'anniversaire d'Aria",
    title: "La petite sirène",
    category: "enfants",
    universe: "Féerique",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/liara-papillons-1an.jpg",
    alt: "Gâteau deux étages rose et lilas avec papillons pour le premier anniversaire de Liara",
    title: "Papillons · 1 an",
    category: "enfants",
    universe: "Féerique",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/fortnite-dylan.jpg",
    alt: "Gâteau Fortnite bleu avec figurines pour l'anniversaire de Dylan",
    title: "Fortnite",
    category: "enfants",
    universe: "Gaming",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/isaac-minecraft-7ans.jpg",
    alt: "Gâteau Minecraft vert avec figurines pour les 7 ans d'Isaac",
    title: "Minecraft · 7 ans",
    category: "enfants",
    universe: "Gaming",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/eva-kpop-9ans.jpg",
    alt: "Gâteau K-pop Demon Hunters rose et bleu pour les 9 ans d'Eva",
    title: "K-pop Demon Hunters · 9 ans",
    category: "enfants",
    universe: "Gaming",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/nolan-espace-1an.jpg",
    alt: "Gâteau espace bleu nuit avec astronaute et fusée pour le premier anniversaire de Nolan",
    title: "Voyage dans l'espace · 1 an",
    category: "enfants",
    universe: "Espace",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/nolan-cupcakes-espace.jpg",
    alt: "Boîte de cupcakes faits maison sur le thème de l'espace",
    title: "Cupcakes espace",
    category: "enfants",
    universe: "Espace",
    w: 4,
    h: 3,
  },
  {
    src: "/images/creations/yasmine-barbie-6ans.jpg",
    alt: "Gâteau Barbie rose avec poupée et accessoires pour les 6 ans de Yasmine",
    title: "Univers Barbie · 6 ans",
    category: "enfants",
    universe: "Personnages",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/emma-stitch-5ans.jpg",
    alt: "Gâteau Lilo et Stitch deux étages pour les 5 ans d'Emma",
    title: "Lilo & Stitch · 5 ans",
    category: "enfants",
    universe: "Personnages",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/kateline-matilde-stitch-aloha.jpg",
    alt: "Gâteau Stitch bleu ambiance tropicale pour un anniversaire à deux, 10 et 5 ans",
    title: "Aloha Stitch",
    category: "enfants",
    universe: "Personnages",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/kayden-pawpatrol-6ans.jpg",
    alt: "Gâteau Paw Patrol bleu avec figurines pour les 6 ans de Kayden",
    title: "Paw Patrol · 6 ans",
    category: "enfants",
    universe: "Personnages",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/vedika-labubu-10ans.jpg",
    alt: "Gâteau rose Labubu avec peluche et macarons pour les 10 ans de Vedika",
    title: "Labubu · 10 ans",
    category: "enfants",
    universe: "Personnages",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/louis-foret-animaux-2ans.jpg",
    alt: "Gâteau vert forêt avec faons et animaux pour les 2 ans de Louis",
    title: "Petits faons de la forêt · 2 ans",
    category: "enfants",
    universe: "Animaux",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/kader-avion-ours-1an.jpg",
    alt: "Gâteau deux étages bleu et blanc thème aviateur avec oursons pour le premier anniversaire de Kader",
    title: "Petit aviateur · 1 an",
    category: "evenements",
    universe: "Baptêmes",
    w: 4,
    h: 5,
  },
  {
    src: "/images/creations/adonis-bapteme-montgolfiere.jpg",
    alt: "Gâteau bleu ciel montgolfière et oursons pour le baptême et le premier anniversaire d'Adonis",
    title: "Montgolfière · Baptême",
    category: "evenements",
    universe: "Baptêmes",
    w: 4,
    h: 5,
    featured: true,
  },
  {
    src: "/images/creations/bapteme-ours-nuages.jpg",
    alt: "Gâteau blanc gender reveal Boy or Girl avec oursons et nuages",
    title: "Boy or Girl",
    category: "evenements",
    universe: "Baptêmes",
    w: 4,
    h: 5,
  },
];

export const featuredCreations = creations.filter((c) => c.featured);

/** Editorial note attached to each universe, shown on the "Univers" page. */
const universeCopy: Record<UniverseName, string> = {
  Féerique:
    "Fées, papillons et maisons champignons — les univers où tout devient possible.",
  Personnages:
    "Les héros préférés des enfants, modelés un à un et posés sur le gâteau.",
  Gaming:
    "Des blocs de Minecraft aux couleurs de Fortnite, l'écran passe à table.",
  Automobile:
    "Circuits, bolides et mécaniques : le thème favori des grands anniversaires.",
  Espace: "Fusées, astronautes et ciels étoilés pour les rêveurs de galaxies.",
  Animaux:
    "Faons, oursons et petites forêts, pour les premières bougies tout en douceur.",
  Élégant:
    "Cœurs, rubans et perles — la ligne épurée quand l'occasion demande de la retenue.",
  Humoristique:
    "Les créations qui font rire toute la table avant même la première part.",
  Baptêmes:
    "Montgolfières, nuages et pastels pour accueillir les tout-petits.",
};

export interface Universe {
  name: UniverseName;
  slug: string;
  description: string;
  /** Image used as the universe cover, taken from its creations. */
  cover: Creation;
  creations: Creation[];
}

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Universes are derived from the creations themselves, so adding a creation
 * is enough to keep the "Univers" page in sync — nothing else to update.
 */
export const universes: Universe[] = (Object.keys(universeCopy) as UniverseName[])
  .map((name) => ({ name, items: creations.filter((c) => c.universe === name) }))
  .filter(({ items }) => items.length > 0)
  .map(({ name, items }) => ({
    name,
    slug: slugify(name),
    description: universeCopy[name],
    cover: items.find((c) => c.featured) ?? items[0],
    creations: items,
  }));
