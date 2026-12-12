(() => {
  const cfg = window.BIRTHDAY_CONFIG || {
    secretCode: "1113",
    recipientName: "Ameesha",
    age: 22,
    letterParagraphs: ["Happy 22nd Birthday, Ameesha."],
    letterSignature: "Always yours",
    couponTitle: "Birthday Promise",
    couponText: "One special dinner & all my time."
  };

  document.querySelectorAll(".js-name").forEach((el) => {
    el.textContent = cfg.recipientName;
  });
  document.getElementById("coupon-title").textContent = cfg.couponTitle;
  document.getElementById("coupon-text").textContent = cfg.couponText;
  const signoffEl = document.getElementById("coupon-signoff");
  if (signoffEl) signoffEl.textContent = cfg.couponSignoff || "Always Yours ♥";
  document.getElementById("letter-signature").textContent = cfg.letterSignature;

  // =========================================================================
  // 0. Silent Background Image Preloader (Cake -> Giftbox -> Bouquet)
  // =========================================================================
  window.setTimeout(() => {
    ["assets/cake.jpg", "assets/giftbox.jpg", "assets/bouquet.jpg"].forEach((src, idx) => {
      window.setTimeout(() => {
        const img = new Image();
        img.decoding = "async";
        img.src = src;
        if (typeof img.decode === "function") {
          img.decode().catch(() => {});
        }
      }, idx * 250);
    });
  }, 250);

  // =========================================================================
  // 1. Silent Audio Stub (Music & Sound Disabled)
  // =========================================================================
  const soundEngine = {
    playTap() {},
    playBlow() {},
    playCelebrate() {}
  };

  // =========================================================================
  // 2. Rose Petals, Champagne Sparkles, Balloons & Multi-Wave Fireworks
  // =========================================================================
  const ambientCanvas = document.getElementById("ambient-canvas");
  const ambientCtx = ambientCanvas.getContext("2d");
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas.getContext("2d");
  const balloonLayer = document.getElementById("balloon-layer");

  let viewW = window.innerWidth;
  let viewH = window.innerHeight;

  function resizeCanvases() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    ambientCanvas.width = viewW;
    ambientCanvas.height = viewH;
    confettiCanvas.width = viewW;
    confettiCanvas.height = viewH;
  }
  resizeCanvases();
  window.addEventListener("resize", resizeCanvases);

  const sparkles = Array.from({ length: 20 }, () => ({
    x: Math.random() * viewW,
    y: Math.random() * viewH,
    r: Math.random() * 2.1 + 0.8,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.025 + 0.01
  }));

  const petals = Array.from({ length: 12 }, () => ({
    x: Math.random() * viewW,
    y: Math.random() * viewH,
    size: Math.random() * 6 + 4.5,
    speedY: Math.random() * 0.55 + 0.28,
    speedX: Math.random() * 0.4 - 0.2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.022,
    alpha: Math.random() * 0.34 + 0.22,
    hue: Math.random() < 0.5 ? "#f43f5e" : "#fb7185"
  }));

  const MAX_CONFETTI = 90;
  let confettiParticles = [];
  let hadConfetti = false;

  function burstParticles(mode = "confetti", count = 45, originX = null, originY = null) {
    const colors = mode === "hearts"
      ? ["#fb7185", "#e11d48", "#fda4af", "#d4a373", "#be123c"]
      : ["#f43f5e", "#d4a373", "#fb7185", "#e6c28b", "#be123c", "#fda4af"];

    const ox = originX !== null ? originX : viewW * (0.25 + Math.random() * 0.5);
    const oy = originY !== null ? originY : viewH * (mode === "hearts" ? 0.58 : 0.38);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 6.8 + 2.4;
      confettiParticles.push({
        x: ox,
        y: oy,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - 3.2,
        size: Math.random() * 7 + 4.5,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.18,
        life: 1,
        decay: Math.random() * 0.011 + 0.008,
        isHeart: mode === "hearts" || Math.random() < 0.25
      });
    }
    if (confettiParticles.length > MAX_CONFETTI) {
      confettiParticles = confettiParticles.slice(-MAX_CONFETTI);
    }
    hadConfetti = true;
  }

  function burstFireworks(mode = "confetti") {
    burstParticles(mode, 40, viewW * 0.3, viewH * 0.38);
    setTimeout(() => burstParticles(mode, 40, viewW * 0.7, viewH * 0.34), 220);
    setTimeout(() => burstParticles(mode, 45, viewW * 0.5, viewH * 0.28), 460);
  }

  const balloonColors = [
    "linear-gradient(145deg, #fff1f2, #fda4af)",
    "linear-gradient(145deg, #fffbeb, #f3d5a5)",
    "linear-gradient(145deg, #ffe4e6, #fb7185)",
    "linear-gradient(145deg, #fff7ed, #fdba74)"
  ];

  function spawnBalloon(index) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "balloon";
    b.setAttribute("aria-label", "Pop birthday balloon");
    b.style.left = `${8 + ((index * 16) % 84)}%`;
    b.style.background = balloonColors[index % balloonColors.length];
    b.style.setProperty("--rise-dur", `${15 + (index % 5) * 2.5}s`);
    b.style.animationDelay = `-${(index * 2.8) % 15}s`;

    b.addEventListener("click", (e) => {
      const rect = b.getBoundingClientRect();
      soundEngine.playBlow();
      burstParticles("confetti", 26, rect.left + rect.width / 2, rect.top + rect.height / 2);
      b.classList.add("is-popped");
      setTimeout(() => {
        b.remove();
        spawnBalloon(index);
      }, 2400);
      e.stopPropagation();
    });

    balloonLayer.appendChild(b);
  }

  for (let i = 0; i < 4; i++) {
    spawnBalloon(i);
  }

  function drawHeart(ctx, x, y, size, color, alpha, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    const s = size * 0.55;
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.4, s * 0.8, 0, s * 1.45);
    ctx.bezierCurveTo(s * 1.4, s * 0.8, s, -s * 0.4, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function animateBackground() {
    ambientCtx.clearRect(0, 0, viewW, viewH);

    // Subtle champagne-gold glints
    sparkles.forEach((s) => {
      s.phase += s.speed;
      const alpha = 0.2 + Math.sin(s.phase) * 0.24 + 0.22;
      ambientCtx.beginPath();
      ambientCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ambientCtx.fillStyle = `rgba(212, 163, 115, ${Math.max(0.06, alpha)})`;
      ambientCtx.fill();
    });

    // Floating rose petals
    petals.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.y * 0.015) * 0.35;
      p.rot += p.rotSpeed;
      if (p.y > viewH + 20) {
        p.y = -20;
        p.x = Math.random() * viewW;
      }
      ambientCtx.save();
      ambientCtx.translate(p.x, p.y);
      ambientCtx.rotate(p.rot);
      ambientCtx.globalAlpha = p.alpha;
      ambientCtx.fillStyle = p.hue;
      ambientCtx.beginPath();
      ambientCtx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
      ambientCtx.fill();
      ambientCtx.restore();
    });

    // Confetti & hearts overlay
    if (confettiParticles.length > 0) {
      confettiCtx.clearRect(0, 0, viewW, viewH);
      confettiParticles = confettiParticles.filter((p) => p.life > 0);

      confettiParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.vx *= 0.99;
        p.rot += p.rotSpeed;
        p.life -= p.decay;

        if (p.isHeart) {
          drawHeart(confettiCtx, p.x, p.y, p.size, p.color, Math.max(0, p.life), p.rot);
        } else {
          confettiCtx.save();
          confettiCtx.translate(p.x, p.y);
          confettiCtx.rotate(p.rot);
          confettiCtx.globalAlpha = Math.max(0, p.life);
          confettiCtx.fillStyle = p.color;
          confettiCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
          confettiCtx.restore();
        }
      });
    } else if (hadConfetti) {
      confettiCtx.clearRect(0, 0, viewW, viewH);
      hadConfetti = false;
    }

    requestAnimationFrame(animateBackground);
  }
  animateBackground();

  // =========================================================================
  // 3. Screen Navigation & Chapter Dots
  // =========================================================================
  const screens = {
    lock: document.getElementById("screen-lock"),
    cake: document.getElementById("screen-cake"),
    question: document.getElementById("screen-question"),
    gift: document.getElementById("screen-gift"),
    finale: document.getElementById("screen-finale")
  };
  const stepOrder = ["lock", "cake", "question", "gift", "finale"];
  const chapterDots = document.querySelectorAll(".chapter-dot");
  const scrollCueBtn = document.getElementById("scroll-cue");

  function updateScrollCue() {
    if (!scrollCueBtn) return;
    if (screens.lock.classList.contains("active")) {
      scrollCueBtn.classList.add("hidden");
      return;
    }
    const remaining = document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
    scrollCueBtn.classList.toggle("hidden", remaining <= 36);
  }
  updateScrollCue();

  function ensureVisible(el) {
    if (!el) return;
    requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom > window.innerHeight - 16) {
        window.scrollBy({
          top: rect.bottom - window.innerHeight + 28,
          behavior: "smooth"
        });
      }
      setTimeout(updateScrollCue, 420);
    });
  }

  if (scrollCueBtn) {
    scrollCueBtn.addEventListener("click", () => {
      window.scrollBy({ top: 260, behavior: "smooth" });
    });
  }
  window.addEventListener("scroll", updateScrollCue, { passive: true });
  window.addEventListener("resize", updateScrollCue, { passive: true });

  function showScreen(name) {
    Object.values(screens).forEach((sec) => sec.classList.remove("active"));
    screens[name].classList.add("active");

    const activeIdx = stepOrder.indexOf(name);
    chapterDots.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === activeIdx);
      dot.classList.toggle("is-done", idx < activeIdx);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(updateScrollCue, 350);
    if (name === "cake") {
      burstParticles("confetti", 30);
    }
  }

  // =========================================================================
  // 4. Screen 1: Secret Code Lock (1113)
  // =========================================================================
  let enteredPin = "";
  const pinDotsContainer = document.getElementById("pin-dots");
  const pinDots = pinDotsContainer.querySelectorAll(".pin-dot");
  const lockFeedback = document.getElementById("lock-feedback");
  const hintText = document.getElementById("hint-text");

  function renderPinDots() {
    pinDots.forEach((dot, idx) => {
      dot.classList.toggle("filled", idx < enteredPin.length);
    });
  }

  function handlePinDigit(digit) {
    if (enteredPin.length >= 4) return;
    soundEngine.playTap();
    lockFeedback.textContent = "";
    enteredPin += digit;
    renderPinDots();

    if (enteredPin.length === 4) {
      if (enteredPin === cfg.secretCode) {
        lockFeedback.style.color = "#be123c";
        lockFeedback.textContent = `Welcome, ${cfg.recipientName} ✨`;
        burstParticles("hearts", 65);
        setTimeout(() => {
          showScreen("cake");
        }, 680);
      } else {
        pinDotsContainer.classList.add("is-error");
        lockFeedback.style.color = "#be123c";
        lockFeedback.textContent = "Not quite — think about our dates";
        setTimeout(() => {
          pinDotsContainer.classList.remove("is-error");
          enteredPin = "";
          renderPinDots();
        }, 550);
      }
    }
  }

  function handleBackspace() {
    if (!enteredPin.length) return;
    soundEngine.playTap();
    enteredPin = enteredPin.slice(0, -1);
    renderPinDots();
  }

  document.querySelectorAll(".key-btn[data-key]").forEach((btn) => {
    btn.addEventListener("click", () => handlePinDigit(btn.dataset.key));
  });
  document.getElementById("backspace-btn").addEventListener("click", handleBackspace);
  document.getElementById("hint-btn").addEventListener("click", () => {
    soundEngine.playTap();
    hintText.classList.toggle("hidden");
  });

  document.addEventListener("keydown", (e) => {
    if (!screens.lock.classList.contains("active")) return;
    if (/^[0-9]$/.test(e.key)) handlePinDigit(e.key);
    if (e.key === "Backspace") handleBackspace();
  });

  // =========================================================================
  // 5. Screen 2: Real Cake 5-Candle Blowout & Animated Cake Cutting
  // =========================================================================
  const candles = document.querySelectorAll(".candle-hotspot");
  const cakeStage = document.getElementById("cake-stage");
  const cakeKnifeOverlay = document.getElementById("cake-knife-overlay");
  const cakeCutSeam = document.getElementById("cake-cut-seam");
  const cutCakeBtn = document.getElementById("cut-cake-btn");
  const candleStatus = document.getElementById("candle-status");
  const cakeWishDone = document.getElementById("cake-wish-done");
  const cakePrompt = document.getElementById("cake-prompt");

  let litCount = candles.length;
  let readyToCut = false;
  let cakeCutDone = false;

  function blowCandle(candle) {
    if (!candle.classList.contains("is-lit")) return;
    candle.classList.remove("is-lit");
    candle.classList.add("is-out");

    const rect = candle.getBoundingClientRect();
    burstParticles("confetti", 12, rect.left + rect.width / 2, rect.top + 12);

    litCount -= 1;

    if (litCount > 1) {
      candleStatus.textContent = `${litCount} candles left — keep going`;
    } else if (litCount === 1) {
      candleStatus.textContent = "Just 1 more candle...";
    } else {
      readyToCut = true;
      candleStatus.textContent = "Now tap the cake or button below to cut a slice!";
      cakePrompt.textContent = "All wishes made — time to cut the cake 🍰";
      cakeKnifeOverlay.classList.remove("hidden");
      cutCakeBtn.classList.remove("hidden");
      cakeStage.classList.add("can-cut");
      burstParticles("confetti", 28);
      ensureVisible(cutCakeBtn);
    }
  }

  function performCakeCut() {
    if (!readyToCut || cakeCutDone) return;
    cakeCutDone = true;
    readyToCut = false;
    cakeStage.classList.remove("can-cut");
    cutCakeBtn.classList.add("hidden");

    cakeKnifeOverlay.classList.add("is-cutting");
    cakeCutSeam.classList.remove("hidden");
    requestAnimationFrame(() => {
      cakeCutSeam.classList.add("is-visible");
    });

    setTimeout(() => {
      cakeStage.classList.add("is-cut");
      burstFireworks("confetti");
      candleStatus.textContent = "Cake is cut! 🍰✨";
      cakePrompt.textContent = `Happy 22nd Birthday, ${cfg.recipientName}!`;
    }, 450);

    setTimeout(() => {
      cakeKnifeOverlay.classList.add("hidden");
      cakeWishDone.classList.remove("hidden");
      ensureVisible(cakeWishDone);
    }, 1000);
  }

  candles.forEach((candle) => {
    candle.addEventListener("click", (e) => {
      e.stopPropagation();
      blowCandle(candle);
    });
  });

  cakeStage.addEventListener("click", () => {
    if (readyToCut && !cakeCutDone) performCakeCut();
  });
  cutCakeBtn.addEventListener("click", performCakeCut);

  function resetCakeStage() {
    litCount = candles.length;
    readyToCut = false;
    cakeCutDone = false;
    candles.forEach((c) => {
      c.classList.remove("is-out");
      c.classList.add("is-lit");
    });
    cakeStage.classList.remove("can-cut", "is-cut");
    cakeKnifeOverlay.classList.add("hidden");
    cakeKnifeOverlay.classList.remove("is-cutting");
    cakeCutSeam.classList.add("hidden");
    cakeCutSeam.classList.remove("is-visible");
    cutCakeBtn.classList.add("hidden");
    candleStatus.textContent = "5 candles glowing — tap the flames";
    cakePrompt.textContent = "Close your eyes, make a wish, and tap each candle";
    cakeWishDone.classList.add("hidden");
  }

  document.getElementById("to-question-btn").addEventListener("click", () => {
    showScreen("question");
  });

  // =========================================================================
  // 6. Screen 3: Cute "Yes / No" Escaping Button Activity
  // =========================================================================
  const choiceArena = document.getElementById("choice-arena");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const noTease = document.getElementById("no-tease");
  const yesCelebration = document.getElementById("yes-celebration");

  const teaseLines = [
    "Hey, wrong button",
    `Nice try, ${cfg.recipientName}`,
    "That one doesn't work",
    "Nope, not an option",
    "You already know the real answer"
  ];
  let noAttempts = 0;

  function moveNoButton(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    soundEngine.playTap();

    const arenaRect = choiceArena.getBoundingClientRect();
    const yesRect = btnYes.getBoundingClientRect();
    const noRect = btnNo.getBoundingClientRect();

    btnNo.classList.add("is-escaping");

    const pad = 10;
    const maxX = Math.max(pad, arenaRect.width - noRect.width - pad);
    const maxY = Math.max(pad, arenaRect.height - noRect.height - pad);

    let nextX = pad;
    let nextY = pad;

    for (let attempt = 0; attempt < 15; attempt++) {
      const candidateX = pad + Math.random() * (maxX - pad);
      const candidateY = pad + Math.random() * (maxY - pad);

      const absX = arenaRect.left + candidateX;
      const absY = arenaRect.top + candidateY;
      const overlapsYes =
        absX < yesRect.right + 12 &&
        absX + noRect.width > yesRect.left - 12 &&
        absY < yesRect.bottom + 10 &&
        absY + noRect.height > yesRect.top - 10;

      if (!overlapsYes) {
        nextX = candidateX;
        nextY = candidateY;
        break;
      }
    }

    btnNo.style.left = `${nextX}px`;
    btnNo.style.top = `${nextY}px`;

    noTease.textContent = teaseLines[noAttempts % teaseLines.length];
    noAttempts += 1;

    const yesScale = Math.min(1 + noAttempts * 0.05, 1.24);
    btnYes.style.transform = `scale(${yesScale})`;
  }

  btnNo.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") moveNoButton(e);
  });
  btnNo.addEventListener("touchstart", moveNoButton, { passive: false });
  btnNo.addEventListener("click", moveNoButton);

  btnYes.addEventListener("click", () => {
    soundEngine.playCelebrate();
    burstFireworks("hearts");
    noTease.textContent = "";
    btnNo.classList.add("hidden");
    btnYes.style.transform = "scale(1.06)";
    btnYes.disabled = true;
    yesCelebration.classList.remove("hidden");
    ensureVisible(yesCelebration);
  });

  document.getElementById("to-gift-btn").addEventListener("click", () => {
    soundEngine.playTap();
    showScreen("gift");
  });

  // =========================================================================
  // 7. Screen 4: Velvet Gift Box -> Bouquet -> Animated Letter -> Coupon
  // =========================================================================
  const giftBoxStage = document.getElementById("gift-box-stage");
  const giftBoxBtn = document.getElementById("gift-box-btn");
  const giftTapPrompt = document.getElementById("gift-tap-prompt");
  const bouquetStage = document.getElementById("bouquet-stage");
  const openLetterBtn = document.getElementById("open-letter-btn");
  const letterStage = document.getElementById("letter-stage");
  const letterBody = document.getElementById("letter-body");
  const letterSignature = document.getElementById("letter-signature");
  const revealAllBtn = document.getElementById("reveal-all-btn");
  const scratchSection = document.getElementById("scratch-section");
  const finalActions = document.getElementById("final-actions");

  let giftTapsRemaining = 3;
  let giftOpened = false;

  giftBoxBtn.addEventListener("click", () => {
    if (giftOpened) return;
    soundEngine.playTap();
    giftTapsRemaining -= 1;

    const rect = giftBoxBtn.getBoundingClientRect();
    burstParticles("confetti", 24, rect.left + rect.width / 2, rect.top + rect.height / 2);

    giftBoxBtn.classList.remove("is-tapped");
    void giftBoxBtn.offsetWidth;
    giftBoxBtn.classList.add("is-tapped");

    if (giftTapsRemaining === 2) {
      giftTapPrompt.textContent = "Almost open — 2 more taps";
    } else if (giftTapsRemaining === 1) {
      giftTapPrompt.textContent = "One last tap!";
    } else {
      giftOpened = true;
      giftTapPrompt.textContent = "Opening...";
      giftBoxBtn.classList.add("is-opening");
      soundEngine.playCelebrate();
      burstFireworks("hearts");

      setTimeout(() => {
        giftBoxStage.classList.add("hidden");
        bouquetStage.classList.remove("hidden");
      }, 600);
    }
  });

  let revealTimers = [];
  let letterFinished = false;

  function buildLetterParagraphs() {
    letterBody.innerHTML = "";
    cfg.letterParagraphs.forEach((text) => {
      const p = document.createElement("p");
      p.className = "letter-line";
      p.textContent = text;
      letterBody.appendChild(p);
    });
  }

  function finishLetterReveal() {
    if (letterFinished) return;
    letterFinished = true;
    revealTimers.forEach((id) => clearTimeout(id));
    revealTimers = [];

    letterBody.querySelectorAll(".letter-line").forEach((p) => {
      p.classList.add("is-visible");
    });
    revealAllBtn.classList.add("hidden");
    letterSignature.classList.remove("hidden");

    setTimeout(() => {
      scratchSection.classList.remove("hidden");
      finalActions.classList.remove("hidden");
      initScratchCard();
      updateScrollCue();
    }, 550);
  }

  function startLetterAnimation() {
    buildLetterParagraphs();
    letterFinished = false;
    revealAllBtn.classList.remove("hidden");
    letterSignature.classList.add("hidden");
    scratchSection.classList.add("hidden");
    finalActions.classList.add("hidden");

    const lines = letterBody.querySelectorAll(".letter-line");
    let delay = 200;
    lines.forEach((p, idx) => {
      const currentDelay = delay;
      const timer = window.setTimeout(() => {
        p.classList.add("is-visible");
        updateScrollCue();
        if (idx === lines.length - 1) {
          setTimeout(finishLetterReveal, 550);
        }
      }, currentDelay);
      revealTimers.push(timer);

      // Faster pacing for short greetings, gentle breathing room for longer paragraphs
      const len = p.textContent.length;
      delay += len < 60 ? 520 : 920;
    });
  }

  openLetterBtn.addEventListener("click", () => {
    if (openLetterBtn.classList.contains("is-opening")) return;
    soundEngine.playBlow();
    openLetterBtn.classList.add("is-opening");

    const rect = openLetterBtn.getBoundingClientRect();
    burstParticles("hearts", 24, rect.left + rect.width / 2, rect.top + rect.height / 2);

    setTimeout(() => {
      bouquetStage.classList.add("hidden");
      letterStage.classList.remove("hidden");
      startLetterAnimation();
    }, 780);
  });

  revealAllBtn.addEventListener("click", () => {
    soundEngine.playTap();
    finishLetterReveal();
  });

  // =========================================================================
  // 8. Champagne Rose-Gold Scratch-Off Coupon
  // =========================================================================
  let scratchInitialized = false;

  function initScratchCard() {
    if (scratchInitialized) return;
    scratchInitialized = true;

    const canvas = document.getElementById("scratch-canvas");
    const sCtx = canvas.getContext("2d");
    const w = Math.max(260, canvas.clientWidth || canvas.width);
    const h = Math.max(210, canvas.clientHeight || canvas.height);
    canvas.width = w;
    canvas.height = h;

    const grad = sCtx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#f9bec7");
    grad.addColorStop(0.5, "#f3d5a5");
    grad.addColorStop(1, "#f7a1b5");

    sCtx.globalCompositeOperation = "source-over";
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, w, h);

    sCtx.fillStyle = "#5b112c";
    sCtx.font = "600 14px 'Poppins', sans-serif";
    sCtx.textAlign = "center";
    sCtx.textBaseline = "middle";
    sCtx.fillText("Scratch to reveal ✨", w / 2, h / 2);

    let isDrawing = false;
    let cleared = false;

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * w,
        y: ((clientY - rect.top) / rect.height) * h
      };
    }

    function scratchAt(pos) {
      if (cleared) return;
      sCtx.globalCompositeOperation = "destination-out";
      sCtx.beginPath();
      sCtx.arc(pos.x, pos.y, 20, 0, Math.PI * 2);
      sCtx.fill();
    }

    function checkScratchCompletion() {
      if (cleared) return;
      const data = sCtx.getImageData(0, 0, w, h).data;
      let transparentPixels = 0;
      const step = 16;
      for (let i = 3; i < data.length; i += 4 * step) {
        if (data[i] < 128) transparentPixels += 1;
      }
      const totalSampled = data.length / (4 * step);
      if (transparentPixels / totalSampled > 0.4) {
        cleared = true;
        canvas.classList.add("is-cleared");
        document.getElementById("voucher-valid").classList.remove("hidden");
        soundEngine.playCelebrate();
        burstFireworks("hearts");
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      isDrawing = true;
      scratchAt(getPos(e));
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!isDrawing) return;
      scratchAt(getPos(e));
    });
    window.addEventListener("pointerup", () => {
      if (!isDrawing) return;
      isDrawing = false;
      checkScratchCompletion();
    });
  }

  // =========================================================================
  // 9. Kitty Door Finale & Replay Actions
  // =========================================================================
  function replayExperience() {
    soundEngine.playTap();
    enteredPin = "";
    renderPinDots();
    lockFeedback.textContent = "";
    hintText.classList.add("hidden");

    resetCakeStage();

    noAttempts = 0;
    noTease.textContent = "";
    btnNo.classList.remove("hidden", "is-escaping");
    btnNo.style.left = "";
    btnNo.style.top = "";
    btnYes.disabled = false;
    btnYes.style.transform = "";
    yesCelebration.classList.add("hidden");

    giftTapsRemaining = 3;
    giftOpened = false;
    giftTapPrompt.textContent = "Tap the box to unwrap (3 taps left)";
    giftBoxBtn.classList.remove("is-opening", "is-tapped");
    giftBoxStage.classList.remove("hidden");
    bouquetStage.classList.add("hidden");
    openLetterBtn.classList.remove("is-opening");
    letterStage.classList.add("hidden");
    revealTimers.forEach((id) => clearTimeout(id));
    revealTimers = [];
    scratchInitialized = false;
    document.getElementById("scratch-canvas").classList.remove("is-cleared");
    document.getElementById("voucher-valid").classList.add("hidden");

    showScreen("lock");
  }

  document.getElementById("to-finale-btn").addEventListener("click", () => {
    showScreen("finale");
    setTimeout(() => {
      if (screens.finale.classList.contains("active")) {
        burstFireworks("hearts");
      }
    }, 2000);
  });

  document.getElementById("replay-btn").addEventListener("click", replayExperience);
  document.getElementById("finale-replay-btn").addEventListener("click", replayExperience);
})();
