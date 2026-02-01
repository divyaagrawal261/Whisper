export default function RulesPage({ onNavigate }) {
  return (
    <div className="rules-container">
      <div className="rules-header">
        <button className="back-btn" onClick={() => onNavigate('landing')}>
          ← Back
        </button>
        <h1>📋 Our Sacred Space</h1>
        <p>Guidelines that protect freedom and foster genuine connection</p>
      </div>

      <div className="rules-intro">
        <p>
          Whisper is built on trust. We believe anonymity should empower authentic expression, 
          not enable harm. These guidelines protect everyone's right to share while maintaining 
          the safety and integrity of our community.
        </p>
      </div>

      <div className="rules-content">
        {/* What's Welcome */}
        <section className="rule-section welcome-section">
          <div className="section-icon">✅</div>
          <h2>What We Celebrate</h2>
          <ul>
            <li>
              <strong>Genuine Expression</strong>
              <span>Your true thoughts, feelings, and perspectives—no filter needed</span>
            </li>
            <li>
              <strong>Meaningful Questions</strong>
              <span>Ask for advice, seek wisdom, explore ideas together</span>
            </li>
            <li>
              <strong>Personal Stories</strong>
              <span>Share your experiences. Help others feel less alone</span>
            </li>
            <li>
              <strong>Supportive Community</strong>
              <span>Empathy, kindness, and thoughtful responses welcome</span>
            </li>
            <li>
              <strong>Diverse Perspectives</strong>
              <span>Different opinions strengthen our understanding</span>
            </li>
            <li>
              <strong>Creative Expression</strong>
              <span>Poetry, art, philosophy, and unconventional thoughts shine here</span>
            </li>
          </ul>
        </section>

        {/* What's Not Allowed */}
        <section className="rule-section warning-section">
          <div className="section-icon">❌</div>
          <h2>What We Don't Allow</h2>
          <ul>
            <li>
              <strong>Hate Speech</strong>
              <span>Content targeting individuals or groups based on identity</span>
            </li>
            <li>
              <strong>Harassment & Bullying</strong>
              <span>Personal attacks and deliberate cruelty have no place here</span>
            </li>
            <li>
              <strong>Spam & Promotion</strong>
              <span>This is not a marketplace. No ads, links, or commercial content</span>
            </li>
            <li>
              <strong>Misinformation</strong>
              <span>Deliberately false or misleading claims that cause harm</span>
            </li>
            <li>
              <strong>Explicit Content</strong>
              <span>Sexual content, pornography, or graphic violence</span>
            </li>
            <li>
              <strong>Illegal Activity</strong>
              <span>We won't facilitate anything illegal or directly harmful</span>
            </li>
            <li>
              <strong>Privacy Violations</strong>
              <span>No doxxing, sharing personal info, or exposing identities</span>
            </li>
            <li>
              <strong>Discrimination</strong>
              <span>Bigotry based on race, gender, orientation, religion, or disability</span>
            </li>
          </ul>
        </section>

        {/* Our Commitment */}
        <section className="rule-section commitment-section">
          <div className="section-icon">🛡️</div>
          <h2>Our Commitment to You</h2>
          <p>
            We maintain Whisper as a sanctuary for authentic expression. Our moderation team works 
            24/7 to remove content that violates these guidelines. We take your privacy seriously—
            we don't store identifiable information, and we never share data with third parties.
          </p>
          <p>
            Your voice matters. Your anonymity is protected. Your thoughts deserve to be heard.
          </p>
        </section>

        {/* Moderation */}
        <section className="rule-section moderation-section">
          <div className="section-icon">⚖️</div>
          <h2>How We Moderate</h2>
          <div className="moderation-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h4>Review</h4>
              <p>Our team carefully reviews each case to ensure fairness</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h4>Action</h4>
              <p>Violations are removed. Repeat offenders may face temporary or permanent blocks</p>
            </div>
          </div>
        </section>

        {/* Why It Matters */}
        <section className="rule-section ethics-section">
          <div className="section-icon">💡</div>
          <h2>Why This Matters</h2>
          <p>
            Anonymity is precious. It's freedom. But with great freedom comes great responsibility.
          </p>
          <p>
            These rules exist so that everyone can share their authentic self without fear of 
            judgment, harassment, or harm. We're building something rare: a space where honesty 
            thrives alongside respect.
          </p>
          <p className="closing-message">
            Thank you for being part of something special. Your contribution—your honesty, 
            your empathy, your voice—helps create the kind of community we all deserve.
          </p>
        </section>
      </div>

      <div className="rules-cta">
        <button 
          className="cta-btn primary-btn"
          onClick={() => onNavigate('comments')}
        >
          I Understand & I'm Ready to Share
        </button>
      </div>
    </div>
  )
}
