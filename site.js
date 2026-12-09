/* wFAST · site: WhatsApp, altura do aviso de desenvolvimento, menu do celular, surgir na rolagem e a conversa de exemplo. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  // WhatsApp da BK Serviços & Sistemas (o mesmo do site da BK)
  var ZAP_NUMERO = "5527998075772";
  var ZAP_MENSAGEM = "Olá! Vim pelo site do wFAST e quero ser avisado quando o bot de respostas rápidas para WhatsApp ficar pronto.";
  var linkZap = "https://wa.me/" + ZAP_NUMERO + "?text=" + encodeURIComponent(ZAP_MENSAGEM);
  document.querySelectorAll("[data-zap]").forEach(function (a) {
    a.href = linkZap;
    a.target = "_blank";
    a.rel = "noopener";
  });

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  // o topo fica logo abaixo do aviso de desenvolvimento, que muda de altura no celular
  var aviso = document.querySelector(".aviso-dev");
  function medir() { document.documentElement.style.setProperty("--aviso", aviso.offsetHeight + "px"); }
  medir();
  window.addEventListener("resize", medir);

  // menu do celular
  var botao = document.getElementById("abrir-menu");
  var menu = document.getElementById("menu");
  function fechar() {
    menu.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-label", "Abrir menu");
  }
  botao.addEventListener("click", function () {
    var aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", fechar); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fechar(); });

  var calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // surgir na rolagem
  var surgir = document.querySelectorAll(".surgir");
  if (calmo || !("IntersectionObserver" in window)) {
    surgir.forEach(function (el) { el.classList.add("visivel"); });
  } else {
    var obs = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) {
        if (it.isIntersecting) { it.target.classList.add("visivel"); obs.unobserve(it.target); }
      });
    }, { threshold: 0.15 });
    surgir.forEach(function (el) { obs.observe(el); });
  }

  // conversa de exemplo: as mensagens chegam uma a uma e recomeçam depois de um tempo
  var falas = Array.prototype.slice.call(document.querySelectorAll("#conversa > li"));
  if (calmo) { falas.forEach(function (f) { f.classList.add("visivel"); }); return; }

  function conversar() {
    var i = 0;
    falas.forEach(function (f) { f.classList.remove("visivel"); });
    (function proxima() {
      if (i >= falas.length) { setTimeout(conversar, 7000); return; }
      var f = falas[i++];
      f.classList.add("visivel");
      setTimeout(proxima, f.classList.contains("cli") ? 900 : 1500);
    })();
  }
  setTimeout(conversar, 400);
})();
