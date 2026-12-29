import {
	index,
	layout,
	route,
	type RouteConfig,
} from '@react-router/dev/routes'

export default [
	index('routes/_index.tsx'),
	route('new', 'routes/new.tsx'),
	route('set-username', 'routes/set-username.tsx'),
	route('call-quality-feedback', 'routes/call-quality-feedback.tsx'),
	route('site.webmanifest', 'routes/[site.webmanifest].tsx'),
	route('api/bugReport', 'routes/api.bugReport.tsx'),
	route('api/deadTrack', 'routes/api.deadTrack.tsx'),
	route('api/debugInfo', 'routes/api.debugInfo.tsx'),
	route('api/reportRefresh', 'routes/api.reportRefresh.tsx'),
	route('parties/rooms/:roomName/*', 'routes/parties.rooms.$roomName.$.tsx'),
	route('partytracks/*', 'routes/partytracks.$.tsx'),
	layout('routes/_room.tsx', [
		route(':roomName', 'routes/_room.$roomName._index.tsx', { index: true }),
		route(':roomName/room', 'routes/_room.$roomName.room.tsx'),
	]),
] satisfies RouteConfig
