/* ===========================================================
   LÚMINA — interações do site (100% client-side, sem backend)
   O envio do formulário é simulado: perfeito para demonstração.
   =========================================================== */

/* ---------------- nav ---------------- */
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

navToggle?.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

mainNav?.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

/* ---------------- footer year ---------------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------------- scroll reveal ---------------- */
const revealGroups = [
  ".service-grid .service-card",
  ".testimonial-grid .testimonial-card",
  ".pricing-grid .price-card",
  ".unit-grid .unit-card",
  ".faq-list .faq-item"
];

revealGroups.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.setAttribute("data-observe", "");
    if (i % 4 > 0) el.classList.add(`d-${i % 4}`);
  });
});

document.querySelectorAll(".two-col .col-label, .two-col .col-body, .booking-copy, .booking-form, .cta-inner, .section-head")
  .forEach(el => el.setAttribute("data-observe", ""));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll("[data-observe]").forEach(el => io.observe(el));

/* ---------------- contadores do hero ---------------- */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animateCount(el) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  if (prefersReducedMotion) {
    el.textContent = target + suffix;
    return;
  }
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      counterIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll("[data-count]").forEach(el => counterIO.observe(el));

/* ---------------- agendamento: horários ---------------- */
// Horário de funcionamento (ajuste conforme a clínica real)
const BUSINESS_HOURS = {
  0: null,               // domingo - fechado
  1: ["09:00", "18:30"], // segunda
  2: ["09:00", "18:30"],
  3: ["09:00", "18:30"],
  4: ["09:00", "18:30"],
  5: ["09:00", "18:30"],
  6: ["09:00", "14:00"], // sábado
};
const SLOT_MINUTES = 40;

function buildSlotsForDate(dateStr) {
  const date = new Date(dateStr + "T00:00:00");
  const hours = BUSINESS_HOURS[date.getDay()];
  if (!hours) return [];
  const [startH, startM] = hours[0].split(":").map(Number);
  const [endH, endM] = hours[1].split(":").map(Number);
  const slots = [];
  let cursor = startH * 60 + startM;
  const end = endH * 60 + endM;
  while (cursor < end) {
    const h = String(Math.floor(cursor / 60)).padStart(2, "0");
    const m = String(cursor % 60).padStart(2, "0");
    slots.push(`${h}:${m}`);
    cursor += SLOT_MINUTES;
  }
  return slots;
}

const dateInput = document.getElementById("fDate");
const timeSelect = document.getElementById("fTime");
const form = document.getElementById("bookingForm");
const statusEl = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

// não deixa escolher data no passado
const todayStr = new Date().toISOString().split("T")[0];
if (dateInput) dateInput.min = todayStr;

function refreshTimeSlots() {
  const dateStr = dateInput.value;
  timeSelect.innerHTML = "";

  if (!dateStr) {
    timeSelect.disabled = true;
    timeSelect.innerHTML = `<option value="" selected>Escolha a data primeiro</option>`;
    return;
  }

  const slots = buildSlotsForDate(dateStr);
  if (slots.length === 0) {
    timeSelect.disabled = true;
    timeSelect.innerHTML = `<option value="" selected>Fechado nessa data</option>`;
    return;
  }

  timeSelect.disabled = false;
  timeSelect.innerHTML = `<option value="" disabled selected>Selecione o horário</option>` +
    slots.map(s => `<option value="${s}">${s}</option>`).join("");
}

dateInput?.addEventListener("change", refreshTimeSlots);

/* ---------------- envio (simulado) ---------------- */
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  statusEl.textContent = "";
  statusEl.className = "form-status";

  const data = Object.fromEntries(new FormData(form).entries());

  if (!data.name || !data.phone || !data.unit || !data.service || !data.date || !data.time) {
    statusEl.textContent = "Preencha todos os campos obrigatórios.";
    statusEl.className = "form-status err";
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";

  // Simula a confirmação (aqui entraria a integração real — Firebase, API etc.)
  setTimeout(() => {
    const firstName = data.name.trim().split(" ")[0];
    statusEl.textContent = `Agendamento recebido, ${firstName}! Vamos confirmar pelo WhatsApp em instantes. ✦`;
    statusEl.className = "form-status ok";
    form.reset();
    timeSelect.innerHTML = `<option value="" selected>Escolha a data primeiro</option>`;
    timeSelect.disabled = true;
    submitBtn.disabled = false;
    submitBtn.textContent = "Confirmar agendamento";
  }, 900);
});
