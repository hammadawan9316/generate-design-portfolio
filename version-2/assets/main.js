{
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page || "";
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const mark = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M24 24c0-8 6-14 14-14M24 24c8 0 14 6 14 14M24 24c0 8-6 14-14 14M24 24c-8 0-14-6-14-14"/></svg>';
  const key = d => d.toLowerCase().replace(/ /g, "-");
  window.GD = { esc, arrow, mark, key };

  /* living gradient mesh */
  const mesh = document.createElement("div");
  mesh.className = "mesh"; mesh.setAttribute("aria-hidden", "true"); mesh.innerHTML = "<i></i><i></i><i></i>";
  document.body.prepend(mesh);

  /* header */
  const links = [["index.html", "Home", "home"], ["work.html", "Work", "work"], ["about.html", "Studio", "about"], ["contact.html", "Contact", "contact"]];
  const hdr = document.createElement("header");
  hdr.className = "hdr";
  hdr.innerHTML = `<div class="wrap"><div class="bar">
    <a class="logo" href="index.html" aria-label="Generate Design portfolio home"><img src="assets/logo-dark.png" alt="Generate Design — putting brands in motion"></a>
    <nav class="nav" aria-label="Main">${links.map(([h, t, k]) => `<a href="${h}" class="${k === page ? "on" : ""}">${t}</a>`).join("")}</nav>
    <a class="btn" href="contact.html">Let's talk <span class="ar">${arrow}</span></a>
    <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mnav"><span></span><span></span></button>
  </div></div>`;
  const mnav = document.createElement("nav");
  mnav.className = "mnav"; mnav.id = "mnav"; mnav.setAttribute("aria-label", "Mobile");
  mnav.innerHTML = links.map(([h, t]) => `<a href="${h}">${t === "Work" ? "<em>Work</em>" : t}</a>`).join("") + `<a class="btn" href="contact.html">Let's talk <span class="ar">${arrow}</span></a>`;
  document.body.prepend(hdr, mnav);
  const burger = hdr.querySelector(".burger");
  burger.addEventListener("click", () => {
    const open = mnav.classList.toggle("open");
    burger.classList.toggle("x", open); burger.setAttribute("aria-expanded", open);
    document.documentElement.style.overflow = open ? "hidden" : "";
  });
  const onScroll = () => hdr.classList.toggle("solid", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* outline buttons: fill grows from the pointer position */
  document.addEventListener("pointerover", e => {
    const b = e.target.closest(".btn-o"); if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty("--x", e.clientX - r.left + "px"); b.style.setProperty("--y", e.clientY - r.top + "px");
  });

  /* footer */
  const ftr = document.createElement("footer");
  ftr.className = "ftr";
  ftr.innerHTML = `<div class="wrap"><div class="card clay">
    <div class="cols">
      <div><a class="logo" href="index.html"><img src="assets/logo-dark.png" alt="Generate Design — putting brands in motion" style="height:54px"></a>
        <p style="max-width:34ch;margin:16px 0 0">A full-service creative agency in Raleigh, NC, putting brands in motion since 1998.</p></div>
      <div><h4>Explore</h4><ul><li><a href="index.html">Home</a></li><li><a href="work.html">All work</a></li><li><a href="about.html">Studio</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h4>Disciplines</h4><ul>${DISCIPLINES.map(d => `<li><a href="work.html#${key(d)}">${d}</a></li>`).join("")}</ul></div>
      <div><h4>Say hello</h4><p style="margin:0 0 10px">${esc(CONTACT.address)}</p><a href="tel:+1${CONTACT.phone.replace(/-/g, "")}" style="color:var(--ink);font:800 20px var(--display)">${esc(CONTACT.phone)}</a>
        <p style="margin:14px 0 0"><a href="${CONTACT.main}" style="color:var(--copper)">generatedesign.com ↗</a></p></div>
    </div>
    <div class="giant" aria-hidden="true"><span>Generate Design</span></div>
    <div class="base"><span>© ${new Date().getFullYear()} Generate Design. All rights reserved.</span><a href="../index.html">← All versions</a></div>
  </div></div>`;
  document.body.append(ftr);

  /* clay project card */
  GD.card = (p, extra = "") => {
    const src = p.thumb || p.gallery[0];
    return `<a class="pc rv ${extra}" href="project.html?p=${encodeURIComponent(p.slug)}" data-s="${esc(p.slug)}" data-d="${p.disciplines.map(key).join(" ")}" data-q="${esc((p.title + " " + p.client + " " + p.disciplines.join(" ")).toLowerCase())}">
      <div class="im">${src ? `<img src="${esc(src)}" alt="${esc(p.title)} — ${esc(p.disciplines.join(", "))} by Generate Design" loading="lazy">` : `<div class="noimg" style="position:absolute;inset:0">${esc(p.title)}</div>`}
        <span class="tg">${esc(p.disciplines[0])}</span><span class="sticker">${arrow}</span></div>
      <div class="bd"><h3>${esc(p.title)}</h3><span class="cl">${esc(p.client)}</span></div>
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

  /* reveal fallback (fancy.js takes over when the animation libraries load) */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
  GD.reveal = () => document.querySelectorAll(".rv:not(.in)").forEach(el => io.observe(el));
  GD.reveal();
}
