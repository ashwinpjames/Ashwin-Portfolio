const googleReviewUrl = 'https://search.google.com/local/writereview?placeid=ChIJn3EsesSYBK4RKmOOSOVoEI8'

const testimonials = [
  ['MA', 'Muhammed Ashar', 'Direct Manager · February 13, 2026', 'I have had the pleasure of working with Aswin and can confidently say that he is exceptional at problem solving and strategic thinking. He brings a rare combination of analytical depth and creative insight to performance marketing.', 'https://www.linkedin.com/in/ashwin-james', ''],
  ['DS', 'Deeksha S', 'Operations Manager · Reliance · July 13, 2026', 'I had the pleasure of working closely with Ashwin at Reliance, and it was a great experience collaborating with someone who is both highly skilled and genuinely committed to delivering results.', 'https://www.linkedin.com/in/ashwin-james', ''],
  ['HF', 'Highrange Flavours Idukki', 'Google Review', 'Really happy with the work Ashwin did for Highrange Flavours Idukki. He helped us build our website and is also handling our digital marketing. What I liked most is that he focuses on actual results, not...', 'https://goo.gl/maps/qUUn8BM3J9aDGxPD9?g_st=ac', '', 'https://highrangeflavoursidukki.com'],
]

function Cards({ hidden = false }) {
  return <div className="testimonial-set" aria-hidden={hidden}>{testimonials.map(([initials, role, company, quote, url, image, websiteUrl]) => <figure className="testimonial-card surface" key={`${initials}-${company}`}><div><div className="stars" aria-label="Five out of five stars">★★★★★</div><blockquote>“{quote}”</blockquote></div><figcaption>{image ? <a className="testimonial-profile" href={url} target="_blank" rel="noreferrer" aria-label={`View ${role} LinkedIn profile`}><img src={image} alt="" loading="lazy" referrerPolicy="no-referrer" /></a> : <span>{initials}</span>}<div><strong>{websiteUrl ? <a href={websiteUrl} target="_blank" rel="noreferrer">{role}</a> : role}</strong><small>{company}</small>{url && <a className="recommendation-link" href={url} target="_blank" rel="noreferrer">{url.includes('linkedin.com') ? 'LinkedIn · View Recommendation ↗' : 'Google · Read full review ↗'}</a>}</div></figcaption></figure>)}</div>
}

export default function Testimonials() {
  return <section id="testimonials" className="home-section testimonials-section"><div className="container"><div className="section-heading split-heading reveal-home"><div><p className="home-eyebrow">Client perspectives</p><h2>Results matter. So does the way we get there.</h2></div><div className="testimonials-heading-actions"><p>A few words from growth minded teams.</p><div className="google-review-actions"><a className="google-review-button" href={googleReviewUrl} target="_blank" rel="noreferrer" aria-label="Leave a Google review">Leave a Google review ↗</a></div></div></div></div><div className="testimonial-marquee" aria-label="Client reviews"><div className="testimonial-track"><Cards /><Cards hidden /></div></div></section>
}
