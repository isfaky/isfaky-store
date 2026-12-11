/* ISFAKY STORE — app logic. Catalogue lives in apps-data.js. */
(function () {
  "use strict";
  var APPS = window.ISFAKY_APPS || [];
  var CATS = { android: "Android Apps", pc: "PC Software", games: "Games", tools: "Online Tools", movies: "Movies & TV" };
  var HERO_TONES = ["tone-warm", "tone-green", "tone-dark", "tone-blue", "tone-purple"];

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var byId = {};
  APPS.forEach(function (a) { byId[a.id] = a; });
  var idxOf = function (a) { return APPS.indexOf(a); };

  var state = { filter: "all", query: "" };

  /* ---------- Hero carousel ---------- */
  var featured = APPS.filter(function (a) { return a.featured; });
  var track = document.getElementById("heroTrack");
  var dotsBox = document.getElementById("heroDots");
  var slide = 0, timer = null;

  function renderHero() {
    track.innerHTML = featured.map(function (a, i) {
      return '<div class="hero-slide"><div class="hero-art ' + HERO_TONES[i % HERO_TONES.length] + '">' +
        '<div class="hero-big-icon" aria-hidden="true">' + esc(a.icon) + "</div>" +
        '<div class="hero-copy"><span class="hero-kicker">FEATURED · ' + esc(CATS[a.category]) + "</span>" +
        "<h1>" + esc(a.name) + "</h1><p>" + esc(a.description) + "</p></div>" +
        '<div class="hero-bottom"><span class="product-art ' + esc(a.art) + '">' + esc(a.icon) + "</span>" +
        '<span class="featured-name"><strong>' + esc(a.name) + "</strong><small>" + esc(a.developer) + " · " + esc(a.platform) + "</small></span>" +
        '<button class="download-pill" data-open="' + a.id + '">View</button></span></div></div></div>';
    }).join("");
    dotsBox.innerHTML = featured.map(function (a, i) {
      return '<button data-dot="' + i + '" aria-label="Go to slide ' + (i + 1) + ": " + esc(a.name) + '"' + (i === 0 ? ' class="selected"' : "") + "></button>";
    }).join("");
  }
  function goSlide(i) {
    if (!featured.length) return;
    slide = (i + featured.length) % featured.length;
    track.style.transform = "translateX(-" + slide * 100 + "%)";
    dotsBox.querySelectorAll("[data-dot]").forEach(function (d, di) {
      d.classList.toggle("selected", di === slide);
    });
  }
  function startAuto() {
    stopAuto();
    if (featured.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setInterval(function () { goSlide(slide + 1); }, 4500);
    }
  }
  function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }

  /* swipe support */
  var touchX = null;
  var heroEl = document.getElementById("hero");
  heroEl.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  heroEl.addEventListener("touchend", function (e) {
    if (touchX == null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) { goSlide(slide + (dx < 0 ? 1 : -1)); startAuto(); }
    touchX = null;
  }, { passive: true });
  heroEl.addEventListener("mouseenter", stopAuto);
  heroEl.addEventListener("mouseleave", startAuto);

  /* ---------- Cards & rows ---------- */
  function cardHTML(a, rank) {
    var r = (rank != null && rank < 3) ? '<i class="rank">' + (rank + 1) + "</i>" : "";
    return '<article class="product-card"><button class="product-open" data-open="' + esc(a.id) + '" aria-label="View ' + esc(a.name) + '">' +
      '<span class="product-art ' + esc(a.art) + '">' + esc(a.icon) + r + "</span>" +
      "<strong>" + esc(a.name) + "</strong><small>" + esc(a.developer) + "</small></button></article>";
  }
  function gridCardHTML(a) {
    return '<article class="all-card"><button class="product-open" data-open="' + esc(a.id) + '" aria-label="View ' + esc(a.name) + '">' +
      '<span class="product-art ' + esc(a.art) + '">' + esc(a.icon) + "</span>" +
      "<strong>" + esc(a.name) + "</strong><small>" + esc(CATS[a.category]) + "</small></button></article>";
  }
  function fillRow(elId, list, withRank) {
    var el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = list.map(function (a, i) { return cardHTML(a, withRank ? i : null); }).join("");
  }
  function renderRows() {
    var discover = APPS.filter(function (a) { return a.featured || a.trending; }).concat(APPS.filter(function (a) { return !a.featured && !a.trending; }));
    document.getElementById("discoverList").innerHTML = discover.slice(0, 10).map(function (a) {
      return '<button class="discover-card" data-open="' + esc(a.id) + '" aria-label="View ' + esc(a.name) + '">' +
        '<span class="tile-art ' + esc(a.art) + '">' + esc(a.icon) + "</span><span>" + esc(a.name) + "</span></button>";
    }).join("");
    fillRow("gamesList", APPS.filter(function (a) { return a.category === "games"; }), true);
    fillRow("appsList", APPS.filter(function (a) { return a.category === "android"; }), true);
    fillRow("pcList", APPS.filter(function (a) { return a.category === "pc"; }), false);
    fillRow("moviesList", APPS.filter(function (a) { return a.category === "movies"; }), false);
  }

  /* ---------- Explore grid: search + filter ---------- */
  function filtered() {
    var q = state.query.trim().toLowerCase();
    return APPS.filter(function (a) {
      if (state.filter !== "all" && a.category !== state.filter) return false;
      if (!q) return true;
      return (a.name + " " + a.developer + " " + CATS[a.category] + " " + a.description + " " + a.platform).toLowerCase().indexOf(q) !== -1;
    });
  }
  function renderGrid() {
    var list = filtered();
    document.getElementById("allGrid").innerHTML = list.map(gridCardHTML).join("");
    document.getElementById("noResults").hidden = list.length > 0;
    var label = state.filter === "all" ? "All categories" : CATS[state.filter];
    document.getElementById("resultCount").textContent =
      list.length + (list.length === 1 ? " item" : " items") + " · " + label + (state.query ? ' · "' + state.query + '"' : "");
    document.querySelectorAll("[data-list-filter]").forEach(function (b) {
      b.classList.toggle("selected", b.dataset.listFilter === state.filter);
    });
    document.querySelectorAll("[data-quick]").forEach(function (b) {
      b.classList.toggle("active", b.dataset.quick === state.filter);
    });
  }
  function setFilter(cat, scroll) {
    state.filter = cat || "all";
    renderGrid();
    if (scroll) document.getElementById("all-items").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- Detail dialog ---------- */
  var backdrop = document.getElementById("detailBackdrop");
  var detailBody = document.getElementById("detailBody");
  var lastFocus = null;
  function safeUrl(u) {
    try { return new URL(u).protocol === "https:" ? u : null; } catch (e) { return null; }
  }
  function showDetails(id) {
    var a = byId[id];
    if (!a) return;
    lastFocus = document.activeElement;
    var url = safeUrl(a.url);
    detailBody.innerHTML =
      '<span class="product-art ' + esc(a.art) + '">' + esc(a.icon) + "</span>" +
      '<h3 id="detailTitle">' + esc(a.name) + "</h3><p>" + esc(a.description) + "</p>" +
      '<div class="detail-meta">' +
      "<div><b>Developer:</b> " + esc(a.developer) + "</div>" +
      "<div><b>Category:</b> " + esc(CATS[a.category]) + "</div>" +
      "<div><b>Platform:</b> " + esc(a.platform) + "</div></div>" +
      '<p class="official-note">Downloads open on the official developer website. ISFAKY STORE does not host app files — always check the publisher page before installing.</p>' +
      (url ? '<a class="detail-link" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">Visit Official Website ↗</a>'
           : '<p>No official link available yet.</p>');
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("detailClose").focus();
  }
  function closeDetails() {
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- Drawer ---------- */
  var drawer = document.getElementById("drawer");
  var drawerBackdrop = document.getElementById("drawerBackdrop");
  var menuBtn = document.getElementById("menuBtn");
  function setDrawer(open) {
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    drawerBackdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) document.getElementById("drawerClose").focus();
    else menuBtn.focus();
  }

  /* ---------- Global clicks ---------- */
  document.addEventListener("click", function (e) {
    var open = e.target.closest("[data-open]");
    if (open) { showDetails(open.dataset.open); return; }
    var dot = e.target.closest("[data-dot]");
    if (dot) { goSlide(Number(dot.dataset.dot)); startAuto(); return; }
    var jump = e.target.closest("[data-jump]");
    if (jump) { document.getElementById(jump.dataset.jump).scrollIntoView({ behavior: "smooth" }); return; }
    var quick = e.target.closest("[data-quick]");
    if (quick) { setFilter(quick.dataset.quick, true); return; }
    var tab = e.target.closest("[data-list-filter]");
    if (tab) { setFilter(tab.dataset.listFilter, false); return; }
    var nav = e.target.closest("[data-nav-filter]");
    if (nav) { setDrawer(false); setFilter(nav.dataset.navFilter, true); return; }
  });

  menuBtn.addEventListener("click", function () { setDrawer(!drawer.classList.contains("open")); });
  document.getElementById("drawerClose").addEventListener("click", function () { setDrawer(false); });
  drawerBackdrop.addEventListener("click", function () { setDrawer(false); });

  document.getElementById("detailClose").addEventListener("click", closeDetails);
  backdrop.addEventListener("click", function (e) { if (e.target === backdrop) closeDetails(); });

  /* ---------- Search ---------- */
  var searchPanel = document.getElementById("searchPanel");
  var searchInput = document.getElementById("searchInput");
  function openSearch() { searchPanel.classList.add("open"); searchInput.focus(); }
  function closeSearch() {
    searchPanel.classList.remove("open");
    searchInput.value = ""; state.query = ""; renderGrid();
  }
  document.getElementById("searchOpen").addEventListener("click", openSearch);
  document.getElementById("searchClose").addEventListener("click", closeSearch);
  var deb;
  searchInput.addEventListener("input", function () {
    clearTimeout(deb);
    deb = setTimeout(function () {
      state.query = searchInput.value;
      renderGrid();
      document.getElementById("all-items").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 180);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!backdrop.hidden) closeDetails();
      else if (drawer.classList.contains("open")) setDrawer(false);
      else if (searchPanel.classList.contains("open")) closeSearch();
    }
    if (e.key === "/" && !e.ctrlKey && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      e.preventDefault(); openSearch();
    }
  });

  /* ---------- Boot ---------- */
  renderHero();
  goSlide(0);
  startAuto();
  renderRows();
  renderGrid();
})();
