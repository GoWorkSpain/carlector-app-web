// The home page's animations, with the app's timings: the scan line, the card that lands with sparks
// of its rarity, the album stickers and the badges. Without this script, or when the device asks for
// less motion, the page shows everything already in place.
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lights = document.querySelector(".lights");
  var wait = function (ms) { return new Promise(function (done) { setTimeout(done, ms); }); };

  /** Tints the background with the colour of a rarity. */
  function light(rarity) {
    if (!lights) return;
    var probe = document.createElement("i");
    probe.className = "r-" + rarity;
    document.body.appendChild(probe);
    lights.style.setProperty("--light", getComputedStyle(probe).getPropertyValue("--r").trim());
    probe.remove();
  }

  /** Counts from `from` to `to` in the element, easing out like the app's numbered plate. */
  function count(element, from, to, ms) {
    if (calm) { element.textContent = to; return Promise.resolve(); }
    return new Promise(function (done) {
      var start = performance.now();
      (function step(now) {
        var p = Math.min(1, Math.max(0, (now - start) / ms));
        element.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step); else done();
      })(start);
    });
  }

  /* ---------- Scanner ---------- */
  var scanner = $("scanner");
  if (scanner) {
    var data = JSON.parse($("cars").textContent);
    var cars = data.cars;
    var card = $("card"), cardIn = card.firstElementChild, flip = $("flip"), reveal = $("reveal"), hud = $("hud");
    var shutter = $("shutter"), shutterText = $("shutter-text"), plate = $("plate"), points = $("points");
    var current = -1, busy = false, turned = false;

    var fill = function (attribute, values) {
      values.forEach(function (value, i) { all("[data-" + attribute + '="' + i + '"]', card).forEach(function (el) { el.textContent = value; }); });
    };
    var setCar = function (car) {
      card.className = "card r-" + car.rarity;
      reveal.className = "reveal r-" + car.rarity;
      $("card-img").src = car.img;
      $("card-img").alt = car.name;
      $("card-icon").innerHTML = car.icon;
      ["label", "initials", "brand", "name"].forEach(function (key) { all('[data-f="' + key + '"]', card).forEach(function (el) { el.textContent = car[key]; }); });
      fill("front", car.front);
      fill("back", car.back);
    };
    var aim = function (car) {
      all(".car-body", scanner)[0].style.setProperty("--m", "url(" + car.body + ")");
      all(".car-line", scanner).forEach(function (el) { el.style.setProperty("--m", "url(" + car.outline + ")"); });
    };
    var load = function (src) {
      var image = new Image();
      image.src = src;
      // A slow connection must not keep the visitor waiting: the card has its frame and data anyway.
      return Promise.race([image.decode().catch(function () {}), wait(3500)]);
    };
    var turn = function (to) {
      turned = to;
      card.classList.toggle("turned", to);
      cardIn.style.setProperty("--turn", to ? "180deg" : "0deg");
      all(".front", card)[0].setAttribute("aria-hidden", String(to));
      all(".back", card)[0].setAttribute("aria-hidden", String(!to));
      flip.setAttribute("aria-label", to ? data.flipBack : data.flip);
    };

    // As many sparks as the app: the rarer the card, the more there are.
    var sparks = function (car) {
      var box = $("sparks"), total = Math.min(28, 12 + car.rank * 3);
      box.textContent = "";
      for (var i = 0; i < total; i += 1) {
        var angle = (i / total) * Math.PI * 2, distance = (95 + ((i * 23) % 74)) * 2.1, size = 5 + (i % 4) * 2;
        var spark = document.createElement("i");
        spark.style.cssText = "width:" + size + "px;height:" + size * 1.8 + "px;background:" + (i % 3 === 0 ? "#ffc158" : "var(--r)");
        box.appendChild(spark);
        var end = "translate(" + Math.cos(angle) * distance + "px," + Math.sin(angle) * distance + "px) rotate(" + angle + "rad)";
        spark.animate([{ transform: "translate(0,0) rotate(" + angle + "rad)", opacity: 0 }, { opacity: 1, offset: 0.18 }, { opacity: 1, offset: 0.7 }, { transform: end, opacity: 0 }], { duration: 1150, easing: "cubic-bezier(0.15, 0.7, 0.3, 1)" });
      }
    };

    var hunt = async function () {
      if (busy) return;
      busy = true;
      shutter.setAttribute("aria-disabled", "true");
      current = (current + 1) % cars.length;
      var car = cars[current];
      if (!calm) {
        aim(car);
        hud.textContent = hud.dataset.scan;
        shutterText.textContent = shutterText.dataset.shoot;
        scanner.classList.remove("landing");
        scanner.dataset.state = "scan";
      }
      await Promise.all([load(car.img), wait(calm ? 0 : 1950)]);
      cardIn.style.transition = "none";
      turn(false);
      setCar(car);
      void cardIn.offsetWidth;
      cardIn.style.transition = "";
      points.textContent = calm ? car.points : 0;
      scanner.dataset.state = "card";
      light(car.rarity);
      $("live").textContent = data.found + " " + car.name + ", " + car.label;
      shutterText.textContent = shutterText.dataset.again;
      if (!calm) {
        scanner.classList.add("landing");
        sparks(car);
        await wait(380);
        await count(points, 0, car.points, Math.min(1000, 420 + car.points * 5));
        plate.classList.remove("shine");
        void plate.offsetWidth;
        plate.classList.add("shine");
        points.animate([{ transform: "scale(1)" }, { transform: "scale(1.2)" }, { transform: "scale(1)" }], { duration: 340, easing: "ease-out" });
      }
      load(cars[(current + 1) % cars.length].img);
      shutter.removeAttribute("aria-disabled");
      busy = false;
    };

    shutter.addEventListener("click", hunt);
    flip.addEventListener("click", function () { turn(!turned); });
    if (window.matchMedia("(hover: hover)").matches && !calm) {
      flip.addEventListener("pointermove", function (event) {
        var box = flip.getBoundingClientRect(), x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
        card.classList.add("tilting");
        cardIn.style.setProperty("--ry", (x - 0.5) * 16 + "deg");
        cardIn.style.setProperty("--rx", (0.5 - y) * 12 + "deg");
        card.style.setProperty("--gx", x * 100 + "%");
        card.style.setProperty("--gy", y * 100 + "%");
      });
      flip.addEventListener("pointerleave", function () {
        card.classList.remove("tilting");
        cardIn.style.setProperty("--ry", "0deg");
        cardIn.style.setProperty("--rx", "0deg");
      });
    }

    // The first hunt starts by itself, once; from then on, only when the visitor presses the button.
    if (calm) { current = 0; light(cars[0].rarity); } else { aim(cars[0]); hunt(); }
  }

  /** Runs `action` once per element, when that much of it is on screen. */
  function onSight(elements, threshold, margin, action) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        action(entry.target);
      });
    }, { threshold: threshold, rootMargin: margin });
    elements.forEach(function (element) { observer.observe(element); });
  }

  /* ---------- Rarities ---------- */
  var fan = $("fan");
  if (fan) {
    var rarities = JSON.parse($("rarity-data").textContent);
    fan.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button || button.getAttribute("aria-pressed") === "true") return;
      all("button", fan).forEach(function (other) { other.setAttribute("aria-pressed", String(other === button)); });
      var slug = button.dataset.rarity, info = rarities[slug], from = Number($("rarity-points").textContent);
      $("rarity").className = "rarity r-" + slug;
      $("rarity-name").textContent = info.name;
      $("rarity-example").textContent = info.example;
      count($("rarity-points"), from, info.points, 450);
      light(slug);
    });
    onSight([fan], 0.35, "0px", function () { fan.classList.add("open"); light(all('[aria-pressed="true"]', fan)[0].dataset.rarity); });
  }

  /* ---------- Album ---------- */
  var slots = all(".slot");
  if (slots.length && !calm) {
    var got = 0, queue = [], sticking = false, number = $("album-count"), bar = $("album-bar"), badges = all(".progress li");
    slots.forEach(function (slot) { slot.classList.remove("on"); });
    badges.forEach(function (badge) { badge.classList.remove("on"); });
    number.textContent = 0;
    bar.style.transform = "scaleX(0)";
    var stickNext = async function () {
      if (sticking) return;
      sticking = true;
      while (queue.length) {
        var slot = queue.shift();
        slot.classList.add("on", "stick");
        got += 1;
        number.textContent = got;
        bar.style.transform = "scaleX(" + got / slots.length + ")";
        badges.forEach(function (badge) { if (Number(badge.dataset.at) === got) badge.classList.add("on", "pop"); });
        await wait(190);
      }
      sticking = false;
    };
    onSight(slots, 0.6, "0px 0px -16% 0px", function (slot) { queue.push(slot); stickNext(); });
  }

  /* ---------- Challenges, ranking and map ---------- */
  onSight(all(".watch"), 0.4, "0px", function (row) {
    row.classList.add("seen");
    all("[data-count]", row).forEach(function (el) { count(el, 0, Number(el.dataset.count), 1200); });
  });
})();
