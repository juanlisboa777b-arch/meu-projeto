let cobraTamanho = 50;
let posicaoX = 400 - cobraTamanho/2;
let posicaoY = 250 - cobraTamanho/2;
let direcao = 'direita';
let comidaX;
let comidaY;
let larguraTela = 1536
let alturaTela = 737
let cobraX = [];
let cobraY = [];
let pontos = 3;
let frameRateJogo = 10;

function setup() {
  createCanvas(larguraTela, alturaTela);
  atualizarPosicaoComida();
  
  for(let i = 0; i < pontos; i++) {
    cobraX.push(posicaoX - i * cobraTamanho);
    cobraY.push(posicaoY);
  }
}

function draw() {
  frameRate(frameRateJogo);
  background (50, 90, 50); // cinza claro
  if (encostouNasBordasDaTela()) {
    noLoop();
  }

  fill(110, 160, 50) 
  
  desenharCobra()
  desenharComida(comidaX, comidaY, 20);{
  }

  mudarDirecao();
  movimentarCobra(); 
  cobraComeuComida();

  if (cobraComeuComida()) {
    pontos++;
    cobraX.push(cobraX[cobraX.length - 1]);
    cobraY.push(cobraY[cobraY.length - 1]);
    atualizarPosicaoComida();
  }
}


function movimentarCobra() {
   // pra onde a cobra vai 
  /*if (direcao == 'direita') {
    posicaoX = posicaoX + 7;
  }
  if(direcao == 'esquerda') {
    posicaoX = posicaoX - 7;
  }
  if(direcao == 'cima') {
    posicaoY = posicaoY - 7;
  }
  if(direcao == 'baixo') {
    posicaoY = posicaoY + 7;
  }
  if(direcao == 'parar'){
    posicaoZ = posicaoZ + 0;
  } */

    cabecaX = cobraX[0];
    cabecaY = cobraY[0];
    
    if(direcao == 'direita'){
      cabecaX = cabecaX + cobraTamanho;
    } else if (direcao == 'esquerda'){
      cabecaX = cabecaX - cobraTamanho;
    } else if (direcao == 'cima'){
      cabecaY = cabecaY - cobraTamanho
    } else if (direcao == 'baixo'){
      cabecaY = cabecaY + cobraTamanho
    }

    cobraX.unshift(cabecaX);
    cobraY.unshift(cabecaY);



  //remove ultimo valor da lista 
    cobraX.pop();
    cobraY.pop();
}

function mudarDirecao() {
  if (keyIsDown(RIGHT_ARROW)) { // direcoes e botoes 
    direcao = 'direita';
  }
  if (keyIsDown(LEFT_ARROW)) {
    direcao =  'esquerda';
  }
  if (keyIsDown(UP_ARROW)) {
    direcao =  'cima';
  }
  if (keyIsDown(DOWN_ARROW)) {
    direcao =  'baixo';
  }
  if(keyIsDown(SHIFT)) {
    direcao = 'parar';
  }

    
}

function atualizarPosicaoComida() {
  comidaX = floor(random(0, 1720));
  comidaY = floor(random(0, 719)); // posicao que a comida nasce aleatoria
}

function desenharComida(posicaoX, posicaoY, tamanho) {
  rect(posicaoX, posicaoY, tamanho, tamanho);
}

function encostouNasBordasDaTela() {
 let cabecaX = cobraX[0];
 let cabecaY = cobraY[0];

  if (cabecaX < 0 || cabecaX > larguraTela - cobraTamanho || cabecaY < 0 || cabecaY > alturaTela - cobraTamanho) {
  return true;
  }
  return false; // faz o jogo parar quando encostar nass bordas
  
} 

function desenharCobra() {
  for (let i = 0; i < cobraX.length; i++)
    rect(cobraX[i], cobraY[i], cobraTamanho, cobraTamanho);
}

function cobraComeuComida(){
  let cabecaX = cobraX[0];
  let cabecaY = cobraY[0];

  return (
    cabecaX < comidaX + 20 &&
    cabecaX + cobraTamanho > comidaX &&
    cabecaY < comidaY + 20 &&
    cabecaY + cobraTamanho > comidaY 
  )
}