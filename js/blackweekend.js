(function () {
  var START = new Date("2026-11-27T00:00:00-05:00"), END = new Date("2026-11-29T23:59:59-05:00");
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function init() {
    var now = new Date();
    if (now < START || now > END) return;
    var bar = document.createElement("div");
    bar.id = "bw-banner";
    bar.style.cssText = "background:#111;color:#f5d27a;text-align:center;padding:10px 12px;font-size:13px;letter-spacing:.08em;font-weight:700;line-height:1.5;position:relative;z-index:60;";
    bar.innerHTML = '<span style="font-size:15px">&#9825; BLACK WEEKEND &#9825;</span> &nbsp;27 al 29 de noviembre &nbsp;&middot;&nbsp; Ofertas hasta agotar existencias &nbsp;&middot;&nbsp; Termina en <span id="bw-count" style="color:#fff"></span> &nbsp;<a href="catalogo.html" style="color:#111;background:#f5d27a;padding:3px 12px;border-radius:999px;text-decoration:none;margin-left:6px;white-space:nowrap">Ver ofertas</a>';
    document.body.insertBefore(bar, document.body.firstChild);
    var c = document.getElementById("bw-count");
    function tick() {
      var d = END - new Date();
      if (d <= 0) { bar.remove(); return; }
      var h = Math.floor(d / 3600000), m = Math.floor(d % 3600000 / 60000), s = Math.floor(d % 60000 / 1000);
      c.textContent = Math.floor(h / 24) + "d " + pad(h % 24) + ":" + pad(m) + ":" + pad(s);
    }
    tick(); setInterval(tick, 1000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
