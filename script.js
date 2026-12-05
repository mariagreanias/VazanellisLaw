/* ==========================================================================
   1. MOBILE NAVIGATION MENU
   ========================================================================== */
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

// Toggle mobile menu open/close
menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

// Close mobile menu when a navigation link is clicked
primaryNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

/* ==========================================================================
   2. PRACTICE AREAS DATA & MODAL CONTROLS
   ========================================================================== */
const practiceContent = {
  criminal: [
    "Criminal Defense",
    "If you are facing a criminal allegation or investigation, it is important to understand the process, your rights, and the options that may be available. Contact the office to discuss the details of your situation."
  ],
  dui: [
    "DUI / Drunk Driving",
    "A DUI allegation can raise questions about court proceedings, driving privileges, and potential consequences. The office can discuss the process and whether it may be able to assist."
  ],
  family: [
    "Family Law",
    "Family-related legal matters can be personal and complex. Contact the office to ask about the types of family law matters handled and the next steps that may apply."
  ],
  injury: [
    "Personal Injury",
    "After an accident or injury, you may have questions about responsibility, documentation, insurance, and deadlines. A consultation can help clarify possible next steps."
  ],
  expungement: [
    "Expungements",
    "Indiana law sets specific requirements for record expungement and sealing. Eligibility depends on the facts and history involved, so individual review is important."
  ],
  traffic: [
    "Traffic & License Issues",
    "Traffic matters and driving privileges can involve important deadlines and consequences. Contact the office to discuss the citation or license issue you are facing."
  ],
  estate: [
    "Estate Planning",
    "Estate planning can help people organize their wishes and plan for the future. Ask the office about available services, such as wills and trusts."
  ]
};

const practiceModal = document.getElementById("practice-modal");
const practiceModalPanel = practiceModal.querySelector(".practice-modal-panel");
const practiceCards = document.querySelectorAll("[data-practice]");
let lastFocusedPracticeCard = null;

function openPracticeModal(card) {
  const [title, copy] = practiceContent[card.dataset.practice];
  document.getElementById("detail-title").textContent = title;
  document.getElementById("detail-copy").textContent = copy;

  lastFocusedPracticeCard = card;
  practiceModal.hidden = false;
  document.body.classList.add("modal-open");
  practiceModalPanel.focus();
}

function closePracticeModal() {
  if (practiceModal.hidden) return;
  practiceModal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocusedPracticeCard) lastFocusedPracticeCard.focus();
}

// Open modal on card click
practiceCards.forEach(card => {
  card.addEventListener("click", () => openPracticeModal(card));
});

// Close modal on backdrop, close button, contact link click, or Escape key
practiceModal.querySelectorAll("[data-modal-close]").forEach(control => {
  control.addEventListener("click", closePracticeModal);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !practiceModal.hidden) closePracticeModal();
});

document.getElementById("practice-contact-link").addEventListener("click", closePracticeModal);

/* ==========================================================================
   3. FAQ ACCORDION
   ========================================================================== */
document.querySelectorAll(".faq-question").forEach(button => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    item.classList.toggle("open", !expanded);
  });
});

/* ==========================================================================
   4. CONTACT FORM & FOOTER UTILITIES
   ========================================================================== */
// Contact form demo submission handler
document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const status = document.getElementById("form-status");
  status.textContent = "This demo form is not connected. Please call the office directly to make an inquiry.";
  status.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// Set dynamic copyright year in footer
document.getElementById("year").textContent = new Date().getFullYear();