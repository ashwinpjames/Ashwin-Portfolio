import ArticleShell, { ArticleHtml } from '../components/blog/ArticleShell.jsx'
import { Link } from 'react-router-dom'
import articleMarkdown from '../content/lead-form-optimisation.md?raw'

const faq = [
  ['Does a shorter lead form always perform better?', 'No. A shorter form can increase submissions, but removing useful qualification can also reduce lead quality. The right length depends on the offer, buying process and campaign objective.'],
  ['What is lead form optimisation?', 'Lead form optimisation is the process of improving a form so that the right prospects can complete it with appropriate friction and provide information that supports qualification and follow up.'],
  ['Should lead forms include qualification questions?', 'They can, when the answers are useful to the sales or marketing process. Questions should have a clear purpose rather than being added simply to collect more data.'],
  ['Is a higher CPL acceptable after changing a form?', 'It can be. If the change produces better qualified leads or stronger downstream outcomes, a higher CPL may still result in better acquisition economics.'],
  ['Which metric should be used to evaluate a lead form?', 'There is no single best metric. Compare conversion rate and CPL with qualification rate, cost per qualified lead and, where available, opportunity and customer outcomes.'],
  ['Why should lead forms be connected to a CRM?', 'CRM data can show what happens after submission, including qualification, rejection reasons, opportunities and customers. This gives paid advertising decisions better downstream feedback.'],
]

const articleSchema = {
  '@context': 'https://schema.org', '@type': 'BlogPosting', image: 'https://res.cloudinary.com/fo4xyppd/image/upload/v1790681971/opengraph.png',
  headline: 'How Lead Forms Affect Paid Advertising Performance',
  description: 'Learn how lead forms affect paid advertising performance, lead quality, CPL, qualification and downstream campaign outcomes, with a practical lead form optimisation framework.',
  author: { '@type': 'Person', name: 'Ashwin James', url: 'https://www.ashwinjames.com/' },
  publisher: { '@type': 'Person', name: 'Ashwin James' },
  datePublished: '2026-09-15', dateModified: '2026-09-15',
  mainEntityOfPage: 'https://www.ashwinjames.com/blog/lead-form-optimisation',
  keywords: 'lead form optimisation, lead generation forms',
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

function FormFlow() {
  const stages = [['01', 'Ad', 'Create the promise'], ['02', 'Form', 'Capture the enquiry'], ['03', 'Qualify', 'Filter for fit'], ['04', 'CRM', 'Record the outcome'], ['05', 'Sales', 'Measure commercial value']]
  return <section className="pms-funnel" aria-label="Lead form performance flow"><div className="pms-section-label">THE FORM PERFORMANCE FLOW</div><h2>Optimise the conversion, then inspect what happens after it.</h2><div className="pms-funnel-flow">{stages.map(([number, title, detail], index) => <div className="pms-funnel-stage" key={title}><span>{number}</span><strong>{title}</strong><small>{detail}</small>{index < stages.length - 1 && <i aria-hidden="true">→</i>}</div>)}</div></section>
}
function FormPrinciples() {
  const cards = [['FRICTION', 'Remove waste', 'Keep the fields that serve contact, qualification, routing or follow up.'], ['QUALITY', 'Protect intent', 'Use relevant questions when they genuinely improve the quality of enquiries.'], ['MEASUREMENT', 'Follow the outcome', 'Compare form metrics with qualification, opportunity and customer outcomes.']]
  return <section className="pms-metric-panel" aria-label="Lead form optimisation principles"><div className="pms-section-label">THREE PRACTICAL PRINCIPLES</div><h2>A better form is not simply a shorter form.</h2><div className="pms-metric-grid">{cards.map(([label, title, text]) => <div className="pms-metric-card" key={label}><b>{label}</b><strong>{title}</strong><p>{text}</p></div>)}</div></section>
}
export default function LeadFormOptimisationBlog() {

  const renderedArticle = renderMarkdown(articleMarkdown.replace(/^# .+\n\n/, ''))
  return <ArticleShell category={"Lead Gen"} title={"How Lead Forms Affect Paid Advertising Performance"} lede={"Understand how form friction, qualification and measurement can change both lead volume and the commercial quality of paid advertising campaigns."} published="2026-09-15" readTime={"11 min read"} toc={[{"id": "what-is-lead-form-optimisation", "label": "What it is"}, {"id": "why-the-lead-form-is-part-of-paid-advertising-performance", "label": "Why forms matter"}, {"id": "how-form-choices-change-performance", "label": "Form choices"}, {"id": "native-lead-forms-versus-landing-page-forms", "label": "Native vs landing page"}, {"id": "the-metrics-that-reveal-whether-a-form-is-helping", "label": "Metrics"}, {"id": "a-practical-lead-form-optimisation-framework", "label": "Framework"}, {"id": "why-lead-quality-can-fall-when-conversion-rate-rises", "label": "Quality vs conversion"}, {"id": "how-forms-interact-with-ad-optimisation", "label": "Ad optimisation"}, {"id": "common-lead-form-mistakes", "label": "Mistakes"}, {"id": "conclusion", "label": "Conclusion"}]} faq={faq} cta={{ title: "Do not optimise the form in isolation.", text: "Connect form design, lead quality, CRM outcomes and paid advertising measurement so conversion improvements create commercially useful results." }} topics={<><Link to="/services/lead-generation">Lead Generation</Link><Link to="/resources/lead-quality-framework">Lead Quality Framework</Link><Link to="/blog/lead-generation-right-leads">Lead Generation Is About the Right Leads</Link><Link to="/blog/google-ads-lead-quality">Google Ads Lead Quality</Link><Link to="/blog/performance-marketing-metrics">Performance Marketing Metrics</Link></>} before={<div className="article-before"><FormFlow /></div>} after={<div className="article-after"><FormPrinciples /></div>}>
    <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
    <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    <ArticleHtml html={renderedArticle} className="pms-content" />
  </ArticleShell>
}
