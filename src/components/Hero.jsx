export default function Hero() {
  return (
    <section
      className="hero section-shell"
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="hero-grid container">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-line" /> SOFTWARE DEVELOPER{" "}
            <span className="eyebrow-dot">|</span> AI/ML ENTHUSIAST
          </p>
          <h1 id="hero-title">
            Ideas into
            <br />
            <span className="headline-accent">experiences.</span>
          </h1>
          <p className="hero-name">
            I&apos;M <strong>GOMATI PERUMAL</strong>
          </p>
          <p className="hero-description">
            I enjoy transforming ideas into practical digital experiences
            through software development and emerging technologies. I&apos;m
            passionate about building useful applications, exploring
            artificial intelligence and continuously improving my technical
            skills.
          </p>
          <div className="availability">
            <span className="availability-dot" /> OPEN TO OPPORTUNITIES
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-quiet" href="resume.pdf" download>
              Download resume <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a
              href="https://github.com/gomathiperumal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .9a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.07-1.15 3.07-1.15.62 1.54.23 2.68.12 2.96.72.78 1.14 1.78 1.14 3.01 0 4.29-2.61 5.23-5.1 5.5.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .9Z" />
              </svg>
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/gomathi-perumal-9b423a3b9"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.3H4.98V9.02h2.95v9.28ZM6.45 7.75a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm11.85 10.55h-2.94v-4.51c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.59H9.2V9.02h2.82v1.27h.04c.39-.73 1.35-1.5 2.78-1.5 2.98 0 3.53 1.96 3.53 4.5v5.01Z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="portrait-frame">
            <div className="portrait-inner">
              <div className="portrait-placeholder" aria-hidden="true">
                <span className="placeholder-monogram">GP</span>
                <span className="placeholder-caption">
                  SOFTWARE · AI · IDEAS
                  <br />
                  <small>CURIOUS BY DESIGN</small>
                </span>
              </div>
            </div>
            <span className="frame-corner corner-top" aria-hidden="true" />
            <span
              className="frame-corner corner-bottom"
              aria-hidden="true"
            />
          </div>
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <div className="floating-note note-top">
            <span className="note-icon">✳</span>
            <span>
              CURIOUS BY
              <br />
              DEFAULT
            </span>
          </div>
          <div className="floating-note note-bottom">
            <span className="note-number">01</span>
            <span>
              BUILDING WITH
              <br />
              INTENTION
            </span>
          </div>
          <span className="visual-cross cross-one" aria-hidden="true">
            +
          </span>
          <span className="visual-cross cross-two" aria-hidden="true">
            +
          </span>
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        <span className="scroll-line" />
        <span>SCROLL TO EXPLORE</span>
      </a>
    </section>
  );
}
