document.addEventListener("DOMContentLoaded", () => {
  const data = VYORA_CONTENT;
  const $ = (id) => document.getElementById(id);
  const setText = (id, value) => { if ($(id)) $(id).textContent = value || ""; };
  const setHTML = (id, value) => { if ($(id)) $(id).innerHTML = value || ""; };

  document.title = `${data.brand.name} — ${data.brand.tagline}`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", data.hero.description);
  $("announcement").textContent = data.brand.announcement;
  $("headerLogo").src = data.brand.logo;
  $("footerLogo").src = data.brand.logo;
  $("headerLogo").alt = `${data.brand.name} logo`;
  $("footerLogo").alt = `${data.brand.name} logo`;

  setText("heroEyebrow", data.hero.eyebrow);
  setHTML("heroTitle", data.hero.title);
  setText("heroDescription", data.hero.description);
  setText("heroStamp", data.hero.stamp);
  setHTML("introTitle", data.intro.title);
  setText("introText", data.intro.text);
  setText("servicesNote", data.servicesNote);
  setText("workNote", data.workNote);
  setHTML("aboutTitle", data.about.title);
  setText("aboutText", data.about.text);
  setText("aboutSignature", data.about.signature);
  setHTML("contactTitle", data.contact.title);
  setText("contactText", data.contact.text);
  setText("contactLocation", data.contact.location);
  setText("footerTagline", data.brand.tagline);
  setText("year", data.brand.year === "auto" ? new Date().getFullYear() : data.brand.year);

  $("contactEmail").textContent = `${data.contact.email} ↗`;
  $("contactEmail").href = `mailto:${data.contact.email}`;

  $("serviceList").innerHTML = data.services.map(item => `
    <article class="service-row">
      <span class="service-number">${item.number}</span>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <span class="row-arrow">↗</span>
    </article>`).join("");

  $("projectGrid").innerHTML = data.projects.map((project, index) => `
    <article class="project-card">
      <div class="project-visual ${project.theme}">
        <span class="project-index">0${index + 1} / SELECTED CONCEPT</span>
        <span class="project-symbol">${project.label}</span>
        <span class="project-word">${project.name}</span>
        <span class="project-decoration"></span>
      </div>
      <div class="project-info"><div><h3>${project.name}</h3><p>${project.category}</p></div><span>↗</span></div>
      <p class="project-description">${project.description}</p>
    </article>`).join("");

  $("processGrid").innerHTML = data.process.map(item => `
    <article class="process-item"><span>${item.number}</span><h3>${item.title}</h3><p>${item.text}</p></article>`).join("");

  $("socialLinks").innerHTML = data.contact.socials.map(item =>
    `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.label} ↗</a>`
  ).join("");

  const toggle = $("menuToggle");
  const nav = $("navigation");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".intro, .service-row, .project-card, .about-copy, .process-item, .contact").forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });
});
