const focusAreas = [
  {
    title: "Software development",
    description: "Turning a clear problem into a practical, considered solution.",
    icon: (
      <>
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
      </>
    ),
  },
  {
    title: "Web applications",
    description: "Creating useful interfaces that make everyday tasks feel simpler.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 6.5h.01M11 6.5h.01" />
      </>
    ),
  },
  {
    title: "AI & emerging technology",
    description: "Exploring how new tools can make digital experiences more useful.",
    icon: (
      <>
        <path d="M12 3v2M12 19v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42 1.42" />
        <circle cx="12" cy="12" r="5" />
      </>
    ),
  },
];

export default function About() {
  return (
    <section
      className="section section-about"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow">
            <span className="eyebrow-line" /> A LITTLE ABOUT ME
          </p>
          <h2 id="about-title">
            Curiosity, meet
            <br />
            <span className="text-muted">craft.</span>
          </h2>
        </div>
        <div className="about-layout">
          <div className="about-copy reveal">
            <p className="section-kicker">
              01 <span>/</span> WHO I AM
            </p>
            <p className="about-lead">
              I’m a BCA student drawn to the places where thoughtful software
              and emerging technology meet.
            </p>
            <p className="body-copy">
              Through internships and personal projects, I’ve gained practical
              experience in application development, problem-solving and user
              interface design. I enjoy exploring new technologies, developing
              creative solutions and continuously improving my technical
              knowledge.
            </p>
            <a className="text-link" href="#contact">
              Get to know me <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="about-aside reveal">
            <div className="aside-index">
              FOCUS AREAS <span>— 03</span>
            </div>
            {focusAreas.map(({ title, description, icon }) => (
              <article className="focus-item" key={title}>
                <span className="focus-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">{icon}</svg>
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <span className="focus-arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
