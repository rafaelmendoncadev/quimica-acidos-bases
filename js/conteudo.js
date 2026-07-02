/* ============================================================
   CONTEÚDO TEÓRICO · Ácidos e Bases · 2º Ano EM
   Estrutura: CONTEUDO[capítulo].topicos[índice].html
   ============================================================ */

const CONTEUDO = [
  /* ============ CAPÍTULO 6 ============ */
  {
    id: "cap6",
    num: 6,
    titulo: "Acidez e basicidade de soluções aquosas",
    topicos: [

      /* ---------- 6.1 Constante de ionização (Ka) ---------- */
      {
        id: "ka",
        titulo: "Constante de ionização de ácidos (Ka)",
        html: `
<p class="teoria__topico">Capítulo 6 · Tópico 1</p>
<h2>Constante de ionização de ácidos (Ka)</h2>

<p>Os ácidos, ao se dissolverem em água, sofrem <strong>ionização</strong>, isto é, liberam íons H<sup>+</sup> (prótons, que na água existem como H<sub>3</sub>O<sup>+</sup>). A <strong>constante de ionização (Ka)</strong> mede o quanto essa reação "avança": quanto maior o Ka, mais forte é a tendência do ácido de formar íons.</p>

<p>Para um ácido genérico HA ionizando em água:</p>
<div class="formula">HA ⇌ H<sup>+</sup> + A<sup>−</sup></div>

<p>A constante de ionização é expressa por:</p>
<div class="formula">Ka = [H<sup>+</sup>] · [A<sup>−</sup>] / [HA]</div>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Definição</div>
  <p>Ka é a razão entre a multiplicação das concentrações (mol/L) dos íons formados e a concentração do ácido que <em>não</em> se ionizou, no equilíbrio. Os colchetes [ ] indicam concentração em mol/L.</p>
</div>

<h3>Ácidos fortes x ácidos fracos</h3>
<ul>
  <li><strong>Ácidos fortes:</strong> ionizam quase totalmente. Ka é muito grande (ex.: HCl, HNO<sub>3</sub>, H<sub>2</sub>SO<sub>4</sub>).</li>
  <li><strong>Ácidos fracos:</strong> ionizam parcialmente. Ka é pequeno (ex.: acético, HCN, carbônico).</li>
</ul>

<div class="ilustracao">
  <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação entre ácido forte e ácido fraco">
    <text x="100" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0a4fb8">Ácido FORTE</text>
    <text x="300" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#198754">Ácido FRACO</text>
    <rect x="20" y="40" width="160" height="120" rx="8" fill="#e7f0ff" stroke="#0d6efd"/>
    <circle cx="60" cy="90" r="9" fill="#dc3545"/><text x="60" y="94" text-anchor="middle" font-size="9" fill="#fff" font-weight="700">H</text>
    <circle cx="140" cy="90" r="9" fill="#dc3545"/><text x="140" y="94" text-anchor="middle" font-size="9" fill="#fff" font-weight="700">H</text>
    <circle cx="80" cy="120" r="9" fill="#dc3545"/><text x="80" y="124" text-anchor="middle" font-size="9" fill="#fff" font-weight="700">H</text>
    <circle cx="130" cy="65" r="9" fill="#dc3545"/><text x="130" y="69" text-anchor="middle" font-size="9" fill="#fff" font-weight="700">H</text>
    <text x="100" y="172" text-anchor="middle" font-size="10" fill="#5b6770">100% ionizado</text>
    <rect x="220" y="40" width="160" height="120" rx="8" fill="#e6f6ee" stroke="#198754"/>
    <circle cx="260" cy="85" r="10" fill="#198754"/><text x="260" y="89" text-anchor="middle" font-size="9" fill="#fff" font-weight="700">HA</text>
    <circle cx="340" cy="90" r="9" fill="#f0ad4e"/><text x="340" y="94" text-anchor="middle" font-size="8" fill="#fff" font-weight="700">H⁺</text>
    <circle cx="320" cy="130" r="9" fill="#f0ad4e"/><text x="320" y="134" text-anchor="middle" font-size="8" fill="#fff" font-weight="700">A⁻</text>
    <circle cx="290" cy="115" r="10" fill="#198754"/><text x="290" y="119" text-anchor="middle" font-size="9" fill="#fff" font-weight="700">HA</text>
    <text x="300" y="172" text-anchor="middle" font-size="10" fill="#5b6770">pequena % ionizada</text>
  </svg>
  <div class="ilustracao__legenda">No ácido forte, praticamente todas as moléculas se ionizam. No fraco, a maioria permanece como molécula HA.</div>
</div>

<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo resolvido</div>
  <p>Numa solução de ácido acético (CH<sub>3</sub>COOH) 0,1 mol/L, no equilíbrio a concentração de H<sup>+</sup> é 0,0013 mol/L. Qual o Ka?</p>
  <p>Como cada molécula ionizada gera 1 H<sup>+</sup> e 1 CH<sub>3</sub>COO<sup>−</sup>, temos [H<sup>+</sup>] = [A<sup>−</sup>] = 0,0013 e [HA] ≈ 0,1 − 0,0013 ≈ 0,1 mol/L.</p>
  <div class="formula">Ka = (0,0013 · 0,0013) / 0,1 = 1,7 × 10<sup>−5</sup></div>
  <p>Esse Ka pequeno confirma que o ácido acético é <strong>fraco</strong>.</p>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Atenção</div>
  <p>O Ka depende apenas da <strong>natureza do ácido</strong> e da <strong>temperatura</strong> — não depende da concentração inicial. Quanto <em>maior</em> o Ka, mais <em>forte</em> o ácido.</p>
</div>
`
      },

      /* ---------- 6.2 Lei da diluição de Ostwald ---------- */
      {
        id: "ostwald",
        titulo: "Lei da diluição de ácidos",
        html: `
<p class="teoria__topico">Capítulo 6 · Tópico 2</p>
<h2>Lei da diluição (grau de ionização)</h2>

<p>Quando diluímos um ácido fraco (adicionamos mais água), suas moléculas se ionizam em <strong>maior proporção</strong>. A fração que se ioniza é o <strong>grau de ionização (α)</strong>.</p>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Grau de ionização</div>
  <div class="formula">α = número de moléculas ionizadas / número de moléculas iniciais</div>
  <p>α varia de 0 a 1 (ou 0% a 100%). Para ácidos fracos, α é pequeno.</p>
</div>

<p>Relacionando Ka, concentração (C) e grau de ionização (α), chegamos à expressão aproximada para ácidos fracos:</p>
<div class="formula">Ka = C · α²   →   α = √(Ka / C)</div>

<p>Esta é a <strong>lei da diluição</strong>: quanto <strong>menor</strong> a concentração C (ou seja, quanto mais diluído), <strong>maior</strong> o grau de ionização α.</p>

<div class="ilustracao">
  <svg viewBox="0 0 400 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diluição aumenta o grau de ionização">
    <text x="100" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#0a4fb8">Concentrado</text>
    <text x="300" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#198754">Diluído</text>
    <rect x="30" y="35" width="140" height="90" rx="6" fill="#e7f0ff" stroke="#0d6efd"/>
    <circle cx="70" cy="80" r="8" fill="#198754"/><circle cx="110" cy="70" r="8" fill="#198754"/><circle cx="140" cy="95" r="8" fill="#198754"/>
    <circle cx="90" cy="100" r="7" fill="#f0ad4e"/>
    <text x="100" y="142" text-anchor="middle" font-size="10" fill="#5b6770">α pequeno</text>
    <path d="M190 80 L230 80" stroke="#0a4fb8" stroke-width="2" marker-end="url(#s)"/>
    <text x="210" y="70" text-anchor="middle" font-size="9" fill="#0a4fb8">+ água</text>
    <rect x="240" y="35" width="140" height="90" rx="6" fill="#e6f6ee" stroke="#198754"/>
    <circle cx="270" cy="75" r="7" fill="#198754"/><circle cx="350" cy="100" r="7" fill="#198754"/>
    <circle cx="290" cy="95" r="6" fill="#f0ad4e"/><circle cx="330" cy="70" r="6" fill="#f0ad4e"/><circle cx="310" cy="110" r="6" fill="#f0ad4e"/>
    <text x="310" y="142" text-anchor="middle" font-size="10" fill="#5b6770">α maior</text>
    <defs><marker id="s" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#0a4fb8"/></marker></defs>
  </svg>
  <div class="ilustracao__legenda">Ao diluir, o equilíbrio se desloca formando mais íons: o grau de ionização aumenta.</div>
</div>

<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo resolvido</div>
  <p>O Ka do ácido acético é 1,8 × 10<sup>−5</sup>. Qual o grau de ionização numa solução 0,1 mol/L?</p>
  <div class="formula">α = √(Ka / C) = √(1,8 × 10<sup>−5</sup> / 0,1) = √(1,8 × 10<sup>−4</sup>) ≈ 0,0134</div>
  <p>α ≈ <strong>1,34%</strong> — apenas essa fração das moléculas está ionizada.</p>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Cuidado com o conceito</div>
  <p>Diluir aumenta o <em>grau</em> de ionização (proporção), mas <strong>diminui</strong> a concentração de H<sup>+</sup>. Por isso, ao diluir um ácido, o pH <em>sobe</em> (fica menos ácido), mesmo com α maior.</p>
</div>
`
      },

      /* ---------- 6.3 Efeito do íon comum ---------- */
      {
        id: "ion-comum",
        titulo: "Efeito do íon comum na ionização de ácidos",
        html: `
<p class="teoria__topico">Capítulo 6 · Tópico 3</p>
<h2>Efeito do íon comum</h2>

<p>Quando adicionamos a uma solução de um ácido fraco um <strong>sal que contém um íon igual</strong> a um dos produtos da ionização, o equilíbrio é <strong>deslocado no sentido de formar menos íons</strong> — a ionização é inibida. Esse fenômeno é o <strong>efeito do íon comum</strong>.</p>

<p>Para o ácido acético: CH<sub>3</sub>COOH ⇌ H<sup>+</sup> + CH<sub>3</sub>COO<sup>−</sup></p>
<p>Se adicionarmos acetato de sódio (CH<sub>3</sub>COONa), aumentamos a concentração de CH<sub>3</sub>COO<sup>−</sup>. Pelo <strong>Princípio de Le Chatelier</strong>, o sistema reage diminuindo essa concentração — ou seja, desloca o equilíbrio para a esquerda, formando mais CH<sub>3</sub>COOH.</p>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Resumo</div>
  <p>Íon comum a mais → equilíbrio se desloca no sentido <em>contrário</em> → ionização <strong>diminui</strong> → menos H<sup>+</sup> → pH maior (menos ácido).</p>
</div>

<div class="ilustracao">
  <svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Efeito do íon comum desloca o equilíbrio">
    <text x="200" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0a4fb8">CH₃COOH ⇌ H⁺ + CH₃COO⁻</text>
    <rect x="30" y="40" width="160" height="100" rx="6" fill="#e7f0ff" stroke="#0d6efd"/>
    <text x="110" y="58" text-anchor="middle" font-size="10" fill="#5b6770">antes</text>
    <circle cx="70" cy="90" r="9" fill="#198754"/><text x="70" y="94" text-anchor="middle" font-size="8" fill="#fff">HA</text>
    <circle cx="140" cy="85" r="7" fill="#f0ad4e"/><text x="140" y="89" text-anchor="middle" font-size="7" fill="#fff">H⁺</text>
    <circle cx="150" cy="115" r="7" fill="#f0ad4e"/><text x="150" y="119" text-anchor="middle" font-size="7" fill="#fff">A⁻</text>
    <path d="M205 90 L245 90" stroke="#dc3545" stroke-width="2" marker-end="url(#r)"/>
    <text x="225" y="80" text-anchor="middle" font-size="9" fill="#dc3545">+ CH₃COO⁻</text>
    <rect x="260" y="40" width="120" height="100" rx="6" fill="#fdecee" stroke="#dc3545"/>
    <text x="320" y="58" text-anchor="middle" font-size="10" fill="#5b6770">depois</text>
    <circle cx="290" cy="90" r="9" fill="#198754"/><text x="290" y="94" text-anchor="middle" font-size="8" fill="#fff">HA</text>
    <circle cx="340" cy="105" r="7" fill="#f0ad4e"/><text x="340" y="109" text-anchor="middle" font-size="7" fill="#fff">A⁻</text>
    <circle cx="310" cy="115" r="7" fill="#f0ad4e"/><text x="310" y="119" text-anchor="middle" font-size="7" fill="#fff">A⁻</text>
    <circle cx="345" cy="80" r="5" fill="#888"/>
    <text x="320" y="152" text-anchor="middle" font-size="10" fill="#dc3545" font-weight="700">equilíbrio ← (menos H⁺)</text>
    <defs><marker id="r" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc3545"/></marker></defs>
  </svg>
  <div class="ilustracao__legenda">O excesso de íon acetato (A⁻) empurra o equilíbrio para a esquerda, reduzindo a ionização.</div>
</div>

<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo resolvido</div>
  <p>Uma solução de ácido cianídrico (HCN) tem certa concentração de H<sup>+</sup>. Ao adicionar KCN (sal que fornece CN<sup>−</sup>), o que acontece com [H<sup>+</sup>]?</p>
  <p>CN<sup>−</sup> é íon comum. O equilíbrio HCN ⇌ H<sup>+</sup> + CN<sup>−</sup> se desloca para a esquerda, <strong>diminuindo [H<sup>+</sup>]</strong>. A solução fica menos ácida.</p>
</div>
`
      },

      /* ---------- 6.4 Autoionização da água (Kw) ---------- */
      {
        id: "kw",
        titulo: "Autoionização da água (Kw)",
        html: `
<p class="teoria__topico">Capítulo 6 · Tópico 4</p>
<h2>Autoionização da água (Kw)</h2>

<p>A água pura sofre uma <strong>autodissociação</strong> (autoionização) muito pequena, em que uma molécula transfere um próton (H<sup>+</sup>) a outra:</p>
<div class="formula">2 H<sub>2</sub>O ⇌ H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup>   (ou simplificando: H<sub>2</sub>O ⇌ H<sup>+</sup> + OH<sup>−</sup>)</div>

<p>A constante desse equilíbrio é o <strong>produto iônico da água (Kw)</strong>:</p>
<div class="formula">Kw = [H<sup>+</sup>] · [OH<sup>−</sup>]</div>

<p>A 25 °C, a concentração de cada íon na água pura é 1 × 10<sup>−7</sup> mol/L, portanto:</p>
<div class="formula">Kw = 10<sup>−7</sup> · 10<sup>−7</sup> = <strong>1 × 10<sup>−14</sup></strong>  (a 25 °C)</div>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Produto iônico da água</div>
  <p>Em qualquer solução aquosa, a 25 °C, o produto [H<sup>+</sup>] · [OH<sup>−</sup>] é sempre <strong>10<sup>−14</sup></strong>. Se um aumenta, o outro diminui na mesma proporção.</p>
</div>

<h3>Classificação das soluções (a 25 °C)</h3>
<div class="tabela-wrap">
  <table class="tabela">
    <thead><tr><th>Tipo</th><th>Relação</th><th>Exemplo</th></tr></thead>
    <tbody>
      <tr><td>Neutra</td><td>[H<sup>+</sup>] = [OH<sup>−</sup>] = 10<sup>−7</sup></td><td>água pura</td></tr>
      <tr><td>Ácida</td><td>[H<sup>+</sup>] &gt; [OH<sup>−</sup>]</td><td>limão, HCl</td></tr>
      <tr><td>Básica</td><td>[H<sup>+</sup>] &lt; [OH<sup>−</sup>]</td><td>sabão, NaOH</td></tr>
    </tbody>
  </table>
</div>

<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo resolvido</div>
  <p>Numa solução, [H<sup>+</sup>] = 10<sup>−3</sup> mol/L. Qual é [OH<sup>−</sup>]?</p>
  <div class="formula">[OH<sup>−</sup>] = Kw / [H<sup>+</sup>] = 10<sup>−14</sup> / 10<sup>−3</sup> = <strong>10<sup>−11</sup> mol/L</strong></div>
  <p>Como [H<sup>+</sup>] &gt; [OH<sup>−</sup>], a solução é <strong>ácida</strong>.</p>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Kw depende da temperatura</div>
  <p>A autoionização é <strong>endotérmica</strong>. Aumentando a temperatura, Kw aumenta (a 100 °C, Kw ≈ 10<sup>−12</sup>). Em água pura a 100 °C, a água continua neutra, mas com [H<sup>+</sup>] = 10<sup>−6</sup>.</p>
</div>
`
      },

      /* ---------- 6.5 Escala de pH e pOH ---------- */
      {
        id: "ph-poh",
        titulo: "Escala de pH e escala de pOH",
        html: `
<p class="teoria__topico">Capítulo 6 · Tópico 5</p>
<h2>Escala de pH e de pOH</h2>

<p>Trabalhar com potências de 10<sup>−7</sup> é incômodo. Para simplificar, usa-se a escala logarítmica <strong>pH</strong> (potencial hidrogeniônico) e <strong>pOH</strong> (potencial hidroxiliônico):</p>

<div class="formula">pH = − log [H<sup>+</sup>]   ;   pOH = − log [OH<sup>−</sup>]</div>

<p>Como [H<sup>+</sup>] · [OH<sup>−</sup>] = 10<sup>−14</sup>, aplicando log tem-se a relação fundamental:</p>
<div class="formula">pH + pOH = 14   (a 25 °C)</div>

<h3>Classificação pelo pH (a 25 °C)</h3>
<div class="tabela-wrap">
  <table class="tabela">
    <thead><tr><th>pH</th><th>Caráter</th><th>[H<sup>+</sup>]</th></tr></thead>
    <tbody>
      <tr><td>pH &lt; 7</td><td>ácido</td><td>&gt; 10<sup>−7</sup></td></tr>
      <tr><td>pH = 7</td><td>neutro</td><td>= 10<sup>−7</sup></td></tr>
      <tr><td>pH &gt; 7</td><td>básico</td><td>&lt; 10<sup>−7</sup></td></tr>
    </tbody>
  </table>
</div>

<div class="ilustracao">
  <div class="escala-ph"></div>
  <div class="escala-ph__marcas">
    <span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span>
  </div>
  <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-top:0.4rem;color:#5b6770;">
    <span>← mais ácido</span><span>neutro (7)</span><span>mais básico →</span>
  </div>
  <div class="ilustracao__legenda">A escala de pH vai de 0 (muito ácido) a 14 (muito básico). Cada unidade de pH significa concentração de H⁺ 10 vezes maior ou menor.</div>
</div>

<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo resolvido</div>
  <p>Uma solução tem [H<sup>+</sup>] = 10<sup>−4</sup> mol/L. Calcule pH, pOH e classifique.</p>
  <div class="formula">pH = − log 10<sup>−4</sup> = <strong>4</strong></div>
  <div class="formula">pOH = 14 − 4 = <strong>10</strong></div>
  <p>pH = 4 &lt; 7 → solução <strong>ácida</strong>.</p>
</div>

<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo resolvido 2</div>
  <p>Uma solução tem [H<sup>+</sup>] = 3 × 10<sup>−5</sup> mol/L. Qual o pH? (use log 3 ≈ 0,48)</p>
  <div class="formula">pH = − log (3 × 10<sup>−5</sup>) = − (log 3 + log 10<sup>−5</sup>) = − (0,48 − 5) = 5 − 0,48 = <strong>4,52</strong></div>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Atenção ao logaritmo</div>
  <p>Lembre: log 10<sup>x</sup> = x. Por isso −log(10<sup>−n</sup>) = n. <strong>Quanto menor o pH, mais ácido</strong> (parece contraditório, mas é por causa do sinal −).</p>
</div>
`
      },

      /* ---------- 6.6 Solubilidade de gases em água ---------- */
      {
        id: "gases",
        titulo: "Solubilidade de gases em água",
        html: `
<p class="teoria__topico">Capítulo 6 · Tópico 6</p>
<h2>Solubilidade de gases em água</h2>

<p>Muitos gases se dissolvem em água (O<sub>2</sub>, CO<sub>2</sub>, NH<sub>3</sub>). A solubilidade depende de alguns fatores importantes:</p>

<h3>1. Natureza do gás</h3>
<p>Gases que <strong>reagem com a água</strong> são muito mais solúveis. Exemplos:</p>
<ul>
  <li><strong>NH<sub>3</sub></strong> (amônia): reage formando NH<sub>4</sub>OH → altíssima solubilidade.</li>
  <li><strong>CO<sub>2</sub></strong>: reage formando H<sub>2</sub>CO<sub>3</sub> → bastante solúvel.</li>
  <li><strong>O<sub>2</sub>, N<sub>2</sub></strong>: não reagem → baixa solubilidade.</li>
</ul>

<h3>2. Temperatura</h3>
<p>A dissolução de gases em água é <strong>exotérmica</strong>. Portanto, aumentando a temperatura, a solubilidade <strong>diminui</strong> (Princípio de Le Chatelier). É por isso que um refrigerante "quente" perde o gás mais rápido.</p>

<h3>3. Pressão (Lei de Henry)</h3>
<p>A solubilidade de um gás é <strong>proporcional à pressão</strong> exercida sobre ele. É o princípio dos refrigerantes: a garrafa fechada mantém alta pressão de CO<sub>2</sub>; ao abrir, a pressão cai e o gás escapa.</p>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Lei de Henry (ideia)</div>
  <p>A quantidade de gás dissolvido num líquido é diretamente proporcional à pressão parcial desse gás sobre o líquido, à temperatura constante.</p>
</div>

<div class="ilustracao">
  <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Efeito da pressão na solubilidade do gás">
    <text x="110" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#dc3545">Alta pressão (fechada)</text>
    <text x="300" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#198754">Baixa pressão (aberta)</text>
    <rect x="40" y="40" width="140" height="110" rx="6" fill="#e7f0ff" stroke="#0d6efd"/>
    <text x="110" y="58" text-anchor="middle" font-size="9" fill="#5b6770">gás preso ↑</text>
    <circle cx="70" cy="100" r="5" fill="#0d6efd"/><circle cx="100" cy="115" r="5" fill="#0d6efd"/><circle cx="140" cy="105" r="5" fill="#0d6efd"/><circle cx="120" cy="130" r="5" fill="#0d6efd"/>
    <text x="110" y="165" text-anchor="middle" font-size="10" fill="#198754">gás dissolvido</text>
    <path d="M195 90 L235 90" stroke="#0a4fb8" stroke-width="2" marker-end="url(#g)"/>
    <rect x="250" y="40" width="120" height="110" rx="6" fill="#fdecee" stroke="#dc3545"/>
    <circle cx="290" cy="60" r="5" fill="#dc3545"/><circle cx="330" cy="50" r="5" fill="#dc3545"/>
    <circle cx="310" cy="75" r="5" fill="#dc3545"/>
    <circle cx="280" cy="130" r="5" fill="#0d6efd"/>
    <text x="310" y="165" text-anchor="middle" font-size="10" fill="#dc3545">gás escapa ↑</text>
    <defs><marker id="g" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#0a4fb8"/></marker></defs>
  </svg>
  <div class="ilustracao__legenda">Ao abrir a garrafa, a pressão diminui e a solubilidade do CO₂ cai — o gás é liberado em forma de bolhas.</div>
</div>

<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo do cotidiano</div>
  <p>Por que os peixes morrem em águas muito quentes? Porque a temperatura elevada <strong>diminui a solubilidade do O<sub>2</sub></strong> na água, reduzindo o oxigênio disponível para a respiração.</p>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Resumo dos fatores</div>
  <p>↑ temperatura → ↓ solubilidade do gás. ↑ pressão → ↑ solubilidade do gás. Gases reativos (NH<sub>3</sub>, CO<sub>2</sub>) são muito mais solúveis que os inertes.</p>
</div>
`
      }
    ]
  },

  /* ============ CAPÍTULO 7 ============ */
  {
    id: "cap7",
    num: 7,
    titulo: "Algumas aplicações da escala de pH",
    topicos: [

      /* ---------- 7.1 Cálculo de pH ---------- */
      {
        id: "calculo-ph",
        titulo: "Cálculo do pH de alguns meios aquosos",
        html: `
<p class="teoria__topico">Capítulo 7 · Tópico 1</p>
<h2>Cálculo do pH de soluções</h2>

<h3>Ácidos fortes (ionização total)</h3>
<p>Para monoácidos fortes (HCl, HNO<sub>3</sub>), a ionização é completa: [H<sup>+</sup>] = concentração do ácido.</p>
<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo</div>
  <p>HCl 0,01 mol/L → [H<sup>+</sup>] = 10<sup>−2</sup> → pH = −log 10<sup>−2</sup> = <strong>2</strong>.</p>
</div>

<h3>Bases fortes (dissociação total)</h3>
<p>Para monobases fortes (NaOH, KOH), [OH<sup>−</sup>] = concentração da base. Acha-se o pOH e depois o pH.</p>
<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo</div>
  <p>NaOH 0,001 mol/L → [OH<sup>−</sup>] = 10<sup>−3</sup> → pOH = 3 → pH = 14 − 3 = <strong>11</strong>.</p>
</div>

<h3>Ácidos fracos (ionização parcial)</h3>
<p>Para ácidos fracos, [H<sup>+</sup>] = √(Ka · C). Depois calcula o pH.</p>
<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo resolvido</div>
  <p>Ácido acético (Ka = 1,8 × 10<sup>−5</sup>) em concentração 0,1 mol/L:</p>
  <div class="formula">[H<sup>+</sup>] = √(Ka · C) = √(1,8 × 10<sup>−5</sup> × 0,1) = √(1,8 × 10<sup>−6</sup>) ≈ 1,34 × 10<sup>−3</sup></div>
  <div class="formula">pH = − log (1,34 × 10<sup>−3</sup>) ≈ <strong>2,87</strong></div>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Atenção</div>
  <p>Para ácidos fortes não use Ka! Eles ionizam 100%. Para ácidos fracos, use [H<sup>+</sup>] = √(Ka · C). Misturar os dois é o erro mais comum.</p>
</div>

<div class="tabela-wrap">
  <table class="tabela">
    <thead><tr><th>Meio</th><th>pH aprox.</th></tr></thead>
    <tbody>
      <tr><td>Suco gástrico</td><td>1,5 – 2,0</td></tr>
      <tr><td>Limão / vinagre</td><td>2 – 3</td></tr>
      <tr><td>Café</td><td>5,0</td></tr>
      <tr><td>Água pura</td><td>7,0</td></tr>
      <tr><td>Sangue humano</td><td>7,35 – 7,45</td></tr>
      <tr><td>Água do mar</td><td>8,0</td></tr>
      <tr><td>Leite de magnésia</td><td>10,5</td></tr>
      <tr><td>Amônia</td><td>11 – 12</td></tr>
    </tbody>
  </table>
</div>
`
      },

      /* ---------- 7.2 Indicadores ---------- */
      {
        id: "indicadores",
        titulo: "Indicadores ácido-base",
        html: `
<p class="teoria__topico">Capítulo 7 · Tópico 2</p>
<h2>Indicadores ácido-base</h2>

<p>Indicadores são substâncias que <strong>mudam de cor</strong> conforme o pH do meio. São úteis para identificar se uma solução é ácida, neutra ou básica, e para detectar o ponto final de uma titulação.</p>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Como funcionam</div>
  <p>Os indicadores são ácidos ou bases fracas orgânicos. A forma protonada (HIn) e a desprotonada (In<sup>−</sup>) têm <strong>cores diferentes</strong>. O equilíbrio HIn ⇌ H<sup>+</sup> + In<sup>−</sup> se desloca conforme o pH, mudando a cor vista.</p>
</div>

<h3>Indicadores mais comuns</h3>
<div class="tabela-wrap">
  <table class="tabela">
    <thead><tr><th>Indicador</th><th>Cor em meio ácido</th><th>Cor em meio básico</th><th>Faixa de viragem (pH)</th></tr></thead>
    <tbody>
      <tr><td>Fenolftaleína</td><td>incolor</td><td>rosa / magenta</td><td>8,2 – 10,0</td></tr>
      <tr><td>Alaranjado de metila</td><td>vermelho</td><td>amarelo</td><td>3,1 – 4,4</td></tr>
      <tr><td>Azul de bromotimol</td><td>amarelo</td><td>azul</td><td>6,0 – 7,6</td></tr>
      <tr><td>Papel de tornassol</td><td>vermelho</td><td>azul</td><td>~ 5 – 8</td></tr>
    </tbody>
  </table>
</div>

<div class="ilustracao">
  <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
    <div style="text-align:center;"><div style="width:54px;height:54px;border-radius:8px;background:#d32f2f;"></div><span style="font-size:0.7rem;">pH 1</span></div>
    <div style="text-align:center;"><div style="width:54px;height:54px;border-radius:8px;background:#f57c00;"></div><span style="font-size:0.7rem;">pH 3</span></div>
    <div style="text-align:center;"><div style="width:54px;height:54px;border-radius:8px;background:#fbc02d;"></div><span style="font-size:0.7rem;">pH 5</span></div>
    <div style="text-align:center;"><div style="width:54px;height:54px;border-radius:8px;background:#689f38;"></div><span style="font-size:0.7rem;">pH 7</span></div>
    <div style="text-align:center;"><div style="width:54px;height:54px;border-radius:8px;background:#1976d2;"></div><span style="font-size:0.7rem;">pH 9</span></div>
    <div style="text-align:center;"><div style="width:54px;height:54px;border-radius:8px;background:#512da8;"></div><span style="font-size:0.7rem;">pH 13</span></div>
  </div>
  <div class="ilustracao__legenda">Cores típicas de um indicador universal em diferentes valores de pH.</div>
</div>

<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo resolvido</div>
  <p>Uma solução fica <strong>incolor</strong> com fenolftaleína. O que se pode concluir?</p>
  <p>A fenolftaleína só fica rosa em pH &gt; 8,2. Sendo incolor, o pH é <strong>menor que 8,2</strong> (pode ser ácido ou levemente básico). Só com esse indicador não dá para saber se é ácido ou neutro.</p>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Cada indicador tem sua faixa</div>
  <p>Não existe indicador que sirva para todos os pHs. Por isso, em laboratório, escolhe-se o indicador cuja faixa de viragem coincide com o pH do ponto de equivalência da titulação.</p>
</div>
`
      },

      /* ---------- 7.3 Diagramas de distribuição ---------- */
      {
        id: "diagramas",
        titulo: "Diagramas de distribuição de espécies",
        html: `
<p class="teoria__topico">Capítulo 7 · Tópico 3</p>
<h2>Diagramas de distribuição de espécies</h2>

<p>Um <strong>diagrama de distribuição</strong> mostra, em gráfico, quais espécies de um ácido ou base predominam em cada valor de pH. É uma forma visual de entender em que faixa de pH o ácido está na forma protonada (HA) ou desprotonada (A<sup>−</sup>).</p>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Ideia central</div>
  <p>Para o equilíbrio HA ⇌ H<sup>+</sup> + A<sup>−</sup>:</p>
  <ul>
    <li>Em <strong>pH baixo</strong> (muitos H<sup>+</sup>): predomina a forma <strong>HA</strong> (protonada).</li>
    <li>Em <strong>pH alto</strong> (poucos H<sup>+</sup>): predomina a forma <strong>A<sup>−</sup></strong> (desprotonada).</li>
    <li>No <strong>pH = pKa</strong>: [HA] = [A<sup>−</sup>] (50% de cada).</li>
  </ul>
</div>

<div class="ilustracao">
  <svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de distribuição de espécies HA e A em função do pH">
    <line x1="50" y1="160" x2="380" y2="160" stroke="#5b6770" stroke-width="1.5"/>
    <line x1="50" y1="160" x2="50" y2="30" stroke="#5b6770" stroke-width="1.5"/>
    <text x="215" y="185" text-anchor="middle" font-size="11" fill="#5b6770">pH</text>
    <text x="18" y="95" text-anchor="middle" font-size="11" fill="#5b6770" transform="rotate(-90 18,95)">% das espécies</text>
    <path d="M60 40 Q 140 50 215 100 Q 290 150 375 155" stroke="#dc3545" stroke-width="2.5" fill="none"/>
    <path d="M60 155 Q 140 150 215 100 Q 290 50 375 40" stroke="#0d6efd" stroke-width="2.5" fill="none"/>
    <line x1="215" y1="160" x2="215" y2="100" stroke="#5b6770" stroke-dasharray="3,3" stroke-width="1"/>
    <text x="215" y="175" text-anchor="middle" font-size="10" fill="#5b6770" font-weight="700">pKa</text>
    <text x="90" y="55" font-size="11" fill="#dc3545" font-weight="700">HA (ácido)</text>
    <text x="320" y="55" font-size="11" fill="#0d6efd" font-weight="700">A⁻ (base conjugada)</text>
    <text x="205" y="95" text-anchor="end" font-size="9" fill="#5b6770">50%</text>
    <line x1="45" y1="100" x2="50" y2="100" stroke="#5b6770"/>
  </svg>
  <div class="ilustracao__legenda">No pH = pKa, as duas curvas se cruzam: 50% de HA e 50% de A⁻. Abaixo do pKa predomina HA; acima, A⁻.</div>
</div>

<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo</div>
  <p>O pKa do ácido acético é 4,74. Em qual faixa de pH o acetato (CH<sub>3</sub>COO<sup>−</sup>) predomina?</p>
  <p>Para pH &gt; 4,74 (acima do pKa), a forma A<sup>−</sup> predomina. Em pH &lt; 4,74, predomina CH<sub>3</sub>COOH.</p>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Dica de memorização</div>
  <p>Relação entre Ka e pKa: <strong>pKa = − log Ka</strong>. Quanto <em>menor</em> o pKa, mais <em>forte</em> o ácido (mais fácil ceder H<sup>+</sup>).</p>
</div>
`
      },

      /* ---------- 7.4 Solução-tampão ---------- */
      {
        id: "tampao",
        titulo: "Solução-tampão",
        html: `
<p class="teoria__topico">Capítulo 7 · Tópico 4</p>
<h2>Solução-tampão</h2>

<p>Uma <strong>solução-tampão</strong> (ou solução buffer) resiste a variações de pH quando se adiciona pequenas quantidades de ácido ou base. É essencial em sistemas biológicos — o sangue humano, por exemplo, é mantido entre pH 7,35 e 7,45 graças a tampões.</p>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Do que é feita uma solução-tampão?</div>
  <p>Uma mistura de:</p>
  <ul>
    <li><strong>Ácido fraco + sal desse ácido</strong> (ex.: CH<sub>3</sub>COOH + CH<sub>3</sub>COONa), ou</li>
    <li><strong>Base fraca + sal dessa base</strong> (ex.: NH<sub>4</sub>OH + NH<sub>4</sub>Cl).</li>
  </ul>
</div>

<p>O pH de uma solução-tampão é dado pela <strong>equação de Henderson-Hasselbalch</strong>:</p>
<div class="formula">pH = pKa + log ( [A<sup>−</sup>] / [HA] )</div>

<div class="ilustracao">
  <svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tampão resiste à variação de pH">
    <text x="100" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#dc3545">Água pura + ácido</text>
    <text x="300" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#198754">Tampão + ácido</text>
    <rect x="35" y="35" width="130" height="40" rx="5" fill="#689f38"/><text x="100" y="60" text-anchor="middle" font-size="11" fill="#fff">pH 7</text>
    <rect x="35" y="100" width="130" height="40" rx="5" fill="#d32f2f"/><text x="100" y="125" text-anchor="middle" font-size="11" fill="#fff">pH 3</text>
    <text x="100" y="158" text-anchor="middle" font-size="9" fill="#5b6770">variação: 4 unidades ↓</text>
    <rect x="235" y="35" width="130" height="40" rx="5" fill="#689f38"/><text x="300" y="60" text-anchor="middle" font-size="11" fill="#fff">pH 7,4</text>
    <rect x="235" y="100" width="130" height="40" rx="5" fill="#5e9c3a"/><text x="300" y="125" text-anchor="middle" font-size="11" fill="#fff">pH 7,2</text>
    <text x="300" y="158" text-anchor="middle" font-size="9" fill="#5b6770">variação: 0,2 ↓</text>
  </svg>
  <div class="ilustracao__legenda">Ao adicionar ácido, o pH da água cai muito. Na solução-tampão, o pH quase não muda.</div>
</div>

<h3>Como o tampão funciona</h3>
<ul>
  <li><strong>Adiciona-se ácido (H<sup>+</sup>):</strong> o componente A<sup>−</sup> (base conjugada) reage com H<sup>+</sup> formando HA → neutraliza.</li>
  <li><strong>Adiciona-se base (OH<sup>−</sup>):</strong> o componente HA reage com OH<sup>−</sup> formando A<sup>−</sup> e água → neutraliza.</li>
</ul>

<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo resolvido</div>
  <p>Um tampão tem [CH<sub>3</sub>COO<sup>−</sup>] = [CH<sub>3</sub>COOH] = 0,1 mol/L. O pKa do ácido acético é 4,74. Qual o pH?</p>
  <div class="formula">pH = pKa + log (0,1 / 0,1) = 4,74 + log 1 = 4,74 + 0 = <strong>4,74</strong></div>
  <p>Quando as concentrações são iguais, pH = pKa. Esse é o ponto de máxima capacidade tampão.</p>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Importante</div>
  <p>O tampão funciona bem apenas quando se adicionam <strong>pequenas</strong> quantidades de ácido/base. Em grandes quantidades, a capacidade do tampão é excedida e o pH muda.</p>
</div>
`
      }
    ]
  },

  /* ============ CAPÍTULO 10 ============ */
  {
    id: "cap10",
    num: 10,
    titulo: "Ácidos e bases na química orgânica",
    topicos: [

      /* ---------- 10.1 Conceitos introdutórios ---------- */
      {
        id: "intro-org",
        titulo: "Conceitos introdutórios",
        html: `
<p class="teoria__topico">Capítulo 10 · Tópico 1</p>
<h2>Ácidos e bases na Química Orgânica</h2>

<p>Na Química Orgânica, os conceitos de ácido e base ganham novas interpretações além da clássica (Arrhenius). Os principais modelos são:</p>

<h3>Teorias ácido-base</h3>
<div class="tabela-wrap">
  <table class="tabela">
    <thead><tr><th>Teoria</th><th>Ácido</th><th>Base</th></tr></thead>
    <tbody>
      <tr><td><strong>Arrhenius</strong></td><td>libera H<sup>+</sup> em água</td><td>libera OH<sup>−</sup> em água</td></tr>
      <tr><td><strong>Brønsted-Lowry</strong></td><td>doador de H<sup>+</sup> (próton)</td><td>receptor de H<sup>+</sup></td></tr>
      <tr><td><strong>Lewis</strong></td><td>aceitador de par eletrônico</td><td>doador de par eletrônico</td></tr>
    </tbody>
  </table>
</div>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Conceito chave: ácido conjugado</div>
  <p>Na teoria de Brønsted-Lowry, quando um ácido (HA) cede H<sup>+</sup>, ele vira sua <strong>base conjugada</strong> (A<sup>−</sup>). Quando uma base (B) recebe H<sup>+</sup>, ela vira seu <strong>ácido conjugado</strong> (BH<sup>+</sup>). Sempre formam pares conjugados.</p>
</div>

<h3>Grupos funcionais ácidos e básicos</h3>
<p>Na Química Orgânica, a acidez e a basicidade estão ligadas a grupos específicos:</p>
<ul>
  <li><strong>Carboxila –COOH:</strong> característica dos ácidos carboxílicos (ácido acético, fórmico). É <em>ácida</em>.</li>
  <li><strong>Fenol –OH ligado a anel aromático:</strong> fracamente ácido.</li>
  <li><strong>Amina –NH<sub>2</sub>:</strong> característica das aminas. É <em>básica</em>.</li>
  <li><strong>Álcool –OH (alifático):</strong> praticamente neutro em água.</li>
</ul>

<div class="ilustracao">
  <svg viewBox="0 0 400 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Estruturas de grupos funcionais">
    <text x="100" y="25" text-anchor="middle" font-size="12" font-weight="700" fill="#dc3545">Ácido carboxílico</text>
    <text x="300" y="25" text-anchor="middle" font-size="12" font-weight="700" fill="#0d6efd">Amina</text>
    <rect x="30" y="40" width="140" height="70" rx="8" fill="#fdecee" stroke="#dc3545"/>
    <text x="100" y="85" text-anchor="middle" font-size="16" fill="#1f2933" font-family="monospace">R–COOH</text>
    <text x="100" y="120" text-anchor="middle" font-size="9" fill="#5b6770">doador de H⁺</text>
    <rect x="230" y="40" width="140" height="70" rx="8" fill="#e7f0ff" stroke="#0d6efd"/>
    <text x="300" y="85" text-anchor="middle" font-size="16" fill="#1f2933" font-family="monospace">R–NH₂</text>
    <text x="300" y="120" text-anchor="middle" font-size="9" fill="#5b6770">receptora de H⁺</text>
  </svg>
  <div class="ilustracao__legenda">Grupos funcionais típicos: carboxila (ácida) e amina (básica).</div>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Atenção</div>
  <p>O álcool (–OH alifático) <strong>não</strong> é ácido como o fenol, nem básico como a amina. É praticamente <strong>neutro</strong> em água, embora possa reagir com sódio metálico liberando H<sub>2</sub>.</p>
</div>
`
      },

      /* ---------- 10.2 Acidez na Química Orgânica ---------- */
      {
        id: "acidez-org",
        titulo: "Acidez na Química Orgânica",
        html: `
<p class="teoria__topico">Capítulo 10 · Tópico 2</p>
<h2>Acidez na Química Orgânica</h2>

<p>Os ácidos orgânicos mais importantes são os <strong>ácidos carboxílicos</strong> (R–COOH). A acidez vem da facilidade de ceder o H do grupo –OH, formando o íon carboxilato (R–COO<sup>−</sup>), que é muito <strong>estabilizado por ressonância</strong>.</p>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Por que –COOH é ácido?</div>
  <p>Após ceder H<sup>+</sup>, o íon carboxilato tem a carga negativa <strong>deslocalizada</strong> (espalhada) entre os dois oxigênios, por ressonância. Isso estabiliza o ânion e facilita a ionização.</p>
</div>

<div class="formula">R–COOH ⇌ R–COO<sup>−</sup> + H<sup>+</sup></div>

<h3>Comparação de acidez (pKa)</h3>
<div class="tabela-wrap">
  <table class="tabela">
    <thead><tr><th>Composto</th><th>pKa</th><th>Comentário</th></tr></thead>
    <tbody>
      <tr><td>Ácido fórmico (HCOOH)</td><td>3,75</td><td>ácido carboxílico</td></tr>
      <tr><td>Ácido acético (CH<sub>3</sub>COOH)</td><td>4,74</td><td>vinagre</td></tr>
      <tr><td>Ácido benzoico</td><td>4,20</td><td>aromático</td></tr>
      <tr><td>Fenol (C<sub>6</sub>H<sub>5</sub>OH)</td><td>10,0</td><td>mais fraco que COOH</td></tr>
      <tr><td>Etanol (CH<sub>3</sub>CH<sub>2</sub>OH)</td><td>16,0</td><td>quase neutro</td></tr>
    </tbody>
  </table>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Ordem de acidez</div>
  <p>Em geral: <strong>ácido carboxílico &gt; fenol &gt; álcool</strong>. Quanto <em>menor</em> o pKa, mais <em>forte</em> o ácido (mais fácil ceder H<sup>+</sup>).</p>
</div>

<div class="ilustracao">
  <svg viewBox="0 0 400 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ressonância do íon carboxilato">
    <text x="200" y="20" text-anchor="middle" font-size="11" fill="#5b6770">A carga negativa se distribui entre os dois oxigênios:</text>
    <text x="110" y="80" text-anchor="middle" font-size="15" fill="#dc3545" font-family="monospace">R–C(=O)–O⁻</text>
    <text x="200" y="82" text-anchor="middle" font-size="20" fill="#0a4fb8">⇌</text>
    <text x="300" y="80" text-anchor="middle" font-size="15" fill="#dc3545" font-family="monospace">R–C(−O⁻)=O</text>
    <text x="200" y="120" text-anchor="middle" font-size="10" fill="#5b6770">A deslocalização da carga estabiliza o íon → favorece a ionização</text>
  </svg>
  <div class="ilustracao__legenda">Estruturas de ressonância do íon carboxilato: a carga − é dividida entre os dois oxigênios.</div>
</div>

<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo</div>
  <p>Por que o ácido acético (pKa 4,74) é muito mais ácido que o etanol (pKa 16)?</p>
  <p>Porque o íon carboxilato (estabilizado por ressonância) é muito mais estável que o íon alcóxido (CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup>), em que a carga fica localizada num único oxigênio.</p>
</div>
`
      },

      /* ---------- 10.3 Efeito de substituintes ---------- */
      {
        id: "substituintes",
        titulo: "Efeito de substituintes na força ácida",
        html: `
<p class="teoria__topico">Capítulo 10 · Tópico 3</p>
<h2>Efeito de substituintes na força ácida</h2>

<p>A força de um ácido orgânico pode ser <strong>aumentada ou diminuída</strong> por grupos ligados à cadeia. Tudo depende de como esses grupos afetam a <strong>estabilidade do ânion conjugado</strong>.</p>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Regra de ouro</div>
  <p><strong>Quanto mais estável o ânion conjugado (A<sup>−</sup>), mais forte o ácido.</strong> Grupos que <em>estabilizam</em> a carga negativa aumentam a acidez; grupos que a <em>desestabilizam</em> a reduzem.</p>
</div>

<h3>Dois efeitos principais</h3>
<ul>
  <li><strong>Efeito indutivo retirador (−I):</strong> grupos eletronegativos (Cl, F, NO<sub>2</sub>) "puxam" densidade eletrônica, <strong>estabilizando</strong> o ânion → <strong>aumentam</strong> a acidez.</li>
  <li><strong>Efeito indutivo doador (+I):</strong> grupos alquila (CH<sub>3</sub>) "empurram" elétrons, <strong>desestabilizando</strong> o ânion → <strong>diminuem</strong> a acidez.</li>
</ul>

<div class="ilustracao">
  <svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Efeito do cloro na acidez do ácido acético">
    <text x="120" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#5e9c3a">CH₃COOH</text>
    <text x="120" y="40" text-anchor="middle" font-size="10" fill="#5b6770">pKa = 4,74</text>
    <rect x="40" y="55" width="160" height="90" rx="8" fill="#e6f6ee" stroke="#5e9c3a"/>
    <text x="120" y="105" text-anchor="middle" font-size="12" fill="#1f2933" font-family="monospace">CH₃</text>
    <text x="120" y="125" text-anchor="middle" font-size="9" fill="#5b6770">doa elétrons (+I)</text>
    <text x="290" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#dc3545">ClCH₂COOH</text>
    <text x="290" y="40" text-anchor="middle" font-size="10" fill="#5b6770">pKa = 2,86</text>
    <rect x="210" y="55" width="160" height="90" rx="8" fill="#fdecee" stroke="#dc3545"/>
    <text x="290" y="105" text-anchor="middle" font-size="12" fill="#1f2933" font-family="monospace">Cl–CH₂</text>
    <text x="290" y="125" text-anchor="middle" font-size="9" fill="#5b6770">retira elétrons (−I)</text>
    <text x="200" y="160" text-anchor="middle" font-size="11" fill="#0a4fb8" font-weight="700">ácido mais forte ↑</text>
  </svg>
  <div class="ilustracao__legenda">O cloro "puxa" elétrons, estabiliza o ânion conjugado e torna o ácido cloroacético mais forte que o acético.</div>
</div>

<h3>Posição e número de substituintes</h3>
<ul>
  <li><strong>Quanto mais perto</strong> do grupo ácido, <strong>maior</strong> o efeito (efeito indutivo decai com a distância).</li>
  <li><strong>Quanto mais substituintes retiradores</strong>, mais forte o ácido.</li>
</ul>

<div class="tabela-wrap">
  <table class="tabela">
    <thead><tr><th>Ácido</th><th>pKa</th></tr></thead>
    <tbody>
      <tr><td>CH<sub>3</sub>COOH (acético)</td><td>4,74</td></tr>
      <tr><td>ClCH<sub>2</sub>COOH (cloroacético)</td><td>2,86</td></tr>
      <tr><td>Cl<sub>2</sub>CHCOOH (dicloroacético)</td><td>1,29</td></tr>
      <tr><td>Cl<sub>3</sub>CCOOH (tricloroacético)</td><td>0,70</td></tr>
    </tbody>
  </table>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Resumo prático</div>
  <p>Substituintes <strong>eletronegativos</strong> (Cl, F, Br, NO<sub>2</sub>, OH) próximos ao –COOH → <strong>ácido mais forte</strong>. Substituintes alquila (CH<sub>3</sub>) → ácido mais fraco.</p>
</div>
`
      },

      /* ---------- 10.4 Basicidade na Química Orgânica ---------- */
      {
        id: "basicidade-org",
        titulo: "Basicidade na Química Orgânica",
        html: `
<p class="teoria__topico">Capítulo 10 · Tópico 4</p>
<h2>Basicidade na Química Orgânica</h2>

<p>As principais bases orgânicas são as <strong>aminas</strong> (R–NH<sub>2</sub>), que possuem um <strong>par de elétrons livre</strong> no nitrogênio. Esse par pode receber um H<sup>+</sup>, comportando-se como base de Brønsted-Lowry ou de Lewis.</p>

<div class="formula">R–NH<sub>2</sub> + H<sub>2</sub>O ⇌ R–NH<sub>3</sub><sup>+</sup> + OH<sup>−</sup></div>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Por que amina é básica?</div>
  <p>O nitrogênio da amina tem um <strong>par de elétrons não ligante</strong>, que atrai o H<sup>+</sup> da água, liberando OH<sup>−</sup>. Esse mecanismo explica o caráter básico (pH &gt; 7) das soluções de amina.</p>
</div>

<h3>Ordem de basicidade das aminas</h3>
<p>Em solução aquosa, a ordem típica de basicidade é:</p>
<div class="formula">2ª amina &gt; 1ª amina &gt; 3ª amina &gt; NH<sub>3</sub> (amônia)</div>

<p>Explicação:</p>
<ul>
  <li>Grupos alquila (CH<sub>3</sub>–) têm efeito <strong>+I</strong> (doam elétrons), aumentando a densidade no N e facilitando a captação de H<sup>+</sup>.</li>
  <li>Porém, a 3ª amina é menos básica que a 2ª porque o <strong>efeito estérico</strong> (volume dos grupos) dificulta a aproximação do H<sup>+</sup> e a solvatação do íon formado.</li>
</ul>

<div class="ilustracao">
  <svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Par de elétrons livre no nitrogênio da amina">
    <text x="200" y="30" text-anchor="middle" font-size="14" font-family="monospace" fill="#1f2933">H₃C–NH₂</text>
    <circle cx="200" cy="75" r="14" fill="#0d6efd"/>
    <text x="200" y="80" text-anchor="middle" font-size="10" fill="#fff" font-weight="700">N</text>
    <circle cx="232" cy="68" r="6" fill="#f0ad4e"/>
    <text x="250" y="72" font-size="10" fill="#dc3545" font-weight="700">:  par de elétrons</text>
    <text x="200" y="120" text-anchor="middle" font-size="10" fill="#5b6770">O par livre atrai o H⁺ → comportamento básico</text>
  </svg>
  <div class="ilustracao__legenda">O nitrogênio da amina dispõe de um par de elétrons que aceita o próton.</div>
</div>

<h3>Comparação: amônia x amina x anilina</h3>
<div class="tabela-wrap">
  <table class="tabela">
    <thead><tr><th>Base</th><th>Kb</th><th>Comentário</th></tr></thead>
    <tbody>
      <tr><td>Metilamina (CH<sub>3</sub>NH<sub>2</sub>)</td><td>4,4 × 10<sup>−4</sup></td><td>mais forte que NH<sub>3</sub></td></tr>
      <tr><td>Amônia (NH<sub>3</sub>)</td><td>1,8 × 10<sup>−5</sup></td><td>referência</td></tr>
      <tr><td>Anilina (C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>)</td><td>4,3 × 10<sup>−10</sup></td><td>muito fraca</td></tr>
    </tbody>
  </table>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Caso da anilina</div>
  <p>A <strong>anilina</strong> é uma base muito fraca porque o par de elétrons do N é "roubado" pelo anel aromático (ressonância), ficando menos disponível para receber H<sup>+</sup>.</p>
</div>
`
      },

      /* ---------- 10.5 Resinas trocadoras de íons ---------- */
      {
        id: "resinas",
        titulo: "Resinas trocadoras de íons",
        html: `
<p class="teoria__topico">Capítulo 10 · Tópico 5</p>
<h2>Resinas trocadoras de íons</h2>

<p>As <strong>resinas de troca iônica</strong> são polímeros orgânicos (geralmente à base de estireno) que contêm grupos ácidos ou básicos capazes de <strong>trocar íons</strong> com a solução que passa por eles. São usadas para <strong>desmineralizar água</strong> (remove os sais que a endurecem).</p>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Tipos de resina</div>
  <ul>
    <li><strong>Resina catiônica (em ciclo H<sup>+</sup>):</strong> contém grupos –SO<sub>3</sub>H (ácido sulfônico). Troca cátions (Ca<sup>2+</sup>, Mg<sup>2+</sup>, Na<sup>+</sup>) por H<sup>+</sup>.</li>
    <li><strong>Resina aniônica (em ciclo OH<sup>−</sup>):</strong> contém grupos –N(CH<sub>3</sub>)<sub>3</sub>OH (amina quaternária). Troca ânions (Cl<sup>−</sup>, SO<sub>4</sub><sup>2−</sup>) por OH<sup>−</sup>.</li>
  </ul>
</div>

<h3>Como funciona o "amaciamento" da água</h3>
<p>Quando a água passa por uma resina <strong>catiônica</strong>, os íons Ca<sup>2+</sup> e Mg<sup>2+</sup> (que endurecem a água) são retidos e substituídos por H<sup>+</sup>. Se passar também pela <strong>aniônica</strong>, os ânions viram OH<sup>−</sup>. H<sup>+</sup> + OH<sup>−</sup> formam água pura → <strong>água desmineralizada</strong>.</p>

<div class="ilustracao">
  <svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de coluna de troca iônica">
    <text x="200" y="18" text-anchor="middle" font-size="11" fill="#5b6770">água com Ca²⁺, Mg²⁺ ↓</text>
    <rect x="160" y="30" width="80" height="140" rx="6" fill="#e7f0ff" stroke="#0d6efd" stroke-width="2"/>
    <circle cx="180" cy="70" r="6" fill="#dc3545"/><circle cx="210" cy="80" r="6" fill="#dc3545"/><circle cx="195" cy="100" r="6" fill="#dc3545"/>
    <circle cx="180" cy="120" r="6" fill="#198754"/><circle cx="215" cy="130" r="6" fill="#198754"/><circle cx="200" cy="150" r="6" fill="#198754"/>
    <text x="200" y="105" text-anchor="middle" font-size="9" fill="#0a4fb8" font-weight="700">resina</text>
    <text x="200" y="185" text-anchor="middle" font-size="11" fill="#198754">água pura (H⁺ + OH⁻) ↓</text>
  </svg>
  <div class="ilustracao__legenda">Coluna de troca iônica: os íons indesejáveis ficam retidos na resina; saem apenas H⁺ e OH⁻ (= água).</div>
</div>

<h3>Aplicações</h3>
<ul>
  <li>Produção de <strong>água ultrapura</strong> para laboratórios e indústria farmacêutica.</li>
  <li><strong>Tratamento de água</strong> para caldeiras (evita incrustações).</li>
  <li><strong>Amolecimento</strong> de água doméstica (amaciantes de roupa).</li>
  <li>Recuperação de metais preciosos em efluentes.</li>
</ul>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Regeneração</div>
  <p>Com o uso, a resina se "satura" de íons retidos. Ela precisa ser <strong>regenerada</strong>: a catiônica com ácido forte (HCl) e a aniônica com base forte (NaOH).</p>
</div>
`
      },

      /* ---------- 10.6 Caráter anfótero ---------- */
      {
        id: "anfotero",
        titulo: "Caráter anfótero na Química Orgânica",
        html: `
<p class="teoria__topico">Capítulo 10 · Tópico 6</p>
<h2>Caráter anfótero na Química Orgânica</h2>

<p>Uma substância <strong>anfótera</strong> é aquela que pode se comportar tanto como <strong>ácido</strong> quanto como <strong>base</strong>, dependendo do meio em que se encontra. Na Química Orgânica, o exemplo mais importante é o <strong>aminoácido</strong>.</p>

<div class="caixa caixa--definicao">
  <div class="caixa__titulo">📚 Aminoácidos</div>
  <p>Todo aminoácido tem dois grupos funcionais na mesma molécula:</p>
  <ul>
    <li>Grupo <strong>amina (–NH<sub>2</sub>)</strong> → caráter básico.</li>
    <li>Grupo <strong>carboxila (–COOH)</strong> → caráter ácido.</li>
  </ul>
  <p>Por isso o aminoácido é <strong>anfótero</strong>.</p>
</div>

<p>Fórmula geral de um aminoácido:</p>
<div class="formula">H<sub>2</sub>N–CHR–COOH</div>

<h3>Comportamento conforme o pH</h3>
<ul>
  <li><strong>Em meio ácido (pH baixo):</strong> o grupo –NH<sub>2</sub> recebe H<sup>+</sup> → fica <strong>–NH<sub>3</sub><sup>+</sup></strong>. O aminoácido fica como <strong>cátion</strong>.</li>
  <li><strong>Em meio básico (pH alto):</strong> o grupo –COOH perde H<sup>+</sup> → fica <strong>–COO<sup>−</sup></strong>. O aminoácido fica como <strong>ânion</strong>.</li>
  <li><strong>No ponto isoelétrico:</strong> a molécula é <strong>neutra</strong>, na forma de <strong>zíter-io</strong> (–NH<sub>3</sub><sup>+</sup> e –COO<sup>−</sup> simultaneamente), sem carga líquida.</li>
</ul>

<div class="ilustracao">
  <svg viewBox="0 0 400 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Formas do aminoácido conforme o pH">
    <text x="70" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#dc3545">meio ácido</text>
    <rect x="15" y="35" width="110" height="80" rx="8" fill="#fdecee" stroke="#dc3545"/>
    <text x="70" y="80" text-anchor="middle" font-size="11" fill="#1f2933" font-family="monospace">H₃N⁺–CHR–COOH</text>
    <text x="70" y="135" text-anchor="middle" font-size="10" fill="#dc3545">cátion (+)</text>

    <text x="200" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#5b6770">ponto isoelétrico</text>
    <rect x="145" y="35" width="110" height="80" rx="8" fill="#eef0f3" stroke="#5b6770"/>
    <text x="200" y="80" text-anchor="middle" font-size="11" fill="#1f2933" font-family="monospace">H₃N⁺–CHR–COO⁻</text>
    <text x="200" y="135" text-anchor="middle" font-size="10" fill="#5b6770">zíter-io (0)</text>

    <text x="330" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#0d6efd">meio básico</text>
    <rect x="275" y="35" width="110" height="80" rx="8" fill="#e7f0ff" stroke="#0d6efd"/>
    <text x="330" y="80" text-anchor="middle" font-size="11" fill="#1f2933" font-family="monospace">H₂N–CHR–COO⁻</text>
    <text x="330" y="135" text-anchor="middle" font-size="10" fill="#0d6efd">ânion (−)</text>
  </svg>
  <div class="ilustracao__legenda">O mesmo aminoácido muda de carga conforme o pH do meio — daí o caráter anfótero.</div>
</div>

<h3>Importância biológica</h3>
<p>Os aminoácidos são as <strong>unidades formadoras das proteínas</strong>. O caráter anfótero permite que eles formem ligações e estruturas complexas (como as proteínas) e regulem o pH nos organismos vivos, agindo como <strong>tampões</strong> naturais.</p>

<div class="caixa caixa--exemplo">
  <div class="caixa__titulo">✏️ Exemplo</div>
  <p>A <strong>glicina</strong> (H<sub>2</sub>N–CH<sub>2</sub>–COOH) é o aminoácido mais simples. Em solução ácida, comporta-se como base (o –NH<sub>2</sub> ganha H<sup>+</sup>). Em solução básica, comporta-se como ácido (o –COOH perde H<sup>+</sup>).</p>
</div>

<div class="caixa caixa--atencao">
  <div class="caixa__titulo">⚠️ Resumo</div>
  <p><strong>Anfótero</strong> = age como ácido <em>e</em> base. Aminoácidos são o exemplo clássico por terem –COOH (ácido) e –NH<sub>2</sub> (básico) na mesma molécula. No ponto isoelétrico formam o <strong>zíter-io</strong>.</p>
</div>
`
      }
    ]
  }
];
