(function () {
  var phone = "201065015136";
  var state = { color: "", size: "", qty: 1 };

  var colors = document.querySelectorAll("#colors .sw");
  var sizes = document.querySelectorAll("#sizes .size");
  var qtyEl = document.getElementById("qty");
  var btn = document.getElementById("orderBtn");
  var other = document.getElementById("otherColor");

  function pick(list, attr, key) {
    list.forEach(function (el) {
      el.addEventListener("click", function () {
        list.forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
        el.setAttribute("aria-pressed", "true");
        state[key] = el.getAttribute(attr);
        if (key === "color" && other) other.value = "";
        render();
      });
    });
  }
  pick(colors, "data-color", "color");
  pick(sizes, "data-size", "size");

  document.getElementById("plus").addEventListener("click", function () {
    state.qty = Math.min(50, state.qty + 1); render();
  });
  document.getElementById("minus").addEventListener("click", function () {
    state.qty = Math.max(1, state.qty - 1); render();
  });
  if (other) other.addEventListener("input", function () { state.color = ""; render(); });

  function chosenColor() {
    if (other && other.value.trim()) return other.value.trim();
    return state.color;
  }

  function buildLink() {
    var color = chosenColor();
    var lines = ["السلام عليكم، عايز أطلب فستان لوتس الشتوي:"];
    lines.push("اللون: " + (color || "—"));
    lines.push("المقاس: " + (state.size || "—"));
    lines.push("الكمية: " + state.qty);
    var n = document.getElementById("name").value.trim();
    var g = document.getElementById("gov").value.trim();
    if (n) lines.push("الاسم: " + n);
    if (g) lines.push("المحافظة: " + g);
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  function render() {
    qtyEl.textContent = state.qty;
    var ready = !!(chosenColor() && state.size);
    btn.href = ready ? buildLink() : "https://wa.me/" + phone;
    btn.textContent = ready ? "أكد الأوردر على واتساب" : "اختار اللون والمقاس الأول";
    btn.setAttribute("aria-disabled", ready ? "false" : "true");
    btn.style.opacity = ready ? "1" : ".55";
    btn.onclick = function (e) {
      if (!ready) { e.preventDefault(); document.getElementById("colors").scrollIntoView({ behavior: "smooth", block: "center" }); }
    };
  }
  ["name", "gov"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("input", render);
  });
  var f = document.getElementById("order");
  if (f) f.addEventListener("submit", function (e) { e.preventDefault(); });
  render();
})();
