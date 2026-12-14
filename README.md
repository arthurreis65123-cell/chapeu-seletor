# O Chapéu Seletor

Mini projeto de fã que descobre sua casa em Hogwarts e, em seguida, leva você à loja do
Sr. Olivaras para saber se alguma varinha é sua.

**No ar:** https://chapeu-seletor-self.vercel.app

---

## O que o projeto faz

São duas experiências em sequência, num site de página única.

### 1. O Chapéu Seletor

Seis perguntas sobre situações concretas — não sobre preferências declaradas. Cada opção
distribui pontos entre as quatro casas, com 3 pontos para a casa dona do traço e 1 de
transbordo para a casa vizinha. No fim, as pontuações viram percentuais e o resultado
mostra o brasão da casa, o fundo histórico, a citação do fundador e a ficha completa
(fundador, elemento, animal, cores, fantasma e localização da sala comunal).

As quatro casas:

| Casa | Virtude | Fundador | Elemento |
|---|---|---|---|
| Grifinória | Coragem | Godrico Gryffindor | Fogo |
| Sonserina | Ambição | Salazar Sonserina | Água |
| Corvinal | Curiosidade | Rowena Corvinal | Ar |
| Lufa-Lufa | Lealdade | Helga Lufa-Lufa | Terra |

### 2. A Cerimônia da Varinha

O Sr. Olivaras recebe você na loja do Beco Diagonal, mede seu braço e faz três perguntas —
dizendo que não são dele, são da madeira. O diálogo avança por clique, `Enter`, `Espaço` ou
toque, e cada fala vem acompanhada da ação de cena.

A terceira pergunta é a que importa: **você aceita que ele leia o que você faria nos piores
dias?** Se recusar, ele não insiste. A varinha passa a vir do balcão, sem leitura nenhuma, e
o resultado diz "Você decidiu primeiro" em vez de "A varinha decidiu". A recusa é um caminho
de verdade, não uma tela de erro.

Se aceitar, a varinha cruza a casa escolhida pelo Chapéu com o traço que você declarou:

- motivo batendo com a casa → a varinha principal daquela casa
- motivo de outra casa, mas a segunda resposta confirmando um traço seu → a segunda varinha
- motivo e mão apontando para outra casa → também a segunda, sem contrariar o que você declarou

São **oito varinhas** por casa e qualidade dominante, mais **duas neutras** para quem recusa
o teste. Cada uma tem madeira, núcleo, comprimento e um texto explicando por que existe.

---

## Como rodar

Não há dependências, build ou instalação. É HTML, CSS e JavaScript puros.

```bash
# clone e abra
git clone https://github.com/arthurreis65123-cell/chapeu-seletor.git
cd chapeu-seletor

# qualquer servidor estático serve
python3 -m http.server 8000
# depois abra http://localhost:8000
```

Abrir o `index.html` direto pelo navegador também funciona, mas aí o player de música
não consegue testar a existência dos arquivos de áudio.

---

## Estrutura dos arquivos

```
index.html        as cinco telas do site
styles.css        estilos do Chapéu (início, quiz, resultado)
varinha.css       estilos da Cerimônia da Varinha
app.js            lógica do Chapéu: perguntas, contagem e resultado
varinha.js        as dez varinhas, o diálogo do Olivaras e a escolha
cerimonia.js      controla o fluxo da loja: fala a fala
musica.js         player das duas trilhas sonoras
casa-*.png        os quatro brasões das casas
favicon*          ícone da aba e do celular
trilha.mp3        música da Cerimônia da Varinha
trilha-chapeu.mp3 música do Chapéu
```

---

## Trilha sonora

Duas músicas independentes, uma para cada metade do site:

| Metade | Telas | Arquivo |
|---|---|---|
| Chapéu Seletor | início, quiz, resultado | `trilha-chapeu.mp3` |
| Cerimônia da Varinha | loja, varinha entregue | `trilha.mp3` |

Cada faixa só toca nas suas telas e para ao sair, retomando do mesmo ponto se você voltar.
O botão é único e sempre se refere à música da tela atual.

O áudio **começa pausado** — navegadores bloqueiam som automático, e impor música a quem não
pediu é ruim por outros motivos também. Cada botão só aparece quando o arquivo existe: se
uma das faixas faltar, a outra continua funcionando.

Para trocar uma música, suba outro arquivo com o mesmo nome por cima. Formatos aceitos, na
ordem em que são procurados: `.mp3`, `.m4a`, `.ogg`, `.wav`.

---

## Publicação

O site publica sozinho. A Vercel está ligada à branch `main` deste repositório: todo push
dispara um novo deploy em cerca de trinta segundos.

Para publicar do zero, arraste a pasta em [vercel.com/new](https://vercel.com/new) — como
não há `package.json`, a Vercel detecta site estático e não roda build nenhum.

---

## Notas

- Sem cadastro, sem coleta de dados, sem armazenamento: tudo acontece no navegador.
- O quiz tem atalhos de teclado — `1` a `4` escolhem a opção, `Enter` avança e `Backspace` volta.
- O layout colapsa para uma coluna abaixo de 560 px.
- As trilhas são obras protegidas da Warner Bros. Este é um projeto de fã, sem fins
  comerciais. Para uso público amplo, o mais seguro é trocar por faixas de licença livre.
- Hogwarts, as casas e os personagens são criação de J. K. Rowling. Este projeto não tem
  vínculo com a autora nem com a Warner Bros.
