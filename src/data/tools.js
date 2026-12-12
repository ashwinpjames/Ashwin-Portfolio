export const toolCategories = [
  { id: 'calculators', label: 'Calculators' },
  { id: 'campaign', label: 'Campaign Tools' },
  { id: 'creative', label: 'Creative Tools' },
  { id: 'lead-generation', label: 'Lead Generation' },
  { id: 'analytics', label: 'Analytics & Tracking' },
  { id: 'cro', label: 'Website & CRO' },
  { id: 'frameworks', label: 'Frameworks & Checklists' },
  { id: 'ai', label: 'AI & Content' },
  { id: 'workflow', label: 'Team & Workflow' },
]

export const toolPlatforms = [
  { id: 'meta', label: 'Meta' },
  { id: 'google', label: 'Google' },
  { id: 'hubspot', label: 'HubSpot' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'website', label: 'Website' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'ai', label: 'AI' },
]

export const tools = [
  { id: 'campaign-budget-calculator', title: 'Campaign Budget Calculator', description: 'Estimate a practical starting advertising budget from your target CPA, contribution margin and learning phase objectives.', type: 'Calculator', category: 'calculators', platforms: ['meta', 'google'], route: '/resources/campaign-budget-calculator', icon: '⌁', status: 'live', featured: true },
  { id: 'meta-ads-launch-checklist', title: 'Meta Ads Launch Checklist', description: 'A practical pre launch checklist covering tracking, audiences, creative, offer, lead quality and campaign hygiene.', type: 'Checklist', category: 'frameworks', platforms: ['meta'], route: '/resources/meta-ads-launch-checklist', icon: '✓', status: 'live' },
  { id: 'lead-quality-framework', title: 'Lead Quality Framework', description: 'Connect acquisition metrics with sales qualification and downstream commercial outcomes.', type: 'Framework', category: 'lead-generation', platforms: ['meta', 'google', 'hubspot'], route: '/resources/lead-quality-framework', icon: '↗', status: 'live' },
  { id: 'utm-builder', title: 'UTM Builder', description: 'Build consistent campaign tracking parameters for Meta, Google, content and partner campaigns.', type: 'Tool', category: 'analytics', platforms: ['meta', 'google', 'analytics', 'hubspot'], route: '/resources/utm-builder', icon: '⌘', status: 'live' },
  { id: 'blog-prompt-architect', title: 'SEO Blog Builder', description: 'Build reusable SEO blog prompts from your brief, save website defaults and run a transparent first pass on generated articles.', type: 'SEO Tool', category: 'ai', platforms: ['ai', 'website'], route: '/resources/blog-prompt-architect', icon: '✦', status: 'live', featured: true },
  { id: 'meta-creative-library', title: 'Meta Ads Creative Library', description: 'Browse 24 Meta ad creative formats with illustrated examples to plan, brief and test stronger ad creative.', type: 'Library', category: 'creative', platforms: ['meta'], route: '/resources/meta-creative-library', icon: '▦', status: 'live' },
  { id: 'briefroom', title: 'Briefroom', description: 'A team workspace to assign tasks, track deadlines, review submissions and chat in one place, with multi-brand support for agencies and group companies.', type: 'Web App', category: 'workflow', platforms: [], href: 'https://briefroom-live.vercel.app/', icon: '◧', status: 'live', featured: true },
]
