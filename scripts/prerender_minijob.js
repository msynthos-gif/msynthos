/**
 * Production Static Prerenderer for Msynthos
 * Prerenders all routes listed in sitemap.xml into dedicated HTML files with unique
 * self-referencing canonical tags, titles, descriptions, and structured data.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const BASE_URL = 'https://msynthos.online';

function getArticles() {
  const articlesPath = path.resolve(ROOT_DIR, 'src', 'data', 'german_blog_posts.json');
  if (fs.existsSync(articlesPath)) {
    try {
      return JSON.parse(fs.readFileSync(articlesPath, 'utf-8'));
    } catch (e) {
      console.warn('[Prerender] Could not parse german_blog_posts.json:', e.message);
    }
  }
  return [];
}

const STATIC_METADATA = {
  '/': {
    lang: 'en',
    title: 'Msynthos | Full-Service Digital Agency & Tech Solutions',
    description: 'Msynthos is a premier full-service digital agency delivering custom website development, web applications, autonomous AI agents, graphic design, AI/3D ad making, and social media marketing.',
    ogTitle: 'Msynthos | Full-Service Digital Agency & Tech Solutions',
    ogDescription: 'Building Digital Solutions for a Smarter World. Full-service digital agency powering custom web systems, autonomous AI agents, creative media, 3D commercial ads, and digital marketing.',
    ogImage: 'https://msynthos.online/logo.jpeg',
    ogType: 'website'
  },
  '/de/minijob-rechner': {
    lang: 'de',
    title: 'Minijob-Rechner 2026: Brutto-Netto & Abgaben (603 €)',
    description: 'Kostenloser Minijob-Rechner 2026 für Arbeitnehmer & Arbeitgeber. Exakte Berechnung der 603-Euro-Grenze, 13,90 € Mindestlohn, Abgaben und Netto-Auszahlung.',
    ogTitle: 'Minijob-Rechner 2026: Brutto-Netto & Abgaben (603 €)',
    ogDescription: 'Berechnen Sie Netto-Auszahlung, Rentenversicherungsanteil und Arbeitgeberabgaben nach der neuen 603-Euro-Grenze 2026.',
    ogImage: 'https://msynthos.online/minijob-logo.webp',
    ogType: 'website'
  },
  '/services': {
    lang: 'en',
    title: 'Our Services | Full-Service Digital Agency - Msynthos',
    description: 'Explore professional digital services by Msynthos: Custom Website Development, Web Applications, AI Agent Systems, Graphic Design, 3D Commercials, and Digital Marketing.',
    ogTitle: 'Our Services | Full-Service Digital Agency - Msynthos',
    ogDescription: 'Explore professional digital services by Msynthos: Custom Website Development, Web Applications, AI Agent Systems, Graphic Design, 3D Commercials, and Digital Marketing.',
    ogImage: 'https://msynthos.online/logo.jpeg',
    ogType: 'website'
  },
  '/courses': {
    lang: 'en',
    title: 'Skills Academy & Courses | Practical Tech Training - Msynthos',
    description: 'Master modern tech skills: AI Agents, Full-Stack Web Development, 3D Commercials, and Digital Marketing with hands-on practical courses by Msynthos.',
    ogTitle: 'Skills Academy & Courses | Practical Tech Training - Msynthos',
    ogDescription: 'Master modern tech skills: AI Agents, Full-Stack Web Development, 3D Commercials, and Digital Marketing with hands-on practical courses by Msynthos.',
    ogImage: 'https://msynthos.online/logo.jpeg',
    ogType: 'website'
  },
  '/about': {
    lang: 'en',
    title: 'About Us | Full-Service Digital Agency - Msynthos',
    description: 'Learn about Msynthos: Our mission, engineering excellence, creative capabilities, and how we build digital solutions for a smarter world.',
    ogTitle: 'About Us | Full-Service Digital Agency - Msynthos',
    ogDescription: 'Learn about Msynthos: Our mission, engineering excellence, creative capabilities, and how we build digital solutions for a smarter world.',
    ogImage: 'https://msynthos.online/logo.jpeg',
    ogType: 'website'
  },
  '/contact': {
    lang: 'en',
    title: 'Contact Us | Msynthos Digital Agency',
    description: 'Get in touch with Msynthos for web engineering, AI automation, and digital agency services. Request a consultation or project quote.',
    ogTitle: 'Contact Us | Msynthos Digital Agency',
    ogDescription: 'Get in touch with Msynthos for web engineering, AI automation, and digital agency services. Request a consultation or project quote.',
    ogImage: 'https://msynthos.online/logo.jpeg',
    ogType: 'website'
  },
  '/privacy-policy': {
    lang: 'en',
    title: 'Privacy Policy | Msynthos',
    description: 'Privacy Policy for Msynthos. Detailed information on GDPR compliance, Google AdSense cookies, client-side data privacy, and user rights.',
    ogTitle: 'Privacy Policy | Msynthos',
    ogDescription: 'Privacy Policy for Msynthos. Detailed information on GDPR compliance, Google AdSense cookies, client-side data privacy, and user rights.',
    ogImage: 'https://msynthos.online/logo.jpeg',
    ogType: 'website'
  },
  '/terms': {
    lang: 'en',
    title: 'Terms of Service | Msynthos',
    description: 'Terms of Service for Msynthos digital services, software products, and free online calculation tools.',
    ogTitle: 'Terms of Service | Msynthos',
    ogDescription: 'Terms of Service for Msynthos digital services, software products, and free online calculation tools.',
    ogImage: 'https://msynthos.online/logo.jpeg',
    ogType: 'website'
  },
  '/impressum': {
    lang: 'de',
    title: 'Impressum / Legal Notice | Msynthos',
    description: 'Angaben gemäß § 5 TMG und § 18 MStV für Msynthos. Kontaktdaten, Vertretungsberechtigte und rechtliche Hinweise.',
    ogTitle: 'Impressum / Legal Notice | Msynthos',
    ogDescription: 'Angaben gemäß § 5 TMG und § 18 MStV für Msynthos. Kontaktdaten, Vertretungsberechtigte und rechtliche Hinweise.',
    ogImage: 'https://msynthos.online/logo.jpeg',
    ogType: 'website'
  }
};

function buildPrerenderMeta(routePath, articles) {
  // 1. Static base route
  if (STATIC_METADATA[routePath]) {
    const meta = { ...STATIC_METADATA[routePath] };
    meta.canonical = routePath === '/' ? `${BASE_URL}/` : `${BASE_URL}${routePath}`;

    if (routePath === '/de/minijob-rechner') {
      const dynamicFaqs = articles.flatMap(post =>
        (post.faqs || []).map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": typeof faq.answer === 'string' ? faq.answer : ''
          }
        }))
      );

      meta.structuredData = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebApplication",
            "name": "Minijob-Rechner 2026",
            "url": "https://msynthos.online/de/minijob-rechner",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "All",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR"
            }
          },
          {
            "@type": "ItemList",
            "name": "Minijob 2026 Fachratgeber & Gesetzesleitfäden",
            "numberOfItems": articles.length,
            "itemListElement": articles.map((art, idx) => ({
              "@type": "ListItem",
              "position": idx + 1,
              "name": art.title,
              "url": `https://msynthos.online/ratgeber/${art.slug}`
            }))
          },
          {
            "@type": "FAQPage",
            "mainEntity": dynamicFaqs
          }
        ]
      };
    }

    return meta;
  }

  // 2. Article route: /de/minijob-rechner/:slug or /ratgeber/:slug
  let slug = '';
  if (routePath.startsWith('/de/minijob-rechner/')) {
    slug = routePath.replace('/de/minijob-rechner/', '');
  } else if (routePath.startsWith('/ratgeber/')) {
    slug = routePath.replace('/ratgeber/', '');
  }

  const article = articles.find(a => a.slug === slug);
  const articleTitle = article?.title || slug.replace(/-/g, ' ');
  const articleExcerpt = article?.excerpt || 'Aktuelle gesetzliche Regelungen und Abgabenberechnung für Minijobs 2026.';

  const articleFaqs = (article?.faqs || []).map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": typeof faq.answer === 'string' ? faq.answer : ''
    }
  }));

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${BASE_URL}${routePath}#article`,
        "headline": articleTitle,
        "description": articleExcerpt,
        "url": `${BASE_URL}${routePath}`,
        "datePublished": article?.createdAt || '2026-01-01T00:00:00Z',
        "dateModified": article?.createdAt || '2026-01-01T00:00:00Z',
        "image": "https://msynthos.online/minijob-logo.webp",
        "publisher": {
          "@type": "Organization",
          "name": "Msynthos",
          "url": "https://msynthos.online/",
          "logo": {
            "@type": "ImageObject",
            "url": "https://msynthos.online/logo.jpeg"
          }
        }
      },
      ...(articleFaqs.length > 0 ? [{
        "@type": "FAQPage",
        "mainEntity": articleFaqs
      }] : [])
    ]
  };

  return {
    lang: 'de',
    title: `${articleTitle} | Minijob-Rechner 2026`,
    description: articleExcerpt,
    canonical: `${BASE_URL}${routePath}`,
    ogTitle: articleTitle,
    ogDescription: articleExcerpt,
    ogImage: 'https://msynthos.online/minijob-logo.webp',
    ogType: 'article',
    structuredData
  };
}

function transformHtmlForRoute(sourceHtml, meta) {
  let html = sourceHtml;

  // 1. Language attribute
  html = html.replace(/<html lang="[^"]*"/i, `<html lang="${meta.lang || 'en'}"`);

  // 2. Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${meta.title}</title>`);

  // 3. Remove all existing canonical links to guarantee strictly ONE
  html = html.replace(/<link rel="canonical"[^>]*\/?>\s*/gi, '');

  // 4. Remove all existing descriptions
  html = html.replace(/<meta name="description"[^>]*\/?>\s*/gi, '');

  // 5. Remove any pre-existing Open Graph & Twitter tags to replace cleanly
  html = html.replace(/<meta property="og:[^"]*" content="[^"]*"\s*\/?>\s*/gi, '');
  html = html.replace(/<meta name="twitter:[^"]*" content="[^"]*"\s*\/?>\s*/gi, '');

  // 6. Build clean meta block
  const metaTags = [
    `    <meta name="description" content="${meta.description}" />`,
    `    <link rel="canonical" href="${meta.canonical}" />`,
    `    <meta property="og:type" content="${meta.ogType || 'website'}" />`,
    `    <meta property="og:site_name" content="${meta.lang === 'de' ? 'Msynthos Minijob-Portal' : 'Msynthos'}" />`,
    `    <meta property="og:url" content="${meta.canonical}" />`,
    `    <meta property="og:title" content="${meta.ogTitle || meta.title}" />`,
    `    <meta property="og:description" content="${meta.ogDescription || meta.description}" />`,
    `    <meta property="og:image" content="${meta.ogImage || 'https://msynthos.online/logo.jpeg'}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:url" content="${meta.canonical}" />`,
    `    <meta name="twitter:title" content="${meta.ogTitle || meta.title}" />`,
    `    <meta name="twitter:description" content="${meta.ogDescription || meta.description}" />`,
    `    <meta name="twitter:image" content="${meta.ogImage || 'https://msynthos.online/logo.jpeg'}" />`
  ].join('\n');

  // 7. Structured Data handling
  if (meta.structuredData) {
    // Remove root organization schema for dedicated tool/article pages
    html = html.replace(/<!-- JSON-LD Structured Data[\s\S]*?<\/script>/i, '');
    const schemaScript = `    <script type="application/ld+json">\n${JSON.stringify(meta.structuredData, null, 2)}\n    </script>`;
    html = html.replace('</head>', `${metaTags}\n${schemaScript}\n  </head>`);
  } else {
    html = html.replace('</head>', `${metaTags}\n  </head>`);
  }

  return html;
}

function writePrerenderedFiles(routePath, htmlContent) {
  const cleanPath = routePath.endsWith('/') && routePath.length > 1 ? routePath.slice(0, -1) : routePath;

  const targetDirs = [
    path.resolve(ROOT_DIR, 'public'),
    ...(fs.existsSync(path.resolve(ROOT_DIR, 'dist')) ? [path.resolve(ROOT_DIR, 'dist')] : [])
  ];

  for (const baseDir of targetDirs) {
    if (cleanPath === '/' || cleanPath === '') {
      // Root index
      fs.writeFileSync(path.resolve(baseDir, 'index.html'), htmlContent, 'utf-8');
      continue;
    }

    // Relative segments without leading slash, e.g. "de/minijob-rechner/slug"
    const relPath = cleanPath.startsWith('/') ? cleanPath.slice(1) : cleanPath;

    // 1. Directory-based: e.g. dist/de/minijob-rechner/slug/index.html
    const dirPath = path.resolve(baseDir, relPath);
    fs.mkdirSync(dirPath, { recursive: true });
    fs.writeFileSync(path.resolve(dirPath, 'index.html'), htmlContent, 'utf-8');

    // 2. Flat file: e.g. dist/de/minijob-rechner/slug.html (or dist/de/minijob-rechner.html)
    const flatFileDir = path.dirname(path.resolve(baseDir, `${relPath}.html`));
    fs.mkdirSync(flatFileDir, { recursive: true });
    fs.writeFileSync(path.resolve(baseDir, `${relPath}.html`), htmlContent, 'utf-8');
  }
}

function getRoutesFromSitemap() {
  const sitemapPath = path.resolve(ROOT_DIR, 'public', 'sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    const xml = fs.readFileSync(sitemapPath, 'utf-8');
    const matches = xml.match(/<loc>(.*?)<\/loc>/g);
    if (matches) {
      return matches.map(m => m.replace(/<\/?loc>/g, '').trim());
    }
  }
  return [];
}

function run() {
  console.log('[Prerender] Starting static HTML prerender for all routes...');
  const distHtmlPath = path.resolve(ROOT_DIR, 'dist', 'index.html');
  const srcHtmlPath = path.resolve(ROOT_DIR, 'index.html');

  const baseHtml = fs.existsSync(distHtmlPath)
    ? fs.readFileSync(distHtmlPath, 'utf-8')
    : fs.readFileSync(srcHtmlPath, 'utf-8');

  const articles = getArticles();
  console.log(`[Prerender] Loaded ${articles.length} articles from german_blog_posts.json`);

  const sitemapUrls = getRoutesFromSitemap();
  console.log(`[Prerender] Found ${sitemapUrls.length} total URLs in sitemap.xml`);

  let count = 0;
  for (const fullUrl of sitemapUrls) {
    let routePath = fullUrl.replace(BASE_URL, '');
    if (!routePath || routePath === '') routePath = '/';

    const meta = buildPrerenderMeta(routePath, articles);
    const prerenderedHtml = transformHtmlForRoute(baseHtml, meta);
    writePrerenderedFiles(routePath, prerenderedHtml);
    count++;
  }

  console.log(`[Prerender] Successfully generated static HTML files for ${count} routes!`);

  // Ensure public/_redirects and dist/_redirects have explicit XML passthrough & SPA fallback
  const redirectsContent = `/sitemap.xml    /sitemap.xml    200\n/robots.txt     /robots.txt     200\n/*              /index.html     200\n`;
  fs.writeFileSync(path.resolve(ROOT_DIR, 'public', '_redirects'), redirectsContent, 'utf-8');
  if (fs.existsSync(path.resolve(ROOT_DIR, 'dist'))) {
    fs.writeFileSync(path.resolve(ROOT_DIR, 'dist', '_redirects'), redirectsContent, 'utf-8');
  }
  console.log('[Prerender] Verified and updated _redirects rules');
}

run();
