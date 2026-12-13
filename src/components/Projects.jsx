import { useCallback, useEffect, useRef, useState } from "react";

const projects = [
  {
    id: "calculator",
    cardClass: "project-card-featured",
    categories: ["application"],
    artLabel: "PYTHON / APP",
    category: "APPLICATION DEVELOPMENT",
    dialogCategory: "Application Development",
    title: "Smart Calculator Pro",
    overview:
      "Smart Calculator Pro is a Python-based calculator application developed to perform mathematical operations efficiently. It focuses on modular programming, input validation, error handling and calculation history management.",
    cardOverview:
      "Smart Calculator Pro is a Python-based calculator application developed to perform mathematical operations efficiently. It focuses on modular programming, input validation, error handling and calculation history management.",
    technologies: ["Python"],
    status: "COMPLETED",
    statusClass: "status-complete",
    featureHeading: "Key Features",
    features: [
      "Basic arithmetic operations.",
      "Percentage calculations.",
      "Power and square root operations.",
      "Modulus operations.",
      "Calculation history management.",
      "File-based history storage.",
      "Input validation and error handling.",
    ],
    contribution:
      "Developed the calculator functionalities using Python functions, implemented mathematical operations, handled user inputs and worked on file-based calculation history.",
    learning: [
      "Python Programming",
      "Functions",
      "File Handling",
      "Input Validation",
      "Problem Solving",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/gomathiperumal/SMART-CALCULATOR---PRO",
      },
    ],
  },
  {
    id: "expense",
    cardClass: "project-card-expense",
    categories: ["web"],
    artLabel: "REACT / DASHBOARD",
    category: "WEB DEVELOPMENT",
    dialogCategory: "Web Development",
    title: "Expense Tracker Analytics Dashboard",
    overview:
      "Expense Tracker Analytics Dashboard is a responsive web application designed to help users monitor their expenses, manage transactions and understand their financial activity through an interactive dashboard.",
    cardOverview:
      "A responsive web application designed to help users monitor expenses, manage transactions and understand financial activity through an interactive dashboard.",
    technologies: ["React.js", "JavaScript", "HTML", "CSS", "Local Storage"],
    status: "COMPLETED",
    statusClass: "status-complete",
    featureHeading: "Key Features",
    features: [
      "Add and manage expenses.",
      "Track transactions and balances.",
      "Interactive dashboard.",
      "Expense categorisation.",
      "Persistent data storage using Local Storage.",
      "Responsive user interface.",
    ],
    contribution:
      "Developed the application using React.js, worked on reusable components, implemented expense tracking functionalities and designed the dashboard interface.",
    learning: [
      "React.js",
      "JavaScript",
      "Component-Based Development",
      "Local Storage",
      "UI Development",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/gomathiperumal/EXPENSE-TRACKER",
      },
    ],
  },
  {
    id: "interview",
    cardClass: "project-card-interview",
    categories: ["web", "ai"],
    artLabel: "AI / LEARNING",
    category: "ARTIFICIAL INTELLIGENCE · WEB",
    dialogCategory: "Artificial Intelligence · Web Development",
    title: "AI-Powered Mock Interview and Automated Feedback System",
    overview:
      "An AI-powered interview preparation platform in development to help students practise HR and technical interviews through an automated interview process. The system aims to generate relevant questions, analyse student responses, evaluate performance and provide personalised feedback.",
    cardOverview:
      "An interview preparation platform in development to help students practise HR and technical interviews through automated questions, response analysis and personalised feedback.",
    technologies: ["React.js", "Python", "AI · planned stack"],
    status: "IN DEVELOPMENT",
    statusClass: "status-progress",
    featureHeading: "Planned Features",
    features: [
      "Automated HR interview questions.",
      "Technical interview questions.",
      "AI-based response analysis.",
      "Automated performance evaluation.",
      "Interview scores and feedback reports.",
      "Personalised improvement suggestions.",
      "Automated feedback report delivery to users' Gmail accounts.",
    ],
    contribution:
      "Working on the project concept, feature planning, frontend development and overall system design.",
    learning: [
      "AI Integration",
      "Python",
      "Web Application Development",
      "Automation",
      "System Design",
    ],
    links: [],
  },
  {
    id: "lavender",
    cardClass: "project-card-lavender",
    categories: ["web"],
    artLabel: "CREATIVE / WEB",
    category: "CREATIVE WEB DEVELOPMENT",
    dialogCategory: "Creative Web Development",
    title: "Lavender Dream",
    overview:
      "Lavender Dream is a personalised interactive birthday surprise website created to deliver a memorable digital experience through creative storytelling, animated elements and personalised content.",
    cardOverview:
      "A personalised birthday surprise website that brings together creative storytelling, animated elements and personalised content for a memorable digital experience.",
    technologies: ["React.js", "JavaScript", "HTML", "CSS"],
    status: "DEVELOPED",
    statusClass: "status-developed",
    featureHeading: "Key Features",
    features: [
      "Interactive special-gift experience.",
      "Animated visual elements.",
      "Personalised messages.",
      "Image integration.",
      "Anime-inspired creative elements.",
      "Responsive website interface.",
    ],
    contribution:
      "Developed the frontend experience, implemented interactive elements and designed the visual presentation using React and CSS.",
    learning: [
      "React.js",
      "JavaScript",
      "CSS Animations",
      "Interactive UI",
      "Creative Web Design",
    ],
    links: [
      {
        label: "Live Preview",
        url: "https://6ac00a6ef2a45080e2b10212--meek-frangipane-868675.netlify.app/",
      },
    ],
  },
  {
    id: "lucid",
    cardClass: "project-card-lucid",
    categories: ["ai", "game"],
    artLabel: "UNITY / GAME CONCEPT",
    category: "ARTIFICIAL INTELLIGENCE · GAME DEVELOPMENT",
    dialogCategory: "Artificial Intelligence · Game Development",
    title: "LUCID: AI-Integrated 3D Adventure Game",
    overview:
      "LUCID is an anime-inspired 3D mystery and puzzle adventure game exploring the integration of artificial intelligence into an interactive gaming environment. The project features exploration, memory-based mechanics and chapter-based storytelling.",
    cardOverview:
      "An anime-inspired 3D mystery and puzzle adventure exploring AI in an interactive gaming environment, with exploration, memory-based mechanics and chapter-based storytelling.",
    technologies: ["Unity", "Artificial Intelligence"],
    cardTechnologies: [
      "Unity",
      "Artificial Intelligence",
      "Collaborative Project",
    ],
    status: "IN DEVELOPMENT",
    statusClass: "status-progress",
    featureHeading: "Planned Features",
    features: [
      "3D exploration environment.",
      "Mystery and puzzle-based gameplay.",
      "Memory-based mechanics.",
      "Interactive rooms.",
      "Hidden objects.",
      "Chapter-based storytelling.",
      "Multiple outcomes.",
    ],
    contribution:
      "Collaborative project. Individual responsibilities are not specified.",
    learning: [
      "Unity",
      "3D Game Development",
      "Interactive Gameplay",
      "AI Integration",
    ],
    links: [],
  },
];

const filters = [
  ["all", "All"],
  ["web", "Web Development"],
  ["application", "Application Development"],
  ["ai", "Artificial Intelligence"],
  ["game", "Game Development"],
];

const filterNames = {
  web: "Web Development",
  application: "Application Development",
  ai: "Artificial Intelligence",
  game: "Game Development",
};

function ProjectArtwork({ id, label }) {
  return (
    <div className={`project-art art-${id}`} aria-hidden="true">
      <span className="art-label">{label}</span>
      {id === "calculator" && (
        <>
          <div className="calculator-art">
            <span>CALCULATOR</span>
            <strong>
              2<sup>2</sup> = 4
            </strong>
            <div className="calc-buttons">
              <i>+</i>
              <i>−</i>
              <i>×</i>
              <i>÷</i>
            </div>
          </div>
          <span className="art-orbit" />
        </>
      )}
      {id === "expense" && (
        <div className="dashboard-art">
          <span className="dash-caption">MONTHLY OVERVIEW</span>
          <div className="dash-value">
            Expense <small>tracking</small>
          </div>
          <div className="chart-bars">
            {Array.from({ length: 10 }, (_, index) => (
              <i key={index} />
            ))}
          </div>
        </div>
      )}
      {id === "interview" && (
        <div className="interview-art">
          <span className="interview-prompt">
            Tell me about a
            <br />
            challenge you solved.
          </span>
          <span className="voice-wave">
            {Array.from({ length: 11 }, (_, index) => (
              <i key={index} />
            ))}
          </span>
          <span className="feedback-chip">FEEDBACK · IN PROGRESS</span>
        </div>
      )}
      {id === "lavender" && (
        <div className="lavender-art">
          <span className="lavender-star">✳</span>
          <span className="lavender-script">
            a little
            <br />
            birthday magic
          </span>
          <span className="lavender-caption">MADE JUST FOR YOU</span>
        </div>
      )}
      {id === "lucid" && (
        <div className="lucid-art">
          <span className="lucid-ring" />
          <span className="lucid-title">LUCID</span>
          <span className="lucid-caption">A MYSTERY IN THE MAKING</span>
          <span className="lucid-spark">✳</span>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, onOpen, matches }) {
  return (
    <article
      className={`project-card ${project.cardClass} reveal`}
      data-project-card
      data-categories={project.categories.join(" ")}
      hidden={!matches}
    >
      <ProjectArtwork id={project.id} label={project.artLabel} />
      <div className="project-info">
        <div className="project-meta">
          <div className="project-ident">
            <span className="project-number">
              {String(projects.indexOf(project) + 1).padStart(2, "0")}
            </span>
            <span>{project.category}</span>
          </div>
          <span className={`status ${project.statusClass}`}>
            <i /> {project.status}
          </span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.cardOverview}</p>
        <div className="project-tags">
          {(project.cardTechnologies || project.technologies).map(
            (technology) => (
              <span key={technology}>{technology}</span>
            ),
          )}
        </div>
        <div className="project-footer">
          <button
            className="detail-button"
            type="button"
            onClick={() => onOpen(project)}
          >
            View Details <span aria-hidden="true">↗</span>
          </button>
          {project.links.length > 0 ? (
            <a
              className="project-link"
              href={project.links[0].url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.links[0].label} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <span className="project-link-note">
              {project.id === "lucid"
                ? "COLLABORATIVE PROJECT"
                : "PLANNED PROJECT"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectDialog({ project, onClose, isClosing, dialogRef }) {
  return (
    <dialog
      className={`project-dialog${isClosing ? " is-closing" : ""}`}
      aria-labelledby="dialog-title"
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {project && (
        <div className="dialog-shell">
          <button
            className="dialog-close"
            type="button"
            aria-label="Close project details"
            onClick={onClose}
          >
            ×
          </button>
          <p className="eyebrow">
            <span className="eyebrow-line" /> PROJECT DETAILS
          </p>
          <p className="dialog-category">{project.dialogCategory}</p>
          <h2 id="dialog-title">{project.title}</h2>
          <p className="dialog-overview">{project.overview}</p>
          <div className="dialog-stack">
            <span>TECHNOLOGY</span>
            <div className="tag-list">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
          <p className="dialog-status">STATUS&nbsp; / &nbsp;{project.status}</p>
          <section className="dialog-section dialog-features">
            <h3 className="dialog-section-title">{project.featureHeading}</h3>
            <ul className="dialog-feature-list">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
          <section className="dialog-section dialog-contribution">
            <h3 className="dialog-section-title">My Contribution</h3>
            <p>{project.contribution}</p>
          </section>
          <section className="dialog-section dialog-learning">
            <h3 className="dialog-section-title">Learning Highlights</h3>
            <div className="tag-list">
              {project.learning.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </section>
          <div className="dialog-links" hidden={project.links.length === 0}>
            {project.links.map(({ label, url }) => (
              <a
                className="project-link"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — ${label}`}
                key={url}
              >
                {label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const dialogRef = useRef(null);
  const closeTimer = useRef(null);
  const visibleCount = projects.filter(
    (project) => filter === "all" || project.categories.includes(filter),
  ).length;
  const filterStatus =
    filter === "all"
      ? `Showing all ${visibleCount} projects`
      : `${visibleCount} ${filterNames[filter]} ${visibleCount === 1 ? "project" : "projects"}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedProject && dialog && !dialog.open) dialog.showModal();
    if (!selectedProject && dialog?.open) dialog.close();
  }, [selectedProject]);

  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current);
    },
    [],
  );

  const closeDialog = useCallback(() => {
    if (!selectedProject || isClosing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSelectedProject(null);
      return;
    }
    setIsClosing(true);
    closeTimer.current = window.setTimeout(() => {
      setIsClosing(false);
      setSelectedProject(null);
    }, 180);
  }, [isClosing, selectedProject]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && dialogRef.current?.open) {
        event.preventDefault();
        closeDialog();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [closeDialog]);

  return (
    <>
      <section
        className="section section-projects"
        id="projects"
        aria-labelledby="projects-title"
      >
        <div className="container">
          <div className="section-heading section-heading-row reveal">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-line" /> SELECTED WORK
              </p>
              <h2 id="projects-title">
                Featured <span className="text-muted">Projects.</span>
              </h2>
            </div>
            <p className="heading-aside">
              Turning ideas into practical applications through creativity,
              technology and continuous learning.
            </p>
          </div>
          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects by category"
          >
            {filters.map(([id, label]) => (
              <button
                className={`project-filter${filter === id ? " is-active" : ""}`}
                type="button"
                aria-pressed={filter === id}
                key={id}
                onClick={() => setFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="project-filter-status" role="status" aria-live="polite">
            {filterStatus}
          </p>
          <div className="projects-grid">
            {projects.map((project) => {
              const matches =
                filter === "all" || project.categories.includes(filter);
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={setSelectedProject}
                  matches={matches}
                />
              );
            })}
          </div>
          <p className="projects-note reveal">
            <span aria-hidden="true">↳</span> Project details reflect completed
            work and clearly labelled plans in development.
          </p>
        </div>
      </section>
      <ProjectDialog
        project={selectedProject}
        onClose={closeDialog}
        isClosing={isClosing}
        dialogRef={dialogRef}
      />
    </>
  );
}
