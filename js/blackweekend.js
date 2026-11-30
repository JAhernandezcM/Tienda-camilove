(function () {
  var BW_START = new Date("2026-11-27T00:00:00-05:00");
  var BW_END = new Date("2026-11-29T23:59:59-05:00");
  var CM_START = new Date("2026-11-30T00:00:00-05:00");
  var CM_END = new Date("2026-11-30T23:59:59-05:00");

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function init() {
    var now = new Date();
    var isBW = now >= BW_START && now <= BW_END;
    var isCM = now >= CM_START && now <= CM_END;
    if (!isBW && !isCM) return;

    var end = isCM ? CM_END : BW_END;
    var labelTop = isCM ? "\u00daLTIMAS 24 HORAS DE DESCUENTO" : "OFERTAS POR TIEMPO LIMITADO";
    var title = isCM ? "CYBER MONDAY" : "BLACK WEEKEND";
    var sub = isCM
      ? "Solo hoy 30 de noviembre &middot; Hasta agotar existencias"
      : "27 al 29 de noviembre &middot; Hasta agotar existencias";
    var marqueeMsg = isCM
      ? "CYBER MONDAY  \u2022  Solo hoy 30 de noviembre  \u2022  \u00daltimas 24 horas de descuento  \u2022  "
      : "BLACK WEEKEND  \u2022  27 al 29 de noviembre  \u2022  Ofertas hasta agotar existencias  \u2022  ";
    var bgPanel = isCM
      ? "linear-gradient(135deg,#0f172a 0%,#1e293b 100%)"
      : "linear-gradient(135deg,#111 0%,#2a2113 100%)";
    var accent = isCM ? "#38bdf8" : "#f5d27a";
    var barBg = isCM ? "#0f172a" : "#111";

    var bar = document.querySelector(".marquee-bar");
    if (bar) {
      bar.style.background = barBg;
      var text = new Array(7).join(marqueeMsg);
      var items = bar.querySelectorAll(".marquee-item");
      for (var i = 0; i < items.length; i++) {
        items[i].textContent = text;
        items[i].style.color = accent;
        items[i].style.fontWeight = "800";
      }
    }

    var main = document.querySelector("main");
    var isHome = /(^|\/)(index\.html)?$/.test(location.pathname) || /catalogo/.test(location.pathname);
    if (main && isHome) {
      var box = document.createElement("section");
      box.id = "bw-banner";
      box.style.cssText = "background:" + bgPanel + ";color:" + accent + ";text-align:center;padding:22px 16px;border-bottom:3px solid " + accent + ";";
      box.innerHTML =
        '<div style="font-size:12px;letter-spacing:.3em;font-weight:700;opacity:.9">' + labelTop + '</div>' +
        '<div style="font-size:32px;line-height:1.1;font-weight:800;margin:6px 0;letter-spacing:.05em">' + title + '</div>' +
        '<div style="font-size:14px;color:#fff;margin-bottom:10px">' + sub + '</div>' +
        '<div style="font-size:13px;color:' + accent + '">Termina en <b id="bw-count" style="color:#fff;font-size:16px"></b></div>' +
        '<a href="catalogo.html" style="display:inline-block;margin-top:12px;background:' + accent + ';color:#0f172a;font-weight:800;padding:9px 26px;border-radius:999px;text-decoration:none;font-size:13px;letter-spacing:.08em">VER OFERTAS</a>';
      main.insertBefore(box, main.firstChild);
      var c = document.getElementById("bw-count");
      var tick = function () {
        var d = end - new Date();
        if (d <= 0) { box.remove(); return; }
        var h = Math.floor(d / 3600000), m = Math.floor(d % 3600000 / 60000), s = Math.floor(d % 60000 / 1000);
        c.textContent = (h >= 24 ? Math.floor(h / 24) + "d " : "") + pad(h % 24) + ":" + pad(m) + ":" + pad(s);
      };
      tick();
      setInterval(tick, 1000);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
