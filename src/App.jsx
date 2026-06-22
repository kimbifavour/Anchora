import React, { useState } from 'react';
import './App.css';
import heroImg from './assets/hero.png';
import beforeImg from './assets/before.png';
import duringImg from './assets/during.png';
import afterImg from './assets/after.png';

// Reusable SVG Icon Components
const HeartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const CompassIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>
);

const PaletteIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.7255 3.09032 17.1962 4.85857 19C5.03345 19.1749 5.09902 19.4318 5.0214 19.6707L4.73715 20.547C4.5494 21.126 5.02081 21.7126 5.62677 21.579L7.20019 21.2319C7.43981 21.179 7.69469 21.246 7.8711 21.4116C9.10344 21.7915 10.5117 22 12 22Z" />
    <circle cx="7.5" cy="10.5" r="1.5" fill="currentColor" />
    <circle cx="11.5" cy="7.5" r="1.5" fill="currentColor" />
    <circle cx="16.5" cy="9.5" r="1.5" fill="currentColor" />
  </svg>
);

const LeafIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z" />
    <path d="M9 22v-4" />
  </svg>
);

const AnchorIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5" r="3" />
    <line x1="12" y1="8" x2="12" y2="22" />
    <line x1="9" y1="11" x2="15" y2="11" />
    <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
  </svg>
);

const ChevronRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

// Organic Background Shapes (Leaves)
const FloatingLeaves = () => (
  <>
    <svg className="leaf-svg leaf-1" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z" />
    </svg>
    <svg className="leaf-svg leaf-2" width="160" height="160" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z" />
    </svg>
    <svg className="leaf-svg leaf-3" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z" />
    </svg>
    <svg className="leaf-svg leaf-4" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z" />
    </svg>
  </>
);

function App() {
  const [modalType, setModalType] = useState(null); // 'member' or 'team'
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', note: '' });

  const handleApplyClick = (type) => {
    setModalType(type);
    setFormSubmitted(false);
    setFormData({ name: '', email: '', note: '' });
  };

  const handleCloseModal = () => {
    setModalType(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setModalType(null);
    }, 2500);
  };

  return (
    <div className="anchora-app">
      {/* Header / Navbar */}
      <header className="navbar">
        <div className="logo-container">
          <div className="icon-wrapper" style={{ margin: 0, width: '40px', height: '40px' }}>
            <AnchorIcon />
          </div>
          <span className="logo-text">anchora</span>
        </div>
        <nav className="nav-links">
          <a href="#why" className="nav-link">Why Anchora</a>
          <a href="#about" className="nav-link">About Us</a>
          <a href="#tracks" className="nav-link">Tracks</a>
          <a href="#gains" className="nav-link">Benefits</a>
          <a href="#action" className="nav-link">Our Story</a>
          <a href="#resources" className="nav-link">Resources</a>
          <button onClick={() => handleApplyClick('member')} className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}>
            Join Now
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <FloatingLeaves />
        <div className="container grid-2">
          <div className="hero-content fade-in">
            <span className="hero-tagline">Rooted in Truth. Growing Together.</span>
            <h1 className="hero-title">Find a Community Where You Can Grow, Belong, and Be Fully Yourself.</h1>
            <p className="hero-subtitle">
              Anchora is a faith-centered community helping students and young adults navigate life, nurture their mental wellbeing, express their creativity, and grow in their faith.
            </p>
            <div className="hero-actions">
              <button onClick={() => handleApplyClick('member')} className="btn btn-primary">Join the Community</button>
              <a href="#why" className="btn btn-secondary">Learn More</a>
            </div>
          </div>
          <div className="hero-image-wrapper fade-in" style={{ animationDelay: '0.2s' }}>
            <img src={heroImg} alt="Diverse young African adults laughing together on a rooftop" />
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section id="why" className="problem-section">
        <div className="container">
          <div className="problem-header">
            <h2>Why Anchora Exists</h2>
          </div>
          <div className="grid-3">
            <div className="stat-box">
              <div className="stat-number">40%</div>
              <div className="stat-desc">of university students in Cameroon experience anxiety.</div>
            </div>
            <div className="stat-box" style={{ animationDelay: '0.1s' }}>
              <div className="stat-number">30%</div>
              <div className="stat-desc">experience symptoms of depression.</div>
            </div>
            <div className="stat-box" style={{ animationDelay: '0.2s' }}>
              <div className="stat-number">Millions</div>
              <div className="stat-desc">across Africa struggle silently with loneliness and burnout.</div>
            </div>
          </div>
          <p className="problem-text">
            Many students are trying to succeed academically while quietly battling stress, isolation, uncertainty, and a lack of meaningful support. Existing solutions are often inaccessible, fragmented, or fail to address both emotional and spiritual wellbeing.
          </p>
        </div>
      </section>

      {/* What is Anchora Section */}
      <section id="about" className="about-section">
        <FloatingLeaves />
        <div className="container">
          <div className="section-intro">
            <h2>More Than an App. A Community.</h2>
            <p style={{ fontSize: '1.1rem', marginTop: '1rem' }}>
              Anchora exists to bridge the gap between mental wellbeing, authentic community, and Biblical truth. Technology serves as a tool for connection, but the heart of Anchora is real relationships, mentorship, and in-person experiences that help young people flourish.
            </p>
          </div>
          <div className="grid-4">
            <div className="feature-card">
              <div className="icon-wrapper"><UsersIcon /></div>
              <h3>Community</h3>
              <p>Find belonging among people who genuinely care.</p>
            </div>
            <div className="feature-card">
              <div className="icon-wrapper"><HeartIcon /></div>
              <h3>Mental Wellbeing</h3>
              <p>Learn healthy ways to navigate life's challenges.</p>
            </div>
            <div className="feature-card">
              <div className="icon-wrapper"><CompassIcon /></div>
              <h3>Faith</h3>
              <p>Grow through Biblical wisdom and spiritual formation.</p>
            </div>
            <div className="feature-card">
              <div className="icon-wrapper"><PaletteIcon /></div>
              <h3>Creative Expression</h3>
              <p>Tell your story through art, videography, writing, and creativity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Tracks Section */}
      <section id="tracks" className="tracks-section">
        <div className="container">
          <div className="section-intro">
            <h2>Choose Your Journey</h2>
            <p>Every story is unique. Discover structured pathways designed to support you exactly where you are.</p>
          </div>
          <div className="grid-4">
            {/* Growth */}
            <div className="track-card">
              <div className="track-header">
                <span className="track-tag tag-growth">Growth</span>
                <h3>Growth Track</h3>
                <p>Purpose, identity, discipline, leadership, and personal development.</p>
              </div>
              <div onClick={() => handleApplyClick('member')} className="track-footer">
                <span>Start Journey</span>
                <ChevronRight />
              </div>
            </div>
            {/* Support */}
            <div className="track-card">
              <div className="track-header">
                <span className="track-tag tag-support">Support</span>
                <h3>Support Track</h3>
                <p>Mental wellbeing, peer circles, resilience, and navigating life's challenges.</p>
              </div>
              <div onClick={() => handleApplyClick('member')} className="track-footer">
                <span>Start Journey</span>
                <ChevronRight />
              </div>
            </div>
            {/* Expression */}
            <div className="track-card">
              <div className="track-header">
                <span className="track-tag tag-expression">Expression</span>
                <h3>Expression Track</h3>
                <p>Videography, storytelling, writing, photography, and creative expression.</p>
              </div>
              <div onClick={() => handleApplyClick('member')} className="track-footer">
                <span>Start Journey</span>
                <ChevronRight />
              </div>
            </div>
            {/* Faith */}
            <div className="track-card">
              <div className="track-header">
                <span className="track-tag tag-faith">Faith</span>
                <h3>Faith Track</h3>
                <p>Bible studies, mentorship, prayer, and spiritual growth.</p>
              </div>
              <div onClick={() => handleApplyClick('member')} className="track-footer">
                <span>Start Journey</span>
                <ChevronRight />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Members Gain Section */}
      <section id="gains" className="gain-section">
        <div className="container">
          <div className="section-intro">
            <h2>What You'll Find Here</h2>
            <p>Joining Anchora is an investment in your personal, emotional, and spiritual foundation.</p>
          </div>
          <div className="gain-list">
            <div className="gain-item">
              <div className="gain-icon"><UsersIcon /></div>
              <span className="gain-text">A community of builders and visionaries.</span>
            </div>
            <div className="gain-item">
              <div className="gain-icon"><HeartIcon /></div>
              <span className="gain-text">Genuine friendships and belonging.</span>
            </div>
            <div className="gain-item">
              <div className="gain-icon"><PaletteIcon /></div>
              <span className="gain-text">A safe space to express yourself.</span>
            </div>
            <div className="gain-item">
              <div className="gain-icon"><CompassIcon /></div>
              <span className="gain-text">Faith-centered guidance.</span>
            </div>
            <div className="gain-item">
              <div className="gain-icon"><LeafIcon /></div>
              <span className="gain-text">Opportunities to learn and create.</span>
            </div>
            <div className="gain-item">
              <div className="gain-icon"><AnchorIcon /></div>
              <span className="gain-text">Mentorship and accountability.</span>
            </div>
            <div className="gain-item">
              <div className="gain-icon"><PaletteIcon /></div>
              <span className="gain-text">Skills that can become future opportunities.</span>
            </div>
            <div className="gain-item">
              <div className="gain-icon"><HeartIcon /></div>
              <span className="gain-text">Long-term personal, emotional, and spiritual growth.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Community in Action Section */}
      <section id="action" className="action-section">
        <FloatingLeaves />
        <div className="container">
          <div className="section-intro">
            <h2>Community in Action</h2>
            <p>See how the journey unfolds from isolation to creative expression and leadership.</p>
          </div>
          <div className="action-timeline">
            {/* Before */}
            <div className="action-panel">
              <span className="action-step">Before</span>
              <div className="action-image-container">
                <img src={beforeImg} alt="Student sitting alone in a dimly lit room, overwhelmed" />
              </div>
              <div className="action-details">
                <h3>Disconnected & Stressed</h3>
                <p>A student alone in a messy room, feeling overwhelmed by pressure and disconnected from meaningful support systems.</p>
              </div>
            </div>
            {/* During */}
            <div className="action-panel">
              <span className="action-step" style={{ backgroundColor: 'var(--color-terracotta)' }}>During</span>
              <div className="action-image-container">
                <img src={duringImg} alt="Young adults chatting and working together in a rooftop garden café" />
              </div>
              <div className="action-details">
                <h3>Creating & Sharing</h3>
                <p>An Anchora meetup in a cozy rooftop café, sitting in meaningful conversations, sketching, laughing, and building relationships.</p>
              </div>
            </div>
            {/* After */}
            <div className="action-panel">
              <span className="action-step" style={{ backgroundColor: '#A7B8A5', color: 'var(--color-forest)' }}>After</span>
              <div className="action-image-container">
                <img src={afterImg} alt="Confident, smiling student holding a camera in a sunlit garden" />
              </div>
              <div className="action-details">
                <h3>Flourishing & Leading</h3>
                <p>The student now thriving—confident, emotionally healthy, connected, active in photography, and helping others along the way.</p>
              </div>
            </div>
          </div>
          <h3 className="action-caption">From surviving to flourishing.</h3>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="resources-section">
        <div className="container">
          <div className="section-intro">
            <h2>You Don't Have to Do This Alone</h2>
            <p>Access carefully curated tools, articles, and networks to assist you on your path to mental and spiritual resilience.</p>
          </div>
          <div className="grid-3">
            <div className="resource-card">
              <h3>Support & Guidance</h3>
              <ul>
                <li><a href="#resources">Mental Health Resources <ChevronRight /></a></li>
                <li><a href="#resources">Crisis Hotlines & Contacts <ChevronRight /></a></li>
                <li><a href="#resources">Faith-Based Wellbeing Guides <ChevronRight /></a></li>
              </ul>
            </div>
            <div className="resource-card">
              <h3>Reading & Learning</h3>
              <ul>
                <li><a href="#resources">Helpful Articles & Essays <ChevronRight /></a></li>
                <li><a href="#resources">Recommended Books & Devotionals <ChevronRight /></a></li>
                <li><a href="#resources">Anchora Podcasts & Media <ChevronRight /></a></li>
              </ul>
            </div>
            <div className="resource-card">
              <h3>Creative Expression</h3>
              <ul>
                <li><a href="#resources">Journaling Prompts & Templates <ChevronRight /></a></li>
                <li><a href="#resources">Artistic Storytelling Tools <ChevronRight /></a></li>
                <li><a href="#resources">Photography & Video Guides <ChevronRight /></a></li>
              </ul>
            </div>
          </div>
          <div className="resource-disclaimer">
            <strong>Disclaimer:</strong> Anchora is a community and support network designed to promote personal, emotional, and spiritual growth. We are not a medical provider and our programs do not replace professional medical or mental health care.
          </div>
        </div>
      </section>

      {/* Join the Community Section */}
      <section id="join" className="join-section">
        <div className="container">
          <div className="section-intro">
            <h2>Become Part of Anchora</h2>
            <p>Step out of isolation and join a community dedicated to growing together in faith, resilience, and creativity.</p>
          </div>
          <div className="join-grid">
            <div className="join-card">
              <div className="join-card-header">
                <h3>Join as a Member</h3>
                <p>For students and young adults seeking authentic growth, mentorship, community circles, and creative expression.</p>
              </div>
              <button onClick={() => handleApplyClick('member')} className="btn btn-terracotta" style={{ marginTop: '2rem' }}>Apply as a Member</button>
            </div>
            <div className="join-card">
              <div className="join-card-header">
                <h3>Join the Team</h3>
                <p>For mentors, group leaders, creatives, mental health professionals, and individuals passionate about helping young adults flourish.</p>
              </div>
              <button onClick={() => handleApplyClick('team')} className="btn btn-secondary" style={{ borderColor: 'var(--color-cream)', color: 'var(--color-cream)', marginTop: '2rem' }}>Apply to the Team</button>
            </div>
          </div>
          <div className="join-note">
            "To preserve Anchora's mission and culture, all applications undergo a simple alignment process."
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <FloatingLeaves />
        <div className="vision-container">
          <div className="vision-tagline">The Future We're Building</div>
          <blockquote className="vision-quote">
            "A generation of young people who are emotionally healthy, spiritually grounded, creatively expressive, and deeply connected to one another."
          </blockquote>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="logo-container">
                <div className="icon-wrapper" style={{ margin: 0, width: '40px', height: '40px', background: 'rgba(167, 184, 165, 0.15)' }}>
                  <AnchorIcon />
                </div>
                <span className="logo-text">anchora</span>
              </div>
              <p className="footer-tagline">Rooted in Truth. Growing Together. A faith-centered community helping students and young adults thrive.</p>
            </div>
            <div className="footer-links">
              <h4>Navigation</h4>
              <ul>
                <li><a href="#why">Why Anchora</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#tracks">Community Tracks</a></li>
                <li><a href="#action">Our Story</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Connect</h4>
              <ul>
                <li><a href="#resources">Resources</a></li>
                <li><a href="#join">Apply Now</a></li>
                <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                <li><a href="mailto:hello@anchora.org">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-final-statement">
              You don't have to figure life out alone. Welcome to Anchora.
            </div>
            <div className="copyright">
              &copy; {new Date().getFullYear()} Anchora. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Modal Application Form */}
      {modalType && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleCloseModal}>&times;</button>
            {formSubmitted ? (
              <div className="success-state">
                <div className="success-icon">
                  <LeafIcon />
                </div>
                <h3>Application Received!</h3>
                <p>Thank you for reaching out. We will get back to you shortly for a simple alignment chat.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="modal-form">
                <h2>{modalType === 'member' ? 'Apply as a Member' : 'Apply to the Team'}</h2>
                <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem', opacity: 0.8 }}>
                  {modalType === 'member' 
                    ? 'Start your journey towards personal growth, authentic community, and creative expression.' 
                    : 'Help us shape a supportive, creative environment for young professionals and students.'}
                </p>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" required value={formData.name} onChange={handleInputChange} placeholder="e.g. Samuel" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required value={formData.email} onChange={handleInputChange} placeholder="e.g. samuel@example.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="note">Why do you want to join Anchora?</label>
                  <textarea id="note" name="note" required value={formData.note} onChange={handleInputChange} rows="3" placeholder="Tell us a little bit about yourself and your expectations..." />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
