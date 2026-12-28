import React, { useState } from "react";

const audiences = [
  { n: "01", title: "Individuals", desc: "A thoughtful space to pause, reflect and build everyday emotional skills.", icon: "✳", tone: "peach" },
  { n: "02", title: "Employers", desc: "Bring practical wellbeing resources into the flow of work.", icon: "⌂", tone: "lavender" },
  { n: "03", title: "Care providers", desc: "Extend your services with supportive digital experiences.", icon: "♡", tone: "mint" },
  { n: "04", title: "Universities", desc: "Make approachable wellbeing resources easier to access on campus.", icon: "⌘", tone: "yellow" },
  { n: "05", title: "Schools", desc: "Age-appropriate wellbeing education and signposting for communities.", icon: "✿", tone: "blue" },
  { n: "06", title: "Developers", desc: "Integrate conversational experiences through flexible APIs.", icon: "</>", tone: "pink" },
];

const features = [
  { icon: "◷", title: "There when people need it", text: "Digital support experiences are available around the clock, wherever people are." },
  { icon: "◌", title: "A space without judgement", text: "A calm, approachable place to organise thoughts and explore helpful next steps." },
  { icon: "✳", title: "Designed with safety in mind", text: "Clear boundaries, thoughtful escalation pathways and human support where needed." },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [contact, setContact] = useState({ name: "", email: "", organisation: "", message: "", website: "" });
  const [contactStatus, setContactStatus] = useState({ state: "idle", message: "" });
  const updateContact = (event) => setContact({ ...contact, [event.target.name]: event.target.value });
  const submitContact = async (event) => {
    event.preventDefault();
    setContactStatus({ state: "loading", message: "" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to send your message.");
      setContactStatus({ state: "success", message: result.message });
      setContact({ name: "", email: "", organisation: "", message: "", website: "" });
    } catch (error) {
      setContactStatus({ state: "error", message: error.message || "Could not connect to the server." });
    }
  };
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="announcement"><span className="announcement-dot" /> Thoughtful technology. Human-centred wellbeing. <a href="#approach">Discover our approach ↗</a></div>
      <header className="header">
        <a className="brand" href="#" aria-label="mindra home"><span className="brand-mark">m</span>mindra<span className="brand-period">.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "✕" : "☰"}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#audiences" onClick={closeMenu}>Who we serve</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#stories" onClick={closeMenu}>Stories</a>
          <a href="#safety" onClick={closeMenu}>Safety</a>
          <a className="nav-cta" href="mailto:hello@mindra.example" onClick={closeMenu}>Book a conversation <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> AI THAT PUTS PEOPLE FIRST</div>
            <h1>Making space for<br/><em>better</em> mental<br/>wellbeing.</h1>
            <p className="hero-lead">We help organisations create thoughtful, safe and accessible AI experiences that make everyday wellbeing support easier to reach.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#audiences">Explore what we do <span>↗</span></a>
              <a className="text-link" href="#approach">Get to know us <span>↓</span></a>
            </div>
            <div className="hero-note"><div className="avatar-stack"><i>✳</i><i>◡</i><i>✦</i></div><span>Built around people, not just technology.</span></div>
          </div>
          <div className="hero-art">
            <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
            <div className="sun-shape"><span>✳</span></div>
            <div className="chat-card">
              <div className="chat-top"><span className="chat-status"></span><span>mindra space</span><span className="chat-more">•••</span></div>
              <div className="chat-date">A MOMENT FOR YOU · TODAY</div>
              <div className="chat-bubble bubble-left">It’s been a lot to carry this week.</div>
              <div className="chat-bubble bubble-right">I’m glad you made a little time for yourself.</div>
              <div className="chat-bubble bubble-left">Where would you like to begin?</div>
              <div className="chat-options"><span>Put my thoughts in order</span><span>Explore a feeling</span></div>
              <div className="chat-input">Write what’s on your mind <b>↑</b></div>
            </div>
            <div className="floating-note note-top"><span>✦</span> A little space to breathe</div>
            <div className="floating-note note-bottom"><span>↗</span> Human-centred by design</div>
            <div className="art-caption">A more considered kind of support.</div>
          </div>
        </section>

        <section className="trusted">
          <p>BUILDING A MORE SUPPORTIVE EVERYDAY</p>
          <div className="trusted-words"><span>care, connected</span><span>people first</span><span>better together</span><span>made for real life</span></div>
        </section>

        <section className="audience-section section-wrap" id="audiences">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line"/> WHO WE SERVE</div><h2>Different needs.<br/><em>One thoughtful</em> approach.</h2></div>
            <p>Wellbeing looks different for everyone. We work with organisations to create experiences that meet people in the context of their everyday lives.</p>
          </div>
          <div className="audience-grid">
            {audiences.map((item) => <a className={`audience-card ${item.tone}`} href="#contact" key={item.n}>
              <div className="card-top"><span>{item.n}</span><span className="card-icon">{item.icon}</span></div>
              <div><h3>{item.title}</h3><p>{item.desc}</p></div>
              <div className="card-bottom"><span>Explore</span><b>↗</b></div>
            </a>)}
          </div>
        </section>

        <section className="statement-section" id="approach">
          <div className="statement-inner">
            <div className="eyebrow light"><span className="eyebrow-line"/> WHY MINDRA</div>
            <h2>Technology can scale.<br/><em>Care should stay personal.</em></h2>
            <p>We bring together thoughtful conversation design, responsible AI and a deep respect for the human experience — so digital tools can play a helpful role in a wider support ecosystem.</p>
            <a className="button button-light" href="#safety">Explore our principles <span>↗</span></a>
            <div className="statement-decoration">m.</div>
          </div>
        </section>

        <section className="benefits-section section-wrap" id="safety">
          <div className="section-heading benefits-heading">
            <div><div className="eyebrow"><span className="eyebrow-line"/> THE EXPERIENCE</div><h2>Support that fits<br/><em>real life.</em></h2></div>
            <p>Useful digital experiences should feel simple to approach, clear about their limits and connected to the right kind of help.</p>
          </div>
          <div className="benefit-layout">
            <div className="benefit-list">
              {features.map((f, i) => <button key={f.title} className={`benefit-item ${active === i ? "benefit-active" : ""}`} onClick={() => setActive(i)}>
                <span className="benefit-icon">{f.icon}</span><span className="benefit-text"><strong>{f.title}</strong><small>{f.text}</small></span><span className="benefit-arrow">↗</span>
              </button>)}
            </div>
            <div className="benefit-visual">
              <div className="visual-blob"><span>✳</span></div>
              <div className="visual-label">A CONSIDERED EXPERIENCE</div>
              <div className="visual-quote">“Small moments<br/>can open up<br/><em>new perspectives.</em>”</div>
              <div className="visual-foot">Thoughtful by design · {String(active + 1).padStart(2, "0")} / 03</div>
            </div>
          </div>
          <p className="safety-note"><b>Important:</b> Mindra is a concept brand for digital wellbeing experiences, not a medical service. AI tools should not replace professional care or emergency support.</p>
        </section>

        <section className="numbers-section">
          <div className="numbers-inner section-wrap">
            <div className="eyebrow light"><span className="eyebrow-line"/> OUR COMMITMENT</div>
            <h2>Progress means<br/><em>people come first.</em></h2>
            <div className="number-grid">
              <div><strong>24<span>/7</span></strong><p>Designed for access<br/>on people’s schedules.</p></div>
              <div><strong>01</strong><p>A clear purpose: support<br/>everyday wellbeing.</p></div>
              <div><strong>100<span>%</span></strong><p>Commitment to responsible<br/>design and transparency.</p></div>
            </div>
            <small className="numbers-disclaimer">Illustrative principles, not clinical or performance claims.</small>
          </div>
        </section>

        <section className="stories-section section-wrap" id="stories">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line"/> A HUMAN PERSPECTIVE</div><h2>Built around<br/><em>real conversations.</em></h2></div>
            <p>Good technology starts by listening. Our work is shaped by the people and communities these experiences are meant to serve.</p>
          </div>
          <div className="story-grid">
            <article className="story-card story-large"><div className="story-mark">“</div><p>When digital support is designed with care, it can help people take a first step — and help organisations think differently about access.</p><div className="story-source"><span className="source-avatar">M</span><span><b>Our design philosophy</b><small>People-first, always</small></span></div></article>
            <article className="story-card story-small"><div className="story-topline">A PRINCIPLE WE FOLLOW</div><div className="story-symbol">↗</div><h3>Technology should know its limits.</h3><p>Clear boundaries are part of a trustworthy experience.</p><a href="#safety">Our safety principles ↗</a></article>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card">
            <div className="contact-spark">✳</div>
            <div className="eyebrow"><span className="eyebrow-line"/> LET’S BUILD SOMETHING THOUGHTFUL</div>
            <h2>Ready to make<br/><em>wellbeing</em> more accessible?</h2>
            <p>Tell us what you’re working on. Let’s explore what a people-first digital experience could look like.</p>
            <form className="contact-form" onSubmit={submitContact}>
              <div className="form-row">
                <label>Your name<input name="name" value={contact.name} onChange={updateContact} required minLength="2" maxLength="80" placeholder="Your name" /></label>
                <label>Email address<input type="email" name="email" value={contact.email} onChange={updateContact} required maxLength="254" placeholder="you@example.com" /></label>
              </div>
              <label>Organisation <span className="optional">(optional)</span><input name="organisation" value={contact.organisation} onChange={updateContact} maxLength="120" placeholder="Company or organisation" /></label>
              <label>Your message<textarea name="message" value={contact.message} onChange={updateContact} required minLength="10" maxLength="3000" rows="4" placeholder="Tell us a little about what you have in mind..." /></label>
              <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" value={contact.website} onChange={updateContact} tabIndex="-1" autoComplete="off" /></label>
              <button className="button button-dark form-submit" type="submit" disabled={contactStatus.state === "loading"}>
                {contactStatus.state === "loading" ? "Sending..." : "Send message"} <span>↗</span>
              </button>
              {contactStatus.message && <p className={`form-feedback ${contactStatus.state}`}>{contactStatus.message}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main section-wrap">
          <div className="footer-brand"><a className="brand" href="#"><span className="brand-mark">m</span>mindra<span className="brand-period">.</span></a><p>Thoughtful AI experiences<br/>for everyday wellbeing.</p></div>
          <div className="footer-col"><b>Explore</b><a href="#audiences">Who we serve</a><a href="#approach">Our approach</a><a href="#stories">Stories</a></div>
          <div className="footer-col"><b>Principles</b><a href="#safety">Safety by design</a><a href="#safety">Responsible AI</a><a href="#contact">Contact</a></div>
          <div className="footer-contact"><b>Have a question?</b><a href="mailto:hello@mindra.example">hello@mindra.example ↗</a><span>We’d love to hear from you.</span></div>
        </div>
        <div className="footer-bottom section-wrap"><span>© 2026 Mindra. Concept website.</span><span>Privacy · Terms</span><span>Made with intention <b>✳</b></span></div>
      </footer>
    </div>
  );
}

export default App;
