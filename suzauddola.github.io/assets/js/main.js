/* Renders the site from assets/js/data.js and adds the interactive bits.
   You normally never need to edit this file. */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var $ = function (s) { return document.querySelector(s); };
  var el = function (tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* ---------- Icons ---------- */
  var ICONS = {
    scholar: '<path d="M12 3 1 9l11 6 9-4.9V17"/><path d="M5 11.2V16c0 1.7 3.1 3 7 3s7-1.3 7-3v-4.8"/>',
    orcid: '<circle cx="12" cy="12" r="10"/><path d="M8.5 8v8M8.5 6v.01M11.5 8v8h2.2a4 4 0 0 0 0-8z"/>',
    researchgate: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 17V8h3a2.5 2.5 0 0 1 0 5H8m3 0 3 4"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3h3M3 3v3M21 3h-3M21 3v3M3 21h3M3 21v-3M21 21h-3M21 21v-3"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.2-6.1 2.4-.5 4.9-2 5.8-3.9"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>'
  };
  var svg = function (name) { return '<svg viewBox="0 0 24 24">' + (ICONS[name] || "") + "</svg>"; };

  /* ---------- Hero ---------- */
  var P = D.profile;
  document.title = P.name + " — " + P.title + ", " + "Computer Vision & Deep Learning";
  $("#heroAffil").textContent = P.affiliation;
  $("#heroName").innerHTML = esc(P.name) + (P.nameAlt ? "<small>" + esc(P.nameAlt) + "</small>" : "");
  $("#heroTitle").textContent = P.title;
  $("#heroPhoto").src = P.photo;

  var linkHTML = D.links.map(function (l) {
    var ext = l.url.indexOf("mailto:") === 0 ? "" : ' target="_blank" rel="noopener"';
    return '<a class="pill" href="' + esc(l.url) + '"' + ext + ">" + svg(l.icon) + esc(l.name) + "</a>";
  }).join("");
  $("#heroLinks").innerHTML = linkHTML;
  $("#footLinks").innerHTML = linkHTML;
  $("#mailBtn").href = "mailto:" + P.email;
  var scholar = D.links.find(function (l) { return l.icon === "scholar"; });
  if (scholar) $("#scholarLink").href = scholar.url;

  // CV button: hide it unless the PDF exists in the repo
  var cvBtn = $("#cvBtn");
  cvBtn.href = P.cvFile;
  if (location.protocol.indexOf("http") === 0) {
    fetch(P.cvFile, { method: "HEAD" }).then(function (r) { if (!r.ok) cvBtn.style.display = "none"; })
      .catch(function () { cvBtn.style.display = "none"; });
  }

  // Typing animation
  (function typer() {
    var words = P.rotating, w = 0, i = 0, del = false, t = $("#typed");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { t.textContent = words[0]; return; }
    (function tick() {
      var word = words[w];
      t.textContent = word.slice(0, i);
      if (!del && i < word.length) { i++; setTimeout(tick, 70); }
      else if (!del) { del = true; setTimeout(tick, 1600); }
      else if (i > 0) { i--; setTimeout(tick, 35); }
      else { del = false; w = (w + 1) % words.length; setTimeout(tick, 300); }
    })();
  })();

  // Stats with count-up
  $("#stats").innerHTML = D.stats.map(function (s) {
    return '<div class="stat reveal"><b data-to="' + s.value + '" data-suffix="' + (s.suffix || "") + '">0</b><span>' + esc(s.label) + "</span></div>";
  }).join("");

  /* ---------- About & news ---------- */
  $("#bio").innerHTML = P.bio.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  var fmtDate = function (d) {
    var m = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    var parts = String(d).split("-");
    return parts[1] ? m[+parts[1] - 1] + " " + parts[0] : parts[0];
  };
  $("#news").innerHTML = D.news.map(function (n) {
    return "<li><time>" + fmtDate(n.date) + "</time>" + n.text + "</li>";
  }).join("");

  /* ---------- Research ---------- */
  $("#researchCards").innerHTML = D.research.map(function (r) {
    return '<div class="card reveal"><div class="ic">' + svg(r.icon) + "</div><h3>" + esc(r.title) + "</h3><p>" + esc(r.text) + "</p></div>";
  }).join("");

  /* ---------- Publications ---------- */
  var TYPE_LABEL = { journal: "Journal", conference: "Conference", preprint: "Preprint", review: "Under review" };
  var pubs = D.publications.slice().sort(function (a, b) {
    var order = function (p) { return p.type === "review" ? 1 : 0; };
    return order(a) - order(b) || b.year - a.year;
  });
  var state = { type: "all", year: null, q: "" };

  var highlight = function (authors) {
    var out = esc(authors);
    D.myNames.forEach(function (n) { out = out.split(esc(n)).join("<b>" + esc(n) + "</b>"); });
    return out;
  };
  var linkFor = function (p) {
    return p.url || "https://scholar.google.com/scholar?q=" + encodeURIComponent('"' + p.title + '"');
  };
  var citation = function (p) {
    return p.authors.replace(/\*/g, "") + " (" + p.year + "). " + p.title + ". " + p.venue + "." + (p.url ? " " + p.url : "");
  };

  var filters = [{ k: "all", label: "All" }, { k: "first", label: "First author" }]
    .concat(Object.keys(TYPE_LABEL).map(function (k) { return { k: k, label: TYPE_LABEL[k] }; }))
    .filter(function (f) {
      return f.k === "all" || f.k === "first" ? true : pubs.some(function (p) { return p.type === f.k; });
    });
  var countFor = function (k) {
    return pubs.filter(function (p) { return k === "all" || (k === "first" ? p.firstAuthor : p.type === k); }).length;
  };
  $("#pubFilters").innerHTML = filters.map(function (f) {
    return '<button class="chip' + (f.k === "all" ? " on" : "") + '" data-k="' + f.k + '">' + f.label + '<span class="n">' + countFor(f.k) + "</span></button>";
  }).join("");
  $("#pubFilters").addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    state.type = b.dataset.k;
    document.querySelectorAll("#pubFilters .chip").forEach(function (c) { c.classList.toggle("on", c === b); });
    renderPubs();
  });
  $("#pubSearch").addEventListener("input", function (e) { state.q = e.target.value.trim().toLowerCase(); renderPubs(); });

  // Year chart (published work only)
  var byYear = {};
  pubs.forEach(function (p) { if (p.type !== "review") byYear[p.year] = (byYear[p.year] || 0) + 1; });
  var years = Object.keys(byYear).sort();
  var maxN = Math.max.apply(null, years.map(function (y) { return byYear[y]; }));
  $("#pubChart").innerHTML = years.map(function (y) {
    return '<div class="bar" data-y="' + y + '" title="' + byYear[y] + " paper(s) in " + y + ' — click to filter" style="height:' + (byYear[y] / maxN * 100) + '%"><em>' + byYear[y] + "</em><i>" + y + "</i></div>";
  }).join("");
  $("#pubChart").addEventListener("click", function (e) {
    var b = e.target.closest(".bar"); if (!b) return;
    state.year = state.year === +b.dataset.y ? null : +b.dataset.y;
    document.querySelectorAll(".bar").forEach(function (x) { x.classList.toggle("on", +x.dataset.y === state.year); });
    renderPubs();
  });

  function renderPubs() {
    var list = pubs.filter(function (p) {
      if (state.type === "first" && !p.firstAuthor) return false;
      if (state.type !== "all" && state.type !== "first" && p.type !== state.type) return false;
      if (state.year && p.year !== state.year) return false;
      if (state.q) {
        var hay = (p.title + " " + p.authors + " " + p.venue + " " + (p.tags || []).join(" ")).toLowerCase();
        if (hay.indexOf(state.q) < 0) return false;
      }
      return true;
    });
    var ol = $("#pubList");
    if (!list.length) { ol.innerHTML = '<li class="empty">No publications match this filter.</li>'; return; }
    ol.innerHTML = list.map(function (p, i) {
      var tags = '<span class="tag type">' + TYPE_LABEL[p.type] + "</span>" +
        (p.firstAuthor ? '<span class="tag first">First author</span>' : "") +
        (p.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("");
      return '<li class="pub" style="animation-delay:' + i * 30 + 'ms"><div class="pub-year">' + (p.type === "review" ? "In review" : p.year) + "</div><div>" +
        '<p class="pub-title"><a href="' + esc(linkFor(p)) + '" target="_blank" rel="noopener">' + esc(p.title) + "</a></p>" +
        '<p class="pub-authors">' + highlight(p.authors) + "</p>" +
        '<p class="pub-venue">' + esc(p.venue) + "</p>" +
        '<div class="pub-meta">' + tags + '<button class="cite-btn" data-i="' + pubs.indexOf(p) + '">Copy citation</button></div>' +
        "</div></li>";
    }).join("");
  }
  $("#pubList").addEventListener("click", function (e) {
    var b = e.target.closest(".cite-btn"); if (!b) return;
    var text = citation(pubs[+b.dataset.i]);
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
      .then(function () { toast("Citation copied"); })
      .catch(function () { window.prompt("Copy citation:", text); });
  });
  renderPubs();

  /* ---------- Timeline ---------- */
  var KIND = { all: "All", work: "Industry", teach: "Academic & teaching", edu: "Education" };
  $("#expFilters").innerHTML = Object.keys(KIND).map(function (k) {
    return '<button class="chip' + (k === "all" ? " on" : "") + '" data-k="' + k + '">' + KIND[k] + "</button>";
  }).join("");
  function renderTimeline(kind) {
    $("#timeline").innerHTML = D.experience.filter(function (x) { return kind === "all" || x.kind === kind; })
      .map(function (x, i) {
        return '<div class="tl ' + x.kind + '" style="animation-delay:' + i * 40 + 'ms"><div class="tl-head"><h3>' + esc(x.role) +
          '</h3><span class="tl-period">' + esc(x.period) + "</span></div>" +
          '<p class="org">' + esc(x.org) + ' <span class="muted">· ' + esc(x.place) + "</span></p><p>" + esc(x.text) + "</p></div>";
      }).join("");
  }
  $("#expFilters").addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    document.querySelectorAll("#expFilters .chip").forEach(function (c) { c.classList.toggle("on", c === b); });
    renderTimeline(b.dataset.k);
  });
  renderTimeline("all");

  /* ---------- Awards / skills / languages ---------- */
  $("#awardList").innerHTML = D.awards.map(function (a) {
    return "<li class=\"reveal\">" + svg("award") + "<div><b>" + esc(a.title) + "</b><span>" + esc(a.org) + " · " + esc(a.year) + "</span></div></li>";
  }).join("");
  $("#skillGroups").innerHTML = D.skills.map(function (g) {
    return '<div class="skill-group"><h4>' + esc(g.group) + '</h4><div class="chips">' +
      g.items.map(function (s) { return '<span class="skill">' + esc(s) + "</span>"; }).join("") + "</div></div>";
  }).join("");
  $("#langBars").innerHTML = D.languages.map(function (l) {
    return '<div class="lang"><div class="lang-top"><b>' + esc(l.name) + "</b><span>" + esc(l.level) +
      '</span></div><div class="lang-bar"><i data-w="' + l.pct + '"></i></div></div>';
  }).join("");

  /* ---------- Footer ---------- */
  $("#year").textContent = new Date().getFullYear();
  var lm = new Date(document.lastModified);
  $("#updated").textContent = isNaN(lm) ? "" : lm.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

  /* ---------- Theme ---------- */
  $("#themeToggle").addEventListener("click", function () {
    var t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch (e) {}
  });

  /* ---------- Mobile menu ---------- */
  $("#menuBtn").addEventListener("click", function () { $("#navLinks").classList.toggle("open"); });
  $("#navLinks").addEventListener("click", function (e) { if (e.target.tagName === "A") $("#navLinks").classList.remove("open"); });

  /* ---------- Scroll: progress, nav, active link ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navA = document.querySelectorAll(".nav-links a");
  function onScroll() {
    var h = document.documentElement;
    $("#progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
    $("#nav").classList.toggle("scrolled", h.scrollTop > 10);
    var cur = "";
    sections.forEach(function (s) { if (s.getBoundingClientRect().top < 120) cur = s.id; });
    navA.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + cur); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal + counters + language bars ---------- */
  function countUp(b) {
    var to = +b.dataset.to, suf = b.dataset.suffix, start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / 1200, 1);
      b.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suf : "");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("in"); });
    document.querySelectorAll("b[data-to]").forEach(function (b) { b.textContent = b.dataset.to + b.dataset.suffix; });
    document.querySelectorAll("i[data-w]").forEach(function (i) { i.style.width = i.dataset.w + "%"; });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        var b = en.target.querySelector("b[data-to]"); if (b) countUp(b);
        io.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach(function (n) { io.observe(n); });
    var lio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.querySelectorAll("i[data-w]").forEach(function (i) { i.style.width = i.dataset.w + "%"; });
        lio.unobserve(en.target);
      });
    }, { threshold: 0.3 });
    lio.observe($("#langBars"));
  }

  /* ---------- Toast ---------- */
  var toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = el("div", "toast"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove("show"); }, 1800);
  }

  /* ---------- Hero background: drifting neural-network graph ---------- */
  (function net() {
    var c = $("#netCanvas"), ctx = c.getContext("2d");
    if (!ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var nodes = [], W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(W * H / 16000);
      nodes = [];
      for (var i = 0; i < n; i++) nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 });
    }
    size(); window.addEventListener("resize", size);
    var visible = true;
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(c);
    (function frame() {
      requestAnimationFrame(frame);
      if (!visible) return;
      var col = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = col; ctx.strokeStyle = col;
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
          if (d < 12000) { ctx.globalAlpha = (1 - d / 12000) * .35; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.globalAlpha = .6; ctx.beginPath(); ctx.arc(a.x, a.y, 1.8, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    })();
  })();
})();
