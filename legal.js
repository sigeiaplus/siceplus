// SIGEIA Avaliações - Termos, coleta de dados e cookies (banner + rodapé).
// Google Analytics só carrega depois do Aceitar no banner (ou se a escolha
// "aceitos" já estiver salva neste navegador). Recusar não carrega nada e
// apaga os cookies de medição que existirem.
(function () {
  'use strict';
  var CHAVE = 'sigeia_cookies_escolha';
  var GA_ID = 'G-ZVSKPD01N1';
  var medicaoCarregada = false;

  function escolha() {
    try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
  }
  function salvar(valor) {
    try { localStorage.setItem(CHAVE, valor); } catch (e) {}
  }
  function carregarMedicao() {
    if (medicaoCarregada) return;
    medicaoCarregada = true;
    window['ga-disable-' + GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  function desligarMedicao() {
    window['ga-disable-' + GA_ID] = true;
    document.cookie.split(';').forEach(function (parte) {
      var nome = parte.split('=')[0].trim();
      if (nome.indexOf('_ga') === 0 || nome === '_gid') {
        var host = location.hostname;
        [host, '.' + host].forEach(function (dominio) {
          document.cookie = nome + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + dominio;
        });
        document.cookie = nome + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      }
    });
  }
  if (escolha() === 'aceitos') carregarMedicao();
  else desligarMedicao();

  function fecharBanner() {
    var b = document.getElementById('sigeia-cookies-banner');
    if (b) b.remove();
  }
  function mostrarBanner() {
    fecharBanner();
    var banner = document.createElement('div');
    banner.id = 'sigeia-cookies-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Aviso de cookies');
    banner.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9990;max-width:720px;margin:0 auto;background:#FFFFFF;color:#1F2430;border:1px solid #E4E6EB;border-top:3px solid #F2B600;border-radius:14px;box-shadow:0 1px 3px rgba(16,24,40,.08),0 4px 12px rgba(16,24,40,.05);padding:16px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:15px;line-height:1.45';
    banner.innerHTML =
      '<strong>Cookies</strong>' +
      '<p style="margin:6px 0 12px">Usamos cookies necessários para o sistema funcionar e, somente com a sua permissão, cookies de medição (Google Analytics) para contar visitas. Sem o seu Aceitar, a medição não é carregada. ' +
      '<a href="/cookies.html" style="color:#7A5C00;font-weight:700">Saiba mais</a></p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px">' +
      '<button type="button" id="sigeia-cookies-aceitar" style="flex:1;min-width:130px;min-height:46px;border:1px solid #F2B600;border-radius:6px;background:#F2B600;color:#2E2400;font:inherit;font-weight:650;cursor:pointer">Aceitar</button>' +
      '<button type="button" id="sigeia-cookies-recusar" style="flex:1;min-width:130px;min-height:46px;border:1px solid #CFD3DA;border-radius:6px;background:#FFFFFF;color:#1F2430;font:inherit;font-weight:650;cursor:pointer">Recusar</button>' +
      '</div>';
    document.body.appendChild(banner);
    document.getElementById('sigeia-cookies-aceitar').addEventListener('click', function () {
      salvar('aceitos'); carregarMedicao(); fecharBanner();
    });
    document.getElementById('sigeia-cookies-recusar').addEventListener('click', function () {
      salvar('recusados'); desligarMedicao(); fecharBanner();
    });
  }

  function rodape() {
    if (document.getElementById('sigeia-rodape-legal')) return;
    var footer = document.createElement('footer');
    footer.id = 'sigeia-rodape-legal';
    footer.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px 18px;justify-content:center;align-items:center;padding:16px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:14px;color:#4B5464';
    footer.innerHTML =
      '<a href="/termos.html" style="color:inherit;font-weight:600">Termos de Serviço e Uso</a>' +
      '<a href="/coleta-de-dados.html" style="color:inherit;font-weight:600">Declaração de Coleta de Dados</a>' +
      '<button type="button" id="sigeia-cookies-reabrir" style="border:0;background:none;padding:0;color:inherit;font:inherit;font-weight:600;text-decoration:underline;cursor:pointer">Cookies</button>';
    document.body.appendChild(footer);
    document.getElementById('sigeia-cookies-reabrir').addEventListener('click', mostrarBanner);
  }

  function iniciar() {
    rodape();
    if (!escolha()) mostrarBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
