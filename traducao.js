// "Read in English" link: points to the current page translated by Google Translate,
// keeps code and formulas untranslated, and hides itself on the translated page.
(function () {
  var TRADUTOR = "https://sofiamunaro-github-io.translate.goog/";
  var PARAMETROS = "?_x_tr_sl=pt&_x_tr_tl=en&_x_tr_hl=en";

  // Marks code and formulas so the translator leaves them as they are
  function naoTraduzir() {
    document.querySelectorAll("pre, code, .katex").forEach(function (el) {
      el.setAttribute("translate", "no");
    });
  }
  naoTraduzir();
  window.addEventListener("load", naoTraduzir);

  var link = document.getElementById("link-traducao");
  if (!link) return;

  // Already inside the translator: hide the link
  if (location.hostname.indexOf("translate.goog") !== -1) {
    link.closest(".traducao").hidden = true;
    return;
  }

  // Page path relative to the site root (the folder of this script)
  var raiz = document.currentScript.src.replace(/traducao\.js(\?.*)?$/, "");
  var pagina = location.href.split(/[?#]/)[0];
  var caminho = pagina.indexOf(raiz) === 0 ? pagina.slice(raiz.length) : "";
  if (caminho === "index.html") caminho = "";
  link.href = TRADUTOR + caminho + PARAMETROS;
})();
