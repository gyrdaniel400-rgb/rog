/**
 * German SEO Sitemap Generator
 * 
 * Generates sitemap entries optimized for German search engines
 * with proper hreflang alternates and German-specific URLs
 */

export interface SitemapEntry {
  url: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
  alternates: {
    lang: string;
    href: string;
  }[];
}

const BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://recovery-office.de' 
  : 'https://recovery-office-online.netlify.app';

/**
 * German SEO optimized sitemap entries
 */
export const GERMAN_SITEMAP_ENTRIES: SitemapEntry[] = [
  // Homepage - highest priority
  {
    url: `${BASE_URL}/`,
    lastmod: new Date().toISOString(),
    changefreq: 'weekly',
    priority: 1.0,
    alternates: [
      { lang: 'en', href: `${BASE_URL}/` },
      { lang: 'de', href: `${BASE_URL}/de/` },
      { lang: 'x-default', href: `${BASE_URL}/` }
    ]
  },

  // Services - high priority for conversions
  {
    url: `${BASE_URL}/services`,
    lastmod: new Date().toISOString(),
    changefreq: 'weekly',
    priority: 0.9,
    alternates: [
      { lang: 'en', href: `${BASE_URL}/services` },
      { lang: 'de', href: `${BASE_URL}/de/services` },
      { lang: 'x-default', href: `${BASE_URL}/services` }
    ]
  },

  // Specific service pages - high commercial value
  {
    url: `${BASE_URL}/services/cryptocurrency-recovery`,
    lastmod: new Date().toISOString(),
    changefreq: 'weekly',
    priority: 0.8,
    alternates: [
      { lang: 'en', href: `${BASE_URL}/services/cryptocurrency-recovery` },
      { lang: 'de', href: `${BASE_URL}/de/services/cryptocurrency-recovery` },
      { lang: 'x-default', href: `${BASE_URL}/services/cryptocurrency-recovery` }
    ]
  },

  {
    url: `${BASE_URL}/services/investment-fraud-recovery`,
    lastmod: new Date().toISOString(),
    changefreq: 'weekly',
    priority: 0.8,
    alternates: [
      { lang: 'en', href: `${BASE_URL}/services/investment-fraud-recovery` },
      { lang: 'de', href: `${BASE_URL}/de/services/investment-fraud-recovery` },
      { lang: 'x-default', href: `${BASE_URL}/services/investment-fraud-recovery` }
    ]
  },

  // Contact page - important for local SEO
  {
    url: `${BASE_URL}/contact`,
    lastmod: new Date().toISOString(),
    changefreq: 'monthly',
    priority: 0.8,
    alternates: [
      { lang: 'en', href: `${BASE_URL}/contact` },
      { lang: 'de', href: `${BASE_URL}/de/contact` },
      { lang: 'x-default', href: `${BASE_URL}/contact` }
    ]
  },

  // About page - E-A-T signals
  {
    url: `${BASE_URL}/about`,
    lastmod: new Date().toISOString(),
    changefreq: 'monthly',
    priority: 0.7,
    alternates: [
      { lang: 'en', href: `${BASE_URL}/about` },
      { lang: 'de', href: `${BASE_URL}/de/about` },
      { lang: 'x-default', href: `${BASE_URL}/about` }
    ]
  },

  // German legal pages - mandatory for German market
  {
    url: `${BASE_URL}/de/impressum`,
    lastmod: new Date().toISOString(),
    changefreq: 'yearly',
    priority: 0.3,
    alternates: [
      { lang: 'de', href: `${BASE_URL}/de/impressum` }
    ]
  },

  {
    url: `${BASE_URL}/de/agb`,
    lastmod: new Date().toISOString(),
    changefreq: 'yearly',
    priority: 0.3,
    alternates: [
      { lang: 'de', href: `${BASE_URL}/de/agb` }
    ]
  },

  {
    url: `${BASE_URL}/de/datenschutz`,
    lastmod: new Date().toISOString(),
    changefreq: 'yearly',
    priority: 0.3,
    alternates: [
      { lang: 'de', href: `${BASE_URL}/de/datenschutz` }
    ]
  },

  // Booking page - high conversion value
  {
    url: `${BASE_URL}/booking`,
    lastmod: new Date().toISOString(),
    changefreq: 'weekly',
    priority: 0.9,
    alternates: [
      { lang: 'en', href: `${BASE_URL}/booking` },
      { lang: 'de', href: `${BASE_URL}/de/booking` },
      { lang: 'x-default', href: `${BASE_URL}/booking` }
    ]
  }
];

/**
 * Generate XML sitemap content for German SEO
 */
export const generateGermanSitemap = (): string => {
  const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>';
  const sitemapOpen = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">';
  const sitemapClose = '</urlset>';
  
  const urls = GERMAN_SITEMAP_ENTRIES.map(entry => {
    const alternateLinks = entry.alternates
      .map(alt => `    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${alt.href}" />`)
      .join('\n');
    
    return `  <url>
    <loc>${entry.url}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
${alternateLinks}
  </url>`;
  }).join('\n');
  
  return `${xmlHeader}
${sitemapOpen}
${urls}
${sitemapClose}`;
};

/**
 * Generate robots.txt content for German SEO
 */
export const generateGermanRobots = (): string => {
  return `# Robots.txt for Recovery Office Deutschland
# Optimized for German search engines

User-agent: *
Allow: /

# German sitemap
Sitemap: ${BASE_URL}/sitemap.xml

# Crawl-delay for respectful crawling
Crawl-delay: 1

# Allow access to important assets
Allow: /static/
Allow: /assets/
Allow: *.css
Allow: *.js
Allow: *.png
Allow: *.jpg
Allow: *.jpeg
Allow: *.gif
Allow: *.svg

# Prevent crawling of admin/private areas
Disallow: /admin/
Disallow: /private/
Disallow: /api/
Disallow: /_next/
Disallow: /node_modules/

# German-specific search engines
User-agent: GoogleBot
Allow: /

User-agent: BingBot
Allow: /

User-agent: YandexBot
Allow: /

User-agent: DuckDuckBot
Allow: /`;
};

export default GERMAN_SITEMAP_ENTRIES;
