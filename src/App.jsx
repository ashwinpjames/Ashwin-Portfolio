import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'

const lazyWithStyles = (loadPage, loadStyles = []) => lazy(async () => {
  await Promise.all(loadStyles.map((loadStyle) => loadStyle()))
  return loadPage()
})

const About = lazyWithStyles(() => import('./pages/About.jsx'), [() => import('./styles/about.css'), () => import('./styles/about-editorial.css'), () => import('./styles/portrait-card.css'), () => import('./styles/portrait-mobile-fix.css'), () => import('./styles/resume.css')])
const Services = lazyWithStyles(() => import('./pages/Services.jsx'), [() => import('./styles/services.css')])
const ServiceDetail = lazyWithStyles(() => import('./pages/ServiceDetail.jsx'), [() => import('./styles/services.css'), () => import('./styles/service-detail.css')])
const ServiceLanding = lazyWithStyles(() => import('./pages/ServiceLanding.jsx'), [() => import('./styles/service-landing.css')])
const MetaAdsService = lazyWithStyles(() => import('./pages/MetaAdsService.jsx'), [() => import('./styles/services.css'), () => import('./styles/service-detail.css')])
const PerformanceMarketingService = lazyWithStyles(() => import('./pages/PerformanceMarketingService.jsx'), [() => import('./styles/services.css'), () => import('./styles/service-detail.css')])
const DigitalMarketingConsultantDubai = lazy(() => import('./pages/DigitalMarketingConsultantDubai.jsx'))
const LeadGenerationService = lazyWithStyles(() => import('./pages/LeadGenerationService.jsx'), [() => import('./styles/lead-generation-service.css')])
const CROService = lazyWithStyles(() => import('./pages/CROService.jsx'), [() => import('./styles/cro-service.css')])
const WhatsAppMarketingService = lazyWithStyles(() => import('./pages/WhatsAppMarketingService.jsx'), [() => import('./styles/whatsapp-marketing-service.css')])
const HubSpotCRMService = lazyWithStyles(() => import('./pages/HubSpotCRMService.jsx'), [() => import('./styles/services.css'), () => import('./styles/service-detail.css')])
const WordPressService = lazyWithStyles(() => import('./pages/WordPressService.jsx'), [() => import('./styles/wordpress-service.css')])
const CaseStudies = lazyWithStyles(() => import('./pages/CaseStudies.jsx'), [() => import('./styles/case-studies.css')])
const CrmCaseStudy = lazyWithStyles(() => import('./pages/CrmCaseStudy.jsx'), [() => import('./styles/case-studies.css'), () => import('./styles/crm-case.css')])
const MetaTrackingCaseStudy = lazyWithStyles(() => import('./pages/MetaTrackingCaseStudy.jsx'), [() => import('./styles/case-studies.css'), () => import('./styles/crm-case.css')])
const MetaAdsAlgorithmBlog = lazyWithStyles(() => import('./pages/MetaAdsAlgorithmBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/algorithm-blog.css')])
const MetaAndromedaUpdate2026Blog = lazyWithStyles(() => import('./pages/MetaAndromedaUpdate2026Blog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/algorithm-blog.css')])
const HormoziMetaAdsStrategy = lazyWithStyles(() => import('./pages/HormoziMetaAdsStrategy.jsx'), [() => import('./styles/blog.css'), () => import('./styles/hormozi-blog.css')])
const LeadQualityBenchmarksBlog = lazyWithStyles(() => import('./pages/LeadQualityBenchmarksBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/lead-quality-blog.css')])
const SeoAiSearchBlog = lazyWithStyles(() => import('./pages/SeoAiSearchBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/seo-ai-blog.css')])
const MarketingConceptsBlog = lazyWithStyles(() => import('./pages/MarketingConceptsBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/marketing-concepts-blog.css')])
const IncreaseAverageOrderValueBlog = lazyWithStyles(() => import('./pages/IncreaseAverageOrderValueBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/increase-aov-blog.css')])
const ContentAnglesStrategyBlog = lazyWithStyles(() => import('./pages/ContentAnglesStrategyBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/content-angles-blog.css')])
const CTRExplainedBlog = lazyWithStyles(() => import('./pages/CTRExplainedBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/ctr-blog.css')])
const CPMExplainedBlog = lazyWithStyles(() => import('./pages/CPMExplainedBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/cpm-blog.css')])
const LeadGenerationRightLeadsBlog = lazyWithStyles(() => import('./pages/LeadGenerationRightLeadsBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/lead-generation-right-leads-blog.css')])
const CreativeIsTheNewTargetingBlog = lazyWithStyles(() => import('./pages/CreativeIsTheNewTargetingBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/creative-targeting-blog.css')])
const MetaAdsLeadsNoSalesBlog = lazyWithStyles(() => import('./pages/MetaAdsLeadsNoSalesBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/meta-ads-leads-no-sales-blog.css')])
const FreelanceMarketingConsultantUaeBlog = lazyWithStyles(() => import('./pages/FreelanceMarketingConsultantUaeBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/freelance-marketing-consultant-blog.css')])
const PaidAdsSpecialistUaeBlog = lazyWithStyles(() => import('./pages/PaidAdsSpecialistUaeBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/paid-ads-specialist-blog.css')])
const PerformanceMarketingSpecialistBlog = lazyWithStyles(() => import('./pages/PerformanceMarketingSpecialistBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const BestPerformanceMarketingSpecialistBlog = lazyWithStyles(() => import('./pages/BestPerformanceMarketingSpecialistBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const PerformanceMarketingDubaiGuideBlog = lazyWithStyles(() => import('./pages/PerformanceMarketingDubaiGuideBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const FreelanceInvoiceGeneratorBlog = lazyWithStyles(() => import('./pages/FreelanceInvoiceGeneratorBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/freelance-marketing-consultant-blog.css')])
const PerformanceMarketingVsDigitalMarketingBlog = lazyWithStyles(() => import('./pages/PerformanceMarketingVsDigitalMarketingBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const PerformanceMarketingStrategyUaeBlog = lazyWithStyles(() => import('./pages/PerformanceMarketingStrategyUaeBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const PerformanceMarketingMetricsBlog = lazyWithStyles(() => import('./pages/PerformanceMarketingMetricsBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const PerformanceMarketingSalaryBlog = lazyWithStyles(() => import('./pages/PerformanceMarketingSalaryBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-salary-blog.css')])
const MetaAdsLeadGenerationUaeBlog = lazyWithStyles(() => import('./pages/MetaAdsLeadGenerationUaeBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const MetaAdsCampaignStructureBlog = lazyWithStyles(() => import('./pages/MetaAdsCampaignStructureBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const GoogleAdsLeadGenerationUaeBlog = lazyWithStyles(() => import('./pages/GoogleAdsLeadGenerationUaeBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const GoogleAdsVsMetaAdsBlog = lazyWithStyles(() => import('./pages/GoogleAdsVsMetaAdsBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const GoogleSearchAdsLeadGenerationCampaignBlog = lazyWithStyles(() => import('./pages/GoogleSearchAdsLeadGenerationCampaignBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const GoogleAdsClicksNotTurningIntoLeadsBlog = lazyWithStyles(() => import('./pages/GoogleAdsClicksNotTurningIntoLeadsBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const GoogleAdsKeywordIntentBlog = lazyWithStyles(() => import('./pages/GoogleAdsKeywordIntentBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const GoogleAdsLeadQualityBlog = lazyWithStyles(() => import('./pages/GoogleAdsLeadQualityBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const GoogleAdsConversionTrackingBlog = lazyWithStyles(() => import('./pages/GoogleAdsConversionTrackingBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const ConversionTrackingPerformanceMarketingBlog = lazyWithStyles(() => import('./pages/ConversionTrackingPerformanceMarketingBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const LeadGenerationVsLeadQualificationBlog = lazyWithStyles(() => import('./pages/LeadGenerationVsLeadQualificationBlog.jsx'), [() => import('./styles/blog.css')])
const LeadQualityConnectionRatesBlog = lazyWithStyles(() => import('./pages/LeadQualityConnectionRatesBlog.jsx'), [() => import('./styles/lead-quality-connection-rates.css')])
const LeadFormOptimisationBlog = lazyWithStyles(() => import('./pages/LeadFormOptimisationBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const CostPerLeadVsCostPerCustomerBlog = lazyWithStyles(() => import('./pages/CostPerLeadVsCostPerCustomerBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const MarketingSalesFunnelSalesPipelineBlog = lazyWithStyles(() => import('./pages/MarketingSalesFunnelSalesPipelineBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const CrmLeadTrackingPaidAdsBlog = lazyWithStyles(() => import('./pages/CrmLeadTrackingPaidAdsBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const Ga4PerformanceMarketingBlog = lazyWithStyles(() => import('./pages/Ga4PerformanceMarketingBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const PaidAdvertisingRoiBlog = lazyWithStyles(() => import('./pages/PaidAdvertisingRoiBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const CustomerAcquisitionCostVsCplBlog = lazyWithStyles(() => import('./pages/CustomerAcquisitionCostVsCplBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const RoasVsRoiBlog = lazyWithStyles(() => import('./pages/RoasVsRoiBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const CrmDataForPaidAdsBlog = lazyWithStyles(() => import('./pages/CrmDataForPaidAdsBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const MarketingAttributionBlog = lazyWithStyles(() => import('./pages/MarketingAttributionBlog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])
const Resources = lazyWithStyles(() => import('./pages/Resources.jsx'), [() => import('./styles/resources.css')])
const MetaCreativeLibrary = lazyWithStyles(() => import('./pages/MetaCreativeLibrary.jsx'), [() => import('./styles/meta-creative-library.css')])
const CampaignBudgetCalculator = lazyWithStyles(() => import('./pages/CampaignBudgetCalculator.jsx'), [() => import('./styles/resources.css')])
const UTMBuilder = lazyWithStyles(() => import('./pages/UTMBuilder.jsx'), [() => import('./styles/resources.css'), () => import('./styles/utm-builder.css')])
const MetaAdsChecklist = lazyWithStyles(() => import('./pages/MetaAdsChecklist.jsx'), [() => import('./styles/resources.css'), () => import('./styles/meta-checklist.css')])
const LeadQualityFramework = lazyWithStyles(() => import('./pages/LeadQualityFramework.jsx'), [() => import('./styles/resources.css'), () => import('./styles/lead-quality.css')])
const BlogPromptArchitect = lazyWithStyles(() => import('./pages/BlogPromptArchitect.jsx'), [() => import('./styles/resources.css'), () => import('./styles/blog-prompt-architect.css')])
const LeadResponseTimeBlog = lazyWithStyles(() => import('./pages/LeadResponseTimeBlog.jsx'), [() => import('./styles/lead-response-time.css')])
const Blog = lazyWithStyles(() => import('./pages/Blog.jsx'), [() => import('./styles/blog.css'), () => import('./styles/blog-heading-fix.css')])
const Contact = lazyWithStyles(() => import('./pages/Contact.jsx'), [() => import('./styles/contact.css'), () => import('./styles/contact-method-colors.css'), () => import('./styles/calendly.css')])
const Privacy = lazy(() => import('./pages/Privacy.jsx'))
const PlaceholderPage = lazy(() => import('./pages/PlaceholderPage.jsx'))

const AcquisitionArticle = lazyWithStyles(() => import('./pages/AcquisitionArticle.jsx'), [() => import('./styles/blog.css'), () => import('./styles/performance-marketing-specialist-blog.css')])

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
