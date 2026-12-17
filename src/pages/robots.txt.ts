import { siteConfig } from '../config/site';

export function GET() {
	const sitemap = new URL('/sitemap-index.xml', siteConfig.siteUrl).href;
	const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
}
