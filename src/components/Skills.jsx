const skillGroups = [
  {
    title: "Programming",
    skills: ["Python", "C++"],
    icon: (
      <>
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
      </>
    ),
  },
  {
    title: "Web development",
    skills: ["HTML", "CSS", "JavaScript", "React", "PHP"],
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 6.5h.01M11 6.5h.01" />
      </>
    ),
  },
  {
    title: "Database",
    skills: ["SQL", "RDBMS"],
    icon: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v7c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12v7c0 1.66 3.58 3 8 3s8-1.34 8-3v-7" />
      </>
    ),
  },
  {
    title: "Development tools",
    skills: ["GitHub", "Visual Studio Code", "Unity", "Antigravity"],
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="m7 9 3 3-3 3m5 0h5" />
      </>
    ),
  },
  {
    title: "Microsoft Office",
    skills: ["Word", "Excel", "PowerPoint"],
    icon: (
      <>
        <path d="M5 3h10l4 4v14H5zM15 3v5h5M8 12h8M8 16h8" />
      </>
    ),
  },
  {
    title: "Soft skills",
    skills: [
      "Presentation Skills",
      "Fast Learner",
      "Coordination",
      "Problem Solving",
      "Teamwork",
    ],
    icon: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1m2-12a3 3 0 0 1 0 6m1 2a5 5 0 0 1 3 4v1" />
      </>
    ),
  },
];

export default function Skills() {
  return (
    <section
      className="section section-skills"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <div className="section-heading section-heading-row reveal">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" /> TOOLS OF THE TRADE
            </p>
            <h2 id="skills-title">
              Technical <span className="text-muted">skills.</span>
            </h2>
          </div>
          <p className="heading-aside">
            A growing toolkit, shaped by
            <br />
            learning and hands-on practice.
          </p>
        </div>
        <div className="skills-grid">
          {skillGroups.map(({ title, skills, icon }, index) => (
            <article className="skill-card reveal" key={title}>
              <div className="skill-card-top">
                <svg className="skill-icon" viewBox="0 0 24 24" aria-hidden="true">
                  {icon}
                </svg>
                <span className="skill-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{title}</h3>
              <div className="tag-list">
                {skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
