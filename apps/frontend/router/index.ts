import { env } from 'cloudflare:workers'
import { Elysia } from 'elysia'

import page from '../controllers/page'

const router = new Elysia({ name: 'lisergia.router' })
  .get('/', ({ request }) => page(undefined, request))
  // The Studio's files are static assets. Its client-side routes all open the same page.
  .get('/studio/*', ({ request }) => env.ASSETS.fetch(new URL('/studio/', request.url)))
  .get('/:slug', ({ params, request }) => page(params.slug, request))

export { router }
