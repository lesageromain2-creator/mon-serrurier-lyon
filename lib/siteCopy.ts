/** Textes du site Serrure & Cie — alignés sur Site 42/content.md */

export const SITE_ID = "serrurier-cie";

export const brand = {
  name: "Serrure & Cie",
  phone: "04 72 00 22 44",
  phoneHref: "tel:0472002244",
  email: "contact@serrure-cie.fr",
  address: "8 avenue des Métiers, Lyon",
  hours: "Lun–Sam 8h–19h, dépannage 7j/7",
};

export const home = {
  stats: [
    { label: "Intervention rapide", value: "≈ 30 min", detail: "Objectif sur Lyon centre et proche périphérie" },
    { label: "Disponibilité", value: "7j/7", detail: "Astreinte dépannage pour les urgences" },
    { label: "Devis", value: "Gratuit", detail: "Estimation claire avant intervention" },
    { label: "Garantie", value: "Pièces & pose", detail: "Selon prestation — expliquée au devis" },
  ],
  servicesTeaser: [
    { title: "Ouverture de porte", desc: "Porte claquée, clé perdue, cylindre bloqué — techniques adaptées pour limiter les dégâts.", href: "/services/ouverture-de-porte" },
    { title: "Portes blindées & blindage", desc: "Renforcement de porte, serrures multipoints certifiées, conseils normes A2P.", href: "/services/portes-blindees" },
    { title: "Rideaux métalliques", desc: "Installation, dépannage et motorisation pour commerces et locaux pros.", href: "/services/rideaux-metalliques" },
    { title: "Porte de garage & accès", desc: "Sécurisation, motorisation, réparation de serrures et crémones.", href: "/services/porte-de-garage" },
  ],
  process: [
    { title: "1. Appel", text: "Vous nous décrivez la situation : urgence, accès, type de porte." },
    { title: "2. Devis oral", text: "Fourchette de prix et déplacement annoncés avant l'intervention." },
    { title: "3. Intervention", text: "Technicien équipé, méthodes pro, propreté du chantier." },
    { title: "4. Facture claire", text: "Détail des prestations — conseils pour la suite." },
  ],
};

export const testimonials = [
  {
    author: "M. Durand, Villeurbanne",
    text: "Porte claquée un dimanche soir : arrivée rapide, ouverture propre, tarif conforme au devis annoncé au téléphone.",
  },
  {
    author: "Commerçante, Presqu'île",
    text: "Remplacement du rideau métallique de boutique — délai respecté, explications sur l'entretien. Je recommande.",
  },
  {
    author: "Syndic, Lyon 7e",
    text: "Travaux copropriété : mise aux normes des accès, plusieurs devis comparés avec nous. Interlocuteur sérieux.",
  },
];

export const urgence = {
  title: "Dépannage serrurerie en urgence",
  intro:
    "Bloqué devant chez vous, clé cassée dans le cylindre ou tentative d'effraction ? Serrure & Cie organise une prise en charge prioritaire sur Lyon et l'agglomération. Expliquez votre situation au téléphone : nous estimons le délai et le coût avant déplacement.",
  bullets: [
    "Astreinte dépannage — contact 7j/7 selon plages annoncées par téléphone",
    "Priorité aux situations de sécurité (après cambriolage, porte ne fermant plus)",
    "Matériel professionnel pour ouverture maîtrisée et remise en état",
    "Accord préalable sur le principe tarifaire avant le déplacement",
  ],
};

export const servicesIndex = {
  title: "Nos prestations de serrurerie",
  intro:
    "De l'urgence à la sécurisation long terme, nous couvrons les besoins des particuliers, commerçants et copropriétés. Chaque intervention fait l'objet d'un diagnostic et d'un devis gratuit avant accord.",
};

export const servicePages = [
  {
    slug: "ouverture-de-porte",
    title: "Ouverture de porte",
    short: "Porte claquée, clés à l'intérieur, cylindre défaillant ou clé cassée.",
    body: [
      "L'ouverture de porte est l'une des interventions les plus fréquentes. Nous adaptons la technique au type de porte (bois, blindée, multipoints) pour limiter les dégâts et préserver au maximum serrure et huisserie.",
      "En cas de perte ou vol de clés, nous conseillons souvent le remplacement du cylindre pour retrouver une sécurité complète. Un devis vous est proposé sur place.",
      "Pour les portes blindées ou équipées de multipoints, l'intervention demande un savoir-faire et des outils spécifiques : nos techniciens sont formés à ces configurations.",
    ],
  },
  {
    slug: "portes-blindees",
    title: "Portes blindées & blindage",
    short: "Renforcer l'entrée de votre logement ou local professionnel.",
    body: [
      "Le blindage renforce la résistance à l'effraction et améliore l'isolation phonique et thermique. Nous étudions votre porte existante ou la pose d'un bloc porte selon les contraintes techniques du bâtiment.",
      "Nous travaillons avec des serrures et cylindres adaptés aux exigences des assurances et aux normes en vigueur (certifications type A2P selon produits).",
      "Chaque projet fait l'objet d'une visite ou de photos précises pour un devis détaillé : dimensions, sens d'ouverture, voisinage, copropriété.",
    ],
  },
  {
    slug: "changement-serrure",
    title: "Changement de serrure & cylindre",
    short: "Après perte de clés, vol, usure ou mise aux normes.",
    body: [
      "Le remplacement d'un cylindre ou d'une serrure complète sécurise à nouveau votre domicile ou vos locaux. Nous proposons des gammes standard, multipoints ou haute sécurité selon votre budget et le niveau de risque.",
      "Nous vérifions la compatibilité avec votre porte et les éventuelles contraintes de copropriété (volumes de clés, organigramme).",
      "Facture et description des pièces posées vous sont remises pour trace et éventuelle déclaration assurance.",
    ],
  },
  {
    slug: "rideaux-metalliques",
    title: "Rideaux métalliques",
    short: "Commerces, vitrines, accès techniques — pose et dépannage.",
    body: [
      "Le rideau métallique protège vitrines et entrées commerciales. Nous intervenons sur l'installation neuve, le remplacement de lames, les moteurs et les systèmes de commande.",
      "En cas de panne ou d'effraction, nous sécurisons rapidement l'accès et planifions la réparation complète.",
      "Contrats d'entretien possibles pour les professionnels soucieux de conformité et de longévité du matériel.",
    ],
  },
  {
    slug: "porte-de-garage",
    title: "Porte de garage & motorisation",
    short: "Sécuriser une entrée souvent négligée.",
    body: [
      "La porte de garage est un point d'accès critique : serrures, crémones, motorisation. Nous diagnostiquons les blocages et proposons réparation ou remplacement.",
      "La motorisation et les télécommandes peuvent être reprogrammées ou remplacées pour retrouver un usage sûr.",
      "Pour les box collectifs ou maisons, nous harmonisons la sécurité avec le reste de l'habitation (conseil global).",
    ],
  },
  {
    slug: "securisation-apres-effraction",
    title: "Sécurisation après effraction",
    short: "Remise en état rapide et conseils pour éviter le risque de récidive.",
    body: [
      "Après une tentative ou une effraction, la priorité est de rendre le logement ou le local à nouveau clos et sécurisé. Nous remplaçons ce qui est nécessaire et identifions les faiblesses (serrure, cadre, points d'appui).",
      "Un rapport simple des travaux peut servir de support pour votre dossier assurance — nous détaillons les pièces et la main-d'œuvre.",
      "Nous pouvons proposer un blindage partiel ou complet, changement de cylindre haute sécurité et renforts mécaniques.",
    ],
  },
] as const;

export type ServiceSlug = (typeof servicePages)[number]["slug"];

export const tarifs = {
  title: "Tarifs transparents",
  intro:
    "Les montants ci-dessous sont indicatifs et communiqués avant intervention. Le devis définitif dépend du contexte (type de porte, horaire, matériel nécessaire, déplacement). Aucune surprise : accord téléphonique ou écrit sur le principe avant déplacement.",
  tables: [
    {
      name: "Ouverture de porte (particulier, horaire courant)",
      rows: [
        { label: "Porte claquée — ouverture standard", price: "à partir de 98 € TTC" },
        { label: "Porte verrouillée avec clé (cylindre)", price: "sur devis (à partir de 120 € TTC)" },
        { label: "Porte blindée ou multipoints", price: "sur devis (à partir de 160 € TTC)" },
      ],
    },
    {
      name: "Remplacement & réglage",
      rows: [
        { label: "Changement de cylindre standard", price: "à partir de 85 € TTC + pièces" },
        { label: "Serrure multipoints", price: "fourchette selon modèle — devis sur place" },
        { label: "Réglage de porte (fermeture, gonds)", price: "à partir de 90 € TTC" },
      ],
    },
    {
      name: "Professionnels & rideaux",
      rows: [
        { label: "Dépannage rideau métallique", price: "devis selon hauteur et motorisation" },
        { label: "Entretien / contrat annuel (commerce)", price: "sur devis" },
      ],
    },
  ],
  note: "Déplacement : forfait selon zone (Lyon centre / couronne). Majoration possible nuit, week-end et jours fériés — annoncée avant accord.",
};

export const securisation = {
  title: "Sécurisation & conseil",
  intro:
    "Au-delà du dépannage, Serrure & Cie vous aide à choisir des équipements adaptés : niveau de certification, multipoints, blindage, contrôle d'accès. Nous privilégions des marques reconnues et une pose aux règles de l'art.",
  sections: [
    {
      h: "Pourquoi se faire conseiller ?",
      p: "Une serrure mal posée ou un cylindre sous-dimensionné limite l'efficacité du matériel. Nous analysons le type de porte, l'usage (privé, location, commerce) et les contraintes du bâtiment.",
    },
    {
      h: "Certifications & assurances",
      p: "Selon les modèles, les serrures et blocs portes peuvent répondre à des normes reconnues par les assureurs. Nous vous indiquons quelles options sont les plus pertinentes pour votre situation.",
    },
    {
      h: "Copropriété & locaux pros",
      p: "Nous coordonnons avec les syndics pour les parties communes et proposons des solutions homogènes pour plusieurs lots (badges, cylindres profilés, organigrammes de clés).",
    },
  ],
};

export const marques = {
  title: "Marques & fabricants",
  intro:
    "Nous installons et entretenons des équipements issus de fabricants reconnus. Le choix du modèle se fait selon le niveau de sécurité souhaité, le budget et la compatibilité avec votre porte.",
  list: [
    "Vachette",
    "Fichet",
    "Bricard",
    "Heracles",
    "Iseo",
    "Picard",
    "Abus",
    "Kaba",
    "Dom",
    "Mul-T-Lock",
  ],
  footer: "Les références exactes sont proposées au devis selon disponibilité et configuration.",
};

export const zones = {
  title: "Zones d'intervention",
  intro:
    "Basés à Lyon, nous intervenons dans la métropole et la proche couronne. Les délais et forfaits de déplacement sont précisés au moment de l'appel.",
  cities: [
    "Lyon (tous arrondissements)",
    "Villeurbanne",
    "Caluire-et-Cuire",
    "Oullins-Pierre-Bénite",
    "Saint-Fons",
    "Bron",
    "Décines-Charpieu",
    "Meyzieu",
    "Écully",
    "Tassin-la-Demi-Lune",
    "Saint-Genis-Laval",
    "Francheville",
    "Rillieux-la-Pape",
  ],
};

export const faq = {
  title: "Questions fréquentes",
  items: [
    {
      q: "Intervenez-vous en urgence la nuit ou le week-end ?",
      a: "Une astreinte dépannage est assurée 7j/7. Les horaires et éventuelles majorations sont expliqués avant que vous validiez le déplacement.",
    },
    {
      q: "Le devis est-il vraiment gratuit ?",
      a: "Oui : nous annonçons le principe tarifaire avant l'intervention. Si des éléments imprévus apparaissent sur place, nous vous prévenons avant d'agir.",
    },
    {
      q: "Puis-je payer par carte ou chèque ?",
      a: "Plusieurs moyens de paiement sont possibles selon l'intervention — précisez-le lors de l'appel.",
    },
    {
      q: "Travaillez-vous avec les assurances ?",
      a: "Nous fournissons des factures détaillées. Pour les sinistres, renseignez-vous auprès de votre assureur sur les conditions de prise en charge.",
    },
    {
      q: "Combien de temps dure une ouverture de porte ?",
      a: "Selon le cas : une porte claquée simple peut être traitée rapidement ; une porte blindée ou multipoints demande plus de temps. Nous vous donnons une fourchette au téléphone.",
    },
  ],
};

export const aPropos = {
  title: "À propos de Serrure & Cie",
  body: [
    "Serrure & Cie est une entreprise de serrurerie lyonnaise au service des particuliers et des professionnels depuis plus de vingt ans. Notre priorité est la réactivité, la transparence des tarifs et la qualité de pose.",
    "Nous intervenons sur le dépannage (ouverture, remplacement, réglage) ainsi que sur des projets de sécurisation : blindage, serrures multipoints, équipements pour commerces et copropriétés.",
    "Notre équipe est formée aux techniques modernes d'ouverture sans dégradation inutile et au conseil en matériaux — pour que chaque client comprenne ce qui lui est proposé.",
  ],
};

export const avisPage = {
  title: "Avis clients",
  intro: "Retours de clients ayant fait appel à Serrure & Cie pour un dépannage ou des travaux de sécurisation.",
};

export const devisPage = {
  title: "Demande de devis gratuit",
  intro:
    "Décrivez votre besoin (urgence ou projet). Nous vous recontactons rapidement avec une estimation ou une proposition de visite.",
};

export const contactPage = {
  title: "Contact",
  intro: "Par téléphone pour l'urgence, par formulaire pour un devis ou une question — nous vous répondons dans les meilleurs délais.",
};
