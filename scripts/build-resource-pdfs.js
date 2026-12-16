// Builds the lead-magnet PDFs in public/downloads/ from the same data the pages use.
// Run by hand after changing src/data/metaAdsChecklist.js or src/data/leadQualityFramework.js:
//   node scripts/build-resource-pdfs.js
// Needs Playwright with Chromium (not a project dependency, so it is not part of the Vercel build).
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { stages as checklist } from '../src/data/metaAdsChecklist.js'
import { stages, flow, practice } from '../src/data/leadQualityFramework.js'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const root = fileURLToPath(new URL('..', import.meta.url))
const outDir = `${root}public/downloads/`
const font = (file) => `data:font/woff2;base64,${readFileSync(`${root}public/fonts/${file}`).toString('base64')}`
const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const site = 'www.ashwinjames.com'
const year = new Date().getFullYear()

const css = `
@font-face{font-family:Inter;src:url(${font('inter-latin-wght-v5.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:Manrope;src:url(${font('manrope-latin-wght-v5.woff2')}) format('woff2');font-weight:200 800}
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:Inter,sans-serif;color:#1e293b;font-size:10.5pt;line-height:1.55;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3{font-family:Manrope,sans-serif;color:#0b1120;letter-spacing:-.02em;margin:0}
.page{position:relative;width:210mm;height:297mm;padding:22mm 20mm 24mm;overflow:hidden;page-break-after:always;break-after:page}
.page:last-child{page-break-after:auto;break-after:auto}
.foot{position:absolute;left:20mm;right:20mm;bottom:11mm;display:flex;justify-content:space-between;border-top:1px solid #e2e8f0;padding-top:3mm;color:#64748b;font-size:8pt}
.label{color:#2563eb;font-size:8pt;font-weight:800;letter-spacing:.14em;text-transform:uppercase;margin:0 0 4mm}
.cover{background:#050816;color:#cbd5e1;padding:26mm 22mm}
.cover .label{color:#60a5fa}
.cover h1{color:#fff;font-size:40pt;line-height:1.02;letter-spacing:-.04em;margin:10mm 0 8mm}
.cover h1 span{color:#60a5fa}
.cover p.lede{font-size:13pt;line-height:1.55;max-width:140mm;color:#cbd5e1}
.cover .meta{position:absolute;left:22mm;right:22mm;bottom:22mm;display:flex;justify-content:space-between;border-top:1px solid rgba(255,255,255,.15);padding-top:5mm;font-size:9pt;color:#94a3b8}
.cover .meta b{color:#fff;letter-spacing:.08em}
.cover .pills{display:flex;flex-wrap:wrap;gap:3mm;margin-top:12mm}
.cover .pills span{border:1px solid rgba(96,165,250,.4);border-radius:99px;padding:1.5mm 4mm;font-size:9pt;color:#e2e8f0}
.stage{break-inside:avoid;margin:0 0 7mm}
.stage-head{display:flex;align-items:baseline;gap:4mm;border-bottom:2px solid #0b1120;padding-bottom:2mm;margin-bottom:3mm}
.stage-head span{font-family:Manrope,sans-serif;font-weight:800;color:#2563eb;font-size:12pt}
.stage-head h2{font-size:14pt}
.stage-head small{margin-left:auto;color:#64748b;font-size:8.5pt}
ul.checks{list-style:none;margin:0;padding:0}
ul.checks li{display:flex;gap:3.5mm;padding:1.7mm 0;border-bottom:1px solid #eef2f7;font-size:10pt}
ul.checks li i{flex:none;width:4mm;height:4mm;margin-top:.8mm;border:1.4px solid #94a3b8;border-radius:1mm}
.intro{font-size:11pt;color:#334155;margin:0 0 8mm;max-width:150mm}
.box{border-radius:3mm;padding:6mm 7mm;margin:0 0 6mm}
.box.dark{background:#050816;color:#cbd5e1}
.box.dark h3{color:#fff}
.box.blue{background:#eff6ff;border:1px solid #bfdbfe}
.box.red{background:#fef2f2;border:1px solid #fecaca}
.box.green{background:#f0fdf4;border:1px solid #bbf7d0}
.box h3{font-size:12pt;margin-bottom:2mm}
.box p{margin:0}
.big{font-family:Manrope,sans-serif;font-size:26pt;line-height:1.1;letter-spacing:-.03em;margin:0 0 8mm}
.callout{font-family:Manrope,sans-serif;font-size:16pt;font-weight:800;line-height:1.3;color:#0b1120;border-left:4px solid #2563eb;padding-left:6mm;margin:8mm 0}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:5mm}
.overview{display:grid;gap:4mm}
.overview>div{display:grid;grid-template-columns:14mm 1fr;gap:4mm;border:1px solid #e2e8f0;border-radius:3mm;padding:5mm}
.overview>div>b{font-family:Manrope,sans-serif;font-size:18pt;color:#2563eb}
.overview h3{font-size:12pt}
.overview small{color:#64748b;font-size:8.5pt;font-weight:700;text-transform:uppercase;letter-spacing:.08em}
.overview p{margin:1mm 0 0}
.num{font-family:Manrope,sans-serif;font-size:60pt;font-weight:800;color:#dbeafe;line-height:1;margin-bottom:0}
.system{color:#64748b;font-weight:700;font-size:9pt;text-transform:uppercase;letter-spacing:.1em;margin:4mm 0 1mm}
.stagetitle{font-size:28pt;margin-bottom:5mm}
.signals{display:grid;grid-template-columns:1fr 1fr;gap:2mm 6mm;margin:0 0 7mm;padding:0;list-style:none}
.signals li{padding:2.5mm 0;border-bottom:1px solid #e2e8f0}
.signals li:before{content:'✓';color:#2563eb;font-weight:800;margin-right:2.5mm}
.small-label{font-size:8pt;font-weight:800;letter-spacing:.12em;text-transform:uppercase;margin:0 0 2mm}
table{width:100%;border-collapse:collapse;margin:4mm 0 8mm;font-size:10pt}
th{text-align:left;background:#050816;color:#fff;padding:3.5mm 4mm;font-size:8.5pt;letter-spacing:.06em;text-transform:uppercase}
td{padding:4mm;border-bottom:1px solid #e2e8f0;vertical-align:top}
td:nth-child(2){font-weight:700;color:#0b1120}
ol.practice{margin:0 0 8mm;padding:0;list-style:none;counter-reset:p}
ol.practice li{display:grid;grid-template-columns:12mm 1fr;padding:4mm 0;border-bottom:1px solid #e2e8f0}
ol.practice li i{font-style:normal;font-family:Manrope,sans-serif;font-weight:800;color:#2563eb}
.cta a{color:#93c5fd;font-weight:700;text-decoration:none}
`

const doc = (title, pages) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css}</style></head><body>${pages.join('')}</body></html>`
const foot = (title, n, total) => `<div class="foot"><span>${esc(title)} · Ashwin James</span><span>${site} · ${n} / ${total}</span></div>`
const cover = ({ label, title, lede, pills }) => `<section class="page cover"><p class="label">${esc(label)}</p><h1>${title}</h1><p class="lede">${esc(lede)}</p>${pills ? `<div class="pills">${pills.map((p) => `<span>${esc(p)}</span>`).join('')}</div>` : ''}<div class="meta"><b>ASHWIN JAMES</b><span>Performance marketing consultant · Dubai</span><span>${site}</span></div></section>`
const ctaBox = (heading, text) => `<div class="box dark cta"><h3>${esc(heading)}</h3><p>${esc(text)} Book a call or send a message at <a href="https://${site}/contact">${site}/contact</a>.</p></div>`

function checklistPdf() {
  const title = 'Meta Ads Launch Checklist'
  const total = checklist.reduce((sum, stage) => sum + stage.items.length, 0)
  const groups = [[0, 1, 2], [3, 4, 5, 6], [7, 8, 9]]
  const pages = [cover({ label: 'Free resource · Meta Ads', title: 'Meta Ads<br><span>Launch Checklist</span>', lede: `${checklist.length} stages and ${total} checks to work through before every campaign launch, and to revisit when results slip after it goes live.`, pills: checklist.map((s) => s.title) })]
  groups.forEach((group, i) => {
    const intro = i === 0 ? `<p class="label">How to use it</p><p class="intro">Tick each check before launch. Anything left blank is a gap to fix first. Stages run in the order you would set up a campaign.</p>` : ''
    const body = group.map((index) => { const stage = checklist[index]; return `<div class="stage"><div class="stage-head"><span>${String(index + 1).padStart(2, '0')}</span><h2>${esc(stage.title)}</h2><small>${stage.items.length} checks</small></div><ul class="checks">${stage.items.map((item) => `<li><i></i><span>${esc(item)}</span></li>`).join('')}</ul></div>` }).join('')
    const end = i === groups.length - 1 ? ctaBox('Found gaps you want a second pair of eyes on?', 'I audit Meta Ads accounts for tracking, creative, targeting and lead quality.') : ''
    pages.push(`<section class="page">${intro}${body}${end}${foot(title, i + 2, groups.length + 1)}</section>`)
  })
  return doc(title, pages)
}

function frameworkPdf() {
  const title = 'Lead Quality Framework'
  const n = 9
  const pages = [cover({ label: 'Framework · Meta · Google · HubSpot', title: 'Stop optimizing for cheap leads.<br><span>Measure what becomes revenue.</span>', lede: 'A practical framework for connecting acquisition metrics with sales qualification and downstream commercial outcomes.', pills: stages.map((s) => s.title) })]
  pages.push(`<section class="page"><p class="label">The gap</p><h2 class="big">Most advertisers optimize the wrong end of the funnel.</h2><p class="intro">Campaigns are often judged on CPL, CTR and lead volume. Those numbers live inside Meta and Google. The harder question is what happens after the form fill.</p><p class="callout">A $40 lead that closes at 25% can be cheaper than a $15 lead that closes at 2%.</p><div class="grid2"><div class="box red"><h3>✕ CPL alone</h3><p>Marketing sees cheap volume. Sales says the leads are bad. Neither side can prove what happened after submission.</p></div><div class="box green"><h3>✓ Full thread</h3><p>Source and campaign data follow the lead into the CRM, qualification feeds back into acquisition, and revenue becomes the scaling signal.</p></div></div><div class="box blue" style="margin-top:4mm"><h3>The maths behind the callout</h3><p>At $15 per lead and a 2% close rate, each customer costs $750. At $40 per lead and a 25% close rate, each customer costs $160. The “expensive” lead is almost five times cheaper where it counts.</p></div>${foot(title, 2, n)}</section>`)
  pages.push(`<section class="page"><p class="label">The model</p><h2 class="big">Four stages. One connected thread.</h2><p class="intro">Each stage has its own metrics and system of record. The framework is the wiring between them.</p><div class="overview">${stages.map((s) => `<div><b>${s.number}</b><div><small>${esc(s.system)}</small><h3>${esc(s.title)}</h3><p>${esc(s.summary)}</p></div></div>`).join('')}</div>${foot(title, 3, n)}</section>`)
  stages.forEach((s, i) => {
    pages.push(`<section class="page"><p class="label">Stage ${s.number} of 04</p><div class="num">${s.number}</div><p class="system">${esc(s.system)}</p><h2 class="stagetitle">${esc(s.title)}</h2><p class="intro">${esc(s.summary)}</p><p class="small-label" style="color:#2563eb">Key signals to capture</p><ul class="signals">${s.metrics.map((m) => `<li>${esc(m)}</li>`).join('')}</ul><div class="box green"><p class="small-label" style="color:#15803d">What good looks like</p><p>${esc(s.good)}</p></div><div class="box red"><p class="small-label" style="color:#b91c1c">Where this breaks</p><p>${esc(s.breaks)}</p></div><p class="small-label" style="color:#64748b;margin-top:7mm">Check your setup</p><ul class="checks">${s.metrics.map((m) => `<li><i></i><span>Can you report <b>${esc(m)}</b> without a manual lookup?</span></li>`).join('')}</ul>${foot(title, 4 + i, n)}</section>`)
  })
  pages.push(`<section class="page"><p class="label">Putting it together</p><h2 class="big">One thread. Four systems.</h2><p class="intro">Every lead keeps its original source and campaign attached as it moves through qualification, conversion and attribution. Break that thread anywhere and the reports disconnect again.</p><table><thead><tr><th>Field</th><th>Captured in</th><th>Carries forward as</th></tr></thead><tbody>${flow.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table><div class="box blue"><p>The framework does not replace your ad dashboard or CRM reporting. It wires them together so a lead's source survives to its closed revenue outcome.</p></div>${foot(title, 8, n)}</section>`)
  pages.push(`<section class="page"><p class="label">In practice</p><h2 class="big">Four stages. One thread.<br>One number that actually matters.</h2><p class="intro">The goal is not to report more metrics. It is to make the original source survive far enough down the funnel to influence budget decisions.</p><ol class="practice">${stages.map((s, i) => `<li><i>${s.number}</i><span><b>${esc(s.title)}</b>: ${esc(practice[i])}</span></li>`).join('')}</ol>${ctaBox('Want help wiring this into your stack?', 'I connect Meta, Google and HubSpot so lead quality and revenue are reported by source.')}${foot(title, 9, n)}</section>`)
  return doc(title, pages)
}

mkdirSync(outDir, { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage()
for (const [file, html, docTitle] of [['meta-ads-launch-checklist.pdf', checklistPdf(), 'Meta Ads Launch Checklist'], ['lead-quality-framework.pdf', frameworkPdf(), 'Lead Quality Framework']]) {
  await page.setContent(html, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({ path: outDir + file, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: false })
  console.log(`wrote public/downloads/${file} (${docTitle}, ${year})`)
}
await browser.close()
