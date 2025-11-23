# Jogo da Cobrinha

Uma implementação simples do clássico jogo da cobrinha usando HTML5 Canvas e JavaScript puro.

## Como jogar
- Abrir direto: clique duas vezes em `index.html` ou use **Ctrl+O** no navegador para carregar o arquivo local (não é preciso servidor web).
- Servidor opcional: dentro da pasta `snake/`, execute `python -m http.server 8000` e acesse `http://localhost:8000/snake/`.
- Use as setas do teclado, as teclas **W/A/S/D** ou pressione **Barra de espaço/P** para pausar e retomar.
- Coma a comida laranja para ganhar pontos e aumentar de tamanho.
- O jogo termina se a cobra bater nas bordas ou em si mesma.
- Clique em **Jogar novamente** na mensagem de fim de jogo para recomeçar.

## Estrutura
- `index.html`: marcação da página e elementos de interface (placar, status, canvas e diálogo de fim de jogo).
- `style.css`: estilos do painel, tabuleiro e overlays.
- `script.js`: lógica do jogo (renderização, movimentação, colisões, pontuação e armazenamento do recorde).

## Requisitos
- Navegador com suporte a ES6 e LocalStorage (Chrome, Firefox, Edge, Safari modernos).

## Personalização
Você pode ajustar o tamanho do tabuleiro alterando `width` e `height` do canvas em `index.html` e a constante `gridSize` em `script.js`. Também é possível modificar a velocidade do jogo alterando a constante `speed` em `script.js`.
