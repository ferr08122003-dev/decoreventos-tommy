/* ==========================================================================
   Decoreventos Tommy — Lógica interactiva (WhatsApp + Reseñas + Confeti)
   ========================================================================== */

// Configuración central: cambia aquí tu número de WhatsApp (código de país + número)
const SITE_CONFIG = {
  businessName: "Decoreventos Tommy",
  whatsappNumber: "525512345678", // Ejemplo México (+52 55 1234 5678)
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
});
