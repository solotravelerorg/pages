document.addEventListener("DOMContentLoaded", () => {
  // Header Mobile Nav & Network Dropdown
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("open");
    });
  }

  const networkBtn = document.getElementById("networkMenuBtn");
  const networkMenu = document.getElementById("networkMenu");
  if (networkBtn && networkMenu) {
    networkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = networkMenu.classList.toggle("open");
      networkBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", () => {
      networkMenu.classList.remove("open");
      networkBtn.setAttribute("aria-expanded", "false");
    });
  }

  // Filter Pages by Collection
  const colPills = document.querySelectorAll(".st-cat-pill[data-col]");
  const pageCards = document.querySelectorAll(".st-page-card[data-col]");
  if (colPills.length && pageCards.length) {
    colPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        colPills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        const col = pill.dataset.col;
        pageCards.forEach((card) => {
          card.classList.toggle("hidden", col !== "all" && card.dataset.col !== col);
        });
      });
    });
  }
});
