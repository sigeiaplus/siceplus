import { el } from '../ui.js';
import { CONFIG } from '../config.js';

/** Página institucional de entrada (padrão SIMADE), paleta amarela própria.
    Sem login antigo: acessar leva ao SIGEIA-AUTH. */
export default function entrada() {
  return el(`
    <div class="entrada">
      <aside class="entrada-hero" aria-hidden="true">
        <span class="mark lg"><img src="assets/icons/icon.svg" alt="" /></span>
        <div class="entrada-hero-txt">Correção de provas<br/>por cartão de respostas</div>
      </aside>
      <main class="entrada-main">
        <div class="entrada-brand">SIGEIA <span>AVALIAÇÕES</span></div>
        <h1>SIGEIA Avaliações — Correção de Provas</h1>
        <p>O <strong>SIGEIA AVALIAÇÕES</strong> corrige provas por cartão de respostas,
        organiza turmas, alunos e resultados e entrega a nota pronta para o diário,
        integrado aos demais sistemas SIGEIA.</p>
        <a class="entrada-btn" href="${CONFIG.loginUrl}">ACESSAR O SISTEMA <span aria-hidden="true">↗</span></a>
        <p class="entrada-note">O acesso é restrito a professores e gestão escolar autorizados.</p>
      </main>
    </div>`);
}
