/* ============================================================
   Chapéu Seletor — A Cerimônia da Varinha
   ------------------------------------------------------------
   Depois do resultado do Chapéu, o Olivaras conduz o diálogo na
   loja dele, no Beco Diagonal: mede o braço, escolhe caixas,
   comenta o que vê — e decide se alguma varinha é do usuário.

   A varinha escolhe o bruxo, não o contrário. Por isso é possível
   sair da loja com uma varinha cedida, sem leitura nenhuma.
   ============================================================ */

/* ---------- 1. AS VARINHAS ---------- */

const WANDS = {
  "g-coragem": {
    id: "g-coragem",
    name: "Varinha de Grifinória",
    wood: "Carvalho",
    core: "Crinas de unicórnio",
    length: "11 polegadas",
    flex: "Rígida e leal",
    house: "gryffindor",
    motive: "coragem",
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
    motive: "ambicao",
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
    motive: "astucia",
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
    desc: "A pereira se doa com generosidade rara e exige de volta a mesma entrega. Trabalha melhor nas mãos de quem faz o que precisa ser feito mesmo quando ninguém está vendo — e devolve ao dono exatamente o esforço que recebeu."
  },

  /* --- Varinhas do balcão, para quem recusa a leitura --- */
  "n-neutra": {
    id: "n-neutra",
    name: "Varinha Cedida",
    wood: "Salgueiro",
    core: "Pelo de unicórnio",
    length: "10,5 polegadas",
    flex: "Levemente flexível",
    house: null,
    motive: null,
    desc: "O salgueiro é uma madeira de cura e de donos que escondem bem o próprio talento. O Olivaras mantém algumas destas no balcão para quem prefere começar sem ser examinado. Ela não julga e não cobra — mas também não devolve nada além do que foi pedido."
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
    desc: "O cedro busca donos de lealdade incomum — normalmente quem foi obrigado a ser forte cedo. Esta já chegou partida e o Olivaras nunca conseguiu restaurá-la. Ele a mantém na vitrine, à vista, para que ninguém esqueça que uma varinha também se cansa."
  }
};

/* ---------- 2. AS PERGUNTAS DA CERIMÔNIA ---------- */

const WAND_QUESTIONS = [
  {
    id: "mote",
    q: "O que te move por dentro? Pense antes de responder — a varinha vai ouvir de qualquer jeito.",
    options: [
      { t: "A vontade de arriscar, mesmo sabendo que dá errado.", tag: "coragem" },
      { t: "O desejo de chegar aonde ainda ninguém chegou.", tag: "ambicao" },
      { t: "A necessidade de entender as coisas até o fim.", tag: "sabedoria" },
      { t: "A vontade de ser útil a quem está perto de mim.", tag: "lealdade" }
    ]
  },
  {
    id: "mao",
    q: "Quando alguém está em apuros, qual mão você estende?",
    options: [
      { t: "A mão fechada, que puxa o outro pra fora antes de pensar.", tag: "coragem" },
      { t: "A mão que planeja — eu salvo, mas escolho o momento.", tag: "astucia" },
      { t: "A mão que pergunta primeiro o que exatamente está errado.", tag: "engenho" },
      { t: "A mão que já está ali, sem que eu tenha sido chamado.", tag: "dedicacao" }
    ]
  },
  {
    id: "limite",
    q: "A varinha pode revelar seu dono. Você aceita que eu leia o que você faria nos piores dias?",
    options: [
      { t: "Aceito. Não tenho nada a esconder de quem vai me acompanhar.", tag: "sim" },
      { t: "Não aceito. Prefiro descobrir isso devagar, sozinho, com o tempo.", tag: "nao" },
      { t: "Aceito — se você me disser também o que eu deveria evitar.", tag: "sim" },
      { t: "Não hoje. Me dê uma varinha comum e deixemos a leitura pra depois.", tag: "nao" }
    ]
  }
];

/* ---------- 3. O DIÁLOGO DO OLIVARAS ---------- */

function buildOpening() {
  return [
    {
      fala: "Boa tarde. Não precisa dizer nada — já sei por que você veio. Todos vêm pelo mesmo motivo.",
      acao: "Um velho magro, de olhos claros e palidez cansada, fecha a fita métrica na sua frente. Ele não sorri, mas também não parece desagradável. Parece ocupado, e você é a interrupção de sempre."
    },
    {
      fala: "Braço esquerdo, por favor. Estendido. Assim.",
      acao: "Ele mede do ombro à ponta do dedo médio sem pedir licença e anota o número num papel sem olhar para você."
    },
    {
      fala: "Hm. Sim. Sempre achei que você fosse um caso de madeira mais longa.",
      acao: "Uma dúzia de caixas estreitas se empilha atrás do balcão, sozinhas, sem que ele tenha esticado a mão para nenhuma delas."
    },
    {
      fala: "Vamos às perguntas. Não são minhas — são da madeira. Eu só traduzo.",
      acao: "Ele empurra a fita métrica para o lado e finalmente levanta os olhos para você. É a primeira vez que ele olha de verdade."
    }
  ];
}

/* Reações do Olivaras a cada resposta, uma fala por vez. */
const REACOES = {
  coragem: {
    fala: "Coragem, então. É a qualidade mais fácil de fingir e a mais difícil de ter. Vamos ver.",
    acao: "Ele abre a primeira caixa sem pressa, olha o conteúdo e a fecha de novo."
  },
  ambicao: {
    fala: "Ambição. Não se desculpe por isso — eu não vou. É o que enche esta loja de gente interessante.",
    acao: "Alguma coisa cai no chão lá no fundo do balcão. Ele não se vira para ver."
  },
  sabedoria: {
    fala: "Entender até o fim. Você vai descobrir que isso dói mais do que parece. A madeira gosta, no entanto.",
    acao: "Ele tira uma caixa alta da prateleira de cima e a apoia no balcão."
  },
  lealdade: {
    fala: "Lealdade. É o traço que menos aparece nos livros e o que mais decide coisas. Boa resposta.",
    acao: "Ele assente devagar, como se tivesse confirmado algo que já sabia."
  },
  astucia: {
    fala: "Astúcia. Quem te chamar de falsa vai precisar de você na semana seguinte — sempre é assim.",
    acao: "Ele olha para você de lado, com o que poderia ser aprovação."
  },
  engenho: {
    fala: "Engenho. Você tem um dom que ainda não entendeu — e é exatamente por isso que ele funciona.",
    acao: "Um dos papéis do balcão levanta sozinho e volta a cair. Ele finge que não viu."
  },
  dedicacao: {
    fala: "Dedicação. Ninguém aplaude esse traço; ele sustenta todos os outros. É uma resposta rara por aqui.",
    acao: "Ele para por um segundo, antes de continuar medindo."
  },
  sim: {
    fala: "Então me deixe olhar. Não vai doer — mas você pode não gostar do que eu disser.",
    acao: "Ele se inclina um pouco sobre o balcão e examina você por um tempo mais longo do que seria educado."
  },
  nao: {
    fala: "Não. Certo. Nem todo bruxo quer ser lido, e eu já aprendi a não insistir. Guarde essa vontade.",
    acao: "Ele recolhe uma caixa pela metade e a devolve à prateleira. Há muitas outras atrás."
  }
};

/* ---------- 4. A ESCOLHA DA VARINHA ---------- */

function chooseWand(charHouse, wandAnswers) {
  /* Recusou a leitura: o Olivaras não insiste. A varinha vem do
     balcão, sem nenhuma leitura por trás. */
  if (wandAnswers.limite === "nao") {
    return (wandAnswers.mao === "dedicacao" || wandAnswers.mao === "engenho")
      ? WANDS["n-item"]
      : WANDS["n-neutra"];
  }

  const porCasa = {
    gryffindor: ["g-coragem", "g-camaradagem"],
    slytherin: ["s-ambicao", "s-astucia"],
    ravenclaw: ["r-sabedoria", "r-engenho"],
    hufflepuff: ["h-lealdade", "h-dedicacao"]
  };

  const porMotivo = {
    coragem: "g-coragem",
    camaradagem: "g-camaradagem",
    ambicao: "s-ambicao",
    astucia: "s-astucia",
    sabedoria: "r-sabedoria",
    engenho: "r-engenho",
    lealdade: "h-lealdade",
    dedicacao: "h-dedicacao"
  };

  const principal = porMotivo[wandAnswers.mote];
  const secundaria = porMotivo[wandAnswers.mao];

  // Motivo declarado bate com a casa do Chapéu: casamento perfeito.
  if (principal && WANDS[principal].house === charHouse) {
    return WANDS[principal];
  }

  // A segunda resposta confirma um traço da casa do Chapéu.
  if (secundaria && WANDS[secundaria].house === charHouse) {
    return WANDS[porCasa[charHouse][1]];
  }

  // Motivo e mão apontam para outra casa: o Olivaras oferece a
  // segunda varinha da casa, a mais neutra das duas, sem contrariar
  // o que o usuário declarou.
  if (principal || secundaria) {
    return WANDS[porCasa[charHouse][1]];
  }

  return WANDS[porCasa[charHouse][0]];
}

/* ---------- 5. AS FALAS FINAIS ---------- */

function buildFinalLines(wand, aceitou) {
  const linhas = [];

  if (!aceitou) {
    linhas.push({
      fala: "Você não quis que eu olhasse. Muito bem — uma varinha não precisa de biografia para funcionar.",
      acao: "Ele devolve as caixas à prateleira sem ordem nenhuma e escolhe uma do fundo do balcão, pelo tato."
    });
    linhas.push({
      fala: "Salgueiro, pelo de unicórnio. Dez polegadas e meia. É mansa, e não faz perguntas.",
      acao: "Ele estende a varinha sem cerimônia. Não parece desapontado — parece aliviado por terminar mais rápido."
    });
  } else if (wand.motive) {
    const oQueDiz = {
      coragem: "você já sabe o que vai fazer quando o medo chegar. Só ainda não sabe que sabe.",
      ambicao: "você quer chegar longe e não pede licença por isso. Está certo.",
      astucia: "você guarda o que sabe até a hora de usar. Isso cansa, mas dá resultado.",
      sabedoria: "você pergunta até o fim, mesmo quando a resposta é desconfortável.",
      engenho: "você tem um dom que ainda não entendeu por completo — e por isso ele funciona tão bem.",
      lealdade: "você aparece. Na maioria das vezes, isso é tudo o que alguém precisa.",
      dedicacao: "você faz o que precisa ser feito mesmo quando ninguém está olhando."
    };

    linhas.push({
      fala: "Curioso. Não é sempre que isso acontece.",
      acao: "Ele para de repente, com uma caixa aberta na mão, e olha para você como se tivesse errado a conta."
    });
    linhas.push({
      fala: `Experimente esta. ${wand.wood}, ${wand.core.toLowerCase()}, ${wand.length}.`,
      acao: `Ele empurra a caixa pelo balcão. É a ${wand.name.toLowerCase()}, embora ele ainda não tenha dito o nome.`
    });
    linhas.push({
      fala: "O que ela me diz é que " + oQueDiz[wand.motive],
      acao: "Você segura a varinha. Um calor sobe pela madeira, chega à sua mão, e para. Não houve clarão — houve concordância."
    });
    linhas.push({
      fala: "Ah. Sim. Eu devia ter sabido desde a fita métrica.",
      acao: "Ele quase sorri, o que aparentemente é um evento raro nesta loja."
    });
  } else {
    linhas.push({
      fala: "Você não quis que eu lesse nada. Tudo bem — nem toda varinha precisa de explicação.",
      acao: "Ele escolhe a varinha pelo tato do fundo da caixa, de olhos no cliente e não no balcão."
    });
    linhas.push({
      fala: "Leve esta. Longe das minhas perguntas, ela vai responder só ao que você pedir.",
      acao: "A varinha sai do balcão sem cerimônia. Ele já está atendendo a próxima pessoa."
    });
  }

  linhas.push({
    fala: "Sete galeões. Cuide dela — e ela vai cuidar de você.",
    acao: "Ele bate a tampa da caixa e volta ao trabalho, sem esperar resposta."
  });

  return linhas;
}
