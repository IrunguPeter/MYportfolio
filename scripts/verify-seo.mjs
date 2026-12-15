#!/usr/bin/env node
/**
 * SEO Verification Script
 * Run after deployment to verify key SEO elements are present
 */

import fetch from 'node-fetch';
import { JSDOM } from 'jsdom';

const BASE_URL = process.env.SITE_URL || 'https://www.devstudio.co.ke';
const PAGES = ['/', '/pricing', '/admin', '/404'];

async function fetchPage(path) {
  const url = `${BASE_URL}${path}`;
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; DevStudio-SEO-Check/1.0)',
      },
      redirect: 'manual',
    });
    const html = await response.text();
    return { url, status: response.status, html, headers: response.headers.raw() };
  } catch (error) {
    return { url, status: 'ERROR', error: error.message, html: '', headers: {} };
  }
}

function checkMetaTags(dom, path) {
  const doc = dom.window.document;
  const results = [];

  // Title
  const title = doc.querySelector('title');
  results.push({ check: 'Title tag', pass: !!title?.textContent?.trim(), value: title?.textContent?.trim() });

  // Meta description
  const desc = doc.querySelector('meta[name="description"]');
  results.push({ check: 'Meta description', pass: !!desc?.getAttribute('content')?.trim(), value: desc?.getAttribute('content')?.trim() });

  // Canonical
  const canonical = doc.querySelector('link[rel="canonical"]');
  const expectedCanonical = `${BASE_URL}${path === '/' ? '' : path}`;
  results.push({ check: 'Canonical URL', pass: canonical?.getAttribute('href') === expectedCanonical, value: canonical?.getAttribute('href'), expected: expectedCanonical });

  // OG tags
  const ogTags = ['og:title', 'og:description', 'og:image', 'og:type', 'og:url', 'og:site_name'];
  ogTags.forEach(tag => {
    const el = doc.querySelector(`meta[property="${tag}"]`);
    results.push({ check: `OG ${tag}`, pass: !!el?.getAttribute('content')?.trim(), value: el?.getAttribute('content')?.trim() });
  });

  // Twitter tags
  const twitterTags = ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image'];
  twitterTags.forEach(tag => {
    const el = doc.querySelector(`meta[name="${tag}"]`);
    results.push({ check: `Twitter ${tag}`, pass: !!el?.getAttribute('content')?.trim(), value: el?.getAttribute('content')?.trim() });
  });

  // Robots meta
  const robots = doc.querySelector('meta[name="robots"]');
  const shouldNoindex = path === '/admin' || path === '/404';
  const robotsContent = robots?.getAttribute('content')?.toLowerCase() || '';
  const noindexPresent = robotsContent.includes('noindex');
  results.push({ check: 'Robots meta', pass: shouldNoindex ? noindexPresent : !noindexPresent, value: robotsContent || 'missing', expected: shouldNoindex ? 'noindex' : 'index, follow' });

  // JSON-LD
  const jsonLd = doc.querySelectorAll('script[type="application/ld+json"]');
  results.push({ check: 'JSON-LD schemas', pass: jsonLd.length > 0, value: `${jsonLd.length} script(s) found` });

  // Viewport
  const viewport = doc.querySelector('meta[name="viewport"]');
  results.push({ check: 'Viewport meta', pass: !!viewport?.getAttribute('content')?.includes('width=device-width'), value: viewport?.getAttribute('content') });

  // Lang attribute
  const html = doc.querySelector('html');
  results.push({ check: 'HTML lang', pass: html?.getAttribute('lang') === 'en', value: html?.getAttribute('lang') });

  return results;
}

function checkStructuredData(dom) {
  const doc = dom.window.document;
  const scripts = doc.querySelectorAll('script[type="application/ld+json"]');
  const schemas = [];

  scripts.forEach((script, i) => {
    try {
      const data = JSON.parse(script.textContent);
      if (Array.isArray(data)) {
        data.forEach((item, j) => schemas.push({ index: `${i}.${j}`, type: item['@type'] }));
      } else {
        schemas.push({ index: `${i}`, type: data['@type'] });
      }
    } catch (e) {
      schemas.push({ index: `${i}`, type: 'PARSE_ERROR', error: e.message });
    }
  });

  return schemas;
}

async function checkRobotsTxt() {
  try {
    const response = await fetch(`${BASE_URL}/robots.txt`);
    const text = await response.text();
    return { status: response.status, content: text };
  } catch (e) {
    return { status: 'ERROR', error: e.message };
  }
}

async function checkSitemap() {
  try {
    const response = await fetch(`${BASE_URL}/sitemap.xml`);
    const text = await response.text();
    const urls = (text.match(/<loc>(.*?)<\/loc>/g) || []).map(u => u.replace(/<\/?loc>/g, ''));
    return { status: response.status, urlCount: urls.length, urls };
  } catch (e) {
    return { status: 'ERROR', error: e.message };
  }
}

async function main() {
  console.log(`🔍 Verifying SEO for ${BASE_URL}\n`);

  // Check robots.txt
  console.log('📄 robots.txt:');
  const robots = await checkRobotsTxt();
  if (robots.status === 200) {
    console.log(`  ✅ Status: ${robots.status}`);
    console.log(`  Content:\n${robots.content.split('\n').map(l => `    ${l}`).join('\n')}`);
  } else {
    console.log(`  ❌ Status: ${robots.status} - ${robots.error || 'Failed'}`);
  }

  // Check sitemap.xml
  console.log('\n🗺️ sitemap.xml:');
  const sitemap = await checkSitemap();
  if (sitemap.status === 200) {
    console.log(`  ✅ Status: ${sitemap.status}`);
    console.log(`  URLs found: ${sitemap.urlCount}`);
    sitemap.urls.forEach(u => console.log(`    - ${u}`));
  } else {
    console.log(`  ❌ Status: ${sitemap.status} - ${sitemap.error || 'Failed'}`);
  }

  // Check each page
  for (const path of PAGES) {
    console.log(`\n📄 ${path}:`);
    const page = await fetchPage(path);

    if (page.status === 'ERROR') {
      console.log(`  ❌ Failed to fetch: ${page.error}`);
      continue;
    }

    if (page.status !== 200) {
      console.log(`  ⚠️ Status: ${page.status}`);
    } else {
      console.log(`  ✅ Status: ${page.status}`);
    }

    const dom = new JSDOM(page.html);
    const metaResults = checkMetaTags(dom, path);
    const schemas = checkStructuredData(dom);

    // Meta tags
    metaResults.forEach(r => {
      const icon = r.pass ? '✅' : '❌';
      const val = r.value ? ` → "${r.value.substring(0, 80)}${r.value.length > 80 ? '...' : ''}"` : '';
      const exp = r.expected ? ` (expected: ${r.expected})` : '';
      console.log(`  ${icon} ${r.check}${val}${exp}`);
    });

    // Schemas
    if (schemas.length > 0) {
      console.log('  📋 JSON-LD Schemas:');
      schemas.forEach(s => {
        const icon = s.type === 'PARSE_ERROR' ? '❌' : '✅';
        console.log(`    ${icon} [${s.index}] ${s.type}${s.error ? ` - ${s.error}` : ''}`);
      });
    } else {
      console.log('  ❌ No JSON-LD schemas found');
    }
  }

  console.log('\n✅ Verification complete');
}

main().catch(console.error);