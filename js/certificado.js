/* ============================================================
   CERTIFICADO · só liberado com 10/10 acertos
   ============================================================ */

function gerarCertificado() {
  const corpo = document.getElementById("corpo-certificado");
  const aprovado = localStorage.getItem("quimica_aprovado") === "sim";

  // Bloqueio: só mostra o certificado se aprovado
  if (!aprovado) {
    corpo.innerHTML = `
      <div class="resultado-painel">
        <div class="resultado-painel__icone">🔒</div>
        <h2 style="color:var(--azul-escuro);">Certificado bloqueado</h2>
        <p class="resultado-painel__msg">
          O certificado de aptidão só é liberado para quem acertar <strong>todas as 10 questões</strong> do simulado.
        </p>
        <div style="display:flex;gap:0.7rem;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn--primario" onclick="irPara('simulado'); mostrarInicioSimulado();">Fazer simulado →</button>
          <button class="btn btn--secundario" onclick="irPara('modulos')">Estudar conteúdo 📖</button>
        </div>
      </div>
    `;
    return;
  }

  // Dados do aluno e data
  const nome = localStorage.getItem("quimica_nome_aluno") || "Estudante";
  const dataISO = localStorage.getItem("quimica_data_aprovado");
  const data = dataISO ? new Date(dataISO) : new Date();
  const dataFormatada = data.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

  corpo.innerHTML = `
    <div class="certificado">
      <div class="certificado__selo">🏆</div>
      <div class="certificado__cabecalho">Certificado de Aptidão</div>
      <h2 class="certificado__titulo">Ácidos e Bases</h2>
      <p class="certificado__texto">Certificamos que</p>
      <div class="certificado__nome">${escapeHtmlCert(nome)}</div>
      <p class="certificado__texto">
        concluiu com aproveitamento o curso de <strong>Ácidos e Bases</strong> da disciplina de
        Química (2º Ano do Ensino Médio), tendo acertado <strong>100% (10/10)</strong> do simulado
        de avaliação, demonstrando domínio sobre os conteúdos de acidez, basicidade, pH, soluções-tampão,
        indicadores e compostos orgânicos.
      </p>
      <div class="certificado__detalhes">
        Data de conclusão: <strong>${dataFormatada}</strong><br>
        Conteúdo: Capítulos 6, 7 e 10 — Ácidos e Bases
      </div>
      <div class="certificado__assinaturas">
        <div class="certificado__assinatura">
          <div class="certificado__linha"></div>
          Professor(a) responsável
        </div>
        <div class="certificado__assinatura">
          <div class="certificado__linha"></div>
          Plataforma de Estudos
        </div>
      </div>
      <div class="certificado__acoes">
        <button class="btn btn--primario" onclick="window.print()">🖨️ Imprimir / Salvar PDF</button>
        <button class="btn btn--secundario" onclick="irPara('simulado'); mostrarInicioSimulado();">Refazer simulado</button>
      </div>
    </div>
  `;
}

function escapeHtmlCert(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
