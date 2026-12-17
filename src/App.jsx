import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import { recordRenderedPage } from './page-assets.js'

// Page-specific stylesheets. The keys are also used by scripts/prerender-seo.js (via the Vite
// manifest, as src/styles/<key>.css) to link each route's CSS in its pre-rendered HTML, so the
// first paint is already styled instead of jumping into place once JavaScript loads.
const pageStyles = {
  'about': () => import('./styles/about.css'),
  'about-editorial': () => import('./styles/about-editorial.css'),
  'algorithm-blog': () => import('./styles/algorithm-blog.css'),
  'blog': () => import('./styles/blog.css'),
  'blog-heading-fix': () => import('./styles/blog-heading-fix.css'),
  'blog-prompt-architect': () => import('./styles/blog-prompt-architect.css'),
  'calendly': () => import('./styles/calendly.css'),
  'case-studies': () => import('./styles/case-studies.css'),
  'contact': () => import('./styles/contact.css'),
  'contact-method-colors': () => import('./styles/contact-method-colors.css'),
  'content-angles-blog': () => import('./styles/content-angles-blog.css'),
  'cpm-blog': () => import('./styles/cpm-blog.css'),
  'creative-targeting-blog': () => import('./styles/creative-targeting-blog.css'),
  'crm-case': () => import('./styles/crm-case.css'),
  'cro-service': () => import('./styles/cro-service.css'),
  'ctr-blog': () => import('./styles/ctr-blog.css'),
  'freelance-marketing-consultant-blog': () => import('./styles/freelance-marketing-consultant-blog.css'),
  'hormozi-blog': () => import('./styles/hormozi-blog.css'),
  'increase-aov-blog': () => import('./styles/increase-aov-blog.css'),
  'lead-generation-right-leads-blog': () => import('./styles/lead-generation-right-leads-blog.css'),
  'lead-generation-service': () => import('./styles/lead-generation-service.css'),
  'lead-quality': () => import('./styles/lead-quality.css'),
  'lead-quality-blog': () => import('./styles/lead-quality-blog.css'),
  'lead-quality-connection-rates': () => import('./styles/lead-quality-connection-rates.css'),
  'lead-response-time': () => import('./styles/lead-response-time.css'),
  'marketing-concepts-blog': () => import('./styles/marketing-concepts-blog.css'),
  'meta-ads-leads-no-sales-blog': () => import('./styles/meta-ads-leads-no-sales-blog.css'),
  'meta-checklist': () => import('./styles/meta-checklist.css'),
  'meta-creative-library': () => import('./styles/meta-creative-library.css'),
  'paid-ads-specialist-blog': () => import('./styles/paid-ads-specialist-blog.css'),
  'performance-marketing-salary-blog': () => import('./styles/performance-marketing-salary-blog.css'),
  'performance-marketing-specialist-blog': () => import('./styles/performance-marketing-specialist-blog.css'),
  'portrait-card': () => import('./styles/portrait-card.css'),
  'portrait-mobile-fix': () => import('./styles/portrait-mobile-fix.css'),
  'resources': () => import('./styles/resources.css'),
  'resume': () => import('./styles/resume.css'),
  'seo-ai-blog': () => import('./styles/seo-ai-blog.css'),
  'service-detail': () => import('./styles/service-detail.css'),
  'service-landing': () => import('./styles/service-landing.css'),
  'services': () => import('./styles/services.css'),
  'utm-builder': () => import('./styles/utm-builder.css'),
  'whatsapp-marketing-service': () => import('./styles/whatsapp-marketing-service.css'),
  'wordpress-service': () => import('./styles/wordpress-service.css'),
}

// A lazily loaded route page. Its stylesheets load before it renders on client-side navigation,
// and during server rendering the page records itself so the prerender step can add its CSS links.
const routePage = (pageName, loadPage, styleNames = []) => {
  const LazyPage = lazy(async () => {
    await Promise.all(styleNames.map((styleName) => pageStyles[styleName]()))
    return loadPage()
  })
  return function RoutePage(props) {
    recordRenderedPage(pageName, styleNames)
    return <LazyPage {...props} />
  }
}

const Home = routePage('Home', () => import('./pages/Home.jsx'))
const About = routePage('About', () => import('./pages/About.jsx'), ['about', 'about-editorial', 'portrait-card', 'portrait-mobile-fix', 'resume'])
const Services = routePage('Services', () => import('./pages/Services.jsx'), ['services'])
const ServiceDetail = routePage('ServiceDetail', () => import('./pages/ServiceDetail.jsx'), ['services', 'service-detail'])
const ServiceLanding = routePage('ServiceLanding', () => import('./pages/ServiceLanding.jsx'), ['service-landing'])
const MetaAdsService = routePage('MetaAdsService', () => import('./pages/MetaAdsService.jsx'), ['services', 'service-detail'])
const PerformanceMarketingService = routePage('PerformanceMarketingService', () => import('./pages/PerformanceMarketingService.jsx'), ['services', 'service-detail'])
const DigitalMarketingConsultantDubai = routePage('DigitalMarketingConsultantDubai', () => import('./pages/DigitalMarketingConsultantDubai.jsx'))
const LeadGenerationService = routePage('LeadGenerationService', () => import('./pages/LeadGenerationService.jsx'), ['lead-generation-service'])
const CROService = routePage('CROService', () => import('./pages/CROService.jsx'), ['cro-service'])
const WhatsAppMarketingService = routePage('WhatsAppMarketingService', () => import('./pages/WhatsAppMarketingService.jsx'), ['whatsapp-marketing-service'])
const HubSpotCRMService = routePage('HubSpotCRMService', () => import('./pages/HubSpotCRMService.jsx'), ['services', 'service-detail'])
const WordPressService = routePage('WordPressService', () => import('./pages/WordPressService.jsx'), ['wordpress-service'])
const CaseStudies = routePage('CaseStudies', () => import('./pages/CaseStudies.jsx'), ['case-studies'])
const CrmCaseStudy = routePage('CrmCaseStudy', () => import('./pages/CrmCaseStudy.jsx'), ['case-studies', 'crm-case'])
const MetaTrackingCaseStudy = routePage('MetaTrackingCaseStudy', () => import('./pages/MetaTrackingCaseStudy.jsx'), ['case-studies', 'crm-case'])
const MetaAdsAlgorithmBlog = routePage('MetaAdsAlgorithmBlog', () => import('./pages/MetaAdsAlgorithmBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'algorithm-blog'])
const MetaAndromedaUpdate2026Blog = routePage('MetaAndromedaUpdate2026Blog', () => import('./pages/MetaAndromedaUpdate2026Blog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'algorithm-blog'])
const HormoziMetaAdsStrategy = routePage('HormoziMetaAdsStrategy', () => import('./pages/HormoziMetaAdsStrategy.jsx'), ['blog', 'performance-marketing-specialist-blog', 'hormozi-blog'])
const LeadQualityBenchmarksBlog = routePage('LeadQualityBenchmarksBlog', () => import('./pages/LeadQualityBenchmarksBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'lead-quality-blog'])
const SeoAiSearchBlog = routePage('SeoAiSearchBlog', () => import('./pages/SeoAiSearchBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'seo-ai-blog'])
const MarketingConceptsBlog = routePage('MarketingConceptsBlog', () => import('./pages/MarketingConceptsBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'marketing-concepts-blog'])
const IncreaseAverageOrderValueBlog = routePage('IncreaseAverageOrderValueBlog', () => import('./pages/IncreaseAverageOrderValueBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'increase-aov-blog'])
const ContentAnglesStrategyBlog = routePage('ContentAnglesStrategyBlog', () => import('./pages/ContentAnglesStrategyBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'content-angles-blog'])
const CTRExplainedBlog = routePage('CTRExplainedBlog', () => import('./pages/CTRExplainedBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'ctr-blog'])
const CPMExplainedBlog = routePage('CPMExplainedBlog', () => import('./pages/CPMExplainedBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'cpm-blog'])
const LeadGenerationRightLeadsBlog = routePage('LeadGenerationRightLeadsBlog', () => import('./pages/LeadGenerationRightLeadsBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'lead-generation-right-leads-blog'])
const CreativeIsTheNewTargetingBlog = routePage('CreativeIsTheNewTargetingBlog', () => import('./pages/CreativeIsTheNewTargetingBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'creative-targeting-blog'])
const MetaAdsLeadsNoSalesBlog = routePage('MetaAdsLeadsNoSalesBlog', () => import('./pages/MetaAdsLeadsNoSalesBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'meta-ads-leads-no-sales-blog'])
const FreelanceMarketingConsultantUaeBlog = routePage('FreelanceMarketingConsultantUaeBlog', () => import('./pages/FreelanceMarketingConsultantUaeBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'freelance-marketing-consultant-blog'])
const PaidAdsSpecialistUaeBlog = routePage('PaidAdsSpecialistUaeBlog', () => import('./pages/PaidAdsSpecialistUaeBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'paid-ads-specialist-blog'])
const PerformanceMarketingSpecialistBlog = routePage('PerformanceMarketingSpecialistBlog', () => import('./pages/PerformanceMarketingSpecialistBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const BestPerformanceMarketingSpecialistBlog = routePage('BestPerformanceMarketingSpecialistBlog', () => import('./pages/BestPerformanceMarketingSpecialistBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const PerformanceMarketingDubaiGuideBlog = routePage('PerformanceMarketingDubaiGuideBlog', () => import('./pages/PerformanceMarketingDubaiGuideBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const FreelanceInvoiceGeneratorBlog = routePage('FreelanceInvoiceGeneratorBlog', () => import('./pages/FreelanceInvoiceGeneratorBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'freelance-marketing-consultant-blog'])
const PerformanceMarketingVsDigitalMarketingBlog = routePage('PerformanceMarketingVsDigitalMarketingBlog', () => import('./pages/PerformanceMarketingVsDigitalMarketingBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const PerformanceMarketingStrategyUaeBlog = routePage('PerformanceMarketingStrategyUaeBlog', () => import('./pages/PerformanceMarketingStrategyUaeBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const PerformanceMarketingMetricsBlog = routePage('PerformanceMarketingMetricsBlog', () => import('./pages/PerformanceMarketingMetricsBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const PerformanceMarketingSalaryBlog = routePage('PerformanceMarketingSalaryBlog', () => import('./pages/PerformanceMarketingSalaryBlog.jsx'), ['blog', 'performance-marketing-salary-blog'])
const MetaAdsLeadGenerationUaeBlog = routePage('MetaAdsLeadGenerationUaeBlog', () => import('./pages/MetaAdsLeadGenerationUaeBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const MetaAdsCampaignStructureBlog = routePage('MetaAdsCampaignStructureBlog', () => import('./pages/MetaAdsCampaignStructureBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const GoogleAdsLeadGenerationUaeBlog = routePage('GoogleAdsLeadGenerationUaeBlog', () => import('./pages/GoogleAdsLeadGenerationUaeBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const GoogleAdsVsMetaAdsBlog = routePage('GoogleAdsVsMetaAdsBlog', () => import('./pages/GoogleAdsVsMetaAdsBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const GoogleSearchAdsLeadGenerationCampaignBlog = routePage('GoogleSearchAdsLeadGenerationCampaignBlog', () => import('./pages/GoogleSearchAdsLeadGenerationCampaignBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const GoogleAdsClicksNotTurningIntoLeadsBlog = routePage('GoogleAdsClicksNotTurningIntoLeadsBlog', () => import('./pages/GoogleAdsClicksNotTurningIntoLeadsBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const GoogleAdsKeywordIntentBlog = routePage('GoogleAdsKeywordIntentBlog', () => import('./pages/GoogleAdsKeywordIntentBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const GoogleAdsLeadQualityBlog = routePage('GoogleAdsLeadQualityBlog', () => import('./pages/GoogleAdsLeadQualityBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const GoogleAdsConversionTrackingBlog = routePage('GoogleAdsConversionTrackingBlog', () => import('./pages/GoogleAdsConversionTrackingBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const ConversionTrackingPerformanceMarketingBlog = routePage('ConversionTrackingPerformanceMarketingBlog', () => import('./pages/ConversionTrackingPerformanceMarketingBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const LeadGenerationVsLeadQualificationBlog = routePage('LeadGenerationVsLeadQualificationBlog', () => import('./pages/LeadGenerationVsLeadQualificationBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const LeadQualityConnectionRatesBlog = routePage('LeadQualityConnectionRatesBlog', () => import('./pages/LeadQualityConnectionRatesBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'lead-quality-connection-rates'])
const LeadFormOptimisationBlog = routePage('LeadFormOptimisationBlog', () => import('./pages/LeadFormOptimisationBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const CostPerLeadVsCostPerCustomerBlog = routePage('CostPerLeadVsCostPerCustomerBlog', () => import('./pages/CostPerLeadVsCostPerCustomerBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const MarketingSalesFunnelSalesPipelineBlog = routePage('MarketingSalesFunnelSalesPipelineBlog', () => import('./pages/MarketingSalesFunnelSalesPipelineBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const CrmLeadTrackingPaidAdsBlog = routePage('CrmLeadTrackingPaidAdsBlog', () => import('./pages/CrmLeadTrackingPaidAdsBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const Ga4PerformanceMarketingBlog = routePage('Ga4PerformanceMarketingBlog', () => import('./pages/Ga4PerformanceMarketingBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const PaidAdvertisingRoiBlog = routePage('PaidAdvertisingRoiBlog', () => import('./pages/PaidAdvertisingRoiBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const CustomerAcquisitionCostVsCplBlog = routePage('CustomerAcquisitionCostVsCplBlog', () => import('./pages/CustomerAcquisitionCostVsCplBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const RoasVsRoiBlog = routePage('RoasVsRoiBlog', () => import('./pages/RoasVsRoiBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const CrmDataForPaidAdsBlog = routePage('CrmDataForPaidAdsBlog', () => import('./pages/CrmDataForPaidAdsBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const MarketingAttributionBlog = routePage('MarketingAttributionBlog', () => import('./pages/MarketingAttributionBlog.jsx'), ['blog', 'performance-marketing-specialist-blog'])
const Resources = routePage('Resources', () => import('./pages/Resources.jsx'), ['resources'])
const MetaCreativeLibrary = routePage('MetaCreativeLibrary', () => import('./pages/MetaCreativeLibrary.jsx'), ['meta-creative-library'])
const CampaignBudgetCalculator = routePage('CampaignBudgetCalculator', () => import('./pages/CampaignBudgetCalculator.jsx'), ['resources'])
const UTMBuilder = routePage('UTMBuilder', () => import('./pages/UTMBuilder.jsx'), ['resources', 'utm-builder'])
const MetaAdsChecklist = routePage('MetaAdsChecklist', () => import('./pages/MetaAdsChecklist.jsx'), ['resources', 'meta-checklist'])
const LeadQualityFramework = routePage('LeadQualityFramework', () => import('./pages/LeadQualityFramework.jsx'), ['resources', 'lead-quality'])
const BlogPromptArchitect = routePage('BlogPromptArchitect', () => import('./pages/BlogPromptArchitect.jsx'), ['resources', 'blog-prompt-architect'])
const LeadResponseTimeBlog = routePage('LeadResponseTimeBlog', () => import('./pages/LeadResponseTimeBlog.jsx'), ['blog', 'performance-marketing-specialist-blog', 'lead-response-time'])
const Blog = routePage('Blog', () => import('./pages/Blog.jsx'), ['blog', 'blog-heading-fix'])
const Contact = routePage('Contact', () => import('./pages/Contact.jsx'), ['contact', 'contact-method-colors', 'calendly'])
const Privacy = routePage('Privacy', () => import('./pages/Privacy.jsx'))
const PlaceholderPage = routePage('PlaceholderPage', () => import('./pages/PlaceholderPage.jsx'))

const AcquisitionArticle = routePage('AcquisitionArticle', () => import('./pages/AcquisitionArticle.jsx'), ['blog', 'performance-marketing-specialist-blog'])

export default function App() {
  return <Suspense fallback={null}>
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/performance-marketing-specialist-in-dubai" element={<Navigate to="/" replace />} />
        <Route path="/services/digital-marketing-consultant-dubai" element={<DigitalMarketingConsultantDubai />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/meta-ads" element={<MetaAdsService />} />
        <Route path="/services/performance-marketing" element={<Navigate to="/services/performance-marketing-services" replace />} />
        <Route path="/services/performance-marketing-specialist" element={<Navigate to="/services/performance-marketing-services" replace />} />
        <Route path="/services/performance-marketing-services" element={<PerformanceMarketingService />} />
        <Route path="/services/performance-growth-marketing" element={<Navigate to="/services/performance-marketing-services" replace />} />
        <Route path="/services/lead-generation" element={<LeadGenerationService />} />
        <Route path="/services/cro" element={<CROService />} />
        <Route path="/services/whatsapp-marketing" element={<WhatsAppMarketingService />} />
        <Route path="/services/hubspot-crm-integration" element={<HubSpotCRMService />} />
        <Route path="/services/hubspot" element={<Navigate to="/services/hubspot-crm-integration" replace />} />
        <Route path="/services/wordpress" element={<WordPressService />} />
        <Route path="/services/website-development" element={<ServiceLanding />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/case-studies/crm-sales-qualified-lead" element={<CrmCaseStudy />} />
        <Route path="/case-studies/meta-pixel-capi-signal-loss" element={<MetaTrackingCaseStudy />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/resources/meta-creative-library" element={<MetaCreativeLibrary />} />
        <Route path="/resources/campaign-budget-calculator" element={<CampaignBudgetCalculator />} />
        <Route path="/resources/utm-builder" element={<UTMBuilder />} />
        <Route path="/resources/meta-ads-launch-checklist" element={<MetaAdsChecklist />} />
        <Route path="/resources/lead-quality-framework" element={<LeadQualityFramework />} />
        <Route path="/resources/blog-prompt-architect" element={<BlogPromptArchitect />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/lead-response-time-study" element={<LeadResponseTimeBlog />} />
        <Route path="/blog/performance-marketing-consultant-cost-uae" element={<AcquisitionArticle />} />
        <Route path="/blog/performance-marketing-consultant-vs-agency" element={<AcquisitionArticle />} />
        <Route path="/blog/when-to-hire-performance-marketing-consultant" element={<AcquisitionArticle />} />
        <Route path="/blog/meta-vs-google-vs-linkedin-ads-b2b-uae" element={<AcquisitionArticle />} />
        <Route path="/blog/performance-marketing-tools-compared" element={<AcquisitionArticle />} />
        <Route path="/blog/google-ads-cost-dubai" element={<AcquisitionArticle />} />
        <Route path="/blog/meta-ads-cost-uae" element={<AcquisitionArticle />} />
        <Route path="/blog/performance-marketing-cost-dubai" element={<AcquisitionArticle />} />
        <Route path="/blog/performance-max-lead-generation" element={<AcquisitionArticle />} />
        <Route path="/blog/real-estate-lead-generation-dubai" element={<AcquisitionArticle />} />
        <Route path="/blog/immigration-consultant-lead-generation-uae" element={<AcquisitionArticle />} />
        <Route path="/blog/meta-ads-audit-checklist-uae" element={<AcquisitionArticle />} />
        <Route path="/blog/landing-page-optimisation-lead-generation" element={<AcquisitionArticle />} />
        <Route path="/blog/google-ads-search-terms-audit" element={<AcquisitionArticle />} />
        <Route path="/blog/performance-marketing-services-checklist" element={<AcquisitionArticle />} />
        <Route path="/blog/clinic-lead-generation-dubai" element={<AcquisitionArticle />} />
        <Route path="/blog/google-ads-document-attestation" element={<AcquisitionArticle />} />
        <Route path="/blog/creative-is-the-new-targeting" element={<CreativeIsTheNewTargetingBlog />} />
        <Route path="/blog/ctr-explained" element={<CTRExplainedBlog />} />
        <Route path="/blog/cpm-explained" element={<CPMExplainedBlog />} />
        <Route path="/blog/lead-generation-right-leads" element={<LeadGenerationRightLeadsBlog />} />
        <Route path="/blog/increase-average-order-value" element={<IncreaseAverageOrderValueBlog />} />
        <Route path="/blog/content-angles-strategy" element={<ContentAnglesStrategyBlog />} />
        <Route path="/blog/how-meta-ads-algorithm-works" element={<MetaAdsAlgorithmBlog />} />
        <Route path="/blog/meta-andromeda-update-2026" element={<MetaAndromedaUpdate2026Blog />} />
        <Route path="/blog/hormozi-meta-ads-strategy" element={<HormoziMetaAdsStrategy />} />
        <Route path="/blog/more-leads-revenue-didnt-move" element={<LeadQualityBenchmarksBlog />} />
        <Route path="/blog/seo-ai-search-entity-authority-2026" element={<SeoAiSearchBlog />} />
        <Route path="/blog/marketing-concepts-modern-marketers-should-know" element={<MarketingConceptsBlog />} />
        <Route path="/blog/meta-ads-generating-leads-but-not-sales" element={<MetaAdsLeadsNoSalesBlog />} />
        <Route path="/blog/freelance-marketing-consultant-uae" element={<FreelanceMarketingConsultantUaeBlog />} />
        <Route path="/blog/paid-ads-specialist-uae" element={<PaidAdsSpecialistUaeBlog />} />
        <Route path="/blog/performance-marketing-specialist-in-dubai" element={<PerformanceMarketingSpecialistBlog />} />
        <Route path="/blog/best-performance-marketing-specialist" element={<BestPerformanceMarketingSpecialistBlog />} />
        <Route path="/blog/performance-marketing-dubai" element={<PerformanceMarketingDubaiGuideBlog />} />
        <Route path="/blog/free-invoice-generator-for-freelancers" element={<FreelanceInvoiceGeneratorBlog />} />
        <Route path="/blog/performance-marketing-vs-digital-marketing" element={<PerformanceMarketingVsDigitalMarketingBlog />} />
        <Route path="/blog/performance-marketing-strategy-uae" element={<PerformanceMarketingStrategyUaeBlog />} />
        <Route path="/blog/performance-marketing-metrics" element={<PerformanceMarketingMetricsBlog />} />
        <Route path="/blog/performance-marketing-salary" element={<PerformanceMarketingSalaryBlog />} />
        <Route path="/blog/meta-ads-lead-generation-uae" element={<MetaAdsLeadGenerationUaeBlog />} />
        <Route path="/blog/meta-ads-campaign-structure" element={<MetaAdsCampaignStructureBlog />} />
        <Route path="/blog/google-ads-lead-generation-uae" element={<GoogleAdsLeadGenerationUaeBlog />} />
        <Route path="/blog/google-ads-vs-meta-ads" element={<GoogleAdsVsMetaAdsBlog />} />
        <Route path="/blog/google-search-ads-lead-generation-campaign" element={<GoogleSearchAdsLeadGenerationCampaignBlog />} />
        <Route path="/blog/google-ads-clicks-not-turning-into-leads" element={<GoogleAdsClicksNotTurningIntoLeadsBlog />} />
        <Route path="/blog/google-ads-keyword-intent" element={<GoogleAdsKeywordIntentBlog />} />
        <Route path="/blog/google-ads-lead-quality" element={<GoogleAdsLeadQualityBlog />} />
        <Route path="/blog/google-ads-conversion-tracking" element={<GoogleAdsConversionTrackingBlog />} />
        <Route path="/blog/conversion-tracking-performance-marketing" element={<ConversionTrackingPerformanceMarketingBlog />} />
        <Route path="/blog/lead-generation-vs-lead-qualification" element={<LeadGenerationVsLeadQualificationBlog />} />
        <Route path="/blog/improve-lead-quality-connection-rates" element={<LeadQualityConnectionRatesBlog />} />
        <Route path="/blog/lead-form-optimisation" element={<LeadFormOptimisationBlog />} />
        <Route path="/blog/cost-per-lead-vs-cost-per-customer" element={<CostPerLeadVsCostPerCustomerBlog />} />
        <Route path="/blog/marketing-sales-funnel-sales-pipeline" element={<MarketingSalesFunnelSalesPipelineBlog />} />
        <Route path="/blog/crm-lead-tracking-paid-ads" element={<CrmLeadTrackingPaidAdsBlog />} />
        <Route path="/blog/ga4-performance-marketing" element={<Ga4PerformanceMarketingBlog />} />
        <Route path="/blog/paid-advertising-roi" element={<PaidAdvertisingRoiBlog />} />
        <Route path="/blog/customer-acquisition-cost-vs-cpl" element={<CustomerAcquisitionCostVsCplBlog />} />
        <Route path="/blog/roas-vs-roi" element={<RoasVsRoiBlog />} />
        <Route path="/blog/crm-data-for-paid-ads" element={<CrmDataForPaidAdsBlog />} />
        <Route path="/blog/why-attribution-matters-performance-marketing" element={<MarketingAttributionBlog />} />
        <Route path="/services/hubspot-crm-automation" element={<Navigate to="/services/hubspot-crm-integration" replace />} />
        <Route path="/services/landing-page-optimisation" element={<Navigate to="/services/cro" replace />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<PlaceholderPage />} />
      </Route>
    </Routes>
  </Suspense>
}
