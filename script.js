"use strict";

const nav = document.querySelector("#primary-nav");
const menu = document.querySelector("#menu-toggle");
const mobileNav = window.matchMedia("(max-width: 63rem)");
const navLinks = [...nav.querySelectorAll("a")];
const navSections = navLinks.map((link) => document.querySelector(link.hash));

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.hidden = mobileNav.matches && !open;
}

function syncMenu() {
  const focusInNav = nav.contains(document.activeElement);
  menu.hidden = !mobileNav.matches;
  setMenu(false);
  if (mobileNav.matches && focusInNav) menu.focus();
}

menu.addEventListener("click", () => setMenu(nav.hidden));
mobileNav.addEventListener("change", syncMenu);
syncMenu();

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});

nav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !mobileNav.matches) return;

  setMenu(false);
  const section = document.querySelector(link.hash);
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
});

const header = document.querySelector(".site-header");
let scrollUpdatePending = false;

function updateCurrentSection() {
  const threshold = header.offsetHeight + 36;
  let current = 0;
  navSections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= threshold) current = index;
  });

  const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (atPageEnd) current = navLinks.length - 1;

  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  scrollUpdatePending = false;
}

function scheduleNavUpdate() {
  if (scrollUpdatePending) return;
  scrollUpdatePending = true;
  window.requestAnimationFrame(updateCurrentSection);
}

window.addEventListener("scroll", scheduleNavUpdate, { passive: true });
window.addEventListener("resize", scheduleNavUpdate);
updateCurrentSection();

const filters = document.querySelector(".filter-bar");
const filterStatus = document.querySelector("#filter-status");
const projectCards = [...document.querySelectorAll("[data-categories]")];

filters.addEventListener("click", (event) => {
  const filter = event.target.closest("[data-filter]");
  if (!filter) return;

  filters.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
  filter.setAttribute("aria-pressed", "true");

  const category = filter.dataset.filter;
  let visibleCount = 0;
  projectCards.forEach((card) => {
    card.hidden = category !== "all" && !card.dataset.categories.split(" ").includes(category);
    if (!card.hidden) visibleCount += 1;
  });
  filterStatus.textContent = `${visibleCount} featured projects shown.`;
});
filters.hidden = false;

const dialog = document.querySelector("#case-dialog");
const dialogContent = document.querySelector("#case-content");
const dialogScroll = document.querySelector(".dialog-scroll");
const dialogLoading = document.querySelector("#case-loading");
const standaloneLink = document.querySelector("#case-page-link");
let caseDocument;
let activeCaseLink;

async function loadCaseDocument(url) {
  if (!caseDocument) {
    const response = await fetch(url.pathname);
    if (!response.ok) throw new Error("The case study page could not be loaded.");
    const html = await response.text();
    caseDocument = new DOMParser().parseFromString(html, "text/html");
  }
  return caseDocument;
}

document.querySelector("#projects").addEventListener("click", async (event) => {
  const link = event.target.closest("[data-case-study]");
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      typeof dialog.showModal !== "function" || location.protocol === "file:") return;

  event.preventDefault();
  activeCaseLink = link;
  const url = new URL(link.href);
  standaloneLink.href = url.href;
  dialogContent.replaceChildren();
  dialogLoading.textContent = "Loading case study…";
  dialogLoading.hidden = false;
  link.focus({ preventScroll: true });
  dialog.showModal();
  dialogScroll.scrollTop = 0;

  try {
    const page = await loadCaseDocument(url);
    const article = page.getElementById(url.hash.slice(1));
    if (!article?.matches("article.case-study")) throw new Error("The case study could not be found.");
    if (!dialog.open || activeCaseLink !== link) return;

    dialogContent.replaceChildren(document.importNode(article, true));
    dialogLoading.hidden = true;
  } catch {
    if (dialog.open && activeCaseLink === link) {
      dialogLoading.textContent = "The preview could not load. Use the full case study link below.";
    }
  }
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const contactForm = document.querySelector("#contact-form");
const draftLink = document.querySelector("#email-draft");
const formFeedback = document.querySelector("#form-feedback");

for (const fieldName of ["name", "message"]) {
  const field = contactForm.elements.namedItem(fieldName);
  field.addEventListener("input", () => field.setCustomValidity(""));
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const message = formData.get("message").trim();

  if (!name || !message) {
    const field = contactForm.elements.namedItem(name ? "message" : "name");
    field.setCustomValidity(name ? "Enter a message." : "Enter your name.");
    field.reportValidity();
    return;
  }

  const subject = encodeURIComponent(`${formData.get("topic")} — ${name}`);
  const body = encodeURIComponent(`From: ${name} (${formData.get("email")})\r\n\r\n${message}`);
  const recipient = document.querySelector(".contact-links [href^='mailto:']").href;
  draftLink.href = `${recipient}?subject=${subject}&body=${body}`;
  draftLink.hidden = false;
  formFeedback.hidden = false;
  window.location.href = draftLink.href;
});

contactForm.addEventListener("input", () => {
  draftLink.hidden = true;
  draftLink.removeAttribute("href");
  formFeedback.hidden = true;
});
contactForm.hidden = false;
