/* ============================================================
   Chapéu Seletor — A Sala Precisa: os Patronos
   ------------------------------------------------------------
   Dezesseis Patronos, os que aparecem nos livros e nos filmes,
   mais os que combinam com o tom da história.

   O sorteio é um gacha, mas não é cego: cada resposta soma 0.6 ao
   multiplicador da família que ela indica —

     proteger  → a lembrança é uma pessoa que você defende
     lembrar   → a lembrança é um lugar, um dia, uma coisa simples
     renascer  → a lembrança é ter atravessado algo e continuado

   Os lendários (Cervo, Fênix, Grifo) têm peso 1 e continuam raros
   mesmo para quem responde tudo na família deles. As probabilidades
   que aparecem na tela saem daqui — peso final sobre a soma —, sem
   nenhum número decorativo.
   ============================================================ */

/* raridade: lendario (peso 1) · raro (peso 4) · comum (peso 11)
   arte: o arquivo da imagem no repositório */
const PATRONOS = [
  /* ---------- LENDÁRIOS ---------- */
  { id: "cervo", nome: "Cervo", raridade: "lendario", peso: 1,
    familia: "proteger", emoji: "🦌",
    arte: "14_Patrono_Cervo.jpg",
    desc: "O Patrono mais raro que existe, e o mais difícil de conjurar — exige uma lembrança feliz grande o bastante para apagar tudo o resto. Aparece de galhada erguida e caminha à frente de quem o chamou." },

  { id: "fenix", nome: "Fênix", raridade: "lendario", peso: 1,
    familia: "renascer", emoji: "🔥",
    arte: "15_Patrono_Fenix.jpg",
    desc: "Só aparece para quem já perdeu algo e continuou andando. A luz do Patrono-Fênix queima fria e não se apaga até a última sombra sair do lugar." },

  { id: "grifo", nome: "Grifo", raridade: "lendario", peso: 1,
    familia: "proteger", emoji: "🦅",
    arte: "16_Patrono_Grifo.jpg",
    desc: "Metade águia, metade leão — um Patrono que quase ninguém consegue sustentar por mais de alguns segundos. Exige de quem o conjura a mesma coisa que exige a criatura: que não recue." },

  /* ---------- RAROS ---------- */
  { id: "lontra", nome: "Lontra", raridade: "raro", peso: 4,
    familia: "lembrar", emoji: "🦦",
    arte: "11_Patrono_Lontra.jpg",
    desc: "Ágil e brincalhona, atravessa a escuridão sem medo e sem cerimônia. Costuma acompanhar quem se apoia em lembranças simples — as pequenas, não as grandes." },

  { id: "lobo", nome: "Lobo", raridade: "raro", peso: 4,
    familia: "proteger", emoji: "🐺",
    arte: "09_Patrono_Lobo.jpg",
    desc: "Não anda sozinho: onde há um Patrono-Lobo, há sempre a sensação de que vem outro atrás. Fica entre você e o que assusta, e não recua para nenhum dos dois lados." },

  { id: "urso", nome: "Urso", raridade: "raro", peso: 4,
    familia: "proteger", emoji: "🐻",
    arte: "10_Patrono_Urso.jpg",
    desc: "Poucos conseguem conjurar um Patrono deste tamanho. O urso não corre atrás de nada: espera que chegue perto, e então acaba." },

  { id: "tubarao", nome: "Tubarão", raridade: "raro", peso: 4,
    familia: "renascer", emoji: "🦈",
    arte: "13_Patrono_Tubarao.jpg",
    desc: "Um Patrono que nada e nunca para de nadar. Aparece para quem encontrou a memória feliz num momento de movimento — não de repouso." },

  { id: "cavalo", nome: "Cavalo", raridade: "raro", peso: 4,
    familia: "proteger", emoji: "🐎",
    arte: "01_Patrono_Cavalo.jpg",
    desc: "Grande, mudo e teimoso. Não faz nada de bonito — apenas fica ali, entre você e o que vem, e não se move." },

  { id: "cachorro", nome: "Cachorro", raridade: "raro", peso: 4,
    familia: "lembrar", emoji: "🐕",
    arte: "05_Patrono_Cachorro.jpg",
    desc: "O Patrono mais fácil de conjurar sem querer, porque a lembrança que o chama costuma ser doméstica. Fica perto, olha para trás com frequência, e não larga o passo de quem segue." },

  /* ---------- COMUNS ---------- */
  { id: "gato", nome: "Gato", raridade: "comum", peso: 11,
    familia: "renascer", emoji: "🐈",
    arte: "06_Patrono_Gato.jpg",
    desc: "Não aparece quando chamado e some quando você se acostuma. Um Patrono que ensina a mesma coisa que a paciência: estar presente não é o mesmo que estar disponível." },

  { id: "lebre", nome: "Lebre", raridade: "comum", peso: 11,
    familia: "lembrar", emoji: "🐇",
    arte: "02_Patrono_Lebre.jpg",
    desc: "Rápida, inquieta e mais difícil de acertar do que parece. Um Patrono que prefere cansar o inimigo a enfrentá-lo de frente." },

  { id: "raposa", nome: "Raposa", raridade: "comum", peso: 11,
    familia: "lembrar", emoji: "🦊",
    arte: "03_Patrono_Raposa.jpg",
    desc: "Aparece de lado, olha por cima do ombro e desaparece rua abaixo. O Patrono de quem pensa rápido e prefere não ser visto pensando." },

  { id: "garca", nome: "Garça", raridade: "comum", peso: 11,
    familia: "renascer", emoji: "🕊️",
    arte: "08_Patrono_Garca.jpg",
    desc: "Fica parada na água rasa, imóvel, até que não haja mais nada a esperar. É o Patrono de quem aprendeu que paciência também é defesa." },

  { id: "coruja", nome: "Coruja", raridade: "comum", peso: 11,
    familia: "lembrar", emoji: "🦉",
    arte: "04_Patrono_Coruja.jpg",
    desc: "Voa baixo e em silêncio, e sempre parece saber para onde vai. Costuma acompanhar quem se acalma lembrando de recados, cartas e gente que escreve de volta." },

  { id: "aguia", nome: "Águia", raridade: "comum", peso: 11,
    familia: "lembrar", emoji: "🦅",
    arte: "12_Patrono_Aguia.jpg",
    desc: "Sobe alto e volta quando precisa. A águia aparece para quem encontra força em lembrar de um lugar, não de uma pessoa — uma vista, uma casa, um céu aberto." },

  { id: "rato", nome: "Rato", raridade: "comum", peso: 11,
    familia: "renascer", emoji: "🐀",
    arte: "07_Patrono_Rato.jpg",
    desc: "Pequeno, teimoso e impossível de ignorar depois que aparece. O Patrono de quem encontrou a alegria onde ninguém procurava — e não pede desculpas por isso." }
];

/* ---------- AS PERGUNTAS ---------- */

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

/* ---------- ESTADO ---------- */

const gacha = {
  respostas: {},
  indice: 0,
  tentativas: 3,
  sorteados: [],
  ultimo: null
};

/* ---------- PESO POR FAMÍLIA ---------- */

function multiplicadores() {
  const m = { proteger: 1, lembrar: 1, renascer: 1 };

  Object.values(gacha.respostas).forEach((tag) => {
    if (m[tag] !== undefined) m[tag] += 0.6;
  });

  return m;
}

/* ---------- AS PROBABILIDADES ---------- */

function calcularPesos() {
  const m = multiplicadores();

  const lista = PATRONOS.map((p) => ({
    ...p,
    pesoFinal: p.peso * (m[p.familia] || 1)
  }));

  const soma = lista.reduce((a, p) => a + p.pesoFinal, 0);

  return lista
    .map((p) => ({ ...p, chance: p.pesoFinal / soma }))
    .sort((a, b) => b.pesoFinal - a.pesoFinal);
}

/* ---------- O SORTEIO ---------- */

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

/* ---------- RÓTULO DA RARIDADE ---------- */

const ROTULO_RARIDADE = {
  lendario: "Lendário",
  raro: "Raro",
  comum: "Comum"
};
