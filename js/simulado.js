/* ============================================================
   SIMULADO · sorteio, exibição, submissão e correção
   ============================================================ */

const TOTAL_QUESTOES = 10;
let simuladoEstado = {
  questoes: [],      // questões sorteadas (10)
  respostas: [],     // índice da alternativa marcada em cada questão (ou null)
  iniciado: false
};

/* Sorteia 10 questões diferentes a cada tentativa */
function sortearQuestoes() {
  const copia = [...QUESTOES];
  // Embaralha (Fisher-Yates)
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia.slice(0, TOTAL_QUESTOES);
}

/* Embaralha as alternativas de cada questão, mantendo o controle da correta */
function embaralharAlternativas(questao) {
  const alts = questao.alternativas.map((texto, i) => ({ texto, original: i }));
  for (let i = alts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [alts[i], alts[j]] = [alts[j], alts[i]];
  }
  const corretaOriginal = questao.correta;
  let novaCorreta = -1;
  const novosTextos = alts.map((a, idx) => {
    if (a.original === corretaOriginal) novaCorreta = idx;
    return a.texto;
  });
  return { texto: novosTextos, correta: novaCorreta };
}

/* Mostra a tela inicial do simulado */
function mostrarInicioSimulado() {
  const div = document.getElementById("simulado-inicio");
  const divQ = document.getElementById("simulado-questoes");
  const divR = document.getElementById("simulado-resultado");
  divQ.innerHTML = "";
  divR.innerHTML = "";

  const nome = localStorage.getItem("quimica_nome_aluno") || "estudante";
  const aprovado = localStorage.getItem("quimica_aprovado") === "sim";

  div.innerHTML = `
    <div class="sim-intro">
      <div style="font-size:3rem;">📝</div>
      <h2>Simulado de Ácidos e Bases</h2>
      <p>Olá, <strong>${escapeHtml(nome)}</strong>! Você terá <strong>10 questões de múltipla escolha</strong>,
         sorteadas aleatoriamente. A cada nova tentativa, as questões serão diferentes.</p>
      <ul class="sim-regras">
        <li>✅ Cada questão vale 1,0 ponto.</li>
        <li>🎯 Você precisa acertar <strong>todas as 10</strong> para ser aprovado.</li>
        <li>📖 As questões erradas vêm com explicação baseada na teoria.</li>
        <li>🏆 Ao acertar 10/10, você libera o <strong>certificado de aptidão</strong>.</li>
      </ul>
      ${aprovado ? '<p style="color:var(--verde);font-weight:700;">🎉 Você já foi aprovado! Pode refazer o simulado ou ver seu certificado.</p>' : ""}
      <div style="display:flex;gap:0.7rem;justify-content:center;flex-wrap:wrap;margin-top:1rem;">
        <button class="btn btn--primario btn--grande" style="width:auto;" onclick="iniciarSimulado()">Iniciar simulado</button>
        ${aprovado ? '<button class="btn btn--verde" style="width:auto;" onclick="irPara(\'certificado\'); gerarCertificado();">Ver certificado 🏆</button>' : ""}
      </div>
    </div>
  `;
}

/* Inicia um novo simulado */
function iniciarSimulado() {
  simuladoEstado.questoes = sortearQuestoes().map(q => {
    const emb = embaralharAlternativas(q);
    return {
      topico: q.topico,
      enunciado: q.enunciado,
      alternativas: emb.texto,
      correta: emb.correta,
      explicacao: q.explicacao
    };
  });
  simuladoEstado.respostas = new Array(TOTAL_QUESTOES).fill(null);
  simuladoEstado.iniciado = true;

  document.getElementById("simulado-inicio").innerHTML = "";
  renderQuestoes();
}

/* Renderiza as questões na tela */
function renderQuestoes() {
  const div = document.getElementById("simulado-questoes");
  const respondidas = simuladoEstado.respostas.filter(r => r !== null).length;
  const pct = (respondidas / TOTAL_QUESTOES) * 100;

  let html = `
    <div class="sim-barra">
      <span>Progresso: ${respondidas} de ${TOTAL_QUESTOES} respondidas</span>
      <button class="btn btn--primario" style="width:auto;padding:0.5rem 1rem;" onclick="submeterSimulado()">Corrigir simulado →</button>
    </div>
    <div class="sim-progresso"><div class="sim-progresso__preenchimento" style="width:${pct}%;"></div></div>
  `;

  simuladoEstado.questoes.forEach((q, qi) => {
    const letras = ["A", "B", "C", "D"];
    const selecionada = simuladoEstado.respostas[qi];
    html += `
      <div class="questao" id="questao-${qi}">
        <div class="questao__enunciado">
          <span class="num">Questão ${qi + 1}.</span> ${q.enunciado}
          <div style="font-size:0.75rem;color:var(--texto-suave);margin-top:0.3rem;">Tópico: ${q.topico}</div>
        </div>
        <div class="alternativas">
          ${q.alternativas.map((alt, ai) => `
            <label class="alternativa ${selecionada === ai ? "selecionada" : ""}" onclick="marcarResposta(${qi}, ${ai})">
              <input type="radio" name="q${qi}" ${selecionada === ai ? "checked" : ""} />
              <div class="alternativa__letra">${letras[ai]}</div>
              <div class="alternativa__texto">${alt}</div>
            </label>
          `).join("")}
        </div>
      </div>
    `;
  });

  html += `
    <div style="text-align:center;margin:1.5rem 0;">
      <button class="btn btn--primario btn--grande" style="width:auto;" onclick="submeterSimulado()">Corrigir simulado →</button>
    </div>
  `;

  div.innerHTML = html;
  div.scrollIntoView({ behavior: "smooth" });
}

/* Marca a resposta escolhida */
function marcarResposta(qi, ai) {
  simuladoEstado.respostas[qi] = ai;
  renderQuestoes();
}

/* Submete e corrige o simulado */
function submeterSimulado() {
  const naoRespondidas = simuladoEstado.respostas.filter(r => r === null).length;
  if (naoRespondidas > 0) {
    if (!confirm(`Você deixou ${naoRespondidas} questão(ões) em branco. Submeter assim mesmo?`)) return;
  }

  // Calcula acertos
  let acertos = 0;
  simuladoEstado.questoes.forEach((q, qi) => {
    if (simuladoEstado.respostas[qi] === q.correta) acertos++;
  });

  // Renderiza resultado com correção
  renderResultado(acertos);
}

/* Renderiza a tela de resultado com correção detalhada */
function renderResultado(acertos) {
  document.getElementById("simulado-questoes").innerHTML = "";
  const div = document.getElementById("simulado-resultado");
  const aprovado = acertos === TOTAL_QUESTOES;

  // Painel de resultado
  let html = `
    <div class="resultado-painel">
      <div class="resultado-painel__icone">${aprovado ? "🏆" : (acertos >= 7 ? "💪" : "📚")}</div>
      <div class="resultado-painel__nota">${acertos} / ${TOTAL_QUESTOES}</div>
      <div class="resultado-painel__msg">
        ${aprovado
          ? "<strong>Parabéns! Você foi aprovado!</strong> Você dominou o conteúdo de Ácidos e Bases."
          : `Você acertou ${acertos} de ${TOTAL_QUESTOES}. Revise as questões erradas abaixo e tente novamente — você consegue!`
        }
      </div>
      <div style="display:flex;gap:0.7rem;justify-content:center;flex-wrap:wrap;">
        ${aprovado
          ? '<button class="btn btn--verde" onclick="irPara(\'certificado\'); gerarCertificado();">Ver meu certificado 🏆</button>'
          : ""
        }
        <button class="btn btn--secundario" onclick="refazerSimulado()">Refazer simulado 🔄</button>
        <button class="btn btn--secundario" onclick="irPara('modulos')">Estudar conteúdo 📖</button>
      </div>
    </div>
    <h3 style="margin:1.5rem 0 0.5rem;color:var(--azul-escuro);">Correção detalhada</h3>
    <p style="color:var(--texto-suave);margin-bottom:1rem;">Confira abaixo cada questão, a resposta correta e a explicação.</p>
  `;

  // Correção questão por questão
  const letras = ["A", "B", "C", "D"];
  simuladoEstado.questoes.forEach((q, qi) => {
    const resp = simuladoEstado.respostas[qi];
    const acertou = resp === q.correta;
    html += `
      <div class="questao ${acertou ? "correta" : "incorreta"}">
        <div class="questao__enunciado">
          <span class="num">Questão ${qi + 1}.</span> ${q.enunciado}
          <div style="font-size:0.75rem;color:var(--texto-suave);margin-top:0.3rem;">Tópico: ${q.topico}</div>
        </div>
        <div class="alternativas" style="pointer-events:none;">
          ${q.alternativas.map((alt, ai) => {
            let classe = "";
            if (ai === q.correta) classe = "certa";
            else if (ai === resp) classe = "marcada-errada";
            return `
              <div class="alternativa ${classe}">
                <div class="alternativa__letra">${letras[ai]}</div>
                <div class="alternativa__texto">${alt}${ai === q.correta ? " ✓" : ""}</div>
              </div>
            `;
          }).join("")}
        </div>
        <div class="feedback">
          <div class="feedback__rotulo ${acertou ? "feedback__rotulo--ok" : "feedback__rotulo--erro"}">
            ${acertou ? "✅ Resposta correta!" : "❌ Resposta incorreta."}
          </div>
          <div class="feedback__explicacao">${q.explicacao}</div>
        </div>
      </div>
    `;
  });

  div.innerHTML = html;

  // Se aprovado (10/10), marca no localStorage
  if (aprovado) {
    localStorage.setItem("quimica_aprovado", "sim");
    localStorage.setItem("quimica_data_aprovado", new Date().toISOString());
  }

  div.scrollIntoView({ behavior: "smooth" });
}

/* Refaz o simulado (novas questões) */
function refazerSimulado() {
  simuladoEstado.iniciado = false;
  simuladoEstado.questoes = [];
  simuladoEstado.respostas = [];
  document.getElementById("simulado-resultado").innerHTML = "";
  iniciarSimulado();
}

/* Utilitário: escapa HTML para evitar problemas com caracteres */
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
