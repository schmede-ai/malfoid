// Malfoid Watch page: one big screen, four choices under it. Tapping a choice plays it on the big screen.
// Without JavaScript each choice is a plain link to YouTube.
(function () {
  var stage = document.querySelector(".stage iframe");
  var open = document.querySelector(".stage-open");
  var title = document.querySelector(".stage-title");
  var chans = Array.prototype.slice.call(document.querySelectorAll(".chan"));
  if (!stage || !chans.length) return;
  chans.forEach(function (c) {
    c.addEventListener("click", function (e) {
      e.preventDefault();
      if (c.getAttribute("aria-current") === "true") return;
      chans.forEach(function (o) { o.setAttribute("aria-current", o === c ? "true" : "false"); });
      var src = c.getAttribute("data-src");
      stage.src = src + (src.indexOf("?") < 0 ? "?" : "&") + "autoplay=1";
      stage.title = c.getAttribute("data-name");
      if (open) open.href = c.getAttribute("href");
      if (title) title.textContent = c.getAttribute("data-name");
      var r = stage.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) stage.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
})();
