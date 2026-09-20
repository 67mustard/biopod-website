/* ============================================================================
   BioPod Corridor Network — BEHAVIOUR
   ----------------------------------------------------------------------------
   You shouldn't normally need to edit this file. All text and data lives in
   content.js.

   ⚠ NEVER open this in Microsoft Word — it will replace straight quotes with
   curly quotes and break everything. Use Notepad or VS Code.
   ============================================================================ */

(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     LANGUAGE — English is captured from the HTML on load.
     --------------------------------------------------------------------- */

  var lang = "en";
  var EN = {};

  function captureEnglish() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (EN[k] == null) EN[k] = el.textContent;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (EN[k] == null) EN[k] = el.innerHTML;
    });
    Object.keys(EN_EXTRA).forEach(function (k) { EN[k] = EN_EXTRA[k]; });
  }

  function t(key) {
    if (lang !== "en" && T[lang] && T[lang][key] != null) return T[lang][key];
    return EN[key] != null ? EN[key] : key;
  }

  function pick(obj) {
    if (!obj) return "";
    return obj[lang] || obj.en || "";
  }

  function applyLanguage(next) {
    lang = next;
    document.documentElement.lang = next;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll(".lang").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === next));
    });

    renderSpecies();
    renderPods();
    renderPlants();
    renderFormOptions();
    renderSightings();
    rebuildMapLabels();
    if (openSpeciesId) openDetail(openSpeciesId);
  }

  document.querySelectorAll(".lang").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });


  /* ---------------------------------------------------------------------
     MOBILE MENU
     --------------------------------------------------------------------- */

  var menuBtn = document.getElementById("menuBtn");
  var mobileNav = document.getElementById("mobileNav");

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileNav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }


  /* ---------------------------------------------------------------------
     AUDIO
     ---------------------------------------------------------------------
     A button's data-audio is either a direct file path, or one of the
     keywords AMBIENT / TRAFFIC. Keywords expand to the candidate lists in
     content.js and are tried one by one until something plays — so the
     ambient track works whether the file is .mp3, .wav, .m4a or .ogg.
     --------------------------------------------------------------------- */

  var player = new Audio();
  var activeBtn = null;

  var ICON_PLAY  = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';

  function resetBtn(btn) { if (btn) btn.innerHTML = ICON_PLAY; }

  function sourcesFor(value) {
    if (value === "AMBIENT") return (typeof AMBIENT_FILES !== "undefined") ? AMBIENT_FILES.slice() : [];
    if (value === "TRAFFIC") return (typeof TRAFFIC_FILES !== "undefined") ? TRAFFIC_FILES.slice() : [];
    return [value];
  }

  // Try each candidate in turn. Resolves on the first one that plays.
  function tryPlay(list, i) {
    i = i || 0;
    if (i >= list.length) return Promise.reject(new Error("no playable source"));
    player.src = list[i];
    return player.play().catch(function () { return tryPlay(list, i + 1); });
  }

  function bindAudio(btn) {
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var host = btn.closest(".rec, .hook-top, .ab-play");
      var note = host ? host.querySelector(".play-missing") : null;

      if (activeBtn === btn && !player.paused) {
        player.pause();
        resetBtn(btn);
        activeBtn = null;
        return;
      }

      resetBtn(activeBtn);
      activeBtn = btn;

      tryPlay(sourcesFor(btn.getAttribute("data-audio"))).then(function () {
        btn.innerHTML = ICON_PAUSE;
        if (note) note.classList.remove("show");
      }).catch(function () {
        if (note) note.classList.add("show");
        resetBtn(btn);
        activeBtn = null;
      });
    });
  }

  player.addEventListener("ended", function () {
    resetBtn(activeBtn);
    activeBtn = null;
  });

  function bindAllAudio(root) {
    (root || document).querySelectorAll("[data-audio]").forEach(function (b) {
      if (!b.dataset.bound) { bindAudio(b); b.dataset.bound = "1"; }
    });
  }


  /* ---------------------------------------------------------------------
     SPECIES CARDS
     --------------------------------------------------------------------- */

  var PLACEHOLDER =
    '<div class="ph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
    '<path d="M3 21c4-8 9-12 18-13-2 9-7 13-13 13H3z"/><circle cx="17" cy="6" r="1"/></svg>Photo to be added</div>';

  var currentFilter = "all";

  function speciesById(id) {
    return SPECIES.filter(function (s) { return s.id === id; })[0];
  }

  function renderSpecies() {
    var grid = document.getElementById("speciesGrid");
    if (!grid) return;
    grid.innerHTML = "";

    SPECIES.forEach(function (sp) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "sp";
      card.hidden = !(currentFilter === "all" || sp.tags.indexOf(currentFilter) !== -1);

      var isSentinel = sp.tags.indexOf("sentinel") !== -1;
      // focus controls which part of a photo survives the crop — see content.js
      var photo = sp.photo
        ? '<img src="' + sp.photo + '" alt="' + pick(sp.name) + '" style="object-position:' + (sp.focus || "center") + '">'
        : PLACEHOLDER;

      card.innerHTML =
        '<div class="sp-photo">' +
          '<span class="sp-badge' + (isSentinel ? " sentinel" : "") + '">' + pick(sp.badge) + '</span>' +
          photo +
        '</div>' +
        '<div class="sp-body">' +
          '<h3>' + pick(sp.name) + '</h3>' +
          '<p class="sp-sci">' + sp.sci + '</p>' +
          '<p>' + pick(sp.blurb) + '</p>' +
          '<span class="sp-more">' + t("sp.more") +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>' +
          '</span>' +
        '</div>';

      card.addEventListener("click", function () { openDetail(sp.id); });
      grid.appendChild(card);
    });
  }

  document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      currentFilter = chip.getAttribute("data-filter");
      document.querySelectorAll(".chip").forEach(function (c) {
        c.setAttribute("aria-pressed", String(c === chip));
      });
      renderSpecies();
    });
  });


  /* ---------------------------------------------------------------------
     SPECIES DETAIL PAGE
     --------------------------------------------------------------------- */

  var detailBack = document.getElementById("detailBack");
  var detailEl = document.getElementById("detail");
  var openSpeciesId = null;
  var scrollY = 0;

  function openDetail(id) {
    var sp = speciesById(id);
    if (!sp) return;

    if (!openSpeciesId) {
      scrollY = window.scrollY;
      document.body.style.overflow = "hidden";
    }
    openSpeciesId = id;

    var photo = sp.photo
      ? '<img src="' + sp.photo + '" alt="' + pick(sp.name) + '" style="object-position:' + (sp.focus || "center") + '">'
      : PLACEHOLDER;

    var recs = sp.recs.map(function (r) {
      return '<div class="rec">' +
        '<button class="play-btn" type="button" data-audio="' + r.file + '" aria-label="Play ' + r.xc + '">' + ICON_PLAY + '</button>' +
        '<div class="rec-meta">' +
          '<strong>' + pick(r.type) + '</strong>' +
          '<span>' + r.xc + ' · Xeno-Canto</span>' +
          '<span class="play-missing">' + t("audio.missing") + '</span>' +
        '</div>' +
      '</div>';
    }).join("");

    var podBtns = sp.pods.map(function (code) {
      var pod = PODS.filter(function (p) { return p.code === code; })[0];
      if (!pod) return "";
      return '<button type="button" data-pod="' + code + '">' + code + ' · ' + pick(pod.name) + '</button>';
    }).join("");

    var credit = sp.photoCredit
      ? '<p style="font-size:.78rem;color:var(--muted);margin-top:10px">' + sp.photoCredit + '</p>' : "";

    detailEl.innerHTML =
      '<div class="detail-hero">' + photo +
        '<button class="detail-close" type="button" aria-label="' + t("d.close") + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>' +
        '</button>' +
        '<div class="detail-title"><h2>' + pick(sp.name) + '</h2><p>' + sp.sci + '</p></div>' +
      '</div>' +
      '<div class="detail-body">' +
        '<div class="dsec"><h3>' + t("d.id") + '</h3><p>' + pick(sp.identification) + '</p>' + credit + '</div>' +
        '<div class="dsec"><h3>' + t("d.facts") + '</h3><div class="dfacts">' +
          '<div class="dfact"><strong>' + t("d.layer")  + '</strong><span>' + pick(sp.facts.layer)  + '</span></div>' +
          '<div class="dfact"><strong>' + t("d.diet")   + '</strong><span>' + pick(sp.facts.diet)   + '</span></div>' +
          '<div class="dfact"><strong>' + t("d.where")  + '</strong><span>' + pick(sp.facts.where)  + '</span></div>' +
          '<div class="dfact"><strong>' + t("d.status") + '</strong><span>' + pick(sp.facts.status) + '</span></div>' +
        '</div></div>' +
        '<div class="dsec"><h3>' + t("d.sounds") + '</h3>' + recs + '</div>' +
        '<div class="dsec"><h3>' + t("d.pods") + '</h3><div class="dpods">' + podBtns + '</div></div>' +
      '</div>';

    detailBack.classList.add("open");
    detailEl.scrollTop = 0;
    bindAllAudio(detailEl);

    detailEl.querySelector(".detail-close").addEventListener("click", closeDetail);
    detailEl.querySelectorAll("[data-pod]").forEach(function (b) {
      b.addEventListener("click", function () {
        var code = b.getAttribute("data-pod");
        closeDetail();
        focusPod(code);
      });
    });
  }

  function closeDetail() {
    if (!player.paused) { player.pause(); resetBtn(activeBtn); activeBtn = null; }
    detailBack.classList.remove("open");
    document.body.style.overflow = "";
    openSpeciesId = null;
    window.scrollTo(0, scrollY);
  }

  detailBack.addEventListener("click", function (e) {
    if (e.target === detailBack) closeDetail();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && openSpeciesId) closeDetail();
  });


  /* ---------------------------------------------------------------------
     PLANTS
     --------------------------------------------------------------------- */

  function renderPlants() {
    var grid = document.getElementById("plantGrid");
    if (!grid) return;
    grid.innerHTML = "";
    PLANTS.forEach(function (p, i) {
      var last = (i === PLANTS.length - 1);
      var el = document.createElement("article");
      el.className = "plant";
      if (last) {
        el.style.background = "var(--forest-800)";
        el.style.borderColor = "transparent";
        el.style.color = "var(--pale)";
      }
      el.innerHTML =
        '<span class="tier">' + pick(p.tier) + '</span>' +
        '<h4' + (last ? ' style="color:#fff"' : '') + '>' + pick(p.name) + '</h4>' +
        (p.sci ? '<p class="sci">' + p.sci + '</p>' : '') +
        '<p' + (last ? ' style="color:rgba(217,234,217,.85)"' : '') + '>' + pick(p.text) + '</p>';
      grid.appendChild(el);
    });
  }


  /* ---------------------------------------------------------------------
     MAP
     --------------------------------------------------------------------- */

  var GAP_COLOUR = { 1: "#c65d3b", 2: "#e0a458", 3: "#357a53" };
  var map = null;
  var markers = {};

  function podSpeciesNames(pod) {
    return pod.species.map(function (id) {
      var sp = speciesById(id);
      return sp ? pick(sp.name) : id;
    });
  }

  function tooltipHTML(pod) {
    var names = podSpeciesNames(pod);
    return '<strong>' + pod.code + ' · ' + pick(pod.name) + '</strong>' +
           '<em>' + pick(pod.loc) + '</em>' +
           '<span class="cnt">' + names.length + ' species · ' + names.slice(0, 2).join(", ") +
           (names.length > 2 ? "…" : "") + '</span>';
  }

  function popupHTML(pod) {
    return '<div class="pod-pop">' +
      '<h4>' + pod.code + ' · ' + pick(pod.name) + '</h4>' +
      '<p class="loc">' + pick(pod.loc) + '</p>' +
      '<p class="sp-line"><b>' + t("d.pods") + '</b>' + podSpeciesNames(pod).join(", ") + '</p>' +
      '<button type="button" data-openpod="' + pod.code + '">' + t("sp.more") + '</button>' +
    '</div>';
  }

  function buildMap() {
    var el = document.getElementById("map");
    if (!el || !window.L) return;

    map = L.map("map", { scrollWheelZoom: false }).setView([1.3560, 103.7900], 12);

    /* Basemap tiles — Esri, free and no API key.
       Why not OpenStreetMap or CARTO?
         · CARTO now requires a paid API key.
         · OSM's volunteer servers block pages opened directly from your hard
           drive (file://), which is what you do when you double-click
           index.html. That's the "403 not following the tile usage policy"
           error. Esri works both locally and once hosted.
       Two layers so you can switch to satellite — useful for the video, where
       you can actually see the BKE cutting between the two reserves. */

    var mapLayer = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri", maxZoom: 19
      }).addTo(map);

    var satelliteLayer = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri", maxZoom: 19
      });

    L.control.layers(
      { "Map": mapLayer, "Satellite": satelliteLayer },
      null,
      { position: "topright" }
    ).addTo(map);

    var byGap = {};
    PODS.forEach(function (p) { (byGap[p.gap] = byGap[p.gap] || []).push([p.lat, p.lng]); });
    Object.keys(byGap).forEach(function (g) {
      if (byGap[g].length > 1) {
        L.polyline(byGap[g], { color: "#8fc79a", weight: 3, opacity: .6, dashArray: "6 6" }).addTo(map);
      }
    });

    PODS.forEach(function (pod) {
      var base = pod.gap === 1 ? 12 : 10;
      var m = L.circleMarker([pod.lat, pod.lng], {
        radius: base, color: "#fff", weight: 2.5,
        fillColor: GAP_COLOUR[pod.gap], fillOpacity: .95
      }).addTo(map);

      m.bindTooltip(tooltipHTML(pod), { className: "pod-tip", direction: "top", offset: [0, -8] });
      m.bindPopup(popupHTML(pod));
      markers[pod.code] = m;

      m.on("mouseover", function () { m.setStyle({ radius: base + 3 }); });
      m.on("mouseout",  function () { m.setStyle({ radius: base }); });
    });

    map.on("popupopen", function (e) {
      var btn = e.popup.getElement().querySelector("[data-openpod]");
      if (!btn) return;
      btn.addEventListener("click", function () {
        var pod = PODS.filter(function (p) { return p.code === btn.getAttribute("data-openpod"); })[0];
        if (pod && pod.species.length) openDetail(pod.species[0]);
      });
    });

    map.on("click", function () { map.scrollWheelZoom.enable(); });
    map.on("mouseout", function () { map.scrollWheelZoom.disable(); });
  }

  function rebuildMapLabels() {
    if (!map) return;
    PODS.forEach(function (pod) {
      var m = markers[pod.code];
      if (!m) return;
      m.setTooltipContent(tooltipHTML(pod));
      m.setPopupContent(popupHTML(pod));
    });
  }

  function focusPod(code) {
    var pod = PODS.filter(function (p) { return p.code === code; })[0];
    if (!pod || !map) return;
    document.getElementById("map-section").scrollIntoView({ behavior: "smooth" });
    setTimeout(function () {
      map.setView([pod.lat, pod.lng], 15, { animate: true });
      if (markers[code]) markers[code].openPopup();
    }, 450);
  }

  function renderPods() {
    var strip = document.getElementById("podStrip");
    if (!strip) return;
    strip.innerHTML = "";
    PODS.forEach(function (pod) {
      var chips = podSpeciesNames(pod).map(function (n) { return "<i>" + n + "</i>"; }).join("");
      var card = document.createElement("button");
      card.type = "button";
      card.className = "podcard";
      card.innerHTML =
        '<span class="id">' + pod.code + '</span>' +
        '<h4>' + pick(pod.name) + '</h4>' +
        '<p class="loc">' + pick(pod.loc) + '</p>' +
        '<div class="chips">' + chips + '</div>';
      card.addEventListener("click", function () { focusPod(pod.code); });
      strip.appendChild(card);
    });
  }


  /* ---------------------------------------------------------------------
     BIOSCORE (illustrative demo data)
     --------------------------------------------------------------------- */

  var SCORE = 62;
  var WEEKS = [44, 45, 47, 46, 49, 52, 51, 55, 57, 58, 60, 62];

  var arc = document.getElementById("scoreArc");
  if (arc) {
    var circ = 2 * Math.PI * 52;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          arc.style.transition = "stroke-dashoffset 1.4s cubic-bezier(.22,.8,.3,1)";
          arc.style.strokeDashoffset = String(circ - (SCORE / 100) * circ);
          io.disconnect();
        }
      });
    }, { threshold: .4 });
    io.observe(arc);
  }

  var spark = document.getElementById("spark");
  if (spark) {
    var W = 620, H = 180, pad = 14, min = 40, max = 70;
    var x = function (i) { return pad + i * ((W - pad * 2) / (WEEKS.length - 1)); };
    var y = function (v) { return H - pad - ((v - min) / (max - min)) * (H - pad * 2); };

    var line = WEEKS.map(function (v, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1); }).join(" ");
    var area = line + " L" + x(WEEKS.length - 1).toFixed(1) + " " + (H - pad) + " L" + x(0).toFixed(1) + " " + (H - pad) + " Z";

    var grid = "";
    [50, 60, 70].forEach(function (v) {
      grid += '<line x1="' + pad + '" x2="' + (W - pad) + '" y1="' + y(v).toFixed(1) + '" y2="' + y(v).toFixed(1) +
              '" stroke="rgba(143,199,154,.16)" stroke-width="1"/>' +
              '<text x="' + (pad + 3) + '" y="' + (y(v) - 5).toFixed(1) + '" fill="rgba(217,234,217,.45)" font-size="10">' + v + '</text>';
    });

    var dots = WEEKS.map(function (v, i) {
      return '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="' + (i === WEEKS.length - 1 ? 4.5 : 2.8) +
             '" fill="' + (i === WEEKS.length - 1 ? "#e0a458" : "#8fc79a") + '"/>';
    }).join("");

    spark.innerHTML =
      '<defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#8fc79a" stop-opacity=".28"/>' +
      '<stop offset="100%" stop-color="#8fc79a" stop-opacity="0"/></linearGradient></defs>' +
      grid +
      '<path d="' + area + '" fill="url(#fade)"/>' +
      '<path d="' + line + '" fill="none" stroke="#8fc79a" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
      dots;
  }


  /* ---------------------------------------------------------------------
     SIGHTING FORM — no backend yet, see GUIDE.md
     --------------------------------------------------------------------- */

  var BEHAVIOURS = ["foraging", "perching", "calling", "flying", "planting"];
  var sightings = [];
  var baseCount = 1247;

  function renderFormOptions() {
    // NOTE: these ids are logPod / logSpecies, NOT pod / species.
    // There are <section id="species"> and <section id="..."> elements on the
    // page, and getElementById would return the section instead of the form
    // field — which wipes out the whole Birds & Calls section.
    var podSel = document.getElementById("logPod");
    var spSel = document.getElementById("logSpecies");
    var behav = document.getElementById("behavGroup");
    if (!podSel || !spSel || !behav) return;

    podSel.innerHTML = '<option value="">' + t("log.selectPod") + "</option>" +
      PODS.map(function (p) { return "<option>" + p.code + " · " + pick(p.name) + "</option>"; }).join("");

    spSel.innerHTML = '<option value="">' + t("log.selectSpecies") + "</option>" +
      SPECIES.map(function (s) { return "<option>" + pick(s.name) + "</option>"; }).join("") +
      "<option>" + t("log.other") + "</option>" +
      "<option>" + t("log.unsure") + "</option>";

    behav.innerHTML = BEHAVIOURS.map(function (b) {
      return '<label><input type="checkbox" name="behaviour" value="' + t("behav." + b) + '"> ' + t("behav." + b) + "</label>";
    }).join("");
  }

  function renderSightings() {
    var list = document.getElementById("sightList");
    if (!list) return;
    list.innerHTML = "";

    var demo = DEMO.map(function (d) {
      var sp = speciesById(d.sp);
      var pod = PODS.filter(function (p) { return p.code === d.pod; })[0];
      return {
        species: sp ? pick(sp.name) : d.sp,
        pod: d.pod + (pod ? " · " + pick(pod.name) : ""),
        count: d.n, behaviours: [d.behav], when: d.time, notes: ""
      };
    });

    sightings.concat(demo).forEach(function (s) {
      var li = document.createElement("li");
      var b = document.createElement("b");
      b.textContent = s.species + " ×" + s.count;
      var span = document.createElement("span");
      var bits = [s.pod];
      if (s.behaviours.length && s.behaviours[0]) bits.push(s.behaviours.join(", ").toLowerCase());
      bits.push(s.when);
      if (s.notes) bits.push("“" + s.notes + "”");
      span.textContent = bits.join(" · ");
      li.appendChild(b);
      li.appendChild(span);
      list.appendChild(li);
    });

    var counter = document.getElementById("mSight");
    if (counter) counter.textContent = (baseCount + sightings.length).toLocaleString();
  }

  var form = document.getElementById("sightingForm");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var toast = document.getElementById("toast");

      var pod = form.pod.value;
      var species = form.species.value;
      if (!pod || !species) {
        toast.textContent = t("log.err");
        toast.style.borderLeftColor = "#c65d3b";
        toast.classList.add("show");
        return;
      }

      var when = form.when.value;
      if (!when) {
        var now = new Date();
        when = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
      }

      sightings.unshift({
        pod: pod,
        species: species,
        count: form.count.value || "1",
        when: when,
        behaviours: Array.prototype.slice.call(form.querySelectorAll('input[name="behaviour"]:checked'))
                      .map(function (b) { return b.value; }),
        notes: form.notes.value.trim()
      });

      renderSightings();

      toast.textContent = t("log.ok");
      toast.style.borderLeftColor = "#5a9e6f";
      toast.classList.add("show");

      form.reset();
      form.count.value = "1";
    });
  }


  /* ---------------------------------------------------------------------
     GO
     --------------------------------------------------------------------- */

  captureEnglish();
  renderSpecies();
  renderPlants();
  buildMap();
  renderPods();
  renderFormOptions();
  renderSightings();
  bindAllAudio(document);

})();
