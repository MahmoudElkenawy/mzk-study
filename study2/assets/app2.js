/* FCIS Study 2 — الألوان والوضع والحجم والتكبير. نفس سلوك التطبيق. */
(function () {
  var PALS = [
    { id: "teal", name: "فيروزي" }, { id: "indigo", name: "نيلي" },
    { id: "plum", name: "برقوقي" }, { id: "forest", name: "غابة" },
    { id: "ember", name: "جمر" }, { id: "slate", name: "رمادي" },
    { id: "rose", name: "وردي" }
  ];
  var ZOOM_STEPS = [0.5, 0.6, 0.75, 0.9, 1, 1.25, 1.5, 1.75, 2];
  var state = { theme: "dark", palette: "teal", fs: 16, zoom: 1 };
  try {
    var raw = localStorage.getItem("app2.prefs");
    if (raw) { var o = JSON.parse(raw); for (var k in o) if (k in state) state[k] = o[k]; }
  } catch (e) {}
  function save() { try { localStorage.setItem("app2.prefs", JSON.stringify(state)); } catch (e) {} }
  var root = document.documentElement;

  function palColor(id, prop) {
    var d = document.createElement("div");
    d.setAttribute("data-theme", "dark");
    d.setAttribute("data-palette", id);
    d.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;pointer-events:none";
    document.body.appendChild(d);
    var v = getComputedStyle(d).getPropertyValue(prop).trim();
    if (d.parentNode) d.parentNode.removeChild(d);
    return v || "transparent";
  }
  function markPal() {
    var rows = document.querySelectorAll("#palList .palrow");
    for (var i = 0; i < rows.length; i++) {
      var on = rows[i].getAttribute("data-pal") === state.palette;
      rows[i].setAttribute("aria-checked", on ? "true" : "false");
      var ck = rows[i].querySelector(".ck");
      if (ck) ck.textContent = on ? "✓" : "";
    }
  }
  function applyPalette(id) {
    var ok = false;
    for (var i = 0; i < PALS.length; i++) if (PALS[i].id === id) ok = true;
    if (!ok) id = "teal";
    state.palette = id;
    if (id === "teal") root.removeAttribute("data-palette");
    else root.setAttribute("data-palette", id);
    markPal(); save();
  }
  function applyTheme(t) {
    state.theme = t === "light" ? "light" : "dark";
    root.setAttribute("data-theme", state.theme);
    var b = document.getElementById("btnTheme");
    if (b) b.setAttribute("title", state.theme === "dark" ? "الوضع النهاري" : "الوضع الليلي");
    save();
  }
  function applyFs(px) {
    state.fs = px;
    root.style.setProperty("--fs", px + "px");
    var b = document.getElementById("btnFs");
    if (b) b.textContent = px >= 19 ? "A" : "A+";
    save();
  }
  function applyZoom(z) {
    if (ZOOM_STEPS.indexOf(z) === -1) z = 1;
    state.zoom = z;
    var v = document.getElementById("view");
    if (v) v.style.zoom = z;
    var lab = document.getElementById("zoomVal");
    if (lab) lab.textContent = Math.round(z * 100) + "%";
    save();
  }
  function zoomBy(dir) {
    var i = ZOOM_STEPS.indexOf(state.zoom);
    if (i < 0) i = ZOOM_STEPS.indexOf(1);
    var j = Math.min(ZOOM_STEPS.length - 1, Math.max(0, i + dir));
    applyZoom(ZOOM_STEPS[j]);
  }
  function buildPanel() {
    var list = document.getElementById("palList");
    if (!list) return;
    list.innerHTML = "";
    PALS.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "palrow";
      b.setAttribute("role", "radio");
      b.setAttribute("data-pal", p.id);
      b.setAttribute("aria-checked", "false");
      b.innerHTML = '<span class="sw"><i style="background:' + palColor(p.id, "--bg") + '"></i>' +
        '<i style="background:' + palColor(p.id, "--panel") + '"></i>' +
        '<i style="background:' + palColor(p.id, "--cyan") + '"></i>' +
        '<i style="background:' + palColor(p.id, "--ink") + '"></i></span>' +
        '<span class="nm">' + p.name + '</span><span class="ck"></span>';
      b.addEventListener("click", function () { applyPalette(p.id); });
      list.appendChild(b);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildPanel();
    applyTheme(state.theme);
    applyPalette(state.palette);
    applyFs(state.fs || 16);
    applyZoom(state.zoom || 1);
    var pal = document.getElementById("palPanel"), pb = document.getElementById("btnPal");
    if (pb) pb.addEventListener("click", function () {
      var open = pal.hidden; pal.hidden = !open;
      pb.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!pal || pal.hidden) return;
      if (pal.contains(e.target) || (pb && pb.contains(e.target))) return;
      pal.hidden = true; if (pb) pb.setAttribute("aria-expanded", "false");
    });
    var tb = document.getElementById("btnTheme");
    if (tb) tb.addEventListener("click", function () { applyTheme(state.theme === "dark" ? "light" : "dark"); });
    var fb = document.getElementById("btnFs");
    if (fb) fb.addEventListener("click", function () { applyFs(state.fs >= 19 ? 16 : (state.fs || 16) + 1); });
    var zi = document.getElementById("btnZoomIn"), zo = document.getElementById("btnZoomOut"),
        zv = document.getElementById("zoomVal");
    if (zi) zi.addEventListener("click", function () { zoomBy(1); });
    if (zo) zo.addEventListener("click", function () { zoomBy(-1); });
    if (zv) zv.addEventListener("click", function () { applyZoom(1); });
  });
})();
