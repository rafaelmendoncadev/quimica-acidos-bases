/* ============================================================
   APP · controle de telas, navegação e inicialização
   ============================================================ */

/* Mostra uma tela e esconde as outras */
function irPara(tela) {
  const telas = document.querySelectorAll(".tela");
  telas.forEach(t => t.classList.remove("tela--ativa"));

  const alvo = document.getElementById("tela-" + tela);
  if (alvo) alvo.classList.add("tela--ativa");

  // Ações específicas ao entrar em cada tela
  if (tela === "modulos") renderModulos();
  if (tela === "simulado") mostrarInicioSimulado();
  if (tela === "certificado") gerarCertificado();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Salva o nome do aluno e vai para o conteúdo */
function salvarNomeAluno(event) {
  event.preventDefault();
  const nome = document.getElementById("input-nome").value.trim();
  if (!nome) return;
  localStorage.setItem("quimica_nome_aluno", nome);
  irPara("modulos");
}

/* Inicialização ao carregar a página */
document.addEventListener("DOMContentLoaded", () => {
  // Pré-preenche o nome se já existir
  const nomeSalvo = localStorage.getItem("quimica_nome_aluno");
  if (nomeSalvo) {
    const input = document.getElementById("input-nome");
    if (input) input.value = nomeSalvo;
  }
});
