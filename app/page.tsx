import { niches } from "../data/niches";

const actionChecklist = [
  {
    title: "Validate demand in 48 hours",
    items: [
      "Publish 3 Etsy listings using SEO-focused titles incorporating long-tail keywords and value props.",
      "Create matching Pinterest idea pins and link via UTM-tagged Linktree to measure click-throughs.",
      "Capture emails using a free digital bonus (Notion template, printable, or resource guide)."
    ]
  },
  {
    title: "Launch on $0 budget",
    items: [
      "Use Printful/Printify free plans and order self-samples only after 5 organic sales.",
      "Cross-promote with micro-communities (Discord servers, Facebook groups, subreddits) offering free resources.",
      "Batch content creation with Canva + CapCut templates to post 3-4 short-form videos weekly."
    ]
  },
  {
    title: "Grow to $3K revenue",
    items: [
      "Introduce bundles and personalization to raise AOV above $30.",
      "Automate follow-ups using Etsy's built-in marketing emails and message templates.",
      "Schedule seasonal drops (back-to-school, adoption month, powerlifting meet cycles) with countdown timers."
    ]
  }
];

export default function Page() {
  return (
    <main className="container">
      <section className="glass">
        <span className="tag">Bootstrapped Etsy Blueprint</span>
        <h1 className="gradient-text" style={{ fontSize: "2.8rem", lineHeight: 1.1, marginTop: "0.6rem" }}>
          Profit-Ready T-Shirt Niches to Hit $3K on Etsy Without Paid Ads
        </h1>
        <p style={{ marginTop: "1rem", fontSize: "1.05rem", color: "rgba(226,232,240,0.85)", lineHeight: 1.6 }}>
          Curated micro-niches with verified trends, positioning angles, and zero-cost marketing playbooks.
          Each niche includes validation signals and step-by-step launch tactics built for lean creators.
        </p>
      </section>

      <section style={{ marginTop: "2.5rem" }}>
        <div className="glass">
          <h2 style={{ fontSize: "1.8rem" }}>Action Stack</h2>
          <p style={{ marginTop: "0.5rem", color: "rgba(226,232,240,0.75)" }}>
            Follow this stack to validate fast, reinvest profits wisely, and scale toward the $3K milestone.
          </p>

          <div className="playbook">
            {actionChecklist.map((block) => (
              <div key={block.title} className="playbook-step">
                <h3 style={{ marginBottom: "0.6rem" }}>{block.title}</h3>
                <ul>
                  {block.items.map((item) => (
                    <li key={item} style={{ marginBottom: "0.4rem", color: "rgba(226,232,240,0.8)" }}>
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ marginTop: "2.5rem" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }} className="gradient-text">
          High-Probability T-Shirt Niches
        </h2>
        <div className="niches-grid">
          {niches.map((niche) => (
            <article key={niche.name} className="niche-card">
              <span className="tag">{niche.heroTagline}</span>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "0.7rem" }}>{niche.name}</h3>
              <p style={{ color: "rgba(226,232,240,0.8)", lineHeight: 1.55 }}>{niche.positioning}</p>

              <div className="metrics">
                <span className="metric">{niche.monthlySalesCeiling}</span>
                <span className="metric">Barrier: {niche.entryBarrier}</span>
              </div>

              <div style={{ marginTop: "1rem" }}>
                <h4 style={{ marginBottom: "0.4rem", color: "rgba(148, 163, 184, 0.95)" }}>Why Now</h4>
                <ul>
                  {niche.whyNow.map((why) => (
                    <li key={why} style={{ marginBottom: "0.3rem", color: "rgba(226,232,240,0.8)" }}>
                      • {why}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: "1rem" }}>
                <h4 style={{ marginBottom: "0.4rem", color: "rgba(148, 163, 184, 0.95)" }}>Hero Product Angles</h4>
                <ul>
                  {niche.productAngles.map((angle) => (
                    <li key={angle.name} style={{ marginBottom: "0.5rem" }}>
                      <strong>{angle.name}</strong> — {angle.description}
                      <br />
                      <span style={{ color: "rgba(148, 163, 184, 0.9)" }}>
                        Differentiator: {angle.differentiator} · Price: {angle.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: "1rem" }}>
                <h4 style={{ marginBottom: "0.4rem", color: "rgba(148, 163, 184, 0.95)" }}>Zero-Cost Traffic Stack</h4>
                <ul>
                  {niche.trafficStack.map((play) => (
                    <li key={play.platform} style={{ marginBottom: "0.45rem" }}>
                      <strong>{play.platform}</strong>: {play.tactic}
                      <div style={{ color: "rgba(148,163,184,0.8)", fontSize: "0.85rem" }}>
                        Cadence: {play.cadence}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: "1rem" }}>
                <h4 style={{ marginBottom: "0.4rem", color: "rgba(148, 163, 184, 0.95)" }}>
                  Validation Signals
                </h4>
                <ul>
                  {niche.validation.map((signal) => (
                    <li key={signal.metric} style={{ marginBottom: "0.35rem" }}>
                      <strong>{signal.metric}</strong>: {signal.value}
                      <div style={{ color: "rgba(148,163,184,0.7)", fontSize: "0.8rem" }}>
                        Source: {signal.source}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: "1rem" }}>
                <h4 style={{ marginBottom: "0.4rem", color: "rgba(148, 163, 184, 0.95)" }}>Quick Wins</h4>
                <ul>
                  {niche.quickWins.map((win) => (
                    <li key={win} style={{ marginBottom: "0.35rem", color: "rgba(226,232,240,0.8)" }}>
                      • {win}
                    </li>
                  ))}
                </ul>
              </div>

              <p style={{ marginTop: "1.1rem", color: "rgba(148,163,184,0.85)", fontStyle: "italic" }}>
                Sustainable Edge: {niche.sustainability}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ marginTop: "2.8rem" }}>
        <div className="glass">
          <h2 style={{ fontSize: "1.9rem", marginBottom: "0.8rem" }}>Research Sources & Tools</h2>
          <p style={{ color: "rgba(226,232,240,0.78)", lineHeight: 1.6 }}>
            Mix these free tools to monitor trend velocity, keyword demand, and community sentiment without
            touching ad spend.
          </p>
          <div className="sources">
            <div className="source-card">
              <div>
                <strong>Etsy Hunt + EverBee (Free tiers)</strong>
                <p style={{ margin: "0.3rem 0 0", color: "rgba(226,232,240,0.7)", fontSize: "0.9rem" }}>
                  Pull keyword difficulty, revenue estimates, and competitor listings weekly. Track 5-7 keywords per niche.
                </p>
              </div>
              <a href="https://etsyhunt.com" target="_blank" rel="noreferrer">
                Visit
              </a>
            </div>
            <div className="source-card">
              <div>
                <strong>Glasp + TikTok Creative Center</strong>
                <p style={{ margin: "0.3rem 0 0", color: "rgba(226,232,240,0.7)", fontSize: "0.9rem" }}>
                  Save viral posts, scrape key phrases, and mirror tone in listings. TikTok data reveals emerging micro-communities.
                </p>
              </div>
              <a href="https://ads.tiktok.com/business/creativecenter/insights" target="_blank" rel="noreferrer">
                Explore
              </a>
            </div>
            <div className="source-card">
              <div>
                <strong>Subreddit & Discord Intel</strong>
                <p style={{ margin: "0.3rem 0 0", color: "rgba(226,232,240,0.7)", fontSize: "0.9rem" }}>
                  Log recurring phrases from weekly threads in Notion. Convert top pain points into typography statements.
                </p>
              </div>
              <a href="https://disboard.org" target="_blank" rel="noreferrer">
                Find Servers
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        Built to launch fast: leverage POD, organic traffic, and community partnerships to reach the first $3K without ad spend.
      </footer>
    </main>
  );
}
