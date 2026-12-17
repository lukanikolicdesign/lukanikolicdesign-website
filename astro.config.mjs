// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { siteConfig } from './src/config/site.ts';

const usingFallbackSiteUrl =
	!process.env.SITE_URL &&
	!process.env.PUBLIC_SITE_URL &&
	siteConfig.siteUrl === 'https://lukanikolicdesign.com';

if (usingFallbackSiteUrl) {
	console.warn(
		'[luka-portfolio] Using the default site URL for SEO metadata. Set SITE_URL or PUBLIC_SITE_URL if your production domain is different.'
	);
}

// https://astro.build/config
export default defineConfig({
	site: siteConfig.siteUrl,
	integrations: [
		mdx(),
		sitemap({
			// The portfolio pages are static HTML in public/, so list them for the sitemap.
			customPages: ['/', '/resume.html', '/work/recon.html', '/work/casper.html', '/work/primestyle.html', '/work/mv-agusta.html', '/work/reorder.html', '/work/returns.html'].map((p) => new URL(p, siteConfig.siteUrl).href),
			filter(page) {
				const pathname = new URL(page).pathname;
				return !['/cookies/', '/privacy/', '/terms/'].includes(pathname);
			},
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
