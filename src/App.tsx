import './App.css'

const offerCards = [
  {
    title: 'Launch-week websites',
    body: 'Fast, polished landing pages for campaigns, services, events, and local businesses — designed to convert without months of faffing about.',
  },
  {
    title: 'No-CMS by design',
    body: 'If the content barely changes, we keep it simple. Fewer moving parts, fewer plugins, fewer “why is this broken?” surprises.',
  },
  {
    title: 'Built for speed',
    body: 'Static-first delivery means excellent load times, lower hosting overhead, and a cleaner path from idea to public URL.',
  },
]

const process = [
  'Moodboard and direction in a day',
  'Homepage concept by the next working session',
  'Copy shaping and CTA refinement',
  'Responsive build and polish',
  'GitHub Pages deployment on your domain',
]

const proof = [
  { value: '48 hrs', label: 'for a sharp first cut' },
  { value: '0 CMS', label: 'when one would just get in the way' },
  { value: '100%', label: 'custom look, no template stink' },
]

function App() {
  return (
    <main className="site-shell">
      <section className="hero-panel">
        <div className="topline">
          <span className="eyebrow">Torquay, Victoria · Surf Coast launch partner</span>
          <a className="mini-link" href="mailto:mark@gr8ful.dev?subject=Torquay%20marketing%20site%20demo">
            Let’s make one →
          </a>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">Marketing sites with a pulse</p>
            <h1>
              Ship a slick
              <br />
              coastal-brand website
              <br />
              absurdly fast.
            </h1>
            <p className="lede">
              For service businesses, campaigns, launches, and local operators around Torquay who need something polished and persuasive — not a lumbering CMS project.
            </p>

            <div className="cta-row">
              <a className="cta primary" href="mailto:mark@gr8ful.dev?subject=I%20want%20a%20fast%20marketing%20site">
                Book the fast lane
              </a>
              <a className="cta secondary" href="#how-it-works">
                See how it lands
              </a>
            </div>

            <div className="proof-strip" aria-label="Key benefits">
              {proof.map((item) => (
                <article key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="sun" />
            <div className="glass-card orbit orbit-a">
              <span>Fast concept</span>
              <strong>Day 1</strong>
            </div>
            <div className="glass-card orbit orbit-b">
              <span>Client delight</span>
              <strong>Built in</strong>
            </div>
            <div className="glass-card orbit orbit-c">
              <span>Deploy</span>
              <strong>GitHub Pages</strong>
            </div>
            <div className="wave-stack">
              <div className="wave wave-one" />
              <div className="wave wave-two" />
              <div className="wave wave-three" />
            </div>
            <div className="postcard">
              <p>Concept direction</p>
              <h2>Sunlit, sharp, and local enough to feel real.</h2>
              <span>Torquay · Victoria · Australia</span>
            </div>
          </div>
        </div>
      </section>

      <section className="offer-band">
        {offerCards.map((card) => (
          <article key={card.title} className="offer-card">
            <p>{card.title}</p>
            <span>{card.body}</span>
          </article>
        ))}
      </section>

      <section className="split-section" id="how-it-works">
        <div className="section-heading">
          <p className="section-label">How this works</p>
          <h3>
            We treat the site like a campaign asset,
            <br />
            not a forever-software platform.
          </h3>
        </div>

        <div className="process-card">
          <ol>
            {process.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="closing-panel">
        <div>
          <p className="section-label">Why this wins</p>
          <h3>No plugin soup. No admin maze. No six-week brochure site.</h3>
          <p>
            Just a convincing, high-performance website that feels deliberate, loads quickly, and gets your offer in front of people while the momentum is still warm.
          </p>
        </div>

        <a className="closing-cta" href="mailto:mark@gr8ful.dev?subject=Show%20me%20the%20Torquay%20demo">
          Ask for the live build
        </a>
      </section>
    </main>
  )
}

export default App
