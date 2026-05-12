// Site Configuration
// Configuration for a Moroccan freight and goods transport company.

export interface SiteConfig {
  language: string;
  siteTitle: string;
  siteDescription: string;
}

export const siteConfig: SiteConfig = {
  language: "fr",
  siteTitle: "Maroc Rahala - Transport de marchandises au Maroc",
  siteDescription: "Solutions de transport de marchandises, fret routier, palettes et distribution B2B partout au Maroc avec suivi et devis rapide.",
};

// Hero Section
export interface HeroConfig {
  backgroundText: string;
  backgroundImage: string;
  backgroundImageAlt: string;
  heroImage: string;
  heroImageAlt: string;
  overlayText: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  brandName: string;
  navLinks: { label: string; href: string }[];
}

export const heroConfig: HeroConfig = {
  backgroundText: "Fret routier & marchandises",
  backgroundImage: "/hero-vans-bg.jpg",
  backgroundImageAlt: "Deux fourgons Renault Master pour transport de marchandises",
  heroImage: "",
  heroImageAlt: "",
  overlayText: "Depart aujourd'hui, reception confirmee",
  title: "Transport de marchandises partout au Maroc",
  description: "Camions, utilitaires et equipes terrain pour transporter vos palettes, lots et charges volumineuses entre villes, depots et points de vente.",
  primaryCta: { label: "Appeler maintenant", href: "tel:+212728030890" },
  secondaryCta: { label: "WhatsApp", href: "https://wa.me/212728030890" },
  brandName: "Maroc Rahala",
  navLinks: [
    { label: "Accueil", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "Expertise", href: "#about" },
    { label: "Solutions", href: "#solutions" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
};

// Intro Grid Section
export interface PortfolioImage {
  src: string;
  alt: string;
}

export interface IntroGridConfig {
  titleLine1: string;
  titleLine2: string;
  description: string;
  portfolioImages: PortfolioImage[];
  accentText: string;
}

export const introGridConfig: IntroGridConfig = {
  titleLine1: "Vos marchandises",
  titleLine2: "entre de bonnes mains",
  description: "Nous organisons le transport de vos palettes, cartons, materiels et charges volumineuses dans tout le Maroc. De l'enlevement a la remise finale, chaque expedition est planifiee avec un vehicule adapte, un suivi clair et une equipe habituee aux exigences des professionnels.",
  portfolioImages: [
    { src: "/gallery-2.jpg", alt: "Palettes et cartons prepares en entrepot" },
    { src: "/project-2.jpg", alt: "Camion de transport sur route marocaine" },
    { src: "/gallery-4.jpg", alt: "Centre de tri et preparation de marchandises" },
    { src: "/feature-2.jpg", alt: "Flotte de camions et utilitaires" },
    { src: "/wide-service.jpg", alt: "Transport regional au Maroc" },
  ],
  accentText: "Fret routier - Marchandises - Maroc",
};

// Featured Projects Section
export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
}

export interface FeaturedProjectsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  viewAllText: string;
  viewAllHref: string;
  viewProjectText: string;
  projects: Project[];
}

export const featuredProjectsConfig: FeaturedProjectsConfig = {
  subtitle: "Solutions professionnelles",
  titleRegular: "Transport",
  titleItalic: "marchandises",
  viewAllText: "Voir toutes les solutions",
  viewAllHref: "#services",
  viewProjectText: "Demander un devis",
  projects: [
    {
      id: 1,
      title: "Fret inter-villes",
      category: "National",
      year: "2026",
      image: "/project-2.jpg",
      description: "Acheminement de palettes, cartons et lots professionnels entre les grandes villes du Maroc avec delais planifies et suivi de trajet.",
    },
    {
      id: 2,
      title: "Transport volumineux",
      category: "Charges lourdes",
      year: "2026",
      image: "/project-1.jpg",
      description: "Vehicules adaptes pour materiels, equipements, mobilier professionnel et marchandises qui demandent plus d'espace ou de manutention.",
    },
    {
      id: 3,
      title: "Distribution B2B",
      category: "Entreprises",
      year: "2026",
      image: "/project-3.jpg",
      description: "Tournees regulieres pour grossistes, magasins, ateliers et depots avec distribution multi-points et confirmation de reception.",
    },
    {
      id: 4,
      title: "Stockage & preparation",
      category: "Logistique",
      year: "2026",
      image: "/gallery-2.jpg",
      description: "Reception, palettisation, etiquetage et preparation des expeditions avant mise en route vers vos clients ou vos points de vente.",
    },
  ],
};

// Services Section
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
}

export interface ServicesConfig {
  subtitle: string;
  titleLine1: string;
  titleLine2Italic: string;
  description: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  subtitle: "Ce que nous transportons",
  titleLine1: "Nos Services",
  titleLine2Italic: "de Fret",
  description: "Des solutions de transport routier pour entreprises, commerces, depots et industriels. Nous adaptons le vehicule, l'itineraire et la manutention selon le volume, le poids et l'urgence.",
  services: [
    {
      iconName: "Truck",
      title: "Camions & utilitaires",
      description: "Fourgons, utilitaires et camions pour cartons, palettes, equipements et marchandises volumineuses.",
    },
    {
      iconName: "Package",
      title: "Lots et palettes",
      description: "Prise en charge de palettes filmees, lots groupes et marchandises preparees en depot ou magasin.",
    },
    {
      iconName: "Route",
      title: "Trajets planifies",
      description: "Trajets locaux, regionaux et inter-villes avec horaires convenus et confirmation a la reception.",
    },
    {
      iconName: "Shield",
      title: "Marchandise securisee",
      description: "Chargement controle, arrimage adapte et suivi pendant le transport pour limiter les risques.",
    },
  ],
};

// Why Choose Me Section
export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface FeatureCard {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
}

export interface WhyChooseMeConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  statsLabel: string;
  stats: StatItem[];
  featureCards: FeatureCard[];
  wideImage: string;
  wideImageAlt: string;
  wideTitle: string;
  wideDescription: string;
}

export const whyChooseMeConfig: WhyChooseMeConfig = {
  subtitle: "Pourquoi nous choisir",
  titleRegular: "Notre",
  titleItalic: "Expertise",
  statsLabel: "En chiffres",
  stats: [
    { value: 8, suffix: "+", label: "Annees d'experience" },
    { value: 1200, suffix: "+", label: "Expeditions mensuelles" },
    { value: 30, suffix: "+", label: "Villes desservies" },
    { value: 98, suffix: "%", label: "Receptions confirmees" },
  ],
  featureCards: [
    {
      image: "/feature-1.jpg",
      imageAlt: "Equipe de transport et manutention",
      title: "Equipe terrain",
      description: "Chauffeurs et manutentionnaires formes pour charger, transporter et remettre vos marchandises proprement.",
    },
    {
      image: "/feature-2.jpg",
      imageAlt: "Flotte de camions pour fret",
      title: "Flotte adaptee",
      description: "Vehicules selectionnes selon le volume, le poids et la nature de la marchandise a transporter.",
    },
  ],
  wideImage: "/project-2.jpg",
  wideImageAlt: "Camion de fret sur route au Maroc",
  wideTitle: "Couverture nationale",
  wideDescription: "Casablanca, Rabat, Tanger, Marrakech, Fes, Agadir et les principaux axes routiers du Maroc avec le meme niveau de suivi et de ponctualite.",
};

// Testimonials Section
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  quote: string;
}

export interface TestimonialsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  testimonials: Testimonial[];
}

export const testimonialsConfig: TestimonialsConfig = {
  subtitle: "Temoignages clients",
  titleRegular: "Ce que disent",
  titleItalic: "nos partenaires",
  testimonials: [
    {
      id: 1,
      name: "Fatima Benali",
      role: "Grossiste textile",
      image: "/testimonial-1.jpg",
      quote: "Nos palettes partent de Casablanca vers plusieurs villes chaque semaine. Les horaires sont respectes et l'equipe nous confirme chaque reception.",
    },
    {
      id: 2,
      name: "Karim El Amrani",
      role: "Responsable depot",
      image: "/testimonial-2.jpg",
      quote: "Nous avions besoin d'un transport fiable pour du materiel volumineux. Le camion adapte et la manutention sur place ont vraiment simplifie l'operation.",
    },
    {
      id: 3,
      name: "Yasmine Chraibi",
      role: "Distributrice B2B",
      image: "/testimonial-3.jpg",
      quote: "Le suivi est clair et les devis sont rapides. Pour nos tournees magasins, c'est devenu un partenaire logistique stable.",
    },
    {
      id: 4,
      name: "Omar Idrissi",
      role: "Importateur",
      image: "/testimonial-4.jpg",
      quote: "Ils gerent nos chargements depuis le depot jusqu'aux clients professionnels. Communication serieuse et marchandise bien protegee.",
    },
  ],
};

// FAQ Section
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  ctaText: string;
  ctaButtonText: string;
  ctaHref: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  subtitle: "Questions frequentes",
  titleRegular: "Besoin",
  titleItalic: "d'un devis ?",
  ctaText: "Vous avez une marchandise a transporter ?",
  ctaButtonText: "Demander un devis",
  ctaHref: "#contact",
  faqs: [
    {
      id: "faq-1",
      question: "Quels types de marchandises transportez-vous ?",
      answer: "Nous transportons cartons, palettes, mobilier professionnel, materiel d'entreprise, equipements, lots commerciaux et charges volumineuses. Les produits dangereux ou soumis a autorisation sont etudies au cas par cas.",
    },
    {
      id: "faq-2",
      question: "Proposez-vous le transport entre villes ?",
      answer: "Oui. Nous assurons les trajets locaux, regionaux et inter-villes sur les principaux axes du Maroc, avec un planning adapte au volume et a l'urgence.",
    },
    {
      id: "faq-3",
      question: "Comment obtenir un devis ?",
      answer: "Envoyez-nous la ville de depart, la destination, le type de marchandise, le poids estime, les dimensions et le delai souhaite. Nous vous repondons avec une proposition claire.",
    },
    {
      id: "faq-4",
      question: "Aidez-vous au chargement et dechargement ?",
      answer: "Oui, nous pouvons prevoir la manutention selon le besoin: chargement simple, palettes, materiel fragile ou marchandise volumineuse. Il suffit de le signaler lors de la demande.",
    },
    {
      id: "faq-5",
      question: "Est-ce que la marchandise est suivie ?",
      answer: "Chaque mission est suivie par notre equipe avec confirmation d'enlevement, suivi de trajet et confirmation de reception a l'arrivee.",
    },
  ],
};

// Footer Section
export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  logoText: string;
  contactLabel: string;
  email: string;
  locationText: string;
  navigationLabel: string;
  navLinks: FooterLink[];
  socialLabel: string;
  socialLinks: SocialLink[];
  tagline: string;
  copyright: string;
  bottomLinks: FooterLink[];
}

export const footerConfig: FooterConfig = {
  logoText: "MAROC RAHALA",
  contactLabel: "Contactez-nous",
  email: "marocrahala@gmail.com",
  locationText: "123 Boulevard Mohammed V\nCasablanca, Maroc",
  navigationLabel: "Navigation",
  navLinks: [
    { label: "Accueil", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "Expertise", href: "#about" },
    { label: "Solutions", href: "#solutions" },
    { label: "FAQ", href: "#faq" },
  ],
  socialLabel: "Suivez-nous",
  socialLinks: [
    { iconName: "Instagram", href: "#", label: "Instagram" },
    { iconName: "Twitter", href: "#", label: "Twitter" },
    { iconName: "Linkedin", href: "#", label: "LinkedIn" },
    { iconName: "Mail", href: "mailto:marocrahala@gmail.com", label: "Email" },
  ],
  tagline: "Votre partenaire pour le transport de marchandises, palettes et fret routier au Maroc.",
  copyright: "(c) 2026 Maroc Rahala. Tous droits reserves.",
  bottomLinks: [
    { label: "Mentions legales", href: "#" },
    { label: "Politique de confidentialite", href: "#" },
    { label: "CGV", href: "#" },
  ],
};
