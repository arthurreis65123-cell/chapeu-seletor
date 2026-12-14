/* ============================================================
   Chapéu Seletor — Música da Cerimônia da Varinha
   ------------------------------------------------------------
   A trilha toca SÓ na tela da Cerimônia da Varinha — a loja do
   Olivaras e a varinha entregue. No Chapéu (início, quiz e
   resultado) o site fica em silêncio.

   O áudio é opcional e começa pausado: navegadores bloqueiam som
   automático, e impor música a quem não pediu é ruim por outros
   motivos também. O botão só aparece quando o arquivo existe.

   COMO TROCAR A MÚSICA
   --------------------
   Suba outro arquivo com o nome `trilha.mp3` na raiz do
   repositório, por cima do atual. O Git guarda o antigo.

   Formatos aceitos, na ordem em que são procurados:
     trilha.mp3 → trilha.m4a → trilha.ogg → trilha.wav
   ============================================================ */

const TRILHA_CANDIDATOS = [
  "trilha.mp3",
  "trilha.m4a",
  "trilha.ogg",
  "trilha.wav"
];

/* Telas em que a trilha é permitida. A música começa ao entrar numa
   delas e para ao sair — nada toca durante o Chapéu. */
const TELAS_COM_MUSICA = ["screen-wand", "screen-wand-result"];

const musica = {
  audio: null,
  achou: false,
  volumeAlvo: 0.18,
  ligada: true          // preferência do usuário, sobrevive à navegação
};

/* ---------- 1. PROCURA O ARQUIVO ---------- */

function procurarTrilha(i = 0) {
  if (i >= TRILHA_CANDIDATOS.length) {
    musica.achou = false;
    return;
  }

  const url = TRILHA_CANDIDATOS[i];

  fetch(url, { method: "HEAD" })
    .then((r) => {
      // Um servidor pode devolver 200 com HTML de fallback; o tipo de
      // conteúdo separa um áudio real de uma página de erro.
      const tipo = r.headers.get("content-type") || "";
      if (r.ok && !tipo.includes("text/html")) {
        musica.achou = true;
        montarPlayer(url);
      } else {
        procurarTrilha(i + 1);
      }
    })
    .catch(() => procurarTrilha(i + 1));
}

/* ---------- 2. MONTA O BOTÃO ---------- */

function montarPlayer(url) {
  const box = document.getElementById("musica");
  if (!box) return;

  const audio = new Audio();
  audio.src = url;
  audio.loop = true;
  audio.volume = musica.volumeAlvo;
  audio.preload = "none";
  musica.audio = audio;

  const btn = document.getElementById("musica-btn");
  const icone = document.getElementById("musica-icone");
  const rotulo = document.getElementById("musica-rotulo");

  window.pintarMusica = function () {
    const tocando = !audio.paused;
    icone.textContent = tocando ? "❚❚" : "▶";
    rotulo.textContent = tocando ? "Pausar música" : "Tocar música";
    btn.setAttribute("aria-pressed", String(tocando));
    btn.classList.toggle("musica-btn--on", tocando);
  };

  btn.addEventListener("click", () => {
    musica.ligada = !musica.ligada;

    if (musica.ligada && telaAtualTemMusica()) {
      audio.play()
        .then(() => window.pintarMusica())
        .catch(() => { rotulo.textContent = "Não foi possível tocar"; });
    } else {
      audio.pause();
      window.pintarMusica();
    }
  });

  // Se o arquivo existir mas estiver corrompido, esconde o player.
  audio.addEventListener("error", () => { box.hidden = true; });

  sincronizarMusicaComTela();
}

/* ---------- 3. LIGA A MÚSICA À TELA ATUAL ---------- */

function telaAtualTemMusica() {
  return TELAS_COM_MUSICA.some((id) => {
    const el = document.getElementById(id);
    return el && el.classList.contains("screen--active");
  });
}

function sincronizarMusicaComTela() {
  const box = document.getElementById("musica");
  if (!box || !musica.achou) return;

  const permitida = telaAtualTemMusica();

  // O botão só existe na cerimônia — no Chapéu o site fica em silêncio.
  box.hidden = !permitida;

  if (!musica.audio) return;

  if (permitida && musica.ligada) {
    musica.audio.play().then(window.pintarMusica).catch(() => {});
  } else if (!permitida) {
    // Saiu da cerimônia: para a música onde está, sem zerar o tempo.
    musica.audio.pause();
  }

  if (window.pintarMusica) window.pintarMusica();
}

/* Chamado pelo cerimonia.js quando a tela da varinha entra. */
window.aoEntrarNaCerimonia = function () {
  sincronizarMusicaComTela();
};

/* ---------- 4. INICIALIZAÇÃO ---------- */

/* O app.js troca de tela pelo show(). Em vez de observar mudanças de
   classe — o que disparava o observador no meio da troca e atropelava
   a transição, deixando a tela da cerimônia sem .screen--active e
   fazendo o botão "não ir" — o musica.js apenas pergunta à tela, de
   tempos em tempos, se ela é uma das que tocam trilha. Simples, sem
   laço de eventos. */
document.addEventListener("DOMContentLoaded", () => {
  procurarTrilha();

  let telaAnterior = null;

  setInterval(() => {
    const atual = TELAS_COM_MUSICA.find((id) => {
      const el = document.getElementById(id);
      return el && el.classList.contains("screen--active");
    }) || null;

    if (atual !== telaAnterior) {
      telaAnterior = atual;
      sincronizarMusicaComTela();
    }
  }, 300);
});
