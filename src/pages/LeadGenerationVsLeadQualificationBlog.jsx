import ArticleShell, { ArticleHtml } from '../components/blog/ArticleShell.jsx'
import { Link } from 'react-router-dom'
import articleMarkdown from '../content/lead-generation-vs-lead-qualification.md?raw'

const faq = [
  ['Is lead generation the same as lead qualification?', 'No. Lead generation creates or captures potential customer enquiries. Lead qualification evaluates whether those enquiries meet the criteria required for the next sales stage.'],
  ['Why is lead qualification important?', 'It helps marketing and sales prioritise attention, understand lead quality and evaluate acquisition using more meaningful outcomes than lead volume alone.'],
  ['Can lead qualification happen before a lead is generated?', 'Yes. Targeting, ad messaging, offers, landing pages and forms can all pre qualify prospects before the business records the enquiry as a lead.'],
  ['Is a higher CPL acceptable if lead quality is better?', 'It can be. If a higher CPL produces a materially better qualified lead rate, opportunity rate or customer outcome, the additional acquisition cost may be justified.'],
  ['What is the best metric for lead generation?', 'There is no single best metric. Lead volume and CPL are useful for acquisition analysis, while qualification rate, cost per qualified lead, opportunity rate and customer acquisition cost provide deeper context.'],
  ['How can a CRM improve lead qualification?', 'A CRM can standardise lifecycle stages, record qualification outcomes, capture rejection reasons and connect marketing sources with later sales outcomes.'],
]

const articleSchema = {
  '@context': 'https://schema.org', '@type': 'BlogPosting', image: 'https://res.cloudinary.com/fo4xyppd/image/upload/v1790681971/opengraph.png',
  headline: 'Lead Generation vs Lead Qualification: What Is the Difference?',
  description: 'Understand the difference between lead generation and lead qualification, how they work together, which metrics matter and how to connect marketing with sales outcomes.',
  author: { '@type': 'Person', name: 'Ashwin James', url: 'https://www.ashwinjames.com/' },
  publisher: { '@type': 'Person', name: 'Ashwin James' },
  datePublished: '2026-09-15', dateModified: '2026-09-15',
  mainEntityOfPage: 'https://www.ashwinjames.com/blog/lead-generation-vs-lead-qualification',
  keywords: 'lead qualification, lead generation',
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

function QualificationFlow() {
  const stages = [['01', 'Reach', 'Attract relevant demand'], ['02', 'Interest', 'Create a reason to enquire'], ['03', 'Lead', 'Capture the enquiry'], ['04', 'Qualify', 'Evaluate fit and intent'], ['05', 'Opportunity', 'Prioritise sales effort']]
  return <section className="pms-funnel" aria-label="Lead generation and lead qualification flow"><div className="pms-section-label">THE LEAD QUALITY FLOW</div><h2>Move from lead volume to useful opportunities.</h2><div className="pms-funnel-flow">{stages.map(([number, title, detail], index) => <div className="pms-funnel-stage" key={title}><span>{number}</span><strong>{title}</strong><small>{detail}</small>{index < stages.length - 1 && <i aria-hidden="true">→</i>}</div>)}</div></section>
}
function QualificationCards() {
  const cards = [['GENERATION', 'Create demand', 'Use audience, offer, creative, keywords and landing pages to attract relevant enquiries.'], ['QUALIFICATION', 'Evaluate fit', 'Determine whether the enquiry has the fit, need, intent and timing required for the next stage.'], ['MEASUREMENT', 'Connect outcomes', 'Compare CPL with qualification, opportunity and customer outcomes instead of stopping at lead volume.']]
  return <section className="pms-metric-panel" aria-label="Lead generation and lead qualification principles"><div className="pms-section-label">THREE PRACTICAL PRINCIPLES</div><h2>Generation creates the pool. Qualification determines the value inside it.</h2><div className="pms-metric-grid">{cards.map(([label, title, text]) => <div className="pms-metric-card" key={label}><b>{label}</b><strong>{title}</strong><p>{text}</p></div>)}</div></section>
}
export default function LeadGenerationVsLeadQualificationBlog() {

  const renderedArticle = renderMarkdown(articleMarkdown.replace(/^# .+\n\n/, ''))
  return <ArticleShell category={"Lead Gen"} title={"Lead Generation vs Lead Qualification: What Is the Difference?"} lede={"Understand where lead generation ends, where lead qualification begins, and how marketing and sales can connect lead volume with commercially useful opportunities."} published="2026-09-15" readTime={"10 min read"} toc={[{"id": "lead-generation-and-lead-qualification-are-different-jobs", "label": "The difference"}, {"id": "lead-generation-vs-lead-qualification-at-a-glance", "label": "Comparison"}, {"id": "why-more-leads-do-not-necessarily-mean-better-performance", "label": "Why volume can mislead"}, {"id": "what-makes-a-lead-qualified", "label": "Qualified leads"}, {"id": "lead-generation-should-help-qualification-not-work-against-it", "label": "Pre qualification"}, {"id": "how-lead-qualification-fits-into-the-crm", "label": "CRM"}, {"id": "the-metrics-that-connect-generation-with-qualification", "label": "Metrics"}, {"id": "what-should-marketing-and-sales-agree-on", "label": "Marketing and sales"}, {"id": "a-practical-framework-for-improving-lead-quality", "label": "Framework"}, {"id": "conclusion", "label": "Conclusion"}]} faq={faq} cta={{ title: "Stop treating every lead as the same opportunity.", text: "Connect acquisition, qualification, CRM and sales outcomes so marketing performance is measured by useful opportunities, not just form submissions." }} topics={<><Link to="/services/lead-generation">Lead Generation</Link><Link to="/resources/lead-quality-framework">Lead Quality Framework</Link><Link to="/blog/lead-generation-right-leads">Lead Generation Is About the Right Leads</Link><Link to="/blog/google-ads-lead-quality">Google Ads Lead Quality</Link><Link to="/blog/performance-marketing-metrics">Performance Marketing Metrics</Link></>} before={<div className="article-before"><QualificationFlow /></div>} after={<div className="article-after"><QualificationCards /></div>}>
    <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    <ArticleHtml html={renderedArticle} className="pms-content" />
  </ArticleShell>
}
