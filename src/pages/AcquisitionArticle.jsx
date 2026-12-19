import { useLocation } from 'react-router-dom'
import { acquisitionArticles } from '../data/acquisitionArticles.js'
import EditorialSections from '../components/blog/EditorialSections.jsx'
import ArticleShell, { ArticleCta } from '../components/blog/ArticleShell.jsx'
import { allRouteMeta } from '../seo.js'

export default function AcquisitionArticle() {
  const { pathname } = useLocation()
  const article = acquisitionArticles.find((item) => pathname === `/blog/${item.slug}`)
  if (!article) return null
  const schema = { '@context': 'https://schema.org', '@type': 'BlogPosting', image: 'https://res.cloudinary.com/fo4xyppd/image/upload/v1790681971/opengraph.png', headline: article.title, description: article.description, datePublished: article.date, dateModified: article.updated || article.date, author: { '@type': 'Person', name: 'Ashwin James', url: 'https://www.ashwinjames.com/about' }, mainEntityOfPage: `https://www.ashwinjames.com/blog/${article.slug}` }
  const split = Math.max(1, Math.ceil(article.sections.length * 0.4))
  const toc = [...article.sections.map((section, i) => ({ id: `practical-section-${i + 1}`, label: section.title })), ...(article.faq?.length ? [{ id: 'faq', label: 'FAQ' }] : [])]
  const serviceLabel = allRouteMeta[article.service]?.[0].replace(/ \| Ashwin James$/, '') || 'the related service'
  return <ArticleShell category={article.category} title={article.title} lede={article.description} published={article.date} updated={article.updated} readTime={article.readTime || '4 min read'} toc={toc} faq={article.faq} sources={article.sources} service={{ path: article.service, label: serviceLabel }} cta={{ title: article.cta }}>
    <script type="application/ld+json">{JSON.stringify(schema)}</script>
    {article.faq?.length > 0 && <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: article.faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) })}</script>}
    <EditorialSections sections={article.sections.slice(0, split)} />
    <ArticleCta variant="mid" />
    <EditorialSections sections={article.sections.slice(split)} startIndex={split} />
  </ArticleShell>
}
