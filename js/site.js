/* Desktop / Phone switch for figures that have both captures.
   The cross-fade lives in CSS; with prefers-reduced-motion it is instant. */
(function () {
  var phone = window.matchMedia && window.matchMedia("(max-width: 44rem)").matches;
  document.querySelectorAll(".fig[data-switch]").forEach(function (fig) {
    var buttons = fig.querySelectorAll(".switch button");
    var link = fig.querySelector(".fig-stage a");
    function show(view) {
      fig.setAttribute("data-view", view);
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-view") === view ? "true" : "false");
      });
      var img = fig.querySelector(".shot." + view);
      if (img && link) link.setAttribute("href", img.getAttribute("src"));
    }
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () { show(btn.getAttribute("data-view")); });
    });
    // On a phone-width screen, start on the phone capture. Applied once on load, never on resize.
    if (phone && fig.querySelector(".shot.phone")) show("phone");
  });
})();
