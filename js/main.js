/**
 * ============================================================================
 * GAWE DEWE STUDIO — MAIN INTERACTIVE SCRIPT
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initNavbar();
  initHeroParticles();
  renderPortfolio("all");
  initPortfolioFilters();
  renderCourses("all");
  initCourseFilters();
  initQuickInquiryButtons();
  renderFAQ();
  renderContactInfo();
  initContactForm();
  initModalEvents();
  initScrollReveal();
});

function initYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* Navbar Scroll & Mobile Menu */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const links = document.querySelectorAll(".nav-link");

  const onScroll = () => {
    if (window.scrollY > 24) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Highlight active section link in exact page order
    const sections = [
      "beranda",
      "layanan",
      "portofolio",
      "jasa-game",
      "les-privat",
      "faq",
      "tentang",
      "kontak"
    ];
    let currentSection = "beranda";
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          currentSection = id;
        }
      }
    }

    links.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentSection}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
}

/* Subtle Golden Ember & Grid Viewport Canvas in Hero */
function initHeroParticles() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let particles = [];

  const resize = () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    const count = Math.min(45, Math.floor((width * height) / 26000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.1 + 0.7,
      vy: -(Math.random() * 0.38 + 0.12),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.55 + 0.15
    }));
  };

  window.addEventListener("resize", resize);
  resize();

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.024)";
    ctx.lineWidth = 1;
    const step = 64;
    for (let x = 0; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(250, 204, 21, ${p.alpha})`;
      ctx.fill();
    }

    requestAnimationFrame(draw);
  };

  requestAnimationFrame(draw);
}

/* Portfolio Rendering & Filtering */
function initPortfolioFilters() {
  const countAll = document.getElementById("count-all");
  const countNew = document.getElementById("count-new");
  const countUnity = document.getElementById("count-unity");
  const countRoblox = document.getElementById("count-roblox");

  if (countAll) countAll.textContent = PORTFOLIO_GAMES.length;
  if (countNew) {
    countNew.textContent = PORTFOLIO_GAMES.filter((g) => g.isNew).length;
  }
  if (countUnity) {
    countUnity.textContent = PORTFOLIO_GAMES.filter((g) => g.engine === "Unity").length;
  }
  if (countRoblox) {
    countRoblox.textContent = PORTFOLIO_GAMES.filter((g) => g.engine === "Roblox Studio").length;
  }

  const buttons = document.querySelectorAll("#portofolio .filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderPortfolio(btn.dataset.filter || "all");
    });
  });
}

function renderPortfolio(filter) {
  const grid = document.getElementById("portfolio-grid");
  if (!grid) return;

  const filtered =
    filter === "all"
      ? PORTFOLIO_GAMES
      : filter === "new"
      ? PORTFOLIO_GAMES.filter((game) => game.isNew)
      : PORTFOLIO_GAMES.filter((game) => game.engine === filter);

  grid.innerHTML = filtered
    .map((game) => {
      const engineClass = game.engine === "Unity" ? "engine-unity" : "engine-roblox";
      const cardNewClass = game.isNew ? "game-card-new" : "";
      const statusNewClass = game.isNew ? "status-pill-new" : "";
      const isContain = game.imageFit === "contain";
      const thumbWrapClass = isContain ? "game-thumb-wrap thumb-contain-mode" : "game-thumb-wrap";
      const blurBackdrop = isContain
        ? `<div class="thumb-blur-bg" style="background-image: url('${escapeHtml(game.image)}')" aria-hidden="true"></div>`
        : "";
      const iconCorner = game.iconBadge
        ? `<img src="${escapeHtml(game.iconBadge)}" alt="" class="game-corner-icon" loading="lazy" />`
        : "";
      const tagsHtml = game.tech
        .slice(0, 3)
        .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
        .join("");

      return `
        <article class="game-card ${cardNewClass}" tabindex="0" role="button" aria-label="Lihat detail ${escapeHtml(game.title)}" data-game-id="${escapeHtml(game.id)}">
          <div class="${thumbWrapClass}">
            ${blurBackdrop}
            <img src="${escapeHtml(game.image)}" alt="${escapeHtml(game.title)}" class="game-thumb" loading="lazy" />
            <span class="engine-pill ${engineClass}">${escapeHtml(game.engine)}</span>
            <span class="status-pill ${statusNewClass}">${escapeHtml(game.status)}</span>
            ${iconCorner}
          </div>
          <div class="game-body">
            <div class="game-meta">
              <span>${escapeHtml(game.genre)}</span>
              <span class="game-platform">${escapeHtml(game.platform)}</span>
            </div>
            <h3 class="game-title">${escapeHtml(game.title)}</h3>
            <p class="game-summary">${escapeHtml(game.summary)}</p>
            <div class="game-footer">
              <div class="tech-tags">${tagsHtml}</div>
              <span class="game-detail-btn">Detail &amp; Main &rarr;</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".game-card").forEach((card) => {
    const open = () => openGameModal(card.dataset.gameId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

/* Game Modal */
function openGameModal(gameId) {
  const game = PORTFOLIO_GAMES.find((g) => g.id === gameId);
  const modal = document.getElementById("game-modal");
  if (!game || !modal) return;

  const modalImg = document.getElementById("modal-img");
  const modalMedia = modalImg.closest(".modal-media");
  modalImg.src = game.image;
  modalImg.alt = game.title;
  modalMedia.classList.toggle("modal-media-contain", game.imageFit === "contain");

  // Populate interactive screenshot gallery if multiple shots exist
  const galleryEl = document.getElementById("modal-gallery");
  const shots = Array.isArray(game.gallery) && game.gallery.length > 1 ? game.gallery : [];
  if (galleryEl) {
    if (shots.length > 1) {
      galleryEl.hidden = false;
      galleryEl.innerHTML = shots
        .map(
          (src, idx) => `
            <button type="button" class="modal-shot-btn ${idx === 0 ? "active" : ""}" data-shot-src="${escapeHtml(src)}" aria-label="Lihat screenshot ${idx + 1}">
              <img src="${escapeHtml(src)}" alt="Screenshot ${idx + 1}" loading="lazy" />
            </button>
          `
        )
        .join("");

      galleryEl.querySelectorAll(".modal-shot-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          galleryEl.querySelectorAll(".modal-shot-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          modalImg.src = btn.dataset.shotSrc;
          // Square icons or portrait mobile shots look best contained cleanly in modal
          modalMedia.classList.add("modal-media-contain");
        });
      });
    } else {
      galleryEl.hidden = true;
      galleryEl.innerHTML = "";
    }
  }

  document.getElementById("modal-engine").textContent = `${game.engine} • ${game.platform}`;
  document.getElementById("modal-genre").textContent = game.genre;
  document.getElementById("modal-year").textContent = game.year;
  document.getElementById("modal-title").textContent = game.title;
  document.getElementById("modal-desc").textContent = game.description;

  const featuresList = document.getElementById("modal-features");
  featuresList.innerHTML = game.features
    .map((f) => `<li>${escapeHtml(f)}</li>`)
    .join("");

  const techWrap = document.getElementById("modal-tech");
  techWrap.innerHTML = game.tech
    .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
    .join("");

  const playLink = document.getElementById("modal-play-link");
  playLink.href = game.playUrl || "#kontak";
  if (game.playUrl && game.playUrl.startsWith("#")) {
    playLink.removeAttribute("target");
    playLink.textContent = "Tanyakan / Demo Proyek Ini →";
    playLink.onclick = () => closeGameModal();
  } else {
    playLink.setAttribute("target", "_blank");
    playLink.textContent = game.playLabel || "Mainkan / Buka di itch.io →";
    playLink.onclick = null;
  }

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeGameModal() {
  const modal = document.getElementById("game-modal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function initModalEvents() {
  const modal = document.getElementById("game-modal");
  const closeBtn = document.getElementById("modal-close");
  const closeSecondary = document.getElementById("modal-close-secondary");

  if (closeBtn) closeBtn.addEventListener("click", closeGameModal);
  if (closeSecondary) closeSecondary.addEventListener("click", closeGameModal);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeGameModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeGameModal();
  });
}

/* Helper to prefill contact form and scroll smoothly */
function prefillAndScrollContact(topic, message) {
  const topicSelect = document.getElementById("inquiry-topic");
  const msgInput = document.getElementById("inquiry-message");
  const contactSection = document.getElementById("kontak");

  if (topicSelect && topic) {
    topicSelect.value = topic;
  }
  if (msgInput && message) {
    msgInput.value = message;
  }
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      document.getElementById("sender-name")?.focus();
    }, 600);
  }
}

/* Quick Inquiry Buttons (e.g. Jasa Pembuatan Game CTA) */
function initQuickInquiryButtons() {
  document.querySelectorAll(".quick-inquiry-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      prefillAndScrollContact(btn.dataset.topic, btn.dataset.msg);
    });
  });
}

/* Course Filters & Rendering (Unity Engine & Roblox Studio) */
function initCourseFilters() {
  const buttons = document.querySelectorAll(".course-filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderCourses(btn.dataset.courseFilter || "all");
    });
  });
}

function renderCourses(engineFilter = "all") {
  const grid = document.getElementById("courses-grid");
  if (!grid) return;

  const coursesSource =
    typeof PRIVATE_COURSES !== "undefined" ? PRIVATE_COURSES : [];
  const filtered =
    engineFilter === "all"
      ? coursesSource
      : coursesSource.filter((c) => c.engine === engineFilter);

  grid.innerHTML = filtered
    .map((course) => {
      const isRoblox = course.engine === "Roblox Studio";
      const badgeClass = isRoblox ? "course-level course-level-roblox" : "course-level";
      const syllabusHtml = course.syllabus
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");

      return `
        <article class="course-card ${course.recommended ? "recommended" : ""} reveal visible">
          <span class="${badgeClass}">${escapeHtml(course.level)}</span>
          <h4>${escapeHtml(course.title)}</h4>
          <div class="course-meta">${escapeHtml(course.meta)}</div>
          <p class="course-desc">${escapeHtml(course.description)}</p>
          <ul class="course-syllabus">${syllabusHtml}</ul>
          <button type="button" class="btn ${course.recommended ? "btn-primary" : "btn-outline"} btn-block select-course-btn" data-topic="${escapeHtml(course.topicValue)}" data-title="${escapeHtml(course.title)}">
            Daftar Les Privat &amp; Konsultasi
          </button>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".select-course-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msg = `Halo Kak Irvan (${STUDIO_CONFIG.studioName}), saya tertarik mendaftar "${btn.dataset.title}". Boleh info jadwal kosong dan biayanya?`;
      prefillAndScrollContact(btn.dataset.topic, msg);
    });
  });
}

/* Render FAQ */
function renderFAQ() {
  const list = document.getElementById("faq-list");
  if (!list) return;

  list.innerHTML = FAQ_ITEMS.map((item, idx) => {
    const isOpen = idx === 0;
    return `
      <div class="faq-item ${isOpen ? "open" : ""}">
        <button type="button" class="faq-question" aria-expanded="${isOpen}">
          <span>${escapeHtml(item.question)}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer" style="max-height: ${isOpen ? "260px" : "0px"}">
          <div class="faq-answer-inner">${escapeHtml(item.answer)}</div>
        </div>
      </div>
    `;
  }).join("");

  list.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".faq-item");
      const answer = parent.querySelector(".faq-answer");
      const currentlyOpen = parent.classList.contains("open");

      list.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        other.querySelector(".faq-answer").style.maxHeight = "0px";
      });

      if (!currentlyOpen) {
        parent.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = `${answer.scrollHeight + 24}px`;
      }
    });
  });
}

/* Render Contact Info & Socials */
function renderContactInfo() {
  const cardsWrap = document.getElementById("contact-cards");
  const socialsWrap = document.getElementById("social-links");

  if (cardsWrap) {
    const waUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}`;
    cardsWrap.innerHTML = `
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="contact-item-card">
        <div class="contact-item-icon">WA</div>
        <div>
          <div class="contact-item-label">WhatsApp &amp; Telepon (${escapeHtml(STUDIO_CONFIG.founderName)})</div>
          <div class="contact-item-value">${escapeHtml(STUDIO_CONFIG.whatsappDisplay)}</div>
        </div>
      </a>
      <a href="tel:${escapeHtml(STUDIO_CONFIG.phoneTel)}" class="contact-item-card">
        <div class="contact-item-icon">&#9742;</div>
        <div>
          <div class="contact-item-label">Panggilan Telepon Langsung</div>
          <div class="contact-item-value">${escapeHtml(STUDIO_CONFIG.whatsappDisplay)}</div>
        </div>
      </a>
      <a href="mailto:${escapeHtml(STUDIO_CONFIG.email)}" class="contact-item-card">
        <div class="contact-item-icon">@</div>
        <div>
          <div class="contact-item-label">Email Resmi</div>
          <div class="contact-item-value">${escapeHtml(STUDIO_CONFIG.email)}</div>
        </div>
      </a>
      <a href="${escapeHtml(STUDIO_CONFIG.itchIoUrl)}" target="_blank" rel="noopener noreferrer" class="contact-item-card">
        <div class="contact-item-icon">itch</div>
        <div>
          <div class="contact-item-label">Katalog Game itch.io</div>
          <div class="contact-item-value">gawe-dewe-studios.itch.io &nearr;</div>
        </div>
      </a>
    `;
  }

  if (socialsWrap) {
    socialsWrap.innerHTML = STUDIO_CONFIG.socials
      .map(
        (s) =>
          `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-pill">${escapeHtml(s.label)} &nearr;</a>`
      )
      .join("");
  }
}

/* Contact Form Submission -> WhatsApp or Email */
function initContactForm() {
  const form = document.getElementById("inquiry-form");
  const emailBtn = document.getElementById("send-email-btn");
  if (!form) return;

  const buildPayload = () => {
    const name = document.getElementById("sender-name").value.trim() || "Calon Klien / Siswa";
    const topic = document.getElementById("inquiry-topic").value;
    const message = document.getElementById("inquiry-message").value.trim();
    return { name, topic, message };
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, topic, message } = buildPayload();
    const text = `Halo *${STUDIO_CONFIG.studioName}*!\n\nNama: ${name}\nLayanan: ${topic}\n\nPesan:\n${message}`;
    const url = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  if (emailBtn) {
    emailBtn.addEventListener("click", () => {
      if (!form.reportValidity()) return;
      const { name, topic, message } = buildPayload();
      const subject = `[${STUDIO_CONFIG.studioName}] ${topic} - ${name}`;
      const body = `Halo ${STUDIO_CONFIG.studioName},\n\nNama: ${name}\nLayanan: ${topic}\n\nPesan:\n${message}`;
      window.location.href = `mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
}

/* IntersectionObserver Scroll Reveal */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => observer.observe(el));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
