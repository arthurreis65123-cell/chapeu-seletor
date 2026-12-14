/* ============================================================
   Chapéu Seletor — Castelo: controle da Sala Precisa
   ------------------------------------------------------------
   Liga a interface ao sorteio de patrono.js. O fluxo é:

     chegada ao castelo → três perguntas → roleta (gacha)

   A roleta mostra as dezesseis artes passando e desacelerando até
   parar no Patrono sorteado. O sorteio acontece antes da animação:
   ela encena o resultado, não o decide.
   ============================================================ */

const castelo = {
  cena: "chegada",      // chegada | perguntas | gacha
  indice: 0,
  sorteando: false
};

const cel = (id) => document.getElementById(id);

/* ---------- 1. ENTRADA ---------- */

function abrirCastelo(houseId) {
  castelo.cena = "chegada";
  castelo.indice = 0;
  gacha.respostas = {};
  gacha.indice = 0;
  gacha.tentativas = 3;
  gacha.sorteados = [];

  const h = HOUSES[houseId];
  const scr = cel("screen-castelo");
  scr.style.color = h ? h.hex : "#e3b23c";

  const brasao = cel("castelo-brasao");
  brasao.hidden = false;
  brasao.alt = `Brasão da ${h ? h.name : "sua casa"}`;
  brasao.src = `casa-${houseId}.png`;
  brasao.onerror = () => { brasao.hidden = true; };

  cel("castelo-casa").textContent = h ? h.name : "";

  mostrarCena("chegada");

  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("screen--active"));
  scr.classList.add("screen--active");
  scr.scrollIntoView({ block: "start", behavior: "smooth" });
}

/* ---------- 2. TROCA DE CENA ---------- */

function mostrarCena(nome) {
  castelo.cena = nome;

  ["chegada", "perguntas", "gacha"].forEach((c) => {
    const bloco = cel(`castelo-${c}`);
    if (bloco) bloco.hidden = (c !== nome);
  });

  atualizarPassosCastelo();
}

function atualizarPassosCastelo() {
  const box = cel("castelo-passos");
  if (!box) return;
  box.innerHTML = "";

  const etapas = ["chegada", "perguntas", "gacha"];
  etapas.forEach((e) => {
    const d = document.createElement("span");
    d.className = "wand-steps__dot";
    if (etapas.indexOf(e) < etapas.indexOf(castelo.cena)) d.classList.add("wand-steps__dot--done");
    if (e === castelo.cena) d.classList.add("wand-steps__dot--on");
    box.appendChild(d);
  });
}

/* ---------- 3. AS PERGUNTAS ---------- */

function comecarPerguntas() {
  cel("castelo-texto").textContent =
    "Você atravessa o salão de entrada. As escadas se movem sozinhas lá em cima, e ninguém mais parece achar isso estranho. À sua frente, uma porta que não estava ali ontem se abre.";
  mostrarCena("perguntas");
  renderPerguntaPatrono();
}

function renderPerguntaPatrono() {
  const q = PERGUNTAS_PATRONO[gacha.indice];
  const escolhido = gacha.respostas[q.id];

  cel("patrono-question").textContent = q.q;

  const box = cel("patrono-options");
  box.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(escolhido === opt.tag));
    if (escolhido === opt.tag) btn.classList.add("option--selected");

    btn.innerHTML =
      `<span class="option__mark">${String.fromCharCode(65 + i)}</span><span>${opt.t}</span>`;

    btn.addEventListener("click", () => responderPatrono(q.id, opt.tag));
    box.appendChild(btn);
  });

  cel("patrono-voltar").disabled = gacha.indice === 0;
  atualizarPassosCastelo();
}

function responderPatrono(id, tag) {
  gacha.respostas[id] = tag;
  gacha.indice += 1;

  if (gacha.indice < PERGUNTAS_PATRONO.length) {
    renderPerguntaPatrono();
  } else {
    irParaGacha();
  }
}

function voltarPergunta() {
  if (gacha.indice > 0) {
    gacha.indice -= 1;
    renderPerguntaPatrono();
  }
}

/* ---------- 4. O GACHA ---------- */

function irParaGacha() {
  mostrarCena("gacha");
  renderChances();
  atualizarBotaoConjurar();
}

/* Desenha a lista de chances reais. Os dezesseis patronos aparecem,
   com o percentual que a conta devolveu — nada aqui é inventado. */
function renderChances() {
  const box = cel("chances");
  box.innerHTML = "";

  const lista = calcularPesos();
  const maior = Math.max(...lista.map((p) => p.chance));

  lista.forEach((p) => {
    const row = document.createElement("div");
    row.className = "chance" + (p.raridade === "lendario" ? " chance--lendario" : "");
    row.innerHTML = `
      <div class="chance__topo">
        <span class="chance__nome">
          <img class="chance__arte" src="patrono-${p.id}.png" alt="" loading="lazy">
          ${p.nome}
          <span class="raridade raridade--${p.raridade}">${ROTULO_RARIDADE[p.raridade]}</span>
        </span>
        <span class="chance__pct">${(p.chance * 100).toFixed(1)}%</span>
      </div>
      <div class="chance__trilha">
        <div class="chance__fill"></div>
      </div>`;
    box.appendChild(row);

    requestAnimationFrame(() => {
      row.querySelector(".chance__fill").style.width = `${(p.chance / maior) * 100}%`;
    });
  });
}

function atualizarBotaoConjurar() {
  const btn = cel("btn-conjurar");
  const cont = cel("gacha-tentativas");

  cont.textContent = gacha.tentativas === 1
    ? "1 tentativa"
    : `${gacha.tentativas} tentativas`;

  btn.disabled = gacha.tentativas <= 0 || castelo.sorteando;
  btn.textContent = gacha.tentativas <= 0 ? "Tentativas esgotadas" : "Expecto Patronum";
}

/* ---------- 4b. A ROLETA ---------- */
/* As dezesseis artes passam pela janela, aceleram e depois desaceleram
   até parar no Patrono sorteado. O sorteio acontece ANTES da animação
   começar — a animação só encena o resultado, em vez de decidir. Assim
   o que aparece no fim é sempre o que foi sorteado, e não um número
   que depende de onde a roleta parou. */

let roletaTimer = null;

function montarRoleta() {
  const trilho = cel("roleta-trilho");
  if (!trilho || trilho.childElementCount) return;

  // Repete a lista três vezes para o giro não ter fim visível.
  for (let volta = 0; volta < 3; volta++) {
    PATRONOS.forEach((p) => {
      const img = document.createElement("img");
      img.src = "patrono-" + p.id + ".png";
      img.alt = "";
      img.className = "roleta__arte";
      trilho.appendChild(img);
    });
  }
}

function girarRoleta(sorteado) {
  return new Promise((resolve) => {
    montarRoleta();

    const trilho = cel("roleta-trilho");
    const janela = cel("roleta");
    if (!trilho || !janela) { resolve(); return; }

    janela.hidden = false;
    janela.classList.remove("roleta--parada", "roleta--premiada");
    void janela.offsetWidth;

    const artes = Array.from(trilho.children);
    const alvo = artes.findIndex((_, i) =>
      PATRONOS[i % PATRONOS.length].id === sorteado.id
    );

    // Deslocamento para deixar o sorteado no centro da janela.
    const largura = artes[0].getBoundingClientRect().width || 84;
    const passo = largura + 8;
    const centro = janela.getBoundingClientRect().width / 2;
    const parada = -(alvo * passo) - largura / 2 + centro;

    // Voltas completas antes de parar — dá a sensação de giro longo.
    const voltas = 3 * passo * PATRONOS.length;

    trilho.style.transition = "none";
    trilho.style.transform = "translateX(" + (-parada + voltas) + "px)";
    void trilho.offsetWidth;

    trilho.style.transition = "transform 4.4s cubic-bezier(.12, .72, .12, 1)";
    trilho.style.transform = "translateX(" + parada + "px)";

    clearTimeout(roletaTimer);
    roletaTimer = setTimeout(() => {
      janela.classList.add("roleta--parada");
      setTimeout(() => {
        janela.classList.add("roleta--premiada");
        setTimeout(resolve, 520);
      }, 320);
    }, 4400);
  });
}

/* ---------- 4c. CONJURAR ---------- */

function conjurar() {
  if (castelo.sorteando || gacha.tentativas <= 0) return;

  castelo.sorteando = true;
  gacha.tentativas -= 1;
  atualizarBotaoConjurar();

  // O sorteio decide primeiro; a roleta só mostra o que saiu.
  const p = sortear();

  girarRoleta(p).then(() => {
    gacha.sorteados.push(p);
    gacha.ultimo = p;

    mostrarPatrono(p);
    renderHistorico();
    atualizarBotaoConjurar();

    cel("roleta").hidden = true;
    castelo.sorteando = false;
  });
}

/* ---------- 5. O RESULTADO ---------- */

function mostrarPatrono(p) {
  cel("patrono-eyebrow").textContent = "Seu Patrono";
  cel("patrono-nome").textContent = p.nome;

  // A arte do Patrono sorteado.
  const arte = cel("patrono-arte");
  arte.hidden = false;
  arte.alt = "Patrono: " + p.nome;
  arte.src = "patrono-" + p.id + ".png";
  arte.onerror = () => { arte.hidden = true; };

  const selo = cel("patrono-selo");
  selo.textContent = ROTULO_RARIDADE[p.raridade];
  selo.className = "patrono-selo raridade--" + p.raridade;

  cel("patrono-desc").textContent = p.desc;

  // Cor por raridade, para o resultado comunicar o que saiu.
  const cor = p.raridade === "lendario" ? "#e3b23c"
            : p.raridade === "raro" ? "#9ec4f0"
            : "#b9ae94";
  cel("patrono-resultado").style.color = cor;
  cel("patrono-resultado").hidden = false;

  cel("patrono-chance-obtida").textContent =
    `Chance desta tentativa: ${(p.chance * 100).toFixed(1)}%`;
}

function renderHistorico() {
  const box = cel("historico-lista");
  box.innerHTML = "";

  gacha.sorteados.forEach((p, i) => {
    const row = document.createElement("div");
    row.className = "historico-linha";
    row.innerHTML = `
      <span><img class="historico-linha__arte" src="patrono-${p.id}.png" alt="" loading="lazy">${p.nome}</span>
      <span class="historico-linha__nota">${ROTULO_RARIDADE[p.raridade]} · tentativa ${i + 1}</span>`;
    box.appendChild(row);
  });

  cel("patrono-historico").hidden = gacha.sorteados.length === 0;
}

/* ---------- 6. AÇÕES ---------- */

function refazerPatrono() {
  gacha.respostas = {};
  gacha.indice = 0;
  gacha.tentativas = 3;
  gacha.sorteados = [];

  cel("patrono-resultado").hidden = true;
  cel("patrono-historico").hidden = true;

  mostrarCena("chegada");
  cel("castelo-texto").textContent =
    "Você volta ao salão de entrada. A porta continua lá — e continua aberta.";
}

/* ---------- 7. INICIALIZAÇÃO ---------- */

document.addEventListener("DOMContentLoaded", () => {
  cel("btn-castelo").addEventListener("click", () => abrirCastelo(casaDoChapeu_()));
  cel("btn-entrar-sala").addEventListener("click", comecarPerguntas);
  cel("patrono-voltar").addEventListener("click", voltarPergunta);
  cel("btn-conjurar").addEventListener("click", conjurar);
  cel("btn-patrono-again").addEventListener("click", refazerPatrono);
  cel("btn-voltar-castelo").addEventListener("click", refazerPatrono);
  cel("btn-restart-tudo").addEventListener("click", () => {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("screen--active"));
    cel("screen-start").classList.add("screen--active");
    cel("btn-again").click();
    cel("screen-start").scrollIntoView({ block: "start", behavior: "smooth" });
  });
});

/* A casa vem do Chapéu, via tally() do app.js — com proteção caso
   esse arquivo não esteja disponível por algum motivo. */
function casaDoChapeu_() {
  if (typeof tally === "function") {
    try { return tally().ranked[0].id; } catch (e) { /* padrão abaixo */ }
  }
  return "gryffindor";
}
