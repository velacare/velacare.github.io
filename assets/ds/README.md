# Vela · Design System v1 (06/12/2026)

Página visual: `assets/ds/index.html`. Tokens: `assets/ds/tokens.css`. Vale para o site e para a plataforma.

**Status:** a Vigília foi aprovada pelo João em 06/12. O semáforo da Vela (rubi, damasco e eucalipto) entrou no mesmo dia.

## Logo (versão 2, circular)
- **Símbolo "Ondas":** uma chama no centro e anéis que vão virando círculo. A chama é a pequena luz acesa por quem vela, e os anéis são a escuta da Vela em volta da pessoa. Referências: liti, Syntage e Crown, só como estilo.
- **Composição:** símbolo à esquerda e o nome "vela" à direita, em caixa baixa, Outfit 500 com −3,5% (`--font-logo`). O símbolo tem a altura do nome. A Outfit é só para o nome; o resto continua em Inter e JetBrains Mono.
- **Tamanho óptico:** abaixo de 32 px, use o símbolo pequeno, com dois anéis (`vela-simbolo-pequeno-*.svg` e `#vela-sp`). O mínimo é 16 px; a logo inteira tem pelo menos 72 px de largura.
- **Formatos:** horizontal (principal), empilhada, só o símbolo e ícone de app. Com o plano, a logo do plano vem primeiro e a Vela aparece pequena, com "powered by vela".
- **Cores:** noite `#250324`, claro `#F6ECF3`, Vigília `#8E3889` e branco. Nunca nas cores de risco, com o laranja antigo, com sombra ou com degradê.
- **Arquivos:**
  - símbolos: `assets/ds/logo/vela-simbolo-{noite,claro,vigilia,branco}.svg` e `vela-simbolo-pequeno-*.svg`;
  - versão 1 guardada: `vela-chama-*.svg`;
  - no HTML: `<svg><use href="#vela-s"/></svg>`, como no board.
- **Alternativas:** Duas luas e Escuta (versão 2) e a Chama em duas metades (versão 1) estão no canvas "Vela · Logo" do Claude Design.
- **Pendente:** vetorizar o nome. Hoje ele é texto em Outfit; para virar arquivo de logo fechado, precisa ser convertido em curvas.

## A cor: Vigília
- **Vigília 600 `#8E3889`** é a assinatura, uma ameixa profunda (OKLCH `.49 .155 330`). Branco por cima dá contraste 6,8.
- **Vigília 700 `#72246E`** é para texto e link. **Vigília 100 `#FCE6F9`** é o fundo de onde a IA fala. **Vigília 950 `#250324`** é a noite: seções escuras, CTA e rodapé.
- **Por que ameixa:**
  - nenhuma operadora ou hospital brasileiro usa;
  - fica a 53° do vermelho do semáforo e a cerca de 20° do violeta Nubank/Vivo e do magenta Alice;
  - o laranja de hoje (`#e8713a`) cai entre SulAmérica, Dasa, Sami, Itaú e Abridge, colado no "alerta";
  - o nome Vela vem de *velar*: vigiar à noite.
- **Regras:**
  - Vigília nunca indica risco, e o semáforo nunca indica a marca;
  - uma área grande de Vigília por página;
  - a cor do plano (white label) aparece só no logo do plano.

## Paleta
- **Areia e tinta (as de hoje):** fundo `#F8F7F4`, superfície `#FFF`, afundado `#F3EEE7`, linha `#E4DED5`, apagado `#6C675F` e tinta `#121110`.
- **Semáforo da Vela (risco de internação em 30 dias):** continua vermelho, amarelo e verde, mas nasce do crepúsculo da marca. Rubi é o rosa (`--v-dusk-2`) escurecido, damasco é o damasco (`--v-dusk-3`) queimado e eucalipto é o contraponto frio, com pouco croma para não brigar com a Vigília. Não usa as cores genéricas de app. Cada estado tem 4 tons (sinal / fundo / texto / noite):

  | Estado | Faixa | Nome | Sinal | Fundo | Texto | Noite |
  |---|---|---|---|---|---|---|
  | alto | 40% ou mais | Rubi | `#AE3A4E` | `#FFE7E9` | `#883642` | `#FF9AA5` |
  | médio | 20 a 39% | Damasco | `#DB9062` | `#FFEBDC` | `#794727` | `#EEAD86` |
  | baixo | abaixo de 20% | Eucalipto | `#599386` | `#E3F5F0` | `#355E55` | `#98CABE` |

  - **Onde vai cada tom:**
    - sinal: ponto, barra e luz;
    - fundo: etiqueta;
    - texto: texto pequeno, com AA ≥ 6,4 sobre o fundo e sobre o creme;
    - noite: estado sobre a Vigília 950.
  - **Distinguível sem cor:** cada estado tem uma luminosidade própria (alto .52, médio .72, baixo .62), então os três continuam diferentes em cinza e para daltônico. O verde e o vermelho genéricos viram quase o mesmo cinza.
  - **Régua contínua:** `--risk-ramp` (eucalipto → damasco → rubi) para a barra de 30 dias e o gráfico de evolução, com os cortes em 20% e 40%.
  - **Palavra e número sempre junto:** "Alto · 72%", nunca só o ponto.
  - **Risco é o estado do idoso; Vigília é a Vela agindo:** etiqueta de risco ao lado da pílula Vigília ("Vela ligou · 07:05").
- **Crepúsculo (ameixa `#CF7BC8`, rosa `#F2ACBA`, damasco `#FED1BE`):** só como brilho desfocado atrás do vidro.
- **As 3 frentes são a Vigília em 3 intensidades:**
  - 01 Perceber: claro (100);
  - 02 Decidir: o degradê do crepúsculo;
  - 03 Agir: a noite (950).

## Tipografia
- **Duas fontes, sem serifa e sem itálico:**
  - Inter, com eixo óptico, em 400/500/600: títulos, texto e interface; títulos em 500, nunca 700;
  - JetBrains Mono (a máquina): rótulos em caixa-alta com espaçamento de +14%, horas e dados.
- **Destaque:** título em dois tons. A primeira frase em tinta, a segunda em Vigília 700 (`--type-emph-color`; na noite, `--type-emph-color-night`). Mesma fonte, mesmo peso.
- **Escala:** 11 · 12 · 13 · 14 · 16 · 18 · 22 · 28 · 36 · 48 · 64.
- **Site:**
  - display de 42 a 68 (−4,5%);
  - h2 de 34 a 52 (−4%);
  - h3 22, lead 18, corpo 16, pequeno 14, rótulo 11,5.
- **Plataforma:** título da tela 36, KPI 36, título de caixa 18, interface 14, apoio 12, rótulo 10,5.

## Espaço, raio, sombra
- **Espaço em base 4:** 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 96 · 120 (seção).
- **Raio:**
  - 4: etiqueta de dado;
  - 6: botão e campo;
  - 10: card interno;
  - 14: card e tela;
  - 20: bandeja de vidro;
  - pílula: etiqueta de risco.
- **Sombra:** quente, longa e fraca (`--shadow-1/2/3`). O relevo vem do vidro canelado (`--shadow-glass`, `--glass-ribs`).

## Componentes
- **Botões:** principal em Vigília, escuro em tinta e contornado. 42px no site (50 no grande) e 36px na plataforma. Use um cheio e no máximo um contornado por bloco.
- **Cards:** plano (branco, linha, sobe no hover) e vidro (bandeja com brilho que segue o mouse).
- **Bloco da IA:** fundo Vigília 100, rótulo mono "Vela · …" e ponto pulsando.
- **Etiquetas:**
  - risco: pílula com ponto, palavra e número;
  - marca: pílula Vigília sem ponto;
  - dado: mono com raio 4.
- **Semáforo:** 3 luzes sobre a noite, número grande na cor de texto do estado e barra.
- **Tela de produto:** logo do plano + "powered by Vela", bloco da IA no topo e linhas que mostram a ação no hover.

## Como aplicar (para as sessões do site e da plataforma)
1. Carregar `assets/ds/tokens.css` antes de `site.css` e de `app.css`, e apagar o `:root` de cada um. A seção "compat" mantém os nomes antigos (`--accent`, `--acc-text`, `--dark`, `--high`, `--medium`, …).
2. Trocar as cores fixas de laranja (`#e8713a`, `rgba(232,113,58,…)`, `#f1b98f`, `#d99a74`, `#fff7f1`, `#f5dccb`) por `--color-brand*` e `--v-dusk-*`.
3. Trocar as cores soltas (`#6b4bb8`, `#4b4fa6`, `#b9a8ff`, `#62d78f`, `#ff7a7d`) por Vigília ou risco.
4. O risco, no site e na plataforma, sai das cores fixas (`#e5484d`, `#d99400`, `#16a34a`, `#ff7a7d`, `#62d78f` etc.) e passa a usar os tokens:
   - `--risk-*`: ponto e barra;
   - `--risk-*-bg` e `--risk-*-ink`: etiqueta;
   - `--risk-*-night`: sobre a noite;
   - `--risk-ramp`: régua.
5. No `<link>` do Google Fonts, trocar a Inter por `Inter:opsz,wght@14..32,400..600`, tirar a Instrument Serif e usar `font-optical-sizing:auto`.
6. Os `h1 em` e `h2 em` (hoje em serifa itálica) passam a `font-style:normal; color:var(--type-emph-color)`. `--serif` fica só como legado até essa troca.

Para comparar a cor sem mexer em nada, use `<html data-brand="petroleo">` ou `data-brand="chama"`.
