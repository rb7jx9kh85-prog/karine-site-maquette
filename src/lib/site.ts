/**
 * Single source of truth for everything that describes the business:
 * coordinates, navigation and structured data. Components read from here
 * so a change of phone number or menu label happens in one place only.
 */

export const site = {
  name: "Karine Kayser",
  job: "Cake Designer",
  url: "https://karine-kayser.ch",
  since: 2015,
  tagline: "Des créations uniques pour des moments qui le sont tout autant.",
  description:
    "Gâteaux personnalisés, biscuits et créations sucrées artisanales à Monthey. Découvrez l'univers de Karine Kayser, cake designer en Valais.",
  contact: {
    phone: "079 321 05 92",
    phoneHref: "tel:+41793210592",
    email: "gillioz_karine@yahoo.de",
    emailHref: "mailto:gillioz_karine@yahoo.de",
    /** Same number as `phone`, in the international format wa.me requires. */
    whatsappNumber: "41793210592",
  },
  address: {
    street: "Chemin d'Arche 19B",
    postalCode: "1870",
    city: "Monthey",
    region: "Valais",
    country: "CH",
  },
  /**
   * Public Web3Forms access key. Unlike an API secret, this key is designed
   * to be embedded in client-side code — Web3Forms identifies the form by
   * it and rejects submissions from unregistered domains.
   */
  web3formsAccessKey: "e0abe0da-54f1-4126-8e4e-d3abd21eba1a",
} as const;

/** Builds a wa.me link that opens a chat with a pre-filled message. */
export function whatsappLink(message: string) {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type NavLink = {
  href: string;
  label: string;
  /** Short line used on the home page cards and in the mobile menu. */
  blurb: string;
};

export const navLinks: NavLink[] = [
  {
    href: "/creations",
    label: "Créations",
    blurb: "Le portfolio complet, filtrable par occasion.",
  },
  {
    href: "/univers",
    label: "Univers",
    blurb: "Féerique, gaming, automobile, animaux… aucun thème n'est trop loin.",
  },
  {
    href: "/prestations",
    label: "Prestations",
    blurb: "Gâteaux, biscuits et créations événementielles sur mesure.",
  },
  {
    href: "/histoire",
    label: "Histoire",
    blurb: "L'artisane, sa philosophie et son atelier valaisan.",
  },
  {
    href: "/commander",
    label: "Commander",
    blurb: "Les quatre étapes, de votre idée au grand jour.",
  },
  {
    href: "/contact",
    label: "Contact",
    blurb: "Téléphone, email et adresse de l'atelier.",
  },
];

/** Every route of the site, used by the sitemap. */
export const routes = ["/", ...navLinks.map((l) => l.href)];

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: site.name,
  url: site.url,
  description: site.description,
  telephone: "+41793210592",
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  areaServed: site.address.region,
  founder: {
    "@type": "Person",
    name: site.name,
  },
};
