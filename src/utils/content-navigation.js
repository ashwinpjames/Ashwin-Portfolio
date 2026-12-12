import { allRouteMeta, canonicalUrl, normalizePath } from '../seo.js'

const sectionLabels = { '/blog': 'Insights', '/services': 'Services', '/resources': 'Resources', '/case-studies': 'Frameworks' }

export function breadcrumbsFor(pathname) {
  const route = normalizePath(pathname)
  if (route === '/' || !allRouteMeta[route]) return []
  const crumbs = [{ path: '/', label: 'Home' }]
  const parent = `/${route.split('/')[1]}`
  if (parent !== route && sectionLabels[parent]) crumbs.push({ path: parent, label: sectionLabels[parent] })
  crumbs.push({ path: route, label: sectionLabels[route] || allRouteMeta[route][0].replace(/ \| Ashwin James$/, '') })
  return crumbs
}

export function breadcrumbSchema(crumbs) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(({ path, label }, index) => ({ '@type': 'ListItem', position: index + 1, name: label, item: canonicalUrl(path) })),
  }
}

// Curated destination sets connect a reader's problem with an existing service.
// Keep these bounded and filter against the real route registry, not guessed URLs.
const curated = {
  '/services/meta-ads': ['/blog/meta-ads-cost-uae', '/blog/meta-ads-audit-checklist-uae', '/blog/improve-lead-quality-connection-rates'],
  '/services/google-ads': ['/blog/google-ads-cost-dubai', '/blog/performance-max-lead-generation', '/blog/google-ads-search-terms-audit'],
  '/services/cro': ['/blog/landing-page-optimisation-lead-generation', '/blog/lead-form-optimisation', '/blog/google-ads-clicks-not-turning-into-leads'],
  '/services/lead-generation': ['/blog/real-estate-lead-generation-dubai', '/blog/immigration-consultant-lead-generation-uae', '/blog/clinic-lead-generation-dubai'],
  '/services/hubspot-crm-integration': ['/blog/crm-lead-tracking-paid-ads', '/blog/crm-data-for-paid-ads', '/blog/customer-acquisition-cost-vs-cpl'],
  '/services/performance-marketing-services': ['/blog/performance-marketing-cost-dubai', '/blog/performance-marketing-services-checklist', '/blog/best-performance-marketing-specialist'],
}
// Each group leads with its service page, then rotates through a wider pool of
// articles so that every post receives contextual links, not just the first few.
const groups = {
  meta: ['/services/meta-ads', '/blog/cpm-explained', '/blog/meta-ads-campaign-structure', '/blog/improve-lead-quality-connection-rates', '/blog/meta-andromeda-update-2026', '/blog/how-meta-ads-algorithm-works', '/blog/ctr-explained', '/blog/hormozi-meta-ads-strategy', '/blog/creative-is-the-new-targeting', '/blog/meta-ads-generating-leads-but-not-sales', '/blog/meta-ads-audit-checklist-uae', '/blog/meta-ads-lead-generation-uae', '/resources/meta-creative-library', '/blog/meta-ads-cost-uae'],
  google: ['/services/google-ads', '/blog/google-ads-lead-quality', '/blog/google-ads-conversion-tracking', '/blog/google-ads-keyword-intent', '/blog/google-ads-search-terms-audit', '/blog/google-ads-document-attestation', '/blog/google-ads-clicks-not-turning-into-leads', '/blog/google-search-ads-lead-generation-campaign', '/blog/google-ads-lead-generation-uae', '/blog/google-ads-vs-meta-ads', '/blog/google-ads-cost-dubai', '/blog/performance-max-lead-generation'],
  crm: ['/services/hubspot-crm-integration', '/blog/crm-lead-tracking-paid-ads', '/blog/lead-generation-vs-lead-qualification', '/case-studies/crm-sales-qualified-lead', '/blog/crm-data-for-paid-ads', '/blog/lead-response-time-study', '/blog/marketing-sales-funnel-sales-pipeline', '/blog/more-leads-revenue-didnt-move', '/blog/cost-per-lead-vs-cost-per-customer', '/blog/immigration-consultant-lead-generation-uae'],
  measurement: ['/services/performance-marketing-services', '/blog/paid-advertising-roi', '/blog/customer-acquisition-cost-vs-cpl', '/blog/ga4-performance-marketing', '/blog/roas-vs-roi', '/blog/why-attribution-matters-performance-marketing', '/blog/performance-marketing-metrics', '/blog/conversion-tracking-performance-marketing', '/resources/campaign-budget-calculator', '/case-studies/meta-pixel-capi-signal-loss'],
  conversion: ['/services/cro', '/blog/lead-form-optimisation', '/blog/google-ads-clicks-not-turning-into-leads', '/blog/improve-lead-quality-connection-rates', '/blog/landing-page-optimisation-lead-generation', '/blog/increase-average-order-value', '/blog/clinic-lead-generation-dubai', '/blog/lead-generation-right-leads', '/blog/real-estate-lead-generation-dubai', '/blog/immigration-consultant-lead-generation-uae'],
  seo: ['/services/seo', '/blog/seo-ai-search-entity-authority-2026', '/blog/content-angles-strategy', '/resources/blog-prompt-architect', '/blog/marketing-concepts-modern-marketers-should-know'],
  general: ['/services/performance-marketing-services', '/blog/performance-marketing-strategy-uae', '/blog/performance-marketing-metrics', '/blog/improve-lead-quality-connection-rates', '/blog/performance-marketing-vs-digital-marketing', '/blog/paid-ads-specialist-uae', '/blog/freelance-marketing-consultant-uae', '/blog/performance-marketing-salary', '/blog/marketing-concepts-modern-marketers-should-know', '/services/digital-marketing-consultant-dubai', '/blog/best-performance-marketing-specialist', '/blog/performance-marketing-services-checklist', '/blog/performance-marketing-dubai', '/blog/performance-marketing-specialist-in-dubai', '/blog/performance-marketing-cost-dubai'],
}

// Deterministic (same on server and client): the service first, then two pool items picked by slug hash.
function pickRelated(route, slug, list) {
  const [lead, ...pool] = list.filter((path) => path !== route && allRouteMeta[path])
  if (!lead) return []
  let hash = 0
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  const picks = [lead]
  for (let step = 0; picks.length < 3 && step < pool.length; step += 1) picks.push(pool[(hash + step) % pool.length])
  return [...new Set(picks)]
}

export function relatedContentFor(pathname) {
  const route = normalizePath(pathname)
  if (!allRouteMeta[route] || !/^\/(blog|services|case-studies)\//.test(route)) return []
  const slug = route.split('/').pop()
  const group = /crm|hubspot|qualification|sales-pipeline|lead-response|revenue/.test(slug) ? 'crm'
    : /meta|cpm|ctr|creative|hormozi|andromeda/.test(slug) ? 'meta'
    : /google-ads|google-search/.test(slug) ? 'google'
    : /^seo|content-angles|marketing-concepts/.test(slug) ? 'seo'
    : /cro|landing|lead-form|conversion-rate|order-value|clinic/.test(slug) ? 'conversion'
    : /roi|roas|acquisition-cost|analytics|attribution|tracking|metrics|ga4|cost-per/.test(slug) ? 'measurement'
    : 'general'
  const list = curated[route] ? curated[route].filter((path) => path !== route && allRouteMeta[path]).slice(0, 3) : pickRelated(route, slug, groups[group])
  return list.map((path) => ({
    path,
    title: allRouteMeta[path][0].replace(/ \| Ashwin James$/, ''),
    description: allRouteMeta[path][1],
    isService: path.startsWith('/services/'),
  }))
}

// Service structured data for every /services/<slug> page, built from the route registry.
export function serviceSchemaFor(pathname) {
  const route = normalizePath(pathname)
  if (!allRouteMeta[route] || !/^\/services\/[^/]+$/.test(route)) return null
  const [title, description] = allRouteMeta[route]
  const name = title.replace(/ \| Ashwin James$/, '').replace(/ (in|for) (Dubai|UAE|the UAE)(, UAE)?.*$/i, '').trim()
  return {
    '@context': 'https://schema.org', '@type': 'Service', '@id': `${canonicalUrl(route)}#service`,
    name, serviceType: name, description, url: canonicalUrl(route),
    provider: { '@type': 'Person', '@id': 'https://www.ashwinjames.com/#person', name: 'Ashwin James', url: 'https://www.ashwinjames.com/' },
    areaServed: [{ '@type': 'City', name: 'Dubai' }, { '@type': 'Country', name: 'United Arab Emirates' }],
  }
}
