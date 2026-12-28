/* Lightweight, dependency-free interactions for nihalmaganur.netlify.app */

(function () {
  "use strict";

  const GALLERIES = {
    sv: [
      {
        src: "./assets/projects/sv-command-center.png",
        alt: "SentinelVision Command Center dashboard displaying live KPIs and forensic analysis controls",
        caption: "SentinelVision — 01 / 04 · Command Center",
      },
      {
        src: "./assets/projects/sv-live-surveillance.png",
        alt: "SentinelVision live optical CCTV surveillance HUD with tracking brackets and GPS telemetry",
        caption: "SentinelVision — 02 / 04 · Live Optical CCTV HUD",
      },
      {
        src: "./assets/projects/sv-criminal-registry.png",
        alt: "SentinelVision biometric dossier database listing UID records and status toggles",
        caption: "SentinelVision — 03 / 04 · Dossier Registry",
      },
      {
        src: "./assets/projects/sv-geo-tracking.png",
        alt: "SentinelVision interactive Leaflet.js and Esri geo-tracking map with chronological sighting trail",
        caption: "SentinelVision — 04 / 04 · Geo-Tracking Map",
      },
    ],
    gsd: [
      {
        src: "./assets/projects/gsd-extension-popup.png",
        alt: "Gmail Spam Detector extension popup console displaying verdict, confidence score, summary, and sender controls",
        caption: "Gmail Spam Detector — 01 / 04 · Popup Console",
      },
      {
        src: "./assets/projects/gsd-inbox-badges.png",
        alt: "Gmail inbox rows annotated with cached SPAM shield and promotional classification badges",
        caption: "Gmail Spam Detector — 02 / 04 · Inbox Row Badges",
      },
      {
        src: "./assets/projects/gsd-promo-banner.png",
        alt: "Gmail thread showing slim amber promotional warning banner and floating status widget",
        caption: "Gmail Spam Detector — 03 / 04 · Promotional Banner",
      },
      {
        src: "./assets/projects/gsd-ham-banner.png",
        alt: "Gmail thread showing green confirmed-safe HAM banner with extracted summary",
        caption: "Gmail Spam Detector — 04 / 04 · Safe (HAM) Banner",
      },
    ],
    awards: [
      {
        src: "./assets/awards/01-ignitron-2025-trophy.jpg",
        alt: "Nihal N Maganur holding IGNITRON 2025 General Championship Runner-Up trophy",
        caption: "01 / 12 · IGNITRON 2025 General Championship — Runner-Up, GM University",
      },
      {
        src: "./assets/awards/02-ignitron-2025-stage.jpg",
        alt: "Receiving IGNITRON 2025 General Championship trophy on stage",
        caption: "02 / 12 · IGNITRON 2025 General Championship — Stage Presentation, GM University",
      },
      {
        src: "./assets/awards/03-ideathon-2025.jpg",
        alt: "Ideathon 2025 trophy and certificate at GM University",
        caption: "03 / 12 · Ideathon 2025 — 2nd Place, GM University",
      },
      {
        src: "./assets/awards/04-hack-for-hire-2025.jpg",
        alt: "Receiving 2nd Place trophy at Hack for Hire 24-hour national hackathon",
        caption: "04 / 12 · Hack for Hire — 2nd Place + SafeCloak Offer, Anvesana TBI · PESITM",
      },
      {
        src: "./assets/awards/05-finnovate-2025.jpg",
        alt: "Receiving 1st Place certificate at Finnovate 2025",
        caption: "05 / 12 · Finnovate 2025 — 1st Place, GM University IGNITRON 2K25",
      },
      {
        src: "./assets/awards/06-minds-to-market-2026.jpg",
        alt: "Receiving 1st Place certificate at Minds to Market Startup Challenge",
        caption: "06 / 12 · Minds to Market — 1st Place, GM Business School (2026)",
      },
      {
        src: "./assets/awards/07-ieee-ai-knowledge.jpg",
        alt: "Receiving 1st Place certificate at IEEE AI Knowledge Competition",
        caption: "07 / 12 · IEEE AI Knowledge Competition — 1st Place, Anveshan, JNNCE",
      },
      {
        src: "./assets/awards/08-fraudlens-ide-bootcamp-2026.jpg",
        alt: "Receiving 1st Place at MoE AICTE IDE Bootcamp Edition 3 Phase I",
        caption: "08 / 12 · FraudLens Pitch & IDE Bootcamp — 1st Place, MoE · AICTE (2026)",
      },
      {
        src: "./assets/awards/09-yugma-techfest-state.jpg",
        alt: "Receiving 3rd Place certificate at YUGMA TechFest 1.0",
        caption: "09 / 12 · YUGMA TechFest 1.0 — 3rd Place, Innovista State Symposium, JNNCE",
      },
      {
        src: "./assets/awards/10-finnovate-2026.jpg",
        alt: "Finnovate 2026 2nd Place trophy and certificate at GM University",
        caption: "10 / 12 · Finnovate 2026 — 2nd Place, GM University",
      },
      {
        src: "./assets/awards/11-ai-product-pitching-2026.jpg",
        alt: "AI Product Pitching 2026 2nd Place trophy and certificate at GM University",
        caption: "11 / 12 · AI Product Pitching 2026 — 2nd Place (SentinelVision), GM University",
      },
      {
        src: "./assets/awards/12-gmu-double-podium-2026.jpg",
        alt: "Holding two national trophies in front of GM University",
        caption: "12 / 12 · Double National Finish — Finnovate & AI Pitching, GM University (2026)",
      },
    ],
  };

  /* 1. Sticky header border & scroll progress hairline ----------------- */
  const header = document.getElementById("site-header");
  const progress = document.getElementById("scroll-progress");

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = `scaleX(${pct})`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* 2. Mobile drawer ---------------------------------------------------- */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");

  const setDrawerOpen = (open) => {
    if (!menuBtn || !drawer) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("no-scroll", open);
  };

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      setDrawerOpen(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) setDrawerOpen(false);
    });
  }

  /* 3. Active navigation link ------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll(".nav .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* 4. Scroll reveal ---------------------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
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
      { threshold: 0.04, rootMargin: "0px 0px -12px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }

  /* 5. Case-study plate gallery tabs ------------------------------------ */
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const project = tab.dataset.project;
      const index = Number(tab.dataset.index);
      const list = GALLERIES[project];
      if (!list || !list[index]) return;

      const article = tab.closest(".case");
      if (!article) return;

      article.querySelectorAll(".tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      article
        .querySelectorAll(`[data-lightbox-project="${project}"]`)
        .forEach((btn) => btn.setAttribute("data-lightbox-index", String(index)));

      const img = article.querySelector(`[data-gallery-img="${project}"]`);
      if (img) {
        const target = list[index];
        img.classList.add("is-fading");
        const loader = new Image();
        loader.onload = loader.onerror = () => {
          img.src = target.src;
          img.alt = target.alt;
          img.classList.remove("is-fading");
        };
        loader.src = target.src;
      }
    });
  });

  /* 6. Lightbox viewer -------------------------------------------------- */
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
    const item = GALLERIES[activeProject][activeIndex];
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
      if (lightbox && !lightbox.hidden) closeLightbox();
      else if (drawer && drawer.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox && !lightbox.hidden) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    }
  });

  /* 7. Honours filter --------------------------------------------------- */
  const filterTabs = document.querySelectorAll(".filter-tab");
  const honourRows = document.querySelectorAll(".h-row");

  filterTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      honourRows.forEach((row) => {
        row.hidden = !(filter === "all" || row.dataset.level === filter);
      });
    });
  });

  /* 8. Award moments continuous marquee --------------------------------- */
  const track = document.getElementById("awards-track");
  const toggleAwardBtn = document.getElementById("awards-toggle");

  if (track) {
    const originals = Array.from(track.querySelectorAll(".award-slide"));
    if (originals.length) {
      const inner = document.createElement("div");
      inner.className = "awards-marquee-inner";

      originals.forEach((slide) => inner.appendChild(slide));
      originals.forEach((slide) => {
        const clone = slide.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("button").forEach((btn) => btn.setAttribute("tabindex", "-1"));
        inner.appendChild(clone);
      });

      track.appendChild(inner);

      // Re-bind lightbox click handler on cloned award buttons
      inner.querySelectorAll('[aria-hidden="true"] [data-lightbox-project]').forEach((btn) => {
        btn.addEventListener("click", () => {
          openLightbox(
            btn.getAttribute("data-lightbox-project"),
            Number(btn.getAttribute("data-lightbox-index") || 0),
            btn
          );
        });
      });
    }

    if (toggleAwardBtn) {
      toggleAwardBtn.addEventListener("click", () => {
        const paused = track.classList.toggle("is-paused");
        toggleAwardBtn.setAttribute("aria-pressed", String(paused));
        toggleAwardBtn.setAttribute(
          "aria-label",
          paused ? "Resume award photo slider" : "Pause award photo slider"
        );
        toggleAwardBtn.textContent = paused ? "Play" : "Pause";
      });
    }
  }

  /* 9. Copy email ------------------------------------------------------- */
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  };

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "nihalmagnur@gmail.com";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const t = document.createElement("textarea");
          t.value = email;
          t.style.position = "fixed";
          t.style.opacity = "0";
          document.body.appendChild(t);
          t.select();
          document.execCommand("copy");
          document.body.removeChild(t);
        }
        copyBtn.textContent = "Copied";
        showToast("Copied " + email);
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1800);
      } catch (e) {
        showToast(email);
      }
    });
  }
})();
