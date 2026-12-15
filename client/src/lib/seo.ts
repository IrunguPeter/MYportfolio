/**
 * SEO utilities for DevStudio
 * Generates structured data (JSON-LD), meta tags, and canonical URLs
 */

export const SITE_URL = 'https://www.devstudio.co.ke';
export const SITE_NAME = 'DevStudio';
export const DEFAULT_TITLE = 'DevStudio — Websites that get you discovered, trusted & paid.';
export const DEFAULT_DESCRIPTION = 'DevStudio designs and builds mobile-first websites and online stores for Kenyan freelancers and small businesses. Clear strategy, thoughtful design, and a fast path from brief to launch.';

export const ORGANIZATION = {
  name: 'DevStudio',
  url: SITE_URL,
  logo: `${SITE_URL}/logo-mark.svg`,
  sameAs: [
    'https://wa.me/254791555419',
    'https://www.linkedin.com/company/devstudio-ke/',
    'https://twitter.com/devstudio_ke',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+254-791-555-419',
    contactType: 'customer service',
    availableLanguage: ['English', 'Swahili'],
    areaServed: 'KE',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Nairobi',
    addressCountry: 'KE',
  },
} as const;

/**
 * Generate canonical URL for a given path
 */
export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}

/**
 * Generate basic meta tags for a page
 */
export interface MetaTags {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: 'website' | 'article';
  twitterCard: 'summary_large_image';
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  robots?: string;
}

export function generateMetaTags(overrides: Partial<MetaTags> = {}): MetaTags {
  const path = overrides.canonical ? new URL(overrides.canonical).pathname : '/';
  const canonical = getCanonicalUrl(path);

  return {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    canonical,
    ogTitle: DEFAULT_TITLE,
    ogDescription: DEFAULT_DESCRIPTION,
    ogImage: `${SITE_URL}/assets/devstudio-hero.webp`,
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: DEFAULT_TITLE,
    twitterDescription: DEFAULT_DESCRIPTION,
    twitterImage: `${SITE_URL}/assets/devstudio-hero.webp`,
    robots: 'index, follow',
    ...overrides,
  };
}

/**
 * Organization schema (JSON-LD) - for homepage
 */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ORGANIZATION.name,
    url: ORGANIZATION.url,
    logo: ORGANIZATION.logo,
    sameAs: ORGANIZATION.sameAs,
    contactPoint: ORGANIZATION.contactPoint,
    address: ORGANIZATION.address,
  };
}

/**
 * WebSite schema with SearchAction - for homepage
 */
export function webSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
  };
}

/**
 * LocalBusiness schema - for homepage/contact
 */
export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'DevStudio',
    description: 'Independent web developer in Nairobi building clear, mobile-first websites and online stores for Kenyan freelancers, creators, and small businesses.',
    url: SITE_URL,
    telephone: '+254-791-555-419',
    email: 'irungupeter204@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nairobi',
      addressCountry: 'KE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -1.2921,
      longitude: 36.8219,
    },
    paymentAccepted: 'Cash, M-Pesa, Bank Transfer',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    areaServed: 'KE',
    serviceType: 'Web design, Web development, E-commerce, Custom web applications',
  };
}

/**
 * FAQ schema for FAQ sections
 */
export interface FAQItem {
  question: string;
  answer: string;
}

export function faqSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Breadcrumb schema
 */
export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : getCanonicalUrl(item.url),
    })),
  };
}

/**
 * AggregateRating schema (when you have reviews)
 */
export function aggregateRatingSchema(data: {
  ratingValue: number;
  reviewCount: number;
  bestRating?: number;
  worstRating?: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'AggregateRating',
    ratingValue: data.ratingValue,
    reviewCount: data.reviewCount,
    bestRating: data.bestRating ?? 5,
    worstRating: data.worstRating ?? 1,
  };
}

/**
 * Article schema for blog posts
 */
export function articleSchema(data: {
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  authorUrl?: string;
  publisherName: string;
  publisherLogo: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.headline,
    description: data.description,
    image: data.image,
    datePublished: data.datePublished,
    dateModified: data.dateModified || data.datePublished,
    author: {
      '@type': 'Person',
      name: data.authorName,
      url: data.authorUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: data.publisherName,
      logo: {
        '@type': 'ImageObject',
        url: data.publisherLogo,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': data.url,
    },
  };
}

/**
 * Combine multiple schemas into one array for JSON-LD script tag
 */
export function combineSchemas(...schemas: object[]): object[] {
  return schemas.filter(Boolean);
}

/**
 * Page-specific SEO configurations
 */
export const PAGE_SEO = {
  home: generateMetaTags({
    title: 'DevStudio — Websites that get you discovered, trusted & paid.',
    description: DEFAULT_DESCRIPTION,
  }),
  admin: generateMetaTags({
    canonical: getCanonicalUrl('/admin'),
    title: 'Admin — DevStudio',
    description: 'Protected admin area for DevStudio.',
    robots: 'noindex, nofollow',
    ogTitle: 'Admin — DevStudio',
    ogDescription: 'Protected admin area.',
  }),
  notFound: generateMetaTags({
    canonical: getCanonicalUrl('/404'),
    title: 'Page not found — DevStudio',
    description: 'The page you\'re looking for doesn\'t exist or has been moved.',
    robots: 'noindex, follow',
    ogTitle: 'Page not found — DevStudio',
    ogDescription: 'The page you\'re looking for doesn\'t exist or has been moved.',
  }),
} as const;

/**
 * Homepage FAQ data for schema
 */
export const HOME_FAQS: FAQItem[] = [
  {
    question: 'What kind of clients do you work with?',
    answer: 'I partner with ambitious founders and lean teams who have a real offer, a high bar, and no appetite for generic work.',
  },
  {
    question: 'Do you work with existing brands?',
    answer: 'Absolutely. A clear refresh can be more powerful than a clean slate when the underlying business is already strong.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Most projects take 10–14 days, depending on scope and feedback.',
  },
];
