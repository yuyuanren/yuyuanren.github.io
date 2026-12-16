(() => {
  const root = document.documentElement;
  const language = document.querySelector(".language");
  const description = document.querySelector('meta[name="description"]');
  const title = document.title;
  const chineseDescription = description.content;
  const labels = document.querySelectorAll("[data-en-label]");
  labels.forEach((el) => {
    el.dataset.zhLabel = el.getAttribute("aria-label");
  });

  function showEnglish(english) {
    root.lang = english ? "en" : "zh-CN";
    document.title = english ? "Yuyuan Ren | Academic Homepage" : title;
    description.content = english ? description.dataset.en : chineseDescription;
    labels.forEach((el) => el.setAttribute("aria-label", english ? el.dataset.enLabel : el.dataset.zhLabel));
  }

  const requested = new URLSearchParams(location.search).get("lang");
  let english = requested === "en";
  if (requested !== "en" && requested !== "zh") {
    try {
      english = localStorage.getItem("language") === "en";
    } catch {
      // Direct language links also work with storage disabled.
    }
  }
  showEnglish(english);
  language.hidden = false;
  language.addEventListener("click", () => {
    const header = document.querySelector("header").offsetHeight;
    const anchor = [...document.querySelectorAll("section, article, .award")]
      .reverse()
      .find((el) => !el.hidden && el.getBoundingClientRect().top <= header + 30);
    const top = anchor?.getBoundingClientRect().top;
    showEnglish(root.lang !== "en");
    if (location.protocol !== "file:") {
      const url = new URL(location.href);
      url.searchParams.set("lang", root.lang === "en" ? "en" : "zh");
      history.replaceState(null, "", url);
    }
    if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: "instant" });
    try {
      localStorage.setItem("language", root.lang);
    } catch {
      // Retain the choice for this page view.
    }
  });

  const papers = document.querySelectorAll(".paper");
  const filters = document.querySelector(".filters");
  function filterBy(status) {
    filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.filter === status));
    papers.forEach((paper) => {
      paper.hidden = status !== "all" && paper.dataset.status !== status;
    });
  }
  filters.hidden = false;
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) filterBy(button.dataset.filter);
  });

  function expand(button, open) {
    button.setAttribute("aria-expanded", open);
    document.getElementById(button.getAttribute("aria-controls")).hidden = !open;
  }
  document.querySelectorAll("button[aria-controls]").forEach((button) => {
    button.hidden = false;
    expand(button, false);
    button.addEventListener("click", () => expand(button, button.getAttribute("aria-expanded") !== "true"));
  });

  const links = [...document.querySelectorAll("nav a")];
  const sections = links.map((link) => document.querySelector(link.hash));
  function updateNav() {
    const bottom = window.scrollY + innerHeight >= root.scrollHeight - 2;
    const current = sections.findLastIndex((section) => section.getBoundingClientRect().top <= 135);
    const active = bottom && !(location.hash === "#projects" && current === 2) ? sections.length - 1 : current;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function openTarget() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches("article")) {
      if (target.hidden) filterBy("all");
      expand(target.querySelector("button[aria-controls]"), true);
      target.scrollIntoView();
    }
    updateNav();
  }
  window.addEventListener("hashchange", openTarget);
  window.addEventListener("scroll", updateNav, { passive: true });
  window.addEventListener("resize", updateNav);
  openTarget();
})();
