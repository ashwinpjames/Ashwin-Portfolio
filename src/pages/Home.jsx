import { siteUrl } from '../seo.js'
import Hero from '../components/home/Hero.jsx'
import ProblemSection from '../components/home/ProblemSection.jsx'
import BestFit from '../components/home/BestFit.jsx'
import Results from '../components/home/Results.jsx'
import AboutPreview from '../components/home/AboutPreview.jsx'
import Approach from '../components/home/Approach.jsx'
import ServicesPreview from '../components/home/ServicesPreview.jsx'
import Process from '../components/home/Process.jsx'
import CaseStudiesPreview from '../components/home/CaseStudiesPreview.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import FAQ from '../components/home/FAQ.jsx'
import Insights from '../components/home/Insights.jsx'
import ResourceLead from '../components/home/ResourceLead.jsx'
import HomeCTA from '../components/home/HomeCTA.jsx'
import ExpertiseTags from '../components/home/ExpertiseTags.jsx'
import { useStackedSections } from '../hooks/useStackedSections.js'

export default function Home() {
  useStackedSections()
  return <main><script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'Ashwin James', url: `${siteUrl}/`, inLanguage: 'en', publisher: { '@id': `${siteUrl}/#person` } })}</script><script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': `${siteUrl}/#business`, name: 'Ashwin James | Performance Marketing Consultant & Specialist', alternateName: ['Ashwin James Performance Marketing Consultant', 'Ashwin James Performance Marketing Specialist'], url: `${siteUrl}/`, image: 'https://res.cloudinary.com/fo4xyppd/image/upload/v1790681971/opengraph.png', description: 'Performance marketing consultancy in Dubai helping UAE businesses get qualified leads from Meta Ads and Google Ads, with landing pages, conversion tracking and CRM.', telephone: '+971527704142', email: 'ashwinjames2720@gmail.com', priceRange: '$$', address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' }, areaServed: [{ '@type': 'City', name: 'Dubai' }, { '@type': 'Country', name: 'United Arab Emirates' }], hasMap: 'https://www.google.com/maps/place/?q=place_id:ChIJn3EsesSYBK4RKmOOSOVoEI8', founder: { '@id': `${siteUrl}/#person` }, knowsAbout: ['Performance Marketing', 'Performance Marketing Consulting', 'Meta Ads', 'Google Ads', 'Lead Generation', 'Conversion Rate Optimisation', 'HubSpot CRM', 'Marketing Analytics'] })}</script><Hero /><ProblemSection /><BestFit /><Results /><AboutPreview /><Approach /><ServicesPreview /><Process /><CaseStudiesPreview /><Testimonials /><FAQ /><Insights /><ResourceLead /><ExpertiseTags /><HomeCTA /></main>
}
