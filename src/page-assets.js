// Records which lazily loaded route pages (and their stylesheets) were rendered on the server.
// scripts/prerender-seo.js reads this after each render to link that route's CSS in its HTML.
const renderedPages = new Map()

export function recordRenderedPage(pageName, styleNames) {
  if (import.meta.env.SSR) renderedPages.set(pageName, styleNames)
}

export function takeRenderedPages() {
  const pages = [...renderedPages].map(([pageName, styleNames]) => ({ pageName, styleNames }))
  renderedPages.clear()
  return pages
}
