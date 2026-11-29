import type { APIRoute } from 'astro';
import { site } from '../config/site';

/**
 * robots.txt is generated at build time so the sitemap URL always matches site.url.
 * Disallowed paths come from site.noindexPaths.
 */
export const GET: APIRoute = () => {
  const disallow = site.noindexPaths.map((path) => `Disallow: ${path}`).join('\n');
  const body = `User-agent: *
Allow: /
${disallow}

Sitemap: ${new URL('sitemap-index.xml', site.url).href}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
