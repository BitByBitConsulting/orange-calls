import { isbot } from 'isbot'
import { renderToReadableStream } from 'react-dom/server'
import type { EntryContext } from 'react-router'
import { ServerRouter } from 'react-router'

export default async function handleRequest(
	request: Request,
	responseStatusCode: number,
	responseHeaders: Headers,
	routerContext: EntryContext
) {
	responseHeaders.set('Content-Type', 'text/html; charset=utf-8')
	try {
		const body = await renderToReadableStream(
			<ServerRouter context={routerContext} url={request.url} />,
			{
				signal: request.signal,
				onError(error) {
					console.error(error)
					responseStatusCode = 500
				},
			}
		)
		// Crawlers get the finished page instead of a stream
		if (isbot(request.headers.get('user-agent'))) await body.allReady
		return new Response(body, {
			status: responseStatusCode,
			headers: responseHeaders,
		})
	} catch (error) {
		console.error(error)
		return new Response(
			'<!DOCTYPE html>' +
				`<body>
					<p>Something went really wrong. We've been notified and are working on it!</p>
				</body>`,
			{
				status: 500,
				headers: responseHeaders,
			}
		)
	}
}
