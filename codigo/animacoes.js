/* Scalator — motor de animação da página de vendas.
 *
 * Regras que valem para tudo aqui:
 *  - Nada é obrigatório. Sem JS, sem IntersectionObserver ou com
 *    prefers-reduced-motion, a página aparece inteira e parada.
 *  - Um observer só para a página toda; cada elemento sai dele depois de
 *    aparecer uma vez. Nada é reanimado na rolagem de volta.
 *  - Trava de segurança: se algo falhar, tudo é revelado em 2,5 s.
 */
(function () {
  'use strict';

  var raiz = document.documentElement;
  var menosMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* A LISTA ABAIXO TEM QUE BATER COM A DE animacoes.css. */
  var SELETORES = [
    '[data-mo]',
    '.ld-sec-head > *',
    '.ld-card',
    '.ld-step',
    '.ld-shot > *',
    '.ld-rule',
    '.ld-offer-list li',
    '.ld-offer-card',
    '.ld-ctaband-in > *',
    '.ld-faq details',
    '.ld-foot-in > *',
    '.ld-hero-txt > *',
    '.ld-panel',
    '.ld-panel-note',
    '.ld-legend span'
  ].join(',');

  function revelarTudo() {
    var todos = document.querySelectorAll(SELETORES + ',.ld-pgrid > *');
    for (var i = 0; i < todos.length; i++) todos[i].classList.add('mo-dentro');
  }

  // Sem suporte ou sem vontade de movimento: mostra tudo e encerra.
  if (menosMovimento || !('IntersectionObserver' in window)) {
    revelarTudo();
    return;
  }

  // Trava de segurança contra qualquer falha silenciosa.
  var travaId = setTimeout(revelarTudo, 2500);

  /* ---------- Escalonamento ----------
     O índice vai no --mo-i; o CSS transforma em atraso. Reinicia a cada
     grupo de irmãos, para uma seção longa não herdar o atraso da anterior. */
  function indexar(lista) {
    var porPai = new Map();
    lista.forEach(function (el) {
      var pai = el.parentElement;
      var n = porPai.get(pai) || 0;
      // Teto de 6: além disso o último item esperaria tempo demais.
      el.style.setProperty('--mo-i', String(Math.min(n, 6)));
      porPai.set(pai, n + 1);
    });
  }

  var alvos = Array.prototype.slice.call(document.querySelectorAll(SELETORES));
  indexar(alvos);

  /* ---------- A grade da semana ----------
     Onda na diagonal: a coluna manda, a linha dá o atraso menor. Assim a
     escala parece ser preenchida dia a dia, que é o que o produto faz. */
  var grade = document.querySelector('.ld-pgrid');
  if (grade) {
    var celulas = Array.prototype.slice.call(grade.children);
    var COLUNAS = 7;
    celulas.forEach(function (cel, pos) {
      var linha = Math.floor(pos / COLUNAS);
      var coluna = pos % COLUNAS;
      cel.style.setProperty('--mo-i', String(coluna * 1.4 + linha * 0.9));
      alvos.push(cel);
    });
  }

  /* ---------- Contadores ----------
     Conta até o número final quando entra na tela. Curva de desaceleração,
     para o número frear em vez de parar seco. */
  function contar(el) {
    var alvo = parseInt(el.getAttribute('data-mo-contador'), 10);
    if (!isFinite(alvo) || alvo <= 0) return;
    var duracao = 900;
    var inicio = null;
    function passo(agora) {
      if (inicio === null) inicio = agora;
      var t = Math.min((agora - inicio) / duracao, 1);
      var suave = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(alvo * suave));
      if (t < 1) requestAnimationFrame(passo);
    }
    el.textContent = '0';
    requestAnimationFrame(passo);
  }

  /* ---------- Observer único ---------- */
  var observer = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('mo-dentro');
      if (e.target.hasAttribute('data-mo-contador')) contar(e.target);
      observer.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });

  alvos.forEach(function (el) { observer.observe(el); });

  // Contadores que não estejam entre os alvos de revelação.
  Array.prototype.forEach.call(document.querySelectorAll('[data-mo-contador]'), function (el) {
    if (alvos.indexOf(el) === -1) observer.observe(el);
  });

  clearTimeout(travaId);
  setTimeout(revelarTudo, 4000); // rede final, bem depois da animação

  /* ---------- Topo que encolhe ---------- */
  var topo = document.querySelector('.ld-top');
  if (topo) {
    var ultimo = false;
    var pendente = false;
    window.addEventListener('scroll', function () {
      if (pendente) return;
      pendente = true;
      requestAnimationFrame(function () {
        var rolou = window.scrollY > 40;
        if (rolou !== ultimo) { topo.classList.toggle('mo-rolado', rolou); ultimo = rolou; }
        pendente = false;
      });
    }, { passive: true });
  }

  raiz.classList.add('mo-pronto');
})();
