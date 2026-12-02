// Malfoid gallery viewer: tap a tile for the big picture, swipe or arrow keys for next/previous, a Download button
// for the full-size original. Without JavaScript each tile is still a plain link to the big picture.
(function () {
  var tiles = Array.prototype.slice.call(document.querySelectorAll(".tile"));
  var v = document.querySelector(".viewer");
  if (!v || !tiles.length) return;
  var img = v.querySelector("img"), dl = v.querySelector(".v-dl"), info = v.querySelector(".v-info"), i = 0;
  function show(k) {
    i = (k + tiles.length) % tiles.length;
    var t = tiles[i];
    img.src = t.getAttribute("href");
    img.alt = t.querySelector("img").alt;
    dl.href = t.getAttribute("data-dl");
    info.textContent = (i + 1) + " / " + tiles.length + " · " + t.getAttribute("data-w") + " × " + t.getAttribute("data-h");
  }
  function open(k) { show(k); v.hidden = false; document.body.style.overflow = "hidden"; }
  function close() { v.hidden = true; img.removeAttribute("src"); document.body.style.overflow = ""; }
  tiles.forEach(function (t, k) {
    t.addEventListener("click", function (e) { e.preventDefault(); open(k); });
  });
  v.querySelector(".v-close").addEventListener("click", close);
  v.querySelector(".v-prev").addEventListener("click", function () { show(i - 1); });
  v.querySelector(".v-next").addEventListener("click", function () { show(i + 1); });
  v.addEventListener("click", function (e) { if (e.target === v) close(); });
  document.addEventListener("keydown", function (e) {
    if (v.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(i - 1);
    else if (e.key === "ArrowRight") show(i + 1);
  });
  var x0 = null;
  v.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  v.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });
})();
