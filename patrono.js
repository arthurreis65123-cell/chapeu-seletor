/* ============================================================
   Chapeu Seletor - A Sala Precisa: o Patrono
   ------------------------------------------------------------
   Terceira camada do site. Depois da varinha, o usuario entra no
   castelo, responde tres perguntas sobre o que sustenta alguem
   num momento ruim, e conjura o Patrono.

   O sorteio e um gacha, mas nao e cego: cada resposta muda o peso
   das familias de Patronos. Quem responde "proteger" tem mais
   chance de Cervo e Lobo; quem responde "lembrar" tem mais chance
   de Lontra e Lebre. Os lendarios continuam raros para todos.

   Nada aqui inventa numeros: a probabilidade de cada Patrono sai
   do peso final dividido pela soma dos pesos, e e essa conta que
   aparece na tela.
   ============================================================ */

/* ---------- 1. OS PATRONOS ---------- */

const PATRONOS = [
  { id: "cervo",    nome: "Cervo",    raridade: "lendario", peso: 2,
    familia: "proteger", emoji: "🦌",
    desc: "O Patrono mais raro que existe, e o mais dificil de conjurar - exige uma lembranca feliz grande o bastante para apagar tudo o resto. Aparece grande, de galhada erguida, e caminha a frente de quem o chamou." },

  { id: "fenix",    nome: "Fenix",    raridade: "lendario", peso: 2,
    familia: "renascer", emoji: "🔥",
    desc: "Dizem que so aparece para quem ja perdeu algo e continuou andando. A luz do Patrono-Fenix queima fria e nao se apaga ate a ultima sombra sair do lugar." },

  { id: "lontra",   nome: "Lontra",   raridade: "raro", peso: 5,
    familia: "lembrar", emoji: "🦝",
    desc: "Agil e brincalhona, atravessa a escuridao sem medo e sem cerimonia. Costuma acompanhar quem se apoia em lembrancas simples - as pequenas, nao as grandes." },

  { id: "lobo",     nome: "Lobo",     raridade: "raro", peso: 5,
    familia: "proteger", emoji: "🐺",
    desc: "Nao anda sozinho: onde ha um Patrono-Lobo, ha sempre a sensacao de que vem outro atras. Fica entre voce e o que assusta, e nao recua para nenhum dos dois lados." },

  { id: "aguia",    nome: "Aguia",    raridade: "raro", peso: 5,
    familia: "lembrar", emoji: "🦅",
    desc: "Sobe alto e volta quando precisa. A aguia aparece para quem encontra forca em lembrar de um lugar, nao de uma pessoa - uma vista, uma casa, um ceu aberto." },

  { id: "urso",     nome: "Urso",     raridade: "raro", peso: 5,
    familia: "proteger", emoji: "🐻",
    desc: "Poucos conseguem conjurar um Patrono deste tamanho. O urso nao corre atras de nada: espera que chegue perto, e entao acaba." },

  { id: "tubarao",  nome: "Tubarao",  raridade: "raro", peso: 5,
    familia: "renascer", emoji: "🦈",
    desc: "Um Patrono que nada e nunca para de nadar. Aparece para quem encontrou a memoria feliz num momento de movimento - nao de repouso." },

  { id: "lebre",    nome: "Lebre",    raridade: "comum", peso: 14,
    familia: "lembrar", emoji: "🐇",
    desc: "Rapida, inquieta e mais dificil de acertar do que parece. Um Patrono que prefere cansar o inimigo a enfrenta-lo de frente." },

  { id: "garca",    nome: "Garca",    raridade: "comum", peso: 14,
    familia: "renascer", emoji: "🕊️",
    desc: "Fica parada na agua rasa, imovel, ate que nao haja mais nada a esperar. E o Patrono de quem aprendeu que paciencia tambem e defesa." },

  { id: "cavalo",   nome: "Cavalo",   raridade: "comum", peso: 14,
    familia: "proteger", emoji: "🐎",
    desc: "Grande, mudo e teimoso. Nao faz nada de bonito - apenas fica ali, entre voce e o que vem, e nao se move." },

  { id: "raposa",   nome: "Raposa",   raridade: "comum", peso: 14,
    familia: "lembrar", emoji: "🦊",
    desc: "Aparece de lado, olha por cima do ombro e desaparece rua abaixo. O Patrono de quem pensa rapido e prefere nao ser visto pensando." },

  { id: "coruja",   nome: "Coruja",   raridade: "comum", peso: 14,
    familia: "lembrar", emoji: "🦉",
    desc: "Voa baixo e em silencio, e sempre parece saber para onde vai. Costuma acompanhar quem se acalma lembrando de recados, cartas e gente que escreve de volta." }
];

/* ---------- 2. AS PERGUNTAS ---------- */

const PERGUNTAS_PATRONO = [
  {
    id: "sustenta",
    q: "Quando o medo chega de verdade, o que te sustenta?",
    options: [
      { t: "Uma pessoa que eu protegeria sem pensar duas vezes.", tag: "proteger" },
      { t: "Uma lembranca que ninguem pode tirar de mim.", tag: "lembrar" },
      { t: "A certeza de que ja passei por pior e continuei.", tag: "renascer" }
    ]
  },
  {
    id: "memoria",
    q: "Para conjurar um Patrono e preciso uma lembranca feliz. Qual e a sua?",
    options: [
      { t: "O dia em que alguem dependeu de mim e eu estava la.", tag: "proteger" },
      { t: "Uma tarde comum, com gente que eu amo, sem nada de especial.", tag: "lembrar" },
      { t: "O dia em que eu achei que nao ia conseguir e consegui.", tag: "renascer" }
    ]
  },
  {
    id: "escuro",
    q: "O que voce faz quando o dementador se aproxima?",
    options: [
      { t: "Fico na frente de quem esta comigo.", tag: "proteger" },
      { t: "Fecho os olhos e vou buscar a lembranca.", tag: "lembrar" },
      { t: "Aguento ate poder levantar de novo.", tag: "renascer" }
    ]
  }
];

/* ---------- 3. ESTADO ---------- */

const gacha = {
  respostas: {},
  indice: 0,
  tentativas: 3,
  sorteados: [],
  ultimo: null
};

/* ---------- 4. PESO POR FAMILIA ---------- */
/* A resposta vale um multiplicador, nao um ponto. Assim um Patrono
   raro nunca fica facil: ele so sai mais provavel dentro da propria
   faixa de raridade. */

function multiplicadores() {
  const m = { proteger: 1, lembrar: 1, renascer: 1 };

  Object.values(gacha.respostas).forEach((tag) => {
    if (m[tag] !== undefined) m[tag] += 0.6;
  });

  return m;
}

/* ---------- 5. AS PROBABILIDADES ---------- */

function calcularPesos() {
  const m = multiplicadores();

  const lista = PATRONOS.map((p) => ({
    ...p,
    pesoFinal: p.peso * (m[p.familia] || 1)
  }));

  const soma = lista.reduce((a, p) => a + p.pesoFinal, 0);

  return lista
    .map((p) => ({ ...p, chance: p.pesoFinal / soma }))
    .sort((a, b) => b.chance - a.chance);
}

/* ---------- 6. O SORTEIO ---------- */

function sortear() {
  const lista = calcularPesos();
  const soma = lista.reduce((a, p) => a + p.pesoFinal, 0);

  let r = Math.random() * soma;

  for (const p of lista) {
    r -= p.pesoFinal;
    if (r <= 0) return p;
  }

  return lista[lista.length - 1];   /* protecao contra erro de ponto flutuante */
}

/* ---------- 7. ROTULO DA RARIDADE ---------- */

const ROTULO_RARIDADE = {
  lendario: "Lendario",
  raro: "Raro",
  comum: "Comum"
};
