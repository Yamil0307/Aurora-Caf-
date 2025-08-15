document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("nav-menu");

  if (!hamburger || !menu) return;

  function toggleMenu() {
    const isOpen = hamburger.getAttribute("aria-expanded") === "true";
    hamburger.setAttribute("aria-expanded", String(!isOpen));
    menu.classList.toggle("open", !isOpen);
  }

  hamburger.addEventListener("click", function (e) {
    e.stopPropagation();
    toggleMenu();
  });
  // Close when clicking outside the open nav
  document.addEventListener("click", function (e) {
    if (!menu.classList.contains("open")) return;
    const target = e.target;
    if (
      !menu.contains(target) &&
      target !== hamburger &&
      !hamburger.contains(target)
    ) {
      hamburger.setAttribute("aria-expanded", "false");
      menu.classList.remove("open");
    }
  });
  // Close when clicking a link in the nav
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (menu.classList.contains("open")) {
        hamburger.setAttribute("aria-expanded", "false");
        menu.classList.remove("open");
      }
    });
  });
  /* Testimonial carousel */
  (function () {
    const carousel = document.getElementById("testimonial-carousel");
    if (!carousel) return;
    const track = carousel.querySelector(".carousel-track");
    const items = Array.from(track.querySelectorAll(".carousel-item"));
    const btnPrev = carousel.querySelector(".carousel-prev");
    const btnNext = carousel.querySelector(".carousel-next");
    let current = 0;
    let timer = null;

    function show(index) {
      items.forEach((it, i) => {
        const hidden = i !== index;
        it.setAttribute("aria-hidden", String(hidden));
      });
      current = index;
    }

    function next() {
      show((current + 1) % items.length);
    }
    function prev() {
      show((current - 1 + items.length) % items.length);
    }

    if (btnNext) btnNext.addEventListener("click", next);
    if (btnPrev) btnPrev.addEventListener("click", prev);

    carousel.addEventListener("mouseenter", () => clearInterval(timer));
    carousel.addEventListener(
      "mouseleave",
      () => (timer = setInterval(next, 4000))
    );

    // init
    show(0);
    timer = setInterval(next, 4000);
  })();

  /* Menu filters */
  (function () {
    const filterBar = document.querySelectorAll(".filter-btn");
    const cards = Array.from(document.querySelectorAll(".menu-card"));
    if (!filterBar.length || !cards.length) return;

    function applyFilter(filter) {
      cards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const match = filter === "all" || cat === filter;
        card.style.display = match ? "flex" : "none";
        card.setAttribute("aria-hidden", String(!match));
      });
    }

    filterBar.forEach((btn) => {
      btn.addEventListener("click", function () {
        // update active state
        filterBar.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        this.classList.add("active");
        this.setAttribute("aria-pressed", "true");

        const filter = this.getAttribute("data-filter");
        applyFilter(filter);
      });
    });

    // init show all
    applyFilter("all");
  })();

  /* Reveal on scroll + stagger for menu cards */
  (function () {
    const prefersReduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduce) return; // avoid animations if user prefers reduced motion

    const reveals = Array.from(document.querySelectorAll(".reveal"));
    const menuCards = Array.from(document.querySelectorAll(".menu-card"));

    // apply stagger variable to menu cards
    menuCards.forEach((card, i) => {
      const ms = i * 80; // 80ms between cards
      card.style.setProperty("--stagger-ms", ms + "ms");
      card.classList.add("reveal");
    });

    // IntersectionObserver to toggle in-view
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.12 }
    );

    // observe both pre-marked reveals and menu cards
    reveals.concat(menuCards).forEach((el) => io.observe(el));
  })();
});
