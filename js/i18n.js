/* Martlsoft – Sprachen. Deutsch steht direkt in den HTML-Seiten und in apps.js;
   die anderen Sprachen liegen in js/lang/<code>.js (Oberfläche und App-Texte) und
   i18n/<code>/<seite>.html (Impressum, Datenschutz, Lizenz). Fehlt ein Text, bleibt er deutsch. */
(function () {
  const VERSION = "14"; // nach Textänderungen hochzählen, damit Browser neu laden
  const LANGS = { de: "Deutsch", en: "English", fr: "Français", es: "Español", it: "Italiano", "pt-BR": "Português (Brasil)", "pt-PT": "Português (Portugal)" };

  const DE = {
    st_play: "Bei Google Play", st_bald: "Bald bei Google Play", st_apk: "Als Android-App", st_windows: "Für Windows · Download", st_soon: "Bald verfügbar",
    soonMore: "Bald mehr", all: "Alle",
    cat_Alltag: "Alltag", cat_Werkzeuge: "Werkzeuge", cat_Audio: "Audio", cat_Kommunikation: "Kommunikation", cat_Lesen: "Lesen", cat_Lernen: "Lernen",
    noApp: "Keine App gefunden. Probier einen anderen Suchbegriff.", moreWork: "Weitere Apps in Arbeit", checkBack: "Schau bald wieder vorbei.",
    isNew: "Neu", symbol: "Symbol {n}", view: "Ansehen",
    stepByStep: "Schritt für Schritt", needThis: "Das brauchst du:", faq: "Häufige Fragen", help: "Du kommst nicht weiter? Schreib mir einfach: {mail}. Ich helfe dir gern.",
    download: "Download", dlTitle: "{n} herunterladen", dlLead: "Version {v} · {d} · kostenlos, ohne Werbung, ohne Anmeldung",
    sha: "Prüfsumme (SHA-256)", shaTitle: "Zum Markieren doppelklicken", howTo: "So geht’s", reqs: "Voraussetzungen", verify: "Echtheit prüfen",
    verifyText: "Lade {n} nur hier von martlsoft.com. Wer sichergehen will: In PowerShell <code>Get-FileHash Dateiname</code> eingeben und mit der Prüfsumme oben vergleichen. Stimmt sie nicht überein, die Datei bitte nicht starten.",
    licence: "Lizenz", licenceText: "Kostenlos für private und berufliche Nutzung. Weitergabe nur über martlsoft.com – Details in den <a href=\"lizenz.html\">Lizenzbedingungen</a>.",
    privacy: "Datenschutz", imprint: "Impressum", questions: "Fragen",
    notFound: "App nicht gefunden", toAll: "Zu allen Apps", back: "← Alle Apps", freeDl: "⬇ Kostenlos herunterladen", getPlay: "▶ Bei Google Play laden", getMs: "▶ Im Microsoft Store laden",
    notYet: "Noch nicht im Play Store", guide: "Anleitung", shotsSoon: "Screenshots folgen", about: "Über die App", can: "Das kann {n}", features: "Funktionen",
    glance: "Auf einen Blick", noAds: "Keine Werbung", toAI: "Texte gehen nur zum Übersetzen an die KI", noNet: "Kein Internetzugriff, keine Datensammlung",
    version: "Version {v} · {d}", forWin: "Für Windows 10 und 11", forAndroid: "Für Android", longGuide: "Ausführliche Anleitung", screenshots: "Screenshots", moreApps: "Weitere Apps",
    language: "Sprache"
  };

  const norm = (code) => {
    if (!code) return null;
    const c = String(code).toLowerCase();
    if (c.startsWith("pt")) return c === "pt-pt" ? "pt-PT" : c === "pt" || c === "pt-br" ? "pt-BR" : "pt-PT";
    return Object.keys(LANGS).find((k) => k === c.split("-")[0]) || null;
  };
  const store = {
    get() { try { return localStorage.getItem("lang"); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem("lang", v); } catch (e) { /* Speichern gesperrt: dann nur für diese Seite */ } }
  };

  const wanted = norm(new URLSearchParams(location.search).get("lang"));
  const browser = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]).filter(Boolean);
  const lang = wanted || norm(store.get()) || browser.map(norm).find(Boolean) || (browser.length ? "en" : "de");
  if (wanted) store.set(wanted);

  window.I18N = { lang, ui: {}, apps: {}, page: {} };
  window.T = (key, vars) => String(window.I18N.ui[key] ?? DE[key] ?? key).replace(/\{(\w+)\}/g, (m, v) => (vars && v in vars ? vars[v] : m));
  document.documentElement.lang = lang;

  // Bis die Übersetzung da ist, nichts Deutsches aufblitzen lassen
  const hide = () => (document.documentElement.style.visibility = "hidden");
  const show = () => (document.documentElement.style.visibility = "");
  if (lang !== "de") { hide(); setTimeout(show, 2500); }

  /* Sprachwahl in der Kopfzeile */
  const bar = document.querySelector(".header .wrap");
  if (bar) {
    const label = document.createElement("label");
    label.className = "lang";
    label.innerHTML = `<span aria-hidden="true">🌐</span><select id="langSelect">${Object.entries(LANGS).map(([k, v]) => `<option value="${k}" lang="${k}"${k === lang ? " selected" : ""}>${v}</option>`).join("")}</select>`;
    bar.insertBefore(label, bar.querySelector(".burger"));
    label.querySelector("select").addEventListener("change", (e) => {
      store.set(e.target.value);
      const url = new URL(location.href);
      url.searchParams.set("lang", e.target.value);
      location.href = url.toString();
    });
  }

  /* Übersetzte Felder über die deutschen aus apps.js legen */
  function mergeApps() {
    APPS.forEach((a) => {
      const t = window.I18N.apps[a.id];
      if (!t) return;
      const { download, guide, ...rest } = t;
      Object.assign(a, rest);
      if (download && a.download) {
        const { files, ...d } = download;
        Object.assign(a.download, d);
        (files || []).forEach((f, i) => a.download.files[i] && Object.assign(a.download.files[i], f));
      }
      if (guide && a.guide) Object.assign(a.guide, guide);
    });
  }

  function applyStatic() {
    const { page } = window.I18N;
    document.querySelectorAll("[data-i18n]").forEach((el) => { const v = page[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => el.dataset.i18nAttr.split(",").forEach((pair) => {
      const [attr, key] = pair.split(":"); if (page[key] != null) el.setAttribute(attr, page[key]);
    }));
    const name = document.body.dataset.page;
    if (name && page["title_" + name]) document.title = page["title_" + name];
    const meta = document.querySelector('meta[name="description"]');
    if (meta && name && page["desc_" + name]) meta.content = page["desc_" + name];
    const select = document.getElementById("langSelect"); if (select) select.setAttribute("aria-label", window.T("language"));
  }

  async function applyLegal() {
    const box = document.querySelector("[data-legal]");
    if (!box) return;
    try {
      const res = await fetch(`i18n/${lang}/${box.dataset.legal}.html?v=${VERSION}`);
      if (!res.ok) return;
      box.innerHTML = await res.text();
      box.lang = lang;
    } catch (e) { /* deutsche Fassung bleibt stehen */ }
  }

  const load = (src) => new Promise((done) => {
    const s = document.createElement("script");
    s.src = src; s.onload = done; s.onerror = done;
    document.body.appendChild(s);
  });

  (async () => {
    if (lang !== "de") {
      await load(`js/lang/${lang}.js?v=${VERSION}`);
      mergeApps();
      applyStatic();
      await applyLegal();
      show();
      const target = location.hash && document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "instant" });
    }
    await load(`js/main.js?v=${VERSION}`);
  })();
})();
