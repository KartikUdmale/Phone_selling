const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const serviceSelect = document.querySelector("#service-select");
const serviceForm = document.querySelector("#service-form");
const formMessage = document.querySelector("#form-message");

document.querySelector("#current-date").textContent = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  day: "2-digit",
  month: "long",
  year: "numeric",
}).format(new Date());

navToggle.addEventListener("click", () => {
  const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
  });
});

document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("click", () => {
    serviceSelect.value = card.dataset.service;
  });
});

document.querySelectorAll(".slide-dot").forEach((dot) => {
  dot.addEventListener("click", () => {
    const slide = Number(dot.dataset.slide);
    document.querySelectorAll(".slide-dot").forEach((item) => {
      const active = item === dot;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.querySelector(".hero-count strong").textContent = String(slide + 1).padStart(2, "0");
    const headlines = [
      ["Building a stronger tomorrow,", "together."],
      ["Welfare support for the hands that", "build our future."],
      ["Your worker services, all in", "one place."],
    ];
    const heading = document.querySelector(".hero h1");
    heading.innerHTML = `${headlines[slide][0]} <em>${headlines[slide][1]}</em>`;
  });
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const query = document.querySelector("#site-search-input").value.trim();
  if (!query) {
    document.querySelector("#site-search-input").focus();
    return;
  }
  const match = [...document.querySelectorAll("main h1, main h2, main h3, main p, .service-card")]
    .find((element) => element.textContent.toLowerCase().includes(query.toLowerCase()));
  if (match) {
    match.scrollIntoView({ behavior: "smooth", block: "center" });
    match.classList.add("search-highlight");
    window.setTimeout(() => match.classList.remove("search-highlight"), 1600);
  } else {
    document.querySelector("#site-search-input").setCustomValidity("No matching information found on this demo page.");
    document.querySelector("#site-search-input").reportValidity();
    document.querySelector("#site-search-input").setCustomValidity("");
  }
});

serviceForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!serviceForm.reportValidity()) return;
  const selectedService = serviceSelect.value;
  formMessage.textContent = `Next step: review the ${selectedService.toLowerCase()} requirements on your official state welfare board portal. This demo has not sent your details.`;
});
