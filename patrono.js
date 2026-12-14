/* ============================================================
   Chapéu Seletor — A Sala Precisa: o Patrono
   ------------------------------------------------------------
   Terceira camada do site. Depois da varinha, o usuário entra no
   castelo, responde três perguntas sobre o que sustenta alguém
   num momento ruim, e conjura o Patrono.

   O sorteio é um gacha, mas não é cego: cada resposta muda o peso
   das famílias de Patronos. Quem responde "proteger" tem mais
   chance de Cervo e Lobo; quem responde "lembrar" tem mais chance
   de Lontra e Lebre. Os lendários continuam raros para todos.

   Nada aqui inventa números: a probabilidade de cada Patrono sai
   do peso final dividido pela soma dos pesos, e é essa conta que
   aparece na tela.
   ============================================================ */

/* ---------- 1. OS PATRONOS ---------- */

const PATRONOS = [
  { id: "cervo",    nome: "Cervo",    raridade: "lendario", peso: 2,
    familia: "proteger", emoji: "🦌",
    desc: "O Patrono mais raro que existe, e o mais difícil de conjurar — exige uma lembrança feliz grande o bastante para apagar tudo o resto. Aparece grande, de galhada erguida, e caminha à frente de quem o chamou." },

  { id: "fenix",    nome: "Fênix",    raridade: "lendario", peso: 2,
    familia: "renascer", emoji: "🔥",
    desc: "Dizem que só aparece para quem já perdeu algo e continuou andando. A luz do Patrono-Fênix queima fria e não se apaga até a última sombra sair do lugar." },

  { id: "lontra",   nome: "Lontra",   raridade: "raro", peso: 5,
    familia: "lembrar", emoji: "🦦",
    desc: "Ágil e brincalhona, atravessa a escuridão sem medo e sem cerimônia. Costuma acompanhar quem se apoia em lembranças simples — as pequenas, não as grandes." },

  { id: "lobo",     nome: "Lobo",     raridade: "raro", peso: 5,
    familia: "proteger", emoji: "🐺",
    desc: "Não anda sozinho: onde há um Patrono-Lobo, há sempre a sensação de que vem outro atrás. Fica entre você e o que assusta, e não recua para nenhum dos dois lados." },

  { id: "aguia",    nome: "Águia",    raridade: "raro", peso: 5,
    familia: "lembrar", emoji: "🦅",
    desc: "Sobe alto e volta quando precisa. A águia aparece para quem encontra força em lembrar de um lugar, não de uma pessoa — uma vista, uma casa, um céu aberto." },

  { id: "urso",     nome: "Urso",     raridade: "raro", peso: 5,
    familia: "proteger", emoji: "🐻",
    desc: "Poucos conseguem conjurar um Patrono deste tamanho. O urso não corre atrás de nada: espera que chegue perto, e então acaba." },

  { id: "tubarao",  nome: "Tubarão",  raridade: "raro", peso: 5,
    familia: "renascer", emoji: "🦈",
    desc: "Um Patrono que nada e nunca para de nadar. Aparece para quem encontrou a memória feliz num momento de movimento — não de repouso." },

  { id: "lebre",    nome: "Lebre",    raridade: "comum", peso: 14,
    familia: "lembrar", emoji: "🐇",
    desc: "Rápida, inquieta e mais difícil de acertar do que parece. Um Patrono que prefere cansar o inimigo a enfrentá-lo de frente." },

  { id: "garca",    nome: "Garça",    raridade: "comum", peso: 14,
    familia: "renascer", emoji: "🕊️",
    desc: "Fica parada na água rasa, imóvel, até que não haja mais nada a esperar. É o Patrono de quem aprendeu que paciência também é defesa." },

  { id: "cavalo",   nome: "Cavalo",   raridade: "comum", peso: 14,
    familia: "proteger", emoji: "🐎",
    desc: "Grande, mudo e teimoso. Não faz nada de bonito — apenas fica ali, entre você e o que vem, e não se move." },

  { id: "raposa",   nome: "Raposa",   raridade: "comum", peso: 14,
    familia: "lembrar", emoji: "🦊",
    desc: "Aparece de lado, olha por cima do ombro e desaparece rua abaixo. O Patrono de quem pensa rápido e prefere não ser visto pensando." },

  { id: "coruja",   nome: "Coruja",   raridade: "comum", peso: 14,
    familia: "lembrar", emoji: "🦉",
    desc: "Voa baixo e em silêncio, e sempre parece saber para onde vai. Costuma acompanhar quem se acalma lembrando de recados, cartas e gente que escreve de volta." }
];

/* ---------- 2. AS PERGUNTAS ---------- */

const PERGUNTAS_PATRONO = [
  {
    id: "sustenta",
    q: "Quando o medo chega de verdade, o que te sustenta?",
    options: [
      { t: "Uma pessoa que eu protegeria sem pensar duas vezes.", tag: "proteger" },
      { t: "Uma lembrança que ninguém pode tirar de mim.", tag: "lembrar" },
      { t: "A certeza de que já passei por pior e continuei.", tag: "renascer" }
    ]
  },
  {
    id: "memoria",
    q: "Para conjurar um Patrono é preciso uma lembrança feliz. Qual é a sua?",
    options: [
      { t: "O dia em que alguém dependeu de mim e eu estava lá.", tag: "proteger" },
      { t: "Uma tarde comum, com gente que eu amo, sem nada de especial.", tag: "lembrar" },
      { t: "O dia em que eu achei que não ia conseguir e consegui.", tag: "renascer" }
    ]
  },
  {
    id: "escuro",
    q: "O que você faz quando o dementador se aproxima?",
    options: [
      { t: "Fico na frente de quem está comigo.", tag: "proteger" },
      { t: "Fecho os olhos e vou buscar a lembrança.", tag: "lembrar" },
      { t: "Aguento até poder levantar de novo.", tag: "renascer" }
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

/* ---------- 4. PESO POR FAMÍLIA ---------- */
/* A resposta vale um multiplicador, não um ponto. Assim um Patrono
   raro nunca fica fácil: ele só sai mais provável dentro da própria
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

  return lista[lista.length - 1];   // proteção contra erro de ponto flutuante
}

/* ---------- 7. RÓTULO DA RARIDADE ---------- */

const ROTULO_RARIDADE = {
  lendario: "Lendário",
  raro: "Raro",
  comum: "Comum"
};
