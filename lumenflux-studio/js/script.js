/* ==========================================================================
   LUMENFLUX STUDIO — INTERACTIVE FRONTEND MODULES
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const PROJECTS = {
    aetherpay: {
      title: "AetherPay — Autonomous Treasury OS",
      category: "UI/UX Design • Fintech",
      service: "UI/UX Design",
      image: "assets/images/project-fintech.jpg",
      alt: "AetherPay multi-currency treasury dashboard and mobile application interface",
      summary:
        "We redesigned AetherPay's cross-border treasury cockpit from the ground up, unifying multi-currency forecasting, real-time FX sweeps, and biometric mobile approvals inside one cohesive design system.",
      impact: "+142% Onboarding Conversion",
      timeline: "5 Weeks • End-to-End UX",
      deliverables: ["Design System", "Web Dashboard", "iOS App UI", "Interactive Prototype"]
    },
    kinetiq: {
      title: "Kinetiq AI — Neural Studio Canvas",
      category: "Web & 3D • AI Platform",
      service: "Web Development",
      image: "assets/images/project-ai.jpg",
      alt: "Kinetiq AI obsidian workspace interface displaying live neural orchestration nodes",
      summary:
        "Engineered a high-contrast dark obsidian node workspace and launch website for Kinetiq AI, balancing complex real-time pipeline visualization with effortless enterprise storytelling.",
      impact: "4.2x Enterprise Demo Lift",
      timeline: "4 Weeks • UI + Frontend",
      deliverables: ["Product UI", "Marketing Site", "Motion System", "99 Lighthouse Build"]
    },
    solara: {
      title: "Solara Labs — Modular Brand Architecture",
      category: "Brand Identity • Clean Tech",
      service: "Brand Identity",
      image: "assets/images/project-brand.svg",
      alt: "Solara Labs tactile lavender packaging monolith, coral identity card, and iridescent emblem",
      summary:
        "Crafted a distinctive modular visual language for Solara Labs ahead of their Series B raise—pairing soft lavender physical packaging with bold electric-coral digital accents.",
      impact: "$38M Series B Launch",
      timeline: "4 Weeks • Identity Sprint",
      deliverables: ["Brand Strategy", "Logo & Monogram", "Packaging Kit", "Design Tokens"]
    },
    orbital: {
      title: "Orbital OS — Panoramic Spatial Showcase",
      category: "Digital Experience • Spatial Web",
      service: "Digital Experience",
      image: "assets/images/project-spatial.jpg",
      alt: "Orbital OS curved panoramic glass spatial computing installation",
      summary:
        "Directed an immersive panoramic launch theater blending glassmorphic layers, kinetic display typography, and responsive scroll choreography across desktop and mobile.",
      impact: "Awwwards Site of the Day",
      timeline: "6 Weeks • Flagship Launch",
      deliverables: ["Art Direction", "Interactive Story", "Custom CSS Motion", "Accessibility QA"]
    }
  };

  /* ------------------------------------------------------------------------
     1. SCROLL PROGRESS, STICKY HEADER & BACK-TO-TOP
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const header = document.getElementById("siteHeader");
    const progressBar = document.getElementById("scrollProgressBar");
    const backToTop = document.getElementById("backToTop");
    const footer = document.querySelector(".site-footer");

    let ticking = false;
    let footerInView = false;

    const updateBackToTop = (scrollY) => {
      if (backToTop) {
        backToTop.classList.toggle("is-visible", scrollY > 520 && !footerInView);
      }
    };

    const updateChrome = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      if (progressBar) {
        progressBar.style.width = `${progress.toFixed(2)}%`;
      }
      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 32);
      }
      updateBackToTop(scrollY);
      ticking = false;
    };

    if (footer && "IntersectionObserver" in window) {
      const footerObserver = new IntersectionObserver(
        (entries) => {
          footerInView = entries.some((entry) => entry.isIntersecting);
          updateBackToTop(window.scrollY || window.pageYOffset);
        },
        { threshold: 0.05 }
      );
      footerObserver.observe(footer);
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateChrome);
          ticking = true;
        }
      },
      { passive: true }
    );

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      });
    }

    updateChrome();
  }

  /* ------------------------------------------------------------------------
     2. ACTIVE NAVIGATION STATE ON SCROLL
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
    if (!navLinks.length || !("IntersectionObserver" in window)) return;

    const sectionIds = navLinks.map((link) => link.getAttribute("data-nav-link"));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const setActive = (activeId) => {
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("data-nav-link") === activeId;
        link.classList.toggle("is-active", isMatch);
        if (isMatch) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-38% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     3. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const drawer = document.getElementById("mobileDrawer");
    const toggleBtn = document.getElementById("menuToggle");
    const closeTargets = document.querySelectorAll("[data-close-drawer]");
    const drawerLinks = document.querySelectorAll("[data-drawer-link]");

    if (!drawer || !toggleBtn) return;

    const openDrawer = () => {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      const closeBtn = document.getElementById("menuClose");
      if (closeBtn) closeBtn.focus();
    };

    const closeDrawer = () => {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      toggleBtn.focus();
    };

    toggleBtn.addEventListener("click", openDrawer);
    closeTargets.forEach((el) => el.addEventListener("click", closeDrawer));
    drawerLinks.forEach((link) =>
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        toggleBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      })
    );

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. SCROLL REVEALS & ANIMATED COUNTERS
     ------------------------------------------------------------------------ */
  function animateCounter(el) {
    if (el.dataset.counted === "true") return;
    el.dataset.counted = "true";

    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";

    if (prefersReducedMotion) {
      el.textContent = `${target.toLocaleString()}${suffix}`;
      return;
    }

    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Cubic ease-out for polished deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = `${current.toLocaleString()}${suffix}`;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }

  function initRevealsAndCounters() {
    const revealEls = document.querySelectorAll("[data-reveal]");
    const counterEls = document.querySelectorAll(".counter");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
      counterEls.forEach(animateCounter);
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counterEls.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. PREMIUM POINTER MOTION
     ------------------------------------------------------------------------ */
  function initPremiumMotion() {
    if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

    const cursor = document.createElement("div");
    cursor.className = "studio-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = '<span class="studio-cursor__dot"></span><span class="studio-cursor__label">VIEW</span>';
    document.body.appendChild(cursor);
    document.body.classList.add("has-studio-cursor");

    const stage = document.querySelector(".hero-stage");
    const stageFrame = stage && stage.querySelector(".hero-stage__frame");
    const pointer = { x: -100, y: -100, currentX: -100, currentY: -100 };
    const tilt = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let frameId = 0;
    let previousTime = 0;

    const tick = (time) => {
      frameId = 0;
      const dt = Math.min((time - (previousTime || time)) / 1000, 0.05);
      previousTime = time;
      const cursorEase = 1 - Math.exp(-16 * dt);
      const stageEase = 1 - Math.exp(-8 * dt);

      pointer.currentX += (pointer.x - pointer.currentX) * cursorEase;
      pointer.currentY += (pointer.y - pointer.currentY) * cursorEase;
      cursor.style.setProperty("--cursor-x", `${pointer.currentX}px`);
      cursor.style.setProperty("--cursor-y", `${pointer.currentY}px`);

      tilt.x += (tilt.targetX - tilt.x) * stageEase;
      tilt.y += (tilt.targetY - tilt.y) * stageEase;
      if (stageFrame) {
        stageFrame.style.setProperty("--stage-tilt-x", `${tilt.x.toFixed(2)}deg`);
        stageFrame.style.setProperty("--stage-tilt-y", `${tilt.y.toFixed(2)}deg`);
      }

      const cursorSettled =
        Math.abs(pointer.x - pointer.currentX) < 0.1 &&
        Math.abs(pointer.y - pointer.currentY) < 0.1;
      const stageSettled =
        Math.abs(tilt.targetX - tilt.x) < 0.02 &&
        Math.abs(tilt.targetY - tilt.y) < 0.02;
      if (!cursorSettled || !stageSettled) frameId = window.requestAnimationFrame(tick);
    };

    const requestMotionFrame = () => {
      if (!frameId) frameId = window.requestAnimationFrame(tick);
    };

    document.addEventListener("pointermove", (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;

      const interactive = event.target instanceof Element
        ? event.target.closest("a, button, [role='button'], .project-card")
        : null;
      const textEntry = event.target instanceof Element
        ? event.target.closest("input, textarea, select, [contenteditable='true']")
        : null;
      cursor.classList.toggle("is-action", Boolean(interactive));
      cursor.classList.toggle("is-hidden", Boolean(textEntry));
      const label = cursor.querySelector(".studio-cursor__label");
      if (label) {
        label.textContent = interactive && interactive.closest(".project-card") ? "VIEW" : "OPEN";
      }

      if (stage && stageFrame && stage.contains(event.target)) {
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        tilt.targetX = -y * 7;
        tilt.targetY = x * 9;
        stageFrame.style.setProperty("--stage-light-x", `${((x + 0.5) * 100).toFixed(1)}%`);
        stageFrame.style.setProperty("--stage-light-y", `${((y + 0.5) * 100).toFixed(1)}%`);
      } else {
        tilt.targetX = 0;
        tilt.targetY = 0;
      }
      requestMotionFrame();
    }, { passive: true });

    document.addEventListener("pointerdown", () => cursor.classList.add("is-pressed"));
    document.addEventListener("pointerup", () => cursor.classList.remove("is-pressed"));
    document.addEventListener("pointerleave", (event) => {
      if (event.target === document.documentElement) {
        pointer.x = -100;
        pointer.y = -100;
        cursor.classList.remove("is-action");
        requestMotionFrame();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. PORTFOLIO CATEGORY FILTERING & CASE STUDY MODAL
     ------------------------------------------------------------------------ */
  function initPortfolio(openBriefModal) {
    const filterTabs = Array.from(document.querySelectorAll("[data-filter]"));
    const cards = Array.from(document.querySelectorAll(".project-card"));

    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const category = tab.dataset.filter;

        filterTabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", active ? "true" : "false");
        });

        cards.forEach((card) => {
          const matches = category === "all" || card.dataset.category === category;
          card.classList.toggle("is-hidden", !matches);
          if (matches) {
            card.classList.add("is-revealed");
          }
        });
      });
    });

    // Case study modal elements
    const projectModal = document.getElementById("projectModal");
    const modalImg = document.getElementById("projectModalImg");
    const modalCategory = document.getElementById("projectModalCategory");
    const modalTitle = document.getElementById("projectModalTitle");
    const modalSummary = document.getElementById("projectModalSummary");
    const modalImpact = document.getElementById("projectModalImpact");
    const modalTimeline = document.getElementById("projectModalTimeline");
    const modalDeliverables = document.getElementById("projectModalDeliverables");
    const modalCta = document.getElementById("projectModalCta");

    let currentProjectService = "UI/UX Design";

    const openProjectModal = (projectId) => {
      const data = PROJECTS[projectId];
      if (!data || !projectModal) return;

      currentProjectService = data.service;
      modalImg.src = data.image;
      modalImg.alt = data.alt;
      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalSummary.textContent = data.summary;
      modalImpact.textContent = data.impact;
      modalTimeline.textContent = data.timeline;
      modalDeliverables.innerHTML = data.deliverables
        .map((item) => `<li>${item}</li>`)
        .join("");

      openModalElement(projectModal);
    };

    document.querySelectorAll("[data-view-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(btn.dataset.viewProject);
      });
    });

    if (modalCta && projectModal) {
      modalCta.addEventListener("click", () => {
        closeModalElement(projectModal);
        openBriefModal(currentProjectService);
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. FAQ ACCESSIBLE ACCORDION
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const items = Array.from(document.querySelectorAll(".faq-item"));
    const triggers = items.map((item) => item.querySelector(".faq-item__trigger")).filter(Boolean);

    const toggleItem = (targetItem) => {
      const isOpen = targetItem.classList.contains("is-open");

      items.forEach((item) => {
        const trigger = item.querySelector(".faq-item__trigger");
        const shouldOpen = item === targetItem && !isOpen;
        item.classList.toggle("is-open", shouldOpen);
        if (trigger) {
          trigger.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
        }
      });
    };

    triggers.forEach((trigger, index) => {
      trigger.addEventListener("click", () => toggleItem(items[index]));

      trigger.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowDown") nextIndex = (index + 1) % triggers.length;
        if (event.key === "ArrowUp") nextIndex = (index - 1 + triggers.length) % triggers.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = triggers.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          triggers[nextIndex].focus();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. TESTIMONIAL CAROUSEL / SLIDER
     ------------------------------------------------------------------------ */
  function initTestimonialSlider() {
    const slider = document.getElementById("testimonialSlider");
    const track = document.getElementById("testimonialTrack");
    const prevBtn = document.getElementById("prevTestimonial");
    const nextBtn = document.getElementById("nextTestimonial");
    const dotsWrap = document.getElementById("sliderDots");

    if (!slider || !track) return;

    const slides = Array.from(track.children);
    let currentIndex = 0;
    let autoplayTimer = null;

    const getVisibleCount = () => (window.innerWidth <= 900 ? 1 : 2);
    const getMaxIndex = () => Math.max(0, slides.length - getVisibleCount());

    const buildDots = () => {
      if (!dotsWrap) return;
      const totalStops = getMaxIndex() + 1;
      dotsWrap.innerHTML = "";
      for (let i = 0; i < totalStops; i += 1) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slider-dot";
        dot.setAttribute("aria-label", `Go to testimonial group ${i + 1}`);
        dot.addEventListener("click", () => {
          currentIndex = i;
          render();
          restartAutoplay();
        });
        dotsWrap.appendChild(dot);
      }
    };

    const render = () => {
      const maxIndex = getMaxIndex();
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      if (currentIndex < 0) currentIndex = 0;

      const firstSlide = slides[0];
      const gap = parseFloat(window.getComputedStyle(track).gap || "24");
      const slideWidth = firstSlide ? firstSlide.getBoundingClientRect().width : 0;
      const offset = currentIndex * (slideWidth + gap);

      track.style.transform = `translate3d(-${offset}px, 0, 0)`;

      if (dotsWrap) {
        Array.from(dotsWrap.children).forEach((dot, idx) => {
          dot.classList.toggle("is-active", idx === currentIndex);
        });
      }
    };

    const goNext = () => {
      const maxIndex = getMaxIndex();
      currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      render();
    };

    const goPrev = () => {
      const maxIndex = getMaxIndex();
      currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
      render();
    };

    const stopAutoplay = () => {
      if (autoplayTimer) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const restartAutoplay = () => {
      stopAutoplay();
      if (!prefersReducedMotion) {
        autoplayTimer = window.setInterval(goNext, 6000);
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goPrev();
        restartAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goNext();
        restartAutoplay();
      });
    }

    // Touch / swipe support
    let touchStartX = 0;
    track.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );
    track.addEventListener(
      "touchend",
      (event) => {
        const deltaX = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 45) {
          if (deltaX < 0) goNext();
          else goPrev();
          restartAutoplay();
        }
      },
      { passive: true }
    );

    slider.addEventListener("mouseenter", stopAutoplay);
    slider.addEventListener("mouseleave", restartAutoplay);
    slider.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        goNext();
        restartAutoplay();
      } else if (event.key === "ArrowLeft") {
        goPrev();
        restartAutoplay();
      }
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        buildDots();
        render();
      }, 120);
    });

    buildDots();
    render();
    restartAutoplay();
  }

  /* ------------------------------------------------------------------------
     8. SHARED MODAL HELPERS, BRIEF FORM, COPY EMAIL & NEWSLETTER
     ------------------------------------------------------------------------ */
  let lastFocusedElement = null;

  function openModalElement(modal) {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModalElement(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function initModalsAndForms() {
    const briefModal = document.getElementById("briefModal");
    const briefForm = document.getElementById("briefForm");
    const briefFeedback = document.getElementById("briefFeedback");
    const briefServiceInput = document.getElementById("briefServiceInput");
    const briefChips = Array.from(document.querySelectorAll("[data-brief-service]"));

    const selectServiceChip = (serviceName) => {
      if (!serviceName) return;
      briefChips.forEach((chip) => {
        chip.classList.toggle("is-selected", chip.dataset.briefService === serviceName);
      });
      if (briefServiceInput) {
        briefServiceInput.value = serviceName;
      }
    };

    const openBriefModal = (preselectedService) => {
      if (preselectedService) selectServiceChip(preselectedService);
      if (briefFeedback) {
        briefFeedback.textContent = "";
        briefFeedback.classList.remove("is-error");
      }
      openModalElement(briefModal);
    };

    document.querySelectorAll("[data-open-brief]").forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        if (trigger.tagName === "A") {
          event.preventDefault();
        }
        openBriefModal(trigger.dataset.service || null);
      });
    });

    briefChips.forEach((chip) => {
      chip.addEventListener("click", () => selectServiceChip(chip.dataset.briefService));
    });

    document.querySelectorAll("[data-close-modal]").forEach((closer) => {
      closer.addEventListener("click", () => {
        const modal = document.getElementById(closer.dataset.closeModal);
        closeModalElement(modal);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        document.querySelectorAll(".modal.is-open").forEach((modal) => closeModalElement(modal));
      }
    });

    if (briefForm && briefFeedback) {
      briefForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = briefForm.name.value.trim();
        const email = briefForm.email.value.trim();
        const notes = briefForm.notes.value.trim();
        const service = briefServiceInput ? briefServiceInput.value : "Studio Inquiry";
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!name || !emailValid || !notes) {
          briefFeedback.textContent = "Please complete your name, a valid work email, and a short project note.";
          briefFeedback.classList.add("is-error");
          return;
        }

        briefFeedback.classList.remove("is-error");
        briefFeedback.textContent = `Thanks, ${name}! Your ${service} brief is queued — our principals will reply to ${email} within 24 hours.`;
        briefForm.name.value = "";
        briefForm.email.value = "";
        briefForm.notes.value = "";
        briefFeedback.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
      });
    }

    // Copy email action
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    const copyEmailLabel = document.getElementById("copyEmailLabel");
    if (copyEmailBtn && copyEmailLabel) {
      const defaultLabel = copyEmailLabel.textContent;
      copyEmailBtn.addEventListener("click", async () => {
        const email = copyEmailBtn.dataset.email || "hello@lumenflux.studio";
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(email);
          } else {
            const temp = document.createElement("textarea");
            temp.value = email;
            temp.setAttribute("readonly", "");
            temp.style.position = "absolute";
            temp.style.left = "-9999px";
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            document.body.removeChild(temp);
          }
          copyEmailLabel.textContent = `Copied ${email}!`;
        } catch {
          copyEmailLabel.textContent = email;
        }
        window.setTimeout(() => {
          copyEmailLabel.textContent = defaultLabel;
        }, 2500);
      });
    }

    // Newsletter subscription form
    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterFeedback = document.getElementById("newsletterFeedback");
    if (newsletterForm && newsletterFeedback) {
      newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const input = document.getElementById("newsletterEmail");
        const email = input ? input.value.trim() : "";
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!isValid) {
          newsletterFeedback.textContent = "Please enter a valid email address.";
          newsletterFeedback.classList.add("is-error");
          return;
        }

        newsletterFeedback.classList.remove("is-error");
        newsletterFeedback.textContent = "You're subscribed to the monthly Lumenflux Studio dispatch.";
        newsletterForm.reset();
      });
    }

    // Dynamic year
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    return openBriefModal;
  }

  /* ------------------------------------------------------------------------
     INITIALIZE ON DOM READY
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initScrollChrome();
    initActiveNav();
    initMobileDrawer();
    initRevealsAndCounters();
    initPremiumMotion();
    const openBriefModal = initModalsAndForms();
    initPortfolio(openBriefModal);
    initFaqAccordion();
    initTestimonialSlider();
  });
})();
