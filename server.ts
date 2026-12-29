import { createRequestHandler, RouterContextProvider } from 'react-router'
import { appContext } from '~/context'
import type { Env } from '~/types/Env'
import { mode } from '~/utils/mode'
import { queue } from './app/queue'

export { ChatRoom } from './app/durableObjects/ChatRoom.server'
export { queue } from './app/queue'

const requestHandler = createRequestHandler(
	() => import('virtual:react-router/server-build'),
	mode
)

// Files in ./public and the client build are served by Workers static assets
// before a request gets here.
export default {
	async fetch(request: Request, env: Env) {
		const context = new RouterContextProvider()
		context.set(appContext, { env, mode })
		return requestHandler(request, context)
	},
	queue,
}
