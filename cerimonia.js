/* ============================================================
   Chapéu Seletor — controlador da Cerimônia da Varinha
   ------------------------------------------------------------
   Conversa a interface com as regras de varinha.js. Separado de
   app.js para manter as duas camadas legíveis: app.js cuida do
   Chapéu, este arquivo cuida da loja do Olivaras.

   O diálogo avança por clique, Enter, Espaço ou toque — nunca
   sozinho por tempo, para quem lê no próprio ritmo.
   ============================================================ */

const wandUI = {
  house: null,
  index: 0,
  answers: {},
  lines: [],
  lineIndex: 0
};

const wel = (id) => document.getElementById(id);

/* ---------- 1. ENTRADA ---------- */

function openWandCeremony(houseId) {
  wandUI.house = houseId;
  wandUI.index = 0;
  wandUI.answers = {};
  wandUI.lineIndex = 0;

  showWandScreen();

  wandUI.lines = buildOpening();
  wandUI.lineIndex = -1;
  renderWandSteps();
  advanceDialog();
}

function showWandScreen() {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("screen--active"));
  wel("screen-wand").classList.add("screen--active");
  wel("screen-wand").scrollIntoView({ block: "start", behavior: "smooth" });

  // Avisa a música que a loja abriu, se o musica.js estiver presente.
  if (typeof window.aoEntrarNaCerimonia === "function") {
    window.aoEntrarNaCerimonia();
  }
}

/* ---------- 2. DIÁLOGO ---------- */

function advanceDialog() {
  wandUI.lineIndex += 1;

  if (wandUI.lineIndex < wandUI.lines.length) {
    paintDialog(wandUI.lines[wandUI.lineIndex]);
    return;
  }

  hideDialogCont();
  if (wandUI.index < WAND_QUESTIONS.length) {
    renderWandQuestion();
  } else {
    deliverWand();
  }
}

function paintDialog(line) {
  const texto = wel("dialog-texto");
  const acao = wel("dialog-nota");

  texto.textContent = line.fala;
  acao.textContent = line.acao;

  texto.classList.remove("dialog__texto--fade");
  void texto.offsetWidth; // reinicia a animação
  texto.classList.add("dialog__texto--fade");

  wel("dialog-cont").hidden = false;
}

function hideDialogCont() {
  wel("dialog-cont").hidden = true;
}

/* ---------- 3. PERGUNTAS ---------- */

function renderWandQuestion() {
  const q = WAND_QUESTIONS[wandUI.index];
  const escolhido = wandUI.answers[q.id];

  wel("wand-question").textContent = q.q;

  const box = wel("wand-options");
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

    btn.addEventListener("click", () => answerWand(q.id, opt.tag));
    box.appendChild(btn);
  });

  wel("wand-back").disabled = wandUI.index === 0;
  renderWandSteps();
}

function answerWand(questionId, tag) {
  wandUI.answers[questionId] = tag;

  const reacao = REACOES[tag];
  if (reacao) {
    wandUI.lines.push(reacao);
  }

  wandUI.index += 1;
  hideDialogCont();
  advanceDialog();
}

function wandBack() {
  if (wandUI.index > 0) {
    wandUI.index -= 1;
    renderWandQuestion();
  }
}

/* ---------- 4. ENTREGA DA VARINHA ---------- */

function deliverWand() {
  const aceitou = wandUI.answers.limite !== "nao";
  const wand = chooseWand(wandUI.house, wandUI.answers);

  const finais = buildFinalLines(wand, aceitou);
  finais.forEach((l) => wandUI.lines.push(l));

  const h = HOUSES[wandUI.house];
  const cor = wand.house ? HOUSES[wand.house].hex : (h ? h.hex : "#e3b23c");

  const scr = wel("screen-wand-result");
  scr.style.color = cor;

  wel("wand-badge").textContent = aceitou
    ? "A varinha escolheu você"
    : "Sem leitura — escolha sua";
  wel("wand-name").textContent = wand.name;
  wel("wand-wood").textContent = wand.wood;
  wel("wand-core").textContent = wand.core;
  wel("wand-length").textContent = wand.length;
  wel("wand-desc").textContent = wand.desc;

  const recusou = wel("wand-refused");
  if (aceitou) {
    recusou.hidden = true;
  } else {
    recusou.hidden = false;
    recusou.textContent =
      "Você recusou a leitura. O Olivaras não insistiu — e escolheu a varinha do balcão sem perguntar mais nada.";
  }

  wel("wand-eyebrow").textContent = aceitou
    ? "A varinha decidiu"
    : "Você decidiu primeiro";

  // Histórico do diálogo, só as falas do Olivaras com a ação de cena.
  const log = wel("dialog-log-body");
  log.innerHTML = "";
  wandUI.lines.forEach((l) => {
    const div = document.createElement("div");
    div.className = "log-line";
    div.innerHTML =
      `<p class="log-line__texto">${l.fala}</p>
       <p class="log-line__acao">${l.acao}</p>`;
    log.appendChild(div);
  });

  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("screen--active"));
  scr.classList.add("screen--active");
  scr.scrollIntoView({ block: "start", behavior: "smooth" });

  if (typeof window.aoEntrarNaCerimonia === "function") {
    window.aoEntrarNaCerimonia();
  }
}

/* ---------- 5. MARCOS DE PROGRESSO ---------- */

function renderWandSteps() {
  const box = wel("wand-steps");
  box.innerHTML = "";
  WAND_QUESTIONS.forEach((_, i) => {
    const d = document.createElement("span");
    d.className = "wand-steps__dot";
    if (i < wandUI.index) d.classList.add("wand-steps__dot--done");
    if (i === wandUI.index) d.classList.add("wand-steps__dot--on");
    box.appendChild(d);
  });
}

/* ---------- 6. AÇÕES ---------- */

function wandAgain() {
  wandUI.index = 0;
  wandUI.answers = {};
  openWandCeremony(wandUI.house);
}

function restartFromHat() {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("screen--active"));
  wel("screen-start").classList.add("screen--active");
  wel("btn-again").click();
  wel("screen-start").scrollIntoView({ block: "start", behavior: "smooth" });
}

/* Descobre a casa escolhida pelo Chapéu. O tally() vem do app.js,
   mas este arquivo não depende de goToWand nem de nada exclusivo de
   lá: se o Chapéu não estiver disponível por algum motivo, cai numa
   casa padrão em vez de quebrar o clique. */
function casaDoChapeu() {
  if (typeof tally === "function") {
    try {
      return tally().ranked[0].id;
    } catch (e) { /* segue para o padrão */ }
  }
  return "gryffindor";
}

/* ---------- 7. INICIALIZAÇÃO ---------- */

document.addEventListener("DOMContentLoaded", () => {
  wel("btn-wand").addEventListener("click", () => openWandCeremony(casaDoChapeu()));
  wel("wand-back").addEventListener("click", wandBack);
  wel("btn-wand-again").addEventListener("click", wandAgain);
  wel("btn-restart-all").addEventListener("click", restartFromHat);

  // Clique no diálogo avança a fala — ou Enter/Espaço, para teclado.
  const dialog = document.querySelector(".dialog");
  dialog.addEventListener("click", () => {
    if (!wel("dialog-cont").hidden) advanceDialog();
  });
  dialog.setAttribute("tabindex", "0");
  dialog.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && !wel("dialog-cont").hidden) {
      e.preventDefault();
      advanceDialog();
    }
  });
});
