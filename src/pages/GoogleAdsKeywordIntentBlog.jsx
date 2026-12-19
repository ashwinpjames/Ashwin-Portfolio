import ArticleShell, { ArticleHtml } from '../components/blog/ArticleShell.jsx'
import { Link } from 'react-router-dom'
import articleMarkdown from '../content/google-ads-keyword-intent.md?raw'

const faq = [
  ['What is keyword intent in Google Ads?', 'Keyword intent describes what a person is trying to accomplish with a search. For practical campaign planning, queries can be grouped into informational, commercial, transactional and irrelevant or mixed intent.'],
  ['What is the difference between informational and commercial keywords?', 'Informational keywords usually indicate that the person is learning or solving a problem. Commercial keywords usually indicate that the person is evaluating solutions, providers, prices or alternatives.'],
  ['Are transactional keywords always better for Google Ads?', 'No. Transactional intent can be valuable, but the best keyword depends on the business model, economics, competition, offer, conversion rate and downstream customer value.'],
  ['How do I identify commercial keywords?', 'Look at the complete query, modifiers such as best, agency, specialist, reviews or pricing, the search results, and the action the visitor would reasonably expect to take after clicking.'],
  ['Should informational keywords be excluded from Google Ads?', 'Not automatically. Exclude them when they consistently attract demand that does not support the campaign objective. Keep them when they produce valuable outcomes or support a deliberate education and nurture strategy.'],
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting', image: 'https://res.cloudinary.com/fo4xyppd/image/upload/v1790681971/opengraph.png',
  headline: 'Google Ads Keyword Intent: Informational vs Commercial vs Transactional',
  description: 'Learn how to classify Google Ads keyword intent as informational, commercial or transactional and use search intent to improve campaign structure, ads, landing pages and measurement.',
  author: { '@type': 'Person', name: 'Ashwin James', url: 'https://www.ashwinjames.com/' },
  publisher: { '@type': 'Person', name: 'Ashwin James' },
  datePublished: '2026-09-15',
  dateModified: '2026-09-15',
  mainEntityOfPage: 'https://www.ashwinjames.com/blog/google-ads-keyword-intent',
  keywords: 'Google Ads keyword intent, search intent, commercial keywords',
}
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }

function escapeHtml(value) { return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\"/g, '&quot;') }
function inlineMarkdown(value) {
  let output = escapeHtml(value)
  output = output.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+|\/[^)]+)\)/g, (_, text, href) => `<a href="${href}">${text}</a>`)
  output = output.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  output = output.replace(/\*([^*]+)\*/g, '<em>$1</em>')
  output = output.replace(/`([^`]+)`/g, '<code>$1</code>')
  return output
}
function renderMarkdown(markdown) {
  const lines = markdown.trim().split('\n'); const html = []; let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i += 1; continue }
    const table = line.includes('|') && i + 1 < lines.length && /^\s*\|?\s*:?-+/.test(lines[i + 1])
    if (table) {
      const parseRow = row => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => inlineMarkdown(cell.trim()))
      const headers = parseRow(lines[i]); i += 2; const rows = []
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) { rows.push(parseRow(lines[i])); i += 1 }
      html.push(`<div class="pms-table-wrap"><table><thead><tr>${headers.map(cell => `<th>${cell}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); continue
    }
    const heading = line.match(/^(#{1,3})\s+(.+)$/)
    if (heading) { const level = heading[1].length; const text = inlineMarkdown(heading[2]); const id = heading[2].toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/\s+/g, '-'); html.push(`<h${level} id="${id}">${text}</h${level}>`); i += 1; continue }
    if (/^\d+\.\s+/.test(line) || /^[-*]\s+/.test(line)) {
      const ordered = /^\d+\.\s+/.test(line); const pattern = ordered ? /^\d+\.\s+/ : /^[-*]\s+/; const items = []
      while (i < lines.length && pattern.test(lines[i])) { items.push(`<li>${inlineMarkdown(lines[i].replace(pattern, ''))}</li>`); i += 1 }
      html.push(`<${ordered ? 'ol' : 'ul'}>${items.join('')}</${ordered ? 'ol' : 'ul'}>`); continue
    }
    const paragraph = []
    while (i < lines.length && lines[i].trim() && !/^#{1,3}\s+/.test(lines[i]) && !/^\d+\.\s+/.test(lines[i]) && !/^[-*]\s+/.test(lines[i]) && !(lines[i].includes('|') && i + 1 < lines.length && /^\s*\|?\s*:?-+/.test(lines[i + 1]))) { paragraph.push(lines[i]); i += 1 }
    html.push(`<p>${paragraph.map(inlineMarkdown).join('<br />')}</p>`)
  }
  return html.join('')
}

function IntentFlow() {
  const stages = [['01', 'Informational', 'Learn · Understand · Solve'], ['02', 'Commercial', 'Compare · Evaluate · Choose'], ['03', 'Transactional', 'Book · Buy · Contact'], ['04', 'Match', 'Ad · Page · Offer'], ['05', 'Outcome', 'Lead · Customer · Revenue']]
  return <section className="pms-funnel" aria-label="Google Ads keyword intent framework"><div className="pms-section-label">THE INTENT FRAMEWORK</div><h2>Search intent should shape the experience after the click.</h2><div className="pms-funnel-flow">{stages.map(([number, title, detail], index) => <div className="pms-funnel-stage" key={title}><span>{number}</span><strong>{title}</strong><small>{detail}</small>{index < stages.length - 1 && <i aria-hidden="true">→</i>}</div>)}</div></section>
}

function IntentCards() {
  const intents = [['INFORMATIONAL', 'Teach first', 'The searcher wants to learn, understand or solve a problem.'], ['COMMERCIAL', 'Help evaluate', 'The searcher is comparing solutions, providers, prices or alternatives.'], ['TRANSACTIONAL', 'Make action easy', 'The searcher is closer to booking, buying, contacting or requesting a quote.']]
  return <section className="pms-metric-panel" aria-label="Keyword intent types"><div className="pms-section-label">THREE PRACTICAL INTENT TYPES</div><h2>Classify the query before deciding how to buy it.</h2><div className="pms-metric-grid">{intents.map(([intent, label, text]) => <div className="pms-metric-card" key={intent}><b>{intent}</b><strong>{label}</strong><p>{text}</p></div>)}</div></section>
}

export default function GoogleAdsKeywordIntentBlog() {

  const renderedArticle = renderMarkdown(articleMarkdown.replace(/^# .+\n\n/, ''))
  return <ArticleShell category={"Google Ads"} title={"Google Ads Keyword Intent: Informational vs Commercial vs Transactional"} lede={"A practical framework for classifying search intent and matching keywords with campaigns, ads, landing pages and conversion goals."} published="2026-09-15" readTime={"11 min read"} toc={[{"id": "what-is-keyword-intent-in-google-ads", "label": "Keyword intent"}, {"id": "informational-search-intent", "label": "Informational"}, {"id": "commercial-search-intent", "label": "Commercial"}, {"id": "transactional-search-intent", "label": "Transactional"}, {"id": "how-to-identify-search-intent-from-a-keyword", "label": "Identify intent"}, {"id": "how-keyword-intent-should-influence-google-ads-campaign-structure", "label": "Campaign structure"}, {"id": "match-the-ad-to-the-intent", "label": "Ad and page match"}, {"id": "how-to-use-keyword-intent-during-keyword-research", "label": "Keyword research"}, {"id": "how-to-measure-whether-your-intent-strategy-is-working", "label": "Measurement"}, {"id": "a-practical-google-ads-keyword-intent-framework", "label": "Framework"}, {"id": "conclusion", "label": "Conclusion"}]} faq={faq} cta={{ title: "Buy the right demand, not just more clicks.", text: "Use search intent to connect keyword selection with ad relevance, landing page experience, conversion quality and business outcomes." }} topics={<><Link to="/services/google-ads">Google Ads</Link><Link to="/blog/google-ads-lead-generation-uae">Google Ads Lead Generation Guide</Link><Link to="/blog/google-search-ads-lead-generation-campaign">Google Search Ads Campaign Guide</Link><Link to="/blog/performance-marketing-metrics">Performance Marketing Metrics</Link></>} before={<div className="article-before"><IntentFlow /></div>} after={<div className="article-after"><IntentCards /></div>}>
    <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    <ArticleHtml html={renderedArticle} className="pms-content" />
  </ArticleShell>
}
