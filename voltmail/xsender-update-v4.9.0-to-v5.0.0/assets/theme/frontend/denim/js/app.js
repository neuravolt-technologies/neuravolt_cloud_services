(function () {
  ("use strict");

  // HTML Root Element
  const rootHtml = document.firstElementChild;
  let windowWidth = window.innerWidth;
  const minWidth = 991;

  const isRTL = rootHtml.getAttribute("dir") === "rtl";


  // Sidebar Start
  function showSidebar() {
    var sidebar = document.querySelector(".sidebar");
    if (sidebar) {
      sidebar.style.transform = "translateX(0%)";
    }
  }

  function hideSidebar() {
    var sidebar = document.querySelector(".sidebar");
    if (sidebar) {
      sidebar.style.transform = isRTL ? "translateX(105%)" : "translateX(-105%)";
    }
  }

  function createOverlay() {
    removeOverlay();
    const overlay = document.createElement("div");
    overlay.setAttribute("id", "sidebar-overlay");

    overlay.style.cssText = `
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100vh;
        background: rgb(0 0 0 / 30%);
        z-index: 100;
        `;
    document.body.appendChild(overlay);

    // Add event listener for the overlay here
    overlay.addEventListener("click", () => {
      hideSidebar();
      removeOverlay();
      sidebarVisible = false;
    });
  }

  function removeOverlay() {
    const emailOverlay = document.querySelector("#sidebar-overlay");
    emailOverlay && emailOverlay.remove();
  }

  var sidebarButton = document.querySelector("#menu-btn");
  var sidebarVisible = false;

  if (sidebarButton) {
    sidebarButton.addEventListener("click", () => {
      if (!sidebarVisible) {
        showSidebar();
        createOverlay();
      } else {
        hideSidebar();
        removeOverlay();
      }
      sidebarVisible = !sidebarVisible;
    });
  }

  function handleResize() {
    let windowWidth = window.innerWidth;
    if (windowWidth >= minWidth) {
      showSidebar();
      removeOverlay();
    } else {
      hideSidebar();
      removeOverlay();
    }
  }
  window.addEventListener("resize", handleResize);
  handleResize();
  // Sidebar End

  // Mega Menu
  const menuLinks = document.querySelectorAll(".menu-link");
  if (menuLinks) {
    let windowWidth = window.innerWidth;
    if (windowWidth <= minWidth) {
      menuLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
          event.stopPropagation();

          const icon = link.querySelector("span");
          if (icon) {
            icon.classList.toggle("rotate-180");
          }

          const nextItem = link.nextElementSibling;
          if (nextItem) {
            nextItem.classList.toggle("show");
          }
        });
      });
    }
  }


  function initMarquees() {
    // Provider marquee (continuous horizontal scroll)
    const providerSlider = document.querySelector(".providers-slider");
    if (providerSlider && !providerSlider.dataset.marqueeReady) {
      const wrapper = providerSlider.querySelector(".swiper-wrapper");
      if (wrapper) {
        const originalSlides = Array.from(wrapper.children);
        if (originalSlides.length > 0) {
          // 4 identical sets total so translate3d(-50%) loops seamlessly across wide screens
          for (let i = 0; i < 3; i++) {
            originalSlides.forEach((slide) => {
              const clone = slide.cloneNode(true);
              clone.setAttribute("aria-hidden", "true");
              wrapper.appendChild(clone);
            });
          }
          providerSlider.classList.add("providers-marquee");
          providerSlider.dataset.marqueeReady = "1";
        }
      }
    }

    // Testimonial 2-row opposite-direction marquee
    const testimonialWrapper = document.querySelector(".testimonial .testimonial-wrapper");
    if (testimonialWrapper && !testimonialWrapper.dataset.marqueeReady) {
      const cards = Array.from(testimonialWrapper.querySelectorAll(".review-card"));
      if (cards.length > 0) {
        const mid = Math.ceil(cards.length / 2);
        const topCards = cards.slice(0, mid);
        const bottomCards = cards.slice(mid).length > 0 ? cards.slice(mid) : cards.slice(0, mid);

        const buildMarqueeRow = (rowCards, directionClass) => {
          const row = document.createElement("div");
          row.className = `testimonial-marquee-row ${directionClass}`;

          const track = document.createElement("div");
          track.className = "testimonial-marquee-track";

          const minCardsPerHalf = 6;
          const repeatGroup = [];
          while (repeatGroup.length < minCardsPerHalf) {
            rowCards.forEach((c) => repeatGroup.push(c));
          }

          // Duplicate half-track identically so translate3d(-50%) loops seamlessly
          for (let half = 0; half < 2; half++) {
            repeatGroup.forEach((card) => {
              const clone = card.cloneNode(true);
              clone.classList.remove("fade-item");
              clone.style.opacity = "1";
              clone.style.transform = "none";
              if (half === 1) clone.setAttribute("aria-hidden", "true");
              track.appendChild(clone);
            });
          }

          row.appendChild(track);
          return row;
        };

        const stack = document.createElement("div");
        stack.className = "testimonial-marquee-stack";
        stack.appendChild(buildMarqueeRow(topCards, "is-left"));
        stack.appendChild(buildMarqueeRow(bottomCards, "is-right"));

        testimonialWrapper.innerHTML = "";
        testimonialWrapper.appendChild(stack);
        testimonialWrapper.dataset.marqueeReady = "1";
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMarquees);
  } else {
    initMarquees();
  }

  // Hero heading highlight: keep orange color strictly on "Stop" only
  function initHeroStopHighlight() {
    const heroTitle = document.querySelector(".banner-title.quote-title");
    if (!heroTitle || heroTitle.dataset.stopHighlightReady) return;
    const rawText = (heroTitle.textContent || "").replace(/\s+/g, " ").trim();
    if (!rawText) return;

    const match = rawText.match(/^(\S+)([\s\S]*)$/);
    if (match) {
      heroTitle.textContent = "";
      const stopSpan = document.createElement("span");
      stopSpan.className = "hero-stop-accent";
      stopSpan.textContent = match[1];
      heroTitle.appendChild(stopSpan);
      heroTitle.appendChild(document.createTextNode(match[2]));
      heroTitle.dataset.stopHighlightReady = "1";
    }
  }

  // Blogs horizontal carousel with left & right arrows
  function initBlogCarousel() {
    const blogSection = document.querySelector(".blog");
    if (!blogSection || blogSection.dataset.carouselReady) return;
    const cardsRow = blogSection.querySelector(".container-wrapper > .row:last-of-type");
    if (!cardsRow) return;

    const blogCards = Array.from(cardsRow.querySelectorAll(".blog-card"));
    if (blogCards.length === 0) return;

    const carouselWrapper = document.createElement("div");
    carouselWrapper.className = "blog-carousel-wrapper";

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "blog-nav-btn blog-prev";
    prevBtn.setAttribute("aria-label", "Previous blogs");
    prevBtn.innerHTML = '<i class="bi bi-chevron-left"></i>';

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "blog-nav-btn blog-next";
    nextBtn.setAttribute("aria-label", "Next blogs");
    nextBtn.innerHTML = '<i class="bi bi-chevron-right"></i>';

    const swiperEl = document.createElement("div");
    swiperEl.className = "swiper blog-slider";

    const swiperWrapper = document.createElement("div");
    swiperWrapper.className = "swiper-wrapper";

    // Ensure enough slides for smooth looping across 3 visible desktop cards
    const slideSources = [...blogCards];
    if (slideSources.length <= 3) {
      blogCards.forEach((c) => slideSources.push(c.cloneNode(true)));
    }

    slideSources.forEach((card, idx) => {
      const slide = document.createElement("div");
      slide.className = "swiper-slide";
      const node = idx < blogCards.length ? card : card;
      node.style.opacity = "1";
      node.style.transform = "none";
      slide.appendChild(node);
      swiperWrapper.appendChild(slide);
    });

    swiperEl.appendChild(swiperWrapper);
    carouselWrapper.appendChild(prevBtn);
    carouselWrapper.appendChild(swiperEl);
    carouselWrapper.appendChild(nextBtn);

    cardsRow.replaceWith(carouselWrapper);
    blogSection.dataset.carouselReady = "1";

    if (typeof Swiper !== "undefined") {
      new Swiper(swiperEl, {
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 20,
        loop: true,
        speed: 500,
        navigation: {
          prevEl: prevBtn,
          nextEl: nextBtn,
        },
        breakpoints: {
          768: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1200: {
            slidesPerView: 3,
            spaceBetween: 24,
          },
        },
      });
    }
  }

  // Services page equal-height showcase & staggered entrance flow
  function initServicesFlow() {
    const serviceSection = document.querySelector(".our-services");
    if (!serviceSection || serviceSection.dataset.flowReady) return;

    const cards = Array.from(serviceSection.querySelectorAll(".our-service-item"));
    if (cards.length === 0) return;

    serviceSection.dataset.flowReady = "1";

    const clearInlineGsap = () => {
      cards.forEach((card) => {
        card.style.removeProperty("opacity");
        card.style.removeProperty("visibility");
        card.style.removeProperty("transform");
        const desc = card.querySelector(".service-content-right > p");
        if (desc) {
          desc.style.opacity = "1";
          desc.style.visibility = "visible";
          desc.querySelectorAll(".split-line").forEach((line) => {
            line.style.opacity = "1";
            line.style.transform = "none";
          });
        }
      });
    };

    cards.forEach((card, idx) => {
      // Prevent conflicting GSAP .fade-item transform/opacity overrides
      card.classList.remove("fade-item");
      card.style.setProperty("--flow-delay", `${idx * 130}ms`);
      card.classList.add("is-flow-ready");

      const pills = card.querySelectorAll(".service-content-right > ul li");
      pills.forEach((li, pIdx) => {
        li.style.setProperty("--pill-delay", `${idx * 130 + 180 + pIdx * 55}ms`);
      });
    });

    const triggerFlowIn = () => {
      clearInlineGsap();
      cards.forEach((card) => card.classList.add("is-flow-in"));
    };

    if ("IntersectionObserver" in window) {
      const rect = serviceSection.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        requestAnimationFrame(() => requestAnimationFrame(triggerFlowIn));
      } else {
        const io = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              triggerFlowIn();
              io.disconnect();
            }
          },
          { threshold: 0.12 }
        );
        io.observe(serviceSection);
      }
    } else {
      triggerFlowIn();
    }

    // Re-clear any deferred GSAP inline styles after load
    window.addEventListener("load", () => {
      setTimeout(clearInlineGsap, 250);
    });
  }

  // Scroll reveal for cards and rows that have no animation of their own.
  // Content stays visible by default, so nothing can get stuck hidden.
  function initScrollReveal() {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(document.querySelectorAll(
      "main .why-us-card, main .connect-card, main .work-process-item, main .faq-list-item, main .accordion-item, main .review-card, main .journey-header, main .journey-content, main .contact-list li, main .nv-contact-card, main .blog-detail"
    )).filter((el) => !el.closest(".fade-item, .testimonial-marquee-track, .swiper"));

    const io = new IntersectionObserver((entries) => {
      let order = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        entry.target.animate(
          [{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }],
          { duration: 520, delay: order++ * 80, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
        );
      });
    }, { threshold: 0.1 });

    targets.forEach((el) => {
      // Skip what is already on screen to avoid a flash on load
      if (el.getBoundingClientRect().top > window.innerHeight) io.observe(el);
    });
  }

  // Blog details: show the post heading in the address bar. The part after "#"
  // is never sent to the server, so routing stays exactly as it is.
  function initBlogTitleInUrl() {
    const heading = document.querySelector(".blog-detail-title");
    if (!heading || !window.history.replaceState) return;

    // textContent can be split across animation lines, so normalise the spaces
    const slug = (heading.getAttribute("aria-label") || heading.textContent)
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "");
    if (!slug) return;

    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search + "#" + slug);
  }

  // Navbar: add "Home" and a "Channels" menu for the three service pages
  function initNavExtras() {
    const list = document.querySelector(".header .sidebar-menu-wrapper nav > ul");
    const logo = document.querySelector(".header .logo-wrapper");
    if (!list || !logo || list.querySelector(".nav-channels")) return;
    const serviceLink = Array.from(list.querySelectorAll("a.menu-link")).find((a) => /\/service\/?$/.test(a.pathname));
    if (!serviceLink) return;

    const path = window.location.pathname.replace(/\/+$/, "");
    const homePath = new URL(logo.href).pathname.replace(/\/+$/, "");

    const home = document.createElement("li");
    home.innerHTML = '<a class="menu-link">Home</a>';
    home.firstChild.href = logo.href;
    if (path === homePath) home.firstChild.classList.add("active");
    list.prepend(home);

    const base = serviceLink.href.replace(/\/+$/, "");
    const item = document.createElement("li");
    item.className = "nav-channels";
    item.innerHTML =
      '<button type="button" class="menu-link" aria-expanded="false"><span>Channels</span><i class="bi bi-chevron-down" aria-hidden="true"></i></button>' +
      '<ul class="nav-channels-menu"></ul>';
    const toggle = item.querySelector("button");
    const menu = item.querySelector("ul");

    [["email", "Email Outreach"], ["sms", "SMS Outreach"], ["whatsapp", "WhatsApp Outreach"]].forEach(([slug, label]) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = base + "/" + slug;
      link.textContent = label;
      if (link.pathname === path) {
        link.classList.add("active");
        toggle.classList.add("active");
      }
      li.appendChild(link);
      menu.appendChild(li);
    });
    serviceLink.parentElement.after(item);

    const setOpen = (open) => {
      item.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () => setOpen(!item.classList.contains("is-open")));
    document.addEventListener("click", (e) => {
      if (!item.contains(e.target)) setOpen(false);
    });
    item.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Service pages: show the intro paragraph at once (the heading keeps its typing effect)
  function initStaticServiceIntro() {
    document.querySelectorAll(".breadcrumb-banner--service ~ section .section-title p").forEach((p) => {
      if (p.anim) {
        p.anim.scrollTrigger?.kill();
        p.anim.kill();
      }
      p.split?.revert();
      p.classList.remove("title-anim", "lines-anim");
      p.style.opacity = "1";
      p.style.visibility = "visible";
    });
  }

  // Blog cards: the image and "View More" open the same post as the card title
  function initBlogCardLinks() {
    document.querySelectorAll(".blog-card").forEach((card) => {
      const title = card.querySelector("a.blog-title");
      if (!title) return;

      const more = card.querySelector("a.blog-view-more-btn");
      if (more) more.href = title.href;

      const img = card.querySelector(".blog-img > img");
      if (img) {
        const link = document.createElement("a");
        link.href = title.href;
        link.className = "blog-img-link";
        link.tabIndex = -1;
        link.setAttribute("aria-label", title.textContent.trim());
        img.before(link);
        link.appendChild(img);
      }
    });
  }

  // Footer tagline without the question mark
  function initFooterTagline() {
    document.querySelectorAll(".footer .logo-wrapper ~ p").forEach((p) => {
      if (/pipeline\s*\?\s*$/i.test(p.textContent)) {
        p.textContent = p.textContent.trim().replace(/\s*\?$/, "");
      }
    });
  }

  // Justify running text across the site. Centred text keeps its last line centred.
  function initJustifiedText() {
    const selector = "section p, section li, .footer-content p, .accordion-body, .service-description";
    const skip = "header, nav, .breadcrumb, .dropdown-menu, .footer-social, button, .i-btn, form label";
    // Browsers only hyphenate when the page language is a real language code
    if (document.documentElement.lang === "us") document.documentElement.lang = "en";

    const apply = () => {
      const items = Array.from(document.querySelectorAll(selector)).filter((el) => !el.closest(skip));
      items.forEach((el) => el.classList.remove("text-justified", "text-justified-center"));
      // Read every alignment before changing any, because it is inherited
      const aligns = items.map((el) => window.getComputedStyle(el).textAlign);
      items.forEach((el, i) => {
        if (aligns[i] === "right" || aligns[i] === "end") return;
        // Narrow columns and titles get large gaps between words, so leave them as they are
        if ((el.clientWidth && el.clientWidth < 260) || el.querySelector("h1, h2, h3, h4, h5, h6")) return;
        el.classList.add(aligns[i] === "center" ? "text-justified-center" : "text-justified");
      });
    };

    apply();
    let timer;
    window.addEventListener("resize", () => {
      clearTimeout(timer);
      timer = setTimeout(apply, 200);
    });
  }

  // Pricing cards: non-scrollable feature list + "More Features" toggle above Purchase Now
  function initPlanFeaturesToggle() {
    const planCards = document.querySelectorAll(".plan-card");
    if (!planCards.length) return;

    const VISIBLE_COUNT = 6;
    planCards.forEach((card) => {
      if (card.dataset.featuresToggleReady) return;
      card.dataset.featuresToggleReady = "1";

      const list = card.querySelector(".plan-features .pricing-list");
      const planAction = card.querySelector(".plan-action");
      if (!list || !planAction) return;

      const items = Array.from(list.querySelectorAll("li"));
      const extraCount = Math.max(0, items.length - VISIBLE_COUNT);
      if (extraCount === 0) return;

      let btn = card.querySelector(".plan-more-features-btn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "plan-more-features-btn";
        btn.innerHTML = `<span class="more-features-label">More Features (+${extraCount})</span><i class="bi bi-chevron-down" aria-hidden="true"></i>`;
        card.insertBefore(btn, planAction);
      }

      btn.addEventListener("click", () => {
        const expanded = card.classList.toggle("is-features-expanded");
        const labelEl = btn.querySelector(".more-features-label");
        const iconEl = btn.querySelector("i");
        if (labelEl) {
          labelEl.textContent = expanded ? "Show Less Features" : `More Features (+${extraCount})`;
        }
        if (iconEl) {
          iconEl.className = expanded ? "bi bi-chevron-up" : "bi bi-chevron-down";
        }
      });
    });
  }

  // Work Process section: sort steps 1 -> 3 ascending & remove right-side arrows
  function initWorkflowSteps() {
    document.querySelectorAll(".work-process-list").forEach((list) => {
      if (list.dataset.workflowSorted) return;
      list.dataset.workflowSorted = "1";

      const items = Array.from(list.querySelectorAll(":scope > .work-process-item"));
      items.sort((a, b) => {
        const ha = (a.querySelector("h5")?.textContent || "").trim();
        const hb = (b.querySelector("h5")?.textContent || "").trim();
        const na = parseInt((ha.match(/^(\d+)/) || [])[1] || "999", 10);
        const nb = parseInt((hb.match(/^(\d+)/) || [])[1] || "999", 10);
        return na - nb;
      });

      items.forEach((item) => {
        item.querySelectorAll(".work-process-action").forEach((btn) => {
          const parent = btn.closest(".flex-shrink-0") || btn;
          parent.remove();
        });
        list.appendChild(item);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initHeroStopHighlight();
      initBlogCarousel();
      initServicesFlow();
      initPlanFeaturesToggle();
      initWorkflowSteps();
      initScrollReveal();
      initBlogTitleInUrl();
      initNavExtras();
      initStaticServiceIntro();
      initBlogCardLinks();
      initFooterTagline();
      initJustifiedText();
    });
  } else {
    initHeroStopHighlight();
    initBlogCarousel();
    initServicesFlow();
    initPlanFeaturesToggle();
    initWorkflowSteps();
    initScrollReveal();
    initBlogTitleInUrl();
    initNavExtras();
    initStaticServiceIntro();
    initBlogCardLinks();
    initFooterTagline();
    initJustifiedText();
  }



  // Hover Tabs
  const tabOnHover = document.querySelectorAll(".menu-feature");
  if (tabOnHover) {
    tabOnHover.forEach((itemHover) => {
      itemHover
        .querySelectorAll(".menu-feature-item")
        .forEach(function (tabBtn) {
          var tabTrigger = new bootstrap.Tab(tabBtn);
          tabBtn.addEventListener("mouseenter", function () {
            tabTrigger.show();
          });
        });
    });
  }
})();
