let imagenMarini;
let imagenPiedra;
let imagenAcantilado;
let sonidoGanaste;
let sonidoPerdiste;
let sonidoJuego;

let juego;

function preload() {
  imagenMarini = loadImage("data/Marini.png");
  imagenPiedra = loadImage("data/Piedra.png");
  imagenAcantilado = loadImage("data/acantilado.png");

  sonidoGanaste = loadSound("data/ganaste.mp3");
  sonidoPerdiste = loadSound("data/perdiste.mp3");
  sonidoJuego = loadSound("data/juego.mp3");
}

function setup() {
  createCanvas(800, 400);
  juego = new Juego(
    imagenMarini,
    imagenPiedra,
    imagenAcantilado,
    sonidoJuego,
    sonidoGanaste,
    sonidoPerdiste
  );
}

function draw() {
  if (keyIsPressed && (keyCode == 65 || keyCode == 68)) {
    juego.teclaPresionada(keyCode);
  }
  juego.dibujar();
}

function mousePressed() {
  userStartAudio();
  juego.clicMouse();
}
