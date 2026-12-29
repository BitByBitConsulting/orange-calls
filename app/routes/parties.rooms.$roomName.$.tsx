import { routePartykitRequest } from 'partyserver'
import type { LoaderFunctionArgs } from 'react-router'
import { appContext } from '~/context'

import { ACCESS_AUTHENTICATED_USER_EMAIL_HEADER } from '~/utils/constants'
import getUsername from '~/utils/getUsername.server'

// handles get requests
export const loader = async ({ request, context }: LoaderFunctionArgs) => {
	const { env, mode } = context.get(appContext)
	const username = await getUsername(request)
	if (username === null)
		throw new Response(null, {
			status: 401,
		})
	if (mode === 'development') {
		// the headers of an incoming request can't be changed in place
		const headers = new Headers(request.headers)
		headers.set(ACCESS_AUTHENTICATED_USER_EMAIL_HEADER, username)
		request = new Request(request, { headers })
	}
	const partyResponse = await routePartykitRequest(request, env)

	return partyResponse || new Response('Not found', { status: 404 })
}
