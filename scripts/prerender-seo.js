import fs from 'node:fs'
import path from 'node:path'
import { allRouteMeta, canonicalUrl, notFoundMeta, openGraphType } from '../src/seo.js'

const distDir = path.resolve('dist')
const serverEntryPath = path.resolve('dist-server/entry-server.js')
const templatePath = path.join(distDir, 'index.html')
const template = fs.readFileSync(templatePath, 'utf8')
const { render, takeRenderedPages } = await import(serverEntryPath)
const manifest = JSON.parse(fs.readFileSync(path.join(distDir, '.vite/manifest.json'), 'utf8'))

// CSS files a manifest chunk needs: the chunk itself when it is a stylesheet, its own CSS and
// the CSS of the chunks it statically imports.
const chunkCss = (key, seen = new Set()) => {
  const chunk = manifest[key]
  if (!chunk || seen.has(key)) return []
  seen.add(key)
  return [
    ...(chunk.imports || []).flatMap((importKey) => chunkCss(importKey, seen)),
    ...(chunk.css || []),
    ...(chunk.file.endsWith('.css') ? [chunk.file] : []),
  ]
}

// Route pages are lazy loaded with their stylesheets, so the HTML template only links the global
// CSS. Link the rendered page's CSS too, in the order the client loads it, so the first paint is
// styled and nothing jumps when JavaScript arrives. The client skips stylesheets already linked.
// JavaScript files a manifest chunk needs: its own file and the chunks it statically imports.
const chunkJs = (key, seen = new Set()) => {
  const chunk = manifest[key]
  if (!chunk || seen.has(key)) return []
  seen.add(key)
  return [...(chunk.file.endsWith('.js') ? [chunk.file] : []), ...(chunk.imports || []).flatMap((importKey) => chunkJs(importKey, seen))]
}
const globalJs = new Set(chunkJs('index.html'))

// Also modulepreload the rendered page's own chunk, so the browser fetches it alongside the entry
// script instead of discovering it only after the entry has run.
const pageCssLinks = () => {
  const pages = takeRenderedPages()
  const files = pages.flatMap(({ pageName, styleNames }) => [
    ...styleNames.flatMap((styleName) => chunkCss(`src/styles/${styleName}.css`)),
    ...chunkCss(`src/pages/${pageName}.jsx`),
  ])
  const globalCss = new Set(chunkCss('index.html'))
  const scripts = [...new Set(pages.flatMap(({ pageName }) => chunkJs(`src/pages/${pageName}.jsx`)))].filter((file) => !globalJs.has(file))
  return [
    ...[...new Set(files)].filter((file) => !globalCss.has(file)).map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`),
    ...scripts.map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`),
  ].join('\n    ')
}

const escapeHtml = (value) => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/\"/g, '&quot;')
  .replace(/'/g, '&#39;')

const buildPage = async (pathname, [title, description]) => {
  let html = template
  const renderedApp = await render(pathname)
  // A replacer function, not a string: '$$' in page content (e.g. a schema priceRange) would
  // otherwise collapse to '$', making the HTML differ from the client render (React error 418).
  html = html.replace('<div id="root"></div>', () => `<div id="root">${renderedApp}</div>`)
  const cssLinks = pageCssLinks()
  if (cssLinks) html = html.replace(/(<link rel="stylesheet" crossorigin href="\/assets\/index-[^"]+\.css">)/, `$1\n    ${cssLinks}`)
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`)
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/i, `<meta name="description" content="${escapeHtml(description)}" />`)
  html = html.replace(/<meta\s+property="og:(title|description)"\s+content="[^"]*"\s*\/>/gi, (_, field) => `<meta property="og:${field}" content="${escapeHtml(field === 'title' ? title : description)}" />`)
  if (pathname === '/404') html = html.replace('</head>', '    <meta name="robots" content="noindex,follow" />\n  </head>')
  html = html.replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/i, `<meta property="og:type" content="${openGraphType(pathname)}" />`)
  const canonical = canonicalUrl(pathname)
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i, `<meta property="og:url" content="${canonical}" />`)
  if (/<link\s+rel="canonical"/i.test(html)) {
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i, `<link rel="canonical" href="${canonical}" />`)
  } else {
    html = html.replace('</head>', `    <link rel="canonical" href="${canonical}" />\n  </head>`)
  }
  return html
}

const lastModified = {}
const isoDate = (value) => /^\d{4}-\d{2}-\d{2}/.test(value || '') ? value.slice(0, 10) : null

for (const [pathname, metadata] of Object.entries(allRouteMeta)) {
  const html = await buildPage(pathname, metadata)
  const dates = [...html.matchAll(/"(?:dateModified|datePublished)":"([^"]+)"/g)].map(([, value]) => isoDate(value)).filter(Boolean).sort()
  if (dates.length) lastModified[pathname] = dates.at(-1)
  if (pathname === '/') {
    fs.writeFileSync(templatePath, html, 'utf8')
    continue
  }
  const outputDir = path.join(distDir, pathname.replace(/^\//, ''))
  fs.mkdirSync(outputDir, { recursive: true })
  fs.writeFileSync(path.join(outputDir, 'index.html'), html, 'utf8')
}

console.log(`Prerendered full HTML for ${Object.keys(allRouteMeta).length} routes.`)

fs.writeFileSync(path.join(distDir, '404.html'), await buildPage('/404', notFoundMeta), 'utf8')

// Add <lastmod> to the sitemap for pages whose structured data carries a real publish/modified date.
const sitemapFile = path.join(distDir, 'sitemap.xml')
if (fs.existsSync(sitemapFile)) {
  const sitemap = fs.readFileSync(sitemapFile, 'utf8').replace(/<url><loc>https:\/\/www\.ashwinjames\.com([^<]*)<\/loc><\/url>/g, (match, route) => {
    const date = lastModified[route || '/']
    return date ? `<url><loc>https://www.ashwinjames.com${route}</loc><lastmod>${date}</lastmod></url>` : match
  })
  fs.writeFileSync(sitemapFile, sitemap, 'utf8')
  console.log(`Added lastmod to ${Object.keys(lastModified).length} sitemap URLs.`)
}

// The manifest is only a build input; don't deploy it.
fs.rmSync(path.join(distDir, '.vite'), { recursive: true, force: true })
