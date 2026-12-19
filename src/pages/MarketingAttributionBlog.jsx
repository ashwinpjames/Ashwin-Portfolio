import ArticleShell, { ArticleHtml } from '../components/blog/ArticleShell.jsx'
import { Link } from 'react-router-dom'
import articleMarkdown from '../content/why-attribution-matters-performance-marketing.md?raw'

const faq = [
  ['What is marketing attribution?', 'Marketing attribution is a method of assigning credit for a conversion or important action to the interactions that occurred along the customer journey.'],
  ['Why is attribution important in performance marketing?', 'It helps marketers understand how different interactions participate in customer journeys and supports better decisions about budget, optimisation and measurement.'],
  ['Which attribution model is best?', 'There is no universally best model. The appropriate view depends on the business question, available data, customer journey and outcome being measured.'],
  ['Does attribution show which channel caused a sale?', 'Not necessarily. Attribution distributes observed credit according to a model. Causal measurement requires stronger experimental or incremental methods.'],
  ['Should I optimise for leads or customers?', 'Optimise toward the deepest reliable outcome that has enough volume and data quality to support the decision.'],
  ['How do attribution models affect budget allocation?', 'Different models can assign different amounts of credit to the same channels. Comparing those views can reveal whether a budget decision is robust or dependent on one measurement assumption.'],
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting', image: 'https://res.cloudinary.com/fo4xyppd/image/upload/v1790681971/opengraph.png',
  headline: 'Why Attribution Matters in Performance Marketing',
  description: 'Understand marketing attribution, attribution models and how attribution should influence performance marketing decisions.',
  author: { '@type': 'Person', name: 'Ashwin James', url: 'https://www.ashwinjames.com/' },
  publisher: { '@type': 'Person', name: 'Ashwin James' },
  datePublished: '2026-09-15',
  dateModified: '2026-09-15',
  mainEntityOfPage: 'https://www.ashwinjames.com/blog/why-attribution-matters-performance-marketing',
  keywords: 'marketing attribution, attribution models, performance marketing',
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
}

function escapeHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\"/g, '&quot;')
}

function inlineMarkdown(value) {
  let output = escapeHtml(value)
  output = output.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+|\/[^)]+)\)/g, (_, text, href) => `<a href="${href}">${text}</a>`)
  output = output.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  output = output.replace(/\*([^*]+)\*/g, '<em>$1</em>')
  output = output.replace(/`([^`]+)`/g, '<code>$1</code>')
  return output
}

function renderMarkdown(markdown) {
  const lines = markdown.trim().split('\n')
  const html = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i += 1; continue }
    const table = line.includes('|') && i + 1 < lines.length && /^\s*\|?\s*:?-+/.test(lines[i + 1])
    if (table) {
      const parseRow = row => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => inlineMarkdown(cell.trim()))
      const headers = parseRow(lines[i])
      i += 2
      const rows = []
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) { rows.push(parseRow(lines[i])); i += 1 }
      html.push(`<div class="pms-table-wrap"><table><thead><tr>${headers.map(cell => `<th>${cell}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)
      continue
    }
    const heading = line.match(/^(#{1,3})\s+(.+)$/)
    if (heading) {
      const level = heading[1].length
      const text = inlineMarkdown(heading[2])
      const id = heading[2].toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/\s+/g, '-')
      html.push(`<h${level} id="${id}">${text}</h${level}>`)
      i += 1
      continue
    }
    if (/^\d+\.\s+/.test(line) || /^[-*]\s+/.test(line)) {
      const ordered = /^\d+\.\s+/.test(line)
      const pattern = ordered ? /^\d+\.\s+/ : /^[-*]\s+/
      const items = []
      while (i < lines.length && pattern.test(lines[i])) { items.push(`<li>${inlineMarkdown(lines[i].replace(pattern, ''))}</li>`); i += 1 }
      html.push(`<${ordered ? 'ol' : 'ul'}>${items.join('')}</${ordered ? 'ol' : 'ul'}>`)
      continue
    }
    const paragraph = []
    while (i < lines.length && lines[i].trim() && !/^#{1,3}\s+/.test(lines[i]) && !/^\d+\.\s+/.test(lines[i]) && !/^[-*]\s+/.test(lines[i]) && !(lines[i].includes('|') && i + 1 < lines.length && /^\s*\|?\s*:?-+/.test(lines[i + 1]))) {
      paragraph.push(lines[i])
      i += 1
    }
    html.push(`<p>${paragraph.map(inlineMarkdown).join('<br />')}</p>`)
  }
  return html.join('')
}

export default function MarketingAttributionBlog() {


  const cleanedMarkdown = articleMarkdown.replace(/cite[^]+/g, '').replace(/url[^]*/g, '')
  const renderedArticle = renderMarkdown(cleanedMarkdown.replace(/^# .+\n\n/, ''))

  return <ArticleShell category={"Performance Marketing"} title={"Why Attribution Matters in Performance Marketing"} lede={"Understand marketing attribution, attribution models and how attribution should influence performance marketing decisions."} published="2026-09-15" readTime={"14 min read"} toc={[{"id": "what-marketing-attribution-actually-means", "label": "What attribution means"}, {"id": "why-attribution-matters-in-performance-marketing", "label": "Why it matters"}, {"id": "attribution-models-the-main-approaches-marketers-should-understand", "label": "Attribution models"}, {"id": "why-no-attribution-model-should-be-treated-as-absolute-truth", "label": "Why models are not truth"}, {"id": "attribution-and-the-difference-between-conversion-and-business-outcome", "label": "Business outcomes"}, {"id": "attribution-vs-incrementality", "label": "Attribution vs incrementality"}, {"id": "a-practical-attribution-framework-for-performance-marketers", "label": "Practical framework"}, {"id": "conclusion", "label": "Conclusion"}]} cta={{ title: "Measure the journey, not just the final click.", text: "Use attribution as a decision framework while connecting acquisition data with lead quality, customers and business outcomes." }} topics={<><Link to="/blog/conversion-tracking-performance-marketing">Conversion Tracking</Link><Link to="/blog/ga4-performance-marketing">GA4 for Performance Marketers</Link><Link to="/blog/crm-data-for-paid-ads">CRM Data for Paid Ads</Link><Link to="/blog/paid-advertising-roi">Paid Advertising ROI</Link></>}>
    <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    <ArticleHtml html={renderedArticle} className="pms-content" />
  </ArticleShell>
}
