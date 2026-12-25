// Menu
const menuBtn = document.getElementById("menu"), nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", nav.classList.toggle("open")));
const sub = nav.querySelector(".sub");
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); sub.open = false;
}));
document.addEventListener("click", e => { if (!sub.contains(e.target)) sub.open = false; });
document.addEventListener("keydown", e => { if (e.key === "Escape") sub.open = false; });

// Réalisations Power BI : adresses à renseigner dans liens-powerbi.js
document.querySelectorAll("[data-powerbi]").forEach(btn => {
  const url = (window.LIENS_POWERBI || {})[btn.dataset.powerbi];
  if (!/^https:\/\//.test(url || "")) return;
  const a = document.createElement("a");
  a.className = "demo-link"; a.href = url; a.target = "_blank"; a.rel = "noopener";
  a.textContent = "Voir une réalisation ↗";
  if (btn.nextElementSibling?.className === "demo-note") btn.nextElementSibling.remove();
  btn.replaceWith(a);
});

// Inscription à Data Analyst Foundations : adresse à renseigner dans lien-inscription.js
document.querySelectorAll("[data-inscription]").forEach(btn => {
  const url = window.LIEN_INSCRIPTION || "";
  if (!/^https:\/\//.test(url)) return;
  const a = document.createElement("a");
  a.className = "btn"; a.href = url; a.target = "_blank"; a.rel = "noopener";
  a.textContent = "S'inscrire ↗";
  btn.replaceWith(a);
});

// Un lien vers une semaine ou un programme ouvre le volet correspondant
const openTarget = () => {
  const t = location.hash && document.getElementById(location.hash.slice(1));
  if (t && t.tagName === "DETAILS") t.open = true;
};
addEventListener("hashchange", openTarget); openTarget();
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", () => setTimeout(openTarget)));

// Filtres de la rubrique À la une
const filters = document.querySelectorAll("[data-filter]");
filters.forEach(b => b.addEventListener("click", () => {
  filters.forEach(x => x.setAttribute("aria-pressed", x === b));
  document.querySelectorAll("[data-cat]").forEach(c => c.hidden = b.dataset.filter !== "tous" && c.dataset.cat !== b.dataset.filter);
}));

// Formulaire de contact, envoyé par Web3Forms
const form = document.getElementById("contact-form");
if (form) {
  const wanted = new URLSearchParams(location.search).get("objet");
  const option = wanted && form.querySelector(`option[data-key="${CSS.escape(wanted)}"]`);
  if (option) option.selected = true;
  const msg = document.getElementById("formmsg"), send = form.querySelector("button[type=submit]");
  const show = (text, ok) => { msg.textContent = text; msg.style.color = ok ? "var(--teal)" : "var(--red)"; };
  form.addEventListener("submit", async e => {
    e.preventDefault();
    send.disabled = true; show("Envoi en cours…", true);
    try {
      const r = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (!r.ok) throw new Error(r.status);
      form.reset(); show("Merci ! Votre message a bien été envoyé.", true);
    } catch (err) {
      show("L'envoi a échoué. Réessayez ou écrivez-moi par e-mail ou WhatsApp.", false);
    } finally { send.disabled = false; }
  });
}

// Apparition progressive des blocs
const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); observer.unobserve(e.target); }
}), { threshold: .05 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
