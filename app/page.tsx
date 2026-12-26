import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icons";
import { HeroHub } from "@/components/hero-hub";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";

const verticals = [
  {
    className: "vertical-card-recruitment",
    icon: "users" as const,
    number: "01",
    status: "Core practice",
    title: "IT Recruitment",
    copy: "Talent acquisition for graduate and experienced technology professionals.",
    label: "Current focus",
  },
  {
    className: "vertical-card-services",
    icon: "code" as const,
    number: "02",
    status: "Proposed",
    title: "IT Services",
    copy: "Software development, AI automation, analytics and cloud engineering.",
    label: "Proposed service lines",
  },
  {
    className: "vertical-card-property",
    icon: "building" as const,
    number: "03",
    status: "Planned",
    title: "Real Estate & Interiors",
    copy: "A planned vertical in real estate and interior architecture.",
    label: "Future direction",
  },
  {
    className: "vertical-card-fintech",
    icon: "coins" as const,
    number: "04",
    status: "Planned",
    title: "FinTech Solutions",
    copy: "Planned concepts across payments, financial analytics and applied AI.",
    label: "Future direction",
  },
];

const hiringSteps = [
  {
    icon: "search" as const,
    number: "01",
    title: "Talent sourcing & mapping",
    copy: "Build a relevant view of the talent landscape.",
  },
  {
    icon: "screen" as const,
    number: "02",
    title: "Technical screening",
    copy: "Assess candidates against the needs of the role.",
  },
  {
    icon: "messages" as const,
    number: "03",
    title: "Interview coordination",
    copy: "Bring candidates and hiring teams together.",
  },
  {
    icon: "check" as const,
    number: "04",
    title: "Onboarding support",
    copy: "Support the transition from selection to joining.",
  },
];

const futureDirections = [
  {
    icon: "code" as const,
    status: "Proposed",
    title: "IT Services",
    copy: "Software development, AI automation, analytics and data, and cloud engineering.",
    footer: "Proposed service lines",
  },
  {
    icon: "building" as const,
    status: "Planned vertical",
    title: "Real Estate & Interiors",
    copy: "Real estate and interior architecture, with property technology identified as a proposed area.",
    footer: "Future direction",
  },
  {
    icon: "coins" as const,
    status: "Planned vertical",
    title: "FinTech Solutions",
    copy: "Planned concepts include payments software, financial analytics, compliance-first architecture and applied AI in finance.",
    footer: "Concepts only · no live products",
  },
];

const values = [
  {
    number: "01",
    title: "Bridge mindset",
    copy: "Bring people and opportunity closer.",
  },
  {
    number: "02",
    title: "Precision over volume",
    copy: "Prioritise fit over numbers.",
  },
  {
    number: "03",
    title: "Partnership, not transactions",
    copy: "Build relationships with a long view.",
  },
  {
    number: "04",
    title: "Honest horizons",
    copy: "Be clear about what is current and what is ahead.",
  },
];

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <section className="hero-section" id="home">
          <div aria-hidden="true" className="hero-grid-pattern" />
          <div aria-hidden="true" className="hero-glow hero-glow-one" />
          <div aria-hidden="true" className="hero-glow hero-glow-two" />
          <div className="page-container hero-layout">
            <div className="hero-copy">
              <Reveal>
                <p className="eyebrow eyebrow-on-dark">
                  <span className="eyebrow-rule" />
                  One Place. Multiple Options.
                </p>
                <h1 className="hero-title">
                  Connecting talent,
                  <br />
                  <span>technology &amp; tomorrow.</span>
                </h1>
                <p className="hero-description">
                  We connect organisations with graduate talent and experienced
                  IT professionals — with support from sourcing through
                  technical screening, interview coordination and onboarding.
                </p>
                <div className="hero-actions">
                  <a className="button button-indigo" href="#contact">
                    Talk to our team <Icon className="size-4" name="arrow" />
                  </a>
                  <a className="hero-secondary-link" href="#about">
                    Discover Anvseta <span aria-hidden="true">↓</span>
                  </a>
                </div>
                <div className="hero-proof">
                  <span aria-hidden="true" className="hero-proof-line" />
                  <span>
                    <strong>IT Recruitment &amp; Talent Acquisition</strong>
                    <small>Anvseta’s core practice</small>
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal className="hero-art-wrap" delay={0.12}>
              <div className="hero-photo">
                <Image
                  alt="A team working together around a table"
                  className="hero-photo-image"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 52vw"
                  src="/images/technology-team.jpg"
                />
              </div>
              <div aria-hidden="true" className="hero-photo-shade" />
              <HeroHub />
              <div className="hero-art-caption">
                <span className="caption-pulse" />
                <span>One connected view</span>
                <span className="caption-divider">/</span>
                <span>Different possibilities</span>
              </div>
            </Reveal>
          </div>
          <div className="page-container hero-bottomline">
            <span>Connecting talent. Building futures.</span>
            <a href="#about">
              Scroll to explore <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="page-container">
            <div className="about-layout">
              <Reveal className="about-heading">
                <p className="eyebrow">
                  <span className="eyebrow-rule" />
                  About Anvseta
                </p>
                <h2 className="section-title">
                  A bridge between
                  <br />
                  <span>people &amp; possibility.</span>
                </h2>
                <p className="section-lead">
                  Anvseta Ventures brings organisations and technology talent
                  together, with IT recruitment and talent acquisition at its
                  core.
                </p>
              </Reveal>
              <Reveal className="about-story" delay={0.1}>
                <div className="story-mark">
                  <Icon className="size-6" name="bridge" />
                </div>
                <p>
                  Anvseta’s name joins <strong>Anvaya</strong> (connection) and{" "}
                  <strong>Setu</strong> (bridge). That idea shapes a focused
                  recruitment practice today and a broader set of planned
                  verticals for tomorrow.
                </p>
                <a className="inline-link" href="#verticals">
                  Explore the verticals <Icon className="size-4" name="arrow" />
                </a>
              </Reveal>
            </div>

            <div className="mission-vision-grid">
              <Reveal className="statement-card statement-mission">
                <span className="statement-kicker">Our mission</span>
                <h3>Connect ambition with talent.</h3>
                <p>
                  To connect ambitious organisations with exceptional
                  technology talent — and to broaden what “one place” can offer.
                </p>
              </Reveal>
              <Reveal className="statement-card statement-vision" delay={0.08}>
                <span className="statement-kicker">Our vision</span>
                <h3>A trusted partner, with depth.</h3>
                <p>
                  A single trusted partner across talent, technology, spaces
                  and finance — without ever losing specialist depth.
                </p>
              </Reveal>
              <Reveal className="origin-card" delay={0.16}>
                <span className="origin-equation">Anvaya <b>×</b> Setu</span>
                <span className="origin-caption">Connection, built as a bridge.</span>
                <span aria-hidden="true" className="origin-graphic">
                  <Icon className="size-14" name="bridge" />
                </span>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="verticals-section section-pad" id="verticals">
          <div className="page-container">
            <Reveal className="section-heading-block">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                One place. Multiple options.
              </p>
              <div className="heading-with-aside">
                <h2 className="section-title">
                  A connected portfolio,
                  <br />
                  <span>with a clear core.</span>
                </h2>
                <p className="section-aside">
                  Each area is labelled by its published status. Recruitment
                  is the current core; other practices remain proposed or
                  planned.
                </p>
              </div>
            </Reveal>

            <div className="verticals-grid">
              {verticals.map((vertical, index) => (
                <Reveal
                  className={`vertical-card ${vertical.className}`}
                  delay={index * 0.06}
                  key={vertical.title}
                >
                  <div className="vertical-card-top">
                    <span className="vertical-icon">
                      <Icon className="size-6" name={vertical.icon} />
                    </span>
                    <span className="vertical-number">{vertical.number}</span>
                  </div>
                  <span className="vertical-status">
                    <i aria-hidden="true" />
                    {vertical.status}
                  </span>
                  <h3>{vertical.title}</h3>
                  <p>{vertical.copy}</p>
                  <span className="vertical-card-bottom">
                    {vertical.label}
                    <Icon className="size-4" name="arrow" />
                  </span>
                </Reveal>
              ))}
            </div>
            <div className="resume-cta-row">
              <button
                className="button button-indigo resume-cta"
                disabled
                title="Resume submission is not enabled yet."
                type="button"
              >
                Submit Your Resume <Icon className="size-4" name="arrow" />
              </button>
            </div>
          </div>
        </section>

        <section className="products-section section-pad" id="products">
          <div className="page-container">
            <Reveal className="section-heading-block">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                Products &amp; future directions
              </p>
              <div className="heading-with-aside">
                <h2 className="section-title">
                  The present is clear.
                  <br />
                  <span>So is the roadmap.</span>
                </h2>
                <p className="section-aside">
                  IT recruitment and talent acquisition are the current
                  offering. These additional areas are published as proposed
                  or planned — not as live products or services.
                </p>
              </div>
            </Reveal>
            <div className="products-grid">
              {futureDirections.map((direction, index) => (
                <Reveal
                  className="product-card"
                  delay={index * 0.07}
                  key={direction.title}
                >
                  <div className="product-card-top">
                    <span className="product-icon">
                      <Icon className="size-6" name={direction.icon} />
                    </span>
                    <span className="product-status">{direction.status}</span>
                  </div>
                  <h3>{direction.title}</h3>
                  <p>{direction.copy}</p>
                  <span className="product-card-footer">
                    {direction.footer}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section section-pad" id="services">
          <div className="page-container">
            <div className="process-header">
              <Reveal>
                <p className="eyebrow eyebrow-on-dark">
                  <span className="eyebrow-rule" />
                  Our recruitment process
                </p>
                <h2 className="section-title section-title-light">
                  Clear steps.
                  <br />
                  <span>Human connections.</span>
                </h2>
              </Reveal>
              <Reveal className="process-intro" delay={0.1}>
                <p>
                  Anvseta’s published recruitment support moves from mapping
                  talent to helping candidates transition into a role.
                </p>
                <span className="process-core-label">
                  <i aria-hidden="true" />
                  Current core practice
                </span>
              </Reveal>
            </div>

            <div className="process-track">
              <div aria-hidden="true" className="process-rail">
                <span />
              </div>
              {hiringSteps.map((step, index) => (
                <Reveal
                  className="process-step"
                  delay={index * 0.08}
                  key={step.number}
                >
                  <span className="process-step-number">{step.number}</span>
                  <span className="process-step-icon">
                    <Icon className="size-5" name={step.icon} />
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="process-note">
              <span className="process-note-mark">A</span>
              <p>
                <strong>Focused on fit, not volume.</strong> Graduate talent
                and experienced IT professionals are at the heart of the
                current practice.
              </p>
              <a href="#contact">
                Discuss a hiring need <Icon className="size-4" name="arrow" />
              </a>
            </Reveal>
          </div>
        </section>

        <section className="values-section section-pad" id="why-anvseta">
          <div className="page-container values-layout">
            <Reveal className="values-intro">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                Why Anvseta
              </p>
              <h2 className="section-title">
                A thoughtful bridge,
                <br />
                <span>guided by values.</span>
              </h2>
              <p className="section-lead">
                These are the principles Anvseta publishes for its work with
                talent, organisations and future partners.
              </p>
            </Reveal>
            <div className="values-list">
              {values.map((value, index) => (
                <Reveal
                  className="value-row"
                  delay={index * 0.06}
                  key={value.number}
                >
                  <span className="value-number">{value.number}</span>
                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.copy}</p>
                  </div>
                  <Icon className="size-5 value-arrow" name="arrow" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="highlights-section">
          <div className="page-container highlights-grid">
            <div className="highlight-intro">
              <span className="highlight-kicker">Anvseta, at a glance</span>
              <strong>One focused core.<br />A considered future.</strong>
            </div>
            <div className="highlight-item">
              <span className="highlight-dot" />
              <span><small>Current focus</small><strong>IT Recruitment</strong></span>
            </div>
            <div className="highlight-item">
              <span className="highlight-dot highlight-dot-teal" />
              <span><small>Talent range</small><strong>Graduate to experienced</strong></span>
            </div>
            <div className="highlight-item">
              <span className="highlight-dot highlight-dot-amber" />
              <span><small>Recruitment journey</small><strong>Sourcing to onboarding</strong></span>
            </div>
          </div>
        </section>

        <section className="partners-section section-pad" id="partners">
          <div aria-hidden="true" className="partners-orbit" />
          <div className="page-container partners-layout">
            <Reveal className="partners-copy">
              <p className="eyebrow eyebrow-on-dark">
                <span className="eyebrow-rule" />
                Partners
              </p>
              <h2 className="section-title section-title-light">
                Shared expertise.
                <br />
                <span>Clear horizons.</span>
              </h2>
              <p>
                Anvseta’s published technology partnership supports the
                proposed IT services practice.
              </p>
            </Reveal>
            <Reveal className="partner-feature" delay={0.12}>
              <div className="partner-feature-top">
                <span className="partner-label">Technology partnership</span>
                <span className="partner-status">
                  <i aria-hidden="true" />
                  Proposed
                </span>
              </div>
              <div className="partner-feature-main">
                <div className="partner-logo-panel">
                  <Image
                    alt=""
                    aria-hidden="true"
                    height={230}
                    sizes="(max-width: 640px) 80vw, 280px"
                    src="/assets/codeeternity-logo.png"
                    width={1000}
                  />
                </div>
                <div className="partner-feature-copy">
                  <h3>Technical Partner: CodeEternity</h3>
                  <p>
                    Technology partnership for Anvseta’s proposed IT services
                    direction.
                  </p>
                  <div className="partner-service-lines">
                    <span>Software development</span>
                    <span>AI automation</span>
                    <span>Analytics &amp; data</span>
                    <span>Cloud engineering</span>
                  </div>
                </div>
              </div>
              <div className="partner-feature-bottom">
                <span className="partner-proposed">
                  <i aria-hidden="true" />
                  Proposed service lines
                </span>
                <Icon className="partner-feature-mark" name="bridge" />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="page-container contact-layout">
            <Reveal className="contact-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                Let’s talk
              </p>
              <h2 className="section-title">
                Start with a
                <br />
                <span>good conversation.</span>
              </h2>
              <p className="section-lead">
                Tell us what you’re looking for. Anvseta’s contact page says
                to expect a response within two business days.
              </p>
              <div className="contact-methods">
                <a href="mailto:anvseta@gmail.com">
                  <span className="contact-method-icon">
                    <Icon className="size-5" name="mail" />
                  </span>
                  <span><small>Email</small><strong>anvseta@gmail.com</strong></span>
                  <Icon className="size-4 contact-method-arrow" name="arrow" />
                </a>
                <a href="tel:+916394557016">
                  <span className="contact-method-icon">
                    <Icon className="size-5" name="phone" />
                  </span>
                  <span><small>Phone</small><strong>+91 63945 57016</strong></span>
                  <Icon className="size-4 contact-method-arrow" name="arrow" />
                </a>
                <a
                  href="https://wa.me/916394557016?text=Hi%20Anvseta%21%20I%27d%20like%20to%20know%20more%20about%20your%20services."
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="contact-method-icon contact-whatsapp-icon">W</span>
                  <span><small>Message us on</small><strong>WhatsApp</strong></span>
                  <Icon className="size-4 contact-method-arrow" name="arrow" />
                </a>
              </div>
              <p className="contact-location">
                <Icon className="size-4" name="pin" />
                Office details shared on request.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-container footer-grid">
          <div className="footer-brand">
            <a aria-label="Anvseta home" href="#home">
              <Image
                alt="Anvseta"
                height={192}
                src="/assets/anvseta-logo-compact.webp"
                width={320}
              />
            </a>
            <p>
              One place with multiple options — connecting talent today and
              building thoughtfully for what comes next.
            </p>
          </div>
          <div className="footer-links">
            <h2>Explore</h2>
            <a href="#about">About Anvseta</a>
            <a href="#verticals">Our verticals</a>
            <a href="#services">Recruitment process</a>
            <a href="#partners">Partners</a>
          </div>
          <div className="footer-links">
            <h2>Business areas</h2>
            <a href="#verticals">IT Recruitment</a>
            <a href="#verticals">IT Services — proposed</a>
            <a href="#verticals">Real Estate — planned</a>
            <a href="#verticals">FinTech — planned</a>
          </div>
          <div className="footer-links footer-contact">
            <h2>Contact</h2>
            <a href="mailto:anvseta@gmail.com">anvseta@gmail.com</a>
            <a href="tel:+916394557016">+91 63945 57016</a>
            <span>Office details shared on request</span>
          </div>
        </div>
        <div className="page-container footer-legal">
          <span>© {new Date().getFullYear()} Anvseta. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
        <p className="footer-credit">Developed by CodeEternity</p>
      </footer>
    </>
  );
}
