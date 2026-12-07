// Odometer: reads out your position along the route (KM 0–5) as you scroll.
(function () {
  document.documentElement.classList.add("js");

  var sections = Array.prototype.slice.call(document.querySelectorAll("[data-km]"));
  var kmEl = document.querySelector("[data-odo]");
  var nameEl = document.querySelector("[data-odo-name]");
  if (!sections.length || !kmEl) return;

  var last = "";
  var ticking = false;

  function update() {
    ticking = false;
    var probe = window.scrollY + Math.min(140, window.innerHeight * 0.2);
    var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    var index = 0;

    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= probe) index = i;
    }

    var el = sections[index];
    var next = sections[index + 1];
    var span = next ? next.offsetTop - el.offsetTop : el.offsetHeight;
    var frac = Math.min(Math.max((probe - el.offsetTop) / span, 0), 0.9);
    var km = atEnd ? Number(sections[sections.length - 1].dataset.km) : Number(el.dataset.km) + frac;
    var label = atEnd ? sections[sections.length - 1].dataset.name : el.dataset.name;

    var text = km.toFixed(1);
    if (text + label !== last) {
      kmEl.textContent = text;
      nameEl.textContent = label;
      last = text + label;
    }
  }

  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
})();

// One flip-up per section: the lead sign swings down into place the first time it enters view.
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  var pending = [];
  Array.prototype.forEach.call(document.querySelectorAll(".lead"), function (el) {
    // Only signs that start below the fold get the entrance; anything already visible stays put.
    if (el.getBoundingClientRect().top > window.innerHeight) {
      el.classList.add("is-pending");
      pending.push(el);
    }
  });
  if (!pending.length) return;

  var ticking = false;
  function check() {
    ticking = false;
    var line = window.innerHeight * 0.9;
    pending = pending.filter(function (el) {
      if (el.getBoundingClientRect().top < line) { el.classList.remove("is-pending"); return false; }
      return true;
    });
    if (!pending.length) {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(check); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("hashchange", check);
})();
