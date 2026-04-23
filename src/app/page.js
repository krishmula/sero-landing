import InteractiveDemo from "./components/InteractiveDemo";

export default function Home() {
  return (
    <>
      <div className="ambient-bg">
        <div className="ambient-blob blob-1"></div>
        <div className="ambient-blob blob-2"></div>
        <div className="ambient-blob blob-3"></div>
      </div>

      {/* ── Floating Pill Navbar ── */}
      <div className="nav-wrapper">
        <header className="nav">
          <a href="/" className="nav-logo">
            sero
          </a>
          <nav className="nav-right">
            <a href="#how" className="nav-link">
              How it works
            </a>
            <a href="#demo" className="nav-link">
              Demo
            </a>
            <a
              href="https://dljshmwlcho4w.cloudfront.net"
              className="nav-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open App
            </a>
          </nav>
        </header>
      </div>

      <main>
        {/* ── Hero ── */}
        <section className="hero container">
          <div className="pill-tag">The new, friendly way to split bills</div>
          <h1 className="hero-title">
            Split the bill, <em className="em">not the friendship.</em>
          </h1>
          <p className="hero-sub">
            No more math, no more chasing friends for money. Just snap a photo of
            the receipt and let everyone claim what they owe on their phones!
          </p>
          <a
            href="https://dljshmwlcho4w.cloudfront.net"
            className="btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Splitting for Free
          </a>

          <div className="hero-visual">
            <span className="floating-emoji emoji-1" role="img" aria-label="pizza">🍕</span>
            <span className="floating-emoji emoji-2" role="img" aria-label="money">💸</span>
            <span className="floating-emoji emoji-3" role="img" aria-label="cheers">🥂</span>
            
            <div className="phone">
              <div className="phone-bill-row">
                <span className="phone-bill-name">Dinner at Nobu</span>
                <span className="phone-bill-total">$145.20</span>
              </div>
              <div className="phone-items">
                <div className="p-item you">
                  <div>
                    <div className="p-item-name">Spicy Tuna Roll</div>
                    <div className="p-item-price">$18.00</div>
                  </div>
                  <span className="p-item-tag">You</span>
                </div>
                <div className="p-item other">
                  <div>
                    <div className="p-item-name">Wagyu Tacos</div>
                    <div className="p-item-price">$34.00</div>
                  </div>
                  <span className="p-item-tag">Alex</span>
                </div>
                <div className="p-item open">
                  <div>
                    <div className="p-item-name">Miso Soup</div>
                    <div className="p-item-price">$6.00</div>
                  </div>
                  <span className="p-item-tag">Claim</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── How It Works (Card-less Timeline) ── */}
        <section id="how" className="process-section container">
          <div className="process-header">
            <h2>Three simple steps!</h2>
          </div>

          <div className="process-timeline">
            <div className="process-step">
              <div className="process-content">
                <span className="process-number">01</span>
                <div className="process-icon">📸</div>
                <h3 className="process-title">Snap it</h3>
                <p className="process-desc">
                  Take a quick photo of any receipt. Our smart AI instantly
                  extracts all the items, prices, and tax!
                </p>
              </div>
              <div className="process-node"></div>
              <div className="process-spacer"></div>
            </div>

            <div className="process-step">
              <div className="process-content">
                <span className="process-number">02</span>
                <div className="process-icon">👇</div>
                <h3 className="process-title">Claim it</h3>
                <p className="process-desc">
                  Share the link with your friends. Everyone just taps on the
                  items they ordered right on their phones.
                </p>
              </div>
              <div className="process-node"></div>
              <div className="process-spacer"></div>
            </div>

            <div className="process-step">
              <div className="process-content">
                <span className="process-number">03</span>
                <div className="process-icon">✨</div>
                <h3 className="process-title">Settle up</h3>
                <p className="process-desc">
                  Sero automatically does the math (including tip and tax splits!)
                  so everyone knows exactly what they owe.
                </p>
              </div>
              <div className="process-node"></div>
              <div className="process-spacer"></div>
            </div>
          </div>
        </section>

        {/* ── Interactive Demo ── */}
        <InteractiveDemo />
      </main>

      {/* ── Footer ── */}
      <footer className="footer container">
        <div className="footer-logo">sero</div>
        <p className="footer-text">Making group expenses completely effortless.</p>
      </footer>
    </>
  );
}
