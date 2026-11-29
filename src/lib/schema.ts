/**
 * schema.org (JSON-LD) builders.
 * Business data comes from src/config/site.ts.
 * Test the output: https://validator.schema.org and Google Rich Results Test.
 */
import { site } from '../config/site';

type Json = Record<string, unknown>;

const sameAs = () => Object.values(site.social).filter((url) => url.startsWith('http'));

/** Main business entity. Type is set in site.business.type (Dentist, Restaurant, Hotel...) */
export function businessSchema(): Json {
  const b = site.business;
  const schema: Json = {
    '@context': 'https://schema.org',
    '@type': b.type,
    '@id': `${site.url}/#business`,
    name: site.name,
    legalName: b.legalName,
    url: site.url,
    image: new URL(site.ogImage, site.url).href,
    logo: new URL('/favicon.svg', site.url).href,
    description: site.description,
    telephone: b.phone,
    email: b.email,
    sameAs: sameAs(),
  };

  if (b.type !== 'Organization' && b.type !== 'SoftwareApplication') {
    Object.assign(schema, {
      priceRange: b.priceRange,
      address: {
        '@type': 'PostalAddress',
        streetAddress: b.address.street,
        addressLocality: b.address.city,
        addressRegion: b.address.region,
        postalCode: b.address.postalCode,
        addressCountry: b.address.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: b.geo.lat,
        longitude: b.geo.lng,
      },
      openingHours: b.openingHours,
    });
  }

  return schema;
}

/** WebSite entity, added on every page */
export function websiteSchema(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: site.lang,
    publisher: { '@id': `${site.url}/#business` },
  };
}

/** Breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }] */
export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: new URL(item.path, site.url).href,
    })),
  };
}

/** FAQ block: [{ question: '...', answer: '...' }] */
export function faqSchema(items: { question: string; answer: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** A single service or product with a price */
export function serviceSchema(service: {
  name: string;
  description: string;
  price?: number;
  currency?: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: { '@id': `${site.url}/#business` },
    ...(service.price !== undefined && {
      offers: {
        '@type': 'Offer',
        price: service.price,
        priceCurrency: service.currency ?? 'EUR',
      },
    }),
  };
}

/** A course with its provider and offers (schema.org Course) */
export function courseSchema(course: {
  name: string;
  description: string;
  path: string;
  weeks: number;
  prices: number[];
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.description,
    url: new URL(course.path, site.url).href,
    provider: { '@id': `${site.url}/#business` },
    offers: course.prices.map((price) => ({
      '@type': 'Offer',
      price,
      priceCurrency: 'EUR',
      category: 'Paid',
    })),
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: `P${course.weeks}W`,
    },
  };
}

/** A blog post */
export function articleSchema(post: { title: string; description: string; path: string; date: Date; author: string }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: new URL(post.path, site.url).href,
    datePublished: post.date.toISOString(),
    author: { '@type': 'Person', name: post.author },
    publisher: { '@id': `${site.url}/#business` },
  };
}
