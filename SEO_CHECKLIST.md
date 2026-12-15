# DevStudio SEO Implementation Checklist

## ✅ Completed (Phase 1: Technical Foundation)

- [x] **robots.txt** - Created at `/client/public/robots.txt`, blocks `/admin/`, references sitemap
- [x] **sitemap.xml** - Auto-generated at build time via `scripts/generate-sitemap.mjs`
- [x] **Canonical URLs** - Added via SEO component on each page
- [x] **Per-page meta tags** - Implemented via `SEO` component (client-side)
- [x] **Custom 404 page** - Created at `/client/src/pages/NotFound.tsx` with search fallback
- [x] **Admin noindex** - Admin page sets `robots: noindex, nofollow`

## 🔄 In Progress / Next Steps

### Phase 2: Structured Data (JSON-LD) - Partially Done
The SEO component injects these schemas client-side. For maximum SEO benefit, these should be rendered server-side or at build time.

- [x] **Organization schema** - Injected on homepage
- [x] **WebSite schema** (with SearchAction) - Injected on homepage
- [x] **LocalBusiness schema** - Injected on homepage (Nairobi location)
- [x] **FAQPage schema** - Home & Pricing pages
- [x] **BreadcrumbList schema** - Home & Pricing pages
- [ ] **Service schema** - For each package (Launch Lite, Launch, Sell, Scale)
- [ ] **Product schema** - Alternative for packages with offers
- [ ] **Article schema** - For future blog posts
- [ ] **AggregateRating schema** - When you have client reviews

### Phase 3: Content Expansion (High Priority)

| New Page | Target Keywords | Schema Type | Status |
|----------|----------------|-------------|--------|
| `/services/web-design` | "web design Nairobi", "website design Kenya" | Service | 📋 Planned |
| `/services/ecommerce` | "ecommerce website Kenya", "M-Pesa integration" | Service + Product | 📋 Planned |
| `/services/web-apps` | "custom web app Kenya", "web application development Nairobi" | Service | 📋 Planned |
| `/portfolio` | "web developer portfolio Nairobi", "website examples Kenya" | ItemList + CreativeWork | 📋 Planned |
| `/blog` | "how to choose web developer Kenya", "website cost Kenya" | BlogPosting | 📋 Planned |
| `/contact` | "contact web developer Nairobi" | ContactPage + LocalBusiness | 📋 Planned |
| `/faq` | "website pricing Kenya FAQ" | FAQPage | 📋 Planned |

### Phase 4: Local SEO (Critical for Kenya)

- [ ] **Google Business Profile** - Claim "DevStudio Nairobi" at business.google.com
- [ ] **NAP Consistency** - Verify Name/Address/Phone match across:
  - Website footer
  - Google Business Profile
  - LinkedIn company page
  - Kenya Business Directory (yellowpageskenya.com)
  - Biashara.co.ke
  - Pigiame.co.ke business listings
- [ ] **Local Keywords** - Already present in content ("Nairobi", "Kenya", "KSh")
- [ ] **Reviews** - Request reviews from past clients on Google Business Profile
- [ ] **Local Directories** - Submit to Kenyan business directories

### Phase 5: Performance & Monitoring

- [ ] **Core Web Vitals** - Add `web-vitals` library + Vercel Analytics
- [ ] **Image Optimization** - Convert hero images to WebP, add responsive images
- [ ] **Search Console** - Add property, submit sitemap, monitor indexing
- [ ] **GA4** - Set up GA4 with enhanced measurement
- [ ] **Search Console ↔ GA4 Link** - Connect for search query data
- [ ] **Page Speed** - Target LCP < 2.5s, INP < 200ms, CLS < 0.1

## 📝 Content Optimization Opportunities

### Homepage (`/`)
- Current: Good keyword density for "web developer Nairobi", "website Kenya"
- Add: More explicit "web design services Nairobi" in H2s
- Add: Client testimonials with review schema
- Add: Trust signals (client logos, case study metrics)

### Pricing (`/pricing`)
- Current: Excellent comparison table with proper semantics
- Add: FAQ schema (✅ done)
- Add: Service/Product schema for each package
- Consider: Adding "Starting from" price in schema

### Missing High-Value Pages
1. **Service detail pages** - Each package deserves its own page for long-tail keywords
2. **Case studies/Portfolio** - Real client work replaces concept projects
3. **Blog/Resources** - "How much does a website cost in Kenya?", "M-Pesa integration guide"
4. **Contact page** - With embedded Google Map + local schema

## 🛠 Technical Debt

### Build-time Meta Tags (Recommended)
Current implementation uses client-side JavaScript to update meta tags. For optimal SEO:
- **Option A**: Migrate to Next.js (SSR/SSG)
- **Option B**: Use Vite plugin `vite-plugin-html` to inject meta tags at build time
- **Option C**: Use `prerender-spa-plugin` for static generation

### Image Optimization
- Hero image: Convert to WebP/AVIF, add `<picture>` with fallbacks
- Project visuals: Currently CSS-only (good!), but consider real screenshots
- Add `loading="lazy"` to below-fold images

### Internal Linking
- Add contextual links from homepage to service pages (when created)
- Add breadcrumb navigation on all pages
- Link from blog posts to relevant service pages

## 📊 Keyword Tracking Targets

| Keyword | Current Position | Target | Page |
|---------|-----------------|--------|------|
| web developer Nairobi | — | Top 10 | Home |
| website design Kenya | — | Top 10 | Home |
| web design services Nairobi | — | Top 20 | Services (new) |
| ecommerce website Kenya | — | Top 20 | Ecommerce (new) |
| M-Pesa integration website | — | Top 10 | Ecommerce (new) |
| website cost Kenya | — | Top 10 | Pricing / Blog |
| freelance web developer Kenya | — | Top 10 | Home |
| small business website Kenya | — | Top 20 | Home |

## 🚀 Quick Wins (Do This Week)

1. **Submit to Google Search Console** - Add property, verify ownership, submit sitemap.xml
2. **Claim Google Business Profile** - "DevStudio" in Nairobi, add photos, hours, services
3. **Add real client work** - Replace concept projects with actual case studies
4. **Request 3-5 client reviews** - On Google Business Profile
5. **Submit to Kenya directories** - Yellow Pages KE, Biashara, Pigiame
6. **Set up GA4 + Search Console linking**
7. **Add `web-vitals` monitoring** - Track real-user Core Web Vitals

## 📈 Monthly SEO Tasks

- [ ] Publish 1 blog post targeting a long-tail keyword
- [ ] Update Google Business Profile with new photo/post
- [ ] Check Search Console for indexing errors
- [ ] Monitor Core Web Vitals in Vercel/GA4
- [ ] Request review from completed project client
- [ ] Update sitemap.xml with new pages
- [ ] Check for broken links (use Screaming Frog or similar)

## 🔗 Useful Resources

- [Google Search Console](https://search.google.com/search-console)
- [Google Business Profile](https://business.google.com/)
- [Schema.org Validator](https://validator.schema.org/)
- [Rich Results Test](https://search.google.com/test/rich-results)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Kenya Business Directory](https://www.yellowpageskenya.com/)
- [Biashara.co.ke](https://biashara.co.ke/)

---

**Last Updated**: 2026-12-15
**Next Review**: 2027-01-15