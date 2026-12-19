import { useEffect } from 'react'

// Phone only: each card section keeps its title pinned at the top while its cards slide up and
// stack over each other; once the last card lands the whole section scrolls away.
// The CSS lives in src/styles/stacked-sections.css; this hook only tags the elements and measures the title.
const SECTIONS = [
  ['.problem-section', '.problem-heading', '.problem-grid'],
  ['.best-fit-section', '.section-heading', '.audience-grid'],
  ['.results-section', '.section-heading', '.results-grid'],
  ['.approach-section', '.section-heading', '.approach-grid'],
  ['.services-preview', '.section-heading', '.services-grid'],
  ['.process-section', '.section-heading', '.process-grid'],
  ['.case-studies-preview', '.section-heading', '.case-grid'],
  ['.insights-section', '.section-heading', '.insights-grid'],
]

export function useStackedSections() {
  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cleanups = []

    const teardown = () => { cleanups.forEach((fn) => fn()); cleanups = [] }

    const setup = () => {
      teardown()
      if (!query.matches || still.matches) return
      SECTIONS.forEach(([sectionSel, headSel, gridSel]) => {
        const section = document.querySelector(sectionSel)
        const head = section?.querySelector(headSel)
        const grid = section?.querySelector(gridSel)
        if (!section || !head || !grid || grid.children.length < 2) return
        // Pin only the eyebrow + title block when the heading also holds an intro paragraph.
        const pinned = head.querySelector(':scope > div') || head
        const bg = getComputedStyle(section).backgroundColor
        section.classList.add('is-stacking')
        head.classList.add('stack-heading')
        pinned.classList.add('stack-head')
        grid.classList.add('stack-grid')
        if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') section.style.setProperty('--stack-bg', bg)
        Array.from(grid.children).forEach((card, index) => { card.classList.add('stack-card'); card.style.setProperty('--i', index) })
        const measure = () => section.style.setProperty('--stack-head', `${Math.ceil(pinned.getBoundingClientRect().height)}px`)
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(pinned)
        cleanups.push(() => {
          observer.disconnect()
          section.classList.remove('is-stacking')
          head.classList.remove('stack-heading')
          pinned.classList.remove('stack-head')
          grid.classList.remove('stack-grid')
          section.style.removeProperty('--stack-head')
          section.style.removeProperty('--stack-bg')
          Array.from(grid.children).forEach((card) => { card.classList.remove('stack-card'); card.style.removeProperty('--i') })
        })
      })
    }

    setup()
    query.addEventListener('change', setup)
    still.addEventListener('change', setup)
    return () => { query.removeEventListener('change', setup); still.removeEventListener('change', setup); teardown() }
  }, [])
}
