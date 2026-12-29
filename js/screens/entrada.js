import { el } from '../ui.js';
import { CONFIG } from '../config.js';

/** Página institucional de entrada do SIGEIA Avaliações.
    Paleta amarela própria (#F2B600), design institucional/governamental
    no mesmo nível das landings do SIDED e do SIREDE+.
    Sem login antigo: acessar leva ao SIGEIA-AUTH (CONFIG.loginUrl, com sent=avaliacoes).
    Handoff e restante do app intocados. */
export default function entrada() {
  const ic = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const seta = ic('<path d="M7 17 17 7"/><path d="M8 7h9v9"/>');
  return el(`
    <div class="entrada">
      <div class="entrada-faixa" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="entrada-govbar"><div class="entrada-govbar-inner">
        <span><strong>SIGEIA</strong> · Plataforma de Gestão Educacional</span>
        <span>Acesso restrito · Rede de ensino</span>
      </div></div>

      <header class="entrada-topo">
        <div class="entrada-topo-inner">
          <span class="entrada-topo-marca">
            <img src="assets/icons/icon.svg?v=azul-verde-20261229" alt="" width="38" height="38" />
            <span><strong>SIGEIA AVALIAÇÕES</strong><small>Correção de provas por cartão de respostas</small></span>
          </span>
          <nav class="entrada-nav" aria-label="Navegação da página">
            <a href="#recursos">Recursos</a>
            <a href="#como-acessar">Como acessar</a>
            <a class="entrada-btn entrada-btn-nav" href="${CONFIG.loginUrl}">ACESSAR O SISTEMA ${seta}</a>
          </nav>
        </div>
      </header>

      <section class="entrada-hero">
        <div class="entrada-hero-inner">
          <div class="entrada-hero-texto">
            <span class="entrada-eyebrow">Avaliação educacional</span>
            <h1>Correção de provas por cartão de respostas<span>.</span></h1>
            <p class="entrada-lead">O <strong>SIGEIA AVALIAÇÕES</strong> lê os cartões, apura os resultados e entrega a nota pronta para o diário, integrado aos demais sistemas SIGEIA.</p>
            <div class="entrada-hero-acoes">
              <a class="entrada-btn" href="${CONFIG.loginUrl}">ACESSAR O SISTEMA ${seta}</a>
              <a class="entrada-btn-ghost" href="#como-acessar">Como acessar</a>
            </div>
            <p class="entrada-note">
              ${ic('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>')}
              Acesso restrito a professores e gestão escolar autorizados, pela entrada única do SIGEIA-AUTH.
            </p>
          </div>
          <aside class="entrada-painel" aria-label="Resumo do que o SIGEIA Avaliações organiza">
            <div class="entrada-painel-head"><h2>O que ele organiza</h2><span>Avaliações</span></div>
            <ul>
              <li><span class="ic">${ic('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>')}</span><div><strong>Cartões de respostas</strong><small>correção a partir do cartão</small></div></li>
              <li><span class="ic">${ic('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>')}</span><div><strong>Turmas e alunos</strong><small>organizados por avaliação</small></div></li>
              <li><span class="ic">${ic('<path d="M3 3v18h18"/><path d="M7 15v3"/><path d="M12 10v8"/><path d="M17 6v12"/>')}</span><div><strong>Resultados</strong><small>apuração por turma</small></div></li>
              <li><span class="ic">${ic('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>')}</span><div><strong>Nota para o diário</strong><small>pronta para o lançamento</small></div></li>
            </ul>
          </aside>
        </div>
      </section>

      <section class="entrada-block" id="recursos">
        <div class="entrada-section-head">
          <span class="entrada-kicker">Recursos</span>
          <h2>Da prova aplicada à nota no diário, em um só lugar</h2>
          <p>Turmas, alunos, cartões e resultados organizados para a correção ser rápida e conferível.</p>
        </div>
        <div class="entrada-cards">
          <article class="entrada-card"><span class="entrada-card-icone">${ic('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>')}</span><h3>Cartão de respostas</h3><p>Correção das provas a partir dos cartões preenchidos pelos alunos.</p></article>
          <article class="entrada-card"><span class="entrada-card-icone">${ic('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>')}</span><h3>Turmas e alunos</h3><p>Organização das turmas, dos alunos e das avaliações aplicadas.</p></article>
          <article class="entrada-card"><span class="entrada-card-icone">${ic('<path d="M3 3v18h18"/><path d="M7 15v3"/><path d="M12 10v8"/><path d="M17 6v12"/>')}</span><h3>Resultados apurados</h3><p>Notas calculadas e conferíveis por turma e por aluno.</p></article>
          <article class="entrada-card"><span class="entrada-card-icone">${ic('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>')}</span><h3>Nota para o diário</h3><p>Resultado entregue pronto para o lançamento no diário.</p></article>
          <article class="entrada-card"><span class="entrada-card-icone">${ic('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="m9 10 2 2 4-4"/>')}</span><h3>Avaliações gerais</h3><p>Provas da rede organizadas em um só sistema de correção.</p></article>
          <article class="entrada-card"><span class="entrada-card-icone">${ic('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>')}</span><h3>Acesso protegido</h3><p>Entrada única pelo SIGEIA-AUTH, somente para usuários autorizados.</p></article>
        </div>
        <div class="entrada-integra" aria-label="Sistemas integrados">
          <span class="entrada-integra-rotulo">Integrado ao ecossistema SIGEIA</span>
          <span class="entrada-chip">SIREDE</span>
          <span class="entrada-chip">SIDEGE</span>
          <span class="entrada-chip">SIALUNO</span>
        </div>
      </section>

      <section class="entrada-como" id="como-acessar" aria-label="Como acessar">
        <div class="entrada-como-box">
          <h2>Como acessar</h2>
          <p>A entrada é única para todos os sistemas SIGEIA. Como você veio pelo Avaliações, após o login o retorno é automático para cá.</p>
          <div class="entrada-passos">
            <article><b>1</b><strong>Clique em acessar</strong><p>Você é direcionado ao SIGEIA-AUTH, a entrada única dos sistemas.</p></article>
            <article><b>2</b><strong>Informe CPF e senha</strong><p>Login em duas etapas, com bloqueio após 3 tentativas incorretas.</p></article>
            <article><b>3</b><strong>Entre direto aqui</strong><p>O sistema reconhece a origem e você cai direto no Avaliações.</p></article>
          </div>
        </div>
      </section>

      <section class="entrada-cta">
        <div class="entrada-cta-inner">
          <div><h2>Pronto para corrigir as provas?</h2><p>Entre pela entrada única e abra suas turmas e avaliações.</p></div>
          <a class="entrada-btn" href="${CONFIG.loginUrl}">ACESSAR O SISTEMA ${seta}</a>
        </div>
      </section>

      <footer class="entrada-rodape">
        <div class="entrada-rodape-inner">
          <div><span class="entrada-fbrand">SIGEIA AVALIAÇÕES</span><p>Correção de provas por cartão de respostas, integrada ao ecossistema SIGEIA.</p></div>
          <nav class="entrada-footer-links" aria-label="Links do rodapé"><a href="#recursos">Recursos</a><a href="#como-acessar">Como acessar</a></nav>
        </div>
        <div class="entrada-rodape-bottom"><div class="entrada-rodape-bottom-inner"><span>Uso exclusivo da rede de ensino</span><span>Integrado ao SIGEIA</span></div></div>
      </footer>
    </div>`);
}
