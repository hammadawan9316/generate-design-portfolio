{
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page || "";
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18M15 6l6 6-6 6"/></svg>';
  const key = d => d.toLowerCase().replace(/ /g, "-");
  const pad = n => String(n).padStart(2, "0");
  window.GD = { esc, arrow, key, pad };

  /* grain + vignette */
  document.body.insertAdjacentHTML("afterbegin", '<div class="grain" aria-hidden="true"></div><div class="vign" aria-hidden="true"></div>');

  /* header with running timecode */
  const links = [["index.html", "Home", "home"], ["work.html", "Work", "work"], ["about.html", "About", "about"], ["contact.html", "Contact", "contact"]];
  const hdr = document.createElement("header");
  hdr.className = "hdr";
  hdr.innerHTML = `<div class="wrap">
    <a class="logo" href="index.html" aria-label="Generate Design portfolio home"><i></i><img src="assets/logo-white.png" alt="Generate Design — putting brands in motion"></a>
    <nav class="nav" aria-label="Main">${links.map(([h, t, k]) => `<a href="${h}" class="${k === page ? "on" : ""}">${t}</a>`).join("")}</nav>
    <div class="tc"><span id="tc" aria-hidden="true">00:00:00:00</span><a href="contact.html">Let's roll</a></div>
    <button class="burger" aria-expanded="false" aria-controls="mnav">Menu</button>
  </div>`;
  const mnav = document.createElement("nav");
  mnav.className = "mnav"; mnav.id = "mnav"; mnav.setAttribute("aria-label", "Mobile");
  mnav.innerHTML = links.map(([h, t]) => `<a href="${h}">${t}</a>`).join("") + `<small class="cap">Raleigh, NC · Since 1998</small>`;
  document.body.prepend(hdr, mnav);
  const burger = hdr.querySelector(".burger");
  burger.addEventListener("click", () => {
    const open = mnav.classList.toggle("open");
    burger.textContent = open ? "Close" : "Menu"; burger.setAttribute("aria-expanded", open);
    document.documentElement.style.overflow = open ? "hidden" : "";
  });
  addEventListener("scroll", () => hdr.classList.toggle("solid", scrollY > 30), { passive: true });
  const t0 = performance.now(), tc = document.getElementById("tc");
  const tick = () => { const ms = performance.now() - t0, s = Math.floor(ms / 1000); tc.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(Math.floor(ms / 41.67) % 24)}`; requestAnimationFrame(tick); };
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) tick();

  /* footer: end credits */
  const ftr = document.createElement("footer");
  ftr.className = "ftr";
  ftr.innerHTML = `<div class="wrap">
    <img src="assets/logo-white.png" alt="Generate Design" style="height:56px;margin:0 auto 50px;display:block">
    <div class="fin">Fin.<small>A Generate Design production · Raleigh, NC · Since 1998</small></div>
    <div class="cols">
      <div><h4>Directed by</h4><p style="margin:0">Generate Design, a full-service creative agency putting brands in motion.</p></div>
      <div><h4>Scenes</h4><ul><li><a href="index.html">Home</a></li><li><a href="work.html">Work</a></li><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h4>Genres</h4><ul>${DISCIPLINES.map(d => `<li><a href="work.html#${key(d)}">${d}</a></li>`).join("")}</ul></div>
      <div><h4>Location</h4><p style="margin:0 0 10px">${esc(CONTACT.address)}</p><a href="tel:+1${CONTACT.phone.replace(/-/g, "")}" style="color:var(--bone);font:400 26px var(--title)">${esc(CONTACT.phone)}</a><p style="margin:10px 0 0"><a href="${CONTACT.main}" style="color:var(--amber)">generatedesign.com ↗</a></p></div>
    </div>
    <div class="base"><span>© ${new Date().getFullYear()} Generate Design. All rights reserved.</span><a href="../index.html">← All versions</a></div>
  </div>`;
  document.body.append(ftr);

  /* film-frame project card */
  GD.frame = (p, n) => {
    const src = p.thumb || p.gallery[0];
    return `<a class="fr" href="project.html?p=${encodeURIComponent(p.slug)}" data-d="${p.disciplines.map(key).join(" ")}" data-q="${esc((p.title + " " + p.client + " " + p.disciplines.join(" ")).toLowerCase())}">
      <div class="im">${src ? `<img src="${esc(src)}" alt="${esc(p.title)} — ${esc(p.disciplines.join(", "))} by Generate Design" loading="lazy">` : `<div class="noimg">${esc(p.title)}</div>`}
        <span class="sc">SC. ${pad(n)}</span><span class="rc"><i></i>PLAY</span></div>
      <div class="bd"><h3>${esc(p.title)}</h3><span class="m">${esc(p.client)}<br>${esc(p.disciplines[0])}</span></div>
    </a>`;
  };

  /* image fallback */
  document.addEventListener("error", e => {
    const img = e.target;
    if (img.tagName !== "IMG" || img.dataset.failed) return;
    img.dataset.failed = 1;
    if (!img.alt) { img.style.visibility = "hidden"; return; }
    const box = document.createElement("div");
    box.className = "noimg"; box.style.cssText = "position:absolute;inset:0";
    box.textContent = img.alt.split(" — ")[0].split(" by ")[0];
    img.replaceWith(box);
  }, true);

  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
  GD.reveal = () => document.querySelectorAll(".rv:not(.in)").forEach(el => io.observe(el));
  GD.reveal();
}
