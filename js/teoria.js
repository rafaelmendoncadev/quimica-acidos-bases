/* ============================================================
   TEORIA · renderiza módulos e tópicos na tela
   ============================================================ */

/* Estado: qual tópico está sendo exibido (índices global e por capítulo) */
let topicoAtual = { capIdx: 0, topIdx: 0 };

/* Lista linear de todos os tópicos, para navegação anterior/próximo */
function listaTodosTopicos() {
  const lista = [];
  CONTEUDO.forEach((cap, ci) => {
    cap.topicos.forEach((t, ti) => lista.push({ capIdx: ci, topIdx: ti }));
  });
  return lista;
}

/* Marca um tópico como lido no localStorage */
function marcarTopicoLido(capId, topId) {
  const lidos = JSON.parse(localStorage.getItem("quimica_topicos_lidos") || "{}");
  lidos[capId + ":" + topId] = true;
  localStorage.setItem("quimica_topicos_lidos", JSON.stringify(lidos));
}

function topicoEstaLido(capId, topId) {
  const lidos = JSON.parse(localStorage.getItem("quimica_topicos_lidos") || "{}");
  return !!lidos[capId + ":" + topId];
}

/* Constrói a lista de capítulos/tópicos na tela de conteúdo */
function renderModulos() {
  const container = document.getElementById("lista-modulos");
  if (!container) return;
  container.innerHTML = "";

  CONTEUDO.forEach((cap, ci) => {
    const lidosCount = cap.topicos.filter(t => topicoEstaLido(cap.id, t.id)).length;
    const modulo = document.createElement("div");
    modulo.className = "modulo";
    modulo.innerHTML = `
      <div class="modulo__cabecalho" onclick="alternarModulo(this)">
        <div class="modulo__num">${cap.num}</div>
        <div class="modulo__titulos">
          <div class="modulo__rotulo">Capítulo ${cap.num} · ${lidosCount}/${cap.topicos.length} lidos</div>
          <div class="modulo__titulo">${cap.titulo}</div>
        </div>
        <div class="modulo__seta">▶</div>
      </div>
      <div class="modulo__lista">
        ${cap.topicos.map((t, ti) => `
          <div class="topico-item ${topicoEstaLido(cap.id, t.id) ? "lido" : ""}" onclick="abrirTopico(${ci}, ${ti})">
            <div class="topico-item__check">✓</div>
            <div class="topico-item__num">${cap.num}.${ti + 1}</div>
            <div class="topico-item__nome">${t.titulo}</div>
          </div>
        `).join("")}
      </div>
    `;
    container.appendChild(modulo);
  });
}

/* Abre/fecha um capítulo (acordeão) */
function alternarModulo(cabecalho) {
  const modulo = cabecalho.closest(".modulo");
  modulo.classList.toggle("aberto");
}

/* Abre um tópico específico */
function abrirTopico(capIdx, topIdx) {
  topicoAtual = { capIdx, topIdx };
  const cap = CONTEUDO[capIdx];
  const top = cap.topicos[topIdx];

  const corpo = document.getElementById("corpo-teoria");
  corpo.innerHTML = top.html;

  // Marca como lido
  marcarTopicoLido(cap.id, top.id);

  // Atualiza botões anterior/próximo
  atualizarNavegacaoTopico();

  irPara("teoria");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Atualiza estado dos botões anterior/próximo */
function atualizarNavegacaoTopico() {
  const todos = listaTodosTopicos();
  const pos = todos.findIndex(p => p.capIdx === topicoAtual.capIdx && p.topIdx === topicoAtual.topIdx);
  const btnAnt = document.getElementById("btn-topico-anterior");
  const btnProx = document.getElementById("btn-topico-proximo");
  btnAnt.disabled = pos <= 0;
  btnProx.disabled = pos >= todos.length - 1;
}

/* Navega para o tópico anterior */
function topicoAnterior() {
  const todos = listaTodosTopicos();
  const pos = todos.findIndex(p => p.capIdx === topicoAtual.capIdx && p.topIdx === topicoAtual.topIdx);
  if (pos > 0) {
    abrirTopico(todos[pos - 1].capIdx, todos[pos - 1].topIdx);
  }
}

/* Navega para o próximo tópico */
function topicoProximo() {
  const todos = listaTodosTopicos();
  const pos = todos.findIndex(p => p.capIdx === topicoAtual.capIdx && p.topIdx === topicoAtual.topIdx);
  if (pos < todos.length - 1) {
    abrirTopico(todos[pos + 1].capIdx, todos[pos + 1].topIdx);
  }
}
