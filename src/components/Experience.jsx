const experiences = [
  {
    organisation: "Approtech Software Solutions",
    role: "Full Stack Python Developer Intern",
    project: "Smart Calculator Pro",
    overview:
      "Worked on developing Smart Calculator Pro, a Python-based calculator application designed to perform mathematical operations efficiently. Gained practical exposure to Python programming concepts while implementing calculator functionalities and managing calculation history.",
    technologies: ["Python"],
    contributions: [
      "Implemented arithmetic calculations, percentage, power and square root operations.",
      "Structured application logic using Python functions.",
      "Applied input validation to handle incorrect user entries.",
      "Implemented file handling to store and retrieve calculation history.",
      "Practised debugging and error handling to improve application reliability.",
    ],
    skills: [
      "Python Programming",
      "Functions",
      "File Handling",
      "Input Validation",
      "Problem Solving",
    ],
  },
  {
    organisation: "Naan Mudhalvan",
    role: "React Developer Intern",
    project: "Expense Tracker Analytics Dashboard",
    overview:
      "Worked on developing an interactive Expense Tracker Analytics Dashboard to help users manage expenses and monitor their financial transactions. Applied frontend development concepts to create a structured and user-friendly web application.",
    technologies: ["React.js", "JavaScript", "HTML", "CSS"],
    contributions: [
      "Developed interactive user interface components using React.js.",
      "Implemented expense and transaction tracking functionalities.",
      "Created dashboard elements to display financial information.",
      "Used JavaScript to manage application interactions and data.",
      "Improved the interface structure and usability of the application.",
    ],
    skills: [
      "React.js",
      "JavaScript",
      "Component-Based Development",
      "UI Development",
      "Frontend Problem Solving",
    ],
  },
];

function TagList({ items }) {
  return (
    <div className="tag-list">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

export default function Experience() {
  return (
    <section
      className="section section-experience"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow">
            <span className="eyebrow-line" /> HANDS-ON LEARNING
          </p>
          <h2 id="experience-title">
            Professional <span className="text-muted">Experience.</span>
          </h2>
        </div>
        <div className="experience-list">
          {experiences.map((experience, index) => (
            <article className="experience-card reveal" key={experience.project}>
              <span className="experience-marker" aria-hidden="true" />
              <div className="experience-card-heading">
                <span className="experience-ordinal">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="experience-role">
                  <p className="experience-organisation">
                    {experience.organisation}
                  </p>
                  <h3>{experience.role}</h3>
                </div>
                <span className="experience-type">INTERNSHIP</span>
              </div>
              <div className="experience-overview">
                <div className="experience-project">
                  <span className="experience-label">PROJECT</span>
                  <h4>{experience.project}</h4>
                </div>
                <div className="experience-description">
                  <span className="experience-label">OVERVIEW</span>
                  <p>{experience.overview}</p>
                </div>
              </div>
              <div className="experience-technologies">
                <span className="experience-label">
                  {index === 0 ? "TECHNOLOGY" : "TECHNOLOGIES"}
                </span>
                <TagList items={experience.technologies} />
              </div>
              <div className="experience-details">
                <details className="experience-details-panel">
                  <summary>Key Contributions</summary>
                  <ul>
                    {experience.contributions.map((contribution) => (
                      <li key={contribution}>{contribution}</li>
                    ))}
                  </ul>
                </details>
                <details className="experience-details-panel">
                  <summary>Skills Gained</summary>
                  <TagList items={experience.skills} />
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
