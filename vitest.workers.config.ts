import { cloudflareTest } from '@cloudflare/vitest-pool-workers'
import * as path from 'path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
	plugins: [
		cloudflareTest({
			wrangler: { configPath: './wrangler.toml' },
		}),
	],
	resolve: {
		alias: {
			'~': path.resolve(__dirname, './app'),
		},
	},
})
