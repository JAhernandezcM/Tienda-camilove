(function () {
  var START = new Date("2026-11-27T00:00:00-05:00"), END = new Date("2026-11-29T23:59:59-05:00");
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function init() {
    var now = new Date();
    if (now < START || now > END) return;

    // 1) Barra superior existente: la volvemos negra y dorada con el mensaje Black Weekend
    var bar = document.querySelector(".marquee-bar");
    if (bar) {
      bar.style.background = "#111";
      var msg = "BLACK WEEKEND  \u2022  27 al 29 de noviembre  \u2022  Ofertas hasta agotar existencias  \u2022  ";
      var text = new Array(7).join(msg);
      var items = bar.querySelectorAll(".marquee-item");
      for (var i = 0; i < items.length; i++) { items[i].textContent = text; items[i].style.color = "#f5d27a"; items[i].style.fontWeight = "800"; }
    }

    // 2) Panel destacado al inicio del contenido (index y catalogo)
    var main = document.querySelector("main");
    var isHome = /(^|\/)(index\.html)?$/.test(location.pathname) || /catalogo/.test(location.pathname);
    if (main && isHome) {
      var box = document.createElement("section");
      box.id = "bw-banner";
      box.style.cssText = "background:linear-gradient(135deg,#111 0%,#2a2113 100%);color:#f5d27a;text-align:center;padding:22px 16px;border-bottom:3px solid #f5d27a;";
      box.innerHTML =
        '<div style="font-size:12px;letter-spacing:.3em;font-weight:700;opacity:.9">OFERTAS POR TIEMPO LIMITADO</div>' +
        '<div style="font-size:32px;line-height:1.1;font-weight:800;margin:6px 0;letter-spacing:.05em">BLACK WEEKEND</div>' +
        '<div style="font-size:14px;color:#fff;margin-bottom:10px">27 al 29 de noviembre &middot; Hasta agotar existencias</div>' +
        '<div style="font-size:13px;color:#f5d27a">Termina en <b id="bw-count" style="color:#fff;font-size:16px"></b></div>' +
        '<a href="catalogo.html" style="display:inline-block;margin-top:12px;background:#f5d27a;color:#111;font-weight:800;padding:9px 26px;border-radius:999px;text-decoration:none;font-size:13px;letter-spacing:.08em">VER OFERTAS</a>';
      main.insertBefore(box, main.firstChild);
      var c = document.getElementById("bw-count");
      var tick = function () {
        var d = END - new Date();
        if (d <= 0) { box.remove(); return; }
        var h = Math.floor(d / 3600000), m = Math.floor(d % 3600000 / 60000), s = Math.floor(d % 60000 / 1000);
        c.textContent = Math.floor(h / 24) + "d " + pad(h % 24) + ":" + pad(m) + ":" + pad(s);
      };
      tick(); setInterval(tick, 1000);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
