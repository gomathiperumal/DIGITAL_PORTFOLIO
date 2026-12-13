(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const dialog = document.querySelector(".project-dialog");
  const toast = document.querySelector(".toast");

  document.querySelector("#current-year").textContent = String(new Date().getFullYear());

  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navMenu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    navMenu.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const navObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${visible.target.id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.15, 0.35] });
    sections.forEach((section) => navObserver.observe(section));
  } else {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
  }

  const projects = {
    calculator: {
      category: "Application Development",
      title: "Smart Calculator Pro",
      overview: "Smart Calculator Pro is a Python-based calculator application developed to perform mathematical operations efficiently. It focuses on modular programming, input validation, error handling and calculation history management.",
      technologies: ["Python"],
      status: "COMPLETED",
      featureHeading: "Key Features",
      features: ["Basic arithmetic operations.", "Percentage calculations.", "Power and square root operations.", "Modulus operations.", "Calculation history management.", "File-based history storage.", "Input validation and error handling."],
      contribution: "Developed the calculator functionalities using Python functions, implemented mathematical operations, handled user inputs and worked on file-based calculation history.",
      learning: ["Python Programming", "Functions", "File Handling", "Input Validation", "Problem Solving"],
      links: [{ label: "GitHub", url: "https://github.com/gomathiperumal/SMART-CALCULATOR---PRO" }]
    },
    expense: {
      category: "Web Development",
      title: "Expense Tracker Analytics Dashboard",
      overview: "Expense Tracker Analytics Dashboard is a responsive web application designed to help users monitor their expenses, manage transactions and understand their financial activity through an interactive dashboard.",
      technologies: ["React.js", "JavaScript", "HTML", "CSS", "Local Storage"],
      status: "COMPLETED",
      featureHeading: "Key Features",
      features: ["Add and manage expenses.", "Track transactions and balances.", "Interactive dashboard.", "Expense categorisation.", "Persistent data storage using Local Storage.", "Responsive user interface."],
      contribution: "Developed the application using React.js, worked on reusable components, implemented expense tracking functionalities and designed the dashboard interface.",
      learning: ["React.js", "JavaScript", "Component-Based Development", "Local Storage", "UI Development"],
      links: [{ label: "GitHub", url: "https://github.com/gomathiperumal/EXPENSE-TRACKER" }]
    },
    interview: {
      category: "Artificial Intelligence · Web Development",
      title: "AI-Powered Mock Interview and Automated Feedback System",
      overview: "An AI-powered interview preparation platform in development to help students practise HR and technical interviews through an automated interview process. The system aims to generate relevant questions, analyse student responses, evaluate performance and provide personalised feedback.",
      technologies: ["React.js", "Python", "AI · planned implementation stack"],
      status: "IN DEVELOPMENT",
      featureHeading: "Planned Features",
      features: ["Automated HR interview questions.", "Technical interview questions.", "AI-based response analysis.", "Automated performance evaluation.", "Interview scores and feedback reports.", "Personalised improvement suggestions.", "Automated feedback report delivery to users' Gmail accounts."],
      contribution: "Working on the project concept, feature planning, frontend development and overall system design.",
      learning: ["AI Integration", "Python", "Web Application Development", "Automation", "System Design"],
      links: []
    },
    lavender: {
      category: "Creative Web Development",
      title: "Lavender Dream",
      overview: "Lavender Dream is a personalised interactive birthday surprise website created to deliver a memorable digital experience through creative storytelling, animated elements and personalised content.",
      technologies: ["React.js", "JavaScript", "HTML", "CSS"],
      status: "DEVELOPED",
      featureHeading: "Key Features",
      features: ["Interactive special-gift experience.", "Animated visual elements.", "Personalised messages.", "Image integration.", "Anime-inspired creative elements.", "Responsive website interface."],
      contribution: "Developed the frontend experience, implemented interactive elements and designed the visual presentation using React and CSS.",
      learning: ["React.js", "JavaScript", "CSS Animations", "Interactive UI", "Creative Web Design"],
      links: [{ label: "Live Preview", url: "https://6ac00a6ef2a45080e2b10212--meek-frangipane-868675.netlify.app/" }]
    },
    lucid: {
      category: "Artificial Intelligence · Game Development",
      title: "LUCID: AI-Integrated 3D Adventure Game",
      overview: "LUCID is an anime-inspired 3D mystery and puzzle adventure game exploring the integration of artificial intelligence into an interactive gaming environment. The project features exploration, memory-based mechanics and chapter-based storytelling.",
      technologies: ["Unity", "Artificial Intelligence"],
      status: "IN DEVELOPMENT",
      featureHeading: "Planned Features",
      features: ["3D exploration environment.", "Mystery and puzzle-based gameplay.", "Memory-based mechanics.", "Interactive rooms.", "Hidden objects.", "Chapter-based storytelling.", "Multiple outcomes."],
      contribution: "Collaborative project. Individual responsibilities are not specified.",
      learning: ["Unity", "3D Game Development", "Interactive Gameplay", "AI Integration"],
      links: []
    }
  };

  const projectCards = [...document.querySelectorAll("[data-project-card]")];
  const projectFilters = [...document.querySelectorAll("[data-project-filter]")];
  const projectFilterStatus = document.querySelector(".project-filter-status");
  const filterNames = {
    web: "Web Development",
    application: "Application Development",
    ai: "Artificial Intelligence",
    game: "Game Development"
  };

  projectFilters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.projectFilter;
      let visibleCount = 0;
      projectCards.forEach((card) => {
        const categories = card.dataset.categories.split(/\s+/);
        const matches = filter === "all" || categories.includes(filter);
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });
      projectFilters.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });
      projectFilterStatus.textContent = filter === "all"
        ? `Showing all ${visibleCount} projects`
        : `${visibleCount} ${filterNames[filter]} ${visibleCount === 1 ? "project" : "projects"}`;
    });
  });

  const dialogTitle = dialog.querySelector("#dialog-title");
  const dialogCategory = dialog.querySelector(".dialog-category");
  const dialogOverview = dialog.querySelector(".dialog-overview");
  const dialogTags = dialog.querySelector(".dialog-stack .tag-list");
  const dialogStatus = dialog.querySelector(".dialog-status");
  const dialogFeatureHeading = dialog.querySelector(".dialog-features .dialog-section-title");
  const dialogFeatures = dialog.querySelector(".dialog-feature-list");
  const dialogContribution = dialog.querySelector(".dialog-contribution p");
  const dialogLearning = dialog.querySelector(".dialog-learning .tag-list");
  const dialogLinks = dialog.querySelector(".dialog-links");
  const renderTags = (container, values) => {
    container.replaceChildren(...values.map((value) => {
      const tag = document.createElement("span");
      tag.textContent = value;
      return tag;
    }));
  };

  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const project = projects[button.dataset.project];
      if (!project) return;
      dialogCategory.textContent = project.category;
      dialogTitle.textContent = project.title;
      dialogOverview.textContent = project.overview;
      renderTags(dialogTags, project.technologies);
      dialogStatus.textContent = `STATUS  /  ${project.status}`;
      dialogFeatureHeading.textContent = project.featureHeading;
      dialogFeatures.replaceChildren(...project.features.map((feature) => {
        const item = document.createElement("li");
        item.textContent = feature;
        return item;
      }));
      dialogContribution.textContent = project.contribution;
      renderTags(dialogLearning, project.learning);
      dialogLinks.replaceChildren(...project.links.map(({ label, url }) => {
        const link = document.createElement("a");
        link.className = "project-link";
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", `${project.title} — ${label}`);
        link.append(document.createTextNode(label));
        const arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "↗";
        link.append(arrow);
        return link;
      }));
      dialogLinks.hidden = project.links.length === 0;
      dialog.classList.remove("is-closing");
      dialog.showModal();
    });
  });

  const closeDialog = () => {
    if (!dialog.open || dialog.classList.contains("is-closing")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }
    dialog.classList.add("is-closing");
    window.setTimeout(() => {
      if (dialog.open) dialog.close();
      dialog.classList.remove("is-closing");
    }, 180);
  };

  dialog.querySelector(".dialog-close").addEventListener("click", closeDialog);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeDialog();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && dialog.open) {
      event.preventDefault();
      closeDialog();
    }
  });

  let toastTimeout;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  };

  document.querySelector(".copy-email").addEventListener("click", async (event) => {
    const email = event.currentTarget.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email address copied to clipboard.");
    } catch (error) {
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = email;
      temporaryInput.setAttribute("readonly", "");
      temporaryInput.style.position = "fixed";
      temporaryInput.style.opacity = "0";
      document.body.append(temporaryInput);
      temporaryInput.select();
      const copied = document.execCommand("copy");
      temporaryInput.remove();
      showToast(copied ? "Email address copied to clipboard." : "Copy failed — use the email link instead.");
    }
  });

  const cursorGlow = document.querySelector(".cursor-glow");
  if (window.matchMedia("(pointer: fine) and (hover: hover)").matches) {
    window.addEventListener("pointermove", (event) => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }
})();
