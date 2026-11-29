/**
 * Site configuration — the ONLY file to edit when starting a new project.
 * Everything SEO-related (meta tags, Open Graph, schema.org, sitemap, robots.txt) reads from here.
 */

export type BusinessType =
  | 'Organization'
  | 'LocalBusiness'
  | 'Dentist'
  | 'MedicalClinic'
  | 'BeautySalon'
  | 'HairSalon'
  | 'Restaurant'
  | 'CafeOrCoffeeShop'
  | 'RealEstateAgent'
  | 'Hotel'
  | 'LodgingBusiness'
  | 'HomeAndConstructionBusiness'
  | 'GeneralContractor'
  | 'EducationalOrganization'
  | 'ExerciseGym'
  | 'SportsActivityLocation'
  | 'LegalService'
  | 'Attorney'
  | 'SoftwareApplication';

export const site = {
  /** Brand name, used in titles and schema.org */
  name: 'Brightpath Academy',
  /** Production URL without trailing slash */
  url: 'https://brightpath-fonerge.netlify.app',
  /** Title pattern: %s is replaced with the page title */
  titleTemplate: '%s — Brightpath Academy',
  /** Default title for the home page */
  defaultTitle: 'Brightpath Academy — Online Courses in Design, Code & Marketing',
  /** Default meta description (140–160 characters) */
  description:
    'Online school of practical digital skills: UX/UI, frontend, data, branding and marketing courses with weekly tasks, mentor feedback and a free first lesson.',
  /** HTML lang attribute */
  lang: 'en',
  /** Open Graph locale */
  locale: 'en_US',
  /** Default social preview image (1200×630), path inside /public */
  ogImage: '/og-default.png',
  /** Theme color for mobile browsers */
  themeColor: '#FBF7F0',
  /** Paths that get noindex and are excluded from the sitemap */
  noindexPaths: ['/thanks', '/404', '/login', '/learn'],

  /** Business info for schema.org. Remove fields you don't need. */
  business: {
    type: 'EducationalOrganization' as BusinessType,
    legalName: 'Brightpath Academy B.V.',
    phone: '+31 20 794 1182',
    email: 'hello@brightpath.academy',
    priceRange: '€€',
    address: {
      street: 'Online school, remote team',
      city: 'Amsterdam',
      region: 'North Holland',
      postalCode: '',
      country: 'NL', // ISO country code
    },
    geo: {
      lat: 52.3676,
      lng: 4.9041,
    },
    /** Support hours (CET) */
    openingHours: ['Mo-Fr 09:00-19:00'],
  },

  /**
   * Social profiles and messengers. Demo site: links are placeholders ('#').
   * Only real http(s) links are passed to schema.org sameAs.
   */
  social: {
    instagram: '#',
    youtube: '#',
    linkedin: '#',
    telegram: 'https://t.me/brightpath_demo',
    whatsapp: 'https://wa.me/31207941182',
  },
};

export type Site = typeof site;
