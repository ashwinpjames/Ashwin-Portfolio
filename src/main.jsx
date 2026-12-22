import React from 'react'
import { hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/ai-lead-chat.css'
import './styles/globals.css'
import './styles/home.css'
import './styles/home-overrides.css'
import './styles/home-cta-overrides.css'
import './styles/header-refinement.css'
import './styles/insights.css'
import './styles/mobile-overrides.css'
import './styles/mobile-ux-refinement.css'
import './styles/brand-accent.css'
import './styles/typography-system.css'
import './styles/homepage-hero-redesign.css'
import './styles/ui-ux-refinement.css'
import './styles/sitewide-type-scale.css'
import './styles/header-compact.css'
import './styles/stacked-sections.css'
import './styles/home-fit.css'

hydrateRoot(
  document.getElementById('root'),
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
