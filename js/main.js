/* Martlsoft – Seitenlogik. Inhalte der Apps stehen in apps.js. */
(function () {
  let io; // Beobachter fürs Einblenden, siehe observe() unten
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const status = (s) => ({
    play: { text: T("st_play"), cls: "play" },
    bald: { text: T("st_bald"), cls: "soon" },
    apk: { text: T("st_apk"), cls: "apk" },
    windows: { text: T("st_windows"), cls: "win" },
    soon: { text: T("st_soon"), cls: "soon" }
  }[s] || { text: T("st_bald"), cls: "soon" });
  const cat_ = (c) => T("cat_" + c);

  /* Kopfzeile: beim Scrollen weiß, Menü auf dem Handy */
  const header = $(".header");
  const onScroll = () => header && header.classList.toggle("solid", window.scrollY > 30 || header.dataset.solid === "1");
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const burger = $(".burger"), nav = $(".nav");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
    });
    nav.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });
  }

  /* Jahr in der Fußzeile */
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* Fußzeile: App-Liste */
  const footApps = $("#footApps");
  if (footApps) footApps.innerHTML = APPS.map((a) => `<li><a href="app.html?id=${esc(a.id)}">${esc(a.name)}</a></li>`).join("");

  /* ---------- Startseite ---------- */
  const grid = $("#appGrid");
  if (grid) {
    // Handy im Hero mit allen App-Symbolen
    const home = $("#homeIcons");
    if (home) {
      const icons = APPS.slice(0, 11).map((a) => `<a href="app.html?id=${esc(a.id)}"><img src="${esc(a.icon)}" alt="">${esc(a.name.replace(/^MaKi-|^Maki-/, ""))}</a>`);
      icons.push(`<a href="#apps"><span class="ph">+</span>${esc(T("soonMore"))}</a>`);
      home.innerHTML = icons.join("");
    }
    const clock = $("#clock"), date = $("#date");
    const tick = () => {
      const d = new Date();
      if (clock) clock.textContent = d.toLocaleTimeString(I18N.lang, { hour: "2-digit", minute: "2-digit" });
      if (date) date.textContent = d.toLocaleDateString(I18N.lang, { weekday: "long", day: "numeric", month: "long" });
    };
    tick(); setInterval(tick, 10000);

    // Zahl der Apps hochzählen
    const count = $("#appCount");
    if (count) {
      let n = 0; const target = APPS.length;
      const step = () => { n++; count.textContent = n; if (n < target) setTimeout(step, 180); };
      count.textContent = "0"; setTimeout(step, 500);
    }

    // Filter (erscheinen automatisch, sobald es mehrere Kategorien gibt)
    const cats = [...new Set(APPS.map((a) => a.category))];
    const chips = $("#chips"), search = $("#search");
    let cat = "Alle", q = "";
    if (cats.length > 1) {
      chips.innerHTML = ["Alle", ...cats].map((c) => `<button class="chip${c === "Alle" ? " on" : ""}" data-cat="${esc(c)}">${esc(c === "Alle" ? T("all") : cat_(c))}</button>`).join("");
      chips.addEventListener("click", (e) => {
        const b = e.target.closest(".chip"); if (!b) return;
        cat = b.dataset.cat;
        chips.querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x === b));
        render();
      });
    }
    if (search) search.addEventListener("input", () => { q = search.value.trim().toLowerCase(); render(); });

    function card(a) {
      const st = status(a.status);
      return `<a class="card reveal" href="app.html?id=${esc(a.id)}">
        ${a.art ? `<div class="card-art"><img src="${esc(a.art)}" alt="" loading="lazy"></div>` : ""}
        ${a.neu ? `<span class="neu">${esc(T("isNew"))}</span>` : ""}
        <div class="card-top"><img src="${esc(a.icon)}" alt="${esc(T("symbol", { n: a.name }))}"><div><h3>${esc(a.name)}</h3><span class="tag">${esc(a.tagline)}</span></div></div>
        <p>${esc(a.short)}</p>
        <div class="card-foot"><span class="badge ${st.cls}">${esc(a.badge || st.text)}</span><span class="more">${esc(T("view"))}</span></div>
      </a>`;
    }
    function render() {
      const list = APPS.filter((a) =>
        (cat === "Alle" || a.category === cat) &&
        (!q || (a.name + " " + a.tagline + " " + a.short + " " + cat_(a.category)).toLowerCase().includes(q)));
      let html = list.map(card).join("");
      if (!list.length) html = `<div class="empty">${esc(T("noApp"))}</div>`;
      else if (cat === "Alle" && !q) html += `<div class="card soon reveal"><div class="plus">+</div><b>${esc(T("moreWork"))}</b><span>${esc(T("checkBack"))}</span></div>`;
      grid.innerHTML = html;
      observe();
    }
    render();
  }

  const MAIL = `<a href="mailto:service@martlsoft.com">service@martlsoft.com</a>`;

  /* Schritt-für-Schritt-Anleitung (Texte aus apps.js dürfen <b>, <a>, <code> enthalten) */
  function guideHtml(g) {
    return `<section class="guide" id="anleitung">
      <div class="guide-head reveal">
        <span class="eyebrow">${esc(T("stepByStep"))}</span>
        <h2>${esc(g.title)}</h2>
        <p class="lead">${g.intro}</p>
      </div>
      ${g.need ? `<div class="guide-need reveal"><b>${esc(T("needThis"))}</b><ul>${g.need.map((n) => `<li>${n}</li>`).join("")}</ul></div>` : ""}
      ${g.tip ? `<div class="guide-tip reveal">💡 ${g.tip}</div>` : ""}
      <ol class="steps">
        ${g.steps.map((s, i) => `<li class="step reveal">
          <span class="num">${i + 1}</span>
          <div><h3>${esc(s.title)}</h3><p>${s.text}</p>${s.note ? `<p class="note">⚠️ ${s.note}</p>` : ""}</div>
        </li>`).join("")}
      </ol>
      ${g.faq ? `<div class="faq reveal"><h3>${esc(T("faq"))}</h3>${g.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${f.a}</p></details>`).join("")}</div>` : ""}
      <p class="guide-help reveal">${T("help", { mail: MAIL })}</p>
    </section>`;
  }

  /* Download-Bereich für Windows-Programme (Texte aus apps.js dürfen <b> enthalten) */
  function downloadHtml(a) {
    const d = a.download;
    const name = (f) => f.split("/").pop();
    return `<section class="dl" id="download">
      <div class="reveal">
        <span class="eyebrow">${esc(T("download"))}</span>
        <h2>${esc(T("dlTitle", { n: a.name }))}</h2>
        <p class="lead">${esc(T("dlLead", { v: d.version, d: d.date }))}</p>
      </div>
      <div class="dl-grid">
        ${d.files.map((f, i) => `<div class="dl-card reveal${i === 0 ? " main" : ""}">
          <div class="dl-head"><h3>${esc(f.label)}</h3>${f.hint ? `<span class="dl-hint">${esc(f.hint)}</span>` : ""}</div>
          <p>${f.text}</p>
          <a class="btn ${i === 0 ? "btn-lemon" : "btn-blue"}" href="${esc(f.file)}" download>⬇ ${esc(name(f.file))}</a>
          <div class="dl-meta">${esc(f.size)}</div>
          ${f.sha256 ? `<div class="dl-hash"><span>${esc(T("sha"))}</span><code title="${esc(T("shaTitle"))}">${esc(f.sha256)}</code></div>` : ""}
        </div>`).join("")}
      </div>
      <div class="dl-info">
        <div class="box reveal"><h3>${esc(T("howTo"))}</h3><ol class="dl-steps">${d.steps.map((s) => `<li>${s}</li>`).join("")}</ol></div>
        <div class="box reveal"><h3>${esc(T("reqs"))}</h3><p>${esc(d.requirements)}</p>
          <h3>${esc(T("verify"))}</h3><p>${T("verifyText", { n: esc(a.name) })}</p>
          <h3>${esc(T("licence"))}</h3><p>${T("licenceText")}</p>
          <p><a href="datenschutz.html#${esc(a.id)}">${esc(T("privacy"))}</a> · <a href="lizenz.html">${esc(T("licence"))}</a> · <a href="impressum.html">${esc(T("imprint"))}</a> · ${esc(T("questions"))}: ${MAIL}</p></div>
      </div>
    </section>`;
  }

  /* ---------- App-Unterseite ---------- */
  const detail = $("#appDetail");
  if (detail) {
    const id = new URLSearchParams(location.search).get("id");
    const a = APPS.find((x) => x.id === id);
    if (!a) {
      $("#appHero").innerHTML = `<h1>${esc(T("notFound"))}</h1><p><a class="btn btn-light" href="index.html#apps">${esc(T("toAll"))}</a></p>`;
      detail.remove();
    } else {
      document.title = `${a.name} – ${a.tagline} | Martlsoft`;
      const meta = $('meta[name="description"]'); if (meta) meta.content = a.short;
      if (a.art) {
        const hero = $(".hero");
        hero.classList.add("art");
        hero.insertAdjacentHTML("afterbegin", `<img class="hero-bg" src="${esc(a.art)}" alt="">`);
      }
      const st = status(a.status);
      const playBtn = (a.status === "windows" || a.status === "apk") && a.download
        ? `<a class="btn btn-lemon" href="#download">${esc(T("freeDl"))}</a>`
        : a.status === "play" && a.play
        ? `<a class="btn btn-lemon" href="${esc(a.play)}" target="_blank" rel="noopener">${esc(T("getPlay"))}</a>`
        : `<span class="btn btn-light" aria-disabled="true">${esc(a.status === "apk" ? T("notYet") : a.status === "soon" ? T("st_soon") : T("st_bald"))}</span>`;
      // Windows-Download, dazu Android bei Google Play oder angekündigt
      const androidBtn = a.status !== "windows" ? ""
        : a.play ? `<a class="btn btn-light" href="${esc(a.play)}" target="_blank" rel="noopener">${esc(T("getPlay"))}</a>`
        : a.playSoon ? `<span class="btn btn-light" aria-disabled="true">${esc(T("st_bald"))}</span>` : "";
      // Windows-Version im Microsoft Store
      const msBtn = a.msstore ? `<a class="btn btn-light" href="${esc(a.msstore)}" target="_blank" rel="noopener">${esc(T("getMs"))}</a>` : "";
      $("#appHero").innerHTML = `
        <a class="crumb" href="index.html#apps">${esc(T("back"))}</a>
        <div class="app-hero">
          <img src="${esc(a.icon)}" alt="${esc(T("symbol", { n: a.name }))}">
          <div><h1>${esc(a.name)}</h1><div class="tag">${esc(a.tagline)} · ${esc(cat_(a.category))}</div>
          <div class="btns">${playBtn}${androidBtn}${msBtn}${a.guide ? `<a class="btn btn-lemon" href="#anleitung">📖 ${esc(a.guide.button || T("guide"))}</a>` : ""}<a class="btn btn-ghost" href="datenschutz.html#${esc(a.id)}">${esc(T("privacy"))}</a></div></div>
        </div>`;

      const shots = (a.screenshots || []).length
        ? a.screenshots.map((s) => `<img${/-pc-/.test(s) || (a.platform === "windows" && !/-handy-/.test(s)) ? ' class="wide"' : ""} src="${esc(s)}" alt="Screenshot ${esc(a.name)}" loading="lazy">`).join("")
        : [1, 2, 3].map(() => `<div class="shot-ph"><img src="${esc(a.icon)}" alt="">${esc(T("shotsSoon"))}</div>`).join("");

      detail.innerHTML = `
        <div class="detail">
          <div>
            <div class="box reveal"><span class="eyebrow">${esc(T("about"))}</span><h2>${esc(T("can", { n: a.name }))}</h2><p class="lead">${a.description}</p></div>
            <div class="box reveal"><h3>${esc(T("features"))}</h3><ul class="feat">${a.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div>
          </div>
          <div>
            ${a.banner ? `<img class="banner reveal" src="${esc(a.banner)}" alt="${esc(a.name)}">` : ""}
            <div class="box reveal" ${a.banner ? "" : 'style="margin-top:0"'}>
              <h3>${esc(T("glance"))}</h3>
              <ul class="checks">
                <li>${esc(T("noAds"))}</li>
                <li>${a.privacy ? esc(a.privacy) : a.id === "maki-translator" ? esc(T("toAI")) : esc(T("noNet"))}</li>
                <li>${esc(a.download ? T("version", { v: a.download.version, d: a.download.date }) : st.text)}</li>
                <li>${a.platformText ? esc(a.platformText) : esc(a.platform === "windows" ? T("forWin") : T("forAndroid"))}</li>
                ${a.guide ? `<li><a class="guide-link" href="#anleitung">${esc(T("longGuide"))}</a></li>` : ""}
              </ul>
            </div>
          </div>
        </div>
        ${a.download ? downloadHtml(a) : ""}
        ${a.guide ? guideHtml(a.guide) : ""}
        <div style="margin-top:60px" class="reveal"><span class="eyebrow">${esc(T("screenshots"))}</span><div class="shots">${shots}</div></div>
        ${APPS.length > 1 ? `<div style="margin-top:50px" class="reveal"><span class="eyebrow">${esc(T("moreApps"))}</span><div class="others">${APPS.filter((x) => x.id !== a.id).map((x) => `<a class="mini" href="app.html?id=${esc(x.id)}"><img src="${esc(x.icon)}" alt=""><span><b>${esc(x.name)}</b><small>${esc(x.tagline)}</small></span></a>`).join("")}</div></div>` : ""}`;
    }
  }

  /* ---------- Einblenden beim Scrollen ---------- */
  function observe() {
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    io = io || new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((e, i) => { e.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(e); });
  }
  observe();
})();
