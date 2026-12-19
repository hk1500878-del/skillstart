
/* ============================================
   SKILLSTART - COMPLETE JAVASCRIPT
   Navigation + URL Routes + Search + Quiz
   Roadmaps + Progress + Saved Resources
   Dark Mode + Project Guides
   ============================================ */

(() => {
  "use strict";

  // ------------------------------------------
  // 1. BASIC HELPERS AND STORAGE
  // ------------------------------------------

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const $$ = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));

  const STORAGE_KEYS = {
    theme: "skillstart-theme-v1",
    saved: "skillstart-saved-resources-v1",
    progress: "skillstart-roadmap-progress-v1"
  };

  const validPages = [
    "home",
    "skills",
    "roadmaps",
    "resources",
    "projects",
    "careers",
    "safety"
  ];

  function safeRead(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn("Could not read saved data:", error);
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn("Could not save data:", error);
      showToast("Your browser could not save this change.");
      return false;
    }
  }

  let savedResources = safeRead(STORAGE_KEYS.saved, []);
  if (!Array.isArray(savedResources)) {
    savedResources = [];
  }

  let roadmapProgress = safeRead(STORAGE_KEYS.progress, {});
  if (
    !roadmapProgress ||
    typeof roadmapProgress !== "object" ||
    Array.isArray(roadmapProgress)
  ) {
    roadmapProgress = {};
  }

  let activeRoadmap = "web";
  let savedOnly = false;
  let toastTimer;

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }


  // ------------------------------------------
  // 2. WEBSITE NAVIGATION AND URL ROUTING
  // ------------------------------------------

  function navigate(pageName, options = {}) {
    if (!validPages.includes(pageName)) {
      pageName = "home";
    }

    const target = $(`[data-page-section="${pageName}"]`);
    if (!target) return;

    // Show selected section and hide other sections.
    $$("[data-page-section]").forEach(section => {
      section.classList.toggle("active", section === target);
    });

    // Highlight selected navigation button.
    $$(".nav-link").forEach(link => {
      const active = link.dataset.page === pageName;

      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    // Close mobile navigation after selection.
    $("#mainNav")?.classList.remove("open");
    $("#menuToggle")?.setAttribute("aria-expanded", "false");

    // Update URL without reloading the entire website.
    if (
      options.updateURL !== false &&
      window.location.hash !== `#${pageName}`
    ) {
      window.location.hash = pageName;
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    // Scroll to Skill Finder when requested.
    if (options.scrollToQuiz) {
      setTimeout(() => {
        $("#skillFinder")?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, 250);
    }
  }

  // Read the requested section from the URL.
  function openPageFromURL() {
    const requestedPage = window.location.hash.slice(1);

    const page = validPages.includes(requestedPage)
      ? requestedPage
      : "home";

    navigate(page, { updateURL: false });
  }

  // Run when URL hash changes.
  window.addEventListener("hashchange", openPageFromURL);


  // ------------------------------------------
  // 3. ROADMAP DATA
  // ------------------------------------------

  const roadmapData = {
    web: {
      title: "Web Development",
      icon: "</>",
      iconClass: "icon-blue",
      description: "Learn how websites are created step by step.",
      steps: [
        ["Understand the Web", "Learn about websites and browsers."],
        ["Learn HTML", "Practise headings, paragraphs, links and images."],
        ["Learn CSS", "Explore colours, fonts, spacing and layouts."],
        ["Responsive Design", "Make websites work on mobile and laptop screens."],
        ["Learn JavaScript", "Understand variables, functions and interactions."],
        ["Build a Project", "Create your own beginner-friendly website."]
      ]
    },

    design: {
      title: "Graphic Design",
      icon: "◈",
      iconClass: "icon-orange",
      description: "Learn visual communication and creative design.",
      steps: [
        ["Understand Design", "Explore examples of good visual design."],
        ["Learn Colours", "Understand colour combinations."],
        ["Typography", "Practise choosing readable fonts."],
        ["Layouts", "Learn spacing and visual hierarchy."],
        ["Design a Poster", "Create a simple educational poster."],
        ["Review Your Work", "Check readability and improve your design."]
      ]
    },

    video: {
      title: "Video Editing",
      icon: "▶",
      iconClass: "icon-purple",
      description: "Learn how to plan and edit videos.",
      steps: [
        ["Choose a Topic", "Decide what your video will explain."],
        ["Write a Storyboard", "Plan your scenes."],
        ["Learn Editing", "Practise trimming and arranging clips."],
        ["Add Captions", "Make your video easy to understand."],
        ["Balance Sound", "Keep dialogue clear and understandable."],
        ["Review Your Video", "Check timing and correct mistakes."]
      ]
    },

    programming: {
      title: "Programming",
      icon: "{ }",
      iconClass: "icon-green",
      description: "Develop logical thinking through coding.",
      steps: [
        ["Understand Instructions", "Break a problem into smaller steps."],
        ["Learn Variables", "Store information in variables."],
        ["Use Conditions", "Explore if and else statements."],
        ["Learn Loops", "Understand repeated instructions."],
        ["Learn Functions", "Create reusable blocks of code."],
        ["Build a Program", "Create a small calculator or quiz."]
      ]
    },

    marketing: {
      title: "Digital Marketing",
      icon: "↗",
      iconClass: "icon-pink",
      description: "Learn digital communication and content planning.",
      steps: [
        ["Understand Audiences", "Identify who your content helps."],
        ["Set a Goal", "Decide the purpose of your message."],
        ["Plan Content", "Create a simple content plan."],
        ["Learn Visual Design", "Create clear digital content."],
        ["Understand Analytics", "Explore views and engagement."],
        ["Review Responsibly", "Check your information before sharing."]
      ]
    },

    ai: {
      title: "AI Literacy",
      icon: "✳",
      iconClass: "icon-teal",
      description: "Understand artificial intelligence responsibly.",
      steps: [
        ["Understand AI", "Explore examples of artificial intelligence."],
        ["Explore AI Tools", "Learn what different tools can do."],
        ["Check Information", "Verify AI-generated answers."],
        ["Protect Privacy", "Do not share passwords or private details."],
        ["Use AI Ethically", "Follow school rules and give credit."],
        ["Understand Limitations", "Learn where AI can make mistakes."]
      ]
    }
  };


  // ------------------------------------------
  // 4. PROJECT GUIDE DATA
  // ------------------------------------------

  const projectGuides = {
    portfolio: {
      title: "Personal Portfolio",
      steps: [
        "Write a short introduction.",
        "Create sections for interests and skills.",
        "Use HTML to build the structure.",
        "Use CSS to style the website.",
        "Check your website before sharing."
      ]
    },

    todo: {
      title: "To-do List",
      steps: [
        "Create a task input field.",
        "Create an Add button.",
        "Use JavaScript to display tasks.",
        "Add complete and remove options.",
        "Test different tasks."
      ]
    },

    poster: {
      title: "Digital Poster",
      steps: [
        "Choose an educational topic.",
        "Write a clear headline.",
        "Choose readable colours.",
        "Arrange the text and images.",
        "Check your final design."
      ]
    },

    calculator: {
      title: "Simple Calculator",
      steps: [
        "Create number inputs.",
        "Add mathematical operation buttons.",
        "Write JavaScript calculations.",
        "Handle invalid inputs.",
        "Test the calculator."
      ]
    },

    video: {
      title: "Short Video Plan",
      steps: [
        "Choose a topic.",
        "Write an opening line.",
        "Plan your scenes.",
        "Prepare captions.",
        "Review sound and timing."
      ]
    },

    safety: {
      title: "Online Safety Guide",
      steps: [
        "Choose important safety tips.",
        "Write simple explanations.",
        "Use appropriate images.",
        "Make the guide easy to read.",
        "Review your information."
      ]
    }
  };


  // ------------------------------------------
  // 5. DARK AND LIGHT MODE
  // ------------------------------------------

  function setTheme(theme) {
    const dark = theme === "dark";

    document.body.classList.toggle("dark-theme", dark);

    const toggle = $("#themeToggle");

    if (toggle) {
      toggle.textContent = dark ? "☼" : "◐";

      toggle.setAttribute(
        "aria-label",
        dark ? "Switch to light mode" : "Switch to dark mode"
      );
    }

    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (error) {
      console.warn("Theme preference could not be saved.");
    }
  }

  $("#themeToggle")?.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-theme")
      ? "light"
      : "dark";

    setTheme(nextTheme);

    showToast(`${nextTheme} mode enabled.`);
  });


  // ------------------------------------------
  // 6. MAIN NAVIGATION BUTTONS
  // ------------------------------------------

  document.addEventListener("click", event => {
    const pageButton = event.target.closest("[data-page]");

    if (pageButton) {
      navigate(pageButton.dataset.page, {
        scrollToQuiz: pageButton.dataset.scrollToQuiz === "true"
      });
      return;
    }

    const roadmapButton = event.target.closest("[data-open-roadmap]");

    if (roadmapButton) {
      navigate("roadmaps");
      chooseRoadmap(roadmapButton.dataset.openRoadmap);
      return;
    }

    const projectButton = event.target.closest("[data-project]");

    if (projectButton) {
      showProjectGuide(projectButton.dataset.project);
    }
  });


  // ------------------------------------------
  // 7. MOBILE MENU
  // ------------------------------------------

  $("#menuToggle")?.addEventListener("click", () => {
    const menu = $("#mainNav");

    if (!menu) return;

    const isOpen = menu.classList.toggle("open");

    $("#menuToggle").setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });


  // ------------------------------------------
  // 8. SKILL SEARCH AND CATEGORY FILTERS
  // ------------------------------------------

  function filterSkills() {
    const searchText = ($("#skillSearch")?.value || "")
      .trim()
      .toLowerCase();

    const selectedCategory =
      $(".filter-button.active")?.dataset.skillFilter || "all";

    let visibleCount = 0;

    $$(".skill-card").forEach(card => {
      const categoryMatch =
        selectedCategory === "all" ||
        card.dataset.category === selectedCategory;

      const textToSearch =
        `${card.dataset.search || ""} ${card.textContent}`.toLowerCase();

      const searchMatch =
        !searchText || textToSearch.includes(searchText);

      const visible = categoryMatch && searchMatch;

      card.hidden = !visible;

      if (visible) visibleCount++;
    });

    if ($("#skillsEmpty")) {
      $("#skillsEmpty").hidden = visibleCount > 0;
    }
  }

  $("#skillSearch")?.addEventListener("input", filterSkills);

  $$(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
      $$(".filter-button").forEach(item => {
        item.classList.toggle("active", item === button);
      });

      filterSkills();
    });
  });


  // ------------------------------------------
  // 9. SKILL FINDER QUIZ
  // ------------------------------------------

  function getQuizSuggestion(interest, goal) {
    if (goal === "website") {
      return {
        title: "Try Web Development",
        detail:
          "Start with HTML, then learn CSS and JavaScript. " +
          "You can use these skills to create websites and web applications."
      };
    }

    if (goal === "visual") {
      return {
        title: interest === "business"
          ? "Try Digital Content Design"
          : "Try Graphic Design and Video Editing",
        detail:
          "Explore colours, layouts, visual storytelling and creative projects."
      };
    }

    if (goal === "campaign") {
      return {
        title: "Try Digital Marketing",
        detail:
          "Learn about audiences, communication and responsible digital campaigns."
      };
    }

    if (goal === "explore") {
      return {
        title: "Try AI Literacy",
        detail:
          "Explore artificial intelligence tools, verify information and learn responsible AI use."
      };
    }

    if (interest === "creative") {
      return {
        title: "Try Graphic Design",
        detail: "Start with colours, typography and simple creative designs."
      };
    }

    if (interest === "business") {
      return {
        title: "Try Digital Marketing",
        detail: "Explore communication, content planning and digital audiences."
      };
    }

    return {
      title: "Try Programming Basics",
      detail: "Start with simple coding concepts and beginner projects."
    };
  }

  $("#skillQuiz")?.addEventListener("submit", event => {
    event.preventDefault();

    const interest = $("#interestSelect")?.value;
    const goal = $("#goalSelect")?.value;

    if (!interest || !goal) {
      showToast("Please answer both questions first.");
      return;
    }

    const suggestion = getQuizSuggestion(interest, goal);
    const result = $("#quizResult");

    if (!result) return;

    const heading = document.createElement("strong");
    heading.textContent = suggestion.title;

    const description = document.createElement("span");
    description.textContent = suggestion.detail;

    result.replaceChildren(heading, description);
    result.hidden = false;
  });


  // ------------------------------------------
  // 10. LEARNING ROADMAP AND PROGRESS
  // ------------------------------------------

  function updateProgress() {
    const data = roadmapData[activeRoadmap];
    if (!data) return;

    const completedSteps = new Set(
      Array.isArray(roadmapProgress[activeRoadmap])
        ? roadmapProgress[activeRoadmap]
        : []
    );

    const percentage = Math.round(
      (completedSteps.size / data.steps.length) * 100
    );

    if ($("#progressCount")) {
      $("#progressCount").textContent =
        `${completedSteps.size} of ${data.steps.length} steps complete`;
    }

    if ($("#progressPercent")) {
      $("#progressPercent").textContent = `${percentage}%`;
    }

    if ($("#progressBar")) {
      $("#progressBar").style.width = `${percentage}%`;
    }
  }

  function chooseRoadmap(key) {
    if (!roadmapData[key]) return;

    activeRoadmap = key;

    const data = roadmapData[key];

    if ($("#roadmapTitle")) {
      $("#roadmapTitle").textContent = data.title;
    }

    if ($("#roadmapDescription")) {
      $("#roadmapDescription").textContent = data.description;
    }

    const icon = $("#roadmapIcon");

    if (icon) {
      icon.textContent = data.icon;
      icon.className = `roadmap-large-icon ${data.iconClass}`;
    }

    $$(".roadmap-option").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.roadmap === key
      );
    });

    const container = $("#roadmapSteps");
    if (!container) return;

    container.replaceChildren();

    const completed = new Set(
      Array.isArray(roadmapProgress[key])
        ? roadmapProgress[key]
        : []
    );

    data.steps.forEach(([title, description], index) => {
      const label = document.createElement("label");
      label.className = "roadmap-step";

      if (completed.has(index)) {
        label.classList.add("completed");
      }

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "step-check";
      checkbox.checked = completed.has(index);

      const content = document.createElement("span");

      const heading = document.createElement("h3");
      heading.textContent =
        `${String(index + 1).padStart(2, "0")}. ${title}`;

      const paragraph = document.createElement("p");
      paragraph.textContent = description;

      content.append(heading, paragraph);
      label.append(checkbox, content);
      container.append(label);

      checkbox.addEventListener("change", () => {
        const current = new Set(
          Array.isArray(roadmapProgress[key])
            ? roadmapProgress[key]
            : []
        );

        if (checkbox.checked) {
          current.add(index);
        } else {
          current.delete(index);
        }

        roadmapProgress[key] = Array.from(current);

        safeWrite(STORAGE_KEYS.progress, roadmapProgress);

        label.classList.toggle("completed", checkbox.checked);

        updateProgress();
      });
    });

    updateProgress();
  }

  $$(".roadmap-option").forEach(button => {
    button.addEventListener("click", () => {
      chooseRoadmap(button.dataset.roadmap);
    });
  });


  // ------------------------------------------
  // 11. SAVE LEARNING RESOURCES
  // ------------------------------------------

  function renderSavedResources() {
    const cards = $$(".resource-card");
    let visibleCount = 0;

    cards.forEach(card => {
      const id = card.dataset.resourceId;
      const isSaved = savedResources.includes(id);

      const button = $(".save-button", card);

      if (button) {
        button.textContent = isSaved ? "♥" : "♡";
        button.setAttribute("aria-pressed", String(isSaved));
      }

      card.hidden = savedOnly && !isSaved;

      if (!card.hidden) visibleCount++;
    });

    const toggle = $("#savedOnlyToggle");

    if (toggle) {
      toggle.textContent = savedOnly
        ? "Show all resources"
        : "♡ Show saved";

      toggle.setAttribute("aria-pressed", String(savedOnly));
    }

    const empty = $("#savedResourcesEmpty");

    if (empty) {
      empty.hidden = !(savedOnly && visibleCount === 0);
    }
  }

  $("#resourceGrid")?.addEventListener("click", event => {
    const button = event.target.closest(".save-button");
    if (!button) return;

    const card = button.closest(".resource-card");
    if (!card) return;

    const id = card.dataset.resourceId;

    if (savedResources.includes(id)) {
      savedResources = savedResources.filter(item => item !== id);
      showToast("Resource removed from saved items.");
    } else {
      savedResources.push(id);
      showToast("Resource saved.");
    }

    safeWrite(STORAGE_KEYS.saved, savedResources);
    renderSavedResources();
  });

  $("#savedOnlyToggle")?.addEventListener("click", () => {
    savedOnly = !savedOnly;
    renderSavedResources();
  });


  // ------------------------------------------
  // 12. PRACTICE PROJECT DETAILS
  // ------------------------------------------

  function showProjectGuide(projectKey) {
    const guide = projectGuides[projectKey];

    if (!guide) return;

    const dialog = $("#projectDialog");
    const title = $("#dialogTitle");
    const content = $("#dialogContent");

    if (!dialog || !title || !content) return;

    title.textContent = guide.title;

    const list = document.createElement("ol");
    list.className = "dialog-steps";

    guide.steps.forEach(step => {
      const item = document.createElement("li");
      item.textContent = step;
      list.append(item);
    });

    const note = document.createElement("p");
    note.className = "small-note";
    note.textContent =
      "Start with a simple version, test it and improve it.";

    content.replaceChildren(list, note);

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      showToast("Your browser does not support this pop-up.");
    }
  }

  $("#dialogClose")?.addEventListener("click", () => {
    $("#projectDialog")?.close();
  });

  $("#projectDialog")?.addEventListener("click", event => {
    const dialog = $("#projectDialog");

    if (event.target === dialog) {
      dialog.close();
    }
  });


  // ------------------------------------------
  // 13. INITIAL WEBSITE SETUP
  // ------------------------------------------

  let startingTheme = "light";

  try {
    startingTheme =
      localStorage.getItem(STORAGE_KEYS.theme) || "light";
  } catch (error) {
    console.warn("Could not load theme preference.");
  }

  setTheme(startingTheme);

  chooseRoadmap("web");
  renderSavedResources();

  if ($("#currentYear")) {
    $("#currentYear").textContent = new Date().getFullYear();
  }

  // Open the correct section when the website loads.
  openPageFromURL();

})();
