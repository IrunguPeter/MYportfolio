import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { PAGE_SEO, combineSchemas, organizationSchema, webSiteSchema, localBusinessSchema, faqSchema, breadcrumbSchema, serviceSchema, type FAQItem } from '../lib/seo';

interface SEOProps {
  /** Page key from PAGE_SEO config, or provide custom meta */
  page?: keyof typeof PAGE_SEO;
  /** Custom meta tags (overrides page config) */
  meta?: Partial<typeof PAGE_SEO.home>;
  /** Additional JSON-LD schemas to include */
  schemas?: object[];
  /** FAQ items for FAQPage schema */
  faqs?: FAQItem[];
  /** Breadcrumb items */
  breadcrumbs?: Array<{ name: string; url: string }>;
  /** Service data for Service schema */
  service?: {
    name: string;
    description: string;
    price: string;
    currency: string;
    url: string;
    features: string[];
    category: 'WebDesign' | 'ECommerce' | 'CustomDevelopment';
  };
}

/**
 * Client-side SEO component that updates document head and injects JSON-LD
 * For SSR/SSG, meta tags should be injected at build time instead.
 */
export function SEO({
  page = 'home',
  meta,
  schemas = [],
  faqs,
  breadcrumbs,
  service,
}: SEOProps) {
  const [, navigate] = useLocation();
  const config = PAGE_SEO[page] || PAGE_SEO.home;
  const mergedMeta = { ...config, ...meta };

  // Update document title and meta tags on mount/route change
  useEffect(() => {
    // Title
    document.title = mergedMeta.title;

    // Meta tags
    const metaTags: Record<string, string> = {
      description: mergedMeta.description,
      canonical: mergedMeta.canonical,
      'og:title': mergedMeta.ogTitle,
      'og:description': mergedMeta.ogDescription,
      'og:image': mergedMeta.ogImage,
      'og:type': mergedMeta.ogType,
      'og:site_name': 'DevStudio',
      'og:url': mergedMeta.canonical,
      'twitter:card': mergedMeta.twitterCard,
      'twitter:title': mergedMeta.twitterTitle,
      'twitter:description': mergedMeta.twitterDescription,
      'twitter:image': mergedMeta.twitterImage,
      robots: mergedMeta.robots || 'index, follow',
    };

    // Update or create meta tags
    Object.entries(metaTags).forEach(([name, content]) => {
      const selector = name.startsWith('og:') || name.startsWith('twitter:')
        ? `meta[property="${name}"]`
        : `meta[name="${name}"]`;
      let tag = document.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement('meta');
        if (name.startsWith('og:') || name.startsWith('twitter:')) {
          tag.setAttribute('property', name);
        } else {
          tag.setAttribute('name', name);
        }
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    });

    // Canonical link
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', mergedMeta.canonical);
  }, [mergedMeta, page]);

  // Build JSON-LD schemas
  useEffect(() => {
    const allSchemas = [
      ...schemas,
      // Always include organization on homepage
      ...(page === 'home' ? [organizationSchema(), webSiteSchema(), localBusinessSchema()] : []),
    ];

    // Add FAQ schema if FAQs provided
    if (faqs && faqs.length > 0) {
      allSchemas.push(faqSchema(faqs));
    }

    // Add breadcrumb schema if breadcrumbs provided
    if (breadcrumbs && breadcrumbs.length > 0) {
      allSchemas.push(breadcrumbSchema(breadcrumbs));
    }

    // Add service schema if service provided
    if (service) {
      allSchemas.push(serviceSchema(service));
    }

    // Remove existing JSON-LD scripts we added
    document.querySelectorAll('script[data-seo="json-ld"]').forEach(s => s.remove());

    // Inject new JSON-LD
    if (allSchemas.length > 0) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo', 'json-ld');
      script.textContent = JSON.stringify(allSchemas.length === 1 ? allSchemas[0] : allSchemas, null, 2);
      document.head.appendChild(script);
    }
  }, [page, schemas, faqs, breadcrumbs, service]);

  // This component doesn't render anything visible
  return null;
}

/**
 * Convenience hook for pages that need to set SEO programmatically
 */
export function useSEO(config: SEOProps) {
  // This is a no-op hook for API consistency
  // Actual work is done in the SEO component
  return config;
}