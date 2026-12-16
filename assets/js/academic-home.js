(() => {
  const publications = document.getElementById("publications");
  const filters = publications.querySelector(".publication-filters");
  const buttons = filters.querySelectorAll("button");
  const papers = publications.querySelectorAll(".publication-item");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const topic = button.dataset.filter;
      buttons.forEach(other => other.setAttribute("aria-pressed", other === button));
      papers.forEach(paper => {
        paper.hidden = topic !== "all" && paper.dataset.topic !== topic;
      });
      publications.classList.toggle("filtered", topic !== "all");
    });
  });
  filters.hidden = false;

  // Keep the full text readable when scripts are disabled.
  publications.querySelectorAll(".publication-links button").forEach(button => {
    const highlights = document.getElementById(button.getAttribute("aria-controls"));
    highlights.hidden = true;
    button.hidden = false;
    button.addEventListener("click", () => {
      highlights.hidden = !highlights.hidden;
      button.setAttribute("aria-expanded", !highlights.hidden);
    });
  });

  const sections = Array.from(document.querySelectorAll('.academic-nav__links a[href*="#"]'))
    .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(item => item.section);
  sections.forEach(({ link }) => {
    link.addEventListener("click", () => {
      document.getElementById("academic-nav-toggle").checked = false;
    });
  });

  function updateNavigation() {
    let current = sections[0];
    for (const item of sections) {
      if (item.section.getBoundingClientRect().top > 100) break;
      current = item;
    }
    sections.forEach(item => item.link.classList.toggle("active", item === current));
  }

  window.addEventListener("scroll", updateNavigation, { passive: true });
  updateNavigation();
})();
