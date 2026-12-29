import { routePartyTracksRequest } from 'partytracks/server'
import type { LoaderFunctionArgs } from 'react-router'
import { appContext } from '~/context'

const proxy = async ({ request, context }: LoaderFunctionArgs) => {
	const { env } = context.get(appContext)
	return routePartyTracksRequest({
		appId: env.CALLS_APP_ID,
		token: env.CALLS_APP_SECRET,
		realtimeApiBaseUrl: env.CALLS_API_URL,
		request,
	})
}

export const loader = proxy
export const action = proxy
