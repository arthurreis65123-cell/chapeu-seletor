/* ============================================================
   Chapéu Seletor — Música de fundo
   ------------------------------------------------------------
   A trilha sonora toca de fundo, baixinho, e é opcional: só começa
   quando o usuário aperta o botão de play. Navegadores bloqueiam
   áudio automático, e forçar som em quem não pediu é ruim por
   outros motivos também.

   COMO COLOCAR SUA MÚSICA AQUI
   ----------------------------
   1. Renomeie o arquivo para `trilha.mp3`.
   2. Suba ele na raiz do repositório, junto do index.html.
   3. Pronto — este player encontra o arquivo sozinho.

   Formatos aceitos, na ordem em que são procurados:
     trilha.mp3 → trilha.m4a → trilha.ogg → trilha.wav
   Se o arquivo não existir, o botão simplesmente não aparece.
   ============================================================ */

const TRILHA_CANDIDATOS = [
  "trilha.mp3",
  "trilha.m4a",
  "trilha.ogg",
  "trilha.wav",
  "Hedwigs-Theme.mp3",
  "harry-potter.mp3"
];

const musica = {
  audio: null,
  achou: false,
  tentando: false
};

/* ---------- 1. PROCURA O ARQUIVO ---------- */

let musicaUrl = null;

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
        musicaUrl = url;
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

  box.hidden = false;

  const audio = new Audio();
  audio.src = url;
  audio.loop = true;
  audio.volume = 0.18;      // fundo discreto, não trilha de cinema
  audio.preload = "none";
  musica.audio = audio;

  const btn = document.getElementById("musica-btn");
  const icone = document.getElementById("musica-icone");
  const rotulo = document.getElementById("musica-rotulo");

  function pintarTocando(tocando) {
    icone.textContent = tocando ? "❚❚" : "▶";
    rotulo.textContent = tocando ? "Pausar música" : "Tocar música";
    btn.setAttribute("aria-pressed", String(tocando));
    btn.classList.toggle("musica-btn--on", tocando);
  }

  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play()
        .then(() => pintarTocando(true))
        .catch(() => { rotulo.textContent = "Não foi possível tocar"; });
    } else {
      audio.pause();
      pintarTocando(false);
    }
  });

  // Se o arquivo existir mas estiver corrompido, esconde o player.
  audio.addEventListener("error", () => { box.hidden = true; });

  pintarTocando(false);
}

/* ---------- 3. INICIALIZAÇÃO ---------- */

document.addEventListener("DOMContentLoaded", procurarTrilha);
