import ArticleShell, { ArticleHtml } from '../components/blog/ArticleShell.jsx'
import { Link } from 'react-router-dom'
import articleMarkdown from '../content/google-ads-clicks-not-turning-into-leads.md?raw'

const faq = [
  ['Why am I getting Google Ads clicks but no leads?', 'The most common causes are irrelevant search intent, weak message match, landing page friction, an unclear offer, poor mobile experience, incorrect conversion tracking or a mismatch between the campaign signal and the actual business outcome.'],
  ['What is a good conversion rate for Google Ads lead generation?', 'There is no universal benchmark that applies to every business. Conversion rate depends on search intent, offer, industry, landing page, device mix, traffic quality and the action being measured.'],
  ['Should I focus on CTR or conversion rate?', 'Use both for different questions. CTR helps diagnose the relationship between search intent and ad message, while conversion rate tells you more about what happens after the click.'],
  ['Should I use the homepage as the Google Ads landing page?', 'Sometimes. A homepage can work for broad intent, but a focused landing page is often easier to align with a specific commercial search.'],
  ['How can I improve Google Ads lead quality?', 'Improve intent filtering, ad messaging, landing page qualification and form design. Then connect lead qualification and customer outcomes back to campaign data where possible.'],
]

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting', image: 'https://res.cloudinary.com/fo4xyppd/image/upload/v1790681971/opengraph.png',
  headline: 'Why Google Ads Clicks Are Not Turning Into Leads',
  description: 'A practical guide to diagnosing why Google Ads clicks are not turning into leads, covering search intent, landing pages, offers, forms, conversion tracking, lead quality and optimisation.',
  author: { '@type': 'Person', name: 'Ashwin James', url: 'https://www.ashwinjames.com/' },
  publisher: { '@type': 'Person', name: 'Ashwin James' },
  datePublished: '2026-09-15',
  dateModified: '2026-09-15',
  mainEntityOfPage: 'https://www.ashwinjames.com/blog/google-ads-clicks-not-turning-into-leads',
  keywords: 'Google Ads conversion, Google Ads lead generation, Google Ads clicks not converting',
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

function DiagnosticFlow() {
  const stages = [['01', 'Intent', 'Are the clicks relevant?'], ['02', 'Message', 'Does the ad match the query?'], ['03', 'Page', 'Does the landing page continue intent?'], ['04', 'Conversion', 'Is the next step easy?'], ['05', 'Quality', 'Do leads become opportunities?']]
  return <section className="pms-funnel" aria-label="Google Ads conversion diagnostic"><div className="pms-section-label">THE CONVERSION PATH</div><h2>Diagnose the system before increasing the budget.</h2><div className="pms-funnel-flow">{stages.map(([number, title, detail], index) => <div className="pms-funnel-stage" key={title}><span>{number}</span><strong>{title}</strong><small>{detail}</small>{index < stages.length - 1 && <i aria-hidden="true">→</i>}</div>)}</div></section>
}

function MetricCards() {
  const metrics = [['INTENT', 'Relevant clicks', 'Traffic should represent a problem or commercial need your offer can solve.'], ['EXPERIENCE', 'Landing conversion', 'The page should continue the promise made by the search and ad.'], ['SIGNAL', 'Conversion tracking', 'Google Ads needs a reliable signal that represents the action you actually want.'], ['QUALITY', 'Qualified leads', 'Lead volume matters less when the downstream sales outcome is weak.']]
  return <section className="pms-metric-panel" aria-label="Google Ads conversion metrics"><div className="pms-section-label">MEASURE THE SYSTEM</div><h2>Clicks are a diagnostic signal, not the business outcome.</h2><div className="pms-metric-grid">{metrics.map(([metric, label, text]) => <div className="pms-metric-card" key={metric}><b>{metric}</b><strong>{label}</strong><p>{text}</p></div>)}</div></section>
}

export default function GoogleAdsClicksNotTurningIntoLeadsBlog() {

  const cleanedMarkdown = articleMarkdown.replace(/cite[^]+/g, '')
  const renderedArticle = renderMarkdown(cleanedMarkdown.replace(/^# .+\n\n/, ''))
  return <ArticleShell category={"Google Ads"} title={"Why Google Ads Clicks Are Not Turning Into Leads"} lede={"A practical diagnostic framework for finding where paid search is losing potential leads, from search intent and message match to landing pages, conversion tracking and lead quality."} published="2026-09-15" readTime={"13 min read"} toc={[{"id": "start-by-separating-the-click-problem-from-the-conversion-problem", "label": "The conversion problem"}, {"id": "1-the-campaign-is-attracting-the-wrong-search-intent", "label": "Search intent"}, {"id": "2-the-ad-makes-a-promise-the-landing-page-does-not-continue", "label": "Message match"}, {"id": "3-the-landing-page-is-optimised-for-information-instead-of-action", "label": "Landing page"}, {"id": "4-the-offer-is-not-compelling-enough-to-justify-the-enquiry", "label": "Offer"}, {"id": "5-the-form-creates-unnecessary-friction", "label": "Forms"}, {"id": "6-conversion-tracking-is-incomplete-or-measuring-the-wrong-action", "label": "Conversion tracking"}, {"id": "7-the-campaign-is-optimising-for-volume-instead-of-lead-quality", "label": "Lead quality"}, {"id": "a-practical-google-ads-conversion-diagnostic", "label": "Diagnostic framework"}, {"id": "how-to-improve-google-ads-lead-generation-systematically", "label": "Optimisation"}, {"id": "conclusion", "label": "Conclusion"}]} faq={faq} cta={{ title: "Fix the conversion path before you scale the clicks.", text: "Connect search intent, ad relevance, landing page experience, conversion tracking and lead quality so Google Ads is measured against business outcomes." }} topics={<><Link to="/services/google-ads">Google Ads</Link><Link to="/blog/google-ads-lead-generation-uae">Google Ads Lead Generation Guide</Link><Link to="/blog/google-search-ads-lead-generation-campaign">Google Search Ads Campaign Guide</Link><Link to="/blog/performance-marketing-metrics">Performance Marketing Metrics</Link></>} before={<div className="article-before"><DiagnosticFlow /></div>} after={<div className="article-after"><MetricCards /></div>}>
    <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    <ArticleHtml html={renderedArticle} className="pms-content" />
  </ArticleShell>
}
