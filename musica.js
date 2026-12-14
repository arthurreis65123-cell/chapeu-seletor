/* ============================================================
   Chapéu Seletor — Trilha sonora em duas faixas
   ------------------------------------------------------------
   Duas músicas diferentes, uma para cada metade do site:

     Chapéu Seletor  (início, quiz, resultado)  → trilha-chapeu.mp3
     Cerimônia da Varinha (loja e varinha)      → trilha.mp3

   Cada faixa só toca nas suas telas. Ao trocar de metade, a música
   da outra para onde está — voltar depois retoma do mesmo ponto.

   O áudio é opcional e começa pausado: navegadores bloqueiam som
   automático, e impor música a quem não pediu é ruim por outros
   motivos também. Cada botão só aparece quando o arquivo existe.

   COMO COLOCAR OU TROCAR AS MÚSICAS
   ---------------------------------
   Suba na raiz do repositório, junto do index.html:
     trilha-chapeu.mp3  → música do Chapéu
     trilha.mp3         → música da Cerimônia da Varinha
   Sobrescrever o arquivo pelo GitHub já basta; o Git guarda o antigo.

   Formatos aceitos por faixa, na ordem em que são procurados:
     .mp3 → .m4a → .ogg → .wav
   ============================================================ */

/* Cada faixa: o nome-base dos arquivos e as telas em que ela toca.
   As duas são independentes — se uma faltar, a outra funciona. */
const FAIXAS = [
  {
    id: "chapeu",
    arquivos: ["trilha-chapeu.mp3", "trilha-chapeu.m4a",
               "trilha-chapeu.ogg", "trilha-chapeu.wav"],
    telas: ["screen-start", "screen-quiz", "screen-result"],
    volume: 0.16,
    audio: null,
    achou: false,
    ligada: true
  },
  {
    id: "varinha",
    arquivos: ["trilha.mp3", "trilha.m4a", "trilha.ogg", "trilha.wav"],
    telas: ["screen-wand", "screen-wand-result"],
    volume: 0.18,
    audio: null,
    achou: false,
    ligada: true
  }
];

/* ---------- 1. ACHAR OS ARQUIVOS ---------- */

/* Testa os nomes em sequência. O tipo de conteúdo separa um áudio
   real de uma página de erro que o servidor devolva no lugar. */
function procurarArquivo(faixa, i = 0) {
  if (i >= faixa.arquivos.length) {
    faixa.achou = false;
    atualizarBotoes();
    return;
  }

  const url = faixa.arquivos[i];

  fetch(url, { method: "HEAD" })
    .then((r) => {
      const tipo = r.headers.get("content-type") || "";
      if (r.ok && !tipo.includes("text/html")) {
        faixa.achou = true;
        montarAudio(faixa, url);
      } else {
        procurarArquivo(faixa, i + 1);
      }
    })
    .catch(() => procurarArquivo(faixa, i + 1));
}

/* ---------- 2. PREPARAR O ÁUDIO DE CADA FAIXA ---------- */

function montarAudio(faixa, url) {
  const audio = new Audio();
  audio.src = url;
  audio.loop = true;
  audio.volume = faixa.volume;
  audio.preload = "none";     // só baixa quando alguém aperta play
  faixa.audio = audio;

  audio.addEventListener("error", () => {
    faixa.achou = false;
    if (faixa.audio) faixa.audio.pause();
    atualizarBotoes();
  });

  sincronizar();
}

/* ---------- 3. QUAL FAIXA A TELA PEDE ---------- */

function faixaDaTelaAtual() {
  return FAIXAS.find((f) =>
    f.telas.some((id) => {
      const el = document.getElementById(id);
      return el && el.classList.contains("screen--active");
    })
  ) || null;
}

/* ---------- 4. LIGAR A MÚSICA À TELA ---------- */

function sincronizar() {
  const pedida = faixaDaTelaAtual();

  FAIXAS.forEach((f) => {
    if (!f.audio) return;

    if (f === pedida && f.ligada) {
      // É a faixa desta tela e o usuário quer som: toca.
      f.audio.play().catch(() => {});
    } else if (!f.audio.paused) {
      // Não é a faixa desta tela (ou está desligada): para sem zerar,
      // para retomar do mesmo ponto se o usuário voltar.
      f.audio.pause();
    }
  });

  atualizarBotoes();
}

/* ---------- 5. O BOTÃO ---------- */
/* Um único botão, que se refere sempre à faixa da tela atual. Assim
   não há dois controles na tela ao mesmo tempo. */

function atualizarBotoes() {
  const box = document.getElementById("musica");
  if (!box) return;

  const faixa = faixaDaTelaAtual();

  // Sem faixa para esta tela, ou sem arquivo: o botão não aparece.
  if (!faixa || !faixa.achou || !faixa.audio) {
    box.hidden = true;
    return;
  }

  box.hidden = false;

  const btn = document.getElementById("musica-btn");
  const icone = document.getElementById("musica-icone");
  const rotulo = document.getElementById("musica-rotulo");
  const tocando = !faixa.audio.paused;

  icone.textContent = tocando ? "❚❚" : "▶";
  rotulo.textContent = tocando ? "Pausar música" : "Tocar música";
  btn.setAttribute("aria-pressed", String(tocando));
  btn.classList.toggle("musica-btn--on", tocando);
}

function alternarMusica() {
  const faixa = faixaDaTelaAtual();
  if (!faixa || !faixa.audio) return;

  faixa.ligada = !faixa.ligada;

  if (faixa.ligada) {
    faixa.audio.play()
      .then(atualizarBotoes)
      .catch(() => {
        const r = document.getElementById("musica-rotulo");
        if (r) r.textContent = "Não foi possível tocar";
      });
  } else {
    faixa.audio.pause();
    atualizarBotoes();
  }
}

/* ---------- 6. INICIALIZAÇÃO ---------- */

document.addEventListener("DOMContentLoaded", () => {
  FAIXAS.forEach((f) => procurarArquivo(f));

  const btn = document.getElementById("musica-btn");
  if (btn) btn.addEventListener("click", alternarMusica);

  /* O app troca de tela pelo show(). Em vez de observar mudanças de
     classe — o que disparava no meio da transição e atropelava a
     troca — perguntamos de tempos em tempos qual tela está ativa,
     e só agimos quando isso muda de verdade. */
  let anterior = null;

  setInterval(() => {
    const pedida = faixaDaTelaAtual();
    const chave = pedida ? pedida.id : null;

    if (chave !== anterior) {
      anterior = chave;
      sincronizar();
    }
  }, 300);
});
