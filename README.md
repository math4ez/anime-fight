# Anime Fight

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)

Monte um time com 3 personagens de anime em um carrossel 3D e batalhe contra um time sorteado pela CPU. O poder de cada lutador é calculado na hora — vença pelo menos 2 dos 3 duelos para ganhar a batalha.

> O nome da pasta (`cabo-de-guerra - aula 04`) indica origem em exercício de aula, adaptado aqui para o tema de animes. É um projeto de estudo e experimento visual, não um jogo com regras de combate reais.

## Demonstração

- **Demo ao vivo:** https://math4ez.github.io/anime-fight/cabo-de-guerra%20-%20aula%2004/cabo-de-guerra/
- ⚠️ A raiz do repositório (`https://math4ez.github.io/anime-fight/`) retorna 404: não há `index.html` na raiz. O jogo fica na subpasta `cabo-de-guerra - aula 04/cabo-de-guerra/`, e o link acima é o correto.

![Carrossel 3D de personagens](docs/screenshots/tela-principal.png)

![Time de 3 personagens selecionado](docs/screenshots/selecao-de-time.png)

## O que o projeto faz

- Exibe **20 personagens de anime** em um carrossel 3D que gira com o scroll da página (animação *scroll-driven*; há fallback com `rotateY` para navegadores sem suporte).
- Clique em um personagem para adicioná-lo ao seu time (máximo de **3**; clique no × para remover).
- O time fica salvo no `localStorage` e é restaurado ao recarregar a página.
- Ao confirmar a seleção, a CPU sorteia 3 personagens diferentes e começa a batalha.
- Cada duelo compara um "nível de poder" calculado na hora: tamanho do nome × 5 + tamanho do nome do anime × 2 + fator aleatório de 0 a 30.
- Mostra o placar (melhor de 3), com botões de **Revanche** (novo sorteio da CPU) e **Novo Time**. Vitória por 2 a 0 ou 3 a 0 dispara confetes.

### Personagens (20)

Luffy, Zoro, All Might, Ryu, Levi Ackerman, Sung Jin-woo, Naruto, Goku, Saitama, Guts, Escanor, Sukuna, Satoru Gojo, Cid Kagenou, Ichigo, Kafka Hibino, Gon Freecss, Rimuru Tempest, Ainz Ooal Gown e Lelouch Lamperouge — de One Piece, Boku no Hero, Street Fighter, Attack on Titan, Solo Leveling, Naruto, Dragon Ball Z, One Punch Man, Berserk, The Seven Deadly Sins, Jujutsu Kaisen, Eminence in Shadow, Bleach, Kaiju N.º 8, Hunter x Hunter, That Time I Got Reincarnated as a Slime, Overlord e Code Geass.

## Tecnologias

- **HTML5** e **CSS3** (carrossel 3D, animações *scroll-driven*, layout da batalha)
- **JavaScript** puro, sem build nem dependências
- Imagens dos personagens hospedadas no Pinterest/Postimg (carregadas por URL externa)

## Como rodar localmente

Não precisa instalar nada — é só HTML, CSS e JS estático. O ponto de entrada é o `index.html` **dentro da subpasta**.

```bash
git clone https://github.com/math4ez/anime-fight.git
cd anime-fight
python3 -m http.server 8000
```

Depois abra http://localhost:8000/cabo-de-guerra%20-%20aula%2004/cabo-de-guerra/ no navegador. Também funciona abrindo o `index.html` dessa subpasta direto no navegador.

> É preciso estar online: todas as imagens dos personagens vêm de URLs externas (Pinterest/Postimg).

## Estrutura de arquivos

```text
anime-fight/
└── cabo-de-guerra - aula 04/
    └── cabo-de-guerra/
        ├── index.html   # Carrossel com os 20 personagens, painel de seleção e tela de batalha
        ├── script.js    # Seleção do time, sorteio da CPU, cálculo de poder e resultado
        ├── style.css    # Carrossel 3D, animações e estilos da batalha
        └── LICENSE.txt
```

## Limitações e observações

- **O "poder" não é um atributo dos personagens**: é uma fórmula ilustrativa (tamanho do nome + tamanho do anime + aleatório). O resultado da batalha é, na prática, sorte — não há estratégia nem diferença real de força entre os lutadores.
- Todas as imagens são *hotlinks* do Pinterest/Postimg: se essas URLs saírem do ar, as cartas ficam sem imagem. As imagens não são do autor do projeto.
- O `script.js` tem funções definidas duas vezes (`simulateBattle`, `showBattleResults`, `resetBattle`, `updateSelectionUI`) — vale a segunda definição. A primeira versão de `showBattleResults` chama `getResultMessage`, que não existe (código morto).
- A tag `<title>` da página diz "cabo de guerra", enquanto o título visível é "Anime fight"; o `index.html` também tem estrutura HTML duplicada (resto de exportação do CodePen).
- Não há placar acumulado, histórico de batalhas nem dificuldade — cada batalha é independente.
- Projeto de estudo: sem testes automatizados.
