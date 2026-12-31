/**
 * ============================================================
 *  ROMANTIC BIRTHDAY SURPRISE — INTERACTIVE EXPERIENCE ENGINE
 * ============================================================
 *  All content is hydrated dynamically from `config.js`.
 */

(function () {
  "use strict";

  const CFG = window.BIRTHDAY_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ----------------------------------------------------------
     1. HYDRATE TEXT & MEDIA FROM config.js
     ---------------------------------------------------------- */
  function hydrateContent() {
    // Opening Screen
    if (CFG.opening) {
      setText("#opening-greeting", CFG.opening.greeting);
      setText("#opening-teaser", CFG.opening.teaser);
      setText("#gift-hint", CFG.opening.tapHint);
      setText("#opening-reveal-eyebrow", CFG.opening.revealEyebrow);
      setText("#opening-reveal-title", CFG.opening.revealTitle);
      setText("#opening-reveal-subtitle", CFG.opening.revealSubtitle);
      setText("#enter-surprise-text", CFG.opening.buttonText);
    }

    // Hero
    if (CFG.hero) {
      setText("#hero-badge", CFG.hero.badge);
      setText("#hero-title", CFG.hero.title);
      setText("#hero-subtitle", CFG.hero.subtitle);
      setText("#hero-photo-caption", CFG.hero.photoCaption);
      const heroPhoto = $("#hero-photo");
      if (heroPhoto && CFG.hero.photo) {
        heroPhoto.src = CFG.hero.photo;
        heroPhoto.alt = CFG.hero.photoAlt || "Birthday portrait";
      }
    }

    // Memories header
    if (CFG.memoriesSection) {
      setText("#memories-eyebrow", CFG.memoriesSection.eyebrow);
      setText("#memories-title", CFG.memoriesSection.title);
      setText("#memories-subtitle", CFG.memoriesSection.subtitle);
    }

    // Letter static pieces
    if (CFG.loveLetter) {
      setText("#letter-eyebrow", CFG.loveLetter.eyebrow);
      setText("#letter-heading", CFG.loveLetter.heading);
      setText("#envelope-hint", CFG.loveLetter.envelopeHint);
      setText("#wax-seal-initials", CFG.loveLetter.sealInitials || "♥");
      setText("#letter-salutation", CFG.loveLetter.salutation);
      setText("#letter-closing", CFG.loveLetter.closing);
      setText("#letter-signature", CFG.loveLetter.signature);
    }

    // Reasons header
    if (CFG.reasonsSection) {
      setText("#reasons-eyebrow", CFG.reasonsSection.eyebrow);
      setText("#reasons-title", CFG.reasonsSection.title);
      setText("#reasons-subtitle", CFG.reasonsSection.subtitle);
    }

    // Celebration header
    if (CFG.celebration) {
      setText("#celebration-eyebrow", CFG.celebration.eyebrow);
      setText("#celebration-title", CFG.celebration.title);
      setText("#birthday-date-label", CFG.celebration.displayDateLabel);
      setText("#celebration-subtitle", CFG.celebration.preSubtitle);
      setText("#cake-instruction", CFG.celebration.cakeNote);
    }

    // Timeline header
    if (CFG.timelineSection) {
      setText("#timeline-eyebrow", CFG.timelineSection.eyebrow);
      setText("#timeline-title", CFG.timelineSection.title);
      setText("#timeline-subtitle", CFG.timelineSection.subtitle);
    }

    // Final surprise
    if (CFG.finalSurprise) {
      setText("#last-surprise-label", CFG.finalSurprise.buttonLabel);
      setText("#last-surprise-hint", CFG.finalSurprise.hint);
      setText("#surprise-eyebrow", CFG.finalSurprise.eyebrow);
      setText("#surprise-title", CFG.finalSurprise.title);
      setText("#surprise-promise", CFG.finalSurprise.promise);
      setText("#surprise-closing", CFG.finalSurprise.closingLine);
      setText("#surprise-signature", CFG.finalSurprise.signature);
      const pWrap = $("#surprise-paragraphs");
      if (pWrap && Array.isArray(CFG.finalSurprise.messageParagraphs)) {
        pWrap.innerHTML = CFG.finalSurprise.messageParagraphs
          .map((text) => `<p>${escapeHtml(text)}</p>`)
          .join("");
      }
    }

    // Music labels
    if (CFG.music) {
      setText("#music-title", CFG.music.title || "A Melody For You");
    }
  }

  function setText(selector, value) {
    const el = $(selector);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ----------------------------------------------------------
     2. AMBIENT ROMANTIC CANVAS (HEARTS, PETALS & SPARKLES)
     ---------------------------------------------------------- */
  const ambientCanvas = $("#ambient-canvas");
  const ambientCtx = ambientCanvas ? ambientCanvas.getContext("2d") : null;
  let ambientParticles = [];

  function resizeCanvas(canvas) {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initAmbient() {
    if (!ambientCanvas || !ambientCtx || prefersReducedMotion) return;
    resizeCanvas(ambientCanvas);

    const count = window.innerWidth < 680 ? 24 : 42;
    ambientParticles = Array.from({ length: count }, (_, i) => createAmbientParticle(i % 3));

    function loop() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ambientCtx.clearRect(0, 0, w, h);

      for (const p of ambientParticles) {
        p.y -= p.speedY;
        p.x += Math.sin(p.phase) * p.sway;
        p.phase += p.phaseSpeed;
        p.rot += p.rotSpeed;

        if (p.y < -40) {
          p.y = h + 30;
          p.x = Math.random() * w;
        }

        ambientCtx.save();
        ambientCtx.translate(p.x, p.y);
        ambientCtx.rotate(p.rot);
        ambientCtx.globalAlpha = p.alpha;

        if (p.kind === 0) {
          // Soft translucent heart
          drawHeart(ambientCtx, 0, 0, p.size, p.color);
        } else if (p.kind === 1) {
          // Rose-gold glowing sparkle dot
          const twinkle = 0.5 + 0.5 * Math.sin(p.phase * 2.2);
          ambientCtx.globalAlpha = p.alpha * (0.45 + twinkle * 0.75);
          ambientCtx.fillStyle = p.color;
          ambientCtx.beginPath();
          ambientCtx.arc(0, 0, p.size * 0.34, 0, Math.PI * 2);
          ambientCtx.fill();
        } else {
          // Delicate drifting rose petal
          ambientCtx.fillStyle = p.color;
          ambientCtx.beginPath();
          ambientCtx.ellipse(0, 0, p.size * 0.72, p.size * 0.42, 0.3, 0, Math.PI * 2);
          ambientCtx.fill();
        }

        ambientCtx.restore();
      }
      requestAnimationFrame(loop);
    }

    loop();
  }

  function createAmbientParticle(kind) {
    const colors = [
      "rgba(239, 134, 174, 0.52)",
      "rgba(206, 174, 245, 0.55)",
      "rgba(222, 162, 144, 0.55)",
      "rgba(255, 198, 218, 0.65)"
    ];
    return {
      kind,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: kind === 1 ? 6 + Math.random() * 6 : 8 + Math.random() * 10,
      speedY: 0.25 + Math.random() * 0.55,
      sway: 0.2 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.01 + Math.random() * 0.015,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.015,
      alpha: 0.28 + Math.random() * 0.45,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  function drawHeart(ctx, x, y, size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    const s = size * 0.5;
    ctx.moveTo(x, y + s * 0.6);
    ctx.bezierCurveTo(x - s * 1.4, y - s * 0.3, x - s * 0.8, y - s * 1.4, x, y - s * 0.45);
    ctx.bezierCurveTo(x + s * 0.8, y - s * 1.4, x + s * 1.4, y - s * 0.3, x, y + s * 0.6);
    ctx.closePath();
    ctx.fill();
  }

  /* ----------------------------------------------------------
     3. CONFETTI & HEART EXPLOSION ENGINE
     ---------------------------------------------------------- */
  const confettiCanvas = $("#confetti-canvas");
  const confettiCtx = confettiCanvas ? confettiCanvas.getContext("2d") : null;
  let confettiPieces = [];
  let confettiRunning = false;

  function fireConfetti({ x = 0.5, y = 0.45, count = 110, hearts = true, spread = 12 } = {}) {
    if (!confettiCanvas || !confettiCtx) return;
    resizeCanvas(confettiCanvas);

    const palette = ["#f28cb1", "#ffbfd6", "#cdb4f6", "#e9b39f", "#ffe3c2", "#e25d8f", "#ffffff"];
    const ox = window.innerWidth * x;
    const oy = window.innerHeight * y;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * spread;
      const isHeart = hearts && Math.random() < 0.28;
      confettiPieces.push({
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (4 + Math.random() * 5),
        size: isHeart ? 11 + Math.random() * 9 : 6 + Math.random() * 6,
        color: palette[Math.floor(Math.random() * palette.length)],
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.24,
        gravity: 0.16 + Math.random() * 0.08,
        drag: 0.985,
        life: 1,
        decay: 0.006 + Math.random() * 0.006,
        isHeart
      });
    }

    if (!confettiRunning) {
      confettiRunning = true;
      renderConfetti();
    }
  }

  function renderConfetti() {
    if (!confettiCtx) return;
    confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    confettiPieces = confettiPieces.filter((p) => p.life > 0.02);

    for (const p of confettiPieces) {
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.rotSpeed;
      p.life -= p.decay;

      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.globalAlpha = Math.max(0, p.life);

      if (p.isHeart) {
        drawHeart(confettiCtx, 0, 0, p.size, p.color);
      } else {
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
      }
      confettiCtx.restore();
    }

    if (confettiPieces.length > 0) {
      requestAnimationFrame(renderConfetti);
    } else {
      confettiRunning = false;
      confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  /* ----------------------------------------------------------
     4. OPENING SURPRISE SCREEN & GIFT BOX
     ---------------------------------------------------------- */
  function initOpeningScreen() {
    const screen = $("#opening-screen");
    const giftBox = $("#gift-box");
    const enterBtn = $("#enter-surprise-btn");
    const nav = $("#floating-nav");
    if (!screen || !giftBox) return;

    let opened = false;

    giftBox.addEventListener("click", () => {
      if (opened) return;
      opened = true;
      giftBox.classList.add("opening");

      // Multi-burst confetti & hearts explosion
      fireConfetti({ x: 0.5, y: 0.52, count: 130, hearts: true, spread: 14 });
      setTimeout(() => fireConfetti({ x: 0.32, y: 0.45, count: 60, hearts: true, spread: 10 }), 220);
      setTimeout(() => fireConfetti({ x: 0.68, y: 0.45, count: 60, hearts: true, spread: 10 }), 340);

      setTimeout(() => {
        screen.classList.add("revealed");
      }, 360);
    });

    if (enterBtn) {
      enterBtn.addEventListener("click", () => {
        screen.classList.add("dismissed");
        document.body.classList.remove("locked");
        if (nav) nav.classList.add("show");
        fireConfetti({ x: 0.5, y: 0.28, count: 75, hearts: true, spread: 11 });
        setTimeout(() => {
          triggerReveals();
        }, 200);
      });
    }
  }

  /* ----------------------------------------------------------
     5. HERO ANIMATED WISHES & SUBTLE PARALLAX
     ---------------------------------------------------------- */
  function initHero() {
    const wishEl = $("#hero-wish-text");
    const wishes = CFG.hero?.wishes || [];
    if (wishEl && wishes.length > 0) {
      let idx = 0;
      wishEl.textContent = wishes[0];
      setInterval(() => {
        wishEl.classList.add("fading");
        setTimeout(() => {
          idx = (idx + 1) % wishes.length;
          wishEl.textContent = wishes[idx];
          wishEl.classList.remove("fading");
        }, 420);
      }, 4200);
    }

    // Subtle pointer tilt on hero frame (desktop)
    const wrap = $("#hero-frame-wrap");
    const frame = $(".hero-photo-frame");
    if (wrap && frame && !prefersReducedMotion) {
      wrap.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = wrap.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        frame.style.transform = `rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateY(-4px)`;
      });
      wrap.addEventListener("pointerleave", () => {
        frame.style.transform = "";
      });
    }
  }

  /* ----------------------------------------------------------
     6. POLAROID GALLERY & FULL-SCREEN LIGHTBOX
     ---------------------------------------------------------- */
  let currentPhotoIdx = 0;
  let activeLightboxItems = [];

  function initGallery() {
    const grid = $("#polaroid-grid");
    const items = CFG.memories || [];
    if (!grid) return;

    const fallbackRotations = [-3.2, 2.4, -1.9, 3.1, -2.6, 2.0];

    grid.innerHTML = items
      .map((item, idx) => {
        const rot = item.rotation ?? fallbackRotations[idx % fallbackRotations.length];
        return `
          <button type="button" class="polaroid-card reveal" style="--rot:${rot}deg" data-index="${idx}" aria-label="View memory: ${escapeHtml(item.caption)}">
            <div class="polaroid-media">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
              <div class="polaroid-overlay">
                <span class="polaroid-zoom-pill">View closer ✦</span>
              </div>
            </div>
            <div class="polaroid-body">
              <p class="polaroid-caption">${escapeHtml(item.caption)}</p>
              <span class="polaroid-date">${escapeHtml(item.date || "")}</span>
            </div>
          </button>
        `;
      })
      .join("");

    $$(".polaroid-card", grid).forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(Number(card.dataset.index), CFG.memories || []);
      });
    });

    // Lightbox events
    $("#lightbox-close")?.addEventListener("click", closeLightbox);
    $("#lightbox-backdrop")?.addEventListener("click", closeLightbox);
    $("#lightbox-prev")?.addEventListener("click", () => stepLightbox(-1));
    $("#lightbox-next")?.addEventListener("click", () => stepLightbox(1));

    document.addEventListener("keydown", (e) => {
      if (!$("#lightbox")?.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  function openLightbox(index, itemsOverride = null) {
    if (Array.isArray(itemsOverride)) {
      activeLightboxItems = itemsOverride;
    } else if (!activeLightboxItems.length) {
      activeLightboxItems = CFG.memories || [];
    }
    const items = activeLightboxItems;
    if (!items.length) return;
    currentPhotoIdx = (index + items.length) % items.length;
    const item = items[currentPhotoIdx];

    $("#lightbox-img").src = item.image;
    $("#lightbox-img").alt = item.caption || "Memory";
    setText("#lightbox-date", item.date || "Cherished Memory");
    setText("#lightbox-counter", `${currentPhotoIdx + 1} / ${items.length}`);
    setText("#lightbox-title", item.caption || "");
    setText("#lightbox-note", item.note || "");

    const lb = $("#lightbox");
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeLightbox() {
    const lb = $("#lightbox");
    if (!lb) return;
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  function stepLightbox(dir) {
    openLightbox(currentPhotoIdx + dir);
  }

  /* ----------------------------------------------------------
     7. INTERACTIVE ENVELOPE & TYPING LOVE LETTER
     ---------------------------------------------------------- */
  let typingTimer = null;
  let isTyping = false;

  function initLoveLetter() {
    const stage = $("#letter-stage") || $(".letter-stage");
    const envelope = $("#envelope");
    const seal = $("#wax-seal");
    const paper = $("#letter-paper");
    const finishBtn = $("#letter-finish-btn");
    const replayBtn = $("#letter-replay-btn");
    const closeBtn = $("#letter-close-btn");
    if (!stage || !envelope || !paper) return;

    const openLetter = () => {
      if (envelope.classList.contains("is-open")) return;
      envelope.classList.add("is-open");
      envelope.setAttribute("aria-expanded", "true");
      stage.classList.add("open");
      paper.setAttribute("aria-hidden", "false");
      fireConfetti({ x: 0.5, y: 0.5, count: 48, hearts: true, spread: 9 });
      setTimeout(startTypingLetter, 480);
    };

    envelope.addEventListener("click", openLetter);
    envelope.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLetter();
      }
    });
    seal?.addEventListener("click", (e) => {
      e.stopPropagation();
      openLetter();
    });

    finishBtn?.addEventListener("click", renderFullLetterInstant);
    replayBtn?.addEventListener("click", startTypingLetter);
    closeBtn?.addEventListener("click", () => {
      stopTyping();
      envelope.classList.remove("is-open");
      envelope.setAttribute("aria-expanded", "false");
      stage.classList.remove("open");
      paper.setAttribute("aria-hidden", "true");
    });
  }

  function stopTyping() {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
    isTyping = false;
  }

  function renderFullLetterInstant() {
    stopTyping();
    const body = $("#letter-body");
    const signoff = $("#letter-signoff");
    const paragraphs = CFG.loveLetter?.paragraphs || [];
    if (!body) return;
    body.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    signoff?.classList.add("show");
  }

  function startTypingLetter() {
    stopTyping();
    const body = $("#letter-body");
    const signoff = $("#letter-signoff");
    const paragraphs = CFG.loveLetter?.paragraphs || [];
    if (!body || !paragraphs.length) return;

    if (prefersReducedMotion) {
      renderFullLetterInstant();
      return;
    }

    body.innerHTML = "";
    signoff?.classList.remove("show");
    isTyping = true;

    let pIndex = 0;
    let cIndex = 0;
    let currentP = document.createElement("p");
    const caret = document.createElement("span");
    caret.className = "typing-caret";
    body.appendChild(currentP);
    currentP.appendChild(caret);

    function typeNext() {
      if (!isTyping) return;
      const text = paragraphs[pIndex];
      if (cIndex < text.length) {
        const ch = text[cIndex++];
        caret.insertAdjacentText("beforebegin", ch);
        const delay = ch === "." || ch === "!" || ch === "?" ? 120 : ch === "," ? 70 : 18;
        typingTimer = setTimeout(typeNext, delay);
      } else {
        pIndex++;
        cIndex = 0;
        if (pIndex < paragraphs.length) {
          currentP = document.createElement("p");
          body.appendChild(currentP);
          currentP.appendChild(caret);
          typingTimer = setTimeout(typeNext, 260);
        } else {
          caret.remove();
          signoff?.classList.add("show");
          isTyping = false;
        }
      }
    }

    typeNext();
  }

  /* ----------------------------------------------------------
     8. REASONS WHY YOU ARE SPECIAL
     ---------------------------------------------------------- */
  const ICONS = {
    smile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" d="M8.5 14.2c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3"/><circle cx="9" cy="10" r=".9" fill="currentColor"/><circle cx="15" cy="10" r=".9" fill="currentColor"/></svg>`,
    sparkle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path stroke-linejoin="round" d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3z"/><path stroke-linecap="round" d="M19 4v3M20.5 5.5h-3M5 17v2.5M6.25 18.25h-2.5"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="4.2"/><path stroke-linecap="round" d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path stroke-linejoin="round" d="M12 20s-7.2-4.6-9-9.1C1.6 7.4 3.8 4.5 7.1 4.5c2 0 3.6 1.1 4.9 2.7 1.3-1.6 2.9-2.7 4.9-2.7 3.3 0 5.5 2.9 4.1 6.4C19.2 15.4 12 20 12 20z"/></svg>`,
    crown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path stroke-linejoin="round" d="M3 18L4.6 8.2 9.4 12 12 6l2.6 6 4.8-3.8L21 18H3z"/><path stroke-linecap="round" d="M4.5 21h15"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path stroke-linejoin="round" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>`
  };

  function initReasons() {
    const grid = $("#reasons-grid");
    const items = CFG.specialReasons || [];
    if (!grid) return;

    grid.innerHTML = items
      .map(
        (r, i) => `
      <article class="reason-card reveal" style="transition-delay:${(i % 3) * 0.09}s">
        <div class="reason-top">
          <div class="reason-icon-wrap" aria-hidden="true">
            ${ICONS[r.icon] || ICONS.heart}
          </div>
          <button type="button" class="reason-like-btn" aria-label="Love this reason" aria-pressed="false">♥</button>
        </div>
        <span class="reason-tag">${escapeHtml(r.tag || `0${i + 1}`)}</span>
        <h3 class="reason-title">${escapeHtml(r.title)}</h3>
        <p class="reason-desc">${escapeHtml(r.description)}</p>
      </article>
    `
      )
      .join("");

    $$(".reason-like-btn", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const liked = btn.classList.toggle("liked");
        btn.setAttribute("aria-pressed", String(liked));
        if (liked) {
          const rect = btn.getBoundingClientRect();
          fireConfetti({
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight,
            count: 16,
            hearts: true,
            spread: 6
          });
        }
      });
    });
  }

  /* ----------------------------------------------------------
     9. COUNTDOWN, CELEBRATION MODE, BALLOONS & CAKE CANDLES
     ---------------------------------------------------------- */
  let manualCelebration = false;
  let celebrationFired = false;

  function initCelebration() {
    buildCandles();
    spawnBalloons(9);

    const toggleBtn = $("#toggle-celebration-btn");
    const targetMs = Date.parse(CFG.celebration?.birthdayDate || "");

    const updateTimer = () => {
      const now = Date.now();
      const diff = Number.isNaN(targetMs) ? 0 : targetMs - now;
      const shouldCelebrate = manualCelebration || diff <= 0;

      const grid = $("#countdown-grid");
      const banner = $("#celebration-banner");

      if (shouldCelebrate) {
        if (grid) grid.hidden = true;
        if (banner) banner.hidden = false;
        setText("#celebration-title", CFG.celebration?.celebrationTitle || "Happy Birthday! 🎉");
        setText("#celebration-subtitle", CFG.celebration?.activeSubtitle || "");
        if (toggleBtn) {
          toggleBtn.textContent = manualCelebration ? "⏳ Back To Countdown" : "🎉 Shower More Confetti";
        }
        if (!celebrationFired) {
          celebrationFired = true;
          fireConfetti({ x: 0.5, y: 0.4, count: 120, hearts: true, spread: 13 });
          spawnBalloons(12);
        }
      } else {
        if (grid) grid.hidden = false;
        if (banner) banner.hidden = true;
        setText("#celebration-title", CFG.celebration?.title || "Counting Every Heartbeat To Your Day");
        setText("#celebration-subtitle", CFG.celebration?.preSubtitle || "");
        if (toggleBtn) toggleBtn.textContent = "✨ Celebrate Right Now";

        const days = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        const secs = Math.floor((diff % 60000) / 1000);

        setText("#cd-days", String(days).padStart(2, "0"));
        setText("#cd-hours", String(hours).padStart(2, "0"));
        setText("#cd-minutes", String(mins).padStart(2, "0"));
        setText("#cd-seconds", String(secs).padStart(2, "0"));
      }
    };

    updateTimer();
    setInterval(updateTimer, 1000);

    toggleBtn?.addEventListener("click", () => {
      const nowDiff = Number.isNaN(targetMs) ? 0 : targetMs - Date.now();
      if (nowDiff <= 0 && !manualCelebration) {
        fireConfetti({ x: 0.5, y: 0.45, count: 110, hearts: true, spread: 12 });
        spawnBalloons(8);
        return;
      }
      manualCelebration = !manualCelebration;
      if (manualCelebration) {
        celebrationFired = false;
      }
      updateTimer();
    });

    $("#release-balloons-btn")?.addEventListener("click", () => {
      spawnBalloons(12);
      fireConfetti({ x: 0.5, y: 0.55, count: 40, hearts: true, spread: 8 });
    });
  }

  function buildCandles() {
    const row = $("#candles-row");
    const stage = $("#cake-stage");
    if (!row) return;

    const total = 5;
    row.innerHTML = Array.from(
      { length: total },
      (_, i) => `
      <button type="button" class="candle" aria-label="Blow out candle ${i + 1}" title="Tap to blow out">
        <span class="candle-wick"></span>
        <span class="candle-flame"></span>
        <span class="candle-smoke"></span>
      </button>
    `
    ).join("");

    const updateStatus = () => {
      const candles = $$(".candle", row);
      const remaining = candles.filter((c) => !c.classList.contains("out")).length;
      if (remaining === 0) {
        stage?.classList.add("all-out");
        setText("#wish-status", "✨ Every wish is flying to the stars! Happy Birthday, My Love! 🎉");
        fireConfetti({ x: 0.5, y: 0.42, count: 140, hearts: true, spread: 14 });
        setTimeout(() => fireConfetti({ x: 0.3, y: 0.5, count: 60, hearts: true, spread: 10 }), 260);
        setTimeout(() => fireConfetti({ x: 0.7, y: 0.5, count: 60, hearts: true, spread: 10 }), 380);
      } else {
        stage?.classList.remove("all-out");
        setText("#wish-status", `${remaining} of ${total} glowing wishes waiting`);
      }
    };

    $$(".candle", row).forEach((candle) => {
      candle.addEventListener("click", () => {
        if (candle.classList.contains("out")) return;
        candle.classList.add("out");
        candle.setAttribute("aria-label", "Candle blown out");
        updateStatus();
      });
    });

    $("#blow-all-btn")?.addEventListener("click", () => {
      const lit = $$(".candle:not(.out)", row);
      if (!lit.length) return;
      lit.forEach((c, idx) => {
        setTimeout(() => {
          c.classList.add("out");
          if (idx === lit.length - 1) updateStatus();
        }, idx * 110);
      });
    });

    $("#relight-btn")?.addEventListener("click", () => {
      $$(".candle", row).forEach((c, i) => {
        c.classList.remove("out");
        c.setAttribute("aria-label", `Blow out candle ${i + 1}`);
      });
      stage?.classList.remove("all-out");
      setText("#wish-status", `${total} of ${total} glowing wishes waiting`);
    });
  }

  function spawnBalloons(count = 8) {
    const field = $("#balloon-field");
    if (!field || prefersReducedMotion) return;

    const palette = ["#f7b2cb", "#d6bef9", "#f5cdc0", "#ffe0eb", "#e3cffc", "#f3a3bf"];
    // Keep field light so DOM stays buttery smooth
    while (field.children.length > 18) {
      field.removeChild(field.firstChild);
    }

    for (let i = 0; i < count; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "balloon";
      b.setAttribute("aria-label", "Pop balloon");
      const color = palette[i % palette.length];
      b.style.left = `${4 + Math.random() * 88}%`;
      b.style.background = `radial-gradient(circle at 32% 28%, #ffffff 0%, ${color} 45%, ${color} 100%)`;
      b.style.setProperty("--b-color", color);
      b.style.setProperty("--dur", `${12 + Math.random() * 10}s`);
      b.style.setProperty("--delay", `${Math.random() * 5}s`);
      b.addEventListener("click", () => {
        b.classList.add("popped");
        const rect = b.getBoundingClientRect();
        fireConfetti({
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
          count: 24,
          hearts: true,
          spread: 7
        });
        setTimeout(() => b.remove(), 300);
      });
      field.appendChild(b);
    }
  }

  /* ----------------------------------------------------------
     10. ROMANTIC VERTICAL TIMELINE
     ---------------------------------------------------------- */
  function initTimeline() {
    const list = $("#timeline-list");
    const items = CFG.timelineMoments || [];
    if (!list) return;

    const lightboxItems = items
      .filter((m) => Boolean(m.image))
      .map((m) => ({
        image: m.image,
        date: m.location ? `${m.date} · ${m.location}` : m.date,
        caption: m.title,
        note: m.description
      }));

    let mediaCounter = 0;

    const html = items
      .map((m) => {
        const mediaHtml = m.image
          ? (() => {
              const lbIdx = mediaCounter++;
              return `
          <button type="button" class="timeline-media" data-tl-index="${lbIdx}" aria-label="View photo: ${escapeHtml(m.title)}">
            <img class="timeline-thumb-bg" src="${escapeHtml(m.image)}" alt="" aria-hidden="true" loading="lazy" />
            <img class="timeline-thumb" src="${escapeHtml(m.image)}" alt="${escapeHtml(m.title)}" loading="lazy" />
            <span class="timeline-media-overlay" aria-hidden="true">
              <span class="timeline-zoom-pill">View moment ✦</span>
            </span>
          </button>`;
            })()
          : "";

        return `
      <div class="timeline-item">
        <div class="timeline-node" aria-hidden="true">${escapeHtml(m.icon || "♥")}</div>
        <article class="timeline-card glass-card">
          <div class="timeline-meta">
            <span class="timeline-date">${escapeHtml(m.date)}</span>
            ${m.location ? `<span class="timeline-location">${escapeHtml(m.location)}</span>` : ""}
          </div>
          <h3>${escapeHtml(m.title)}</h3>
          <p>${escapeHtml(m.description)}</p>
          ${mediaHtml}
        </article>
      </div>
    `;
      })
      .join("");

    list.insertAdjacentHTML("beforeend", html);

    // Automatically frame each image cleanly according to its real orientation
    // so both landscape & portrait photos stay fully visible without awkward cropping
    $$(".timeline-media", list).forEach((btn) => {
      const mainImg = $(".timeline-thumb", btn);
      const applyOrientation = () => {
        if (!mainImg || !mainImg.naturalWidth || !mainImg.naturalHeight) return;
        const isPortrait = mainImg.naturalHeight > mainImg.naturalWidth * 1.05;
        btn.classList.toggle("is-portrait", isPortrait);
        btn.classList.toggle("is-landscape", !isPortrait);
      };
      if (mainImg.complete) {
        applyOrientation();
      } else {
        mainImg.addEventListener("load", applyOrientation, { once: true });
      }

      btn.addEventListener("click", () => {
        openLightbox(Number(btn.dataset.tlIndex), lightboxItems);
      });
    });
  }

  /* ----------------------------------------------------------
     11. ONE LAST SURPRISE FULL-SCREEN TAKEOVER
     ---------------------------------------------------------- */
  let surpriseRainInterval = null;

  function initFinalSurprise() {
    const openBtn = $("#last-surprise-btn");
    const closeBtn = $("#close-surprise-btn");
    const showerBtn = $("#shower-hearts-btn");
    const overlay = $("#surprise-overlay");
    if (!openBtn || !overlay) return;

    const burstHearts = (qty = 18) => {
      const container = $("#surprise-hearts-rain");
      if (!container) return;
      const icons = ["❤️", "💗", "💖", "💕", "✨", "🌸"];
      for (let i = 0; i < qty; i++) {
        const h = document.createElement("span");
        h.className = "falling-heart";
        h.textContent = icons[Math.floor(Math.random() * icons.length)];
        h.style.left = `${Math.random() * 100}%`;
        h.style.setProperty("--sz", `${16 + Math.random() * 20}px`);
        h.style.setProperty("--dur", `${5.5 + Math.random() * 4}s`);
        h.style.setProperty("--drift", `${(Math.random() - 0.5) * 110}px`);
        container.appendChild(h);
        setTimeout(() => h.remove(), 9800);
      }
    };

    openBtn.addEventListener("click", () => {
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      fireConfetti({ x: 0.5, y: 0.5, count: 140, hearts: true, spread: 14 });
      burstHearts(24);
      if (surpriseRainInterval) clearInterval(surpriseRainInterval);
      surpriseRainInterval = setInterval(() => burstHearts(5), 1400);
    });

    showerBtn?.addEventListener("click", () => {
      burstHearts(26);
      fireConfetti({ x: 0.5, y: 0.55, count: 95, hearts: true, spread: 13 });
    });

    closeBtn?.addEventListener("click", () => {
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (surpriseRainInterval) {
        clearInterval(surpriseRainInterval);
        surpriseRainInterval = null;
      }
    });
  }

  /* ----------------------------------------------------------
     12. SCROLL PROGRESS, TIMELINE FILL, REVEALS & ACTIVE NAV
     ---------------------------------------------------------- */
  let revealObserver = null;

  function triggerReveals() {
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
      );
    }

    $$(".reveal, .timeline-item").forEach((el) => {
      if (!el.classList.contains("visible")) {
        revealObserver.observe(el);
      }
    });
  }

  function initScrollTracking() {
    const progressBar = $("#scroll-progress-bar");
    const timeline = $("#timeline-list");
    const timelineFill = $("#timeline-track-fill");
    const navLinks = $$(".nav-dot");
    const sections = navLinks.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar && docHeight > 0) {
        progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
      }

      if (timeline && timelineFill) {
        const rect = timeline.getBoundingClientRect();
        const winH = window.innerHeight;
        const progress = Math.max(0, Math.min(1, (winH * 0.65 - rect.top) / rect.height));
        timelineFill.style.height = `${progress * 100}%`;
      }

      // Active section dot
      let activeId = sections[0]?.id;
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= window.innerHeight * 0.36) {
          activeId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === activeId);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      resizeCanvas(ambientCanvas);
      resizeCanvas(confettiCanvas);
      onScroll();
    });
    onScroll();
  }

  /* ----------------------------------------------------------
     13. BACKGROUND MUSIC PLAYER
         - Plays custom MP3 (`config.music.audioSrc`) in a loop
         - Automatically starts on page load when allowed, and
           seamlessly starts on the very first user interaction
           if the browser blocks unmuted autoplay
         - Falls back to a gentle romantic Web Audio music box
           when `config.music.audioSrc` is empty
     ---------------------------------------------------------- */
  function initMusicPlayer() {
    const player = $("#music-player");
    const toggle = $("#music-toggle");
    const subtitle = $("#music-subtitle");
    const audio = $("#bg-audio");
    if (!player || !toggle) return;

    const customSrc = (CFG.music?.audioSrc || "").trim();
    const shouldAutoplay = CFG.music?.autoplay !== false;

    if (audio) {
      audio.loop = true;
      audio.preload = "auto";
      audio.muted = false;
      if (customSrc) {
        if (audio.getAttribute("src") !== customSrc) {
          audio.src = customSrc;
          audio.load();
        }
      } else {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      }
    }

    let playing = false;
    let userPaused = false;
    let audioCtx = null;
    let musicBoxTimer = null;
    let noteIdx = 0;

    // Gentle romantic music-box waltz in F Major (frequencies in Hz)
    const melody = [
      349.23, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0,
      349.23, 440.0, 523.25, 698.46, 659.25, 587.33, 523.25, 0,
      392.0, 466.16, 587.33, 698.46, 659.25, 523.25, 440.0, 466.16,
      523.25, 440.0, 392.0, 440.0, 349.23, 0, 349.23, 0
    ];

    const playMusicBoxNote = () => {
      if (!playing || !audioCtx) return;
      const freq = melody[noteIdx % melody.length];
      noteIdx++;

      if (freq > 0) {
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const overtone = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const overGain = audioCtx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        overtone.type = "triangle";
        overtone.frequency.setValueAtTime(freq * 2, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.06, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

        overGain.gain.setValueAtTime(0.0001, now);
        overGain.gain.exponentialRampToValueAtTime(0.015, now + 0.02);
        overGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

        osc.connect(gain);
        overtone.connect(overGain);
        gain.connect(audioCtx.destination);
        overGain.connect(audioCtx.destination);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + 1.5);
        overtone.stop(now + 0.7);
      }

      musicBoxTimer = setTimeout(playMusicBoxNote, 470);
    };

    const setUIState = (isPlaying, waitingForTap = false) => {
      playing = isPlaying;
      player.classList.toggle("playing", isPlaying);
      toggle.setAttribute("aria-pressed", String(isPlaying));
      toggle.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play romantic background music");
      if (subtitle) {
        if (isPlaying) {
          subtitle.textContent = `Playing · ${CFG.music?.artist || "Music Box"}`;
        } else {
          subtitle.textContent = waitingForTap ? "Tap anywhere to play" : "Tap to play · Music off";
        }
      }
    };

    const startPlayback = async (isAutoAttempt = false) => {
      if (customSrc && audio) {
        if (playing && !audio.paused && !audio.ended && audio.readyState >= 2) {
          return true;
        }
        try {
          await audio.play();
          setUIState(true);
          return true;
        } catch {
          setUIState(false, isAutoAttempt);
          return false;
        }
      }

      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try {
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === "suspended") await audioCtx.resume();
        if (audioCtx.state !== "running") {
          setUIState(false, isAutoAttempt);
          return false;
        }
        setUIState(true);
        if (!musicBoxTimer) playMusicBoxNote();
        return true;
      } catch {
        setUIState(false, isAutoAttempt);
        return false;
      }
    };

    const stopPlayback = () => {
      if (customSrc && audio) {
        audio.pause();
      }
      if (musicBoxTimer) {
        clearTimeout(musicBoxTimer);
        musicBoxTimer = null;
      }
      setUIState(false, false);
    };

    if (customSrc && audio) {
      audio.addEventListener("play", () => setUIState(true));
      audio.addEventListener("pause", () => {
        if (!audio.ended) {
          setUIState(false, !userPaused);
        }
      });
    }

    const unlockEvents = ["pointerdown", "touchend", "click", "keydown"];
    let unlockActive = false;

    const removeUnlockListeners = () => {
      if (!unlockActive) return;
      unlockActive = false;
      unlockEvents.forEach((evt) => {
        document.removeEventListener(evt, handleFirstInteraction, true);
      });
    };

    async function handleFirstInteraction(e) {
      if (userPaused) {
        removeUnlockListeners();
        return;
      }
      if (e?.target && toggle.contains(e.target)) return;
      const started = await startPlayback(true);
      if (started) {
        removeUnlockListeners();
      }
    }

    const attachUnlockListeners = () => {
      if (unlockActive || userPaused) return;
      unlockActive = true;
      unlockEvents.forEach((evt) => {
        document.addEventListener(evt, handleFirstInteraction, { capture: true, passive: true });
      });
    };

    toggle.addEventListener("click", async () => {
      if (!playing) {
        userPaused = false;
        const started = await startPlayback(false);
        if (started) removeUnlockListeners();
      } else {
        userPaused = true;
        removeUnlockListeners();
        stopPlayback();
      }
    });

    if (shouldAutoplay) {
      // Attach first-interaction listeners immediately (before the async play()
      // promise settles) so even a very fast tap on the gift box unlocks audio.
      attachUnlockListeners();
      startPlayback(true).then((started) => {
        if (started) {
          removeUnlockListeners();
        }
      });
    } else {
      setUIState(false, false);
    }

    if (customSrc && audio) {
      audio.addEventListener("error", () => {
        setUIState(false, false);
        if (subtitle) subtitle.textContent = "Could not load audio file";
      });
    }
  }

  /* ----------------------------------------------------------
     INIT
     ---------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateContent();
    initMusicPlayer();
    initAmbient();
    initOpeningScreen();
    initHero();
    initGallery();
    initLoveLetter();
    initReasons();
    initCelebration();
    initTimeline();
    initFinalSurprise();
    triggerReveals();
    initScrollTracking();
  });
})();
