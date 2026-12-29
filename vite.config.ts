import { cloudflare } from '@cloudflare/vite-plugin'
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { defineConfig, type Rolldown } from 'vite'

const define: Record<string, string> = {}
if (process.env.RELEASE)
	define.__RELEASE__ = JSON.stringify(process.env.RELEASE)
if (process.env.SENTRY_DSN)
	define.__SENTRY_DSN__ = JSON.stringify(process.env.SENTRY_DSN)

/**
 * @mediapipe/selfie_segmentation is a plain script that puts its exports on
 * the global object, but body-segmentation imports them by name. It also
 * claims to have no side effects, so it would be dropped from the bundle.
 */
const selfieSegmentationExports: Rolldown.Plugin = {
	name: 'selfie-segmentation-exports',
	transform: {
		filter: { id: /selfie_segmentation\/selfie_segmentation\.js$/ },
		handler: (code) => ({
			code: `${code}\nexport const { SelfieSegmentation, VERSION } = globalThis`,
			moduleSideEffects: true,
			map: null,
		}),
	},
}

const optimizeDeps = {
	// Find every dependency up front, or the first page load after an install
	// reloads itself a few times
	entries: ['app/entry.client.tsx', 'app/root.tsx', 'app/routes/*.tsx'],
	rolldownOptions: { plugins: [selfieSegmentationExports] },
}

export default defineConfig({
	define,
	plugins: [
		selfieSegmentationExports,
		cloudflare({
			viteEnvironment: { name: 'ssr' },
			// The build is tied to one wrangler config, so choose it here
			// instead of passing `-c` to `wrangler deploy`.
			configPath: process.env.WRANGLER_CONFIG ?? './wrangler.toml',
		}),
		tailwindcss(),
		reactRouter(),
	],
	optimizeDeps,
	environments: { ssr: { optimizeDeps } },
	resolve: {
		alias: {
			'~': path.resolve(import.meta.dirname, './app'),
			schema: path.resolve(import.meta.dirname, './schema.ts'),
		},
	},
	server: { port: 8787, strictPort: true },
	preview: { port: 8787, strictPort: true },
})
