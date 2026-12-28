/* Minimal, dependency-free interactivity for Nihal N Maganur's portfolio */

(function () {
  "use strict";

  const GALLERIES = {
    sv: [
      {
        src: "./assets/projects/sv-command-center.png",
        alt: "SentinelVision Command Center dashboard displaying live KPIs and forensic analysis controls",
        caption: "SentinelVision — 01 / 04 · Command Center Dashboard",
      },
      {
        src: "./assets/projects/sv-live-surveillance.png",
        alt: "SentinelVision live optical CCTV surveillance HUD with tracking brackets and GPS telemetry",
        caption: "SentinelVision — 02 / 04 · Live Optical CCTV Surveillance HUD",
      },
      {
        src: "./assets/projects/sv-criminal-registry.png",
        alt: "SentinelVision biometric dossier database listing UID records and status toggles",
        caption: "SentinelVision — 03 / 04 · Criminal Dossier Registry",
      },
      {
        src: "./assets/projects/sv-geo-tracking.png",
        alt: "SentinelVision interactive Leaflet.js and Esri geo-tracking map with chronological sighting trail",
        caption: "SentinelVision — 04 / 04 · Geo-Tracking & Movement Trail Map",
      },
    ],
    gsd: [
      {
        src: "./assets/projects/gsd-extension-popup.png",
        alt: "Gmail Spam Detector extension popup console showing verdict, confidence score, summary, and sender controls",
        caption: "Gmail Spam Detector — 01 / 04 · Extension Popup Console",
      },
      {
        src: "./assets/projects/gsd-inbox-badges.png",
        alt: "Gmail inbox rows annotated with cached SPAM shield and promotional classification badges",
        caption: "Gmail Spam Detector — 02 / 04 · Unified Inbox Row Badges",
      },
      {
        src: "./assets/projects/gsd-promo-banner.png",
        alt: "Gmail thread showing slim amber promotional warning banner and floating status widget",
        caption: "Gmail Spam Detector — 03 / 04 · Promotional Warning Banner",
      },
      {
        src: "./assets/projects/gsd-ham-banner.png",
        alt: "Gmail thread showing green confirmed-safe HAM banner with extracted summary",
        caption: "Gmail Spam Detector — 04 / 04 · Verified Safe (HAM) Banner",
      },
    ],
  };

  /* 1. Sticky header scroll state --------------------------------------- */
  const header = document.getElementById("site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* 2. Mobile navigation drawer ----------------------------------------- */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");

  const setDrawerOpen = (open) => {
    if (!menuBtn || !drawer) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("no-scroll", open);
  };

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) setDrawerOpen(false);
    });
  }

  /* 4. Active nav section highlighting ---------------------------------- */
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* 5. Scroll reveal animations ----------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -16px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }

  /* 6. Project screenshot gallery tabs ---------------------------------- */
  document.querySelectorAll(".gallery-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const project = tab.dataset.project;
      const index = Number(tab.dataset.index);
      const items = GALLERIES[project];
      if (!items || !items[index]) return;

      const card = tab.closest(".project-card");
      if (!card) return;

      card.querySelectorAll(".gallery-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      const img = card.querySelector(`[data-gallery-img="${project}"]`);
      const zoomBtn = card.querySelector(`[data-lightbox-project="${project}"]`);
      if (zoomBtn) zoomBtn.setAttribute("data-lightbox-index", String(index));

      if (img) {
        img.classList.add("is-fading");
        const target = items[index];
        const preloader = new Image();
        preloader.onload = () => {
          img.src = target.src;
          img.alt = target.alt;
          img.classList.remove("is-fading");
        };
        preloader.onerror = () => {
          img.src = target.src;
          img.alt = target.alt;
          img.classList.remove("is-fading");
        };
        preloader.src = target.src;
      }
    });
  });

  /* 7. Image lightbox --------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let activeProject = null;
  let activeIndex = 0;
  let lastTrigger = null;

  const renderLightbox = () => {
    if (!activeProject || !GALLERIES[activeProject]) return;
    const list = GALLERIES[activeProject];
    const item = list[activeIndex];
    if (!item || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  };

  const openLightbox = (project, index, trigger) => {
    if (!lightbox || !GALLERIES[project]) return;
    activeProject = project;
    activeIndex = index;
    lastTrigger = trigger || null;
    renderLightbox();
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("no-scroll");
    activeProject = null;
    if (lastTrigger) lastTrigger.focus();
  };

  const stepLightbox = (delta) => {
    if (!activeProject || !GALLERIES[activeProject]) return;
    const len = GALLERIES[activeProject].length;
    activeIndex = (activeIndex + delta + len) % len;
    renderLightbox();
  };

  document.querySelectorAll("[data-lightbox-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(
        btn.getAttribute("data-lightbox-project"),
        Number(btn.getAttribute("data-lightbox-index") || 0),
        btn
      );
    });
  });

  if (lightbox) {
    lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
  }
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      } else if (drawer && drawer.classList.contains("is-open")) {
        setDrawerOpen(false);
      }
    } else if (lightbox && !lightbox.hidden) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    }
  });

  /* 8. Honours filter tabs ---------------------------------------------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const honourRows = document.querySelectorAll(".honour-row");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      honourRows.forEach((row) => {
        const show = filter === "all" || row.dataset.level === filter;
        row.hidden = !show;
      });
    });
  });

  /* 9. Copy email + toast ----------------------------------------------- */
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  };

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "nihalmagnur@gmail.com";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const input = document.createElement("textarea");
          input.value = email;
          input.style.position = "fixed";
          input.style.opacity = "0";
          document.body.appendChild(input);
          input.select();
          document.execCommand("copy");
          document.body.removeChild(input);
        }
        showToast("Copied " + email);
      } catch (e) {
        showToast("Email: " + email);
      }
    });
  }
})();
