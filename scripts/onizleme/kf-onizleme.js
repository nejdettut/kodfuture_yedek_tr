// Önizleme (Claude yapıtı) için hafif istemci betiği: Next.js çalışma zamanı olmadan
// "Çalıştır" düğmeleri ve mini testler çalışır. Canlı sitede kullanılmaz.
(function () {
  // Önizleme sunucusu Pyodide'in dosya indirmelerine izin vermediği için burada Brython (tarayıcıda Python) kullanılır.
  // Canlı sitede Pyodide (CPython) çalışır.
  var taban = document.currentScript.src.replace(/kf-onizleme\.js.*$/, "");
  var yukleniyor = null;
  var kuyruk = Promise.resolve();

  function betik(src) {
    return new Promise(function (ok, hata) {
      var s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = function () { hata(new Error("Python yüklenemedi.")); };
      document.head.appendChild(s);
    });
  }

  var SARMAL = [
    "import sys",
    "from browser import window",
    "class _Yaz:",
    "    def write(self, t): window.kfYaz(t)",
    "    def flush(self): pass",
    "sys.stdout = _Yaz()",
    "sys.stderr = _Yaz()",
    "try:",
    "    exec(window.kfKod, {'__name__': '__main__'})",
    "except BaseException as _h:",
    "    window.kfHata(type(_h).__name__ + ': ' + str(_h))",
  ].join("\n");

  function pyodide() {
    if (yukleniyor) return yukleniyor;
    yukleniyor = betik(taban + "brython.min.js").then(function () { return betik(taban + "brython_stdlib.js"); }).then(function () {
      window.__BRYTHON__.imported = window.__BRYTHON__.imported || {};
      return {
        calistir: function (src, yaz, hata) {
          window.kfKod = src; window.kfYaz = yaz; window.kfHata = hata;
          window.__BRYTHON__.runPythonSource(SARMAL, { pythonpath: [] });
        },
      };
    });
    return yukleniyor;
  }

  document.querySelectorAll("[data-kf-runner]").forEach(function (kutu) {
    var dugme = Array.prototype.find.call(kutu.querySelectorAll("button"), function (b) { return /Çalıştır/.test(b.textContent); });
    if (!dugme) return;
    var ta = kutu.querySelector("textarea");
    var kod = kutu.querySelector("pre code");
    var cikti = document.createElement("pre");
    cikti.setAttribute("aria-live", "polite");
    cikti.className = "overflow-x-auto border-t border-beyaz/10 bg-black/25 p-4 font-mono text-sm leading-6 text-sari";
    cikti.hidden = true;
    var not = kutu.querySelector(":scope > p");
    kutu.insertBefore(cikti, not || null);
    dugme.addEventListener("click", function () {
      var src = ta ? ta.value : kod.textContent;
      var out = "";
      dugme.disabled = true;
      dugme.textContent = "Python yükleniyor…";
      kuyruk = kuyruk.then(function () {
        return pyodide().then(function (py) {
          dugme.textContent = "Çalışıyor…";
          var hatali = false;
          py.calistir(src, function (t) { out += t; }, function (m) { hatali = true; out += (out && !/\n$/.test(out) ? "\n" : "") + m; });
          cikti.className = hatali ? cikti.className.replace("text-sari", "text-[#ffb4a8]") : cikti.className.replace("text-[#ffb4a8]", "text-sari");
        }).catch(function (e) {
          var satirlar = String(e && e.message || e).trim().split("\n").filter(function (s) { return !/^\s*[\^~]+\s*$/.test(s); });
          out += satirlar.slice(-2).join("\n");
          cikti.className = cikti.className.replace("text-sari", "text-[#ffb4a8]");
        }).then(function () {
          cikti.textContent = out.replace(/\s+$/, "") || "(çıktı yok)";
          cikti.hidden = false;
          dugme.disabled = false;
          dugme.textContent = "▶ Çalıştır";
        });
      });
    });
  });

  document.querySelectorAll("[data-kf-quiz]").forEach(function (q) {
    var veri = JSON.parse(q.getAttribute("data-kf-quiz"));
    q.querySelectorAll("ol > li").forEach(function (li, i) {
      var dugmeler = li.querySelectorAll("button");
      dugmeler.forEach(function (b, j) {
        b.addEventListener("click", function () {
          dugmeler.forEach(function (x, k) {
            x.disabled = true;
            if (k === veri[i][0]) x.style.cssText = "border-color:#1a9e5c;background:#e6f7ee";
            else if (k === j) x.style.cssText = "border-color:#d9473b;background:#fdecea";
            else x.style.opacity = ".6";
          });
          var p = document.createElement("p");
          p.className = "mt-2 text-sm text-soluk";
          p.setAttribute("aria-live", "polite");
          p.textContent = (j === veri[i][0] ? "Doğru! " : "Olmadı. ") + veri[i][1];
          li.appendChild(p);
        });
      });
    });
  });
})();
