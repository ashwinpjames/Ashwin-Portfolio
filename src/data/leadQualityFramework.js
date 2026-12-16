// Shared by the framework page and scripts/build-resource-pdfs.js.
export const stages = [
  {
    number: '01',
    title: 'Acquisition',
    system: 'Meta & Google',
    summary: 'Capture acquisition signals at campaign and ad set level, with source data that survives the handoff.',
    metrics: ['CPL by campaign and ad set', 'CTR and CPM', 'Lead volume', 'Form completion rate', 'UTM / source tagging'],
    good: 'Every campaign, ad set and creative variant follows a consistent UTM structure into a dedicated CRM property.',
    breaks: 'Redirects strip UTMs, forms fail to pass hidden fields, or naming conventions change and orphan historical data.',
  },
  {
    number: '02',
    title: 'Qualification',
    system: 'HubSpot',
    summary: 'Turn lead volume into a trustworthy quality signal by scoring and qualifying leads consistently.',
    metrics: ['Lead score at intake', 'MQL → SQL conversion rate', 'Disqualification reason by source', 'Speed to first touch'],
    good: 'Disqualification reasons are required and reviewed by source so acquisition problems can be separated from sales problems.',
    breaks: 'Sales marks leads unqualified without a reason, removing the data marketing needs to improve targeting.',
  },
  {
    number: '03',
    title: 'Conversion',
    system: 'HubSpot & CRM',
    summary: 'Connect qualified leads to opportunities and revenue so channel quality can be judged commercially.',
    metrics: ['Opportunity → closed won rate', 'Average deal value by source', 'Sales cycle length by source', 'Win / loss reason'],
    good: 'Closed won deals can be traced back to their original source without manual lookup.',
    breaks: 'Last touch overwrites the original source and silently removes the campaign that generated the lead.',
  },
  {
    number: '04',
    title: 'Attribution',
    system: 'Revenue reporting',
    summary: 'Put acquisition cost and closed revenue into the same view so budget decisions reflect commercial outcomes.',
    metrics: ['Revenue by campaign', 'CAC by channel', 'CAC : LTV ratio', 'True cost per customer'],
    good: 'Revenue and CAC : LTV are reported by channel on the same cadence as ad spend.',
    breaks: 'Attribution is reviewed too late, so budget continues flowing into channels before their true economics are understood.',
  },
]

export const flow = [
  ['Campaign / ad set', 'Meta / Google', 'UTM → HubSpot source property'],
  ['Lead score, MQL / SQL status', 'HubSpot', 'Deal level source field'],
  ['Deal value, close date', 'HubSpot / CRM', 'Revenue by source report'],
  ['CAC, CAC : LTV', 'Revenue reporting', 'Feeds back into budget allocation'],
]

export const practice = [
  'capture CPL, CPM, CTR and volume with UTM tagging.',
  'score leads consistently and log disqualification reasons by source.',
  'track deal value, cycle length and win/loss reason back to source.',
  'report revenue and CAC:LTV by channel and let economics drive budget.',
]
