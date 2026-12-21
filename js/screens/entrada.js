import { el } from '../ui.js';
import { CONFIG } from '../config.js';

/** Página institucional de entrada do SIGEIA Avaliações.
    Paleta amarela própria (#F2B600), design institucional/governamental.
    Sem login antigo: acessar leva ao SIGEIA-AUTH (CONFIG.loginUrl).
    Handoff e restante do app intocados. */
export default function entrada() {
  return el(`
    <div class="entrada">
      <div class="entrada-faixa" aria-hidden="true"><span></span><span></span><span></span></div>

      <header class="entrada-topo">
        <div class="entrada-topo-inner">
          <span class="entrada-topo-marca">
            <img src="assets/icons/icon.svg" alt="" width="34" height="34" />
            <span><strong>SIGEIA</strong><small>Plataforma de Gestão Educacional</small></span>
          </span>
          <span class="entrada-topo-selo">Acesso restrito · Rede de ensino</span>
        </div>
      </header>

      <div class="entrada-corpo">
        <aside class="entrada-hero">
          <div class="entrada-hero-topo">
            <span class="entrada-hero-icone"><img src="assets/icons/icon.svg" alt="" /></span>
            <span class="entrada-hero-eyebrow">Avaliação educacional</span>
          </div>
          <p class="entrada-hero-txt">Correção de provas<br />por cartão de respostas</p>
          <p class="entrada-hero-sub">Leitura dos cartões, apuração dos resultados e nota pronta para o diário, em um só lugar.</p>
          <ul class="entrada-hero-lista">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="m9 10 2 2 4-4"/></svg>
              <span><strong>Correção por cartão</strong><small>Provas corrigidas a partir do cartão de respostas</small></span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              <span><strong>Turmas e alunos</strong><small>Organização das turmas, dos alunos e das avaliações</small></span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 15v3"/><path d="M12 10v8"/><path d="M17 6v12"/></svg>
              <span><strong>Resultados</strong><small>Notas apuradas e prontas para o diário</small></span>
            </li>
          </ul>
        </aside>

        <main class="entrada-main">
          <p class="entrada-eyebrow">Sistema de avaliação da rede de ensino</p>
          <div class="entrada-brand">SIGEIA <span>AVALIAÇÕES</span></div>
          <h1>SIGEIA Avaliações — Correção de Provas</h1>
          <p class="entrada-lead">O <strong>SIGEIA AVALIAÇÕES</strong> corrige provas por cartão de respostas,
          organiza turmas, alunos e resultados e entrega a nota pronta para o diário,
          integrado aos demais sistemas SIGEIA.</p>

          <div class="entrada-cards">
            <article class="entrada-card">
              <span class="entrada-card-icone">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>
              </span>
              <h2>Cartão de respostas</h2>
              <p>Correção das provas a partir dos cartões preenchidos pelos alunos.</p>
            </article>
            <article class="entrada-card">
              <span class="entrada-card-icone">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg>
              </span>
              <h2>Nota para o diário</h2>
              <p>Resultados apurados e entregues prontos para o lançamento.</p>
            </article>
            <article class="entrada-card">
              <span class="entrada-card-icone">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              </span>
              <h2>Acesso protegido</h2>
              <p>Entrada única pelo SIGEIA-AUTH, somente para usuários autorizados.</p>
            </article>
          </div>

          <a class="entrada-btn" href="${CONFIG.loginUrl}">
            ACESSAR O SISTEMA
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>
          </a>
          <p class="entrada-note">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
            O acesso é restrito a professores e gestão escolar autorizados. Você será direcionado ao SIGEIA-AUTH para entrar com suas credenciais.
          </p>

          <div class="entrada-integra" aria-label="Sistemas integrados">
            <span class="entrada-integra-rotulo">Integrado ao ecossistema SIGEIA</span>
            <span class="entrada-chip">SIREDE+</span>
            <span class="entrada-chip">SIDED</span>
            <span class="entrada-chip">SIALUNO</span>
          </div>
        </main>
      </div>

      <section class="entrada-como" aria-label="Como acessar">
        <h2>Como acessar</h2>
        <div class="entrada-passos">
          <article><b>1</b><strong>Clique em acessar</strong><p>Você é direcionado ao SIGEIA-AUTH, a entrada única dos sistemas.</p></article>
          <article><b>2</b><strong>Informe CPF e senha</strong><p>Login em duas etapas, com bloqueio após 3 tentativas incorretas.</p></article>
          <article><b>3</b><strong>Entre direto aqui</strong><p>Como veio pelo Avaliações, o retorno é automático para este sistema.</p></article>
        </div>
      </section>

      <footer class="entrada-rodape">
        <div class="entrada-rodape-inner">
          <span><strong>SIGEIA Avaliações</strong> · Correção de provas por cartão de respostas</span>
          <span>Uso exclusivo da rede de ensino</span>
        </div>
      </footer>
    </div>`);
}
