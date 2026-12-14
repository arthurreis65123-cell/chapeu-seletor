/* ============================================================
   Chapéu Seletor — lógica do app
   Mini projeto de fã. Sem dependências, um arquivo só.
   ============================================================ */

/* ---------- 1. AS CASAS ---------- */

const HOUSES = {
  gryffindor: {
    id: "gryffindor",
    name: "Grifinória",
    color: "var(--gryffindor)",
    hex: "#ae0001",
    glyph: "🦁",
    tagline: "Onde mora a coragem destemida.",
    founder: "Godrico Gryffindor",
    element: "Fogo",
    animal: "Leão",
    colors: "Escarlate e dourado",
    ghost: "Nick Quase Sem Cabeça",
    room: "Torre da Grifinória, sétimo andar",
    desc: "A Grifinória reúne quem prefere o risco justo à segurança confortável. Não é a casa de quem nunca tem medo — é a casa de quem age apesar dele. Os alunos valorizam a ousadia, a lealdade aos seus e a disposição de ficar de pé quando seria mais fácil sentar.",
    quote: "Você pode encontrar coragem no coração de alguém, mesmo quando tudo parece perdido.",
    cite: "Godrico Gryffindor"
  },
  slytherin: {
    id: "slytherin",
    name: "Sonserina",
    color: "var(--slytherin)",
    hex: "#1a7a4c",
    glyph: "🐍",
    tagline: "A ambição é uma forma de inteligência.",
    founder: "Salazar Sonserina",
    element: "Água",
    animal: "Serpente",
    colors: "Verde e prata",
    ghost: "Barão Sangrento",
    room: "Masmorras, sob o lago",
    desc: "A Sonserina abriga quem pensa três jogadas à frente. Astúcia, determinação e uma capacidade rara de traçar um caminho — e percorrê-lo — são as marcas da casa. Sonserinos raramente pedem desculpas por querer vencer; eles preferem planejar até que vencer deixe de ser sorte.",
    quote: "Não há nada de errado em ser ambicioso — desde que você saiba o que fazer com isso.",
    cite: "Salazar Sonserina"
  },
  ravenclaw: {
    id: "ravenclaw",
    name: "Corvinal",
    color: "var(--ravenclaw)",
    hex: "#0e4c92",
    glyph: "🦅",
    tagline: "A curiosidade abre todas as portas.",
    founder: "Rowena Corvinal",
    element: "Ar",
    animal: "Águia",
    colors: "Azul e bronze",
    ghost: "Dama Cinzenta",
    room: "Torre da Corvinal, ala oeste",
    desc: "A Corvinal é a casa de quem precisa entender antes de aceitar. Valoriza a inteligência, mas sobretudo o tipo de inteligência que faz perguntas incômodas, admite não saber e volta a estudar. Aqui, uma boa pergunta vale tanto quanto uma boa resposta — às vezes mais.",
    quote: "A mente sem limites é o maior tesouro do homem.",
    cite: "Rowena Corvinal"
  },
  hufflepuff: {
    id: "hufflepuff",
    name: "Lufa-Lufa",
    color: "var(--hufflepuff)",
    hex: "#d9a520",
    glyph: "🦡",
    tagline: "Lealdade, trabalho e um lugar para todos.",
    founder: "Helga Lufa-Lufa",
    element: "Terra",
    animal: "Texugo",
    colors: "Amarelo e preto",
    ghost: "Frade Gordo",
    room: "Perto das cozinhas, subsolo",
    desc: "A Lufa-Lufa leva todos — e não apenas os que já chegam brilhando. Valoriza a lealdade, a paciência e a ética do trabalho bem feito, sem plateia. É a casa que costuma ganhar menos manchetes e mais campeonatos internos, porque seus alunos aparecem quando é preciso, não quando é vantajoso.",
    quote: "Você é um ser humano, e isso já é a coisa mais importante que existe.",
    cite: "Helga Lufa-Lufa"
  }
};

const HOUSE_ORDER = ["gryffindor", "slytherin", "ravenclaw", "hufflepuff"];

/* ---------- 2. AS PERGUNTAS ---------- */
/* Cada opção distribui pontos entre as casas. */

const QUESTIONS = [
  {
    q: "Você está atravessando o corredor do terceiro andar quando ouve um barulho atrás de uma porta trancada. O que faz?",
    options: [
      { t: "Tento abrir. Se está trancada, é porque tem alguma coisa que vale a pena ver.", s: { gryffindor: 3, slytherin: 1 } },
      { t: "Anoto o horário, volto mais tarde com a informação de quem passa ali.", s: { ravenclaw: 3, slytherin: 1 } },
      { t: "Vou buscar alguém para ver isso comigo. Não é coisa para fazer sozinho.", s: { hufflepuff: 3, gryffindor: 1 } },
      { t: "Descubro quem trancou aquela porta e por quê, antes de encostar a mão nela.", s: { slytherin: 3, ravenclaw: 1 } }
    ]
  },
  {
    q: "Sua equipe está perdendo o jogo por dez pontos e faltam cinco minutos. Você preferiria:",
    options: [
      { t: "Arriscar a jogada difícil. Se der certo, viramos o jogo; se não, pelo menos tentamos.", s: { gryffindor: 3, slytherin: 1 } },
      { t: "Explorar a fraqueza que ninguém notou ainda. Vitória é vitória.", s: { slytherin: 3, ravenclaw: 1 } },
      { t: "Manter o time organizado e confiar no plano. Desespero só piora tudo.", s: { ravenclaw: 3, hufflepuff: 1 } },
      { t: "Levantar o ânimo de quem está abatido. Perdendo ou não, ninguém sai do time.", s: { hufflepuff: 3, gryffindor: 1 } }
    ]
  },
  {
    q: "Qual dessas coisas você mais gostaria de saber sobre uma pessoa que acabou de conhecer?",
    options: [
      { t: "Pelo que ela já arriscou em nome de alguém.", s: { gryffindor: 3 } },
      { t: "Onde ela quer chegar — e o que está disposta a fazer para isso.", s: { slytherin: 3 } },
      { t: "Sobre o que ela pensa quando ninguém está pedindo opinião.", s: { ravenclaw: 3 } },
      { t: "Se ela pode ser contada nos dias ruins, não só nos bons.", s: { hufflepuff: 3 } }
    ]
  },
  {
    q: "Aparece uma fechadura nova no corredor do sétimo andar, e uma missão muito acima do seu nível. Sua primeira reação:",
    options: [
      { t: "Descubro o que tem dentro. Missão é missão.", s: { gryffindor: 3, ravenclaw: 1 } },
      { t: "Descubro quem está por trás disso antes de virar peça no tabuleiro de alguém.", s: { slytherin: 3 } },
      { t: "Descubro como a fechadura funciona — o resto vem depois.", s: { ravenclaw: 3 } },
      { t: "Pergunto quem mais está indo. Se for sozinho, deixo pra lá.", s: { hufflepuff: 3 } }
    ]
  },
  {
    q: "Você tem uma tarde livre em Hogwarts. Ela vai embora com:",
    options: [
      { t: "Treino de quadribol até escurecer.", s: { gryffindor: 3 } },
      { t: "Um plano que comecei a montar há duas semanas.", s: { slytherin: 3 } },
      { t: "Um livro que já reli três vezes, e ainda anotações novas.", s: { ravenclaw: 3 } },
      { t: "Uma conversa longa com um amigo que está com problema.", s: { hufflepuff: 3 } }
    ]
  },
  {
    q: "E se o chapéu perguntasse qual casa você pediria?",
    options: [
      { t: "Grifinória — quero ser lembrado pela coragem.", s: { gryffindor: 3 } },
      { t: "Sonserina — quero chegar onde os outros não chegam.", s: { slytherin: 3 } },
      { t: "Corvinal — quero entender o mundo antes de mudá-lo.", s: { ravenclaw: 3 } },
      { t: "Lufa-Lufa — quero pessoas por perto, e poder ser útil a elas.", s: { hufflepuff: 3 } }
    ]
  }
];

/* ---------- 3. ESTADO ---------- */

const state = {
  index: 0,
  answers: new Array(QUESTIONS.length).fill(null)
};

/* ---------- 4. ELEMENTOS ---------- */

const el = (id) => document.getElementById(id);

const screens = {
  start:  el("screen-start"),
  quiz:   el("screen-quiz"),
  result: el("screen-result"),
  wand:       el("screen-wand"),
  wandResult: el("screen-wand-result")
};

/* ---------- 5. NAVEGAÇÃO ENTRE TELAS ---------- */

function show(name) {
  Object.values(screens).forEach((s) => s.classList.remove("screen--active"));
  screens[name].classList.add("screen--active");
  screens[name].scrollIntoView({ block: "start", behavior: "smooth" });
}

/* ---------- 6. TELA INICIAL ---------- */

function buildPreview() {
  const wrap = el("houses-preview");
  wrap.innerHTML = "";
  HOUSE_ORDER.forEach((id) => {
    const h = HOUSES[id];
    const div = document.createElement("div");
    div.className = "hp";
    div.style.setProperty("--hc", h.hex);
    div.innerHTML = `<span class="hp__glyph">${h.glyph}</span><span class="hp__name">${h.name}</span>`;
    wrap.appendChild(div);
  });
}

/* ---------- 7. RENDER DA PERGUNTA ---------- */

function renderQuestion() {
  const q = QUESTIONS[state.index];
  const current = state.answers[state.index];

  el("question-text").textContent = q.q;
  el("q-index").textContent = state.index + 1;
  el("q-total").textContent = QUESTIONS.length;

  const pct = (state.index / QUESTIONS.length) * 100;
  el("progress-fill").style.width = `${pct}%`;
  el("progressbar").setAttribute("aria-valuenow", String(Math.round(pct)));

  const box = el("options");
  box.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(current === i));
    if (current === i) btn.classList.add("option--selected");

    btn.innerHTML = `<span class="option__mark">${String.fromCharCode(65 + i)}</span><span>${opt.t}</span>`;

    btn.addEventListener("click", () => select(i));
    box.appendChild(btn);
  });

  el("btn-back").disabled = state.index === 0;
  el("btn-next").disabled = current === null;
  el("btn-next").textContent = state.index === QUESTIONS.length - 1 ? "Ver resultado" : "Próxima";
}

function select(i) {
  state.answers[state.index] = i;
  renderQuestion();
}

function next() {
  if (state.answers[state.index] === null) return;
  if (state.index < QUESTIONS.length - 1) {
    state.index += 1;
    renderQuestion();
  } else {
    finish();
  }
}

function back() {
  if (state.index > 0) {
    state.index -= 1;
    renderQuestion();
  }
}

/* ---------- 8. APURACAO DOS VOTOS ---------- */

function tally() {
  const scores = { gryffindor: 0, slytherin: 0, ravenclaw: 0, hufflepuff: 0 };

  state.answers.forEach((choice, qi) => {
    if (choice === null) return;
    const pts = QUESTIONS[qi].options[choice].s;
    for (const house in pts) scores[house] += pts[house];
  });

  const total = Object.values(scores).reduce((a, b) => a + b, 0) || 1;

  // Ranking: maior pontuacao, empate resolvido pela ordem canonica das casas.
  const ranked = HOUSE_ORDER
    .map((id) => ({
      id,
      points: scores[id],
      pct: Math.round((scores[id] / total) * 100)
    }))
    .sort((a, b) => b.points - a.points || HOUSE_ORDER.indexOf(a.id) - HOUSE_ORDER.indexOf(b.id));

  return { scores, ranked, total };
}

/* ---------- 9. TELA DE RESULTADO ---------- */

function finish() {
  const { ranked } = tally();
  const winnerId = ranked[0].id;
  const h = HOUSES[winnerId];

  screens.result.style.color = h.hex;

  el("result-eyebrow").textContent = "O chapéu pensou muito…";

  // Brasão da casa escolhida, se o arquivo existir no repositório.
  const brasao = el("result-brasao");
  if (brasao) {
    brasao.hidden = false;
    brasao.alt = `Brasão da ${h.name}`;
    brasao.src = `casa-${winnerId}.png`;
    brasao.onerror = () => { brasao.hidden = true; };
  }

  el("result-house").textContent = h.name;
  el("result-tagline").textContent = h.tagline;

  el("result-quote").innerHTML =
    `“${h.quote}”<cite>${h.cite}</cite>`;

  el("result-desc").textContent = h.desc;
  el("result-founder").textContent = h.founder;
  el("result-element").textContent = h.element;
  el("result-animal").textContent = h.animal;
  el("result-colors").textContent = h.colors;
  el("result-ghost").textContent = h.ghost;
  el("result-room").textContent = h.room;

  // Barras, ordenadas da maior para a menor.
  const bars = el("score-bars");
  bars.innerHTML = "";
  const maxPts = Math.max(...ranked.map((r) => r.points), 1);

  ranked.forEach((r, i) => {
    const hs = HOUSES[r.id];
    const row = document.createElement("div");
    row.className = "bar" + (i === 0 ? " bar--winner" : "");
    row.innerHTML = `
      <div class="bar__top">
        <span class="bar__name">${hs.glyph} ${hs.name}</span>
        <span class="bar__pct">${r.pct}%</span>
      </div>
      <div class="bar__track">
        <div class="bar__fill" style="--bc:${hs.hex}"></div>
      </div>`;
    bars.appendChild(row);

    // Anima a largura no proximo frame, para a transicao acontecer.
    requestAnimationFrame(() => {
      row.querySelector(".bar__fill").style.width = `${(r.points / maxPts) * 100}%`;
    });
  });

  show("result");
}

/* ---------- 9b. A CERIMÔNIA DA VARINHA ---------- */

/* A casa escolhida pelo Chapéu é passada para a cerimônia. */
function currentHouse() {
  return tally().ranked[0].id;
}

/* ---------- 10. AÇÕES DO RESULTADO ---------- */

function restart() {
  state.index = 0;
  state.answers.fill(null);
  el("toast").textContent = "";
  el("toast").classList.remove("toast--on");
  renderQuestion();
  show("quiz");
}

function copyResult() {
  const { ranked } = tally();
  const winner = HOUSES[ranked[0].id];
  const lines = ranked.map((r) => `${HOUSES[r.id].name}: ${r.pct}%`).join(" · ");
  const text = `O Chapéu Seletor me colocou na ${winner.name}! ${lines}`;

  const toast = el("toast");
  const done = () => {
    toast.textContent = "Resultado copiado.";
    toast.classList.add("toast--on");
    setTimeout(() => toast.classList.remove("toast--on"), 2200);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => {
      toast.textContent = "Não foi possível copiar — selecione o texto à mão.";
      toast.classList.add("toast--on");
    });
  } else {
    toast.textContent = "Seu navegador não permite copiar automaticamente.";
    toast.classList.add("toast--on");
  }
}

/* ---------- 11. INICIALIZAÇÃO ---------- */

function init() {
  el("year").textContent = new Date().getFullYear();
  buildPreview();
  renderQuestion();

  el("btn-start").addEventListener("click", () => show("quiz"));
  el("btn-next").addEventListener("click", next);
  el("btn-back").addEventListener("click", back);
  el("btn-again").addEventListener("click", restart);
  el("btn-copy").addEventListener("click", copyResult);

  // Atalhos de teclado: 1-4 escolhem, Enter avanca, Backspace volta.
  document.addEventListener("keydown", (e) => {
    if (!screens.quiz.classList.contains("screen--active")) return;
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 4) {
      select(n - 1);
    } else if (e.key === "Enter") {
      next();
    } else if (e.key === "Backspace") {
      e.preventDefault();
      back();
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
