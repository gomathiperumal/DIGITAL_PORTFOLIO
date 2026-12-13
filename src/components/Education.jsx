export default function Education() {
  return (
    <section
      className="section section-education"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow">
            <span className="eyebrow-line" /> THE LEARNING CONTINUES
          </p>
          <h2 id="education-title">
            Education &amp; <span className="text-muted">certification.</span>
          </h2>
        </div>
        <div className="education-layout">
          <div className="timeline education-timeline">
            <article className="timeline-item reveal">
              <div className="timeline-marker">
                <span />
              </div>
              <div className="timeline-date">2024 — 2027</div>
              <div className="timeline-content education-content">
                <p className="timeline-label">UNDERGRADUATE</p>
                <h3>Bachelor of Computer Applications</h3>
                <p className="timeline-organisation">
                  Prince Shri Venkateshwara Arts and Science College
                </p>
                <p className="education-location">Gowrivakkam, Chennai</p>
              </div>
            </article>
            <article className="timeline-item reveal">
              <div className="timeline-marker">
                <span />
              </div>
              <div className="timeline-date">12TH STANDARD</div>
              <div className="timeline-content education-content">
                <p className="timeline-label">HIGHER SECONDARY</p>
                <h3>Higher Secondary</h3>
                <p className="timeline-organisation">
                  Padma Adarsh Higher Secondary School
                </p>
                <p className="education-score">
                  90% <span>OVERALL</span>
                </p>
              </div>
            </article>
            <article className="timeline-item reveal">
              <div className="timeline-marker">
                <span />
              </div>
              <div className="timeline-date">10TH STANDARD</div>
              <div className="timeline-content education-content">
                <p className="timeline-label">SECONDARY SCHOOL</p>
                <h3>Secondary School</h3>
                <p className="timeline-organisation">GGHS Kelambakkam</p>
                <p className="education-score">
                  55% <span>OVERALL</span>
                </p>
              </div>
            </article>
          </div>
          <aside className="certification-card reveal">
            <div className="certificate-mark" aria-hidden="true">
              ✳
            </div>
            <p className="timeline-label">
              CERTIFICATION <span>· 01</span>
            </p>
            <h3>TCS iON Career Edge</h3>
            <p className="certificate-subtitle">Generative AI Essentials</p>
            <div className="certificate-bottom">
              <span>TCS iON</span>
              <span>COMPLETED</span>
            </div>
            <span className="certificate-watermark" aria-hidden="true">
              TCS
            </span>
          </aside>
        </div>
      </div>
    </section>
  );
}
