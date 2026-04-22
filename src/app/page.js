import InteractiveDemo from "./components/InteractiveDemo";

export default function Home() {
  return (
    <>
      {/* ── Navigation ── */}
      <header className="nav">
        <div className="container nav-inner">
          <a href="/" className="nav-logo">
            sero
          </a>
          <nav className="nav-links" id="nav-links">
            <a href="#features" className="nav-link">
              Features
            </a>
            <a href="#how" className="nav-link">
              How It Works
            </a>
            <a href="#demo" className="nav-link">
              Demo
            </a>
            <a href="#" className="nav-cta">
              Get Early Access
            </a>
          </nav>
          <button
            className="nav-toggle"
            aria-label="Toggle navigation"
            id="nav-toggle"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <main>
        {/* ── Hero ── */}
        <section className="hero">
          <div className="container">
            <div className="hero-grid">
              <div className="fade-in">
                <div className="hero-eyebrow">The New Standard</div>
                <h1 className="hero-title">
                  Split the bill,
                  <br />
                  <span className="accent">not the friendship.</span>
                </h1>
                <p className="hero-desc">
                  Snap a photo of the receipt. Everyone claims their own items.
                  Sero handles the math — no more chasing, no more guessing, no
                  more doing all the work yourself.
                </p>
                <div className="hero-actions">
                  <button className="btn-primary">Get Early Access</button>
                  <a href="#how" className="btn-secondary">
                    How It Works
                  </a>
                </div>
              </div>

              <div className="phone-mockup-wrapper fade-in fade-in-delay-2">
                <div className="phone-mockup">
                  <div className="phone-status-bar">
                    <span className="phone-time">9:41</span>
                    <div className="phone-indicators">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>

                  <div className="mock-bill-header">
                    <span className="mock-bill-name">Dinner at Nobu</span>
                    <span className="mock-bill-total">$145.20</span>
                  </div>

                  <div className="mock-items">
                    <div className="mock-item claimed-you">
                      <div className="mock-item-left">
                        <span className="mock-item-name">Spicy Tuna Roll</span>
                        <span className="mock-item-price">$18.00</span>
                      </div>
                      <span className="mock-item-tag">You</span>
                    </div>
                    <div className="mock-item claimed-other">
                      <div className="mock-item-left">
                        <span className="mock-item-name">Wagyu Tacos</span>
                        <span className="mock-item-price">$34.00</span>
                      </div>
                      <span className="mock-item-tag">Alex</span>
                    </div>
                    <div className="mock-item unclaimed">
                      <div className="mock-item-left">
                        <span className="mock-item-name">Miso Soup</span>
                        <span className="mock-item-price">$6.00</span>
                      </div>
                      <span className="mock-item-tag">Claim</span>
                    </div>
                    <div className="mock-item claimed-you">
                      <div className="mock-item-left">
                        <span className="mock-item-name">Edamame</span>
                        <span className="mock-item-price">$8.00</span>
                      </div>
                      <span className="mock-item-tag">You</span>
                    </div>
                  </div>

                  <div className="mock-progress">
                    <div className="mock-progress-bar">
                      <div
                        className="mock-progress-fill"
                        style={{ width: "75%" }}
                      ></div>
                    </div>
                    <span className="mock-progress-text">
                      3 of 4 items claimed
                    </span>
                  </div>

                  <div className="mock-confirm-btn">Confirm Claims</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Features Comparison ── */}
        <section id="features" className="features">
          <div className="container">
            <div className="section-label">Why Sero</div>
            <h2 className="section-title">
              Stop doing the math. Stop chasing people.
            </h2>

            <div className="comparison-grid">
              <div className="comparison-card">
                <div className="card-label old">The Old Way</div>
                <h3 className="card-title">Manual &amp; Frustrating</h3>
                <ul className="feature-list">
                  <li className="feature-item">
                    <span className="feature-icon cross">✕</span>
                    <span>
                      Upload the bill and type every single item in manually
                    </span>
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon cross">✕</span>
                    <span>
                      Do the math yourself to figure out who owes what
                    </span>
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon cross">✕</span>
                    <span>
                      One person does all the work — every single time
                    </span>
                  </li>
                </ul>
              </div>

              <div className="comparison-card highlight">
                <div className="card-label new">The Sero Way</div>
                <h3 className="card-title">Snap, Claim, Done.</h3>
                <ul className="feature-list">
                  <li className="feature-item">
                    <span className="feature-icon check">✓</span>
                    <span>
                      <strong>AI Itemization:</strong> Snap the receipt, items
                      are extracted instantly
                    </span>
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon check">✓</span>
                    <span>
                      <strong>Collaborative Claims:</strong> Everyone claims
                      their own items on their phone
                    </span>
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon check">✓</span>
                    <span>
                      <strong>Auto-Split:</strong> Sero does the math as soon as
                      everyone confirms
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── How It Works ── */}
        <section id="how" className="how-it-works">
          <div className="container">
            <div className="section-label">Process</div>
            <h2 className="section-title">Three steps. Zero friction.</h2>

            <div className="steps-grid">
              <div className="step-card">
                <span className="step-number">01</span>
                <h3 className="step-title">Scan the receipt</h3>
                <p className="step-desc">
                  Take a photo of any receipt. Sero&apos;s OCR extracts every line
                  item, price, and tax automatically.
                </p>
              </div>
              <div className="step-card">
                <span className="step-number">02</span>
                <h3 className="step-title">Everyone claims</h3>
                <p className="step-desc">
                  Share the bill with your group. Each person opens it on their
                  phone and claims the items they ordered.
                </p>
              </div>
              <div className="step-card">
                <span className="step-number">03</span>
                <h3 className="step-title">Settle up</h3>
                <p className="step-desc">
                  Sero calculates each person&apos;s share including tax and tip
                  proportionally. One tap to settle.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Interactive Demo ── */}
        <InteractiveDemo />
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="footer-logo">sero</div>
            <p className="footer-text">Making group expenses effortless.</p>
          </div>
          <div className="footer-links">
            <a href="#features" className="footer-link">
              Features
            </a>
            <a href="#how" className="footer-link">
              How It Works
            </a>
            <a href="#demo" className="footer-link">
              Demo
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
