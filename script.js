(function () {
  "use strict";

  var S = SITE;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var esc = function (v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  document.documentElement.classList.add("js");

  /* ---------- icons ---------- */
  var ICON = {
    arrow: '<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>',
    phone: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a2 2 0 0 1-2 2C10 20 4 14 4 6a2 2 0 0 1 1-2Z"/></svg>',
    wa: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.4-4.1A8 8 0 1 1 20 11.5Z"/><path d="M9 8.6c.3-.5.6-.5.9-.5h.4c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.5l-.5.6c-.1.1-.1.3 0 .4.5.9 1.3 1.6 2.3 2.1.2.1.3.1.4 0l.6-.7c.2-.2.3-.2.5-.1l1.6.8c.2.1.3.2.3.4 0 .6-.4 1.2-1 1.4-.8.3-1.9.1-3.1-.5-1.5-.8-2.7-2-3.4-3.4-.5-1-.5-1.9.1-2.5Z" fill="currentColor" stroke="none"/></svg>',
    pin: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg>'
  };

  var NEW_TAB = '<span class="sr"> (opens in a new tab)</span>';
  var waLink = "https://wa.me/" + S.contact.whatsapp + "?text=" + encodeURIComponent(S.enquiry.greeting);

  /* ---------- helpers ---------- */
  function img(i, extra) {
    extra = extra || {};
    return '<img src="' + esc(i.src) + '" alt="' + esc(i.alt) + '" width="' + i.w + '" height="' + i.h + '"' +
      (extra.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }
  function fig(i, cls, withCaption) {
    return '<figure class="' + cls + '">' + img(i) +
      (withCaption && i.caption ? '<figcaption>' + esc(i.caption) + '</figcaption>' : "") + "</figure>";
  }
  function btn(href, label, kind, icon, external) {
    return '<a class="btn btn--' + kind + '" href="' + esc(href) + '"' +
      (external ? ' target="_blank" rel="noopener"' : "") + ">" + (icon || "") + "<span>" + esc(label) + "</span>" +
      (external ? NEW_TAB : "") + "</a>";
  }

  /* ============================================================
     HERO
     ============================================================ */
  function renderHero() {
    $("#heroMedia").innerHTML =
      img(S.hero.image, { eager: true }).replace("<img ", '<img class="hero__img" ') +
      '<a class="hero__rating" href="' + esc(S.map.listingUrl) + '" target="_blank" rel="noopener">' +
      "<strong>" + S.rating.value + "</strong> on Google · " + S.rating.count + " reviews" + NEW_TAB + "</a>";

    $("#heroPanel").innerHTML =
      '<p class="label">' + esc(S.place) + "</p>" +
      "<h1>" + esc(S.hero.headline) + "</h1>" +
      "<p>" + esc(S.hero.intro) + "</p>" +
      '<div class="btn-row">' +
      btn("#about", "Explore the Villa", "solid") +
      btn("#contact", "Enquire Now", "line") +
      "</div>";
  }

  /* ============================================================
     ABOUT
     ============================================================ */
  function renderAbout() {
    $("#aboutBody").innerHTML = S.about.paragraphs.map(function (p, i) {
      return '<p class="' + (i === 0 ? "lead" : "") + '">' + esc(p) + "</p>";
    }).join("");

    $("#aboutFacts").innerHTML = S.about.facts.map(function (f) {
      return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>";
    }).join("");

    $("#aboutMedia").innerHTML =
      fig(S.about.main, "about__main", true) +
      fig(S.about.inset, "about__inset", true);
  }

  /* ============================================================
     BEDROOMS
     ============================================================ */
  function renderBedrooms() {
    $("#bedroomList").innerHTML = S.bedrooms.map(function (b, i) {
      var one = i === 0;
      var text =
        '<div class="bedroom__text">' +
        '<p class="label">' + esc(b.number) + "</p>" +
        "<h3>" + esc(b.title) + "</h3>" +
        "<p>" + esc(b.intro) + "</p>" +
        '<ul class="spec">' + b.specs.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
        "</div>";

      var media;
      if (one) {
        media =
          '<div class="bedroom__media">' +
          fig(b.main, "bedroom__main", true) +
          '<div class="bedroom__more">' +
          b.more.map(function (m, k) { return fig(m, "bedroom__sub bedroom__sub--" + (k + 1), true); }).join("") +
          "</div></div>";
      } else {
        media =
          '<div class="bedroom__media">' +
          fig(b.main, "bedroom__main", true) +
          fig(b.more[0], "bedroom__over", true) +
          "</div>";
      }
      return '<article class="bedroom bedroom--' + (one ? "one" : "two") + ' reveal" aria-label="' + esc(b.number) + '">' +
        (one ? text + media : media + text) + "</article>";
    }).join("");
  }

  /* ============================================================
     GALLERY + LIGHTBOX
     ============================================================ */
  var photos = [];
  function renderGallery() {
    var n = 0;
    $("#galleryRows").innerHTML = S.galleryRows.map(function (row) {
      return '<div class="g-row">' + row.map(function (p) {
        photos.push(p);
        var idx = n++;
        return '<button type="button" class="g-item" style="--r:' + (p.w / p.h).toFixed(4) + '" data-i="' + idx + '" aria-label="View photograph: ' + esc(p.caption || p.alt) + '">' +
          img(p) + "</button>";
      }).join("") + "</div>";
    }).join("");

    $$(".g-item").forEach(function (b) {
      b.addEventListener("click", function () { openLb(Number(b.getAttribute("data-i")), b); });
    });
  }

  var lb, lbImg, lbCap, lbCount, current = 0, lastFocus = null, touchX = null;

  function showPhoto(i, instant) {
    current = (i + photos.length) % photos.length;
    var p = photos[current];
    var apply = function () {
      var k = Math.min((window.innerWidth * 0.9) / p.w, (window.innerHeight * 0.74) / p.h, 1.8);
      lbImg.style.width = Math.round(p.w * k) + "px";
      lbImg.style.height = Math.round(p.h * k) + "px";
      lbImg.src = p.src;
      lbImg.alt = p.alt;
      lbCap.textContent = p.caption || "";
      lbCount.textContent = (current + 1) + " / " + photos.length;
      lbImg.classList.remove("is-out");
    };
    if (instant) { apply(); } else {
      lbImg.classList.add("is-out");
      setTimeout(apply, 180);
    }
    // warm the neighbours
    [current + 1, current - 1].forEach(function (k) {
      var q = photos[(k + photos.length) % photos.length]; var im = new Image(); im.src = q.src;
    });
  }
  function openLb(i, trigger) {
    lastFocus = trigger || document.activeElement;
    lb.hidden = false;
    document.body.classList.add("lb-open");
    requestAnimationFrame(function () { lb.classList.add("is-open"); });
    showPhoto(i, true);
    $("#lbClose").focus();
  }
  function closeLb() {
    lb.classList.remove("is-open");
    document.body.classList.remove("lb-open");
    setTimeout(function () { lb.hidden = true; }, 250);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function initLightbox() {
    lb = $("#lb"); lbImg = $("#lbImg"); lbCap = $("#lbCap"); lbCount = $("#lbCount");
    $("#lbClose").innerHTML = ICON.close;
    $("#lbPrev").innerHTML = ICON.prev;
    $("#lbNext").innerHTML = ICON.next;

    $("#lbClose").addEventListener("click", closeLb);
    $("#lbPrev").addEventListener("click", function () { showPhoto(current - 1); });
    $("#lbNext").addEventListener("click", function () { showPhoto(current + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb__fig")) closeLb(); });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      else if (e.key === "ArrowLeft") showPhoto(current - 1);
      else if (e.key === "ArrowRight") showPhoto(current + 1);
      else if (e.key === "Tab") {
        var f = $$("button", lb); var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener("resize", function () { if (!lb.hidden) showPhoto(current, true); });
    lb.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX; touchX = null;
      if (Math.abs(dx) > 50) showPhoto(current + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* ============================================================
     FACILITIES
     ============================================================ */
  function renderFacilities() {
    var F = S.facilities;
    $("#facLead").textContent = F.intro;

    $("#facilityBody").innerHTML =
      '<div class="fac fac--a reveal">' +
        '<figure class="fac__swing">' + img(F.swing.image) +
          "<figcaption><h3>" + esc(F.swing.title) + "</h3><p>" + esc(F.swing.text) + "</p></figcaption></figure>" +
        '<figure class="fac__terrace"><div class="fac__stack">' + img(F.terrace.image) +
          img(F.terrace.inset).replace("<img ", '<img class="fac__inset" ') + "</div>" +
          "<figcaption><h3>" + esc(F.terrace.title) + "</h3><p>" + esc(F.terrace.text) + "</p></figcaption></figure>" +
      "</div>" +
      '<div class="fac fac--b reveal">' +
        '<div class="fac__left"><div class="fac__copy"><h3>' + esc(F.food.title) + "</h3><p>" + esc(F.food.text) + "</p></div>" +
          fig(F.food.fire, "fac__fire", true) + "</div>" +
        '<div class="fac__pair">' +
          F.food.dishes.map(function (d, k) { return fig(d, "fac__dish fac__dish--" + (k + 1), true); }).join("") +
        "</div>" +
      "</div>";
  }

  /* ============================================================
     LOCATION
     ============================================================ */
  function renderLocation() {
    $("#locAddress").innerHTML =
      "<strong>" + esc(S.name) + "</strong>" +
      S.contact.addressLines.map(function (l) { return "<span>" + esc(l) + "</span>"; }).join("") +
      '<span class="addr__phone">' + esc(S.contact.phoneDisplay) + "</span>";

    $("#locButtons").innerHTML =
      btn(S.map.directionsUrl, "Get Directions", "solid", ICON.pin, true) +
      btn(S.map.listingUrl, "Open in Google Maps", "line", ICON.arrow, true);

    $("#locMap").innerHTML =
      '<iframe title="Map showing the location of Shlok Villa in Sahan, Alibaug" src="' + esc(S.map.embedUrl) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';

    var N = S.nearby;
    $("#distance").innerHTML =
      '<div class="dist__head"><h3>Driving times from the villa</h3><p>' + esc(N.note) + "</p></div>" +
      '<ul class="dist__list">' + N.items.map(function (d) {
        var p = (d.max / N.scaleMax).toFixed(4);
        var t = d.min === d.max ? String(d.min) : d.min + "–" + d.max;
        return '<li class="dist__row" style="--p:' + p + '">' +
          '<span class="dist__name">' + esc(d.name) + "</span>" +
          '<span class="dist__track" aria-hidden="true"><i></i></span>' +
          '<span class="dist__time"><span class="sr">Approximately </span>' + t + '<small> min</small></span></li>';
      }).join("") + "</ul>";
  }

  /* ============================================================
     REVIEWS
     ============================================================ */
  function renderReviews() {
    $("#revScore").innerHTML =
      '<h2 id="revTitle" class="sr">Guest reviews</h2>' +
      '<p class="label">Google rating</p>' +
      '<p class="rev__num"><span>' + S.rating.value + '</span><small>/ ' + S.rating.outOf + "</small></p>" +
      '<p class="rev__count">Based on ' + S.rating.count + " reviews</p>" +
      '<a class="link" href="' + esc(S.map.listingUrl) + '" target="_blank" rel="noopener">Read all reviews on Google' + ICON.arrow + NEW_TAB + "</a>";

    $("#revQuotes").innerHTML = S.reviews.quotes.map(function (q) {
      return "<blockquote><p>&ldquo;" + esc(q) + "&rdquo;</p><footer>" + esc(S.reviews.source) + "</footer></blockquote>";
    }).join("");
  }

  /* ============================================================
     BOOKING
     ============================================================ */
  function renderBooking() {
    $("#bookIntro").textContent = S.booking.intro;
    $("#bookNote").textContent = S.booking.ratesNote;
    $("#platforms").innerHTML = S.booking.platforms.map(function (p) {
      return '<li><a class="platform" href="' + esc(p.url) + '" target="_blank" rel="noopener">' +
        '<span class="platform__name">' + esc(p.name) + "</span>" +
        '<span class="platform__note">' + esc(p.note) + "</span>" +
        ICON.arrow + NEW_TAB + "</a></li>";
    }).join("");
  }

  /* ============================================================
     CONTACT + FOOTER + WHATSAPP
     ============================================================ */
  function renderContact() {
    $("#contactBody").innerHTML =
      '<address class="contact__addr"><strong>' + esc(S.name) + "</strong><span>" + esc(S.contact.addressShort) + "</span></address>" +
      '<p class="contact__line"><span>Phone</span> <a href="tel:' + esc(S.contact.phoneDial) + '">' + esc(S.contact.phoneDisplay) + "</a></p>" +
      '<p class="contact__line"><span>Host</span> ' + esc(S.contact.host) + "</p>" +
      '<div class="btn-row">' +
      btn("tel:" + S.contact.phoneDial, "Call Now", "solid", ICON.phone) +
      btn(waLink, "WhatsApp", "line", ICON.wa, true) +
      btn(S.map.directionsUrl, "Get Directions", "line", ICON.pin, true) +
      "</div>";

    $("#footAddress").innerHTML = esc(S.contact.addressLines.join(", "));
    $("#footPhone").innerHTML = '<a href="tel:' + esc(S.contact.phoneDial) + '">' + esc(S.contact.phoneDisplay) + "</a>";
    $("#year").textContent = new Date().getFullYear();

    var wf = $("#waFloat"); wf.href = waLink; wf.innerHTML = ICON.wa;
  }

  function fmtDate(v) {
    var d = new Date(v + "T00:00:00");
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }
  function initEnquiry() {
    var form = $("#enquiry"), err = $("#formError");
    var inEl = $("#fIn"), outEl = $("#fOut");
    var today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    inEl.min = outEl.min = today.toISOString().slice(0, 10);
    inEl.addEventListener("change", function () { if (inEl.value) outEl.min = inEl.value; });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      err.textContent = "";
      var name = $("#fName").value.trim();
      var phone = $("#fPhone").value.trim();
      if (!name) { err.textContent = "Please enter your name."; $("#fName").focus(); return; }
      if (phone.replace(/\D/g, "").length < 7) { err.textContent = "Please enter a valid contact number."; $("#fPhone").focus(); return; }
      if (inEl.value && outEl.value && outEl.value <= inEl.value) { err.textContent = "Check-out should be after check-in."; outEl.focus(); return; }

      var lines = [S.enquiry.greeting, "", "Name: " + name, "Contact number: " + phone];
      if (inEl.value && outEl.value) lines.push("Preferred dates: " + fmtDate(inEl.value) + " to " + fmtDate(outEl.value));
      else if (inEl.value) lines.push("Preferred check-in: " + fmtDate(inEl.value));
      else if (outEl.value) lines.push("Preferred check-out: " + fmtDate(outEl.value));
      var msg = $("#fMsg").value.trim();
      if (msg) lines.push("Message: " + msg);

      window.open("https://wa.me/" + S.contact.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  }

  /* ============================================================
     NAVIGATION, REVEAL, ACTIVE LINK
     ============================================================ */
  function initNav() {
    var burger = $("#burger"), menu = $("#menu");
    function setMenu(open) {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("menu-open", open);
      if (open) { menu.hidden = false; requestAnimationFrame(function () { menu.classList.add("is-open"); }); }
      else { menu.classList.remove("is-open"); setTimeout(function () { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 300); }
    }
    burger.addEventListener("click", function () { setMenu(burger.getAttribute("aria-expanded") !== "true"); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") setMenu(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 1180 && burger.getAttribute("aria-expanded") === "true") setMenu(false); });

    var links = $$(".nav__links a");
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            links.forEach(function (a) { a.removeAttribute("aria-current"); });
            var a = map[en.target.id]; if (a) a.setAttribute("aria-current", "true");
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
    }
  }

  function initReveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- go ---------- */
  renderHero();
  renderAbout();
  renderBedrooms();
  renderGallery();
  renderFacilities();
  renderLocation();
  renderReviews();
  renderBooking();
  renderContact();
  initLightbox();
  initEnquiry();
  initNav();
  initReveal();
  document.documentElement.classList.add("ready");
})();
