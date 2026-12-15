/**
 * SEO utilities for DevStudio
 * Generates structured data (JSON-LD), meta tags, and canonical URLs
 */

export const SITE_URL = 'https://devstudio.co.ke';
export const SITE_NAME = 'DevStudio';
export const DEFAULT_TITLE = 'DevStudio — Websites that get you discovered, trusted & paid.';
export const DEFAULT_DESCRIPTION = 'DevStudio builds fast, clear websites and online stores for Kenyan freelancers and small businesses. Fixed KSh pricing from 18,000. Live in 7–14 days. Chat on WhatsApp.';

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
  priceRange: 'KSh 18,000 - KSh 100,000+',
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
    priceRange: ORGANIZATION.priceRange,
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
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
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
    priceRange: 'KSh 18,000 - KSh 100,000+',
    currenciesAccepted: 'KES',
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
 * Service schema for each package
 */
export interface ServiceData {
  name: string;
  description: string;
  price: string;
  currency: string;
  url: string;
  features: string[];
  category: 'WebDesign' | 'ECommerce' | 'CustomDevelopment';
}

export function serviceSchema(service: ServiceData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: ORGANIZATION.name,
      url: ORGANIZATION.url,
    },
    offers: {
      '@type': 'Offer',
      name: service.name,
      description: service.description,
      price: service.price.replace(/[^0-9]/g, ''),
      priceCurrency: service.currency,
      availability: 'https://schema.org/InStock',
      url: service.url,
      category: service.category,
    },
    serviceType: service.category,
    areaServed: 'KE',
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: service.url,
      availableLanguage: ['English', 'Swahili'],
    },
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
 * Product schema for packages (alternative to Service)
 */
export function productSchema(data: {
  name: string;
  description: string;
  price: string;
  currency: string;
  url: string;
  brand: string;
  category: string;
  features: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: data.name,
    description: data.description,
    brand: {
      '@type': 'Brand',
      name: data.brand,
    },
    category: data.category,
    offers: {
      '@type': 'Offer',
      name: data.name,
      description: data.description,
      price: data.price.replace(/[^0-9]/g, ''),
      priceCurrency: data.currency,
      availability: 'https://schema.org/InStock',
      url: data.url,
      seller: {
        '@type': 'Organization',
        name: ORGANIZATION.name,
      },
    },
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
    description: 'DevStudio builds fast, clear websites and online stores for Kenyan freelancers and small businesses. Fixed KSh pricing from 18,000. Live in 7–14 days. Chat on WhatsApp.',
  }),
  pricing: generateMetaTags({
    canonical: getCanonicalUrl('/pricing'),
    title: 'Pricing — DevStudio',
    description: 'Straightforward website packages priced in KSh. Launch Lite from KSh 18,000, Launch from KSh 25,000, Sell from KSh 70,000, Scale from KSh 100,000. Fixed quotes, no surprise extras.',
    ogTitle: 'Pricing — DevStudio',
    ogDescription: 'Clear website packages for Kenyan businesses. Compare features and choose your starting point.',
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

/**
 * Pricing FAQ data for schema
 */
export const PRICING_FAQS: FAQItem[] = [
  {
    question: 'How long does a website take?',
    answer: 'Most Launch websites are ready in 7–14 days. Stores and custom builds get a clear timeline after a short discovery chat.',
  },
  {
    question: 'How much do I need to start?',
    answer: 'Launch Lite starts from KSh 18,000, Launch from KSh 25,000, Sell from KSh 70,000, and Scale from KSh 100,000. We confirm scope, price, and deposit before work begins — no surprise extras.',
  },
  {
    question: 'What\'s the difference between Lite and Launch?',
    answer: 'Lite is one sharp page — best if you need to look credible and take WhatsApp enquiries fast. Launch gives you up to 5 pages and more room to tell the full story. Upgrade from Lite to Launch within 60 days and we\'ll credit what you paid.',
  },
  {
    question: 'Do I need content and photos ready?',
    answer: 'Helpful, but not required. Bring what you have. We can structure pages, write clear copy, and use strong placeholders until your assets are ready.',
  },
  {
    question: 'Can you set up M-Pesa?',
    answer: 'Yes. M-Pesa checkout is part of the Sell package and can be quoted into a Launch project where it makes sense.',
  },
  {
    question: 'Do you work outside Kenya?',
    answer: 'Yes. We\'re Nairobi-based and work with clients anywhere. Pricing is available in KSh or USD.',
  },
];