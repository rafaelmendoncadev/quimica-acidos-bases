/* ============================================================
   BANCO DE QUESTÕES · Ácidos e Bases
   Cada questão: { topico, enunciado, alternativas:[...], correta:0-3, explicacao }
   ============================================================ */

const QUESTOES = [

  /* ===== Cap. 6 · Constante de ionização (Ka) ===== */
  {
    topico: "Constante de ionização (Ka)",
    enunciado: "Sobre a constante de ionização (Ka) dos ácidos, é correto afirmar:",
    alternativas: [
      "Quanto maior o Ka, mais fraco é o ácido.",
      "O Ka indica o quanto o ácido se ioniza em água; ácidos fortes têm Ka muito grande.",
      "O Ka depende da concentração inicial do ácido.",
      "Todos os ácidos têm o mesmo valor de Ka."
    ],
    correta: 1,
    explicacao: "O Ka mede a tendência de ionização. Ácidos fortes ionizam quase totalmente e têm Ka muito grande. O Ka depende da natureza do ácido e da temperatura, NÃO da concentração."
  },
  {
    topico: "Constante de ionização (Ka)",
    enunciado: "A constante de ionização do ácido cianídrico (HCN) vale 5 × 10⁻¹⁰ e a do ácido acético vale 1,8 × 10⁻⁵. Pode-se concluir que:",
    alternativas: [
      "HCN é ácido mais forte que o acético.",
      "Os dois têm a mesma força.",
      "O ácido acético é mais forte que o HCN.",
      "Não é possível comparar pelo Ka."
    ],
    correta: 2,
    explicacao: "Quanto MAIOR o Ka, mais forte o ácido. Como 1,8 × 10⁻⁵ > 5 × 10⁻¹⁰, o ácido acético é mais forte que o HCN (que é um ácido muito fraco)."
  },
  {
    topico: "Constante de ionização (Ka)",
    enunciado: "Para o equilíbrio HA ⇌ H⁺ + A⁻, a expressão correta da constante de ionização é:",
    alternativas: [
      "Ka = [HA] / ([H⁺] · [A⁻])",
      "Ka = [H⁺] · [A⁻] · [HA]",
      "Ka = [H⁺] · [A⁻] / [HA]",
      "Ka = [H⁺]² · [HA] / [A⁻]"
    ],
    correta: 2,
    explicacao: "Ka é o produto das concentrações dos íons formados dividido pela concentração da espécie não ionizada: Ka = [H⁺]·[A⁻]/[HA]."
  },

  /* ===== Cap. 6 · Lei da diluição ===== */
  {
    topico: "Lei da diluição",
    enunciado: "Ao diluir uma solução de um ácido fraco (adicionar mais água), o que acontece com o grau de ionização (α)?",
    alternativas: [
      "Aumenta, porque Ka = C·α² e C diminui.",
      "Diminui, porque há menos ácido.",
      "Permanece constante.",
      "Aumenta, mas só para ácidos fortes."
    ],
    correta: 0,
    explicacao: "Pela lei da diluição (Ka = C·α²), como Ka é constante e C (concentração) diminui ao diluir, α deve AUMENTAR. A proporção de moléculas ionizadas cresce."
  },
  {
    topico: "Lei da diluição",
    enunciado: "Um ácido fraco tem Ka = 1,8 × 10⁻⁵. Qual o grau de ionização numa solução 0,01 mol/L?",
    alternativas: [
      "α ≈ 0,042 (4,2%)",
      "α ≈ 0,0013 (0,13%)",
      "α ≈ 0,42 (42%)",
      "α ≈ 1 (100%)"
    ],
    correta: 0,
    explicacao: "α = √(Ka/C) = √(1,8×10⁻⁵ / 0,01) = √(1,8×10⁻³) ≈ √(18×10⁻⁴) ≈ 4,2×10⁻² = 0,042, ou seja, 4,2%."
  },
  {
    topico: "Lei da diluição",
    enunciado: "Quando diluímos um ácido fraco, embora o grau de ionização aumente, o pH sobe (fica menos ácido). Por quê?",
    alternativas: [
      "Porque o número absoluto de íons H⁺ diminui ao diluir.",
      "Porque a diluição não altera o pH.",
      "Porque diluir cria novos ácidos.",
      "Porque a água é ácida."
    ],
    correta: 0,
    explicacao: "Apesar de a proporção (α) aumentar, a quantidade total de H⁺ por litro diminui — a concentração de H⁺ cai, e portanto o pH sobe."
  },

  /* ===== Cap. 6 · Efeito do íon comum ===== */
  {
    topico: "Efeito do íon comum",
    enunciado: "Ao adicionar acetato de sódio (CH₃COONa) a uma solução de ácido acético (CH₃COOH), espera-se que:",
    alternativas: [
      "A ionização do ácido aumente.",
      "A ionização do ácido diminua, pois o íon acetato é comum.",
      "O pH diminua (mais ácido).",
      "Não haja qualquer efeito."
    ],
    correta: 1,
    explicacao: "O acetato (CH₃COO⁻) é íon comum ao equilíbrio CH₃COOH ⇌ H⁺ + CH₃COO⁻. Pelo Princípio de Le Chatelier, o equilíbrio se desloca para a esquerda, REDUZINDO a ionização e a [H⁺]."
  },
  {
    topico: "Efeito do íon comum",
    enunciado: "O efeito do íon comum é uma aplicação direta de qual princípio?",
    alternativas: [
      "Princípio de Avogadro",
      "Princípio de Le Chatelier",
      "Lei de Boyle",
      "Lei das proporções definidas"
    ],
    correta: 1,
    explicacao: "O efeito do íon comum decorre do Princípio de Le Chatelier: ao aumentar a concentração de um produto (íon comum), o equilíbrio se desloca no sentido contrário para minimizar essa perturbação."
  },

  /* ===== Cap. 6 · Autoionização da água (Kw) ===== */
  {
    topico: "Autoionização da água (Kw)",
    enunciado: "A 25 °C, o valor do produto iônico da água (Kw) é:",
    alternativas: [
      "1 × 10⁻¹⁴",
      "1 × 10⁻⁷",
      "1 × 10⁻¹",
      "1 × 10⁻²⁸"
    ],
    correta: 0,
    explicacao: "Kw = [H⁺]·[OH⁻] = 10⁻⁷·10⁻⁷ = 10⁻¹⁴ a 25 °C. Em qualquer solução aquosa a essa temperatura, o produto das concentrações de H⁺ e OH⁻ vale 10⁻¹⁴."
  },
  {
    topico: "Autoionização da água (Kw)",
    enunciado: "Numa solução em que [H⁺] = 10⁻³ mol/L, qual é a concentração de OH⁻ a 25 °C?",
    alternativas: [
      "10⁻³ mol/L",
      "10⁻¹¹ mol/L",
      "10⁻¹⁷ mol/L",
      "10⁻¹ mol/L"
    ],
    correta: 1,
    explicacao: "[OH⁻] = Kw/[H⁺] = 10⁻¹⁴/10⁻³ = 10⁻¹¹ mol/L. Como [H⁺] > [OH⁻], a solução é ácida."
  },
  {
    topico: "Autoionização da água (Kw)",
    enunciado: "A autoionização da água é um processo endotérmico. Aumentando a temperatura, o Kw:",
    alternativas: [
      "Aumenta",
      "Diminui",
      "Permanece igual",
      "Zera"
    ],
    correta: 0,
    explicacao: "Como o processo é endotérmico, pelo Princípio de Le Chatelier, aumentar a temperatura desloca o equilíbrio para a direita (formando mais íons), aumentando o Kw. A 100 °C, Kw ≈ 10⁻¹²."
  },
  {
    topico: "Autoionização da água (Kw)",
    enunciado: "Em água pura a 100 °C, em que [H⁺] = 10⁻⁶ mol/L, a água é:",
    alternativas: [
      "Ácida, pois [H⁺] > 10⁻⁷",
      "Neutra, pois [H⁺] = [OH⁻]",
      "Básica, pois há poucos íons.",
      "Impossível classificar."
    ],
    correta: 1,
    explicacao: "Neutra significa [H⁺] = [OH⁻]. A 100 °C, Kw = 10⁻¹², então em água pura [H⁺] = [OH⁻] = 10⁻⁶. O pH = 6, mas a água continua NEUTRA (não ácida) para aquela temperatura."
  },

  /* ===== Cap. 6 · Escala de pH ===== */
  {
    topico: "Escala de pH",
    enunciado: "Uma solução tem [H⁺] = 10⁻⁴ mol/L. Qual é o seu pH?",
    alternativas: [
      "pH = 4",
      "pH = 10",
      "pH = 4,5",
      "pH = 14"
    ],
    correta: 0,
    explicacao: "pH = −log[H⁺] = −log(10⁻⁴) = 4. Como pH < 7, a solução é ácida."
  },
  {
    topico: "Escala de pH",
    enunciado: "Uma solução básica tem pOH = 3. Qual é o seu pH, a 25 °C?",
    alternativas: [
      "pH = 3",
      "pH = 11",
      "pH = 7",
      "pH = 17"
    ],
    correta: 1,
    explicacao: "pH + pOH = 14, então pH = 14 − 3 = 11. Como pH > 7, confirma que é básica."
  },
  {
    topico: "Escala de pH",
    enunciado: "Uma solução tem [H⁺] = 1 × 10⁻⁹ mol/L. Ela é:",
    alternativas: [
      "Ácida",
      "Neutra",
      "Básica",
      "Impossível dizer"
    ],
    correta: 2,
    explicacao: "[H⁺] = 10⁻⁹ < 10⁻⁷, então [H⁺] < [OH⁻] e o pH = 9 > 7. Portanto, é uma solução básica."
  },
  {
    topico: "Escala de pH",
    enunciado: "Se uma solução tem pH = 2,5 (use log 3 ≈ 0,48), a concentração de H⁺ é aproximadamente:",
    alternativas: [
      "3 × 10⁻³ mol/L",
      "2,5 × 10⁻¹ mol/L",
      "1 × 10⁻²·⁵ mol/L",
      "10⁻¹ mol/L"
    ],
    correta: 0,
    explicacao: "[H⁺] = 10⁻ᵖᴴ = 10⁻²·⁵ = 10⁻³·10⁰·⁵ ≈ 3 × 10⁻³ mol/L (pois 10⁰·⁵ ≈ 3,16 ≈ 3)."
  },

  /* ===== Cap. 6 · Solubilidade de gases ===== */
  {
    topico: "Solubilidade de gases",
    enunciado: "A solubilidade de um gás em água AUMENTA quando:",
    alternativas: [
      "Aumenta a temperatura e diminui a pressão.",
      "Diminui a temperatura e aumenta a pressão.",
      "Aumenta a temperatura e a pressão.",
      "Diminui a temperatura e a pressão."
    ],
    correta: 1,
    explicacao: "A dissolução de gases é exotérmica: baixar a temperatura favorece. E pela Lei de Henry, aumentar a pressão aumenta a solubilidade. Portanto: baixa temperatura + alta pressão."
  },
  {
    topico: "Solubilidade de gases",
    enunciado: "Por que uma garrafa de refrigerante perde o gás quando aberta?",
    alternativas: [
      "Porque a pressão diminui, reduzindo a solubilidade do CO₂.",
      "Porque a temperatura aumenta.",
      "Porque o CO₂ reage com o ar.",
      "Porque a água evapora."
    ],
    correta: 0,
    explicacao: "Fechada, a alta pressão mantém o CO₂ dissolvido. Ao abrir, a pressão cai para a atmosférica e, pela Lei de Henry, a solubilidade do CO₂ diminui — o gás escapa em bolhas."
  },
  {
    topico: "Solubilidade de gases",
    enunciado: "Entre os gases abaixo, qual é o MAIS solúvel em água?",
    alternativas: [
      "O₂ (oxigênio)",
      "N₂ (nitrogênio)",
      "NH₃ (amônia)",
      "H₂ (hidrogênio)"
    ],
    correta: 2,
    explicacao: "A amônia (NH₃) reage com a água formando NH₄OH, por isso é MUITO mais solúvel que os outros gases (O₂, N₂, H₂), que não reagem e são pouco solúveis."
  },

  /* ===== Cap. 7 · Cálculo de pH ===== */
  {
    topico: "Cálculo de pH",
    enunciado: "Qual é o pH de uma solução de HCl 0,001 mol/L? (HCl é um ácido forte.)",
    alternativas: [
      "pH = 3",
      "pH = 1",
      "pH = 11",
      "pH = 0,001"
    ],
    correta: 0,
    explicacao: "HCl é ácido forte, ioniza totalmente: [H⁺] = 0,001 = 10⁻³ mol/L. pH = −log(10⁻³) = 3."
  },
  {
    topico: "Cálculo de pH",
    enunciado: "Qual o pH de uma solução de NaOH 0,01 mol/L? (NaOH é base forte.)",
    alternativas: [
      "pH = 2",
      "pH = 12",
      "pH = 10",
      "pH = 14"
    ],
    correta: 1,
    explicacao: "NaOH é base forte: [OH⁻] = 0,01 = 10⁻². pOH = 2, então pH = 14 − 2 = 12."
  },
  {
    topico: "Cálculo de pH",
    enunciado: "Para um ácido fraco como o acético, a concentração de H⁺ NÃO é igual à concentração do ácido, mas sim:",
    alternativas: [
      "[H⁺] = C (concentração inicial)",
      "[H⁺] = √(Ka · C)",
      "[H⁺] = Ka · C²",
      "[H⁺] = C/Ka"
    ],
    correta: 1,
    explicacao: "Para ácidos fracos, usa-se a aproximação [H⁺] = √(Ka·C). Só para ácidos fortes (ionização total) vale [H⁺] = C. Misturar os dois é o erro mais comum."
  },
  {
    topico: "Cálculo de pH",
    enunciado: "O pH do sangue humano é aproximadamente:",
    alternativas: [
      "1,5",
      "4,5",
      "7,4",
      "13"
    ],
    correta: 2,
    explicacao: "O sangue humano é levemente básico, com pH mantido entre 7,35 e 7,45 por sistemas-tampão (ex.: tampão bicarbonato)."
  },

  /* ===== Cap. 7 · Indicadores ===== */
  {
    topico: "Indicadores",
    enunciado: "A fenolftaleína, em meio fortemente básico (pH 12), apresenta qual cor?",
    alternativas: [
      "Incolor",
      "Rosa / magenta",
      "Amarela",
      "Vermelha"
    ],
    correta: 1,
    explicacao: "A fenolftaleína vira de incolor para rosa/magenta em pH acima de 8,2. Portanto, em pH 12, ela está rosa."
  },
  {
    topico: "Indicadores",
    enunciado: "Uma solução fica incolor com fenolftaleína. Pode-se afirmar com certeza que:",
    alternativas: [
      "A solução é ácida.",
      "O pH é menor que 8,2.",
      "A solução é neutra.",
      "O pH é maior que 10."
    ],
    correta: 1,
    explicacao: "A fenolftaleína só fica rosa em pH > 8,2. Sendo incolor, só podemos garantir que o pH é menor que 8,2 — pode ser ácido ou levemente básico. Não dá para precisar só com esse indicador."
  },
  {
    topico: "Indicadores",
    enunciado: "Qual indicador é mais adequado para diferenciar uma solução neutra de uma levemente básica (pH em torno de 7)?",
    alternativas: [
      "Fenolftaleína (8,2 – 10,0)",
      "Alaranjado de metila (3,1 – 4,4)",
      "Azul de bromotimol (6,0 – 7,6)",
      "Nenhum indicador serve."
    ],
    correta: 2,
    explicacao: "O azul de bromotimol vira entre pH 6,0 e 7,6, cobrindo a neutralidade. É ideal para diferenciar meio neutro de levemente básico. Os outros têm faixas inadequadas."
  },

  /* ===== Cap. 7 · Diagramas de distribuição ===== */
  {
    topico: "Diagramas de distribuição",
    enunciado: "Num diagrama de distribuição, em que pH as concentrações de HA e A⁻ são iguais (50% cada)?",
    alternativas: [
      "Em pH = 0",
      "Em pH = 7",
      "Em pH = pKa do ácido",
      "Em pH = 14"
    ],
    correta: 2,
    explicacao: "No ponto em que as duas curvas se cruzam (50% HA, 50% A⁻), o pH é igual ao pKa do ácido. É também o ponto de máxima capacidade tampão."
  },
  {
    topico: "Diagramas de distribuição",
    enunciado: "Para um ácido com pKa = 4,74 (acético), em pH = 9, qual espécie predomina?",
    alternativas: [
      "HA (ácido acético, CH₃COOH)",
      "A⁻ (acetato, CH₃COO⁻)",
      "As duas em igual quantidade",
      "Nenhuma das duas"
    ],
    correta: 1,
    explicacao: "Para pH > pKa, a forma desprotonada (A⁻) predomina. Como 9 > 4,74, predomina o acetato CH₃COO⁻."
  },
  {
    topico: "Diagramas de distribuição",
    enunciado: "A relação entre pKa e Ka é:",
    alternativas: [
      "pKa = −log Ka",
      "pKa = log Ka",
      "pKa = Ka · 10",
      "pKa = 1/Ka"
    ],
    correta: 0,
    explicacao: "pKa = −log Ka, analogamente ao pH. Quanto MENOR o pKa, mais FORTE o ácido (mais fácil ceder H⁺)."
  },

  /* ===== Cap. 7 · Solução-tampão ===== */
  {
    topico: "Solução-tampão",
    enunciado: "Uma solução-tampão é formada tipicamente por:",
    alternativas: [
      "Ácido forte + base forte",
      "Ácido fraco + sal desse ácido (ou base fraca + sal dessa base)",
      "Apenas água pura",
      "Ácido forte + água"
    ],
    correta: 1,
    explicacao: "Tampão = mistura de ácido fraco + seu sal (ex.: CH₃COOH + CH₃COONa) ou base fraca + seu sal (NH₄OH + NH₄Cl). Ácidos/bases fortes não formam tampão."
  },
  {
    topico: "Solução-tampão",
    enunciado: "Qual a equação de Henderson-Hasselbalch para o pH de um tampão ácido?",
    alternativas: [
      "pH = pKa + log([A⁻]/[HA])",
      "pH = pKa − log([A⁻]/[HA])",
      "pH = pKa · [HA]/[A⁻]",
      "pH = 14 − pKa"
    ],
    correta: 0,
    explicacao: "pH = pKa + log([A⁻]/[HA]). Quando [A⁻] = [HA], log(1) = 0 e pH = pKa (ponto de máxima capacidade tampão)."
  },
  {
    topico: "Solução-tampão",
    enunciado: "Qual a função principal de uma solução-tampão?",
    alternativas: [
      "Aumentar muito o pH.",
      "Resistir a variações de pH ao adicionar pequenas quantidades de ácido ou base.",
      "Tornar a solução sempre ácida.",
      "Decompor os íons da solução."
    ],
    correta: 1,
    explicacao: "O tampão MANTÉM o pH aproximadamente constante mesmo com adição de pequenas quantidades de ácido ou base. É vital para sistemas biológicos como o sangue."
  },
  {
    topico: "Solução-tampão",
    enunciado: "Um tampão tem [A⁻] = [HA]. O pH dessa solução será igual a:",
    alternativas: [
      "0",
      "7",
      "pKa",
      "14"
    ],
    correta: 2,
    explicacao: "pH = pKa + log([A⁻]/[HA]) = pKa + log(1) = pKa + 0 = pKa. Esse é o ponto de máxima capacidade tampão."
  },

  /* ===== Cap. 10 · Conceitos introdutórios ===== */
  {
    topico: "Conceitos de ácidos e bases",
    enunciado: "Segundo Brønsted-Lowry, uma base é uma espécie que:",
    alternativas: [
      "Libera OH⁻ em água.",
      "Recebe (aceita) um próton H⁺.",
      "Libera elétrons livres.",
      "Dissocia-se em íons."
    ],
    correta: 1,
    explicacao: "Para Brønsted-Lowry, ácido = doador de H⁺ e base = receptora de H⁺. É um conceito mais amplo que o de Arrhenius (que exige água e OH⁻)."
  },
  {
    topico: "Conceitos de ácidos e bases",
    enunciado: "Na reação NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, qual é o ácido conjugado da base NH₃?",
    alternativas: [
      "OH⁻",
      "H₂O",
      "NH₄⁺",
      "NH₃"
    ],
    correta: 2,
    explicacao: "A base NH₃ recebe H⁺ e vira seu ácido conjugado NH₄⁺. Ácido-base formam pares conjugados: NH₃/NH₄⁺ são um par conjugado."
  },
  {
    topico: "Conceitos de ácidos e bases",
    enunciado: "Qual grupo funcional confere caráter ÁCIDO a um composto orgânico?",
    alternativas: [
      "–NH₂ (amina)",
      "–OH de álcool alifático",
      "–COOH (carboxila)",
      "–CH₃ (metila)"
    ],
    correta: 2,
    explicacao: "O grupo carboxila (–COOH) é característico dos ácidos carboxílicos, podendo ceder H⁺. A amina (–NH₂) é básica; o álcool é praticamente neutro."
  },

  /* ===== Cap. 10 · Acidez orgânica ===== */
  {
    topico: "Acidez na Química Orgânica",
    enunciado: "Por que o grupo carboxila (–COOH) é ácido, enquanto o álcool (–OH alifático) é praticamente neutro?",
    alternativas: [
      "Porque o –COOH tem mais carbonos.",
      "Porque o ânion carboxilato é estabilizado por ressonância; o alcóxido não.",
      "Porque o álcool não tem oxigênio.",
      "Porque o –COOH é sempre gasoso."
    ],
    correta: 1,
    explicacao: "Ao ceder H⁺, o –COOH forma o íon carboxilato, cuja carga − é deslocalizada por ressonância entre dois oxigênios — muito estável. O alcóxido (do álcool) tem a carga localizada, é instável, por isso o álcool é quase neutro."
  },
  {
    topico: "Acidez na Química Orgânica",
    enunciado: "Assinale a ordem CORRETA de acidez (do mais forte ao mais fraco):",
    alternativas: [
      "Álcool > fenol > ácido carboxílico",
      "Ácido carboxílico > fenol > álcool",
      "Fenol > álcool > ácido carboxílico",
      "Ácido carboxílico > álcool > fenol"
    ],
    correta: 1,
    explicacao: "Ordem de acidez: ácido carboxílico (pKa ~5) > fenol (pKa ~10) > álcool (pKa ~16). Quanto menor o pKa, mais forte o ácido."
  },
  {
    topico: "Acidez na Química Orgânica",
    enunciado: "O íon carboxilato (R–COO⁻) é estável principalmente porque:",
    alternativas: [
      "Tem carga positiva.",
      "A carga negativa é deslocalizada por ressonância entre os dois oxigênios.",
      "Não tem oxigênio.",
      "Forma sempre gases."
    ],
    correta: 1,
    explicacao: "A estabilidade do íon carboxilato vem da RESSONÂNCIA: a carga negativa fica dividida (delocalizada) entre os dois átomos de oxigênio, estabilizando o ânion e favorecendo a ionização."
  },

  /* ===== Cap. 10 · Efeito de substituintes ===== */
  {
    topico: "Efeito de substituintes",
    enunciado: "Comparando o ácido acético (CH₃COOH, pKa 4,74) com o ácido cloroacético (ClCH₂COOH, pKa 2,86), por que este é mais forte?",
    alternativas: [
      "Porque o cloro é menos eletronegativo.",
      "Porque o cloro tem efeito indutivo retirador (−I), estabilizando o ânion conjugado.",
      "Porque o cloro aumenta o tamanho da molécula.",
      "Porque o cloro é um metal."
    ],
    correta: 1,
    explicacao: "O cloro é eletronegativo e exerce efeito indutivo retirador (−I): 'puxa' densidade eletrônica, estabilizando a carga negativa do ânion cloroacetato. Quanto mais estável o ânion, mais forte o ácido."
  },
  {
    topico: "Efeito de substituintes",
    enunciado: "Sobre o efeito de substituintes na força ácida, é correto afirmar:",
    alternativas: [
      "Grupos alquila (CH₃−) aumentam a acidez.",
      "Grupos eletronegativos próximos ao −COOH aumentam a acidez.",
      "Substituintes não afetam a acidez.",
      "Quanto mais longe o substituinte, maior o efeito."
    ],
    correta: 2,
    explicacao: "Grupos eletronegativos (Cl, F, NO₂) próximos ao −COOH têm efeito retirador (−I), estabilizam o ânion e aumentam a acidez. O efeito decai com a distância — quanto mais perto, maior."
  },
  {
    topico: "Efeito de substituintes",
    enunciado: "Qual dos ácidos abaixo é o MAIS forte?",
    alternativas: [
      "CH₃COOH (pKa 4,74)",
      "ClCH₂COOH (pKa 2,86)",
      "Cl₂CHCOOH (pKa 1,29)",
      "Cl₃CCOOH (pKa 0,70)"
    ],
    correta: 3,
    explicacao: "Quanto mais substituintes retiradores (cloros), mais forte o ácido. O tricloroacético (Cl₃CCOOH) tem três cloros e o menor pKa (0,70), sendo o mais forte da lista."
  },

  /* ===== Cap. 10 · Basicidade ===== */
  {
    topico: "Basicidade na Química Orgânica",
    enunciado: "Por que as aminas têm caráter básico?",
    alternativas: [
      "Porque liberam H⁺ em água.",
      "Porque o nitrogênio tem um par de elétrons livre que recebe H⁺.",
      "Porque não têm oxigênio.",
      "Porque são sempre gases."
    ],
    correta: 1,
    explicacao: "O nitrogênio das aminas possui um par de elétrons não ligante que atrai e recebe um próton (H⁺), liberando OH⁻. Por isso as aminas são bases (de Brønsted ou Lewis)."
  },
  {
    topico: "Basicidade na Química Orgânica",
    enunciado: "Por que a anilina (C₆H₅NH₂) é uma base muito mais fraca que a metilamina (CH₃NH₂)?",
    alternativas: [
      "Porque o anel aromático 'rouba' densidade eletrônica do N por ressonância, deixando o par menos disponível.",
      "Porque a anilina não tem nitrogênio.",
      "Porque a anilina é um ácido.",
      "Porque a metilamina tem oxigênio."
    ],
    correta: 0,
    explicacao: "Na anilina, o par de elétrons do N é deslocalizado no anel aromático (ressonância), ficando menos disponível para receber H⁺. Por isso é base muito mais fraca (Kb ≈ 4×10⁻¹⁰)."
  },
  {
    topico: "Basicidade na Química Orgânica",
    enunciado: "Qual é a ordem CORRETA de basicidade em solução aquosa?",
    alternativas: [
      "1ª > 2ª > 3ª > NH₃",
      "2ª > 1ª > 3ª > NH₃",
      "3ª > 2ª > 1ª > NH₃",
      "NH₃ > todas as aminas"
    ],
    correta: 1,
    explicacao: "Em água: 2ª > 1ª > 3ª > NH₃. As aminas 1ª e 2ª são mais básicas que NH₃ (efeito +I dos grupos alquila), mas a 3ª é menos básica que a 2ª por efeito estérico e dificuldade de solvatação."
  },

  /* ===== Cap. 10 · Resinas trocadoras ===== */
  {
    topico: "Resinas trocadoras de íons",
    enunciado: "Qual a função de uma resina catiônica no tratamento de água?",
    alternativas: [
      "Retém ânions e libera OH⁻.",
      "Retém cátions (Ca²⁺, Mg²⁺) e libera H⁺.",
      "Remove apenas matéria orgânica.",
      "Aumenta a dureza da água."
    ],
    correta: 1,
    explicacao: "A resina catiônica (grupos –SO₃H) troca cátions como Ca²⁺ e Mg²⁺ por H⁺. Já a aniônica troca ânions por OH⁻. Juntas, H⁺ + OH⁻ = água, gerando água desmineralizada."
  },
  {
    topico: "Resinas trocadoras de íons",
    enunciado: "Quando a resina de troca iônica se satura, ela deve ser regenerada. Com que produtos?",
    alternativas: [
      "Água e sal de cozinha.",
      "Ácido forte (HCl) para catiônica; base forte (NaOH) para aniônica.",
      "Apenas água quente.",
      "Álcool e éter."
    ],
    correta: 1,
    explicacao: "A regeneração devolve a resina ao estado original: catiônica com ácido forte (HCl, repõe H⁺); aniônica com base forte (NaOH, repõe OH⁻)."
  },
  {
    topico: "Resinas trocadoras de íons",
    enunciado: "A obtenção de água ultrapura para laboratórios usa a combinação de resinas:",
    alternativas: [
      "Apenas catiônica.",
      "Apenas aniônica.",
      "Catiônica e aniônica em série (mistura leito).",
      "Nenhuma resina."
    ],
    correta: 2,
    explicacao: "Para água ultrapura, retiram-se TODOS os íons: cátions pela resina catiônica (saem H⁺) e ânions pela aniônica (saem OH⁻). O resultado é água desmineralizada/quase pura."
  },

  /* ===== Cap. 10 · Caráter anfótero ===== */
  {
    topico: "Caráter anfótero",
    enunciado: "Um aminoácido é considerado ANFÓTERO porque:",
    alternativas: [
      "Tem apenas grupo ácido.",
      "Tem apenas grupo básico.",
      "Possui grupo ácido (–COOH) e grupo básico (–NH₂) na mesma molécula.",
      "Não reage com ácidos nem bases."
    ],
    correta: 2,
    explicacao: "Anfótero = age como ácido E base. Os aminoácidos têm –COOH (ácido) e –NH₂ (básico) na mesma molécula, podendo ceder ou receber H⁺ conforme o meio."
  },
  {
    topico: "Caráter anfótero",
    enunciado: "No ponto isoelétrico, o aminoácido está na forma de:",
    alternativas: [
      "Cátion (+)",
      "Ânion (−)",
      "Zíter-io (carga líquida zero, com –NH₃⁺ e –COO⁻)",
      "Sem grupos ionizáveis"
    ],
    correta: 2,
    explicacao: "No ponto isoelétrico, o aminoácido forma o ZÍTER-IO: –NH₃⁺ e –COO⁻ coexistem, dando carga líquida nula. Em meio ácido vira cátion; em básico, ânion."
  },
  {
    topico: "Caráter anfótero",
    enunciado: "Em meio ÁCIDO, um aminoácido (H₂N–CHR–COOH) se encontra predominantemente na forma:",
    alternativas: [
      "H₃N⁺–CHR–COOH (cátion)",
      "H₂N–CHR–COO⁻ (ânion)",
      "Zíter-io",
      "Sem carga"
    ],
    correta: 0,
    explicacao: "Em meio ácido (excesso de H⁺), o grupo amina recebe H⁺: –NH₂ vira –NH₃⁺. O aminoácido fica como cátion H₃N⁺–CHR–COOH."
  },
  {
    topico: "Caráter anfótero",
    enunciado: "Por que os aminoácidos são importantes para o organismo, em relação ao pH?",
    alternativas: [
      "Eles sempre aumentam a acidez do sangue.",
      "Podem atuar como tampões naturais, graças ao caráter anfótero.",
      "Eles destroem o pH do organismo.",
      "Não têm relação com o pH."
    ],
    correta: 1,
    explicacao: "Por serem anfóteros, os aminoácidos (e as proteínas) podem agir como tampões biológicos, ajudando a manter o pH do sangue e dos tecidos em faixas estreitas e vitais."
  },

  /* ===== Questões extras de fechamento / raciocínio ===== */
  {
    topico: "Escala de pH",
    enunciado: "Uma solução A tem pH = 4 e outra, pH = 6. A concentração de H⁺ na solução A é:",
    alternativas: [
      "2 vezes maior que em B.",
      "10 vezes maior que em B.",
      "100 vezes maior que em B.",
      "Igual à de B."
    ],
    correta: 2,
    explicacao: "Cada unidade de pH corresponde a um fator 10 na [H⁺]. De pH 6 para pH 4 (2 unidades), a [H⁺] é 10² = 100 vezes maior."
  },
  {
    topico: "Constante de ionização (Ka)",
    enunciado: "Um ácido monoprótico fraco HA, 0,1 mol/L, apresenta [H⁺] = 10⁻³ mol/L no equilíbrio. Qual o valor aproximado de Ka?",
    alternativas: [
      "Ka = 10⁻⁵",
      "Ka = 10⁻³",
      "Ka = 10⁻¹",
      "Ka = 10⁻⁷"
    ],
    correta: 0,
    explicacao: "[H⁺] = [A⁻] = 10⁻³ e [HA] ≈ 0,1 = 10⁻¹. Ka = [H⁺]·[A⁻]/[HA] = (10⁻³·10⁻³)/10⁻¹ = 10⁻⁶/10⁻¹ = 10⁻⁵."
  },
  {
    topico: "Solução-tampão",
    enunciado: "Qual das opções NÃO produz uma solução-tampão?",
    alternativas: [
      "CH₃COOH + CH₃COONa",
      "NH₄OH + NH₄Cl",
      "HCl + NaOH (estequiométricos)",
      "H₃PO₄ + NaH₂PO₄"
    ],
    correta: 2,
    explicacao: "HCl + NaOH (em proporção estequiométrica) formam apenas NaCl + H₂O: sal neutro e água, sem ácido/base fraca em excesso — NÃO forma tampão. As demais formam tampões."
  },
  {
    topico: "Indicadores",
    enunciado: "Um indicador muda de cor numa faixa de pH. Esta faixa é chamada:",
    alternativas: [
      "Faixa de viragem",
      "Faixa de ionização",
      "Faixa de buffer",
      "Faixa de Ostwald"
    ],
    correta: 0,
    explicacao: "A faixa de pH em que o indicador muda de cor é a 'faixa de viragem'. Cada indicador tem a sua, e deve-se escolher o indicador cuja faixa coincide com o pH do ponto de equivalência."
  }
];
