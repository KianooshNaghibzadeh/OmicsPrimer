(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); };
  var link = function (t, u) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(t) + "</a>"; };
  /* Citation engine: each box gets its own numbering and its own reference list. */
  var MARK = /\s*\[\[([^\]]+)\]\]/g;
  var strip = function (s) { return String(s).replace(MARK, ""); };
  function Citer(prefix) {
    var order = [];
    return {
      c: function (text) {
        return esc(text).replace(MARK, function (m, keys) {
          var ns = keys.split(",").map(function (k) {
            k = k.trim(); if (!CITES[k]) { console.error("Unknown citation key: " + k); }
            if (order.indexOf(k) < 0) order.push(k);
            return order.indexOf(k) + 1;
          });
          return '<sup class="cite">[' + ns.map(function (n) { return '<a class="citelink" href="#' + prefix + "-" + n + '">' + n + "</a>"; }).join(", ") + "]</sup>";
        });
      },
      list: function () {
        if (!order.length) return "";
        return '<ol class="refs boxrefs">' + order.map(function (k, i) { var r = CITES[k]; return '<li id="' + prefix + "-" + (i + 1) + '">' + esc(r.t) + " " + link(r.u.replace("https://", ""), r.u) + "</li>"; }).join("") + "</ol>";
      }
    };
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest ? ev.target.closest("a.citelink") : null;
    if (!a) return;
    var t = document.getElementById(a.getAttribute("href").slice(1));
    if (t) { ev.preventDefault(); t.scrollIntoView({block: "center"}); t.classList.add("flash"); setTimeout(function () { t.classList.remove("flash"); }, 1400); }
  });
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  /* ---------- Router ---------- */
  var VIEWS = ["home", "layers", "instruments", "formats", "glossary", "quiz"];
  function route() {
    var h = (location.hash || "#home").slice(1);
    var view = h, layer = null;
    if (h.indexOf("layer-") === 0) { view = "layers"; layer = h.slice(6); }
    var anchor = null;
    if (VIEWS.indexOf(view) < 0) {
      var el = h && /^[A-Za-z0-9-]+$/.test(h) ? document.getElementById(h) : null;
      var host = el && el.closest ? el.closest("main > .view") : null;
      if (host) { anchor = el; view = host.id.slice(2); } else view = "home";
    }
    $$("main > .view").forEach(function (v) { v.hidden = v.id !== "v-" + view; });
    $$(".nav a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + view); });
    if (view === "layers") showLayer(layer || currentLayer);
    if (anchor) { anchor.scrollIntoView(); } else { window.scrollTo(0, 0); }
  }
  window.addEventListener("hashchange", route);

  /* ---------- Central dogma diagram ---------- */
  function buildDogma() {
    var svg = $("#dogma");
    var edges = [["genomics", "transcriptomics", "transcription"], ["transcriptomics", "proteomics", "translation"], ["proteomics", "metabolomics", "catalysis"], ["proteomics", "lipidomics", "lipid enzymes"]];
    var pos = {}; DOGMA.forEach(function (d) { pos[d.id] = d; });
    var out = '<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
    edges.forEach(function (e) {
      var a = pos[e[0]], b = pos[e[1]];
      var dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy);
      var ox = dx / L, oy = dy / L;
      var padA = Math.abs(dy) > Math.abs(dx) ? 24 : 64, padB = Math.abs(dy) > Math.abs(dx) ? 24 : 64; if (Math.abs(dx) > 1 && Math.abs(dy) > 1) { padA = 70; padB = 52; }
      var x1 = a.x + ox * padA, y1 = a.y + oy * padA, x2 = b.x - ox * padB, y2 = b.y - oy * padB;
      out += '<g class="edge"><line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" marker-end="url(#arr)"/>';
      var vert = Math.abs(dx) < 1;
      out += vert ? '<text x="' + (x1 + (x1 > 400 ? -8 : 8)) + '" y="' + ((y1 + y2) / 2 + 4) + '" text-anchor="' + (x1 > 400 ? "end" : "start") + '">' + e[2] + "</text></g>"
        : '<text x="' + ((x1 + x2) / 2 - (Math.abs(dy) > 1 ? 34 : 0)) + '" y="' + ((y1 + y2) / 2 + (e[2] === "transcription" ? 18 : -8)) + '" text-anchor="middle">' + e[2] + "</text></g>";
    });
    /* Chromatin acts on the transcription step (DNA to RNA), not on the DNA sequence itself */
    var ch = pos.epigenomics, ty = pos.genomics.y;
    out += '<g class="edge"><line x1="' + ch.x + '" y1="' + (ch.y + 24) + '" x2="' + ch.x + '" y2="' + (ty - 4) + '" marker-end="url(#arr)"/>';
    out += '<text x="' + (ch.x + 8) + '" y="' + ((ch.y + ty) / 2 + 6) + '" text-anchor="start">regulates</text></g>';
    DOGMA.forEach(function (d) {
      var L = LAYERS.filter(function (l) { return l.id === d.id; })[0];
      out += '<g class="node h-' + L.hue + '" tabindex="0" role="link" data-id="' + d.id + '" aria-label="Open ' + L.name + '">';
      out += '<rect x="' + (d.x - 62) + '" y="' + (d.y - 22) + '" width="124" height="44" rx="8"/>';
      out += '<text class="n1" x="' + d.x + '" y="' + (d.y - 2) + '" text-anchor="middle">' + d.label + "</text>";
      out += '<text class="n2" x="' + d.x + '" y="' + (d.y + 14) + '" text-anchor="middle">' + d.sub + "</text></g>";
    });
    svg.innerHTML = out;
    $$(".node", svg).forEach(function (n) {
      var go = function () { location.hash = "layer-" + n.getAttribute("data-id"); };
      n.addEventListener("click", go);
      n.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); go(); } });
    });
  }

  /* ---------- Gene structure and isoforms ---------- */
  function drawGene(iso) {
    $$("#iso-btns button").forEach(function (b) { var on = b.getAttribute("data-k") === iso; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    var y = 70, h = 26, s = "";
    s += '<text x="30" y="20" class="cap">DNA (gene locus), 5&#8242; to 3&#8242;</text>';
    s += '<line class="dna" x1="30" y1="' + (y + h / 2) + '" x2="730" y2="' + (y + h / 2) + '"/>';
    s += '<rect class="pro" x="40" y="' + y + '" width="54" height="' + h + '" rx="3"/><text x="67" y="' + (y + h + 18) + '" text-anchor="middle">promoter</text>';
    s += '<path d="M94,' + (y - 4) + ' L94,' + (y - 26) + ' L180,' + (y - 26) + '" class="link" style="stroke-dasharray:none;stroke-width:1.5"/><text x="186" y="' + (y - 22) + '" class="cap">transcription starts here</text>';
    var ex = [{n: "exon 1", x: 110, w: 80, utr: [0, 26]}, {n: "exon 2", x: 320, w: 70}, {n: "exon 3", x: 520, w: 120, utr: [80, 120]}];
    ex.forEach(function (e, i) {
      var cls = iso === "B" && i === 1 ? " skip" : "";
      s += '<g class="' + cls + '"><rect class="ex" x="' + e.x + '" y="' + y + '" width="' + e.w + '" height="' + h + '" rx="3"/>';
      if (e.utr) s += '<rect class="utr" x="' + (e.x + e.utr[0]) + '" y="' + y + '" width="' + (e.utr[1] - e.utr[0]) + '" height="' + h + '" style="fill:var(--panel);opacity:.55"/>';
      s += '<text x="' + (e.x + e.w / 2) + '" y="' + (y + h + 18) + '" text-anchor="middle">' + e.n + "</text></g>";
    });
    s += '<text x="255" y="' + (y + h + 18) + '" text-anchor="middle" class="cap">intron</text><text x="455" y="' + (y + h + 18) + '" text-anchor="middle" class="cap">intron</text>';
    s += '<text x="123" y="' + (y - 4) + '" text-anchor="middle" class="cap">5&#8242;UTR</text><text x="620" y="' + (y - 4) + '" text-anchor="middle" class="cap">3&#8242;UTR</text>';
    var my = 178, keep = iso === "A" ? [0, 1, 2] : [0, 2], x = 150;
    s += '<text x="150" y="' + (my + h + 36) + '" class="cap">mature mRNA, isoform ' + iso + "</text>";
    keep.forEach(function (i) {
      var e = ex[i];
      s += '<path class="link" d="M' + (e.x + e.w / 2) + "," + (y + h + 24) + " L" + (x + e.w / 2) + "," + (my - 4) + '"/>';
      s += '<rect class="ex" x="' + x + '" y="' + my + '" width="' + e.w + '" height="' + h + '" rx="3"/>';
      if (e.utr) s += '<rect x="' + (x + e.utr[0]) + '" y="' + my + '" width="' + (e.utr[1] - e.utr[0]) + '" height="' + h + '" style="fill:var(--panel);opacity:.55"/>';
      s += '<text x="' + (x + e.w / 2) + '" y="' + (my + h + 16) + '" text-anchor="middle" class="cap">' + e.n + "</text>";
      x += e.w;
    });
    s += '<text x="' + (x + 8) + '" y="' + (my + 18) + '" class="cap">AAAAA (poly-A tail)</text>';
    s += '<text x="146" y="' + (my + 18) + '" text-anchor="end" class="cap">cap</text>';
    $("#gene-svg").innerHTML = s;
    $("#iso-text").innerHTML = iso === "A"
      ? "Isoform A keeps all three exons. The introns are removed and the exons are joined; a protective cap and a poly-A tail are added. Dark segments are coding sequence (translated into protein); pale segments are UTRs, which stay in the mRNA but are not translated; the thin line between exons is an intron, which is non-coding and removed."
      : "Isoform B skips exon 2. The same gene now makes a shorter message and a protein that lacks the part encoded by exon 2, which can change what the protein binds or where it goes in the cell. A gene-level count adds A and B together and hides this difference.";
  }

  /* ---------- Layer explorer ---------- */
  var currentLayer = "genomics";
  function buildLayerTabs() {
    $("#layer-tabs").innerHTML = LAYERS.map(function (l) {
      return '<button type="button" class="tab h-' + l.hue + '" id="tab-' + l.id + '" data-id="' + l.id + '">' + esc(l.name) + "</button>";
    }).join("");
    $$("#layer-tabs .tab").forEach(function (b) { b.addEventListener("click", function () { location.hash = "layer-" + b.getAttribute("data-id"); }); });
    var rows = LAYERS.map(function (l) {
      return "<tr><th scope=\"row\"><a href=\"#layer-" + l.id + "\">" + esc(l.name) + "</a></th><td>" + esc(l.molecule) + "</td><td>" + esc(strip(l.shape)) + "</td><td class=\"mono\">" + esc(l.formats) + "</td></tr>";
    }).join("");
    $("#layer-matrix").innerHTML = "<thead><tr><th>Layer</th><th>Measured entity</th><th>Data matrix</th><th>File formats</th></tr></thead><tbody>" + rows + "</tbody>";
  }
  function showLayer(id) {
    var L = LAYERS.filter(function (l) { return l.id === id; })[0] || LAYERS[0];
    currentLayer = L.id;
    $$("#layer-tabs .tab").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-id") === L.id); b.setAttribute("aria-pressed", b.getAttribute("data-id") === L.id); });
    var box = function (name) { return Citer("r-" + L.id + "-" + name); };
    var refs = function (C) { var l = C.list(); return l ? '<div class="boxref"><h4>References</h4>' + l + "</div>" : ""; };
    var C0 = box("head"), C1 = box("bio"), C2 = box("assay"), C3 = box("shape"), C4 = box("noise"), C5 = box("flow");
    var html = '<div class="layer-head h-' + L.hue + '"><h2>' + esc(L.name) + '</h2><p class="plain"><strong>In plain words:</strong> ' + C0.c(L.plain) + '</p><p class="lede">The question it answers: ' + esc(L.question) + "</p>" + refs(C0) + "</div>";
    html += '<div class="grid2"><section class="card"><h3>The biology, briefly</h3><p>' + C1.c(L.biology) + '</p><p class="meta"><span class="tag">Measured entity</span> ' + esc(L.molecule) + "</p>" + refs(C1) + "</section>";
    html += '<section class="card"><h3>Assays</h3><dl class="assays">' + L.assays.map(function (x) { return "<dt>" + esc(x[0]) + "</dt><dd>" + C2.c(x[1]) + "</dd>"; }).join("") + "</dl>" + refs(C2) + "</section></div>";
    html += '<div class="grid2"><section class="card"><h3>Data shape</h3><p>' + C3.c(L.shape) + '</p><p class="meta"><span class="tag">Formats</span> <span class="mono">' + esc(L.formats) + '</span></p><h3>If you come from computer science</h3><p>' + C3.c(L.cs) + "</p>" + refs(C3) + "</section>";
    html += '<section class="card warn"><h3>Where noise and bias creep in</h3><ul>' + L.noise.map(function (x) { return "<li>" + C4.c(x) + "</li>"; }).join("") + "</ul>" + refs(C4) + "</section></div>";
    html += '<section class="card note"><h3>Good questions to ask your wet-lab colleagues</h3><ul class="ask">' + L.ask.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></section>";
    html += '<section class="card"><h3>Standard workflow</h3><ol class="steps">' + L.pipeline.map(function (s) { return "<li>" + C5.c(s) + "</li>"; }).join("") + "</ol>" + refs(C5) + "</section>";
    html += '<div class="grid2"><section class="card"><h3>Core tools</h3><p class="chips">' + L.tools.map(function (t) { return link(t[0], t[1]); }).join("") + '</p></section><section class="card"><h3>Public data and databases</h3><p class="chips">' + L.dbs.map(function (t) { return link(t[0], t[1]); }).join("") + "</p></section></div>";
    $("#layer-body").innerHTML = html;
  }

  /* ---------- Formats ---------- */
  function buildFormats() {
    var keys = Object.keys(FORMATS);
    $("#fmt-tabs").innerHTML = keys.map(function (k) { return '<button type="button" class="tab" data-k="' + k + '">' + esc(FORMATS[k].title.split(" ")[0]) + "</button>"; }).join("");
    $$("#fmt-tabs .tab").forEach(function (b) { b.addEventListener("click", function () { showFormat(b.getAttribute("data-k")); }); });
    showFormat("fastq");
  }
  function showFormat(k) {
    var F = FORMATS[k];
    $$("#fmt-tabs .tab").forEach(function (b) { var on = b.getAttribute("data-k") === k; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    var C = Citer("r-fmt-" + k);
    var expl = F.lines.map(function (l) { return C.c(l[1]); });
    var html = "<h3>" + esc(F.title) + '</h3><div class="decoder">' + F.lines.map(function (l, i) { return '<button type="button" class="dline' + (i === 0 ? " on" : "") + '" data-i="' + i + '"><code>' + esc(l[0]) + "</code></button>"; }).join("") + '</div><p class="explain" id="fmt-explain">' + expl[0] + '</p><div class="boxref"><h4>References for this format</h4>' + C.list() + "</div>";
    $("#fmt-body").innerHTML = html;
    $$("#fmt-body .dline").forEach(function (b) { b.addEventListener("click", function () { $$("#fmt-body .dline").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); $("#fmt-explain").innerHTML = expl[+b.getAttribute("data-i")]; }); });
  }

  /* ---------- SAM FLAG decoder ---------- */
  var FLAGBITS = [[1, "read is paired"], [2, "both mates mapped in a proper pair"], [4, "read unmapped"], [8, "mate unmapped"], [16, "read on reverse strand"], [32, "mate on reverse strand"], [64, "first read of the pair"], [128, "second read of the pair"], [256, "secondary alignment"], [512, "failed quality checks"], [1024, "PCR or optical duplicate"], [2048, "supplementary (split) alignment"]];
  function renderFlag() {
    var v = parseInt($("#flag-in").value, 10); if (isNaN(v) || v < 0) v = 0; if (v > 4095) v = 4095;
    $("#flag-out").innerHTML = FLAGBITS.map(function (b) { var on = (v & b[0]) !== 0; return '<li class="' + (on ? "set" : "") + '"><b>' + b[0] + "</b> " + (on ? "" : "not ") + b[1] + "</li>"; }).join("");
  }

  /* ---------- Glossary ---------- */
  function renderGlossary() {
    var q = ($("#g-search").value || "").toLowerCase();
    var all = GLOSSARY.slice().sort(function (x, y) { return x[0].toLowerCase() < y[0].toLowerCase() ? -1 : 1; });
    var C = Citer("r-gloss"), html = all.map(function (g) { return C.c(g[1]); });
    var shown = all.map(function (g, i) { return [g, html[i]]; }).filter(function (p) { return !q || (p[0][0] + " " + strip(p[0][1])).toLowerCase().indexOf(q) >= 0; });
    $("#g-count").textContent = shown.length + " terms";
    $("#g-list").innerHTML = shown.length ? shown.map(function (p) { return "<div><dt>" + esc(p[0][0]) + "</dt><dd>" + p[1] + "</dd></div>"; }).join("") : '<p class="empty">No term matches "' + esc(q) + '". Try a shorter word.</p>';
    $("#g-refs").innerHTML = '<h4>References</h4>' + C.list();
  }

  /* ---------- Quiz ---------- */
  var qi = 0, score = 0, answered = false;
  function renderQuiz() {
    var box = $("#quiz-box");
    if (qi >= QUIZ.length) {
      box.innerHTML = '<p class="big">' + score + " / " + QUIZ.length + '</p><p>' + (score === QUIZ.length ? 'A perfect score. You are ready for lab meetings.' : 'Well done for working through it. The story of a cell, the layer pages and the Instruments page cover the ones you missed.') + '</p><button type="button" class="btn" id="q-restart">Start again</button>';
      $("#q-restart").addEventListener("click", function () { qi = 0; score = 0; renderQuiz(); });
      return;
    }
    answered = false;
    var Q = QUIZ[qi];
    box.innerHTML = '<p class="qnum">Question ' + (qi + 1) + " of " + QUIZ.length + '</p><h3 class="qtext">' + esc(Q.q) + '</h3><div class="opts">' + Q.a.map(function (a, i) { return '<button type="button" class="opt" data-i="' + i + '">' + esc(a) + "</button>"; }).join("") + '</div><div id="q-fb" class="fb" aria-live="polite"></div>';
    $$(".opt", box).forEach(function (b) {
      b.addEventListener("click", function () {
        if (answered) return; answered = true;
        var i = +b.getAttribute("data-i"), ok = i === Q.c; if (ok) score++;
        $$(".opt", box).forEach(function (x) { var j = +x.getAttribute("data-i"); if (j === Q.c) x.classList.add("right"); else if (j === i) x.classList.add("wrong"); x.disabled = true; });
        $("#q-fb").innerHTML = "<p><strong>" + (ok ? "Nicely done." : "Good guess, but not quite.") + "</strong> " + esc(Q.e) + '</p><p class="small qsrc">Sources: ' + (Q.r || []).map(function (k) { var r = CITES[k]; return link(r.t, r.u); }).join("; ") + '</p><button type="button" class="btn" id="q-next">' + (qi + 1 < QUIZ.length ? "Next question" : "See score") + "</button>";
        $("#q-next").addEventListener("click", function () { qi++; renderQuiz(); });
      });
    });
  }

  /* ---------- Init ---------- */
  function init() {
    buildDogma(); buildLayerTabs(); buildFormats(); renderQuiz();
    $("#g-search").addEventListener("input", renderGlossary); renderGlossary();
    $("#flag-in").addEventListener("input", renderFlag); renderFlag();
    $$("#iso-btns button").forEach(function (b) { b.addEventListener("click", function () { drawGene(b.getAttribute("data-k")); }); });
    drawGene("A");
    route();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
