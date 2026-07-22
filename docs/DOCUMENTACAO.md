# BLEND — Site oficial · Documentação do projeto

Este documento explica **tudo** o que existe neste projeto: como os arquivos
estão organizados, o que cada um faz, e o passo a passo para as alterações
mais comuns (trocar música, cor, vídeo, logo, telefone etc.).

Ele foi escrito para que você — ou qualquer pessoa, inclusive uma conversa
futura com o Claude — consiga entender o site inteiro sem precisar reler
todo o código do zero.

---

## 1. Visão geral

O site da BLEND (Flavian Alves feat. Rafael Almeida) é um site de apresentação
("landing page") de uma dupla musical, com:

- Um herói (seção inicial) com imagem de fundo animada e efeito de parallax;
- Seção "Sobre" contando a história da dupla (com modal expandido);
- Seção "Músicas" com um single em destaque (capa, vinil giratório, modal de
  detalhes da faixa);
- Seção "Galeria" com papéis de parede para download;
- Seção "Vídeos" com a playlist oficial do YouTube incorporada;
- Rodapé com contato (telefone/e-mail) e redes sociais;
- Um **player de música completo e fixo** na parte de baixo da tela, com
  fila de reprodução, controle de volume, painel de plataformas de
  streaming e gestos de arrastar (fechar/minimizar) no celular.

Tudo isso é **um site estático** — ou seja, não tem nenhum servidor/backend.
É só HTML + CSS + JavaScript "puro" (sem frameworks como React/Vue), o que
significa que você pode hospedá-lo em qualquer lugar que sirva arquivos
estáticos (GitHub Pages, Netlify, Vercel, etc.).

---

## 2. Estrutura de pastas

```
blend-site/
├── index.html              → A página em si (estrutura/conteúdo)
├── css/
│   └── styles.css          → TODO o visual do site (cores, layout, animações)
├── js/
│   └── script.js           → TODO o comportamento interativo do site
├── assets/
│   ├── images/              → Fotos, logos, capas e o favicon usados no site
│   ├── audio/               → Os arquivos .mp3 das músicas
│   └── docs/                → PDFs das letras das músicas (botão "Baixar letra")
└── docs/
    └── DOCUMENTACAO.md       → Este arquivo
```

Antes, todo esse código (HTML + CSS + JavaScript + as imagens e a fonte,
todas "coladas" dentro do JavaScript em formato base64) vivia em um único
arquivo `blend.html` gigante. Agora cada tipo de arquivo tem seu próprio
lugar, e as imagens/fonte viraram arquivos de verdade dentro de `assets/`.
Isso deixa o projeto muito mais fácil de organizar no GitHub, de editar e
de entender.

---

## 3. Como o HTML, CSS e JS se conectam

O `index.html` tem, perto do topo, esta linha:

```html
<link rel="stylesheet" href="css/styles.css">
```

Isso carrega todo o visual do site.

E perto do final do arquivo, logo antes de `</body>`, tem esta linha:

```html
<script src="js/script.js"></script>
```

Isso carrega todo o comportamento interativo. É importante que essa tag
`<script>` continue **no final** do HTML (e não no `<head>`), porque o
script usa `document.getElementById(...)` para vários elementos — se ele
rodasse antes desses elementos existirem na página, daria erro.

---

## 4. `css/styles.css` — o visual do site

O arquivo é dividido em blocos, cada um separado por um comentário grande
assim:

```css
/* ================= NOME DA SEÇÃO ================= */
```

Dentro de cada bloco, cada regra CSS tem um comentário `/* como este */`
logo acima explicando o que ela estiliza. As variáveis de cor e fonte ficam
lá no topo, dentro de `:root { ... }` — é o primeiro lugar a olhar se você
quiser mudar a **paleta de cores inteira do site**:

```css
:root{
  --bg-0:#05030A;   /* fundo mais escuro */
  --bg-1:#090615;
  --bg-2:#130A22;
  --bg-3:#1B0E31;
  --bg-4:#271145;
  --p1:#6E2BFF;     /* tons de roxo usados em botões, brilhos, textos de destaque */
  --p2:#8A3DFF;
  --p3:#A44BFF;
  --p4:#C36CFF;
  --white:#FFFFFF;
  --white-2:#F5F5F5;
  --gray:#BDBDD1;
  --font-d:'Space Mono', monospace;   /* fonte dos títulos/logo */
  --font-b:'Manrope',sans-serif;      /* fonte do texto corrido */
}
```

Troque os valores hexadecimais (`#6E2BFF` etc.) e a cor muda automaticamente
em **todo** o site, porque todas as regras usam `var(--p1)`, `var(--p2)`
etc. em vez do valor fixo.

As seções presentes no CSS (na ordem em que aparecem):

1. Fonte e variáveis globais
2. Reset básico do navegador
3. Header (barra do topo)
4. Hero (seção inicial, tela cheia)
5. Sobre
6. Cards (os 3 cartõezinhos)
7. Músicas (capa, vinil, textão de fundo)
8. Vídeos (player do YouTube)
9. Galeria (papéis de parede)
10. Rodapé
11. Player de música (o bloco mais longo — mini player fixo)
12. Botão de voltar ao topo
13. Modais (Nossa história / Sobre a faixa)
14. Media queries (ajustes para telas menores no final do arquivo)

---

## 5. `js/script.js` — o comportamento do site

Também dividido em blocos com comentários `/* ---------- NOME DO BLOCO ---------- */`,
na mesma ordem em que o código roda. Os blocos principais são:

| Bloco | O que faz |
|---|---|
| Assets de marca | Aponta os elementos `<img class="js-logo">` etc. para os arquivos em `assets/images/` |
| Botões de streaming | Gera os ícones/links de Instagram, YouTube, Spotify, Apple Music, Amazon Music e Tidal a partir de uma lista (`STREAMING_LINKS`) |
| Painel "Ouça em" do player | Monta o painel que lista as plataformas dentro do player |
| Botões de contato | Mostra telefone/e-mail num balãozinho ao clicar, e copia para a área de transferência |
| Fundo de estrelinhas | Desenha e anima as estrelas no `<canvas>` de fundo |
| Header ao rolar | Encolhe/escurece o header quando a página é rolada |
| Menu mobile | Abre/fecha o menu de tela cheia no celular |
| Scroll reveal | Efeito de "aparecer suavemente" nos elementos ao rolar a página |
| Parallax (mouse) | Move o fundo do Hero conforme o mouse se move (desktop) |
| Parallax (giroscópio) | Mesmo efeito, mas usando a inclinação do celular |
| Barras de equalizador | Gera as barrinhas decorativas atrás da seção Músicas |
| Player: abrir/fechar | Mostra/esconde o player fixo |
| Reprodução real | Play/pause, barra de progresso, sincronização com o `<audio>` |
| Volume | Controle deslizante de volume + mudo |
| **`TRACKS`** | **A lista de músicas do site** (veja seção 6 abaixo) |
| Fila de reprodução | Lista de músicas clicável dentro do player |
| Arrastar o player | Gestos de arrastar para fechar/minimizar (celular) |
| Minimizar/restaurar | Player vira uma "bolinha" no canto da tela |
| Botão voltar ao topo | Aparece depois que rola a página, sobe quando o player está aberto |
| Modal "Nossa história" | Abre/fecha o modal com a história da dupla |
| Modal "Sobre a faixa" | Abre/fecha o modal com os detalhes da música (ao clicar na capa) |
| Menu ativo ao rolar | Destaca no menu o link da seção que está visível na tela |

---

## 6. Como adicionar/editar uma música

Procure, dentro de `js/script.js`, o comentário:

```
// *** LISTA DE MÚSICAS DO SITE ***
```

Logo abaixo tem o array `TRACKS`, algo assim:

```js
const TRACKS = [
  {
    title: "O Segredo",
    artist: "Flavian Alves ft. Rafael Almeida",
    cover: ASSET_CAPA_ACREDITE,
    duration: 211,
    spotify: "https://open.spotify.com/...",
    audio: "assets/audio/o-segredo.mp3",
    composer: "Flavian Alves",
    vocals: "Rafael Almeida",
    lyrics: null
  },
  ...
];
```

Para adicionar uma nova música:

1. Coloque o arquivo `.mp3` dentro da pasta `assets/audio/`.
2. Copie um dos blocos `{ ... }` acima e cole antes do `];` final.
3. Ajuste os campos:
   - `title` / `artist`: nome exibido no player.
   - `cover`: a capa da música. Pode usar uma das constantes `ASSET_*` já
     existentes, ou um caminho novo tipo `"assets/images/nova-capa.jpg"`
     (é só colocar a imagem em `assets/images/` e apontar pra ela aqui).
   - `duration`: duração em segundos (aparece antes do áudio carregar de
     verdade; depois disso o player usa a duração real do arquivo).
   - `spotify`: link da faixa no Spotify, ou `null` se ainda não tiver.
   - `audio`: caminho do mp3 dentro de `assets/audio/`.
   - `composer` / `vocals`: aparecem no modal "Nossas músicas" (o que abre
     ao clicar na capa do disco na seção Músicas).
   - `lyrics`: o texto da letra da música. Deixe `null` enquanto não tiver
     o texto — o botão "Ver letra" daquela música fica desabilitado
     automaticamente. Quando for preencher, use um template literal
     (aspas invertidas ` `` ` em vez de `"..."`) pra poder escrever a letra
     em várias linhas de verdade, sem precisar de `\n`:
     ```js
     lyrics: `Primeira linha da letra
     Segunda linha
     Terceira linha`
     ```
   - `chords`: a cifra da música (o texto que aparece no botão "Toque
     Junto"). Funciona exatamente como `lyrics` — `null` desabilita o
     botão, e você também pode usar um template literal com várias linhas.
   - `comingSoon: true`: use esse campo (em vez de `audio`/`spotify`) para
     uma música que ainda vai ser lançada — ela aparece na fila com a
     etiqueta "Em breve" e não toca nada ao ser clicada.
4. Se quiser que ela seja a primeira a tocar quando o site abre, mude o
   valor de `DEFAULT_TRACK_INDEX` (é o número da posição dela na lista,
   começando do 0).

### Botões de próxima / anterior / repetir

O player tem botões de **anterior** e **próxima** (pulam para a faixa
seguinte/anterior de `TRACKS`, dando a volta ao chegar no fim/início) e um
botão de **repetir**, que alterna entre três modos a cada clique:

- **Desligado**: ao terminar a última música da lista, o player simplesmente
  para.
- **Repetir tudo** (ícone destacado): ao terminar a última música, volta
  para a primeira e continua tocando em loop.
- **Repetir uma** (ícone destacado com uma bolinha "1"): ao terminar,
  toca a mesma música de novo, sem avançar.

Em qualquer um dos três modos, terminar uma música **sempre avança
automaticamente** para a próxima (exceto no modo "repetir uma", que
repete a atual).

### Modal "Nossas músicas" (clicar na capa do disco)

Ao clicar na capa do disco na seção Músicas, abre um modal com um cartão
para cada música (capa, nome, duração, compositor e intérprete — cada
informação na sua própria linha) e dois botões: **"Ver letra"** e
**"Toque Junto"** (mostra a cifra). Clicar em qualquer um deles troca a
lista pelo conteúdo correspondente (com um botão "Voltar" no topo). Se uma
música ainda não tiver `lyrics`/`chords` preenchido no `TRACKS`, o botão
correspondente fica desabilitado automaticamente.

A tela de "Ver letra" mostra, nessa ordem: o cabeçalho ("Música: Nome" /
"Blend - Flavian Alves"), a cifra (campo `chords`, se houver), o texto da
letra (campo `lyrics`) e, no final, um botão **"Baixar letra (PDF)"** —
que só aparece quando o campo `lyricsPdf` daquela música estiver
preenchido, apontando para um arquivo PDF dentro de `assets/docs/`.

---

## 7. Como trocar a playlist de vídeos do YouTube

A seção "Vídeos" agora usa a **API oficial do player do YouTube** (em vez
de um `<iframe>` fixo), o que permite ter os botões de "Anterior"/"Próximo"
e a lista de miniaturas clicáveis abaixo do vídeo.

Para trocar de playlist, mude o ID em **dois lugares**:

1. Em `js/script.js`, procure o comentário `YOUTUBE VIDEO PLAYLIST PLAYER`
   e troque o valor de `const YT_PLAYLIST_ID = '...'`.
2. Em `index.html`, na seção `<!-- ================= VIDEOS ================= -->`,
   troque o `list=...` do link "Assista a playlist direto no YouTube".

Pegue o ID direto da URL da playlist no YouTube (a parte depois de
`list=`).

Como funciona por trás dos panos: o `js/script.js` carrega o script oficial
`https://www.youtube.com/iframe_api`, cria o player dentro da `<div id="ytPlayerEl">`
e usa funções prontas da própria API (`nextVideo()`, `previousVideo()`,
`getPlaylist()`, `playVideoAt()`) para os botões e a lista — não precisa de
nenhuma chave de API do Google para isso. Os títulos de cada vídeo na lista
são buscados via oEmbed do YouTube (também sem chave); se por algum motivo
essa busca falhar, o item mostra só "Vídeo 1", "Vídeo 2" etc. em vez do
título real, mas continua funcionando normalmente.

**Atenção:** o player de vídeo do YouTube só funciona quando o site está
hospedado em um domínio de verdade (ex: `https://seusite.com` ou
`https://usuario.github.io/...`). Se você abrir o `index.html` direto do
computador/celular (endereço tipo `file://` ou `content://`), o YouTube
bloqueia o vídeo e mostra "Erro 153" — isso é uma restrição do próprio
YouTube, não é um bug do site. O link "Assista no YouTube" logo abaixo do
player serve exatamente para esses casos.

---

## 8. Como trocar telefone, e-mail e redes sociais

- **Telefone/e-mail**: em `js/script.js`, procure por `showContactPopover`.
  As duas linhas logo abaixo têm o número e o e-mail escritos direto no
  código — troque os valores entre aspas.
- **Redes sociais e plataformas de streaming**: em `js/script.js`, procure
  por `STREAMING_LINKS`. É uma lista com nome, link e ícone de cada rede —
  para adicionar uma nova, copie um item e ajuste; para remover, apague o
  item inteiro.

---

## 9. Como trocar as imagens (logo, fundo do hero, papéis de parede...)

Todas as imagens do site ficam em `assets/images/`. Os nomes de arquivo já
são descritivos:

| Arquivo | Onde é usado |
|---|---|
| `logo-branco.png` | Logo pequeno no header e no rodapé |
| `logo-detalhado.png` | Logo grande na seção Hero |
| `hero-fundo.jpg` | Imagem de fundo da seção inicial |
| `marca-paisagem.jpg` | Papel de parede de computador + imagem "paisagem" |
| `marca-retrato.jpg` | Papel de parede de celular + imagem da seção "Nossa história" |
| `capa-sempre-estive-aqui.jpg` | Capa do single em destaque na seção Músicas |
| `capa-acredite.jpg` | Capa usada nas outras duas faixas da fila |
| `favicon.ico` | Ícone que aparece na aba do navegador, ao lado do título da página |

Para trocar qualquer uma: **basta substituir o arquivo por outro com o
mesmo nome** (mantendo a extensão, `.jpg`, `.png` ou `.ico`). Se quiser usar
um nome de arquivo diferente, você também vai precisar atualizar o caminho
correspondente — para as imagens do site, no início do `js/script.js`
(procure por `const ASSET_`); para o favicon, na tag `<link rel="icon">`
no `<head>` do `index.html`.

---

## 10. Publicando o site (deixar o link funcionando de verdade)

Como é um site 100% estático, qualquer uma dessas opções funciona:

- **GitHub Pages** (grátis): suba a pasta `blend-site` inteira para um
  repositório no GitHub, ative o GitHub Pages nas configurações do
  repositório (Settings → Pages) apontando para a branch principal, e
  pronto — em alguns minutos o site fica no ar num link
  `https://seu-usuario.github.io/nome-do-repositorio/`.
- **Netlify Drop** (netlify.com/drop): arraste a pasta `blend-site` e
  recebe um link público na hora, sem precisar de conta complicada.
- **Vercel**: parecido com o Netlify.

Depois de publicado num domínio de verdade, o vídeo do YouTube (seção 7)
passa a funcionar normalmente.

---

## 11. Coisas que já foram corrigidas (histórico rápido)

Para quem for continuar o projeto, aqui vai um resumo do que já foi
ajustado nesta versão, pra não "perder o fio":

- O botão de "voltar ao topo" sobe automaticamente quando o mini-player de
  música está aberto (para não ficar um em cima do outro).
- O ícone do Tidal foi refeito para reproduzir fielmente o logo oficial
  (4 losangos, o de baixo centralizado sob o do meio).
- Foi criada a seção "Vídeos" com a playlist do YouTube incorporada.
- No celular, o fundo do Hero se move levemente com o giroscópio do
  aparelho (o mesmo efeito de profundidade que já existia com o mouse no
  desktop).
- Ao clicar na capa do disco na seção Músicas, abre um modal com Nome,
  Duração, Compositor e Voz e interpretação da faixa.
- Os botões de telefone e e-mail no rodapé foram agrupados para não se
  separarem ao quebrar linha em telas pequenas.
- O projeto inteiro foi separado em `index.html` / `css/styles.css` /
  `js/script.js` / `assets/`, com tudo comentado, pra ficar organizado no
  GitHub.
- O player de música ganhou botões de **próxima/anterior faixa** e um
  botão de **repetir** (desligado / repetir tudo / repetir uma), além do
  avanço automático de faixa já ter sido revisado.
- O modal que abre ao clicar na capa do disco virou uma lista com **todas**
  as músicas (não só a atual), cada uma com um botão **"Ver letra"**.
- A seção "Vídeos" passou a usar a API do player do YouTube, ganhando
  botões de **anterior/próximo vídeo** e uma **lista de miniaturas**
  clicáveis da playlist.
- Corrigido um bug em que o botão "Ouvir agora" do cabeçalho podia quebrar
  linha e sobrepor o menu em janelas de tamanho intermediário (o menu
  completo agora recolhe pro ícone de "sanduíche" um pouco mais cedo,
  com folga extra de segurança).
- A fonte customizada "Orator Std" ganhou uma versão `.woff` (mais
  compatível entre navegadores/sistemas), usada como primeira opção antes
  do `.otf`.
- Adicionado favicon (ícone da aba do navegador).
- As letras e cifras de "O Segredo" e "Eu Vou" foram cadastradas; o modal
  "Nossas músicas" ganhou o botão **"Toque Junto"** (mostra a cifra) ao
  lado do "Ver letra", e cada informação (duração/compositor/intérprete)
  passou a ficar em sua própria linha.
- A tela de "Ver letra" ganhou um cabeçalho padronizado ("Música: Nome" /
  "Blend - Flavian Alves"), passou a mostrar a cifra também no topo da
  letra (não só no botão "Toque Junto") e ganhou um botão **"Baixar letra
  (PDF)"** para as músicas que têm um PDF cadastrado.
- Reforçado (com uma regra baseada em tela de toque, além da largura) que
  os ícones de redes sociais do cabeçalho nunca aparecem em celular/tablet
  — mesmo em navegadores/apps que abrem o site numa janela com largura
  "enganosa".
- Adicionado um botão no player (ícone de "letra musical") que abre o
  mesmo modal "Nossas músicas" da capa do disco — útil pra ver letra/cifra
  sem precisar rolar até a seção Músicas enquanto o player está aberto.
- Adicionado um rótulo discreto "Toque Junto" sobre a capa do disco,
  visível apenas em celular/tablet (em telas com mouse, continua sendo a
  dica "Detalhes da faixa" que já existia ao passar o mouse).
- Descoberto que a fonte "Orator Std" é uma fonte comercial da Adobe sem
  licença de uso web (o arquivo tem uma trava de licença interna,
  "Preview & Print", que impede navegadores de usá-la como fonte de site
  mesmo com o código todo certo). Trocada pela **Space Mono** (Google
  Fonts, gratuita e sem restrição de uso web), mantendo o mesmo
  espaçamento de letras que já existia em cada elemento.
- **Causa raiz real de boa parte dos problemas visuais (fonte errada,
  seções com fundo branco):** o comentário de cabeçalho no topo do
  `css/styles.css` continha, sem querer, um exemplo de comentário CSS
  escrito dentro dele mesmo — e comentários CSS não podem ficar "um
  dentro do outro". Isso fazia o navegador fechar aquele comentário bem
  mais cedo do que devia, jogando fora o bloco `:root` inteiro (onde
  ficam TODAS as variáveis de cor e de fonte) sem gerar nenhum erro
  visível. Foi corrigido e confirmado com testes automatizados de
  renderização — agora todas as 309 regras do CSS, incluindo o `:root`,
  são carregadas corretamente.

---

## 12. Créditos e observações finais

Este projeto não usa nenhuma biblioteca externa de JavaScript — tudo é
"vanilla" (HTML/CSS/JS puro), exceto pelas fontes "Manrope" e "Space Mono",
carregadas do Google Fonts, e pela API oficial do player do YouTube
(`iframe_api`), usada na seção Vídeos. Isso significa que não existe
`npm install` nem build necessário: é só abrir (ou hospedar) o
`index.html` e pronto.
