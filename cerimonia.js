/* ============================================================
   Chapéu Seletor — controlador da Cerimônia da Varinha
   ------------------------------------------------------------
   Conversa a interface com as regras de varinha.js. Separado de
   app.js para manter as duas camadas legíveis: app.js cuida do
   Chapéu, este arquivo cuida do olivaras.

   Acessibilidade: cada fala do olivaras recebe no elemento que a
   exibe os atributos data-falas / data-libras / data-nota, em
   texto puro e legível, para leitores de tela e tradutores.
   ============================================================ */

const wandUI = {
  house: null,
  index: 0,
  answers: {},
  lines: [],
  lineIndex: 0,
  librasOn: false
};

const wel = (id) => document.getElementById(id);

/* ---------- 1. ENTRADA ---------- */

function openWandCeremony(houseId) {
  wandUI.house = houseId;
  wandUI.index = 0;
  wandUI.answers = {};
  wandUI.lines = [];
  wandUI.lineIndex = 0;

  // Abertura: o olivaras recebe o visitante antes das perguntas.
  showWandScreen();

  const abertura = {
    fala: "Não precisa dizer nada. Já sei por que você veio — todos vêm pelo mesmo motivo.",
    libras: "MÃO DIREITA ABERTA À FRENTE, PALMA PARA CIMA, MOVIMENTO SUAVE DE APROXIMAÇÃO — sinal de boas-vindas; depois APONTAR PARA O OUTRO E PARA SI",
    nota: "Ele fecha a fita métrica e finalmente olha para você. Os olhos são de quem já cansou de se surpreender, e não consegue mais."
  };

  wandUI.lines = [abertura];
  wandUI.lineIndex = -1;
  renderWandSteps();
  advanceDialog();
}

function showWandScreen() {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("screen--active"));
  wel("screen-wand").classList.add("screen--active");
  wel("screen-wand").scrollIntoView({ block: "start", behavior: "smooth" });
}

/* ---------- 2. DIÁLOGO ---------- */

function advanceDialog() {
  wandUI.lineIndex += 1;

  if (wandUI.lineIndex < wandUI.lines.length) {
    const line = wandUI.lines[wandUI.lineIndex];
    paintDialog(line);
    return;
  }

  // Acabaram as falas: hora de perguntar, ou de entregar a varinha.
  hideDialogCont();
  if (wandUI.index < WAND_QUESTIONS.length) {
    renderWandQuestion();
  } else {
    deliverWand();
  }
}

function paintDialog(line) {
  const texto = wel("dialog-texto");
  const nota = wel("dialog-nota");

  texto.textContent = line.fala;
  nota.textContent = line.nota;

  // Atributos legíveis por leitor de tela e tradutor automático.
  texto.setAttribute("data-falas", line.fala);
  texto.setAttribute("data-libras", line.libras);
  texto.setAttribute("data-nota", line.nota);

  texto.classList.remove("dialog__texto--fade");
  void texto.offsetWidth; // reinicia a animação
  texto.classList.add("dialog__texto--fade");

  if (wandUI.librasOn) {
    wel("libras-texto").textContent = line.libras;
    wel("libras-panel").hidden = false;
  }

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

  // Cada resposta provoca uma reação do olivaras antes da próxima pergunta.
  const reacoes = {
    coragem: "Coragem, então. É a qualidade mais fácil de fingir e a mais difícil de ter.",
    ambicao: "Ambição. Não se desculpe por isso — eu não vou.",
    sabedoria: "Entender até o fim. Você vai descobrir que isso dói mais do que parece.",
    lealdade: "Lealdade. É o traço que menos aparece nos livros e o que mais decide coisas.",
    astucia: "Astúcia. Quem te chamar de falsa vai precisar de você na semana seguinte.",
    engenho: "Engenho. Você tem um dom que ainda não entendeu — e é por isso que funciona.",
    dedicacao: "Dedicação. Ninguém aplaude esse traço. Ele sustenta todos os outros.",
    sim: "Então me deixe olhar. Não vai doer — mas você pode não gostar do que eu disser.",
    nao: "Não. Certo. Nem todo bruxo quer ser lido, e eu já aprendi a não insistir."
  };

  const linha = {
    fala: reacoes[tag] || "Certo.",
    libras: "CABEÇA INCLINADA PARA BAIXO EM ASSENTIMENTO, DEPOIS MÃO DIREITA LEVANTADA COM MOVIMENTO CIRCULAR CURTO — confirmando o que foi dito",
    nota: "Ele anota algo num papel que você não consegue ler de cabeça para baixo."
  };

  wandUI.lines.push(linha);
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

  // O diálogo final já existe em varinha.js; guardamos para o histórico.
  const finais = buildDialogue(wand, aceitou);
  wandUI.lines = wandUI.lines.concat(finais);

  const h = HOUSES[wandUI.house];
  const cor = wand.house ? HOUSES[wand.house].hex : (h ? h.hex : "#e3b23c");

  const scr = wel("screen-wand-result");
  scr.style.color = cor;

  wel("wand-badge").textContent = aceitou ? "A varinha escolheu você" : "Sem leitura — escolha sua";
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
      "Você recusou a leitura. O olivaras não insistiu — e escolheu a varinha sem perguntar mais nada.";
  }

  wel("wand-eyebrow").textContent = aceitou
    ? "A varinha decidiu"
    : "Você decidiu primeiro";

  // Histórico completo do diálogo, com Libras junto de cada fala.
  const log = wel("dialog-log-body");
  log.innerHTML = "";
  wandUI.lines.forEach((l) => {
    const div = document.createElement("div");
    div.className = "log-line";
    div.setAttribute("data-falas", l.fala);
    div.setAttribute("data-libras", l.libras);
    div.innerHTML =
      `<p class="log-line__texto">${l.fala}</p>
       <p class="log-line__libras">LIBRAS: ${l.libras}</p>`;
    log.appendChild(div);
  });

  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("screen--active"));
  scr.classList.add("screen--active");
  scr.scrollIntoView({ block: "start", behavior: "smooth" });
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

/* ---------- 6. LEGENDA EM LIBRAS ---------- */

function toggleLibras() {
  wandUI.librasOn = !wandUI.librasOn;
  const btn = wel("libras-toggle");
  const panel = wel("libras-panel");

  btn.classList.toggle("libras-toggle--on", wandUI.librasOn);
  btn.setAttribute("aria-pressed", String(wandUI.librasOn));
  panel.hidden = !wandUI.librasOn;

  if (wandUI.librasOn && wandUI.lineIndex >= 0 && wandUI.lines[wandUI.lineIndex]) {
    wel("libras-texto").textContent = wandUI.lines[wandUI.lineIndex].libras;
  }
}

/* ---------- 7. AÇÕES ---------- */

function wandAgain() {
  wandUI.index = 0;
  wandUI.answers = {};
  openWandCeremony(wandUI.house);
}

function restartFromHat() {
  // Volta para a tela inicial e zera o Chapéu junto.
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("screen--active"));
  wel("screen-start").classList.add("screen--active");
  wel("btn-again").click();
  wel("screen-start").scrollIntoView({ block: "start", behavior: "smooth" });
}

/* ---------- 8. INICIALIZAÇÃO ---------- */

document.addEventListener("DOMContentLoaded", () => {
  wel("btn-wand").addEventListener("click", goToWand);
  wel("wand-back").addEventListener("click", wandBack);
  wel("btn-wand-again").addEventListener("click", wandAgain);
  wel("btn-restart-all").addEventListener("click", restartFromHat);
  wel("libras-toggle").addEventListener("click", toggleLibras);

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
