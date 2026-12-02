/* ==========================================================
   IMD318 – Personal Resume Website
   File   : js/script.js
   Purpose: digital clock, notifications (toast), time-based greeting,
            visitor counter, typing animation, skill bars,
            search, gallery lightbox, A-/A+ text size, glow mode,
            contact form, back-to-top button.
   Everything is wrapped in DOMContentLoaded.
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. TOAST / IN-PAGE NOTIFICATION ---------- */
  var toast = document.getElementById("toast");
  function showToast(msg, ms) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(function () { toast.classList.remove("show"); }, ms || 4000);
  }

  /* ---------- 2. DIGITAL CLOCK + DATE ---------- */
  var clock = document.getElementById("clock");
  var today = document.getElementById("today");
  function tick() {
    var d = new Date();
    if (clock) clock.textContent = d.toLocaleTimeString("en-GB");
    if (today) {
      today.textContent = d.toLocaleDateString("en-GB", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
      });
    }
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- 3. TIME-BASED GREETING + VISITOR COUNTER ---------- */
  var greet = document.getElementById("greeting");
  if (greet) {
    var h = new Date().getHours();
    var text = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : h < 21 ? "Good evening" : "Good night";
    greet.textContent = text + ", welcome to my website!";
  }
  var counter = document.getElementById("visits");
  try {
    var v = parseInt(localStorage.getItem("imd318_visits") || "0", 10) + 1;
    localStorage.setItem("imd318_visits", v);
    if (counter) counter.textContent = v;
    if (document.body.dataset.page === "home") {
      showToast(v === 1 ? "👋 Welcome, new visitor!" : "✨ Welcome back! This is your visit number " + v + ".");
    }
  } catch (e) { /* localStorage not available – ignore */ }

  /* Browser notification button (Notification API) */
  var notifyBtn = document.getElementById("notifyBtn");
  if (notifyBtn) {
    notifyBtn.addEventListener("click", function () {
      if (!("Notification" in window)) { showToast("Your browser does not support notifications."); return; }
      Notification.requestPermission().then(function (p) {
        if (p === "granted") {
          new Notification("Thank you!", { body: "Neon notifications enabled successfully 💜" });
        } else { showToast("Notifications were not allowed."); }
      });
    });
  }

  /* ---------- 4. TYPING ANIMATION (home page) ---------- */
  var typing = document.getElementById("typing");
  if (typing) {
    var words = (typing.dataset.words || "").split("|");
    var w = 0, c = 0, del = false;
    (function type() {
      var word = words[w];
      typing.textContent = word.substring(0, c);
      if (!del && c < word.length) { c++; setTimeout(type, 90); }
      else if (!del) { del = true; setTimeout(type, 1400); }
      else if (c > 0) { c--; setTimeout(type, 45); }
      else { del = false; w = (w + 1) % words.length; setTimeout(type, 300); }
    })();
  }

  /* ---------- 5. SCROLL PROGRESS BAR + BACK-TO-TOP BUTTON ---------- */
  var progress = document.getElementById("progress");
  var toTop = document.getElementById("toTop");
  window.addEventListener("scroll", function () {
    var st = document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? (st / max) * 100 : 0) + "%";
    if (toTop) toTop.classList.toggle("show", st > 400);
  });
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- 6. REVEAL + SKILL BARS WHEN VISIBLE ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("visible");
      var span = en.target.querySelector(".bar span");
      if (span) span.style.width = span.dataset.level + "%";
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal, .skill").forEach(function (el) { io.observe(el); });

  /* ---------- 7. MOBILE MENU ---------- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open);
    });
  }

  /* ---------- 8. TEXT SIZE A- / A+ (ACCESSIBILITY) ---------- */
  var root = document.documentElement;
  var size = 17;
  try { size = parseInt(localStorage.getItem("imd318_font") || "17", 10); } catch (e) {}
  root.style.fontSize = size + "px";
  function setSize(n) {
    size = Math.max(14, Math.min(24, n));
    root.style.fontSize = size + "px";
    try { localStorage.setItem("imd318_font", size); } catch (e) {}
  }
  var fm = document.getElementById("fontMinus"), fp = document.getElementById("fontPlus");
  if (fm) fm.addEventListener("click", function () { setSize(size - 2); });
  if (fp) fp.addEventListener("click", function () { setSize(size + 2); });

  /* ---------- 9. GLOW EFFECT TOGGLE ---------- */
  var glowBtn = document.getElementById("glowBtn");
  try { if (localStorage.getItem("imd318_glow") === "off") document.body.classList.add("glow-off"); } catch (e) {}
  if (glowBtn) {
    glowBtn.addEventListener("click", function () {
      var off = document.body.classList.toggle("glow-off");
      try { localStorage.setItem("imd318_glow", off ? "off" : "on"); } catch (e) {}
      showToast(off ? "Glow turned off" : "Neon glow turned on ⚡", 1800);
    });
  }

  /* ---------- 9b. TEXT-ONLY MODE (accessibility) ---------- */
  var textBtn = document.getElementById("textBtn");
  try { if (localStorage.getItem("imd318_text") === "on") document.body.classList.add("text-only"); } catch (e) {}
  if (textBtn) {
    textBtn.addEventListener("click", function () {
      var on = document.body.classList.toggle("text-only");
      try { localStorage.setItem("imd318_text", on ? "on" : "off"); } catch (e) {}
      showToast(on ? "Text-only mode: ON" : "Text-only mode: OFF", 1800);
    });
  }

  /* ---------- 10. SITE SEARCH ---------- */
  var pages = [
    { t: "Home",                u: "index.html",        k: "home welcome introduction clock music" },
    { t: "Biodata",             u: "biodata.html",      k: "biodata name age address birth personal" },
    { t: "Education",          u: "education.html",    k: "education school university diploma spm uitm results" },
    { t: "Experience",         u: "experience.html",   k: "experience work rider delivery industrial training part time" },
    { t: "Skills & Hobbies",   u: "skills.html",       k: "skills hobbies html css languages tools" },
    { t: "Achievements",       u: "achievements.html", k: "achievements awards certificates courses" },
    { t: "Family",             u: "family.html",       k: "family father mother sibling" },
    { t: "Gallery",            u: "gallery.html",      k: "gallery photos pictures video music" },
    { t: "Contact",            u: "contact.html",      k: "contact email phone form message" },
    { t: "Reflection",         u: "reflection.html",   k: "reflection challenges lessons design choices" },
    { t: "Site Map",           u: "sitemap.html",      k: "sitemap pages navigation structure" }
  ];
  var sInput = document.getElementById("searchInput");
  var sList = document.getElementById("search-results");
  if (sInput && sList) {
    sInput.addEventListener("input", function () {
      var q = sInput.value.trim().toLowerCase();
      sList.innerHTML = "";
      if (!q) { sList.style.display = "none"; return; }
      var hits = pages.filter(function (p) { return (p.t + " " + p.k).toLowerCase().indexOf(q) > -1; });
      if (!hits.length) {
        sList.innerHTML = '<li class="none">No results.</li>';
      } else {
        hits.forEach(function (p) {
          var li = document.createElement("li");
          var a = document.createElement("a");
          a.href = p.u; a.textContent = p.t;
          li.appendChild(a); sList.appendChild(li);
        });
      }
      sList.style.display = "block";
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".search-box")) sList.style.display = "none";
    });
  }

  /* ---------- 11. GALLERY LIGHTBOX ---------- */
  var lb = document.getElementById("lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img"), lbCap = lb.querySelector("p");
    document.querySelectorAll(".gallery img").forEach(function (img) {
      img.addEventListener("click", function () {
        lbImg.src = img.src; lbImg.alt = img.alt;
        lbCap.textContent = img.closest("figure").querySelector("figcaption").textContent;
        lb.classList.add("open");
      });
    });
    lb.addEventListener("click", function (e) { if (e.target !== lbImg) lb.classList.remove("open"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("open"); });
  }

  /* ---------- 12. CONTACT FORM (no server) ---------- */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cname").value.trim();
      var msg = document.getElementById("cmsg").value.trim();
      if (!name || !msg) { showToast("⚠️ Please fill in your name and message."); return; }
      /* Open the visitor's email app with the message already written */
      var to = form.dataset.email;
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent("Message from " + name) +
        "&body=" + encodeURIComponent(msg);
      showToast("✅ Thank you, " + name + "! Your email app will open.");
    });
  }

  /* ---------- 13. COUNTDOWN (example: project due date) ---------- */
  var cd = document.getElementById("countdown");
  if (cd) {
    var target = new Date(cd.dataset.date).getTime();
    setInterval(function () {
      var diff = target - Date.now();
      if (diff <= 0) { cd.textContent = "The date has arrived! 🎉"; return; }
      var d = Math.floor(diff / 864e5), hh = Math.floor(diff % 864e5 / 36e5), m = Math.floor(diff % 36e5 / 6e4), s = Math.floor(diff % 6e4 / 1e3);
      cd.textContent = d + " days " + hh + " hrs " + m + " min " + s + " sec";
    }, 1000);
  }
});

/* ==========================================================
   14. RESPONSIVE IMAGE MAP
   The original <area> coordinates were made for a 900px-wide image. This function
   rescales the coordinates when the image shrinks on a phone.
   ========================================================== */
(function () {
  var img = document.querySelector("img[usemap]");
  if (!img) return;
  var map = document.querySelector("map[name='" + img.getAttribute("usemap").replace("#", "") + "']");
  var areas = map ? map.querySelectorAll("area") : [];
  areas.forEach(function (a) { a.dataset.orig = a.coords; });
  function rescale() {
    var ratio = img.clientWidth / 900; // 900 = width the coordinates were designed for (the SVG has no fixed natural size)
    areas.forEach(function (a) {
      a.coords = a.dataset.orig.split(",").map(function (n) { return Math.round(n * ratio); }).join(",");
    });
  }
  window.addEventListener("resize", rescale);
  img.addEventListener("load", rescale);
  rescale();
})();
