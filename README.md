# Anime Fight

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)

Monte um time com 3 personagens de anime em um carrossel 3D e batalhe contra um time sorteado pela CPU. Cada lutador tem atributos fixos de força, velocidade e técnica — vença pelo menos 2 dos 3 duelos para ganhar a batalha.

> O nome da pasta (`cabo-de-guerra - aula 04`) indica origem em exercício de aula, adaptado aqui para o tema de animes. É um projeto de estudo e experimento visual.

## Demonstração

- **Demo ao vivo:** https://math4ez.github.io/anime-fight/
- O jogo fica na subpasta `cabo-de-guerra - aula 04/cabo-de-guerra/`; a raiz do site redireciona para ele automaticamente.

![Carrossel 3D de personagens](docs/screenshots/tela-principal.png)

![Time de 3 personagens selecionado](docs/screenshots/selecao-de-time.png)

![Batalha com os atributos dos lutadores](docs/screenshots/batalha.png)

## O que o projeto faz

- Exibe **20 personagens de anime** em um carrossel 3D que gira **arrastando com o dedo** (ou com o mouse) — o anel acompanha o gesto, com inércia leve e encaixe na carta mais próxima — ou pelas **setas ‹ ›** (uma carta por vez; as setas do teclado também funcionam).
- Clique em um personagem para adicioná-lo ao seu time (máximo de **3**; clique no × para remover).
- O time fica salvo no `localStorage` e é restaurado ao recarregar a página.
- Ao confirmar a seleção, a CPU sorteia 3 personagens diferentes e começa a batalha.
- Cada duelo compara o **poder** dos lutadores, calculado a partir dos atributos fixos de cada um: `FOR×3 + VEL×2 + TÉC×2`, com uma pequena variação de sorte (até 10%). Os atributos aparecem nas cartas da batalha — a escolha do time importa: um time de atributos altos vence um time fraco na maioria das vezes.
- Mostra o placar (melhor de 3), com botões de **Revanche** (novo sorteio da CPU) e **Novo Time**. Vitória por 2 a 0 ou 3 a 0 dispara confetes.
- Layout responsivo: no celular a batalha mostra os dois times em grade de 3 cartas (com rolagem vertical) e o resultado aparece em painel próprio com botões grandes; o botão × para remover do time fica sempre visível no toque. No celular o site é mais leve: os GIFs animados de fundo (47 MB) viram gradientes estáticos e as imagens dos personagens carregam em versão menor (474 px) com carregamento preguiçoso — a página não rola mais, o carrossel é controlado pelo dedo. Os efeitos do resultado também são leves: o confete tem 48 peças e some em menos de 3 s, e as animações de vencedor/perdedor são curtas (o brilho do vencedor é estático), para a tela de resultado não travar o celular.

## Atributos dos personagens

Cada lutador tem força (FOR), velocidade (VEL) e técnica (TÉC) de 1 a 10:

| Personagem | Anime | FOR | VEL | TÉC |
|---|---|---|---|---|
| Monkey D. Luffy | One Piece | 9 | 8 | 7 |
| Roronoa Zoro | One Piece | 9 | 7 | 8 |
| All Might | Boku no Hero | 10 | 7 | 6 |
| Ryu | Street Fighter | 8 | 7 | 9 |
| Levi Ackerman | Attack on Titan | 7 | 10 | 9 |
| Sung Jin-woo | Solo Leveling | 9 | 9 | 7 |
| Naruto Uzumaki | Naruto Shippuden | 9 | 8 | 7 |
| Son Goku | Dragon Ball Z | 10 | 9 | 8 |
| Saitama | One Punch Man | 10 | 8 | 5 |
| Guts | Berserk | 9 | 6 | 7 |
| Escanor | The Seven Deadly Sins | 10 | 6 | 6 |
| Ryomen Sukuna | Jujutsu Kaisen | 9 | 8 | 9 |
| Satoru Gojo | Jujutsu Kaisen | 9 | 8 | 10 |
| Cid Kagenou | Eminence in Shadow | 8 | 9 | 9 |
| Kurosaki Ichigo | Bleach | 9 | 9 | 7 |
| Kafka Hibino | Kaiju N.º 8 | 8 | 7 | 6 |
| Gon Freecss | Hunter x Hunter | 7 | 8 | 7 |
| Rimuru Tempest | That Time I Got Reincarnated as a Slime | 9 | 8 | 10 |
| Ainz Ooal Gown | Overlord | 8 | 6 | 10 |
| Lelouch Lamperouge | Code Geass | 3 | 4 | 10 |

## Tecnologias

- **HTML5** e **CSS3** (carrossel 3D controlado por arrastar com Pointer Events, layout da batalha)
- **JavaScript** puro, sem build nem dependências
- Imagens dos personagens hospedadas no Pinterest/Postimg (carregadas por URL externa)

## Como rodar localmente

Não precisa instalar nada — é só HTML, CSS e JS estático.

```bash
git clone https://github.com/math4ez/anime-fight.git
cd anime-fight
python3 -m http.server 8000
```

Depois abra http://localhost:8000/ no navegador (a raiz redireciona para o jogo). Também funciona abrindo o `index.html` da subpasta direto no navegador.

> É preciso estar online: todas as imagens dos personagens vêm de URLs externas (Pinterest/Postimg).

## Estrutura de arquivos

```text
anime-fight/
├── index.html   # Redirect da raiz para o jogo
└── cabo-de-guerra - aula 04/
    └── cabo-de-guerra/
        ├── index.html   # Carrossel com os 20 personagens, painel de seleção e tela de batalha
        ├── script.js    # Seleção do time, sorteio da CPU, cálculo de poder e resultado
        ├── style.css    # Carrossel 3D, animações e estilos da batalha
        └── LICENSE.txt
```

## Limitações e observações

- Todas as imagens são *hotlinks* do Pinterest/Postimg: se essas URLs saírem do ar, as cartas ficam sem imagem. As imagens não são do autor do projeto.
- Não há placar acumulado, histórico de batalhas nem dificuldade — cada batalha é independente.
- Projeto de estudo: sem testes automatizados.
