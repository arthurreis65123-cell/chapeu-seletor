/* ============================================================
   Chapéu Seletor — Trilha sonora em três faixas
   ------------------------------------------------------------
   Uma música para cada ambiente do site:

     Chapéu Seletor (início, quiz, resultado)  → trilha-chapeu.mp3
     Cerimônia da Varinha                      → trilha.mp3
     Sala Precisa (o Patrono)                  → trilha-castelo.mp3

   Cada faixa só toca nas suas telas. Ao trocar de ambiente, a música
   anterior para e a nova começa do ponto onde ficou.

   O áudio começa pausado: navegadores bloqueiam som automático, e
   impor música a quem não pediu é ruim por outros motivos também.

   COMO COLOCAR OU TROCAR AS MÚSICAS
   ---------------------------------
   Suba na raiz do repositório, junto do index.html:
     trilha-chapeu.mp3   → música do Chapéu
     trilha.mp3          → música da Cerimônia da Varinha
     trilha-castelo.mp3  → música da Sala Precisa
   Sobrescrever o arquivo pelo GitHub já basta; o Git guarda o antigo.

   Se uma faixa faltar, as outras continuam funcionando.

   Formatos aceitos por faixa, na ordem em que são procurados:
     .mp3 → .m4a → .ogg → .wav
   ============================================================ */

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
  },
  {
    id: "castelo",
    arquivos: ["trilha-castelo.mp3", "trilha-castelo.m4a",
               "trilha-castelo.ogg", "trilha-castelo.wav"],
    telas: ["screen-castelo"],
    volume: 0.17,
    audio: null,
    achou: false,
    ligada: true
  }
];

/* O usuário já interagiu com a página? O navegador só deixa tocar
   áudio depois de um gesto (clique, toque, tecla). Guardamos isso
   para não tentar tocar antes da hora e engolir o erro em silêncio. */
let houveGesto = false;

["click", "keydown", "touchstart"].forEach((ev) => {
  document.addEventListener(ev, () => { houveGesto = true; }, { once: false });
});

/* ---------- 1. ACHAR OS ARQUIVOS ---------- */

function procurarArquivo(faixa, i = 0) {
  if (i >= faixa.arquivos.length) {
    faixa.achou = false;
    atualizarBotoes();
    return;
  }

  const url = faixa.arquivos[i];

  fetch(url, { method: "HEAD" })
    .then((r) => {
      // O tipo de conteúdo separa um áudio real de uma página de erro
      // que o servidor devolva no lugar do arquivo.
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
  audio.preload = "auto";     // deixa pronto para trocar sem atraso
  faixa.audio = audio;

  audio.addEventListener("error", () => {
    faixa.achou = false;
    audio.pause();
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

/* ---------- 4. TOCAR E PARAR ---------- */

/* tocar() devolve true quando o áudio está de fato rodando. Se o
   navegador bloquear, devolve false em vez de falhar em silêncio. */
function tocar(faixa) {
  if (!faixa.audio) return Promise.resolve(false);
  if (!faixa.audio.paused) return Promise.resolve(true);

  return faixa.audio.play().then(() => true).catch(() => false);
}

/* ---------- 5. LIGAR A MÚSICA À TELA ---------- */

/* A troca de faixa precisa ser explícita: para TODAS as faixas que não
   são as da tela atual, e só então toca a pedida. Sem isso, a faixa
   anterior continua soando por cima da nova. */
function sincronizar() {
  const pedida = faixaDaTelaAtual();

  FAIXAS.forEach((f) => {
    if (!f.audio || f === pedida) return;
    if (!f.audio.paused) f.audio.pause();
  });

  if (!pedida || !pedida.audio) { atualizarBotoes(); return; }

  if (houveGesto && pedida.ligada) {
    tocar(pedida).then(atualizarBotoes);
  } else {
    atualizarBotoes();
  }
}

/* ---------- 6. O BOTÃO ---------- */
/* Um único botão, que se refere sempre à faixa da tela atual. */

function atualizarBotoes() {
  const box = document.getElementById("musica");
  if (!box) return;

  const faixa = faixaDaTelaAtual();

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
    // O clique é um gesto: a partir daqui o navegador sempre permite.
    houveGesto = true;
    tocar(faixa).then((ok) => {
      if (!ok) {
        const r = document.getElementById("musica-rotulo");
        if (r) r.textContent = "Não foi possível tocar";
      }
      atualizarBotoes();
    });
  } else {
    faixa.audio.pause();
    atualizarBotoes();
  }
}

/* ---------- 7. INICIALIZAÇÃO ---------- */

document.addEventListener("DOMContentLoaded", () => {
  FAIXAS.forEach((f) => procurarArquivo(f));

  const btn = document.getElementById("musica-btn");
  if (btn) btn.addEventListener("click", alternarMusica);

  /* O app troca de tela pelo show(). Em vez de observar mudanças de
     classe — o que disparava no meio da transição e atropelava a
     troca — perguntamos de tempos em tempos qual tela está ativa. */
  let anterior = null;

  setInterval(() => {
    const pedida = faixaDaTelaAtual();
    const chave = pedida ? pedida.id : null;

    if (chave !== anterior) {
      anterior = chave;
      sincronizar();
    }
  }, 250);
});
