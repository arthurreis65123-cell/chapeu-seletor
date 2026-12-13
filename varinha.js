/* ============================================================
   Chapéu Seletor — Camada 2: A Cerimônia da Varinha
   ------------------------------------------------------------
   Depois do resultado do Chapéu, o olivaras conversa com o
   usuário, escolhe (ou não) uma varinha e explica o porquê.

   Acessibilidade incluída:
   - `data-falas` guarda as frases do diálogo em texto puro, e
     fica visível no DOM, então leitores de tela e tradutores
     conseguem ler cada fala do olivaras.
   - `LIBRAS` descreve os sinais de cada fala em Libras
     (Língua Brasileira de Sinais), exibidos em um painel que
     pode ficar aberto junto do diálogo.
   - Todo o diálogo avança por clique, Enter, Espaço ou toque,
     nunca só por tempo — quem usa leitor de tela controla o ritmo.
   ============================================================ */

/* ---------- 1. AS VARINHAS ---------- */

const WANDS = {
  // --- Por casa e qualidade dominante ---
  "g-coragem": {
    id: "g-coragem",
    name: "Varinha de Grifinória",
    wood: "Carvalho",
    core: "Crinas de unicórnio",
    length: "11 polegadas",
    flex: "Rígida e leal",
    house: "gryffindor",
    motive: "coragem",
    glyph: "🦁",
    desc: "O carvalho é uma madeira de raiz funda: não dobra fácil, e quando racha, racha por dentro. Combinado com crina de unicórnio — o núcleo mais fiel que existe — dá uma varinha que não hesita. Ela é dada a quem já decidiu que vai tentar, mesmo sem garantia."
  },
  "g-camaradagem": {
    id: "g-camaradagem",
    name: "Varinha da Fraternidade",
    wood: "Freixo",
    core: "Crinas de unicórnio",
    length: "10 polegadas",
    flex: "Flexível",
    house: "gryffindor",
    motive: "camaradagem",
    glyph: "🦁",
    desc: "O freixo escolhe donos que não se deixam levar — mas abre exceção para quem muda de ideia em nome de um amigo. Esta varinha é mais flexível do que a maioria da casa, porque coragem em grupo quase nunca tem a mesma forma duas vezes."
  },
  "s-ambicao": {
    id: "s-ambicao",
    name: "Varinha de Sonserina",
    wood: "Teixo",
    core: "Tendão de dragão",
    length: "12,5 polegadas",
    flex: "Pouco flexível",
    house: "slytherin",
    motive: "ambição",
    glyph: "🐍",
    desc: "O teixo vive séculos e cresce perto de cemitérios — uma madeira que sabe esperar. Com tendão de dragão, o núcleo mais potente e mais difícil de domar, exige um dono que não se assuste com o poder que pediu. Ela não funciona para quem quer parecer forte; só para quem planeja ser."
  },
  "s-astucia": {
    id: "s-astucia",
    name: "Varinha da Astúcia",
    wood: "Ébano",
    core: "Tendão de dragão",
    length: "11,5 polegadas",
    flex: "Rígida",
    house: "slytherin",
    motive: "astúcia",
    glyph: "🐍",
    desc: "O ébano busca quem tem coragem de ser diferente, e costuma se ligar a donos que não contam tudo o que sabem. Não é uma varinha traiçoeira — é uma varinha discreta, que guarda o que lhe confiam e devolve exatamente o que foi pedido, nada mais."
  },
  "r-sabedoria": {
    id: "r-sabedoria",
    name: "Varinha de Corvinal",
    wood: "Nogueira",
    core: "Crinas de unicórnio",
    length: "10,75 polegadas",
    flex: "Rígida",
    house: "ravenclaw",
    motive: "sabedoria",
    glyph: "🦅",
    desc: "A nogueira favorece quem inova, e se recusa a repetir o mesmo feitiço do mesmo jeito só porque deu certo antes. Com crina de unicórnio, mantém a lealdade de um núcleo gentil — mas só se entrega a um dono que trate o conhecimento como trabalho, não como enfeite."
  },
  "r-engenho": {
    id: "r-engenho",
    name: "Varinha do Engenho",
    wood: "Cerejeira",
    core: "Fio de coração de dragão",
    length: "9,5 polegadas",
    flex: "Surpreendentemente flexível",
    house: "ravenclaw",
    motive: "engenho",
    glyph: "🦅",
    desc: "A cerejeira produz varinhas de poder estranho e às vezes inesperado, e se liga a quem tem um dom que ainda não entende por completo. Quando o dono para de tentar controlar tudo, ela se torna uma das mais precisas que existem."
  },
  "h-lealdade": {
    id: "h-lealdade",
    name: "Varinha de Lufa-Lufa",
    wood: "Faia",
    core: "Crinas de unicórnio",
    length: "11,25 polegadas",
    flex: "Flexível",
    house: "hufflepuff",
    motive: "lealdade",
    glyph: "🦡",
    desc: "A faia é a madeira de quem tem opiniões firmes e as defende sem levantar a voz. Seu dono costuma ser mais velho do que a idade diz. Esta varinha trabalha devagar e sem falhas — do mesmo jeito que as coisas importantes costumam ser feitas."
  },
  "h-dedicacao": {
    id: "h-dedicacao",
    name: "Varinha da Dedicação",
    wood: "Pereira",
    core: "Pelo de unicórnio",
    length: "10 polegadas",
    flex: "Flexível",
    house: "hufflepuff",
    motive: "dedicacao",
    glyph: "🦡",
    desc: "A pereira se doa com generosidade rara e exige de volta a mesma entrega. Trabalha melhor nas mãos de quem faz o que precisa ser feito mesmo quando ninguém está vendo — e devolve ao dono exatamente o esforço que recebeu."
  },

  // --- Varinhas neutras, usadas quando o usuário recusa o teste ---
  "n-neutra": {
    id: "n-neutra",
    name: "Varinha Cedida",
    wood: "Salgueiro",
    core: "Pelo de unicórnio",
    length: "10,5 polegadas",
    flex: "Levemente flexível",
    house: null,
    motive: null,
    glyph: "○",
    desc: "O salgueiro é uma madeira de cura e de donos inseguros, que escondem bem o próprio talento. O olivaras mantém algumas destas no balcão para quem prefere começar sem ser examinado. Ela não julga e não cobra — mas também não devolve nada além do que foi pedido."
  },
  "n-item": {
    id: "n-item",
    name: "Varinha Antiga",
    wood: "Cedro",
    core: "Núcleo não identificado",
    length: "9 polegadas",
    flex: "Quebrada no meio",
    house: null,
    motive: null,
    glyph: "○",
    desc: "O cedro busca donos de lealdade incomum — normalmente quem foi obrigado a ser forte cedo. Esta já chegou partida e o olivaras nunca conseguiu restaurá-la. Ele a mantém na vitrine, à vista, para que ninguém esqueça que uma varinha também se cansa."
  }
};

/* ---------- 2. AS PERGUNTAS DA CERIMÔNIA ---------- */

const WAND_QUESTIONS = [
  {
    id: "mote",
    q: "Antes de escolher, olivaras quer saber: o que te move por dentro?",
    options: [
      { t: "A vontade de arriscar, mesmo sabendo que dá errado.", tag: "coragem" },
      { t: "O desejo de chegar aonde ainda ninguém chegou.", tag: "ambicao" },
      { t: "A necessidade de entender as coisas até o fim.", tag: "sabedoria" },
      { t: "A vontade de ser útil a quem está perto de mim.", tag: "lealdade" }
    ]
  },
  {
    id: "mao",
    q: "Qual dessas mãos você estende quando alguém está em apuros?",
    options: [
      { t: "A mão fechada, que puxa o outro pra fora antes de pensar.", tag: "coragem" },
      { t: "A mão que planeja — eu salvo, mas escolho o momento.", tag: "astucia" },
      { t: "A mão que pergunta primeiro o que exatamente está errado.", tag: "engenho" },
      { t: "A mão que já está ali, sem que eu tenha sido chamado.", tag: "dedicacao" }
    ]
  },
  {
    id: "limite",
    q: "Uma varinha pode revelar seu dono. Você aceita que eu leia o que você faria nos piores dias?",
    options: [
      { t: "Aceito. Não tenho nada a esconder de quem vai me acompanhar.", tag: "sim" },
      { t: "Não aceito. Prefiro descobrir isso devagar, sozinho, com o tempo.", tag: "nao" },
      { t: "Aceito — se você me disser também o que eu deveria evitar.", tag: "sim" },
      { t: "Não hoje. Me dê uma varinha comum e deixemos a leitura pra depois.", tag: "nao" }
    ]
  }
];

/* ---------- 3. ESTADO DA CERIMÔNIA ---------- */

const wandState = {
  index: 0,
  answers: {}
};

/* ---------- 4. SELETOR DE VARINHA ---------- */

function chooseWand(charHouse, wandAnswers) {
  /* Regra 1: recusou a leitura — o olivaras não insiste.
     A varinha passa a depender de um único fator. */
  if (wandAnswers.limite === "nao") {
    return wandAnswers.mao === "dedicacao" || wandAnswers.mao === "engenho"
      ? WANDS["n-item"]
      : WANDS["n-neutra"];
  }

  const houseMap = {
    gryffindor: ["g-coragem", "g-camaradagem"],
    slytherin: ["s-ambicao", "s-astucia"],
    ravenclaw: ["r-sabedoria", "r-engenho"],
    hufflepuff: ["h-lealdade", "h-dedicacao"]
  };

  const motiveToKey = {
    coragem: "g-coragem", camaradagem: "g-camaradagem",
    ambicao: "s-ambicao", astucia: "s-astucia",
    sabedoria: "r-sabedoria", engenho: "r-engenho",
    lealdade: "h-lealdade", dedicacao: "h-dedicacao"
  };

  /* Regra 2: se o motivo declarado pertence à casa que o Chapéu
     escolheu, essa varinha é a principal — casamento perfeito. */
  const primary = motiveToKey[wandAnswers.mote];
  if (primary && WANDS[primary].house === charHouse) {
    return WANDS[primary];
  }

  /* Regra 3: motivo de outra casa, mas a segunda pergunta confirma
     um traço da casa do Chapéu — a varinha da casa vence. */
  const secondary = motiveToKey[wandAnswers.mao];
  if (secondary && WANDS[secondary].house === charHouse) {
    return WANDS[houseMap[charHouse][1]];
  }

  /* Regra 4: motivo e mão apontam para outra casa. Duas leituras
     possíveis — olivaras oferece a segunda varinha da casa, que é
     a mais neutra das duas, para não contrariar o declarado. */
  if (primary) return WANDS[houseMap[charHouse][1]];
  if (secondary) return WANDS[houseMap[charHouse][1]];

  return WANDS[houseMap[charHouse][0]];
}

/* ---------- 5. DIÁLOGO DO OLIVARAS ---------- */

function buildDialogue(wand, accepted) {
  const lines = [];

  if (!accepted) {
    lines.push({
      fala: "Então não. Respeito quem sabe dizer não — a maioria mente e diz que sim.",
      libras: "MÃO ABERTA À FRENTE, PALMA VIRADA PARA BAIXO, MOVIMENTO LATERAL NEGANDO — depois APONTAR PARA O PRÓPRIO PEITO, DEPOIS PARA O OUTRO, E MÃO ESPALMADA SOBRE O CORAÇÃO",
      nota: "O olivaras abaixa a varinha sem guardá-la, sinal de que a recusa não o ofendeu."
    });
    lines.push({
      fala: "Toda varinha é feita para ser sua. Se a minha leitura não te serve, esta aqui serve.",
      libras: "MÃOS JUNTAS SIMULANDO SEGURAR UM OBJETO, MOVIMENTO DE ENTREGA PARA FRENTE, CABEÇA INCLINADA",
      nota: "Ele empurra uma caixa sem etiqueta pelo balcão. Não pergunta mais nada."
    });
  } else if (wand.motive) {
    const traços = {
      coragem: "você já sabe o que vai fazer quando o medo chegar. Só ainda não sabe que sabe.",
      ambicao: "você quer chegar longe, e não pede licença por isso. Está certo.",
      astucia: "você guarda o que sabe até a hora de usar. Isso cansa, mas dá resultado.",
      sabedoria: "você pergunta até o fim, mesmo quando a resposta é desconfortável.",
      engenho: "você tem um dom que ainda não entendeu por completo — e é por isso que ele funciona tão bem.",
      lealdade: "você aparece. Na maioria das vezes, isso é tudo o que alguém precisa.",
      dedicacao: "você faz o que precisa ser feito, mesmo quando ninguém está olhando."
    };

    lines.push({
      fala: "Estendi a mão e tive uma ideia sobre você. Não é sempre que isso acontece.",
      libras: "MÃO DIREITA LEVANTADA, PALMA ABERTA, MOVIMENTO REPETIDO DE BAIXO PARA CIMA — sinal de pensamento que chega de repente",
      nota: "Ele olha para a mão fechada por um instante antes de falar de novo."
    });
    lines.push({
      fala: `Aqui está: ${wand.wood.toLowerCase()}, ${wand.core.toLowerCase()}, ${wand.length}. O que me diz é que ${traços[wand.motive]}`,
      libras: "INDICAR O OBJETO NA MÃO, DEPOIS APONTAR PARA O PRÓPRIO QUEIXO E DESLIZAR PARA O OUTRO — assinalando uma qualidade que pertence a quem ouve",
      nota: `Ele estende a ${wand.name.toLowerCase()}. Você sente um leve calor subindo pela madeira.`
    });
    lines.push({
      fala: "Sua vez. Encoste a mão nela — se ela concordar, o seu cabelo vai levantar um pouco. É normal.",
      libras: "MÃO ABERTA GIRANDO SOBRE O PRÓPRIO EIXO, MOVIMENTO DE ESPERA, EXPRESSÃO DE PACIÊNCIA",
      nota: "Você segura a varinha. Ela não se debate — fica quente, e depois neutra. Aceitou."
    });
  } else {
    lines.push({
      fala: "Você não quis que eu lesse nada. Tudo bem — nem toda varinha precisa de explicação.",
      libras: "MÃO FECHADA SOBRE O PEITO, DEPOIS MÃO ABERTA PARA O OUTRO — sinal de respeito pela decisão alheia",
      nota: "Ele escolhe a varinha pelo tato do fundo da caixa, de olhos no cliente e não no balcão."
    });
    lines.push({
      fala: "Leve esta. Longe das minhas perguntas, ela vai responder só ao que você pedir.",
      libras: "MÃOS SIMULANDO ENTREGA, CABEÇA LEVEMENTE INCLINADA PARA O LADO, OMBROS SOLTOS",
      nota: "A varinha sai do balcão sem cerimônia. Ele já está atendendo a próxima pessoa."
    });
  }

  lines.push({
    fala: "Sete galeões. Cuide dela — e ela vai cuidar de você.",
    libras: "MÃO DIREITA COM DEDOS ESTENDIDOS, MOVIMENTO CIRCULAR — sinal de dinheiro; depois MÃO FECHADA APERTANDO SOBRE O PEITO",
    nota: "Ele bate a tampa da caixa e volta ao trabalho, sem esperar resposta."
  });

  return lines;
}

/* ---------- 6. FALA EM LIBRAS ---------- */
/* Cada fala carrega no próprio elemento os atributos que permitem
   a leitura por leitor de tela e por ferramentas de tradução. */

function renderFala(line) {
  const div = document.createElement("div");
  div.className = "fala";
  // Estas duas linhas são o núcleo da acessibilidade em Libras:
  // o texto fica no DOM, legível, e a descrição do sinal acompanha.
  div.setAttribute("data-falas", line.fala);
  div.setAttribute("data-libras", line.libras);
  div.setAttribute("data-nota", line.nota);
  div.innerHTML = `
    <p class="fala__texto">${line.fala}</p>
    <p class="fala__nota">${line.nota}</p>
    <details class="fala__libras">
      <summary>Ver sinal em Libras</summary>
      <p>${line.libras}</p>
    </details>`;
  return div;
}
