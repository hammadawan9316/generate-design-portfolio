{
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page || "";
  const LOGO = "assets/logo-white.png";
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const key = d => d.toLowerCase().replace(/ /g, "-");
  window.GD = { esc, arrow, key };

  /* ambient aurora background */
  const au = document.createElement("div");
  au.className = "aurora"; au.setAttribute("aria-hidden", "true"); au.innerHTML = "<i></i><i></i><i></i>";
  document.body.prepend(au);

  /* header: floating glass pill with sliding hover highlight */
  const links = [["index.html", "Home", "home"], ["work.html", "Work", "work"], ["about.html", "About", "about"], ["contact.html", "Contact", "contact"]];
  const hdr = document.createElement("header");
  hdr.className = "hdr";
  hdr.innerHTML = `<div class="wrap"><div class="bar">
    <a class="logo" href="index.html" aria-label="Generate Design portfolio home"><img src="${LOGO}" alt="Generate Design"></a>
    <nav class="nav" aria-label="Main"><span class="hl"></span>${links.map(([h, t, k]) => `<a href="${h}" class="${k === page ? "on" : ""}">${t}</a>`).join("")}</nav>
    <a class="btn" href="contact.html">Start a project ${arrow}</a>
    <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mnav"><span></span><span></span><span></span></button>
  </div></div>`;
  const mnav = document.createElement("nav");
  mnav.className = "mnav"; mnav.id = "mnav"; mnav.setAttribute("aria-label", "Mobile");
  mnav.innerHTML = links.map(([h, t, k]) => `<a href="${h}">${t}</a>`).join("") + `<a class="btn" href="contact.html">Start a project ${arrow}</a>`;
  document.body.prepend(hdr, mnav);
  const nav = hdr.querySelector(".nav"), hl = nav.querySelector(".hl");
  nav.querySelectorAll("a").forEach(a => a.addEventListener("pointerenter", () => { hl.style.left = a.offsetLeft + "px"; hl.style.width = a.offsetWidth + "px"; hl.style.opacity = 1; }));
  nav.addEventListener("pointerleave", () => hl.style.opacity = 0);
  const burger = hdr.querySelector(".burger");
  burger.addEventListener("click", () => {
    const open = mnav.classList.toggle("open");
    burger.classList.toggle("x", open); burger.setAttribute("aria-expanded", open);
    document.documentElement.style.overflow = open ? "hidden" : "";
  });
  const onScroll = () => hdr.classList.toggle("solid", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* footer */
  const ic = {
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>'
  };
  const ftr = document.createElement("footer");
  ftr.className = "ftr";
  ftr.innerHTML = `<div class="wrap">
    <div class="cols">
      <div><a class="logo" href="index.html"><img src="${LOGO}" alt="Generate Design"></a>
        <p style="max-width:34ch;margin:0">A full-service creative agency in Raleigh, NC, putting brands in motion since 1998.</p>
        <div class="soc">
          <a href="${CONTACT.main}" aria-label="Main website">${ic.web}</a>
          <a href="tel:+1${CONTACT.phone.replace(/-/g, "")}" aria-label="Call ${esc(CONTACT.phone)}">${ic.phone}</a>
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}" aria-label="Directions">${ic.pin}</a>
        </div></div>
      <div><h4>Explore</h4><ul><li><a href="index.html">Home</a></li><li><a href="work.html">All work</a></li><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h4>Disciplines</h4><ul>${DISCIPLINES.map(d => `<li><a href="work.html#${key(d)}">${d}</a></li>`).join("")}</ul></div>
      <div><h4>Visit the studio</h4><p style="margin:0 0 12px">${esc(CONTACT.address)}</p><a href="tel:+1${CONTACT.phone.replace(/-/g, "")}" style="color:#fff;font:700 18px var(--display)">${esc(CONTACT.phone)}</a></div>
    </div>
    <div class="giant" aria-hidden="true">Generate Design</div>
    <div class="base"><span>© ${new Date().getFullYear()} Generate Design. All rights reserved.</span><a href="../index.html">← All versions</a></div>
  </div>`;
  document.body.append(ftr);

  /* glass project card */
  GD.card = (p, extra = "") => {
    const src = p.thumb || p.gallery[0];
    return `<a class="pc glow-border rv ${extra}" href="project.html?p=${encodeURIComponent(p.slug)}" data-s="${esc(p.slug)}" data-d="${p.disciplines.map(key).join(" ")}" data-q="${esc((p.title + " " + p.client + " " + p.disciplines.join(" ")).toLowerCase())}">
      <div class="im">${src ? `<img src="${esc(src)}" alt="${esc(p.title)} — ${esc(p.disciplines.join(", "))} by Generate Design" loading="lazy">` : `<div class="noimg">${esc(p.title)}</div>`}<span class="tagf">${esc(p.disciplines[0])}</span><span class="peek">View project ${arrow}</span></div>
      <div class="bd"><div><h3>${esc(p.title)}</h3><span class="cl">${esc(p.client)}</span></div><span class="go">${arrow}</span></div>
    </a>`;
  };
  GD.tile = GD.card;

  /* image fallback */
  document.addEventListener("error", e => {
    const img = e.target;
    if (img.tagName !== "IMG" || img.dataset.failed) return;
    img.dataset.failed = 1;
    if (img.closest(".logo")) { img.replaceWith(Object.assign(document.createElement("b"), { textContent: "Generate Design", style: "color:#fff;font:800 19px var(--display);letter-spacing:-.02em" })); return; }
    if (!img.alt) { img.style.visibility = "hidden"; return; }
    const box = document.createElement("div");
    box.className = "noimg"; box.style.cssText = "position:absolute;inset:0";
    box.textContent = img.alt.split(" — ")[0].split(" by ")[0];
    img.replaceWith(box);
  }, true);

  /* scroll reveal fallback (fancy.js takes over when animation libraries load) */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
  GD.reveal = () => document.querySelectorAll(".rv:not(.in)").forEach(el => io.observe(el));
  GD.reveal();
}
