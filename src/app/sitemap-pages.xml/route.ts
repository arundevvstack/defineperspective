import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { BLOGS } from '@/data/blog-data';

export const revalidate = 3600; // Cache for 1 hour

export async function GET() {
  const baseUrl = 'https://defineperspective.in';

  // 1. Static Routes (Main Pages and Categories)
  const staticRoutes = [
    '',
    '/about',
    '/contact',
    '/portfolio',
    '/portfolio/luxury-ai-jewellery-tvc-production',
    '/portfolio/cinematic-ai-commercial-production',
    '/arun-devv',
    '/services',
    '/blog',
    '/video-production',
    '/ai-services',
    '/ai-studios',
    '/ai-video-production-india',
    '/ai-video-production-company-india',
    '/ai-video-production',
    '/ai-video-production-services',
    '/ai-tvc-production',
    '/ai-commercial-production-india',
    '/ai-product-commercials',
    '/ai-fashion-commercials',
    '/ai-food-commercials',
    '/ai-luxury-brand-films',
    '/ai-real-estate-videos',
    '/ai-reel-production',
    '/ai-theatre-ads',
    '/top-ai-tvc-production-india',
    '/ai-ad-film-agency-kerala',
    '/ai-automobile-commercials',
    '/ai-hospitality-ads',
    '/ai-jewellery-commercials',
    '/ai-real-estate-commercials',
    '/ai-startup-commercials',
    '/ai-video-production-bangalore',
    '/ai-video-production-chennai',
    '/ai-video-production-hyderabad',
    '/ai-video-production-kochi',
    '/ai-video-production-mumbai',
    '/ai-video-production-south-india',
    '/ai-video-production-trivandrum',
    '/ai-healthcare-ads',
    '/ai-corporate-video-production',
    '/ai-video-production-delhi',
    '/ai-commercial-production-cost-india',
    '/ai-vs-traditional-commercial-production',
    '/knowledge-center',
  ];

  // 2. Deterministic Bundled App Router Routes (Knowledge Center, Industries, Locations, Blog)
  const discoveredKnowledgeCenterRoutes = [
    '/knowledge-center/ai-image-generation-workflow',
    '/knowledge-center/ai-music-video-production-guide',
    '/knowledge-center/character-consistency-ai-filmmaking',
    '/knowledge-center/cinematic-lighting-ai-filmmaking',
    '/knowledge-center/how-we-created-red-chamber',
  ];
  const discoveredIndustryRoutes = [
    '/industries/automobile',
    '/industries/beauty-cosmetics',
    '/industries/e-commerce',
    '/industries/education',
    '/industries/fashion',
    '/industries/fashion-apparel',
    '/industries/finance-banking',
    '/industries/healthcare',
    '/industries/hospitality',
    '/industries/real-estate',
    '/industries/restaurants',
    '/industries/saas-tech',
  ];
  const discoveredLocationRoutes = [
    '/locations/dubai',
    '/locations/india',
    '/locations/kerala',
    '/locations/kochi',
    '/locations/mumbai',
    '/locations/trivandrum',
  ];
  const discoveredBlogRoutes = BLOGS.map((post) => `/blog/${post.slug}`);
  
  // Merge static routes and automatically discovered routes (removing duplicates)
  const allStaticRoutes = Array.from(new Set([
    ...staticRoutes,
    ...discoveredKnowledgeCenterRoutes,
    ...discoveredIndustryRoutes,
    ...discoveredLocationRoutes,
    ...discoveredBlogRoutes,
  ]));

  // 3. Dynamic Routes from content_pages (excluding unrouted services and legacy redirects)
  const { data: pages } = await supabase
    .from('content_pages')
    .select('slug, updated_at')
    .eq('status', 'published');

  const validPages = (pages || []).filter((page: any) => {
    if (!page?.slug) return false;
    if (page.slug.startsWith('services/')) return false;
    if (page.slug.startsWith('ai-films/')) return false;
    return true;
  });

  // 3b. Published Dynamic CMS Portfolio Projects
  let cmsProjects: any[] = [];
  try {
    const { data: cmsData } = await supabaseAdmin
      .from('portfolio_projects')
      .select('slug, published_at, updated_at')
      .eq('status', 'publicly_published')
      .eq('robots_index', true)
      .eq('in_sitemap', true);
    cmsProjects = cmsData || [];
  } catch (err) {
    console.warn('[sitemap-pages] Failed to query portfolio_projects:', err);
    cmsProjects = [];
  }

  // 4. Entity Nodes (Locations/Industries)
  const { data: entities } = await supabase
    .from('entity_graph')
    .select('entity_name, type')
    .in('type', ['location', 'industry']);

  // Deduplicate all final URLs to ensure zero overlapping entries
  const urlSet = new Map<string, string>();

  allStaticRoutes.forEach((route: string) => {
    urlSet.set(`${baseUrl}${route}`, `
  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${route === '' ? '1.0' : route.split('/').length > 2 ? '0.6' : '0.8'}</priority>
  </url>`);
  });

  validPages.forEach((page: any) => {
    urlSet.set(`${baseUrl}/${page.slug}`, `
  <url>
    <loc>${baseUrl}/${page.slug}</loc>
    <lastmod>${page.updated_at || new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`);
  });

  cmsProjects.forEach((proj: any) => {
    if (!proj?.slug) return;
    const loc = `${baseUrl}/portfolio/${proj.slug}`;
    if (!urlSet.has(loc)) {
      urlSet.set(loc, `
  <url>
    <loc>${loc}</loc>
    <lastmod>${proj.updated_at || proj.published_at || new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
    }
  });

  (entities || []).forEach((entity: any) => {
    const slug = entity.type === 'location' ? `/locations/${entity.entity_name.toLowerCase().replace(/\s+/g, '-')}` : `/industries/${entity.entity_name.toLowerCase().replace(/\s+/g, '-')}`;
    if (!urlSet.has(`${baseUrl}${slug}`)) {
      urlSet.set(`${baseUrl}${slug}`, `
  <url>
    <loc>${baseUrl}${slug}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`);
    }
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Array.from(urlSet.values()).join('')}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=59',
    },
  });
}

