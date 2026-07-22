/* ============================================================
   BLEND — Script principal (JavaScript)
   ------------------------------------------------------------
   Este arquivo controla TODO o comportamento interativo do site:
   menu mobile, animações ao rolar, o player de música completo
   (tocar, pausar, volume, fila, arrastar para fechar/minimizar),
   os modais (Nossa história / Sobre a faixa), o fundo de
   estrelinhas, o efeito de parallax e o destaque do menu.

   Como está organizado: o arquivo é dividido em blocos, cada um
   com um comentário "---------- NOME DO BLOCO ----------"
   marcando onde ele começa. Dentro de cada bloco, os comentários
   com // explicam o que cada trecho de código faz.

   Pontos que você provavelmente vai querer editar:
   - TRACKS (busque por "LISTA DE MUSICAS DO SITE"): adicionar,
     remover ou editar as musicas do player.
   - STREAMING_LINKS: adicionar ou remover redes sociais e
     plataformas de streaming.
   - Numero de telefone / e-mail: busque por "showContactPopover".
   ============================================================ */

/* ---------- brand assets (base64) ---------- */
const ASSET_LOGO = "assets/images/logo-branco.png"; // Caminho relativo para a imagem (antes era base64 embutido no codigo)
const ASSET_LOGO_NEW = "assets/images/logo-detalhado.png"; // Caminho relativo para a imagem (antes era base64 embutido no codigo)
const ASSET_HERO = "assets/images/hero-fundo.jpg"; // Caminho relativo para a imagem (antes era base64 embutido no codigo)
const ASSET_LANDSCAPE_LOGO = "assets/images/marca-paisagem.jpg"; // Caminho relativo para a imagem (antes era base64 embutido no codigo)
const ASSET_PORTRAIT_LOGO = "assets/images/marca-retrato.jpg"; // Caminho relativo para a imagem (antes era base64 embutido no codigo)
const ASSET_COVER_NEW = "assets/images/capa-sempre-estive-aqui.jpg"; // Caminho relativo para a imagem (antes era base64 embutido no codigo)
// Toda vez que o HTML tiver um elemento com a classe 'js-logo', colocamos a imagem do logo nele.
// Esse padrão (achar por classe e setar o .src) se repete para cada imagem do site.

document.querySelectorAll('.js-logo').forEach(el => el.src = ASSET_LOGO);
document.querySelectorAll('.js-logo-new').forEach(el => el.src = ASSET_LOGO_NEW);
document.querySelectorAll('.js-hero').forEach(el => el.src = ASSET_HERO);
document.querySelectorAll('.js-portrait').forEach(el => el.src = ASSET_PORTRAIT_LOGO);
document.querySelectorAll('.js-portrait2').forEach(el => el.src = ASSET_PORTRAIT_LOGO);
document.querySelectorAll('.js-landscape').forEach(el => el.src = ASSET_LANDSCAPE_LOGO);
document.querySelectorAll('.js-cover-fixed').forEach(el => el.src = ASSET_COVER_NEW);
const ASSET_CAPA_ACREDITE = "assets/images/capa-acredite.jpg"; // Caminho relativo para a imagem (antes era base64 embutido no codigo)
// Os links de download dos papéis de parede (desktop e mobile) apontam para essas imagens.
document.querySelectorAll('.js-wallpaper-desktop').forEach(el => el.href = ASSET_LANDSCAPE_LOGO);
document.querySelectorAll('.js-wallpaper-mobile').forEach(el => el.href = ASSET_PORTRAIT_LOGO);
/* ---------- BOTÕES DE PLATAFORMAS DE STREAMING (hero + rodapé + player) ----------
   Cada ICON_* abaixo é um desenho SVG (vetorial) do logotipo da respectiva rede/plataforma. */

/* ---------- streaming platform buttons (hero + footer) ---------- */
const ICON_INSTAGRAM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>';
const ICON_YOUTUBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none"/></svg>';
const ICON_SPOTIFY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M7 10c3.5-1 8-.5 10.5 1M7 13c3-.8 6.5-.4 9 1M7.5 16c2.5-.6 5-.3 7 .8"/></svg>';
const ICON_APPLE = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M15.8 8.2c-1.1-.1-2 .6-2.6.6-.6 0-1.6-.6-2.6-.6-1.3 0-2.6.8-3.3 2-1.4 2.5-.4 6.5 1 8.5.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.6-.7s1.6.7 2.6.7c1.1 0 1.8-1.1 2.5-2.1.8-1.1 1.1-2.2 1.1-2.3-.1 0-2.2-.9-2.2-3.3 0-2 1.6-2.9 1.7-3-1-1.3-2.4-1.5-2.9-1.5z"/><path d="M13.6 6.6c.6-.7 1-1.7.9-2.7-.9.1-2 .7-2.6 1.4-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.6-1.3z"/></svg>';
const ICON_AMAZON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7.2 8.2L8.3 4.9h7.4l1.1 3.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.6 8.2h12.8l-1 11.1a2 2 0 01-2 1.8H8.6a2 2 0 01-2-1.8l-1-11.1z" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 11.6c1.6 1.3 4.4 1.3 6 0" stroke-linecap="round"/></svg>';
const ICON_TIDAL = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M4 3L8 7L4 11L0 7Z M12 3L16 7L12 11L8 7Z M20 3L24 7L20 11L16 7Z M12 11L16 15L12 19L8 15Z"/></svg>';
// Lista central com nome + link + ícone de cada rede/plataforma.
// Pra adicionar uma nova rede social ou plataforma, basta acrescentar um objeto aqui
// que ela aparece automaticamente no hero, no rodapé e no painel do player.

const STREAMING_LINKS = [
  { name: 'Instagram', url: 'https://www.instagram.com/fa.blend/', icon: ICON_INSTAGRAM },
  { name: 'YouTube', url: 'https://www.youtube.com/@BlendFA', icon: ICON_YOUTUBE },
  { name: 'Spotify', url: 'https://open.spotify.com/intl-pt/artist/2x8j3LCRfTjhGbkMEZqdiN', icon: ICON_SPOTIFY },
  { name: 'Apple Music', url: 'https://music.apple.com/au/artist/blend-flavian-alves/1685756093', icon: ICON_APPLE },
  { name: 'Amazon Music', url: 'https://www.amazon.com/music/player/albums/B0C43RFGVF?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_lafoDjsjwBzuFxujYaNhTqYhk', icon: ICON_AMAZON },
  { name: 'Tidal', url: 'https://tidal.com/artist/39157435', icon: ICON_TIDAL }
];
// Pega um elemento vazio (pelo id) e preenche ele com um link <a> para cada item de STREAMING_LINKS.

function renderStreaming(containerId){
  const el = document.getElementById(containerId);
  if(!el) return;
  // Constrói, um por um, os itens (ícone + nome) dentro do painel de plataformas
  STREAMING_LINKS.forEach(s => {
    const a = document.createElement('a');
    a.href = s.url; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', s.name);
    a.innerHTML = s.icon;
    el.appendChild(a);
  });
}
// Preenche os ícones de streaming que ficam no Hero (topo da página)
renderStreaming('heroStreaming');
// Preenche os ícones de streaming que ficam no rodapé
renderStreaming('footerStreaming');

/* ---------- PAINEL 'OUÇA EM' DO PLAYER ----------
   É o painel que abre ao clicar no ícone de plataformas dentro do player de música. */
/* ---------- player platforms panel ---------- */
// Botão que abre/fecha o painel de plataformas
const platformsBtn = document.getElementById('platformsBtn');
const platformsPanel = document.getElementById('platformsPanel');
const platformsPanelGrid = document.getElementById('platformsPanelGrid');
// Constrói, um por um, os itens (ícone + nome) dentro do painel de plataformas
STREAMING_LINKS.forEach(s => {
  const a = document.createElement('a');
  a.className = 'platforms-panel-item';
  a.href = s.url; a.target = '_blank'; a.rel = 'noopener';
  a.innerHTML = `<span class="ppi-icon">${s.icon}</span><span class="ppi-name">${s.name}</span>`;
  platformsPanelGrid.appendChild(a);
});
// Abre o painel se estiver fechado, fecha se estiver aberto (alterna a classe 'open')
function togglePlatforms(){
  const open = platformsPanel.classList.toggle('open');
  platformsBtn.classList.toggle('active', open);
  platformsBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
}
// Fecha o painel de plataformas e desmarca o botão como ativo
function closePlatforms(){
  platformsPanel.classList.remove('open');
  platformsBtn.classList.remove('active');
  platformsBtn.setAttribute('aria-expanded', 'false');
}
// Ao clicar no botão: impede que o clique 'vaze' pro documento (stopPropagation), fecha a fila (se estiver aberta) e alterna o painel
platformsBtn.addEventListener('click', (e) => { e.stopPropagation(); closeQueue(); togglePlatforms(); });
document.addEventListener('click', (e) => {
  if(!platformsPanel.contains(e.target) && e.target !== platformsBtn) closePlatforms();
});
/* ---------- BOTÕES DE CONTATO (telefone / e-mail) NO RODAPÉ ---------- */

/* ---------- contact buttons (phone / email) ---------- */
const phoneBtn = document.getElementById('phoneBtn');
const emailBtn = document.getElementById('emailBtn');
// Mostra um balãozinho com o texto (telefone ou e-mail) acima do botão clicado,
// tenta copiar o texto para a área de transferência do usuário, e some sozinho depois de um tempo.

function showContactPopover(btn, text){
  const existing = btn.querySelector('.contact-popover');
  if(existing) existing.remove();
  const pop = document.createElement('div');
  pop.className = 'contact-popover';
  pop.textContent = text;
  btn.appendChild(pop);
  requestAnimationFrame(()=> pop.classList.add('show'));
  if(navigator.clipboard){
    navigator.clipboard.writeText(text).then(()=>{
      setTimeout(()=>{ if(pop.isConnected) pop.textContent = 'Copiado!'; }, 500);
    }).catch(()=>{});
  }
  setTimeout(()=>{
    pop.classList.remove('show');
    setTimeout(()=> pop.remove(), 300);
  }, 2600);
}
// Ao clicar no ícone de telefone, mostra o número (ALTERE O NÚMERO AQUI se precisar trocar)
phoneBtn.addEventListener('click', (e)=>{ e.stopPropagation(); showContactPopover(phoneBtn, '(83) 99886-6012'); });
// Ao clicar no ícone de e-mail, mostra o endereço (ALTERE O E-MAIL AQUI se precisar trocar)
emailBtn.addEventListener('click', (e)=>{ e.stopPropagation(); showContactPopover(emailBtn, 'contatoblend.fa@gmail.com'); });

/* ---------- FUNDO DE ESTRELINHAS ANIMADAS ----------
   Desenha, num <canvas>, várias estrelinhas que piscam suavemente (fade in/out) por trás de tudo. */
/* ---------- starfield canvas ---------- */
// Pega o elemento <canvas> onde vamos desenhar
const canvas = document.getElementById('stars-canvas');
// 'Pincel' 2D usado para desenhar no canvas
const ctx = canvas.getContext('2d');
// Array que guarda cada estrela (posição, tamanho, opacidade, velocidade de piscar)
let stars = [];
// Ajusta o tamanho do canvas para preencher a tela inteira (recalcula ao redimensionar a janela)
function resize(){
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = window.innerWidth+'px';
  canvas.style.height = window.innerHeight+'px';
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
  initStars();
}
// Cria as estrelas com posição e velocidade aleatórias; a quantidade é proporcional ao tamanho da tela
function initStars(){
  const count = Math.floor((window.innerWidth*window.innerHeight)/11000);
  stars = Array.from({length:count},()=>({
    x:Math.random()*window.innerWidth,
    y:Math.random()*window.innerHeight,
    r:Math.random()*1.1+0.2,
    a:Math.random(),
    speed:Math.random()*0.015+0.003,
    dir:Math.random()>0.5?1:-1
  }));
}
// Roda a cada quadro (requestAnimationFrame): limpa o canvas e redesenha cada estrela com sua opacidade atual,
// fazendo cada uma piscar (fade in/out) infinitamente
function drawStars(){
  ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
  for(const s of stars){
    s.a += s.speed * s.dir;
    if(s.a<=0.05||s.a>=1) s.dir*=-1;
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fillStyle = 'rgba(255,255,255,'+Math.max(0,Math.min(1,s.a))+')';
    ctx.fill();
  }
  requestAnimationFrame(drawStars);
}
// Chamadas iniciais: prepara o canvas, escuta o redimensionamento da janela e começa a animação
resize();
window.addEventListener('resize', resize);
drawStars();
/* ---------- HEADER MUDA DE APARÊNCIA AO ROLAR A PÁGINA ---------- */

/* ---------- header scroll state ---------- */
// Quando a página rola mais de 40px, adiciona a classe 'scrolled' no header
// (o CSS usa essa classe pra encolher o header e dar um fundo desfocado)
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', ()=>{
  header.classList.toggle('scrolled', window.scrollY > 40);
});
/* ---------- MENU MOBILE (ícone de 'sanduíche') ---------- */

/* ---------- mobile nav ---------- */
// Ao clicar no ícone de menu, abre/fecha o menu de tela cheia no celular
const burger = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');
burger.addEventListener('click', ()=>{
  const open = burger.classList.toggle('open');
  mobileNav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
});
// Ao clicar em qualquer link dentro do menu mobile, fecha o menu automaticamente
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  burger.classList.remove('open'); mobileNav.classList.remove('open');
  burger.setAttribute('aria-expanded','false');
}));
/* ---------- EFEITO DE 'REVELAR AO ROLAR' ----------
   Observa todos os elementos com a classe 'reveal' e, assim que aparecem na tela,
   adiciona a classe 'in-view' (o CSS faz a animação de fade/subida). */

/* ---------- scroll reveal ---------- */
// Pega todos os elementos que devem ter esse efeito
const revealEls = document.querySelectorAll('.reveal');
// IntersectionObserver = API do navegador que avisa quando um elemento entra/sai da tela visível
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target); }
  });
},{threshold:0.15});
revealEls.forEach(el=>io.observe(el));
/* ---------- PARALLAX COM O MOUSE (DESKTOP) ----------
   A imagem de fundo do Hero se move levemente na direção oposta ao mouse, dando profundidade. */

/* ---------- subtle mouse parallax on hero ---------- */
// Camada que contém a imagem de fundo do Hero
const parallax = document.getElementById('parallaxLayer');
window.addEventListener('mousemove', (e)=>{
  const x = (e.clientX/window.innerWidth - 0.5) * 10;
  const y = (e.clientY/window.innerHeight - 0.5) * 10;
  parallax.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
});
/* ---------- PARALLAX COM O GIROSCÓPIO (CELULAR) ----------
   Réplica do efeito de parallax do mouse, mas usando a inclinação do aparelho no celular. */

/* ---------- subtle tilt parallax on hero (mobile / gyroscope) ---------- */
// Configura o listener do sensor de orientação do celular (giroscópio)
function initTiltParallax(){
  // A cada leitura do sensor, calcula um deslocamento pequeno (limitado a -10px..10px) e move a camada de fundo
  function handleOrientation(e){
    if(e.gamma === null || e.beta === null) return;
    const x = Math.max(-10, Math.min(10, e.gamma / 3));
    const y = Math.max(-10, Math.min(10, (e.beta - 45) / 6));
    parallax.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
  }
  if(typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function'){
    // iOS 13+: precisa de um gesto do usuário para conceder permissão
    const grantOnce = () => {
      DeviceOrientationEvent.requestPermission().then(state=>{
        if(state === 'granted'){ window.addEventListener('deviceorientation', handleOrientation); }
      }).catch(()=>{});
      document.removeEventListener('touchstart', grantOnce);
    };
    document.addEventListener('touchstart', grantOnce, { once:true, passive:true });
  } else if(typeof DeviceOrientationEvent !== 'undefined'){
    // Android e outros: funciona direto, sem pedir permissão
    window.addEventListener('deviceorientation', handleOrientation);
  }
}
// 'pointer: coarse' detecta telas de toque (celular/tablet); só ativa o giroscópio nesses casos
if(window.matchMedia('(pointer: coarse)').matches){ initTiltParallax(); }

/* ---------- BARRINHAS DE EQUALIZADOR DECORATIVAS ----------
   Gera 40 barrinhas com altura e atraso de animação aleatórios, atrás da seção Músicas. */
/* ---------- wave bars ---------- */
// Container onde as barrinhas serão inseridas
const waveBg = document.getElementById('waveBg');
for(let i=0;i<40;i++){
  const bar = document.createElement('span');
  bar.style.animationDelay = (Math.random()*2)+'s';
  bar.style.height = (19.5+Math.random()*71.5)+'%';
  waveBg.appendChild(bar);
}
/* ---------- PLAYER DE MÚSICA: abrir, fechar e arrastar para fechar ---------- */

/* ---------- player: show / close / drag-to-close ---------- */
// Referências aos elementos principais do player que serão usados em várias funções abaixo
const player = document.getElementById('player');
const listenBtn = document.getElementById('listenBtn');
const playerClose = document.getElementById('playerClose');
const playerHandle = document.getElementById('playerHandle');
const closeTarget = document.getElementById('closeTarget');
const minimizeTarget = document.getElementById('minimizeTarget');
const audioPlayer = document.getElementById('audioPlayer');
// Levanta o botão de 'voltar ao topo' quando o player está aberto (e não minimizado),
// pra eles não ficarem um em cima do outro na tela

function updateScrollBtnLift(){
  const btn = document.getElementById('scrollTopBtn');
  if(!btn) return;
  const open = player.classList.contains('show') && !player.classList.contains('minimized');
  btn.classList.toggle('lifted', open);
}
// Mostra o player (classe 'show'); se a faixa atual for 'Em Breve', troca pra primeira faixa disponível; começa a tocar
function showPlayer(){
  player.classList.remove('closing');
  player.classList.add('show');
  if(TRACKS[currentTrackIndex] && TRACKS[currentTrackIndex].comingSoon){
    loadTrack(TRACKS.findIndex(t => !t.comingSoon));
  }
  audioPlayer.play().catch(()=>{});
  updateScrollBtnLift();
}
// Esconde o player com uma animação de saída (classe 'closing'), pausa o áudio e reseta o estado depois de 350ms
function hidePlayer(){
  player.classList.add('closing');
  audioPlayer.pause();
  setTimeout(()=>{ player.classList.remove('show'); player.classList.remove('closing'); player.classList.remove('minimized'); player.style.transform=''; updateScrollBtnLift(); }, 350);
}
// O botão 'Ouvir agora' (ou similar) abre o player
listenBtn.addEventListener('click', showPlayer);
// O X do player fecha o player
playerClose.addEventListener('click', hidePlayer);

/* ---------- REPRODUÇÃO REAL DO ÁUDIO (capa, play/pause, barra de progresso) ---------- */
/* ---------- real playback (art, play/pause, progress) ---------- */
let total = 222; // duração de exibição antes de carregar os metadados reais
const playerBtn = document.getElementById('playerBtn');
const playIcon = document.getElementById('playIcon');
const barFill = document.getElementById('barFill');
const progressBar = document.getElementById('progressBar');
const curTime = document.getElementById('curTime');
const totTime = document.getElementById('totTime');
// Converte segundos (ex: 222) para o formato 'm:ss' (ex: '3:42') mostrado na tela

function fmt(s){ const m=Math.floor(s/60); const sec=Math.floor(s%60).toString().padStart(2,'0'); return m+':'+sec; }
// Mostra a duração total assim que a página carrega (com o valor 'estimado', antes do áudio carregar de verdade)
totTime.textContent = fmt(total);

// Troca o ícone do botão entre 'play' (triângulo) e 'pause' (duas barrinhas)
function setPlaying(state){
  playIcon.innerHTML = state
    ? '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>'
    : '<path d="M8 5v14l11-7z"/>';
}
// Ao clicar no botão de play: se a faixa for 'Em Breve', mostra um aviso; senão, toca ou pausa
playerBtn.addEventListener('click', ()=>{
  if(TRACKS[currentTrackIndex] && TRACKS[currentTrackIndex].comingSoon){
    showToast('Em Breve...');
    return;
  }
  if(audioPlayer.paused){ audioPlayer.play().catch(()=>{}); } else { audioPlayer.pause(); }
});
// Clicar em qualquer ponto da barra de progresso pula a música para aquele ponto
progressBar.addEventListener('click', (e)=>{
  const rect = progressBar.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  if(audioPlayer.duration){ audioPlayer.currentTime = ratio * audioPlayer.duration; }
});

/* ---------- PRÓXIMA / ANTERIOR / REPETIR ---------- */
// Guarda o modo de repetição atual: 'off' (desligado), 'all' (repetir tudo) ou 'one' (repetir só a atual)
let repeatMode = 'off';
const repeatBtn = document.getElementById('repeatBtn');
const playerPrev = document.getElementById('playerPrev');
const playerNext = document.getElementById('playerNext');

// Se a faixa carregada não for 'Em Breve', tenta tocar; se for, só mostra o aviso
function attemptPlayCurrent(){
  const t = TRACKS[currentTrackIndex];
  if(t.comingSoon){ showToast('Em Breve...'); return; }
  audioPlayer.play().catch(()=>{});
}
// Botão "próxima": sempre pula pra próxima faixa da lista (dá a volta ao chegar no final)
function goToNextTrack(){
  loadTrack((currentTrackIndex + 1) % TRACKS.length);
  attemptPlayCurrent();
}
// Botão "anterior": sempre volta pra faixa de trás (dá a volta ao chegar no início)
function goToPrevTrack(){
  loadTrack((currentTrackIndex - 1 + TRACKS.length) % TRACKS.length);
  attemptPlayCurrent();
}
playerNext.addEventListener('click', goToNextTrack);
playerPrev.addEventListener('click', goToPrevTrack);

// Atualiza a aparência do botão de repetir conforme o modo atual
function updateRepeatUI(){
  repeatBtn.classList.toggle('active', repeatMode !== 'off');
  repeatBtn.classList.toggle('one', repeatMode === 'one');
  const labels = { off:'Repetir (desativado)', all:'Repetir tudo (ativado)', one:'Repetir uma música (ativado)' };
  repeatBtn.setAttribute('aria-label', labels[repeatMode]);
}
// Cada clique alterna: desligado -> repetir tudo -> repetir uma -> desligado ...
repeatBtn.addEventListener('click', ()=>{
  repeatMode = repeatMode === 'off' ? 'all' : (repeatMode === 'all' ? 'one' : 'off');
  updateRepeatUI();
});

// Estes 6 listeners sincronizam a interface com o estado real do elemento <audio>:
audioPlayer.addEventListener('play', ()=> setPlaying(true));
audioPlayer.addEventListener('pause', ()=> setPlaying(false));
audioPlayer.addEventListener('loadedmetadata', ()=>{
  total = audioPlayer.duration || total;
  // Mostra a duração total assim que a página carrega (com o valor 'estimado', antes do áudio carregar de verdade)
  totTime.textContent = fmt(total);
});
audioPlayer.addEventListener('timeupdate', ()=>{
  const t = audioPlayer.duration || total;
  barFill.style.width = (audioPlayer.currentTime / t * 100) + '%';
  curTime.textContent = fmt(audioPlayer.currentTime);
});
// Quando a música termina, decide o que fazer de acordo com o modo de repetição:
// 'one' -> toca a mesma faixa de novo | chegou na última faixa sem repeat-all -> apenas para | outros casos -> avança
audioPlayer.addEventListener('ended', ()=>{
  if(repeatMode === 'one'){
    audioPlayer.currentTime = 0;
    audioPlayer.play().catch(()=>{});
    return;
  }
  const isLastTrack = currentTrackIndex === TRACKS.length - 1;
  if(isLastTrack && repeatMode !== 'all'){
    setPlaying(false);
    return;
  }
  goToNextTrack();
});
// Se o navegador não conseguir carregar o arquivo mp3 (ex: não publicado no mesmo diretório), avisa o usuário
audioPlayer.addEventListener('error', ()=>{
  if(audioPlayer.getAttribute('src')){
    showToast('Não achei o arquivo de áudio — confira se ele está em assets/audio/.');
  }
});
/* ---------- CONTROLE DE VOLUME ---------- */

/* ---------- volume control ---------- */
// Referências dos elementos de volume + 3 ícones (alto, baixo, mudo) usados conforme o nível
const volumeBtn = document.getElementById('volumeBtn');
const volumeIcon = document.getElementById('volumeIcon');
const volumeSlider = document.getElementById('volumeSlider');
let lastVolume = 70;

const ICON_HIGH = '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 010 7"/><path d="M18.5 6a8.5 8.5 0 010 12"/>';
const ICON_LOW = '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 010 7"/>';
const ICON_MUTED = '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 9.5l4 4M20.5 9.5l-4 4"/>';
// Atualiza o preenchimento visual do controle deslizante, troca o ícone conforme o volume
// e aplica o volume real no elemento <audio> (0 a 1, por isso dividimos por 100)

function updateVolumeUI(v){
  volumeSlider.style.background = `linear-gradient(90deg,var(--p3) ${v}%, rgba(255,255,255,.15) ${v}%)`;
  volumeIcon.innerHTML = v == 0 ? ICON_MUTED : (v < 50 ? ICON_LOW : ICON_HIGH);
  audioPlayer.volume = v / 100;
}
// Aplica o volume inicial (definido no HTML) assim que a página carrega
updateVolumeUI(volumeSlider.value);
// Ao arrastar o controle deslizante, atualiza tudo e guarda o valor (menos quando for 0/mudo)
volumeSlider.addEventListener('input', ()=>{
  // Aplica o volume inicial (definido no HTML) assim que a página carrega
  updateVolumeUI(volumeSlider.value);
  if(volumeSlider.value > 0) lastVolume = volumeSlider.value;
});
// Clicar no ícone de alto-falante muta (guarda o volume atual) ou desmuta (volta pro volume salvo)
volumeBtn.addEventListener('click', ()=>{
  if(volumeSlider.value > 0){
    lastVolume = volumeSlider.value;
    volumeSlider.value = 0;
  } else {
    volumeSlider.value = lastVolume || 70;
  }
  // Aplica o volume inicial (definido no HTML) assim que a página carrega
  updateVolumeUI(volumeSlider.value);
});

/* ---------- track list / queue ----------
   Para adicionar mais músicas, inclua um novo objeto neste array
   seguindo o mesmo formato. "audio" é o caminho do arquivo mp3
   (precisa estar na mesma pasta do HTML ao publicar o site). */
// *** LISTA DE MÚSICAS DO SITE ***
// Para adicionar uma nova música: copie um bloco { ... } e ajuste os campos.
// - title/artist: nome exibido no player
// - cover: imagem da capa (use uma constante ASSET_* ou o caminho de um arquivo)
// - duration: duração em segundos, mostrada antes do áudio carregar de verdade
// - spotify: link da faixa no Spotify (ou null se não tiver)
// - audio: caminho do arquivo mp3 dentro de assets/audio/ (ou null se ainda nao tiver)
// - comingSoon: true = mostra 'Em breve' e não toca áudio nenhum
const TRACKS = [
  {
    title: "O Segredo",
    artist: "Flavian Alves ft. Rafael Almeida",
    cover: ASSET_CAPA_ACREDITE,
    duration: 211,
    spotify: "https://open.spotify.com/intl-pt/track/4BtxR1HmzdRahU6xtsPEB6?si=dbc95a71e1e04cdb",
    audio: "assets/audio/o-segredo.mp3",
    composer: "Flavian Alves",
    vocals: "Rafael Almeida",
    // Letra cedida pelo próprio artista
    lyrics: `A minha vida "tá" num estado, nada mais da errado
Estou me sentindo cada vez melhor

O que antes era desespero, hoje não tenho mais medo
Fé e felicidade andam lado a lado

E toda aquela insegurança, eu transformei em confiança
E nunca mais deixar a desejar

O segredo é acreditar
O segredo é não se entregar
Peça e imagine e então agradeça

As frustrações do meu passado, os tropeços e os fracassos
Me fizeram alcançar todas vitórias

Não da pra esquecer da família, também do amor da minha vida
Todos são pilares que me sustentam

O segredo é acreditar
O segredo é não se entregar
Peça e mentalize e então agradeça

Agora entendo a importância, de ter alguém que te convença
Que sempre é possível melhorar

Que te de o dom de almejar, correr atrás e conquistar
E acima de tudo pensar positivo

Isso é ter alguém que te segure quando abismo for profundo
E possa te trazer de volta

O segredo é acreditar
O segredo é não se entregar
Peça e imagine e então agradeça

O segredo é acreditar
O segredo é não se entregar
Peça e mentalize e então agradeça`,
    // Cifra cedida pelo próprio artista, mostrada no topo da letra e no botão "Toque Junto"
    chords: `Estrofes/Solos: C#, G#, A#m, F#
Refrão: A#m, F#, A#m, F#, C#, G#, A#m, F#`,
    // Caminho do PDF oficial da letra, usado no botão "Baixar letra"
    lyricsPdf: "assets/docs/letra-o-segredo.pdf"
  },
  {
    title: "Eu Vou",
    artist: "Flavian Alves ft. Rafael Almeida",
    cover: ASSET_CAPA_ACREDITE,
    duration: 247,
    spotify: "https://open.spotify.com/intl-pt/track/5e4673NGlEMchorYlJjxoJ?si=41db5e22dfa84cce",
    audio: "assets/audio/eu-vou.mp3",
    composer: "Flavian Alves",
    vocals: "Rafael Almeida",
    lyrics: `Amanheceu mais um dia brilha lá fora, e eu vou ver o sol
Me lembro dos lindos momentos com você mas...
Sinto muito por algumas lembranças, eu sei que errei
Não justifica mas o erro nos ensina a melhorar

Muitas vezes agi com egoísmo e sem pensar
É difícil perceber o quanto pode machucar
Juntos somos mais fortes, nós vAmos suuperaar
Eu posso ser melhor que isso, obrigado por me mostrar
Ah...

Eu vooou fazer diferente
Vou ouvir mais e não ser inconsequente
Pensar antes de agir seja com o que for
Usar sabedoria, paciência e amor

Quando se unem duas almas pelo mesmo proposito
Não há limites, obstáculos que não possam ser superados
Situações na vida nos mostram qual é o valor
Quem realmente importa e que está do seu lado

Foram muitas escolhas minhas que deram errado
Eu não culpo o no destino, não foi por acaso
Que bom que não estou só, você está comigo
Agora e pra sempre eu também estou contigo,
E eu vou...

Eu vooou fazer diferente
Vou ouvir mais e não ser inconsequente
Pensar antes de agir seja com o que for
Usar sabedoria, paciência e amor`,
    chords: `Estrofes: Dm, Dm, F, C
Intro/Refrão/Solos: Dm, C, F, A#`,
    lyricsPdf: "assets/docs/letra-eu-vou.pdf"
  },
  {
    title: "Sempre Estive Aqui",
    artist: "Flavian Alves ft. Rafael Almeida",
    cover: ASSET_COVER_NEW,
    duration: 222,
    spotify: null,
    audio: null,
    comingSoon: true,
    composer: "Flavian Alves",
    vocals: "Rafael Almeida",
    // Ainda não temos a letra nem a cifra dessa (é a faixa "Em Breve") — cole aqui assim que tiver
    lyrics: null,
    chords: null,
    lyricsPdf: null
  }
];
const DEFAULT_TRACK_INDEX = 2; // Sempre Estive Aqui aparece por padrão, antes de qualquer escolha
// Guarda qual música (índice do array TRACKS) está tocando/selecionada agora
let currentTrackIndex = DEFAULT_TRACK_INDEX;

// Referências dos elementos da fila de reprodução e do texto/capa mostrados no player
const queueBtn = document.getElementById('queueBtn');
const queuePanel = document.getElementById('queuePanel');
const playerArtImg = document.querySelector('.player-art .js-player-cover');
const playerMetaTitle = document.querySelector('.player-meta .t');
const playerMetaArtist = document.querySelector('.player-meta .a');
// Mostra um aviso temporário (ex: 'Em Breve...') flutuando acima do player, que some sozinho depois de 2.2s

function showToast(msg){
  let toast = document.getElementById('playerToast');
  if(!toast){
    toast = document.createElement('div');
    toast.id = 'playerToast';
    toast.className = 'player-toast';
    player.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 2200);
}
// Reconstrói a lista de músicas (fila) do zero: cria uma linha (queue-item) para cada música em TRACKS,
// marcando a que está tocando agora (active) e mostrando 'Em breve' quando for o caso

function renderQueue(){
  queuePanel.innerHTML = '';
  TRACKS.forEach((t, i) => {
    const item = document.createElement('div');
    item.className = 'queue-item' + (i === currentTrackIndex ? ' active' : '') + (t.comingSoon ? ' coming-soon' : '');
    item.setAttribute('role', 'option');
    item.setAttribute('aria-selected', i === currentTrackIndex ? 'true' : 'false');
    item.innerHTML = `
      <img src="${t.cover}" alt="${t.title}">
      <div class="queue-item-meta">
        <div class="qt">${t.title}</div>
        <div class="qa">${t.comingSoon ? 'Em breve' : t.artist}</div>
      </div>
      ${(i === currentTrackIndex && !t.comingSoon) ? '<div class="queue-eq"><span></span><span></span><span></span></div>' : ''}
    `;
    item.addEventListener('click', () => {
      loadTrack(i);
      closeQueue();
      if(t.comingSoon){ showToast('Em Breve...'); }
      else { audioPlayer.play().catch(()=>{}); }
    });
    queuePanel.appendChild(item);
  });
}
// Troca a música 'carregada' no player: atualiza capa/nome/artista, reseta a barra de progresso,
// e ou carrega o arquivo de áudio real ou (se for 'Em Breve') limpa o áudio

function loadTrack(i){
  currentTrackIndex = i;
  const t = TRACKS[i];
  playerArtImg.src = t.cover;
  playerMetaTitle.textContent = t.title;
  playerMetaArtist.textContent = t.artist;
  total = t.duration;
  // Mostra a duração total assim que a página carrega (com o valor 'estimado', antes do áudio carregar de verdade)
  totTime.textContent = fmt(total);
  barFill.style.width = '0%';
  curTime.textContent = '0:00';
  if(t.comingSoon){
    audioPlayer.pause();
    audioPlayer.removeAttribute('src');
  } else {
    audioPlayer.src = t.audio;
    audioPlayer.load();
  }
  renderQueue();
}
// Busca uma música pelo título exato e a carrega + abre o player (usado por botões espalhados pelo site,
// tipo 'Ouvir agora' de um card específico)

function playTrackByTitle(title){
  const i = TRACKS.findIndex(t => t.title === title);
  loadTrack(i >= 0 ? i : 0);
  showPlayer();
}
// Abre/fecha o painel com a lista de músicas

function toggleQueue(){
  const open = queuePanel.classList.toggle('open');
  queueBtn.classList.toggle('active', open);
  queueBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
}
// Fecha o painel da fila e desmarca o botão
function closeQueue(){
  queuePanel.classList.remove('open');
  queueBtn.classList.remove('active');
  queueBtn.setAttribute('aria-expanded', 'false');
}
// Ao clicar no botão de fila: fecha o painel de plataformas (se aberto) e alterna a fila
queueBtn.addEventListener('click', (e) => { e.stopPropagation(); closePlatforms(); toggleQueue(); });
document.addEventListener('click', (e) => {
  if(!queuePanel.contains(e.target) && e.target !== queueBtn) closeQueue();
});
// Ao carregar a página, já deixa a faixa padrão pronta no player (mas o player continua escondido até o usuário clicar em 'ouvir')
loadTrack(DEFAULT_TRACK_INDEX);

// Variáveis que controlam o gesto de arrastar o player (usado principalmente no celular)
let dragging = false, startX=0, startY=0, curX=0, curY=0;
// Início do arrasto: guarda a posição inicial do dedo/mouse e mostra os 'alvos' de fechar/minimizar
function pointerDown(e){
  if(player.classList.contains('minimized')) return;
  dragging = true;
  const p = e.touches ? e.touches[0] : e;
  startX = p.clientX; startY = p.clientY;
  curX = 0; curY = 0;
  player.style.transition = 'none';
  closeTarget.classList.add('active');
  minimizeTarget.classList.add('active');
  e.preventDefault();
}
// Durante o arrasto: move o player junto com o dedo/mouse e verifica se está por cima
// do alvo de 'fechar' ou do alvo de 'minimizar' (usando distância entre pontos)
function pointerMove(e){
  if(!dragging) return;
  const p = e.touches ? e.touches[0] : e;
  curX = p.clientX - startX;
  curY = p.clientY - startY;
  player.style.transform = `translate(calc(-50% + ${curX}px), ${curY}px)`;
  const cRect = closeTarget.getBoundingClientRect();
  const ccx = cRect.left + cRect.width/2, ccy = cRect.top + cRect.height/2;
  const cDist = Math.hypot(p.clientX - ccx, p.clientY - ccy);
  closeTarget.classList.toggle('hover', cDist < 60);
  const mRect = minimizeTarget.getBoundingClientRect();
  const mcx = mRect.left + mRect.width/2, mcy = mRect.top + mRect.height/2;
  const mDist = Math.hypot(p.clientX - mcx, p.clientY - mcy);
  minimizeTarget.classList.toggle('hover', mDist < 60);
}
// Fim do arrasto: se soltou em cima de um dos alvos, executa a ação (fechar ou minimizar);
// senão, o player volta pra posição original
function pointerUp(e){
  if(!dragging) return;
  dragging = false;
  player.style.transition = '';
  const overClose = closeTarget.classList.contains('hover');
  const overMinimize = minimizeTarget.classList.contains('hover');
  closeTarget.classList.remove('active','hover');
  minimizeTarget.classList.remove('active','hover');
  if(overClose){
    hidePlayer();
  } else if(overMinimize){
    player.style.transform = '';
    minimizePlayer();
  } else {
    player.style.transform = '';
  }
}
// Liga os mesmos 3 gestos (início/mover/soltar) tanto para mouse quanto para toque no celular
playerHandle.addEventListener('mousedown', pointerDown);
playerHandle.addEventListener('touchstart', pointerDown, {passive:false});
window.addEventListener('mousemove', pointerMove);
window.addEventListener('touchmove', pointerMove, {passive:false});
window.addEventListener('mouseup', pointerUp);
window.addEventListener('touchend', pointerUp);
/* ---------- MINIMIZAR / RESTAURAR O PLAYER ---------- */

/* ---------- player minimize / restore ---------- */
// Referências do botão de minimizar e da capinha (clicável para restaurar)
const playerMinimize = document.getElementById('playerMinimize');
const playerArt = document.querySelector('.player-art');
// Marca se o player foi minimizado AUTOMATICAMENTE (ao chegar no rodapé), pra saber se deve restaurar sozinho depois
let autoMinimized = false;

// Adiciona a classe que faz o player virar uma 'bolinha' (ver .player.minimized no CSS)
function minimizePlayer(){ player.classList.add('minimized'); updateScrollBtnLift(); }
// Volta o player ao tamanho normal
function restorePlayer(){ player.classList.remove('minimized'); autoMinimized = false; updateScrollBtnLift(); }

// Botão de minimizar manual
playerMinimize.addEventListener('click', (e) => { e.stopPropagation(); minimizePlayer(); });
// Clicar na capinha quando estiver minimizado restaura o player
playerArt.addEventListener('click', () => { if(player.classList.contains('minimized')) restorePlayer(); });

// Quando a seção de Contato (rodapé) aparece na tela, minimiza o player automaticamente
// (pra não tampar o rodapé); ao rolar pra longe do rodapé, restaura -- mas só se foi ELE quem minimizou
const footerEl = document.getElementById('contato');
const footerIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(!player.classList.contains('show')) return;
    if(entry.isIntersecting){
      if(!player.classList.contains('minimized')){ minimizePlayer(); autoMinimized = true; }
    } else if(autoMinimized){
      restorePlayer();
    }
  });
}, { threshold: 0.15 });
if(footerEl) footerIO.observe(footerEl);
/* ---------- BOTÃO 'VOLTAR AO TOPO' ---------- */

/* ---------- scroll to top button ---------- */
// O botão só aparece depois que o usuário passa da seção 'Sobre' (rolou um pouco a página)
const scrollTopBtn = document.getElementById('scrollTopBtn');
const sobreEl = document.getElementById('sobre');
const scrollTopIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    scrollTopBtn.classList.toggle('show', entry.boundingClientRect.top < 0 || entry.isIntersecting);
  });
}, { threshold: 0 });
if(sobreEl) scrollTopIO.observe(sobreEl);
window.addEventListener('scroll', () => {
  if(sobreEl){
    const rect = sobreEl.getBoundingClientRect();
    scrollTopBtn.classList.toggle('show', rect.top <= 0);
  }
});
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- MODAL 'NOSSA HISTÓRIA' ---------- */

/* ---------- story modal ---------- */
// Referências do fundo escurecido (overlay) e do botão de fechar (X) do modal
const storyOverlay = document.getElementById('storyOverlay');
const storyClose = document.getElementById('storyClose');
// Abre o modal e trava a rolagem da página de fundo
function openStory(){
  storyOverlay.classList.add('open');
  document.body.classList.add('modal-open');
}
// Fecha o modal e libera a rolagem da página
function closeStory(){
  storyOverlay.classList.remove('open');
  document.body.classList.remove('modal-open');
}
// Qualquer botão com a classe 'js-story-btn' abre este modal (pode ter vários no site)
document.querySelectorAll('.js-story-btn').forEach(btn=>btn.addEventListener('click', openStory));
// Botão X fecha o modal
storyClose.addEventListener('click', closeStory);
// Clicar no fundo escurecido (fora da janela do modal) também fecha
storyOverlay.addEventListener('click', (e)=>{ if(e.target === storyOverlay) closeStory(); });
// Apertar a tecla Esc também fecha o modal
window.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeStory(); });

/* ---------- MODAL 'NOSSAS MÚSICAS' (abre ao clicar na capa do disco) ---------- */
/* ---------- track info modal ---------- */
// Referências do overlay, botão de fechar e da capa que serve de gatilho para abrir o modal
const trackInfoOverlay = document.getElementById('trackInfoOverlay');
const trackInfoClose = document.getElementById('trackInfoClose');
const coverInfoTrigger = document.getElementById('coverInfoTrigger');
const trackInfoList = document.getElementById('trackInfoList');
const trackLyricsView = document.getElementById('trackLyricsView');
const lyricsBackBtn = document.getElementById('lyricsBackBtn');
const lyricsTitle = document.getElementById('lyricsTitle');
const lyricsCredits = document.getElementById('lyricsCredits');
const lyricsChords = document.getElementById('lyricsChords');
const lyricsText = document.getElementById('lyricsText');
const lyricsDownload = document.getElementById('lyricsDownload');
const trackChordsView = document.getElementById('trackChordsView');
const chordsBackBtn = document.getElementById('chordsBackBtn');
const chordsTitle = document.getElementById('chordsTitle');
const chordsText = document.getElementById('chordsText');

// Monta, do zero, uma linha para cada música em TRACKS: capinha + nome/artista +
// compositor/intérprete + botões "Ver letra" e "Toque Junto" (desabilitados se ainda não
// tiver letra/cifra cadastrada)
function renderTrackInfoList(){
  trackInfoList.innerHTML = '';
  TRACKS.forEach((t, i) => {
    const row = document.createElement('div');
    row.className = 'track-info-card';
    row.innerHTML = `
      <img class="track-info-cover" src="${t.cover}" alt="Capa de ${t.title}">
      <div class="track-info-main">
        <div class="track-info-title">${t.title}${t.comingSoon ? ' <span class=\"track-info-soon\">Em breve</span>' : ''}</div>
        <div class="track-info-sub">${fmt(t.duration)}</div>
        <div class="track-info-sub">Compositor: ${t.composer}</div>
        <div class="track-info-sub">Voz e interpretação: ${t.vocals}</div>
      </div>
      <div class="track-info-actions">
        <button class="lyrics-btn" type="button" ${t.lyrics ? '' : 'disabled'} aria-label="Ver letra de ${t.title}">
          Ver letra
        </button>
        <button class="chords-btn" type="button" ${t.chords ? '' : 'disabled'} aria-label="Ver cifra de ${t.title}">
          Toque Junto
        </button>
      </div>
    `;
    row.querySelector('.lyrics-btn').addEventListener('click', () => openLyrics(i));
    row.querySelector('.chords-btn').addEventListener('click', () => openChords(i));
    trackInfoList.appendChild(row);
  });
}
// Troca a lista pela tela de letra da música escolhida
// Troca a lista pela tela de letra da música escolhida
function openLyrics(i){
  const t = TRACKS[i];
  lyricsTitle.textContent = `Música: ${t.title}`;
  lyricsCredits.textContent = 'Blend - Flavian Alves';
  // Mostra a cifra logo no topo da letra, antes do texto (só quando existir cifra cadastrada)
  lyricsChords.textContent = t.chords ? `Cifra:\n${t.chords}` : '';
  lyricsChords.hidden = !t.chords;
  lyricsText.textContent = t.lyrics || 'Letra ainda não adicionada.';
  // O botão "Baixar letra" só aparece quando a música tem um PDF cadastrado
  if(t.lyricsPdf){
    lyricsDownload.href = t.lyricsPdf;
    lyricsDownload.hidden = false;
  } else {
    lyricsDownload.hidden = true;
  }
  trackInfoList.hidden = true;
  trackLyricsView.hidden = false;
  trackChordsView.hidden = true;
}
// Troca a lista pela tela de cifra ("Toque Junto") da música escolhida
function openChords(i){
  const t = TRACKS[i];
  chordsTitle.textContent = t.title;
  chordsText.textContent = t.chords || 'Cifra ainda não adicionada.';
  trackInfoList.hidden = true;
  trackChordsView.hidden = false;
  trackLyricsView.hidden = true;
}
// Volta da tela de letra/cifra para a lista de músicas
function backToTrackList(){
  trackLyricsView.hidden = true;
  trackChordsView.hidden = true;
  trackInfoList.hidden = false;
}
lyricsBackBtn.addEventListener('click', backToTrackList);
chordsBackBtn.addEventListener('click', backToTrackList);

// Abre o modal de informações da faixa (sempre começando pela lista, não pela letra)
function openTrackInfo(){
  renderTrackInfoList();
  backToTrackList();
  trackInfoOverlay.classList.add('open');
  document.body.classList.add('modal-open');
}
// Fecha o modal de informações da faixa
function closeTrackInfo(){
  trackInfoOverlay.classList.remove('open');
  document.body.classList.remove('modal-open');
}
// Clicar na capa abre o modal
coverInfoTrigger.addEventListener('click', openTrackInfo);
// O botão de letra/cifra dentro do player abre o mesmo modal (útil quando o player já está aberto)
const playerLyricsBtn = document.getElementById('playerLyricsBtn');
playerLyricsBtn.addEventListener('click', openTrackInfo);
// Também é possível abrir pelo teclado (Enter ou Espaço), já que a capa tem role='button' e é focável
coverInfoTrigger.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openTrackInfo(); }
});
// Botão X fecha o modal
trackInfoClose.addEventListener('click', closeTrackInfo);
// Clicar fora da janela (no fundo escurecido) fecha o modal
trackInfoOverlay.addEventListener('click', (e)=>{ if(e.target === trackInfoOverlay) closeTrackInfo(); });
// Esc também fecha este modal
window.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeTrackInfo(); });

/* ---------- DESTACAR O LINK DO MENU CONFORME A SEÇÃO VISÍVEL ---------- */
/* ---------- nav active link on scroll ---------- */
// Lista de todas as seções da página que têm um link correspondente no menu.
// Se adicionar uma nova seção com id próprio, inclua o id aqui também.
const sections = ['home','sobre','musicas','galeria','videos','contato'].map(id=>document.getElementById(id));
const navLinks = document.querySelectorAll('.nav-links a');
// Quando uma seção entra na área central da tela (rootMargin faz o 'gatilho' ficar no meio),
// remove 'active' de todos os links e marca como ativo o link daquela seção
const navIO = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      navLinks.forEach(l=>l.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if(active) active.classList.add('active');
    }
  });
},{rootMargin:'-45% 0px -45% 0px'});
sections.forEach(s=>{ if(s) navIO.observe(s); });

/* ---------- YOUTUBE VIDEO PLAYLIST PLAYER ---------- */
// ID da playlist do YouTube mostrada na seção "Vídeos". Pra trocar de playlist,
// troque esse ID (pegue-o na URL da playlist no YouTube) e também no link de
// fallback "Assista a playlist direto no YouTube" dentro do index.html.
const YT_PLAYLIST_ID = 'PLKYfmMuHIKKdN_SytIRsDFn8SkHBUdWMl';
let ytPlayer = null; // vai guardar a instância do player assim que a API carregar
const videoList = document.getElementById('videoList');
const videoPrevBtn = document.getElementById('videoPrevBtn');
const videoNextBtn = document.getElementById('videoNextBtn');

// Carrega o script oficial da API do player do YouTube (permite controlar o vídeo por código:
// trocar de vídeo, saber qual está tocando, pegar a lista de vídeos da playlist, etc.)
const ytApiScript = document.createElement('script');
ytApiScript.src = 'https://www.youtube.com/iframe_api';
document.head.appendChild(ytApiScript);

// Função "mágica": a API do YouTube procura por uma função com ESSE NOME exato no
// escopo global (window) e a chama sozinha assim que termina de carregar.
window.onYouTubeIframeAPIReady = function(){
  ytPlayer = new YT.Player('ytPlayerEl', {
    width: '100%',
    height: '100%',
    host: 'https://www.youtube-nocookie.com', // versão "privacy enhanced" (sem cookies de rastreio)
    playerVars: { listType: 'playlist', list: YT_PLAYLIST_ID, rel: 0 },
    events: {
      onReady: onYtPlayerReady,
      onStateChange: onYtPlayerStateChange
    }
  });
};

// Assim que o player termina de carregar a playlist, monta a lista de vídeos clicável
function onYtPlayerReady(){
  renderVideoList();
}
// Sempre que o vídeo muda (o usuário troca de faixa, ou um vídeo termina e o próximo começa),
// atualiza qual item da lista aparece destacado como "tocando agora"
function onYtPlayerStateChange(){
  highlightActiveVideo();
}
// Constrói a lista de miniaturas clicáveis a partir dos vídeos da playlist carregada.
// getPlaylist() vem de graça com a API (não precisa de chave nem de login).
function renderVideoList(){
  const ids = ytPlayer.getPlaylist();
  if(!ids || !ids.length) return;
  videoList.innerHTML = '';
  ids.forEach((id, i) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'video-list-item';
    item.dataset.index = i;
    // A miniatura vem direto de i.ytimg.com (não precisa de chave de API)
    item.innerHTML = `
      <img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="Miniatura do vídeo ${i + 1}" loading="lazy">
      <span class="video-list-title">Vídeo ${i + 1}</span>
    `;
    item.addEventListener('click', () => ytPlayer.playVideoAt(i));
    videoList.appendChild(item);
    // Busca o título de verdade do vídeo via oEmbed (também sem precisar de chave de API);
    // se por algum motivo a busca falhar (ex: sem internet), o texto genérico "Vídeo N" permanece
    fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`)
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if(data && data.title){ item.querySelector('.video-list-title').textContent = data.title; }
      })
      .catch(()=>{});
  });
  highlightActiveVideo();
}
// Marca visualmente (classe 'active') qual vídeo da lista está tocando agora
function highlightActiveVideo(){
  if(!ytPlayer || !ytPlayer.getPlaylistIndex) return;
  const activeIndex = ytPlayer.getPlaylistIndex();
  videoList.querySelectorAll('.video-list-item').forEach(el=>{
    el.classList.toggle('active', Number(el.dataset.index) === activeIndex);
  });
}
// Os botões customizados de anterior/próximo simplesmente chamam a própria API do player do YouTube
videoPrevBtn.addEventListener('click', () => { if(ytPlayer && ytPlayer.previousVideo) ytPlayer.previousVideo(); });
videoNextBtn.addEventListener('click', () => { if(ytPlayer && ytPlayer.nextVideo) ytPlayer.nextVideo(); });
