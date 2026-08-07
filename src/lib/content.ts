/**
 * Editorial content shared between the home page previews and the dedicated
 * pages, so a wording change never has to be made twice.
 */

export interface Service {
  slug: string;
  title: string;
  text: string;
  /** Expanded on the "Prestations" page. */
  details: string[];
  image: string;
  imageAlt: string;
}

export const services: Service[] = [
  {
    slug: "gateaux",
    title: "Gâteaux personnalisés",
    text: "Créations sur mesure pour anniversaires, fêtes et événements — pensées autour de votre thème, vos couleurs et votre histoire.",
    details: [
      "Pièce montée ou gâteau simple étage, selon le nombre de convives.",
      "Décors modelés à la main : personnages, fleurs, figurines, lettrages.",
      "Palette de couleurs accordée à votre décoration de fête.",
    ],
    image: "/images/creations/liara-papillons-1an.jpg",
    imageAlt:
      "Gâteau deux étages rose et lilas avec papillons pour un premier anniversaire",
  },
  {
    slug: "biscuits",
    title: "Biscuits personnalisés",
    text: "Des créations originales et personnalisables, parfaites à offrir ou pour accompagner un événement.",
    details: [
      "Formes découpées sur mesure et glaçage travaillé au détail.",
      "Idéals en cadeau d'invité ou en complément d'un gâteau.",
      "Assortis au thème du jour, jusque dans les couleurs.",
    ],
    image: "/images/creations/nolan-cupcakes-espace.jpg",
    imageAlt: "Boîte de cupcakes faits maison sur le thème de l'espace",
  },
  {
    slug: "evenements",
    title: "Créations événementielles",
    text: "Baptêmes, anniversaires, fêtes de famille et demandes spéciales — chaque occasion mérite sa propre création.",
    details: [
      "Baptêmes, gender reveals et premiers anniversaires.",
      "Fêtes de famille et grandes tablées.",
      "Demandes particulières : Karine étudie chaque idée.",
    ],
    image: "/images/creations/adonis-bapteme-montgolfiere.jpg",
    imageAlt:
      "Gâteau bleu ciel montgolfière et oursons pour un baptême",
  },
];

export interface Step {
  n: string;
  title: string;
  text: string;
  /** Extra paragraph shown on the "Commander" page. */
  detail: string;
}

export const steps: Step[] = [
  {
    n: "01",
    title: "Vous partagez votre idée",
    text: "Un thème, une passion, une couleur, ou simplement une ambiance — pas besoin de tout savoir à l'avance.",
    detail:
      "Un message, un appel, une photo qui vous plaît : tout est un bon point de départ. Dites à Karine pour quelle occasion, pour combien de personnes environ, et ce que la personne fêtée aime. Le reste se construit ensemble.",
  },
  {
    n: "02",
    title: "Karine imagine votre création",
    text: "Elle transforme votre idée en un concept sur mesure, pensé pour l'occasion et pour vous.",
    detail:
      "Karine revient vers vous avec une proposition : forme, couleurs, décors, éléments à modeler. Vous validez, vous ajustez, et le projet se précise avant que quoi que ce soit ne soit lancé.",
  },
  {
    n: "03",
    title: "Votre gâteau prend vie",
    text: "Façonné à la main, avec minutie, dans l'atelier de Karine à Monthey.",
    detail:
      "Chaque décor est modelé pièce par pièce. C'est l'étape la plus longue, et celle qui fait la différence entre un gâteau et une création qu'on prend en photo avant de la couper.",
  },
  {
    n: "04",
    title: "Vous le récupérez pour le grand jour",
    text: "Prêt à émerveiller petits et grands, exactement comme imaginé.",
    detail:
      "Vous passez le récupérer à l'atelier, avec les conseils de conservation et de transport qui vont avec. Il ne reste plus qu'à souffler les bougies.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    question: "Combien de temps à l'avance faut-il commander ?",
    answer:
      "Le plus tôt possible : les créations sur mesure demandent du temps de préparation et les week-ends de fête partent vite. Contactez Karine dès que la date est connue, elle vous dira ce qui reste possible.",
  },
  {
    question: "Et si je n'ai aucune idée précise ?",
    answer:
      "C'est le cas le plus fréquent, et ce n'est pas un problème. Parlez simplement de la personne fêtée, de ce qu'elle aime et de l'ambiance de la fête : Karine se charge d'en faire un concept.",
  },
  {
    question: "Peut-on partir d'une photo trouvée en ligne ?",
    answer:
      "Oui, comme source d'inspiration. Karine s'en sert comme point de départ pour imaginer une création qui vous ressemble, plutôt que d'en faire une copie.",
  },
  {
    question: "Quelle taille de gâteau choisir ?",
    answer:
      "Cela dépend du nombre de convives et du moment où le gâteau sera servi. Donnez une estimation à Karine, elle vous orientera vers le bon format.",
  },
  {
    question: "Comment se passe la récupération ?",
    answer:
      "Les créations se retirent à l'atelier, à Monthey. Karine vous explique comment transporter et conserver la pièce jusqu'au moment de servir.",
  },
];

export const values = [
  {
    word: "Artisanal",
    text: "Tout est fait maison, dans un atelier valaisan, sans production en série.",
  },
  {
    word: "Personnalisé",
    text: "Aucune création n'est refaite deux fois à l'identique.",
  },
  {
    word: "Minutieux",
    text: "Les décors sont modelés un à un, jusqu'aux détails qu'on ne remarque qu'en s'approchant.",
  },
  {
    word: "Généreux",
    text: "Un gâteau doit être beau, mais surtout partagé et mangé avec plaisir.",
  },
];
