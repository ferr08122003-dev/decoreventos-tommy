/* ==========================================================================
   Decoreventos Tommy — Lógica interactiva (WhatsApp + Reseñas + Confeti)
   ========================================================================== */

// Configuración central: cambia aquí tu número de WhatsApp (código de país + número)
const SITE_CONFIG = {
  businessName: "Decoreventos Tommy",
  whatsappNumber: "526692392771", // México (+52 669 239 2771)
  storageKey: "decoreventos_tommy_reviews_v2",
  defaultGreeting: "¡Hola Decoreventos Tommy! Me gustaría cotizar un arco o guirnalda de globos para mi fiesta. ¿Tienen disponibilidad?"
};

const STAR_LABELS = {
  1: "Podemos mejorar",
  2: "Regular",
  3: "¡Muy bien!",
  4: "¡Excelente!",
  5: "¡Mágico e inolvidable!"
};

const AVATAR_COLORS = ["#E62268", "#009E95", "#F46322", "#3D2B63", "#D98A00", "#1A9E4C"];

const INITIAL_REVIEWS = [
  {
    id: "r1",
    name: "María Fernanda López",
    event: "Cumpleaños",
    rating: 5,
    comment: "¡Superaron todas mis expectativas! El arco de globos en tonos coral, turquesa y dorado quedó espectacular en las fotos y llegaron puntuales a montar todo.",
    date: "Hace 1 semana",
    color: "#E62268"
  },
  {
    id: "r2",
    name: "Carlos Mendoza",
    event: "Infantil",
    rating: 5,
    comment: "Pedimos una guirnalda de globos orgánica para el cumple de mi hijo. Los colores resaltaban muchísimo y todos los papás nos pidieron su contacto.",
    date: "Hace 2 semanas",
    color: "#009E95"
  },
  {
    id: "r3",
    name: "Sofía Ramírez",
    event: "Baby Shower",
    rating: 5,
    comment: "Qué trato tan amable desde el primer mensaje por WhatsApp. Nos ayudaron a elegir la paleta perfecta y el arco de globos se robó todas las miradas.",
    date: "Hace 3 semanas",
    color: "#F46322"
  },
  {
    id: "r4",
    name: "Diego Herrera",
    event: "Boda / XV",
    rating: 5,
    comment: "Decoraron los XV años de mi hermana con una guirnalda de globos increíble con tonos metálicos. Se notó muchísimo el cuidado en cada detalle.",
    date: "Hace 1 mes",
    color: "#3D2B63"
  },
  {
    id: "r5",
    name: "Valeria Torres",
    event: "Cumpleaños",
    rating: 4,
    comment: "Todo quedó hermoso y súper llamativo. La combinación de tamaños en los globos se veía de revista y la comunicación fue rapidísima. Sin duda volvemos a cotizar.",
    date: "Hace 1 mes",
    color: "#D98A00"
  },
  {
    id: "r6",
    name: "Andrea Sánchez",
    event: "Infantil",
    rating: 5,
    comment: "La entrada de la fiesta de mi niña quedó espectacular con el arco de globos orgánico. Duraron intactos todo el evento y lucieron hermosos en cada foto.",
    date: "Hace 2 meses",
    color: "#1A9E4C"
  }
];

function buildWhatsAppUrl(message) {
  const cleanPhone = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "DT";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function loadReviews() {
  try {
    const raw = localStorage.getItem(SITE_CONFIG.storageKey);
    if (!raw) return [...INITIAL_REVIEWS];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) return [...INITIAL_REVIEWS];
    return parsed;
  } catch {
    return [...INITIAL_REVIEWS];
  }
}

function saveReviews(list) {
  try {
    localStorage.setItem(SITE_CONFIG.storageKey, JSON.stringify(list));
  } catch {
    // Si el almacenamiento local no está disponible, se mantiene en memoria.
  }
}

function renderStars(count) {
  const n = Math.max(1, Math.min(5, Math.round(count)));
  return "★".repeat(n) + "☆".repeat(5 - n);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3800);
}

function launchConfetti() {
  const layer = document.getElementById("confettiLayer");
  if (!layer) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  const colors = ["#E62268", "#FFB703", "#00C2B8", "#FF6B2B", "#FFFFFF", "#25D366"];
  for (let i = 0; i < 42; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.animationDuration = `${2.2 + Math.random() * 1.6}s`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 4200);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Conectar todos los enlaces de WhatsApp
  document.querySelectorAll("[data-wa-msg]").forEach((el) => {
    const msg = el.getAttribute("data-wa-msg") || SITE_CONFIG.defaultGreeting;
    el.setAttribute("href", buildWhatsAppUrl(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  // 2. Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Sistema de reseñas
  let reviews = loadReviews();
  let activeFilter = "Todos";
  let selectedRating = 5;

  const reviewsGrid = document.getElementById("reviewsGrid");
  const avgScoreEl = document.getElementById("avgScore");
  const avgStarsEl = document.getElementById("avgStars");
  const reviewCountEl = document.getElementById("reviewCount");
  const heroRatingEl = document.getElementById("heroRatingSummary");

  function updateSummary() {
    const total = reviews.length;
    const avg = total
      ? reviews.reduce((acc, r) => acc + Number(r.rating || 5), 0) / total
      : 5;
    const formatted = avg.toFixed(1);
    if (avgScoreEl) avgScoreEl.textContent = formatted;
    if (avgStarsEl) avgStarsEl.textContent = renderStars(avg);
    if (reviewCountEl) {
      reviewCountEl.textContent = `Basado en ${total} ${total === 1 ? "reseña" : "reseñas"} de clientes`;
    }
    if (heroRatingEl) {
      heroRatingEl.textContent = `${formatted}/5 · ${total} reseñas felices`;
    }
  }

  function renderReviews(highlightId = null) {
    if (!reviewsGrid) return;
    const filtered = activeFilter === "Todos"
      ? reviews
      : reviews.filter((r) => r.event === activeFilter);

    if (!filtered.length) {
      reviewsGrid.innerHTML = `
        <div class="review-card" style="grid-column: 1 / -1; text-align: center; padding: 36px;">
          <p class="review-text">Aún no hay reseñas en la categoría <strong>${escapeHtml(activeFilter)}</strong>. ¡Sé la primera persona en compartir tu experiencia!</p>
        </div>
      `;
      return;
    }

    reviewsGrid.innerHTML = filtered.map((r) => {
      const isNew = highlightId && r.id === highlightId ? " is-new" : "";
      const avatarBg = r.color || "#E62268";
      return `
        <article class="review-card${isNew}">
          <div class="review-top">
            <div class="review-stars" aria-label="${escapeHtml(r.rating)} de 5 estrellas">${renderStars(r.rating)}</div>
            <span class="review-event">${escapeHtml(r.event)}</span>
          </div>
          <p class="review-text">"${escapeHtml(r.comment)}"</p>
          <div class="review-author">
            <div class="avatar" style="background-color: ${escapeHtml(avatarBg)}">${escapeHtml(getInitials(r.name))}</div>
            <div class="author-info">
              <strong>${escapeHtml(r.name)}</strong>
              <span>${escapeHtml(r.date || "Reciente")}</span>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.getAttribute("data-filter") || "Todos";
      renderReviews();
    });
  });

  updateSummary();
  renderReviews();

  // 4. Modal para dejar reseñas
  const modal = document.getElementById("reviewModal");
  const modalClose = document.getElementById("modalClose");
  const reviewForm = document.getElementById("reviewForm");
  const formError = document.getElementById("formError");
  const starButtons = Array.from(document.querySelectorAll(".star-btn"));
  const starLabel = document.getElementById("starLabel");
  const reviewerName = document.getElementById("reviewerName");
  const reviewEvent = document.getElementById("reviewEvent");
  const reviewComment = document.getElementById("reviewComment");
  const shareWaReviewBtn = document.getElementById("shareWaReviewBtn");

  function setStars(val) {
    selectedRating = val;
    starButtons.forEach((btn) => {
      const n = Number(btn.getAttribute("data-star"));
      btn.classList.toggle("active", n <= val);
      btn.setAttribute("aria-checked", String(n === val));
    });
    if (starLabel) starLabel.textContent = STAR_LABELS[val] || "";
  }

  function openModal() {
    if (!modal) return;
    if (mobileMenu && mobileMenu.classList.contains("open")) {
      mobileMenu.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }
    formError?.classList.remove("show");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => reviewerName?.focus(), 80);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-review]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal();
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) {
      closeModal();
    }
  });

  starButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setStars(Number(btn.getAttribute("data-star")));
    });
  });
  setStars(5);

  if (shareWaReviewBtn) {
    shareWaReviewBtn.addEventListener("click", () => {
      const name = reviewerName?.value.trim() || "Cliente";
      const event = reviewEvent?.value || "Mi fiesta";
      const comment = reviewComment?.value.trim() || "¡Me encantó la decoración!";
      const msg = `¡Hola ${SITE_CONFIG.businessName}! Les dejo mi reseña (${selectedRating}/5 estrellas) sobre ${event}: "${comment}" — ${name}`;
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    });
  }

  reviewForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = reviewerName?.value.trim() || "";
    const event = reviewEvent?.value || "Cumpleaños";
    const comment = reviewComment?.value.trim() || "";

    if (name.length < 2) {
      if (formError) {
        formError.textContent = "Por favor escribe tu nombre (al menos 2 caracteres).";
        formError.classList.add("show");
      }
      reviewerName?.focus();
      return;
    }

    if (comment.length < 10) {
      if (formError) {
        formError.textContent = "Cuéntanos un poquito más sobre tu experiencia (mínimo 10 caracteres).";
        formError.classList.add("show");
      }
      reviewComment?.focus();
      return;
    }

    formError?.classList.remove("show");

    const newReview = {
      id: `user_${Date.now()}`,
      name,
      event,
      rating: selectedRating,
      comment,
      date: "Ahora mismo",
      color: AVATAR_COLORS[reviews.length % AVATAR_COLORS.length]
    };

    reviews = [newReview, ...reviews];
    saveReviews(reviews);

    activeFilter = "Todos";
    document.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("active", p.getAttribute("data-filter") === "Todos");
    });

    updateSummary();
    renderReviews(newReview.id);
    reviewForm.reset();
    setStars(5);
    closeModal();
    launchConfetti();
    showToast("¡Gracias por tu reseña! Ya aparece en la galería.");

    document.getElementById("resenas")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // 5. Diseñador IA de Arcos y Guirnaldas (Generador visual instantáneo)
  const aiForm = document.getElementById("aiDesignerForm");
  const aiPromptInput = document.getElementById("aiPrompt");
  const aiStyleSelect = document.getElementById("aiStyle");
  const aiSizeSelect = document.getElementById("aiSize");
  const aiBannerInput = document.getElementById("aiBannerText");
  const aiStarsCheck = document.getElementById("aiStars");
  const aiHeartsCheck = document.getElementById("aiHearts");
  const aiMetallicCheck = document.getElementById("aiMetallic");
  const aiShuffleBtn = document.getElementById("aiShuffleBtn");
  const aiPreviewSvg = document.getElementById("aiPreviewSvg");
  const aiSwatchesEl = document.getElementById("aiPaletteSwatches");
  const aiCustomColor = document.getElementById("aiCustomColor");
  const aiSummaryEl = document.getElementById("aiDesignSummary");
  const aiWhatsappBtn = document.getElementById("aiWhatsappBtn");
  const aiDownloadBtn = document.getElementById("aiDownloadBtn");
  const aiCopyPromptBtn = document.getElementById("aiCopyPromptBtn");

  if (aiPreviewSvg && aiForm) {
    const COLOR_DICT = [
      { keys: ["azul marino", "marino"], name: "Azul marino", hex: "#1B3168" },
      { keys: ["azul rey", "rey"], name: "Azul rey", hex: "#1D4ED8" },
      { keys: ["azul cielo", "celeste"], name: "Azul cielo", hex: "#67C8FF" },
      { keys: ["azul pastel"], name: "Azul pastel", hex: "#A8DCFA" },
      { keys: ["azul"], name: "Azul", hex: "#2A7AE4" },
      { keys: ["turquesa", "aqua", "aguamarina"], name: "Turquesa", hex: "#00C2B8" },
      { keys: ["menta"], name: "Menta", hex: "#7CE0C3" },
      { keys: ["verde salvia", "salvia"], name: "Verde salvia", hex: "#8FA98F" },
      { keys: ["verde esmeralda", "esmeralda"], name: "Esmeralda", hex: "#0F9D78" },
      { keys: ["verde limón", "verde limon", "lima"], name: "Verde lima", hex: "#84CC16" },
      { keys: ["verde"], name: "Verde", hex: "#26A65B" },
      { keys: ["rosa pastel", "rosa bebé", "rosa bebe"], name: "Rosa pastel", hex: "#F9B4CC" },
      { keys: ["rosa palo", "palo de rosa"], name: "Rosa palo", hex: "#D69AA6" },
      { keys: ["fiusha", "fucsia", "magenta"], name: "Magenta", hex: "#E62268" },
      { keys: ["rosa"], name: "Rosa", hex: "#FF6EA1" },
      { keys: ["coral"], name: "Coral", hex: "#FF5E6C" },
      { keys: ["vino", "borgoña", "borgona", "guinda"], name: "Vino", hex: "#7F1D3A" },
      { keys: ["rojo"], name: "Rojo", hex: "#E63946" },
      { keys: ["durazno", "melocotón", "melocoton"], name: "Durazno", hex: "#FFB085" },
      { keys: ["naranja", "mandarina"], name: "Naranja", hex: "#FF6B2B" },
      { keys: ["mostaza"], name: "Mostaza", hex: "#D99B26" },
      { keys: ["amarillo"], name: "Amarillo", hex: "#FFC832" },
      { keys: ["champaña", "champana", "champagne"], name: "Champaña", hex: "#EAD6B8" },
      { keys: ["oro rosa", "rose gold"], name: "Oro rosa", hex: "#E0A39A", metal: true },
      { keys: ["dorado", "oro"], name: "Dorado", hex: "#E6B422", metal: true },
      { keys: ["plateado", "plata"], name: "Plata", hex: "#C8CFD8", metal: true },
      { keys: ["morado", "violeta", "púrpura", "purpura"], name: "Morado", hex: "#8B3DFF" },
      { keys: ["lila", "lavanda"], name: "Lila", hex: "#C5A3FF" },
      { keys: ["terracota"], name: "Terracota", hex: "#C96A4B" },
      { keys: ["café", "cafe", "chocolate", "nude"], name: "Café nude", hex: "#A8846B" },
      { keys: ["beige", "crema", "marfil"], name: "Crema", hex: "#F4E7D3" },
      { keys: ["blanco"], name: "Blanco", hex: "#FAFAFA" },
      { keys: ["negro"], name: "Negro", hex: "#26232D" },
      { keys: ["gris"], name: "Gris", hex: "#9CA3AF" }
    ];

    const THEME_PRESETS = {
      tropical: [
        { name: "Coral", hex: "#FF5E6C" },
        { name: "Turquesa", hex: "#00C2B8" },
        { name: "Amarillo", hex: "#FFC832" },
        { name: "Dorado", hex: "#E6B422", metal: true }
      ],
      arcoiris: [
        { name: "Rojo", hex: "#E63946" },
        { name: "Naranja", hex: "#FF6B2B" },
        { name: "Amarillo", hex: "#FFC832" },
        { name: "Turquesa", hex: "#00C2B8" },
        { name: "Morado", hex: "#8B3DFF" }
      ],
      pastel: [
        { name: "Rosa pastel", hex: "#F9B4CC" },
        { name: "Lila", hex: "#C5A3FF" },
        { name: "Menta", hex: "#7CE0C3" },
        { name: "Amarillo", hex: "#FFE48F" }
      ],
      elegante: [
        { name: "Blanco", hex: "#FAFAFA" },
        { name: "Champaña", hex: "#EAD6B8" },
        { name: "Dorado", hex: "#E6B422", metal: true }
      ],
      neon: [
        { name: "Magenta", hex: "#FF1E8E" },
        { name: "Turquesa", hex: "#00E5D4" },
        { name: "Verde lima", hex: "#A3FF12" },
        { name: "Amarillo", hex: "#FFE600" }
      ],
      default: [
        { name: "Magenta", hex: "#E62268" },
        { name: "Turquesa", hex: "#00C2B8" },
        { name: "Amarillo", hex: "#FFC832" },
        { name: "Dorado", hex: "#E6B422", metal: true }
      ]
    };

    const EVENT_WORDS = [
      { keys: ["baby shower", "babyshower"], label: "Baby Shower" },
      { keys: ["bautizo"], label: "Bautizo" },
      { keys: ["xv", "quince"], label: "XV años" },
      { keys: ["boda", "matrimonio"], label: "Boda" },
      { keys: ["graduación", "graduacion", "grado"], label: "Graduación" },
      { keys: ["aniversario"], label: "Aniversario" },
      { keys: ["infantil", "niño", "nino", "niña", "nina"], label: "Fiesta infantil" },
      { keys: ["cumple", "cumpleaños", "cumpleanos"], label: "Cumpleaños" }
    ];

    const STYLE_LABELS = {
      arco: "Arco orgánico",
      guirnalda: "Guirnalda lateral",
      mampara: "Arco con mampara"
    };

    const SIZE_LABELS = {
      chico: "Delicado",
      mediano: "Clásico",
      grande: "Extra lleno (XL)"
    };

    let currentDesign = {
      prompt: "Cumpleaños tropical coral, turquesa y amarillo con estrellas",
      palette: [...THEME_PRESETS.tropical],
      style: "mampara",
      size: "mediano",
      event: "Cumpleaños",
      bannerText: "¡A celebrar!",
      stars: true,
      hearts: false,
      metallic: true,
      seed: 1042
    };

    function mulberry32(a) {
      return function () {
        let t = (a += 0x6D2B79F5);
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function hexToRgb(hex) {
      const clean = hex.replace("#", "");
      const num = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
      return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    }

    function rgbToHex(r, g, b) {
      const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
      return "#" + [clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, "0")).join("");
    }

    function mixHex(hex, targetHex, ratio) {
      const a = hexToRgb(hex);
      const b = hexToRgb(targetHex);
      return rgbToHex(
        a.r + (b.r - a.r) * ratio,
        a.g + (b.g - a.g) * ratio,
        a.b + (b.b - a.b) * ratio
      );
    }

    function isLightColor(hex) {
      const { r, g, b } = hexToRgb(hex);
      return (0.299 * r + 0.587 * g + 0.114 * b) > 168;
    }

    function parsePrompt(rawText) {
      const text = rawText.toLowerCase();
      const found = [];
      let working = text;

      COLOR_DICT.forEach((entry) => {
        for (const key of entry.keys) {
          const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const rx = new RegExp(`(^|[^a-záéíóúüñ])(${escaped})(?=[^a-záéíóúüñ]|$)`, "i");
          if (rx.test(working)) {
            if (!found.some((c) => c.hex === entry.hex)) {
              found.push({ name: entry.name, hex: entry.hex, metal: Boolean(entry.metal) });
            }
            working = working.replace(rx, "$1 ");
            break;
          }
        }
      });

      let palette = found.slice(0, 6);
      if (!palette.length) {
        if (/arco[ií]ris/.test(text)) palette = [...THEME_PRESETS.arcoiris];
        else if (/pastel|tierno|suave/.test(text)) palette = [...THEME_PRESETS.pastel];
        else if (/ne[oó]n|vibrante|fluo/.test(text)) palette = [...THEME_PRESETS.neon];
        else if (/tropical|playa|verano/.test(text)) palette = [...THEME_PRESETS.tropical];
        else if (/elegante|cl[aá]sic|boda|xv/.test(text)) palette = [...THEME_PRESETS.elegante];
        else palette = [...THEME_PRESETS.default];
      }

      let detectedEvent = "";
      for (const ev of EVENT_WORDS) {
        if (ev.keys.some((k) => text.includes(k))) {
          detectedEvent = ev.label;
          break;
        }
      }

      let detectedStyle = null;
      if (/mampara|fondo|tablero/.test(text)) detectedStyle = "mampara";
      else if (/guirnalda|lateral|esquina/.test(text)) detectedStyle = "guirnalda";
      else if (/arco/.test(text)) detectedStyle = "arco";

      let detectedSize = null;
      if (/\b(xl|grande|enorme|lleno|gigante)\b/.test(text)) detectedSize = "grande";
      else if (/\b(chico|pequeño|pequeno|delicado|sencillo)\b/.test(text)) detectedSize = "chico";

      const quoted = rawText.match(/["“”'‘’]([^"“”'‘’]{2,24})["“”'‘’]/);
      const starsDetected = /estrell/.test(text) ? true : null;
      const heartsDetected = /coraz/.test(text) ? true : null;
      const metalDetected = /met[aá]lic|cromo|dorado|oro|plata|champ/.test(text) ? true : null;

      return {
        palette,
        event: detectedEvent || "Celebración",
        style: detectedStyle,
        size: detectedSize,
        bannerText: quoted ? quoted[1].trim() : "",
        stars: starsDetected,
        hearts: heartsDetected,
        metallic: metalDetected
      };
    }

    function buildStarPath(cx, cy, outerR, innerR) {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI / 5) * i - Math.PI / 2;
        const r = i % 2 === 0 ? outerR : innerR;
        pts.push(`${(cx + Math.cos(angle) * r).toFixed(1)},${(cy + Math.sin(angle) * r).toFixed(1)}`);
      }
      return `M${pts.join(" L")} Z`;
    }

    function buildHeartPath(cx, cy, size) {
      const s = size;
      return `M ${cx} ${cy + s * 0.72}
              C ${cx - s * 1.15} ${cy + s * 0.05}, ${cx - s * 0.95} ${cy - s * 0.88}, ${cx} ${cy - s * 0.28}
              C ${cx + s * 0.95} ${cy - s * 0.88}, ${cx + s * 1.15} ${cy + s * 0.05}, ${cx} ${cy + s * 0.72} Z`;
    }

    function getArchPoint(style, t) {
      if (style === "guirnalda") {
        // Curva orgánica en L desde abajo-izquierda hacia arriba-derecha
        const p0 = { x: 145, y: 492 };
        const p1 = { x: 120, y: 125 };
        const p2 = { x: 400, y: 92 };
        const p3 = { x: 670, y: 165 };
        const u = 1 - t;
        return {
          x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
          y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y
        };
      }
      if (style === "mampara") {
        // Guirnalda asimétrica envolviendo la mampara arqueada
        const p0 = { x: 245, y: 155 };
        const p1 = { x: 420, y: 65 };
        const p2 = { x: 615, y: 190 };
        const p3 = { x: 590, y: 492 };
        const u = 1 - t;
        return {
          x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
          y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y
        };
      }
      // Arco orgánico completo clásico
      const angle = Math.PI - t * Math.PI;
      return {
        x: 400 + Math.cos(angle) * 238,
        y: 486 - Math.sin(angle) * 338
      };
    }

    function renderDesign() {
      const rand = mulberry32(currentDesign.seed);
      const palette = currentDesign.palette.length ? currentDesign.palette : [...THEME_PRESETS.default];
      const baseColor = palette[0].hex;
      const accentColor = palette[1]?.hex || palette[0].hex;
      const bgTop = mixHex(baseColor, "#FFFDF7", 0.9);
      const bgBot = mixHex(accentColor, "#FFF5E6", 0.87);
      const boardTint = mixHex(palette[palette.length - 1].hex, "#FFFDF7", 0.72);
      const boardStroke = mixHex(baseColor, "#FFFFFF", 0.55);

      const defs = [];
      defs.push(`
        <linearGradient id="studioBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bgTop}" />
          <stop offset="100%" stop-color="${bgBot}" />
        </linearGradient>
        <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(30,21,51,0.16)" />
          <stop offset="100%" stop-color="rgba(30,21,51,0)" />
        </radialGradient>
        <linearGradient id="boardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${mixHex(boardTint, "#FFFFFF", 0.35)}" />
          <stop offset="100%" stop-color="${mixHex(boardTint, accentColor, 0.14)}" />
        </linearGradient>
        <linearGradient id="foilGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF2A8" />
          <stop offset="40%" stop-color="#F0BE2B" />
          <stop offset="78%" stop-color="#B9820B" />
          <stop offset="100%" stop-color="#FFE478" />
        </linearGradient>
      `);

      palette.forEach((c, idx) => {
        const hi = c.metal || currentDesign.metallic ? mixHex(c.hex, "#FFFFFF", 0.72) : mixHex(c.hex, "#FFFFFF", 0.5);
        const mid = c.hex;
        const sh = mixHex(c.hex, "#1A122B", c.hex.toLowerCase() === "#fafafa" ? 0.18 : 0.34);
        defs.push(`
          <radialGradient id="balGrad${idx}" cx="33%" cy="28%" r="72%">
            <stop offset="0%" stop-color="${hi}" />
            <stop offset="42%" stop-color="${mid}" />
            <stop offset="100%" stop-color="${sh}" />
          </radialGradient>
        `);
      });

      const countMap = { chico: 38, mediano: 58, grande: 82 };
      const spreadMap = { chico: 28, mediano: 40, grande: 52 };
      const totalBalloons = countMap[currentDesign.size] || 58;
      const spread = spreadMap[currentDesign.size] || 40;

      // Generar globos orgánicos agrupados en tres capas (grandes atrás, medianos en medio, chicos al frente)
      const balloons = [];
      for (let i = 0; i < totalBalloons; i++) {
        const t = Math.max(0, Math.min(1, i / (totalBalloons - 1) + (rand() - 0.5) * 0.04));
        const pt = getArchPoint(currentDesign.style, t);
        const angle = rand() * Math.PI * 2;
        const dist = rand() * spread;
        const sizeRoll = rand();
        const r = sizeRoll < 0.34 ? 29 + rand() * 14 : sizeRoll < 0.74 ? 20 + rand() * 10 : 11 + rand() * 8;
        const colorIdx = Math.floor(rand() * palette.length);
        const c = palette[colorIdx];
        const isGlossyMetal = Boolean(c.metal || (currentDesign.metallic && rand() < 0.24));
        balloons.push({
          x: pt.x + Math.cos(angle) * dist,
          y: pt.y + Math.sin(angle) * dist,
          r,
          colorIdx,
          isGlossyMetal,
          rot: (rand() - 0.5) * 32
        });
      }

      // Base izquierda extra en mampara para equilibrar el diseño
      if (currentDesign.style === "mampara") {
        const extraBase = Math.round(totalBalloons * 0.24);
        for (let i = 0; i < extraBase; i++) {
          const cx = 225 + (rand() - 0.5) * 90;
          const cy = 468 + (rand() - 0.5) * 52;
          const r = 13 + rand() * 22;
          const colorIdx = Math.floor(rand() * palette.length);
          const c = palette[colorIdx];
          balloons.push({
            x: cx,
            y: cy,
            r,
            colorIdx,
            isGlossyMetal: Boolean(c.metal || (currentDesign.metallic && rand() < 0.25)),
            rot: (rand() - 0.5) * 20
          });
        }
      }

      balloons.sort((a, b) => b.r - a.r);

      const balloonSvg = balloons.map((b) => {
        const rx = (b.r * 0.96).toFixed(1);
        const ry = (b.r * 1.03).toFixed(1);
        const shineX = (b.x - b.r * 0.32).toFixed(1);
        const shineY = (b.y - b.r * 0.34).toFixed(1);
        const shineOpacity = b.isGlossyMetal ? "0.78" : "0.42";
        return `
          <g transform="rotate(${b.rot.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)})">
            <ellipse cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" rx="${rx}" ry="${ry}" fill="url(#balGrad${b.colorIdx})" />
            <ellipse cx="${shineX}" cy="${shineY}" rx="${(b.r * 0.19).toFixed(1)}" ry="${(b.r * 0.3).toFixed(1)}"
              transform="rotate(-24 ${shineX} ${shineY})" fill="#FFFFFF" opacity="${shineOpacity}" />
          </g>
        `;
      }).join("");

      // Mampara central si aplica
      let boardSvg = "";
      const textVal = currentDesign.bannerText.trim();
      if (currentDesign.style === "mampara") {
        const textInk = isLightColor(boardTint) ? "#1E1533" : "#FFFFFF";
        const subText = escapeHtml(currentDesign.event || "Celebración");
        const mainText = escapeHtml(textVal || subText);
        const lines = mainText.length > 15 && mainText.includes(" ")
          ? [mainText.slice(0, mainText.lastIndexOf(" ", 15)), mainText.slice(mainText.lastIndexOf(" ", 15) + 1)]
          : [mainText];
        const textMarkup = lines.length === 2
          ? `<text x="385" y="302" text-anchor="middle" font-family="Trebuchet MS, system-ui, sans-serif" font-size="30" font-weight="700" fill="${textInk}">${lines[0]}</text>
             <text x="385" y="338" text-anchor="middle" font-family="Trebuchet MS, system-ui, sans-serif" font-size="30" font-weight="700" fill="${textInk}">${lines[1]}</text>`
          : `<text x="385" y="318" text-anchor="middle" font-family="Trebuchet MS, system-ui, sans-serif" font-size="31" font-weight="700" fill="${textInk}">${lines[0]}</text>`;

        boardSvg = `
          <path d="M238 502 L238 258 A147 147 0 0 1 532 258 L532 502 Z" fill="url(#boardGrad)" stroke="${boardStroke}" stroke-width="3" />
          <path d="M258 492 L258 262 A127 127 0 0 1 512 262 L512 492" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="2" />
          ${textMarkup}
          <text x="385" y="368" text-anchor="middle" font-family="Trebuchet MS, system-ui, sans-serif" font-size="14" font-weight="600" letter-spacing="2" fill="${mixHex(textInk, "#888888", 0.35)}">${subText.toUpperCase()}</text>
          <!-- Cilindro minimalista opcional decorativo -->
          <rect x="275" y="458" width="66" height="46" rx="8" fill="${mixHex(accentColor, "#FFFFFF", 0.65)}" />
          <ellipse cx="308" cy="458" rx="33" ry="7" fill="${mixHex(accentColor, "#FFFFFF", 0.8)}" />
        `;
      } else if (textVal) {
        boardSvg = `
          <text x="400" y="315" text-anchor="middle" font-family="Trebuchet MS, system-ui, sans-serif" font-size="36" font-weight="700" fill="${mixHex(baseColor, "#1E1533", 0.45)}">${escapeHtml(textVal)}</text>
        `;
      }

      // Acentos estrella / corazón foil
      let foilSvg = "";
      const starPositions = currentDesign.style === "guirnalda"
        ? [{ x: 105, y: 245, s: 34 }, { x: 525, y: 118, s: 30 }, { x: 678, y: 235, s: 28 }]
        : currentDesign.style === "mampara"
          ? [{ x: 205, y: 145, s: 30 }, { x: 625, y: 225, s: 32 }, { x: 645, y: 382, s: 26 }]
          : [{ x: 132, y: 235, s: 34 }, { x: 668, y: 225, s: 34 }, { x: 400, y: 82, s: 28 }];

      if (currentDesign.stars) {
        foilSvg += starPositions.map((p, i) => `
          <g>
            <path d="M ${p.x} ${p.y + p.s * 0.7} Q ${p.x + (i % 2 === 0 ? -12 : 12)} ${p.y + 62} ${p.x} ${p.y + 115}" fill="none" stroke="rgba(30,21,51,0.22)" stroke-width="1.6" />
            <path d="${buildStarPath(p.x, p.y, p.s, p.s * 0.46)}" fill="url(#foilGold)" stroke="#C69214" stroke-width="1.2" />
            <path d="${buildStarPath(p.x - 4, p.y - 4, p.s * 0.35, p.s * 0.16)}" fill="#FFFFFF" opacity="0.55" />
          </g>
        `).join("");
      }

      if (currentDesign.hearts) {
        const heartPositions = currentDesign.style === "guirnalda"
          ? [{ x: 235, y: 165, s: 24 }, { x: 595, y: 158, s: 26 }]
          : [{ x: 205, y: 315, s: 24 }, { x: 595, y: 305, s: 26 }];
        foilSvg += heartPositions.map((p, i) => `
          <g>
            <path d="${buildHeartPath(p.x, p.y, p.s)}" fill="url(#balGrad${i % palette.length})" />
            <ellipse cx="${p.x - p.s * 0.32}" cy="${p.y - p.s * 0.18}" rx="${(p.s * 0.16).toFixed(1)}" ry="${(p.s * 0.24).toFixed(1)}" transform="rotate(-24 ${p.x - p.s * 0.32} ${p.y - p.s * 0.18})" fill="#FFFFFF" opacity="0.62" />
          </g>
        `).join("");
      }

      // Chispas de confeti decorativo
      let sparklesSvg = "";
      for (let i = 0; i < 16; i++) {
        const sx = 60 + rand() * 680;
        const sy = 40 + rand() * 440;
        const sc = palette[Math.floor(rand() * palette.length)].hex;
        const sr = 3 + rand() * 4;
        sparklesSvg += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${sr.toFixed(1)}" fill="${sc}" opacity="0.55" />`;
      }

      aiPreviewSvg.innerHTML = `
        <defs>${defs.join("")}</defs>
        <rect width="800" height="560" fill="url(#studioBg)" />
        ${sparklesSvg}
        <ellipse cx="400" cy="508" rx="285" ry="26" fill="url(#floorShadow)" />
        ${boardSvg}
        ${foilSvg}
        ${balloonSvg}
        <text x="772" y="538" text-anchor="end" font-family="Trebuchet MS, system-ui, sans-serif" font-size="14" font-weight="700" fill="rgba(30,21,51,0.46)">Decoreventos Tommy</text>
      `;

      renderPaletteAndSummary();
    }

    function renderPaletteAndSummary() {
      const pNames = currentDesign.palette.map((c) => c.name);
      if (aiSwatchesEl) {
        aiSwatchesEl.innerHTML = currentDesign.palette.map((c, idx) => `
          <span class="swatch-chip">
            <span class="swatch-dot" style="background-color:${escapeHtml(c.hex)}"></span>
            ${escapeHtml(c.name)}
            ${currentDesign.palette.length > 1 ? `<button type="button" class="swatch-remove" data-remove-color="${idx}" aria-label="Quitar ${escapeHtml(c.name)}">&times;</button>` : ""}
          </span>
        `).join("");

        aiSwatchesEl.querySelectorAll("[data-remove-color]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-remove-color"));
            if (currentDesign.palette.length > 1) {
              currentDesign.palette.splice(idx, 1);
              renderDesign();
            }
          });
        });
      }

      const extras = [];
      if (currentDesign.stars) extras.push("globos estrella metálicos");
      if (currentDesign.hearts) extras.push("globos corazón");
      if (currentDesign.metallic) extras.push("acabado metálico");

      const styleLabel = STYLE_LABELS[currentDesign.style] || "Arco orgánico";
      const sizeLabel = SIZE_LABELS[currentDesign.size] || "Clásico";

      if (aiSummaryEl) {
        aiSummaryEl.innerHTML = `
          <strong>Propuesta lista:</strong> ${escapeHtml(styleLabel)} (${escapeHtml(sizeLabel)}) para <strong>${escapeHtml(currentDesign.event)}</strong>
          con paleta <strong>${escapeHtml(pNames.join(", "))}</strong>${extras.length ? ` y ${escapeHtml(extras.join(", "))}` : ""}.
        `;
      }

      const waMessage = [
        `¡Hola Decoreventos Tommy! Creé un diseño con el generador de su página web y me gustaría cotizarlo:`,
        `• Idea: ${currentDesign.prompt || "Diseño personalizado"}`,
        `• Estilo: ${styleLabel} (${sizeLabel})`,
        `• Evento: ${currentDesign.event}`,
        `• Colores: ${pNames.join(", ")}`,
        currentDesign.bannerText ? `• Texto en mampara: "${currentDesign.bannerText}"` : "",
        extras.length ? `• Detalles: ${extras.join(", ")}` : ""
      ].filter(Boolean).join("\n");

      if (aiWhatsappBtn) {
        aiWhatsappBtn.setAttribute("href", buildWhatsAppUrl(waMessage));
      }
    }

    function applyFormAndGenerate(newSeed = false) {
      const rawPrompt = aiPromptInput?.value.trim() || "";
      if (rawPrompt) {
        const parsed = parsePrompt(rawPrompt);
        currentDesign.prompt = rawPrompt;
        currentDesign.palette = parsed.palette;
        currentDesign.event = parsed.event;
        if (parsed.style && aiStyleSelect) {
          aiStyleSelect.value = parsed.style;
        }
        if (parsed.size && aiSizeSelect) {
          aiSizeSelect.value = parsed.size;
        }
        if (parsed.bannerText && aiBannerInput && !aiBannerInput.value.trim()) {
          aiBannerInput.value = parsed.bannerText;
        }
        if (parsed.stars !== null && aiStarsCheck) aiStarsCheck.checked = parsed.stars;
        if (parsed.hearts !== null && aiHeartsCheck) aiHeartsCheck.checked = parsed.hearts;
        if (parsed.metallic !== null && aiMetallicCheck) aiMetallicCheck.checked = parsed.metallic;
      }

      currentDesign.style = aiStyleSelect?.value || "arco";
      currentDesign.size = aiSizeSelect?.value || "mediano";
      currentDesign.bannerText = aiBannerInput?.value.trim() || "";
      currentDesign.stars = Boolean(aiStarsCheck?.checked);
      currentDesign.hearts = Boolean(aiHeartsCheck?.checked);
      currentDesign.metallic = Boolean(aiMetallicCheck?.checked);
      if (newSeed) {
        currentDesign.seed = Math.floor(Math.random() * 999999);
      }

      renderDesign();
    }

    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      applyFormAndGenerate(true);
      showToast("¡Diseño actualizado según tu idea!");
    });

    aiShuffleBtn?.addEventListener("click", () => {
      currentDesign.seed = Math.floor(Math.random() * 999999);
      renderDesign();
      showToast("Nueva acomodación orgánica de globos generada.");
    });

    [aiStyleSelect, aiSizeSelect, aiStarsCheck, aiHeartsCheck, aiMetallicCheck].forEach((el) => {
      el?.addEventListener("change", () => applyFormAndGenerate(false));
    });

    aiBannerInput?.addEventListener("input", () => {
      currentDesign.bannerText = aiBannerInput.value.trim();
      renderDesign();
    });

    document.querySelectorAll(".prompt-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const text = chip.getAttribute("data-prompt") || "";
        if (aiPromptInput) aiPromptInput.value = text;
        if (aiBannerInput) aiBannerInput.value = "";
        if (aiStarsCheck) aiStarsCheck.checked = /estrell/i.test(text);
        if (aiHeartsCheck) aiHeartsCheck.checked = /coraz/i.test(text);
        if (aiMetallicCheck) aiMetallicCheck.checked = /met[aá]lic|dorado|oro|plata|champ/i.test(text);
        if (aiStyleSelect) {
          aiStyleSelect.value = /mampara|fondo/i.test(text) ? "mampara" : /guirnalda/i.test(text) ? "guirnalda" : "arco";
        }
        applyFormAndGenerate(true);
        showToast("Idea cargada en el diseñador.");
      });
    });

    aiCustomColor?.addEventListener("change", (e) => {
      const hex = e.target.value;
      if (hex && currentDesign.palette.length < 7) {
        currentDesign.palette.push({ name: hex.toUpperCase(), hex });
        renderDesign();
        showToast("Color agregado a tu diseño.");
      }
    });

    aiDownloadBtn?.addEventListener("click", () => {
      try {
        const serializer = new XMLSerializer();
        const svgStr = serializer.serializeToString(aiPreviewSvg);
        const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(svgBlob);
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = 1200;
          canvas.height = 840;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          const pngUrl = canvas.toDataURL("image/png");
          const a = document.createElement("a");
          a.href = pngUrl;
          a.download = "diseno-decoreventos-tommy.png";
          document.body.appendChild(a);
          a.click();
          a.remove();
          showToast("¡Diseño descargado en PNG!");
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          showToast("No se pudo exportar la imagen en este navegador.");
        };
        img.src = url;
      } catch {
        showToast("No se pudo descargar el diseño en este navegador.");
      }
    });

    aiCopyPromptBtn?.addEventListener("click", async () => {
      const colors = currentDesign.palette.map((c) => c.name).join(", ");
      const styleLabel = STYLE_LABELS[currentDesign.style] || "Arco orgánico";
      const sizeLabel = SIZE_LABELS[currentDesign.size] || "Clásico";
      const extras = [
        currentDesign.stars ? "globos foil estrella dorados" : "",
        currentDesign.hearts ? "globos foil corazón" : "",
        currentDesign.metallic ? "acabados metálicos brillantes" : ""
      ].filter(Boolean).join(", ");

      const promptText = `Fotografía realista de decoración profesional de globos para ${currentDesign.event}: ${styleLabel} (${sizeLabel}) con combinación orgánica de globos en ${colors}${extras ? `, ${extras}` : ""}${currentDesign.bannerText ? `, texto elegante "${currentDesign.bannerText}" en la mampara` : ""}. Iluminación natural de estudio, fondo limpio y colores vibrantes.`;

      try {
        await navigator.clipboard.writeText(promptText);
        showToast("Prompt copiado para usar en tu IA de imágenes favorita.");
      } catch {
        showToast("No se pudo copiar automáticamente.");
      }
    });

    // Estado inicial en pantalla
    if (aiPromptInput) aiPromptInput.value = currentDesign.prompt;
    if (aiStyleSelect) aiStyleSelect.value = currentDesign.style;
    if (aiSizeSelect) aiSizeSelect.value = currentDesign.size;
    if (aiBannerInput) aiBannerInput.value = currentDesign.bannerText;
    renderDesign();
  }
});
