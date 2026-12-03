/* 画面の動き。外部のスクリプトは使わない。JavaScriptが止まっていても記事は読める。 */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };

  /* ---------- スケルトン：画像が届くまで光る下地を出す ---------- */
  function ready(box) {
    box.classList.add("is-loaded");
    var card = box.closest(".card, .slide");
    if (card) card.classList.add("is-ready");
  }
  function watchImages(scope) {
    $$(".sk-media", scope).forEach(function (box) {
      var img = $("img", box);
      if (!img) return ready(box);
      if (img.complete && img.naturalWidth) return ready(box);
      img.addEventListener("load", function () { ready(box); }, { once: true });
      img.addEventListener("error", function () { ready(box); }, { once: true });
    });
  }

  /* ---------- 現れる動き ---------- */
  var io = null;
  function reveal(scope) {
    var els = $$("[data-reveal], [data-reveal-group] > *", scope);
    els.forEach(function (el) {
      if (el.parentElement && el.parentElement.hasAttribute("data-reveal-group")) {
        el.style.setProperty("--d", (Array.prototype.indexOf.call(el.parentElement.children, el) % 6) * 70 + "ms");
      }
    });
    if (!("IntersectionObserver" in window) || reduce) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    io = io || new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (el) { if (!el.classList.contains("in")) io.observe(el); });
  }

  /* ---------- 数字が増える動き ---------- */
  function countUp() {
    $$("[data-count]").forEach(function (el) {
      var to = parseInt(el.getAttribute("data-count"), 10) || 0;
      if (reduce || to < 2) return;
      var t0 = null;
      el.textContent = "0";
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / 1100);
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- ヘッダー：パララックス、縮む、読んだ量 ---------- */
  function header() {
    var head = $(".head"), layers = $$(".para [data-speed]"), bar = $(".progress span"), post = $(".post");
    var totop = $(".totop"), lastY = window.scrollY, mx = 0, my = 0, ticking = false;
    function paint() {
      ticking = false;
      var y = window.scrollY;
      if (head) {
        head.classList.toggle("scrolled", y > 24);
        head.classList.toggle("hide", y > 320 && y > lastY + 4 && !root.classList.contains("menu-open"));
        if (y < lastY - 4) head.classList.remove("hide");
      }
      lastY = y;
      if (!reduce) layers.forEach(function (l) {
        var s = parseFloat(l.getAttribute("data-speed")) || 0;
        l.style.transform = "translate3d(" + (mx * s * 40) + "px," + (y * s * 0.6 + my * s * 24) + "px,0)";
      });
      if (bar) {
        var p;
        if (post) {
          var r = post.getBoundingClientRect();
          p = (-r.top + 120) / Math.max(1, r.height - window.innerHeight + 120);
        } else {
          p = y / Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
        }
        bar.style.transform = "scaleX(" + Math.max(0, Math.min(1, p)) + ")";
      }
      if (totop) totop.classList.toggle("show", y > 700);
    }
    function ask() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    if (head && !reduce) head.addEventListener("pointermove", function (e) {
      var r = head.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
      ask();
    });
    paint();
  }

  /* ---------- ハンバーガーメニュー ---------- */
  function burger() {
    var btn = $(".burger"), drawer = $("#drawer");
    if (!btn || !drawer) return;
    function set(open) {
      root.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
      if (open) { var f = $(".drawer-nav a", drawer); if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 350); }
    }
    btn.addEventListener("click", function () { set(!root.classList.contains("menu-open")); });
    drawer.addEventListener("click", function (e) { if (e.target === drawer || e.target.closest("a")) set(false); });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && root.classList.contains("menu-open")) { set(false); btn.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 960) set(false); });
  }

  /* ---------- ドロップダウンメニュー ---------- */
  function dropdowns() {
    $$(".dd").forEach(function (dd) {
      var btn = $(".dd-btn", dd);
      function set(open) { dd.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); }
      btn.addEventListener("click", function (e) { e.stopPropagation(); set(!dd.classList.contains("open")); });
      dd.addEventListener("keydown", function (e) { if (e.key === "Escape") { set(false); btn.focus(); } });
      doc.addEventListener("click", function (e) { if (!dd.contains(e.target)) set(false); });
      dd.addEventListener("focusout", function (e) { if (!dd.contains(e.relatedTarget)) set(false); });
    });
  }

  /* ---------- 検索と予測変換 ---------- */
  var indexPromise = null;
  function loadIndex(url) {
    if (!indexPromise) {
      indexPromise = fetch(url, { credentials: "same-origin" })
        .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
        .then(function (j) {
          var yomi = [];
          Object.keys(j.yomi || {}).forEach(function (k) { yomi.push({ k: norm(k), w: j.yomi[k] }); });
          return { items: j.items || [], yomi: yomi };
        })
        .catch(function () { indexPromise = null; return { items: [], yomi: [] }; });
    }
    return indexPromise;
  }
  function norm(s) {
    s = String(s || "").normalize ? String(s || "").normalize("NFKC") : String(s || "");
    return s.toLowerCase().replace(/[ぁ-ゖ]/g, function (c) {
      return String.fromCharCode(c.charCodeAt(0) + 0x60);
    }).replace(/\s+/g, " ").trim();
  }
  // 読み（かな）を漢字の言葉に広げる。打ちかけでも前方一致で候補にする
  function expand(w, yomi) {
    var alts = [w];
    if (/^[\u30a1-\u30fcー]+$/.test(w)) {
      yomi.forEach(function (y) {
        if (y.k === w || (w.length >= 2 && y.k.indexOf(w) === 0)) alts.push(norm(y.w));
      });
    }
    return alts;
  }
  function score(item, q, yomi) {
    var words = norm(q).split(" ").filter(Boolean), t = norm(item.t), d = norm(item.d), c = norm(item.c), total = 0;
    for (var i = 0; i < words.length; i++) {
      var alts = expand(words[i], yomi || []), best = 0;
      alts.forEach(function (w, j) {
        var s = 0, bonus = j === 0 ? 1 : 0.9;
        if (t.indexOf(w) === 0) s = 10; else if (t.indexOf(w) > -1) s = 6;
        else if (c.indexOf(w) > -1) s = 4; else if (d.indexOf(w) > -1) s = 2;
        best = Math.max(best, s * bonus);
      });
      if (!best) return 0;
      total += best;
    }
    return total;
  }
  function terms(q, yomi) {
    // 予測変換の候補（言葉）
    var w = norm(q).split(" ").pop() || "", seen = {}, out = [];
    if (!w) return out;
    yomi.forEach(function (y) {
      var hit = y.k.indexOf(w) === 0 || norm(y.w).indexOf(w) === 0;
      if (hit && !seen[y.w] && norm(y.w) !== w) { seen[y.w] = 1; out.push(y.w); }
    });
    return out.sort(function (a, b) { return a.length - b.length; }).slice(0, 4);
  }
  function find(index, q) {
    return index.items.map(function (it) { return { it: it, s: score(it, q, index.yomi) }; })
      .filter(function (x) { return x.s > 0; })
      .sort(function (a, b) { return b.s - a.s; })
      .map(function (x) { return x.it; });
  }
  var lastYomi = [];
  function mark(el, text, q) {
    // 一致した部分に印を付ける（文字は textContent で入れる）
    var words = [], n = norm(text), hit = -1, len = 0;
    norm(q).split(" ").filter(Boolean).forEach(function (w) { words = words.concat(expand(w, lastYomi)); });
    for (var i = 0; i < words.length; i++) { var k = n.indexOf(words[i]); if (k > -1) { hit = k; len = words[i].length; break; } }
    if (hit < 0 || n.length !== text.length) { el.textContent = text; return; }
    el.appendChild(doc.createTextNode(text.slice(0, hit)));
    var m = doc.createElement("mark"); m.textContent = text.slice(hit, hit + len); el.appendChild(m);
    el.appendChild(doc.createTextNode(text.slice(hit + len)));
  }
  function searchPageUrl(form, q) {
    return form.getAttribute("action") + "#q=" + encodeURIComponent(q);
  }
  function autocomplete(form) {
    var input = $("input", form), list = $(".sug", form), active = -1, items = [], seq = 0;
    var url = form.getAttribute("data-index");
    function close() { list.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); active = -1; }
    function skeleton() {
      list.innerHTML = "";
      for (var i = 0; i < 3; i++) { var li = doc.createElement("li"); li.className = "sug-sk"; li.innerHTML = "<span></span><span></span>"; list.appendChild(li); }
      list.hidden = false; input.setAttribute("aria-expanded", "true");
    }
    function draw(q, data) {
      list.innerHTML = "";
      lastYomi = data.yomi;
      var res = q ? find(data, q).slice(0, 6) : data.items.slice(0, 4);
      items = res;
      var tw = q ? terms(q, data.yomi) : [];
      if (tw.length) {
        var row = doc.createElement("li"); row.className = "sug-terms"; row.setAttribute("role", "presentation");
        var lab = doc.createElement("span"); lab.textContent = "予測"; row.appendChild(lab);
        tw.forEach(function (w, i) {
          var b = doc.createElement("span"); b.className = "sug-term"; b.setAttribute("role", "option"); b.id = input.id + "-t" + i;
          b.textContent = w;
          b.addEventListener("mousedown", function (e) {
            e.preventDefault();
            var parts = input.value.trim().split(/\s+/); parts[parts.length - 1] = w;
            input.value = parts.join(" ") + " ";
            update();
          });
          row.appendChild(b);
        });
        list.appendChild(row);
      }
      var head = doc.createElement("li"); head.className = "sug-h"; head.setAttribute("role", "presentation");
      head.textContent = q ? (res.length ? "候補 " + res.length + "件" : "一致する記事はありません") : "新着の記事";
      list.appendChild(head);
      res.forEach(function (it, i) {
        var li = doc.createElement("li"); li.id = input.id + "-o" + i; li.setAttribute("role", "option");
        li.className = "sug-i"; li.style.setProperty("--i", i);
        var tag = doc.createElement("span"); tag.className = "cat cat-" + it.s; tag.textContent = it.c;
        var t = doc.createElement("span"); t.className = "sug-t"; mark(t, it.t, q);
        li.appendChild(tag); li.appendChild(t);
        li.addEventListener("mousedown", function (e) { e.preventDefault(); location.href = it.u; });
        list.appendChild(li);
      });
      if (q) {
        var all = doc.createElement("li"); all.className = "sug-all"; all.setAttribute("role", "option"); all.id = input.id + "-all";
        all.textContent = "「" + q + "」ですべての記事から探す";
        all.addEventListener("mousedown", function (e) { e.preventDefault(); location.href = searchPageUrl(form, q); });
        list.appendChild(all);
      }
      list.hidden = false; input.setAttribute("aria-expanded", "true"); active = -1;
    }
    function update() {
      var q = input.value.trim(), my = ++seq;
      if (!indexPromise) skeleton();
      loadIndex(url).then(function (data) {
        if (my !== seq || doc.activeElement !== input) return;
        setTimeout(function () { if (my === seq) draw(q, data); }, indexPromise ? 0 : 180);
      });
    }
    function move(d) {
      var opts = $$('[role="option"]', list);
      if (!opts.length) return;
      if (active > -1 && opts[active]) opts[active].classList.remove("on");
      active = (active + d + opts.length) % opts.length;
      opts[active].classList.add("on");
      input.setAttribute("aria-activedescendant", opts[active].id);
    }
    input.addEventListener("focus", update);
    input.addEventListener("input", update);
    input.addEventListener("blur", function () { setTimeout(close, 120); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); if (list.hidden) update(); else move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Escape") { close(); }
      else if (e.key === "Enter" && active > -1) {
        e.preventDefault();
        var opts = $$('[role="option"]', list), o = opts[active];
        if (o) o.dispatchEvent(new MouseEvent("mousedown"));
      }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (!q) { input.focus(); return; }
      if (form.closest(".search-page")) { location.hash = "q=" + encodeURIComponent(q); return; }
      location.href = searchPageUrl(form, q);
    });
  }
  function searchPage() {
    var box = $(".search-page");
    if (!box) return;
    var form = $("form", box), input = $("input", form), out = $(".search-results"), status = $(".search-status");
    function run() {
      var m = /(?:^|&)q=([^&]*)/.exec(location.hash.slice(1)), q = "";
      try { q = m ? decodeURIComponent(m[1]) : ""; } catch (e) { q = ""; }
      if (q && input.value !== q) input.value = q;
      out.innerHTML = "";
      for (var i = 0; i < 3; i++) { var sk = doc.createElement("li"); sk.className = "card card-sk"; sk.innerHTML = '<span class="sk-media"></span><span class="sk-line"></span><span class="sk-line s"></span>'; out.appendChild(sk); }
      loadIndex(form.getAttribute("data-index")).then(function (data) {
        setTimeout(function () {
          out.innerHTML = "";
          lastYomi = data.yomi;
          var res = q ? find(data, q) : data.items;
          status.textContent = q ? "「" + q + "」の記事：" + res.length + "件" : "すべての記事：" + res.length + "件";
          res.forEach(function (it, i) {
            var li = doc.createElement("li"); li.className = "card"; li.style.setProperty("--d", i * 60 + "ms");
            var a1 = doc.createElement("a"); a1.className = "card-img"; a1.href = it.u; a1.tabIndex = -1; a1.setAttribute("aria-hidden", "true");
            var sk = doc.createElement("span"); sk.className = "sk-media";
            var img = doc.createElement("img"); img.src = it.i; img.alt = ""; img.width = 1200; img.height = 630; img.loading = "lazy";
            sk.appendChild(img); a1.appendChild(sk); li.appendChild(a1);
            var body = doc.createElement("div"); body.className = "card-body";
            var meta = doc.createElement("p"); meta.className = "meta";
            var cat = doc.createElement("span"); cat.className = "cat cat-" + it.s; cat.textContent = it.c;
            var tm = doc.createElement("time"); tm.textContent = it.p;
            meta.appendChild(cat); meta.appendChild(tm);
            var h = doc.createElement("h3"); var a2 = doc.createElement("a"); a2.href = it.u; mark(a2, it.t, q); h.appendChild(a2);
            var d = doc.createElement("p"); d.className = "card-d"; d.textContent = it.d;
            body.appendChild(meta); body.appendChild(h); body.appendChild(d); li.appendChild(body);
            out.appendChild(li);
            requestAnimationFrame(function () { li.classList.add("in"); });
          });
          watchImages(out);
          cardGlow(out);
        }, 220);
      });
    }
    window.addEventListener("hashchange", run);
    run();
  }

  /* ---------- スライダー ---------- */
  function slider() {
    $$(".slider").forEach(function (box) {
      var track = $(".slides", box), slides = $$(".slide", box), dots = $$(".dot-b", box);
      var play = $(".sl-play", box), i = 0, timer = null, paused = reduce, hover = false, n = slides.length;
      if (!n) return;
      box.classList.add("ready");
      function go(k, user) {
        i = (k + n) % n;
        track.style.transform = "translate3d(" + (-100 * i) + "%,0,0)";
        slides.forEach(function (s, j) {
          s.classList.toggle("active", j === i);
          s.setAttribute("aria-hidden", String(j !== i));
          $$("a, button", s).forEach(function (a) { if (j !== i) a.setAttribute("tabindex", "-1"); else if (!a.classList.contains("slide-img")) a.removeAttribute("tabindex"); });
        });
        dots.forEach(function (d, j) { d.classList.toggle("on", j === i); d.setAttribute("aria-current", j === i ? "true" : "false"); });
        if (user) restart();
      }
      function stop() { clearInterval(timer); timer = null; box.classList.add("paused"); }
      function restart() {
        stop();
        if (paused || hover || n < 2) return;
        box.classList.remove("paused");
        dots.forEach(function (d) { d.classList.remove("run"); void d.offsetWidth; });
        if (dots[i]) dots[i].classList.add("run");
        timer = setInterval(function () { go(i + 1); dots.forEach(function (d) { d.classList.remove("run"); void d.offsetWidth; }); if (dots[i]) dots[i].classList.add("run"); }, 6000);
      }
      $(".sl-prev", box).addEventListener("click", function () { go(i - 1, true); });
      $(".sl-next", box).addEventListener("click", function () { go(i + 1, true); });
      dots.forEach(function (d, j) { d.addEventListener("click", function () { go(j, true); }); });
      play.addEventListener("click", function () {
        paused = !paused;
        play.setAttribute("aria-pressed", String(paused));
        play.setAttribute("aria-label", paused ? "自動再生を始める" : "自動再生を止める");
        restart();
      });
      box.addEventListener("pointerenter", function () { hover = true; stop(); });
      box.addEventListener("pointerleave", function () { hover = false; restart(); });
      box.addEventListener("focusin", function () { hover = true; stop(); });
      box.addEventListener("focusout", function (e) { if (!box.contains(e.relatedTarget)) { hover = false; restart(); } });
      box.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") go(i - 1, true);
        if (e.key === "ArrowRight") go(i + 1, true);
      });
      // 指でめくる
      var x0 = null, dx = 0;
      track.addEventListener("pointerdown", function (e) { x0 = e.clientX; dx = 0; track.classList.add("drag"); });
      window.addEventListener("pointermove", function (e) {
        if (x0 === null) return;
        dx = e.clientX - x0;
        track.style.transform = "translate3d(calc(" + (-100 * i) + "% + " + dx + "px),0,0)";
      });
      window.addEventListener("pointerup", function () {
        if (x0 === null) return;
        track.classList.remove("drag");
        x0 = null;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1), true); else go(i);
      });
      track.addEventListener("click", function (e) { if (Math.abs(dx) > 8) e.preventDefault(); }, true);
      doc.addEventListener("visibilitychange", function () { if (doc.hidden) stop(); else restart(); });
      go(0);
      restart();
    });
  }

  /* ---------- タブメニュー ---------- */
  function tabs() {
    $$(".tabs").forEach(function (list) {
      var btns = $$('[role="tab"]', list), ink = $(".tab-ink", list);
      function inkTo(b) {
        if (!ink || !b) return;
        ink.style.width = b.offsetWidth + "px";
        ink.style.transform = "translateX(" + b.offsetLeft + "px)";
      }
      function select(b, focus) {
        btns.forEach(function (x) {
          var on = x === b, p = doc.getElementById(x.getAttribute("aria-controls"));
          x.setAttribute("aria-selected", String(on));
          x.tabIndex = on ? 0 : -1;
          if (p) {
            p.hidden = !on;
            if (on) {
              p.classList.remove("swap"); void p.offsetWidth; p.classList.add("swap");
              setTimeout(function () { p.classList.remove("swap"); }, 420);
              $$(".grid > *", p).forEach(function (c) { c.classList.add("in"); });
              watchImages(p);
            }
          }
        });
        inkTo(b);
        if (focus) b.focus();
      }
      btns.forEach(function (b, k) {
        b.addEventListener("click", function () { select(b); });
        b.addEventListener("keydown", function (e) {
          var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (d) { e.preventDefault(); select(btns[(k + d + btns.length) % btns.length], true); }
        });
      });
      list.parentElement.classList.add("tabs-on");
      select(btns[0]);
      window.addEventListener("resize", function () { inkTo($('[aria-selected="true"]', list)); });
    });
  }

  /* ---------- よくある質問：なめらかに開く ---------- */
  function accordions() {
    if (reduce) return;
    $$("details.qa").forEach(function (d) {
      var sum = $("summary", d), body = $(".ans", d), anim = null;
      sum.addEventListener("click", function (e) {
        if (!body.animate) return;
        e.preventDefault();
        if (anim) anim.cancel();
        if (d.open) {
          var h = body.offsetHeight;
          d.classList.add("closing");
          anim = body.animate([{ height: h + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 260, easing: "ease" });
          anim.onfinish = function () { d.open = false; d.classList.remove("closing"); anim = null; };
        } else {
          d.open = true;
          var to = body.offsetHeight;
          anim = body.animate([{ height: "0px", opacity: 0 }, { height: to + "px", opacity: 1 }], { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)" });
          anim.onfinish = function () { anim = null; };
        }
      });
    });
  }

  /* ---------- 目次：今読んでいる見出しに印 ---------- */
  function scrollspy() {
    var links = $$(".side-toc a");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.remove("on"); });
          var a = map[e.target.id]; if (a) a.classList.add("on");
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(map).forEach(function (id) { var h = doc.getElementById(id); if (h) obs.observe(h); });
  }

  /* ---------- カードの光：指の位置に光を置く ---------- */
  function cardGlow(scope) {
    if (reduce) return;
    $$(".card, .theme, .banner", scope).forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ---------- ボタンの波紋 ---------- */
  function ripple() {
    if (reduce) return;
    doc.addEventListener("pointerdown", function (e) {
      var b = e.target.closest && e.target.closest(".button, .tab, .head-cta");
      if (!b) return;
      var r = b.getBoundingClientRect(), s = doc.createElement("span");
      s.className = "ripple";
      s.style.left = (e.clientX - r.left) + "px"; s.style.top = (e.clientY - r.top) + "px";
      b.appendChild(s);
      setTimeout(function () { s.remove(); }, 650);
    });
  }

  /* ---------- お知らせ（トースト） ---------- */
  function toast(msg) {
    var t = doc.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    doc.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("show"); });
    setTimeout(function () { t.classList.remove("show"); setTimeout(function () { t.remove(); }, 400); }, 2200);
  }
  function copyLink() {
    $$(".copy-link").forEach(function (b) {
      b.addEventListener("click", function () {
        var url = b.getAttribute("data-url");
        if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast("リンクをコピーしました"); }, function () { toast("コピーできませんでした"); });
        else toast("コピーできませんでした");
      });
    });
  }

  /* ---------- ページの切り替え：ふわっと消えて次へ ---------- */
  function transitions() {
    if (reduce) return;
    doc.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
      var url = new URL(a.href, location.href);
      if (url.origin !== location.origin || (url.pathname === location.pathname && url.hash)) return;
      e.preventDefault();
      root.classList.add("is-leaving");
      setTimeout(function () { location.href = a.href; }, 220);
    });
    window.addEventListener("pageshow", function () { root.classList.remove("is-leaving"); });
  }

  function start() {
    watchImages();
    reveal();
    header();
    burger();
    dropdowns();
    $$("form.search").forEach(autocomplete);
    searchPage();
    slider();
    tabs();
    accordions();
    scrollspy();
    cardGlow();
    ripple();
    copyLink();
    transitions();
    requestAnimationFrame(function () {
      root.classList.remove("is-loading");
      root.classList.add("is-ready");
      countUp();
    });
    // 画像が届かないときも、いつまでも光らせ続けない
    setTimeout(function () { $$(".sk-media").forEach(function (b) { var img = $("img", b); if (!img || (img.complete)) ready(b); }); }, 4000);
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", start); else start();
})();
