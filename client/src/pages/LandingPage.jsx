export default function LandingPage({ onNavigate }) {
  return (
    <div className="landing-container">
      <div className="landing-content">
        {/* Hero Section */}
        <div className="landing-hero">
          <div className="landing-header">
            <h1 className="landing-title">🗣️ Whisper</h1>
            <p className="landing-subtitle">Where your inner voice finds freedom</p>
          </div>
          <p className="landing-description">
            A safe space to share your deepest thoughts, wildest dreams, and most honest feelings. 
            No judgment. No trace. Just you, your thoughts, and a community that listens.
          </p>
        </div>

        {/* Features Grid */}
        <div className="landing-features">
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Complete Anonymity</h3>
            <p>No login required. No tracking. No identification. Your thoughts remain truly yours and yours alone.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎤</div>
            <h3>A Voice Without a Face</h3>
            <p>Express yourself freely without fear of judgment. Let your authentic thoughts be heard by everyone.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌍</div>
            <h3>Connect with Others</h3>
            <p>Read what others are thinking. Discover shared perspectives. Feel less alone in your thoughts.</p>
          </div>
        </div>

        {/* Why Whisper Section */}
        <section className="why-section">
          <h2>Why Choose Whisper?</h2>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-number">01</div>
              <h4>Your Privacy Matters</h4>
              <p>We don't store personal data or IP addresses. Each thought exists independently, untraceable to its author.</p>
            </div>
            <div className="why-card">
              <div className="why-number">02</div>
              <h4>Judgment-Free Zone</h4>
              <p>Whether it's anger, sadness, joy, or confusion—every emotion is welcome here. No one knows who you are.</p>
            </div>
            <div className="why-card">
              <div className="why-number">03</div>
              <h4>Real Community</h4>
              <p>Connect with thousands sharing their authentic selves. Find comfort in knowing others feel the same way.</p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <div className="landing-cta">
          <button 
            className="cta-btn primary-btn"
            onClick={() => onNavigate('comments')}
          >
            Start Sharing Your Thoughts
          </button>
          <button 
            className="cta-btn secondary-btn"
            onClick={() => onNavigate('rules')}
          >
            Learn Our Guidelines
          </button>
        </div>

        {/* Quote Section */}
        <div className="landing-quote">
          <p>"In a world that demands we wear masks, anonymity gives us permission to be real."</p>
          <span className="quote-author">— From the Whisper community</span>
        </div>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="stat-item">
            <span className="stat-number">10K+</span>
            <span className="stat-label">Thoughts Shared</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Anonymous</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Always Open</span>
          </div>
        </section>
      </div>
    </div>
  )
}
