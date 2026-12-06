// Atributos fixos por personagem (1 a 10)
// FOR = força, VEL = velocidade, TÉC = técnica
// O poder de duelo é calculado a partir destes atributos,
// então montar o time passa a ser uma decisão — não sorte.
const CHARACTER_STATS = {
  'Monkey D.Luffy':   { forca: 9,  velocidade: 8,  tecnica: 7  },
  'Roronoa Zoro':     { forca: 9,  velocidade: 7,  tecnica: 8  },
  'All Might':        { forca: 10, velocidade: 7,  tecnica: 6  },
  'Ryu':              { forca: 8,  velocidade: 7,  tecnica: 9  },
  'Levi Ackerman':    { forca: 7,  velocidade: 10, tecnica: 9  },
  'Sung Jin-woo':     { forca: 9,  velocidade: 9,  tecnica: 7  },
  'Naruto Uzumaki':   { forca: 9,  velocidade: 8,  tecnica: 7  },
  'Son Goku':         { forca: 10, velocidade: 9,  tecnica: 8  },
  'Saitama':          { forca: 10, velocidade: 8,  tecnica: 5  },
  'Guts':             { forca: 9,  velocidade: 6,  tecnica: 7  },
  'Escanor':          { forca: 10, velocidade: 6,  tecnica: 6  },
  'Ryomen Sukuna':    { forca: 9,  velocidade: 8,  tecnica: 9  },
  'Satoru Gojo':      { forca: 9,  velocidade: 8,  tecnica: 10 },
  'Cid Kagenou':      { forca: 8,  velocidade: 9,  tecnica: 9  },
  'Kurosaki Ichigo':  { forca: 9,  velocidade: 9,  tecnica: 7  },
  'Kafka Hibino':     { forca: 8,  velocidade: 7,  tecnica: 6  },
  'Gon Freecss':      { forca: 7,  velocidade: 8,  tecnica: 7  },
  'Rimuru Tempest':   { forca: 9,  velocidade: 8,  tecnica: 10 },
  'Ainz Ooal Gown':   { forca: 8,  velocidade: 6,  tecnica: 10 },
  'Lelouch L.rouge':  { forca: 3,  velocidade: 4,  tecnica: 10 }
};

// Atributos padrão caso um nome não esteja na tabela
const DEFAULT_STATS = { forca: 6, velocidade: 6, tecnica: 6 };

// Busca os atributos de um personagem pelo nome
function getStats(name) {
  return CHARACTER_STATS[name] || DEFAULT_STATS;
}

// Texto curto com os atributos, para exibir nas cartas
function statsText(name) {
  const s = getStats(name);
  return `FOR ${s.forca} · VEL ${s.velocidade} · TÉC ${s.tecnica}`;
}

// Variáveis globais
const userTeam = [];
let cpuTeam = [];
let isSelecting = true;

// Elementos da UI
const selectionControls = document.querySelector('.selection-controls');
const selectedCountDisplay = document.querySelector('.selected-characters h3');
const selectedList = document.querySelector('.selected-list');
const confirmButton = document.getElementById('confirm-selection');
const battleView = document.querySelector('.battle-view');
const userTeamDisplay = document.querySelector('.user-team .team-members');
const cpuTeamDisplay = document.querySelector('.cpu-team .team-members');


// Carregar time salvo ao iniciar
document.addEventListener('DOMContentLoaded', () => {
  loadTeam();
  setCarouselK(CAROUSEL_START_K);
});

// ============================================================
// Carrossel por arrastar (substitui o giro por scroll)
// ------------------------------------------------------------
// Antes o giro vinha de uma animação por scroll: a página tinha
// 20 telas de altura e cada rolagem girava o anel inteiro — rápido
// demais e com travadas, porque cada evento de scroll recalculava
// as 20 cartas e o JS ainda chamava scrollTo() em resposta.
// Agora o JS controla a variável --k direto (a mesma que o CSS
// já usava para posicionar as cartas): o anel acompanha o dedo.
// ============================================================
const CAROUSEL_COUNT = 20;          // --n: personagens no anel
const CAROUSEL_STEP = 1 / CAROUSEL_COUNT; // Δk para avançar 1 carta (0,05)
const CAROUSEL_START_K = -1;        // Luffy na frente ao abrir
const PX_PER_CARD = 80;             // arrastar 80 px = 1 carta (devagar, controlável)
const FLING_MS = 150;               // quanto a inércia prolonga o giro ao soltar
const MAX_FLING = 0.5;              // inércia limitada a 10 cartas

const scene = document.querySelector('.scene');
const assembly = document.querySelector('.assembly');
const prevButton = document.querySelector('.carousel-prev');
const nextButton = document.querySelector('.carousel-next');

let carouselK = CAROUSEL_START_K;
let dragging = false;
let dragMoved = false;      // virou arrastar (não foi um toque) -> não seleciona
let suppressClick = false;  // o clique logo após o arrastar é descartado
let pointerCaptured = false;
let startPos = 0;           // posição do dedo/mouse no início do arrastar
let startK = CAROUSEL_START_K;
let lastPos = 0;
let lastTime = 0;
let velocity = 0;           // velocidade em k por milissegundo
let carouselRaf = null;

// No celular (retrato) o anel é vertical — arrasta para cima/baixo.
// No desktop/paisagem o anel é horizontal — arrasta para os lados.
function carouselIsVertical() {
  return window.matchMedia('(max-aspect-ratio: 2/3)').matches;
}

function setCarouselK(value) {
  carouselK = value;
  document.body.style.setProperty('--k', String(value));
}

// Anima o anel até o alvo com easing (usado no snap e nas setas)
function animateCarouselTo(target) {
  cancelAnimationFrame(carouselRaf);
  const step = () => {
    const diff = target - carouselK;
    if (Math.abs(diff) < 0.0005) {
      setCarouselK(target);
      carouselRaf = null;
      return;
    }
    setCarouselK(carouselK + diff * 0.22);
    carouselRaf = requestAnimationFrame(step);
  };
  carouselRaf = requestAnimationFrame(step);
}

// Encaixa na carta mais próxima (snap)
function snapCarousel(target) {
  animateCarouselTo(Math.round(target / CAROUSEL_STEP) * CAROUSEL_STEP);
}

function carouselStep(direction) {
  snapCarousel(carouselK + direction * CAROUSEL_STEP);
}

if (prevButton) prevButton.addEventListener('click', () => carouselStep(-1));
if (nextButton) nextButton.addEventListener('click', () => carouselStep(1));

// Setas do teclado também giram o carrossel
document.addEventListener('keydown', (e) => {
  if (!isSelecting) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') carouselStep(-1);
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') carouselStep(1);
});

scene.addEventListener('pointerdown', (e) => {
  if (!isSelecting) return;
  if (e.target.closest('.carousel-arrow')) return;
  dragging = true;
  dragMoved = false;
  suppressClick = false;
  startPos = carouselIsVertical() ? e.clientY : e.clientX;
  lastPos = startPos;
  startK = carouselK;
  lastTime = performance.now();
  velocity = 0;
  pointerCaptured = false;
  cancelAnimationFrame(carouselRaf);
  // NÃO capturar o ponteiro aqui: setPointerCapture redireciona o
  // pointerup para a cena e o clique passa a cair na cena, não na
  // carta — e o toque deixaria de selecionar o personagem.
  // A captura só acontece quando o gesto vira arrastar (abaixo).
});

scene.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const pos = carouselIsVertical() ? e.clientY : e.clientX;
  const delta = pos - startPos;
  if (Math.abs(delta) > 10) {
    dragMoved = true;
    // Só agora o gesto é um arrastar: captura o ponteiro para os
    // movimentos continuarem chegando mesmo fora da cena.
    if (!pointerCaptured) {
      try { scene.setPointerCapture(e.pointerId); pointerCaptured = true; }
      catch (err) { /* ponteiro já inativo — segue sem captura */ }
    }
  }
  const now = performance.now();
  const dt = now - lastTime;
  if (dt > 0) velocity = ((pos - lastPos) / dt / PX_PER_CARD) * CAROUSEL_STEP;
  lastPos = pos;
  lastTime = now;
  // Arrastar para baixo/direita avança para o próximo personagem
  // (mesma direção do scroll antigo: rolar para baixo = próxima carta)
  setCarouselK(startK + (delta / PX_PER_CARD) * CAROUSEL_STEP);
});

function endCarouselDrag() {
  if (!dragging) return;
  dragging = false;
  if (!dragMoved) return;
  suppressClick = true;
  // Inércia: continua um pouco na direção do gesto e encaixa na carta
  const fling = Math.max(-MAX_FLING, Math.min(MAX_FLING, velocity * FLING_MS));
  snapCarousel(carouselK + fling);
}

scene.addEventListener('pointerup', endCarouselDrag);
scene.addEventListener('pointercancel', endCarouselDrag);

// Um arrastar não pode virar clique em outra carta: descarta o clique
// que o navegador dispara logo após o pointerup.
assembly.addEventListener('click', (e) => {
  if (suppressClick) {
    e.stopPropagation();
    e.preventDefault();
    suppressClick = false;
  }
}, true);

// Seleção de personagens
document.querySelectorAll('article').forEach(character => {
  character.addEventListener('click', () => {
    if (!isSelecting) return;
    
    const img = character.querySelector('img');
    const name = character.querySelector('h2').textContent;
    const anime = character.querySelector('em').textContent;
    
    // Verificar se já foi selecionado
    if (userTeam.some(char => char.name === name)) {
      // Feedback visual
      character.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(-5px)' },
        { transform: 'translateX(5px)' },
        { transform: 'translateX(0)' }
      ], {
        duration: 300,
        iterations: 2
      });
      return;
    }
    
    // Limitar a 3 personagens
    if (userTeam.length >= 3) {
      // Feedback visual
      character.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1.1)' },
        { transform: 'scale(1)' }
      ], {
        duration: 300,
        iterations: 2
      });
      return;
    }
    
    // Adicionar ao time
    userTeam.push({
      imgSrc: img.src,
      name,
      anime,
      element: character
    });
    
    // Salvar no localStorage
    saveTeam();
    
    // Atualizar UI
    updateSelectionUI();
    
    // Ativar botão quando tiver 3 personagens
    if (userTeam.length === 3) {
      confirmButton.disabled = false;
    }
  });
});

// Atualizar a UI de seleção
function updateSelectionUI() {
  selectedCountDisplay.textContent = `Seu Time (${userTeam.length}/3)`;
  selectedList.innerHTML = '';
  
  userTeam.forEach((char, index) => {
    const container = document.createElement('div');
    container.className = 'selected-character-container';
    
    const img = document.createElement('img');
    img.src = char.imgSrc;
    img.alt = char.name;
    img.title = `${char.name}\n${char.anime}\n${statsText(char.name)}`;
    // Mesmo enquadramento da carta: o rosto fica no topo da foto,
    // então a miniatura usa o mesmo object-position da carta.
    if (char.element) {
      img.style.objectPosition = char.element.style.getPropertyValue('--pos');
    }
    
    // Botão para remover personagem
    const removeBtn = document.createElement('button');
    removeBtn.innerHTML = '&times;';
    removeBtn.className = 'remove-character';
    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      removeCharacter(index);
    });
    
    // Tooltip para o personagem
    const tooltip = document.createElement('div');
    tooltip.className = 'character-tooltip';
    tooltip.textContent = char.name;
    
    container.appendChild(img);
    container.appendChild(removeBtn);
    container.appendChild(tooltip);
    selectedList.appendChild(container);
  });
}

// Remover personagem do time
function removeCharacter(index) {
  // Resetar estilo do elemento
  userTeam[index].element.style.transform = '';
  userTeam[index].element.style.boxShadow = '';
  
  // Remover do array
  userTeam.splice(index, 1);
  
  // Salvar alterações
  saveTeam();
  
  // Atualizar UI
  updateSelectionUI();
  
  // Desativar botão de confirmação se tiver menos de 3
  if (userTeam.length < 3) {
    confirmButton.disabled = true;
  }
}

// Salvar time no localStorage
function saveTeam() {
  const teamToSave = userTeam.map(char => ({
    imgSrc: char.imgSrc,
    name: char.name,
    anime: char.anime
  }));
  localStorage.setItem('userTeam', JSON.stringify(teamToSave));
}

// Carregar time do localStorage
function loadTeam() {
  const saved = localStorage.getItem('userTeam');
  if (saved) {
    const savedTeam = JSON.parse(saved);
    
    savedTeam.forEach(savedChar => {
      const characterElement = [...document.querySelectorAll('article')].find(el => {
        return el.querySelector('h2').textContent === savedChar.name;
      });
      
      if (characterElement && userTeam.length < 3) {
        userTeam.push({
          imgSrc: savedChar.imgSrc,
          name: savedChar.name,
          anime: savedChar.anime,
          element: characterElement
        });
        
        // Destacar personagem selecionado
        characterElement.style.transform = 'scale(1.1)';
        characterElement.style.boxShadow = '0 0 15px #4CAF50';
      }
    });
    
    updateSelectionUI();
    if (userTeam.length === 3) {
      confirmButton.disabled = false;
    }
  }
}

// Confirmar seleção
confirmButton.addEventListener('click', () => {
  isSelecting = false;
  selectionControls.classList.add('hidden');
  battleView.classList.add('active');
  
  // Gerar time da CPU
  cpuTeam = generateCPUTeam();
  
  // Mostrar times
  displayTeams();
  
  // Simular batalha após um delay
  setTimeout(simulateBattle, 1500);
});

// Gerar time da CPU
function generateCPUTeam() {
  const allCharacters = Array.from(document.querySelectorAll('article'));
  const availableCharacters = allCharacters.filter(char => {
    const name = char.querySelector('h2').textContent;
    return !userTeam.some(uChar => uChar.name === name);
  });
  
  // Embaralhar e pegar 3
  const shuffled = [...availableCharacters].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3).map(char => ({
    imgSrc: char.querySelector('img').src,
    name: char.querySelector('h2').textContent,
    anime: char.querySelector('em').textContent,
    element: char
  }));
}

// Mostrar times na batalha
function displayTeams() {
  userTeamDisplay.innerHTML = '';
  cpuTeamDisplay.innerHTML = '';
  
  // Mostrar time do usuário
  userTeam.forEach(char => {
    const charElement = createCharacterCard(char, 'user');
    userTeamDisplay.appendChild(charElement);
  });
  
  // Mostrar time da CPU
  cpuTeam.forEach(char => {
    const charElement = createCharacterCard(char, 'cpu');
    cpuTeamDisplay.appendChild(charElement);
  });
}

// Criar card de personagem para a batalha
function createCharacterCard(char, team) {
  const charElement = document.createElement('div');
  charElement.className = 'team-character';
  charElement.innerHTML = `
    <img src="${char.imgSrc}" alt="${char.name}">
    <h4>${char.name}</h4>
    <p>${char.anime}</p>
    <p class="char-stats">${statsText(char.name)}</p>
    <div class="power-level">?</div>
  `;
  // Mesmo enquadramento da carta na imagem da batalha.
  if (char.element) {
    charElement.querySelector('img').style.objectPosition = char.element.style.getPropertyValue('--pos');
  }
  charElement.dataset.name = char.name;
  return charElement;
}

// Calcular poder de um personagem a partir dos atributos fixos
// Poder = FOR×3 + VEL×2 + TÉC×2, com uma pequena variação de sorte (até 10%)
// A sorte existe para manter a emoção, mas não decide a batalha sozinha:
// um time de atributos altos vence um time fraco na maioria das vezes.
function calculatePower(char) {
  const s = getStats(char.name);
  const basePower = s.forca * 3 + s.velocidade * 2 + s.tecnica * 2;
  const luckFactor = Math.random() * basePower * 0.10;
  
  return Math.round(basePower + luckFactor);
}

// Mostrar níveis de poder
function showPowerLevels(userPowers, cpuPowers) {
  const userCharacters = userTeamDisplay.querySelectorAll('.team-character');
  const cpuCharacters = cpuTeamDisplay.querySelectorAll('.team-character');
  
  userCharacters.forEach((charEl, i) => {
    const powerEl = charEl.querySelector('.power-level');
    powerEl.textContent = userPowers[i];
    powerEl.style.color = '#4CAF50';
    powerEl.style.fontWeight = 'bold';
  });
  
  cpuCharacters.forEach((charEl, i) => {
    const powerEl = charEl.querySelector('.power-level');
    powerEl.textContent = cpuPowers[i];
    powerEl.style.color = '#F44336';
    powerEl.style.fontWeight = 'bold';
  });
}

// Função para criar efeito de confete — versão leve:
// 48 peças (antes 100), queda de 2,4 s e atraso máximo de 0,4 s
// (antes o atraso chegava a 3 s e peças nem caíam antes do contêiner
// sumir). Manter a celebração, sem travar o celular.
function createConfetti() {
  const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4CAF50', '#8BC34A', '#CDDC39', '#FFEB3B', '#FFC107', '#FF9800', '#FF5722'];
  
  const container = document.createElement('div');
  container.className = 'confetti-container';
  document.body.appendChild(container);
  
  for (let i = 0; i < 48; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDelay = `${Math.random() * 0.4}s`;
    confetti.style.width = `${Math.random() * 6 + 4}px`;
    confetti.style.height = confetti.style.width;
    container.appendChild(confetti);
  }
  
  setTimeout(() => {
    container.remove();
  }, 2800);
}

// Função para mostrar animação de batalha
function showBattleAnimation() {
  const battleView = document.querySelector('.battle-view');
  const progressBar = document.createElement('div');
  progressBar.className = 'battle-progress';
  progressBar.innerHTML = '<div class="progress-bar"></div>';
  battleView.insertBefore(progressBar, battleView.querySelector('.teams-container'));
  
  // Animação da barra de progresso
  setTimeout(() => {
    const bar = document.querySelector('.progress-bar');
    bar.style.width = '100%';
  }, 100);
  
  // Efeito de pulsação nos personagens
  const characters = document.querySelectorAll('.team-character');
  characters.forEach(char => {
    char.style.animation = 'pulse 0.5s ease infinite alternate';
  });
  
  // Remover animações após 2 segundos
  setTimeout(() => {
    characters.forEach(char => {
      char.style.animation = '';
    });
  }, 2000);
}

// Simular batalha
function simulateBattle() {
  showBattleAnimation();
  
  // Calcular poder para cada personagem após a animação
  setTimeout(() => {
    const userPowers = userTeam.map(char => calculatePower(char));
    const cpuPowers = cpuTeam.map(char => calculatePower(char));
    
    // Mostrar poderes
    showPowerLevels(userPowers, cpuPowers);
    
    // Determinar vencedores de cada batalha
    setTimeout(() => {
      const battleResults = [];
      let userWins = 0;
      
      for (let i = 0; i < 3; i++) {
        const userChar = userTeam[i];
        const cpuChar = cpuTeam[i];
        const userPower = userPowers[i];
        const cpuPower = cpuPowers[i];
        
        const winner = userPower > cpuPower ? 'user' : 'cpu';
        if (winner === 'user') userWins++;
        
        battleResults.push({
          winner,
          userChar,
          cpuChar,
          userPower,
          cpuPower
        });
      }
      
      // Mostrar resultados
      showBattleResults(battleResults, userWins);
      
      // Efeito de confete se o usuário vencer
      if (userWins >= 2) {
        createConfetti();
      }
    }, 1000);
  }, 2000);
}

// Mostrar resultados da batalha
function showBattleResults(results, userWins) {
  const userCharacters = userTeamDisplay.querySelectorAll('.team-character');
  const cpuCharacters = cpuTeamDisplay.querySelectorAll('.team-character');
  
  // Adicionar classes de vitória/derrota
  results.forEach((result, i) => {
    if (result.winner === 'user') {
      userCharacters[i].classList.add('winner');
      cpuCharacters[i].classList.add('loser');
    } else {
      cpuCharacters[i].classList.add('winner');
      userCharacters[i].classList.add('loser');
    }
  });
  
  // Criar elemento de resultado
  const resultEl = document.createElement('div');
  resultEl.className = 'battle-result';
  
  // Mensagem baseada no resultado
  let resultMessage = '';
  if (userWins === 3) {
    resultMessage = `Vitória esmagadora! ${userWins} a ${3 - userWins}`;
  } else if (userWins === 2) {
    resultMessage = `Você venceu! ${userWins} a ${3 - userWins}`;
  } else if (userWins === 1) {
    resultMessage = `Você perdeu... ${userWins} a ${3 - userWins}`;
  } else {
    resultMessage = `Derrota total! ${userWins} a ${3 - userWins}`;
  }
  
  resultEl.innerHTML = `
    <h3>${resultMessage}</h3>
    <div class="battle-actions">
      <button id="rematch-button" class="button">Revanche</button>
      <button id="new-team-button" class="button">Novo Time</button>
    </div>
  `;
  
 
  // Adicionar ao DOM
  const progressBar = document.querySelector('.battle-progress');
  if (progressBar) progressBar.remove();
  
  battleView.appendChild(resultEl);
  
  // Configurar botões
  document.getElementById('rematch-button').addEventListener('click', () => {
    resultEl.remove();
    resetBattle();
  });
  
  document.getElementById('new-team-button').addEventListener('click', () => {
    battleView.classList.remove('active');
    selectionControls.classList.remove('hidden');
    isSelecting = true;
    
    
    
    // Resetar seleção
    userTeam.forEach(char => {
      char.element.style.transform = '';
      char.element.style.boxShadow = '';
    });
    
    userTeam.length = 0;
    updateSelectionUI();
    confirmButton.disabled = true;
    
    // Limpar localStorage
    localStorage.removeItem('userTeam');
    
    // Remover resultado
    resultEl.remove();
  });
}

// Resetar a batalha
function resetBattle() {
  // Remover classes de resultado
  document.querySelectorAll('.winner, .loser').forEach(el => {
    el.classList.remove('winner', 'loser');
  });
  
  // Resetar power levels
  document.querySelectorAll('.power-level').forEach(el => {
    el.textContent = '?';
    el.style.color = '';
    el.style.fontWeight = '';
  });
  
  // Gerar novo time da CPU
  cpuTeam = generateCPUTeam();
  
  // Atualizar exibição
  displayTeams();
  
  // Simular nova batalha após um delay
  setTimeout(simulateBattle, 1000);
}
